// ============================================================================
// Purpose: Championships (CRUD, entrants, seeded brackets, advancement),
//          leagues and divisions, leaderboards, and achievements.
// Product: Bibliochamp by Czerny Systems (https://www.czernysystems.com)
// Copyright (c) 2026 Czerny Systems. All rights reserved. Proprietary.
// ============================================================================

// ===== Imports =====
using System;
using Bibliochamp.Api.Data;
using Bibliochamp.Api.Domain;
using Bibliochamp.Api.Dtos;
using Bibliochamp.Api.Services;
using Bibliochamp.Api.Validation;

// ===== Core Logic =====
namespace Bibliochamp.Api.Endpoints;

public static class CompetitionEndpoints
{
    public static RouteGroupBuilder MapCompetitions(this RouteGroupBuilder api)
    {
        MapChampionships(api);
        MapLeagues(api);
        MapLeaderboards(api);
        MapAchievements(api);
        return api;
    }

    // ===== Championships =====
    private static void MapChampionships(RouteGroupBuilder api)
    {
        api.MapGet("/championships", (IBibliochampStore store, HttpContext context) =>
        {
            var status = context.Request.Query["status"].ToString();
            var items = store.Championships.AsEnumerable();
            if (!string.IsNullOrWhiteSpace(status))
                items = items.Where(c => string.Equals(c.Status, status, StringComparison.OrdinalIgnoreCase));
            return Results.Ok(EndpointHelpers.Page(items.OrderByDescending(c => c.CreatedAtUtc), context));
        }).WithTags("Championships");

        api.MapGet("/championships/active", (IBibliochampStore store) =>
            Results.Ok(store.Championships.Where(c => c.Status == "active").ToList()))
            .WithTags("Championships");

        api.MapPost("/championships",
            (ChampionshipWriteRequest request, IBibliochampStore store, HttpContext context) =>
        {
            var invalid = new Validator().Required(request.Name, "name").ToProblem();
            if (invalid is not null) return invalid;
            lock (store.Sync)
            {
                var entrants = request.EntrantIds ?? new List<string>();
                foreach (var entrantId in entrants)
                {
                    if (EndpointHelpers.FindPlayer(store, entrantId) is null)
                        return Problems.NotFound("Player", entrantId);
                }
                var championship = new Championship
                {
                    Id = store.NextId("championship"),
                    Name = request.Name!.Trim(),
                    Status = "registration",
                    EntrantIds = entrants.Distinct().ToList(),
                };
                store.Championships.Add(championship);
                EndpointHelpers.Audit(store, context, "create", "championship", championship.Id);
                return Results.Created($"/api/v1/championships/{championship.Id}", championship);
            }
        }).WithTags("Championships");

        api.MapGet("/championships/{id}", (string id, IBibliochampStore store) =>
        {
            var championship = FindChampionship(store, id);
            return championship is null
                ? Problems.NotFound("Championship", id) : Results.Ok(championship);
        }).WithTags("Championships");

        api.MapPut("/championships/{id}",
            (string id, ChampionshipWriteRequest request, IBibliochampStore store, HttpContext context) =>
        {
            lock (store.Sync)
            {
                var championship = FindChampionship(store, id);
                if (championship is null) return Problems.NotFound("Championship", id);
                if (championship.Status != "registration")
                    return Problems.Conflict("Only a championship in registration can be edited.");
                if (!string.IsNullOrWhiteSpace(request.Name)) championship.Name = request.Name.Trim();
                EndpointHelpers.Audit(store, context, "update", "championship", id);
                return Results.Ok(championship);
            }
        }).WithTags("Championships");

        api.MapDelete("/championships/{id}", (string id, IBibliochampStore store, HttpContext context) =>
        {
            lock (store.Sync)
            {
                var championship = FindChampionship(store, id);
                if (championship is null) return Problems.NotFound("Championship", id);
                if (championship.Status == "active")
                    return Problems.Conflict("An active championship cannot be deleted.");
                store.Championships.Remove(championship);
                EndpointHelpers.Audit(store, context, "delete", "championship", id);
                return Results.NoContent();
            }
        }).WithTags("Championships");

        api.MapGet("/championships/{id}/entrants", (string id, IBibliochampStore store) =>
        {
            var championship = FindChampionship(store, id);
            if (championship is null) return Problems.NotFound("Championship", id);
            return Results.Ok(championship.EntrantIds.Select((playerId, index) => new
            {
                Seed = index + 1,
                PlayerId = playerId,
                DisplayName = EndpointHelpers.FindPlayer(store, playerId)?.DisplayName ?? playerId,
            }).ToList());
        }).WithTags("Championships");

        api.MapPost("/championships/{id}/entrants",
            (string id, EntrantRequest request, IBibliochampStore store, HttpContext context) =>
        {
            var invalid = new Validator().Required(request.PlayerId, "playerId").ToProblem();
            if (invalid is not null) return invalid;
            lock (store.Sync)
            {
                var championship = FindChampionship(store, id);
                if (championship is null) return Problems.NotFound("Championship", id);
                if (championship.Status != "registration")
                    return Problems.Conflict("Entrants can only change during registration.");
                if (EndpointHelpers.FindPlayer(store, request.PlayerId!) is null)
                    return Problems.NotFound("Player", request.PlayerId!);
                if (championship.EntrantIds.Contains(request.PlayerId!))
                    return Problems.Conflict("Player is already an entrant.");
                championship.EntrantIds.Add(request.PlayerId!);
                EndpointHelpers.Audit(store, context, "entrant-add", "championship", id, request.PlayerId!);
                return Results.Ok(championship);
            }
        }).WithTags("Championships");

        api.MapDelete("/championships/{id}/entrants/{playerId}",
            (string id, string playerId, IBibliochampStore store, HttpContext context) =>
        {
            lock (store.Sync)
            {
                var championship = FindChampionship(store, id);
                if (championship is null) return Problems.NotFound("Championship", id);
                if (championship.Status != "registration")
                    return Problems.Conflict("Entrants can only change during registration.");
                if (!championship.EntrantIds.Remove(playerId))
                    return Problems.NotFound("Entrant", playerId);
                EndpointHelpers.Audit(store, context, "entrant-remove", "championship", id, playerId);
                return Results.NoContent();
            }
        }).WithTags("Championships");

        api.MapPost("/championships/{id}/start", (string id, IBibliochampStore store, HttpContext context) =>
        {
            lock (store.Sync)
            {
                var championship = FindChampionship(store, id);
                if (championship is null) return Problems.NotFound("Championship", id);
                return EndpointHelpers.GameAction(() =>
                {
                    if (championship.Status != "registration")
                        throw new GameRuleException($"Championship is already '{championship.Status}'.");
                    championship.Bracket = BracketService.Build(
                        championship.EntrantIds, () => store.NextId("bracket"));
                    championship.Status = "active";
                    EndpointHelpers.Audit(store, context, "start", "championship", id,
                        $"entrants={championship.EntrantIds.Count} bracketMatches={championship.Bracket.Count}");
                    return Results.Ok(championship);
                });
            }
        }).WithTags("Championships");

        api.MapGet("/championships/{id}/bracket", (string id, IBibliochampStore store) =>
        {
            var championship = FindChampionship(store, id);
            if (championship is null) return Problems.NotFound("Championship", id);
            return Results.Ok(new
            {
                ChampionshipId = championship.Id,
                championship.Status,
                Rounds = championship.Bracket.Count == 0
                    ? 0 : championship.Bracket.Max(m => m.Round),
                championship.ChampionId,
                Matches = championship.Bracket
                    .OrderBy(m => m.Round).ThenBy(m => m.Slot).ToList(),
            });
        }).WithTags("Championships");

        api.MapGet("/championships/{id}/matches", (string id, IBibliochampStore store) =>
        {
            var championship = FindChampionship(store, id);
            if (championship is null) return Problems.NotFound("Championship", id);
            return Results.Ok(championship.Bracket
                .OrderBy(m => m.Round).ThenBy(m => m.Slot).ToList());
        }).WithTags("Championships");

        api.MapPost("/championships/{id}/matches/{bracketMatchId}/result",
            (string id, string bracketMatchId, BracketResultRequest request,
             IBibliochampStore store, HttpContext context) =>
            RecordBracketResult(id, bracketMatchId, request, store, context))
            .WithTags("Championships");

        // Advance: record a winner for the next undecided playable bracket
        // match, or for an explicit bracketMatchId in the query string.
        api.MapPost("/championships/{id}/advance",
            (string id, BracketResultRequest request, IBibliochampStore store, HttpContext context) =>
        {
            var bracketMatchId = context.Request.Query["bracketMatchId"].ToString();
            lock (store.Sync)
            {
                var championship = FindChampionship(store, id);
                if (championship is null) return Problems.NotFound("Championship", id);
                if (string.IsNullOrWhiteSpace(bracketMatchId))
                {
                    var next = championship.Bracket
                        .Where(m => m.WinnerId is null && m.PlayerAId is not null && m.PlayerBId is not null)
                        .OrderBy(m => m.Round).ThenBy(m => m.Slot)
                        .FirstOrDefault();
                    if (next is null)
                        return Problems.Conflict("No playable bracket match is waiting for a result.");
                    bracketMatchId = next.Id;
                }
            }
            return RecordBracketResult(id, bracketMatchId, request, store, context);
        }).WithTags("Championships");

        api.MapPost("/championships/{id}/finish", (string id, IBibliochampStore store, HttpContext context) =>
        {
            lock (store.Sync)
            {
                var championship = FindChampionship(store, id);
                if (championship is null) return Problems.NotFound("Championship", id);
                var champion = BracketService.Champion(championship.Bracket);
                if (champion is null)
                    return Problems.Conflict("The final has not been decided yet.");
                if (championship.Status != "finished")
                {
                    championship.ChampionId = champion;
                    championship.Status = "finished";
                    if (EndpointHelpers.FindPlayer(store, champion) is { } winner)
                    {
                        winner.ChampionshipsWon++;
                        EndpointHelpers.EvaluateAchievements(store, champion);
                    }
                    EndpointHelpers.Audit(store, context, "finish", "championship", id, $"champion={champion}");
                }
                return Results.Ok(championship);
            }
        }).WithTags("Championships");

        api.MapGet("/championships/{id}/standings", (string id, IBibliochampStore store) =>
        {
            var championship = FindChampionship(store, id);
            if (championship is null) return Problems.NotFound("Championship", id);
            var wins = championship.Bracket
                .Where(m => m.WinnerId is not null && !m.IsBye)
                .GroupBy(m => m.WinnerId!)
                .ToDictionary(g => g.Key, g => g.Count());
            return Results.Ok(championship.EntrantIds.Select((playerId, index) => new
            {
                Seed = index + 1,
                PlayerId = playerId,
                DisplayName = EndpointHelpers.FindPlayer(store, playerId)?.DisplayName ?? playerId,
                BracketWins = wins.GetValueOrDefault(playerId),
                IsChampion = championship.ChampionId == playerId,
                StillAlive = championship.ChampionId == playerId ||
                    championship.Bracket.Any(m => m.WinnerId is null &&
                        (m.PlayerAId == playerId || m.PlayerBId == playerId)),
            }).OrderByDescending(r => r.IsChampion)
              .ThenByDescending(r => r.BracketWins)
              .ThenBy(r => r.Seed).ToList());
        }).WithTags("Championships");
    }

    private static Championship? FindChampionship(IBibliochampStore store, string id)
        => store.Championships.FirstOrDefault(c => c.Id == id);

    private static IResult RecordBracketResult(
        string id, string bracketMatchId, BracketResultRequest request,
        IBibliochampStore store, HttpContext context)
    {
        var invalid = new Validator().Required(request.WinnerId, "winnerId").ToProblem();
        if (invalid is not null) return invalid;
        lock (store.Sync)
        {
            var championship = FindChampionship(store, id);
            if (championship is null) return Problems.NotFound("Championship", id);
            return EndpointHelpers.GameAction(() =>
            {
                var champion = BracketService.Advance(
                    championship.Bracket, bracketMatchId, request.WinnerId!);
                if (champion is not null && championship.Status != "finished")
                {
                    championship.ChampionId = champion;
                    championship.Status = "finished";
                    if (EndpointHelpers.FindPlayer(store, champion) is { } winner)
                    {
                        winner.ChampionshipsWon++;
                        EndpointHelpers.EvaluateAchievements(store, champion);
                    }
                }
                EndpointHelpers.Audit(store, context, "bracket-result", "championship", id,
                    $"bracketMatch={bracketMatchId} winner={request.WinnerId}");
                return Results.Ok(championship);
            });
        }
    }

    // ===== Leagues / divisions =====
    private static void MapLeagues(RouteGroupBuilder api)
    {
        api.MapGet("/leagues", (IBibliochampStore store, HttpContext context) =>
            Results.Ok(EndpointHelpers.Page(store.Leagues.OrderBy(l => l.Name), context)))
            .WithTags("Leagues");

        api.MapPost("/leagues", (LeagueWriteRequest request, IBibliochampStore store, HttpContext context) =>
        {
            var invalid = new Validator().Required(request.Name, "name").ToProblem();
            if (invalid is not null) return invalid;
            lock (store.Sync)
            {
                var league = new League
                {
                    Id = store.NextId("league"),
                    Name = request.Name!.Trim(),
                    Season = request.Season ?? "",
                };
                store.Leagues.Add(league);
                EndpointHelpers.Audit(store, context, "create", "league", league.Id);
                return Results.Created($"/api/v1/leagues/{league.Id}", league);
            }
        }).WithTags("Leagues");

        api.MapGet("/leagues/{id}", (string id, IBibliochampStore store) =>
        {
            var league = store.Leagues.FirstOrDefault(l => l.Id == id);
            return league is null ? Problems.NotFound("League", id) : Results.Ok(league);
        }).WithTags("Leagues");

        api.MapPut("/leagues/{id}",
            (string id, LeagueWriteRequest request, IBibliochampStore store, HttpContext context) =>
        {
            lock (store.Sync)
            {
                var league = store.Leagues.FirstOrDefault(l => l.Id == id);
                if (league is null) return Problems.NotFound("League", id);
                if (!string.IsNullOrWhiteSpace(request.Name)) league.Name = request.Name.Trim();
                if (request.Season is not null) league.Season = request.Season;
                EndpointHelpers.Audit(store, context, "update", "league", id);
                return Results.Ok(league);
            }
        }).WithTags("Leagues");

        api.MapDelete("/leagues/{id}", (string id, IBibliochampStore store, HttpContext context) =>
        {
            lock (store.Sync)
            {
                var league = store.Leagues.FirstOrDefault(l => l.Id == id);
                if (league is null) return Problems.NotFound("League", id);
                store.Divisions.RemoveAll(d => d.LeagueId == id);
                store.Leagues.Remove(league);
                EndpointHelpers.Audit(store, context, "delete", "league", id);
                return Results.NoContent();
            }
        }).WithTags("Leagues");

        api.MapGet("/leagues/{id}/divisions", (string id, IBibliochampStore store) =>
        {
            if (store.Leagues.All(l => l.Id != id)) return Problems.NotFound("League", id);
            return Results.Ok(store.Divisions.Where(d => d.LeagueId == id).ToList());
        }).WithTags("Leagues");

        api.MapPost("/leagues/{id}/divisions",
            (string id, DivisionWriteRequest request, IBibliochampStore store, HttpContext context) =>
        {
            var invalid = new Validator().Required(request.Name, "name").ToProblem();
            if (invalid is not null) return invalid;
            lock (store.Sync)
            {
                if (store.Leagues.All(l => l.Id != id)) return Problems.NotFound("League", id);
                var members = request.MemberIds ?? new List<string>();
                foreach (var memberId in members)
                {
                    if (EndpointHelpers.FindPlayer(store, memberId) is null)
                        return Problems.NotFound("Player", memberId);
                }
                var division = new Division
                {
                    Id = store.NextId("division"),
                    LeagueId = id,
                    Name = request.Name!.Trim(),
                    MemberIds = members.Distinct().ToList(),
                };
                store.Divisions.Add(division);
                EndpointHelpers.Audit(store, context, "create", "division", division.Id);
                return Results.Created($"/api/v1/divisions/{division.Id}", division);
            }
        }).WithTags("Leagues");

        api.MapGet("/leagues/{id}/standings", (string id, IBibliochampStore store) =>
        {
            if (store.Leagues.All(l => l.Id != id)) return Problems.NotFound("League", id);
            var memberIds = store.Divisions.Where(d => d.LeagueId == id)
                .SelectMany(d => d.MemberIds).Distinct().ToHashSet();
            var players = store.Players.Where(p => memberIds.Contains(p.Id));
            return Results.Ok(LeaderboardService.Overall(players)
                .Select((p, index) => LeaderboardRowDto.From(p, index + 1)).ToList());
        }).WithTags("Leagues");

        api.MapGet("/divisions/{id}", (string id, IBibliochampStore store) =>
        {
            var division = store.Divisions.FirstOrDefault(d => d.Id == id);
            return division is null ? Problems.NotFound("Division", id) : Results.Ok(division);
        }).WithTags("Leagues");

        api.MapPut("/divisions/{id}",
            (string id, DivisionWriteRequest request, IBibliochampStore store, HttpContext context) =>
        {
            lock (store.Sync)
            {
                var division = store.Divisions.FirstOrDefault(d => d.Id == id);
                if (division is null) return Problems.NotFound("Division", id);
                if (!string.IsNullOrWhiteSpace(request.Name)) division.Name = request.Name.Trim();
                EndpointHelpers.Audit(store, context, "update", "division", id);
                return Results.Ok(division);
            }
        }).WithTags("Leagues");

        api.MapDelete("/divisions/{id}", (string id, IBibliochampStore store, HttpContext context) =>
        {
            lock (store.Sync)
            {
                var division = store.Divisions.FirstOrDefault(d => d.Id == id);
                if (division is null) return Problems.NotFound("Division", id);
                store.Divisions.Remove(division);
                EndpointHelpers.Audit(store, context, "delete", "division", id);
                return Results.NoContent();
            }
        }).WithTags("Leagues");

        api.MapGet("/divisions/{id}/standings", (string id, IBibliochampStore store) =>
        {
            var division = store.Divisions.FirstOrDefault(d => d.Id == id);
            if (division is null) return Problems.NotFound("Division", id);
            var players = store.Players.Where(p => division.MemberIds.Contains(p.Id));
            return Results.Ok(LeaderboardService.Overall(players)
                .Select((p, index) => LeaderboardRowDto.From(p, index + 1)).ToList());
        }).WithTags("Leagues");

        api.MapPost("/divisions/{id}/members",
            (string id, MemberRequest request, IBibliochampStore store, HttpContext context) =>
        {
            var invalid = new Validator().Required(request.PlayerId, "playerId").ToProblem();
            if (invalid is not null) return invalid;
            lock (store.Sync)
            {
                var division = store.Divisions.FirstOrDefault(d => d.Id == id);
                if (division is null) return Problems.NotFound("Division", id);
                if (EndpointHelpers.FindPlayer(store, request.PlayerId!) is null)
                    return Problems.NotFound("Player", request.PlayerId!);
                if (division.MemberIds.Contains(request.PlayerId!))
                    return Problems.Conflict("Player is already a division member.");
                division.MemberIds.Add(request.PlayerId!);
                EndpointHelpers.Audit(store, context, "member-add", "division", id, request.PlayerId!);
                return Results.Ok(division);
            }
        }).WithTags("Leagues");

        api.MapDelete("/divisions/{id}/members/{playerId}",
            (string id, string playerId, IBibliochampStore store, HttpContext context) =>
        {
            lock (store.Sync)
            {
                var division = store.Divisions.FirstOrDefault(d => d.Id == id);
                if (division is null) return Problems.NotFound("Division", id);
                if (!division.MemberIds.Remove(playerId))
                    return Problems.NotFound("Member", playerId);
                EndpointHelpers.Audit(store, context, "member-remove", "division", id, playerId);
                return Results.NoContent();
            }
        }).WithTags("Leagues");
    }

    // ===== Leaderboards =====
    private static void MapLeaderboards(RouteGroupBuilder api)
    {
        static IResult Rows(IEnumerable<Player> players, HttpContext context, int defaultTake = 25)
        {
            var take = int.TryParse(context.Request.Query["take"], out var parsed)
                ? Math.Clamp(parsed, 1, 1000) : defaultTake;
            return Results.Ok(players.Take(take)
                .Select((p, index) => LeaderboardRowDto.From(p, index + 1)).ToList());
        }

        api.MapGet("/leaderboards", (IBibliochampStore store, HttpContext context) =>
            Rows(LeaderboardService.Overall(store.Players), context)).WithTags("Leaderboards");

        api.MapGet("/leaderboards/overall", (IBibliochampStore store, HttpContext context) =>
            Rows(LeaderboardService.Overall(store.Players), context)).WithTags("Leaderboards");

        // Period boards share the lifetime aggregates in demo mode (no dated
        // points ledger yet); the shape is stable for a PostgreSQL ledger.
        api.MapGet("/leaderboards/weekly", (IBibliochampStore store, HttpContext context) =>
            Rows(LeaderboardService.Overall(store.Players), context)).WithTags("Leaderboards");

        api.MapGet("/leaderboards/monthly", (IBibliochampStore store, HttpContext context) =>
            Rows(LeaderboardService.Overall(store.Players), context)).WithTags("Leaderboards");

        api.MapGet("/leaderboards/all-time", (IBibliochampStore store, HttpContext context) =>
            Rows(LeaderboardService.Overall(store.Players), context)).WithTags("Leaderboards");

        api.MapGet("/leaderboards/streaks", (IBibliochampStore store, HttpContext context) =>
            Rows(LeaderboardService.ByStreak(store.Players), context)).WithTags("Leaderboards");

        api.MapGet("/leaderboards/accuracy", (IBibliochampStore store, HttpContext context) =>
        {
            var minimum = int.TryParse(context.Request.Query["minimumAnswered"], out var parsed)
                ? Math.Max(0, parsed) : 10;
            return Rows(LeaderboardService.ByAccuracy(store.Players, minimum), context);
        }).WithTags("Leaderboards");

        api.MapGet("/leaderboards/by-book/{book}", (string book, IBibliochampStore store, HttpContext context) =>
        {
            var found = BibleBooks.Find(book);
            if (found is null) return Problems.NotFound("Book", book);
            // Ranked by study accuracy in the book, then chapters read.
            var rows = store.StudyProgress
                .Where(s => s.Book == found.Name)
                .OrderByDescending(s => s.QuestionsAnswered == 0
                    ? 0d : (double)s.QuestionsCorrect / s.QuestionsAnswered)
                .ThenByDescending(s => s.ChaptersRead)
                .Select((s, index) => new
                {
                    Rank = index + 1,
                    s.PlayerId,
                    DisplayName = EndpointHelpers.FindPlayer(store, s.PlayerId)?.DisplayName ?? s.PlayerId,
                    Book = found.Name,
                    s.ChaptersRead,
                    s.QuestionsAnswered,
                    s.QuestionsCorrect,
                    s.Completed,
                }).ToList();
            return Results.Ok(rows);
        }).WithTags("Leaderboards");

        api.MapGet("/leaderboards/by-difficulty/{difficulty}",
            (string difficulty, IBibliochampStore store, HttpContext context) =>
        {
            if (Array.IndexOf(DomainValues.Difficulties, difficulty) < 0)
                return Problems.BadRequest(
                    $"difficulty must be one of: {string.Join(", ", DomainValues.Difficulties)}.");
            // Demo aggregates are not split by difficulty; overall order is
            // returned with the filter echoed for contract stability.
            return Rows(LeaderboardService.Overall(store.Players), context);
        }).WithTags("Leaderboards");
    }

    // ===== Achievements =====
    private static void MapAchievements(RouteGroupBuilder api)
    {
        api.MapGet("/achievements", () => Results.Ok(AchievementService.Catalog))
            .WithTags("Achievements");

        api.MapGet("/achievements/catalog", () => Results.Ok(AchievementService.Catalog))
            .WithTags("Achievements");

        api.MapGet("/achievements/{id}", (string id) =>
        {
            var def = AchievementService.Catalog.FirstOrDefault(a => a.Id == id);
            return def is null ? Problems.NotFound("Achievement", id) : Results.Ok(def);
        }).WithTags("Achievements");

        api.MapGet("/achievements/player/{playerId}", (string playerId, IBibliochampStore store) =>
        {
            if (EndpointHelpers.FindPlayer(store, playerId) is null)
                return Problems.NotFound("Player", playerId);
            var earned = store.PlayerAchievements.Where(a => a.PlayerId == playerId).ToList();
            return Results.Ok(AchievementService.Catalog.Select(def => new
            {
                def.Id, def.Name, def.Description, def.Metric, def.Threshold, def.Icon,
                Earned = earned.Any(a => a.AchievementId == def.Id),
                EarnedAtUtc = earned.FirstOrDefault(a => a.AchievementId == def.Id)?.EarnedAtUtc,
            }).ToList());
        }).WithTags("Achievements");

        api.MapPost("/achievements/player/{playerId}/evaluate",
            (string playerId, IBibliochampStore store, HttpContext context) =>
        {
            lock (store.Sync)
            {
                if (EndpointHelpers.FindPlayer(store, playerId) is null)
                    return Problems.NotFound("Player", playerId);
                var newly = EndpointHelpers.EvaluateAchievements(store, playerId);
                EndpointHelpers.Audit(store, context, "evaluate", "achievements", playerId,
                    $"newlyEarned={newly.Count}");
                return Results.Ok(new { PlayerId = playerId, NewlyEarned = newly });
            }
        }).WithTags("Achievements");
    }
}
