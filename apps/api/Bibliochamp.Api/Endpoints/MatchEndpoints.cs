// ============================================================================
// Purpose: Match routes. Creation selects questions server-side; every action
//          (answer / pass / steal / decline / next / finish / forfeit /
//          rematch) runs through the server-authoritative MatchEngine with
//          idempotency-key support. Clients never submit points.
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

public static class MatchEndpoints
{
    public static RouteGroupBuilder MapMatches(this RouteGroupBuilder api)
    {
        api.MapGet("/matches", (IBibliochampStore store, HttpContext context) =>
        {
            var phase = context.Request.Query["phase"].ToString();
            var playerId = context.Request.Query["playerId"].ToString();
            var matches = store.Matches.AsEnumerable();
            if (!string.IsNullOrWhiteSpace(phase))
                matches = matches.Where(m => string.Equals(m.Phase, phase, StringComparison.OrdinalIgnoreCase));
            if (!string.IsNullOrWhiteSpace(playerId))
                matches = matches.Where(m => m.PlayerIds.Contains(playerId));
            return Results.Ok(EndpointHelpers.Page(
                matches.OrderByDescending(m => m.CreatedAtUtc)
                    .Select(m => EndpointHelpers.ToDto(store, m)), context));
        }).WithTags("Matches");

        api.MapGet("/matches/active", (IBibliochampStore store, HttpContext context) =>
            Results.Ok(EndpointHelpers.Page(
                store.Matches
                    .Where(m => m.Phase is MatchPhases.Lobby or MatchPhases.AwaitingAnswer
                        or MatchPhases.StealAvailable or MatchPhases.Resolved)
                    .OrderByDescending(m => m.CreatedAtUtc)
                    .Select(m => EndpointHelpers.ToDto(store, m)), context)))
            .WithTags("Matches");

        api.MapGet("/matches/completed", (IBibliochampStore store, HttpContext context) =>
            Results.Ok(EndpointHelpers.Page(
                store.Matches
                    .Where(m => m.Phase is MatchPhases.Finished or MatchPhases.Forfeited)
                    .OrderByDescending(m => m.FinishedAtUtc ?? m.CreatedAtUtc)
                    .Select(m => EndpointHelpers.ToDto(store, m)), context)))
            .WithTags("Matches");

        api.MapGet("/matches/player/{playerId}", (string playerId, IBibliochampStore store, HttpContext context) =>
            Results.Ok(EndpointHelpers.Page(
                store.Matches.Where(m => m.PlayerIds.Contains(playerId))
                    .OrderByDescending(m => m.CreatedAtUtc)
                    .Select(m => EndpointHelpers.ToDto(store, m)), context)))
            .WithTags("Matches");

        api.MapPost("/matches", (MatchCreateRequest request, IBibliochampStore store, HttpContext context) =>
        {
            var replay = EndpointHelpers.IdempotentReplay<MatchDto>(
                store, context, "matches:create",
                id => store.Matches.FirstOrDefault(m => m.Id == id) is { } m
                    ? EndpointHelpers.ToDto(store, m) : null);
            if (replay is not null) return replay;

            lock (store.Sync)
            {
                return EndpointHelpers.GameAction(() =>
                {
                    var match = CreateMatch(store, request);
                    store.Matches.Add(match);
                    EndpointHelpers.RememberIdempotency(store, context, "matches:create", match.Id);
                    EndpointHelpers.Audit(store, context, "create", "match", match.Id,
                        $"mode={match.Mode} players={string.Join(",", match.PlayerIds)} questions={match.QuestionIds.Count}");
                    return Results.Created($"/api/v1/matches/{match.Id}", EndpointHelpers.ToDto(store, match));
                });
            }
        }).WithTags("Matches");

        api.MapGet("/matches/{id}", (string id, IBibliochampStore store) =>
        {
            var match = Find(store, id);
            return match is null ? Problems.NotFound("Match", id) : Results.Ok(EndpointHelpers.ToDto(store, match));
        }).WithTags("Matches");

        api.MapDelete("/matches/{id}", (string id, IBibliochampStore store, HttpContext context) =>
        {
            lock (store.Sync)
            {
                var match = Find(store, id);
                if (match is null) return Problems.NotFound("Match", id);
                if (match.Phase is MatchPhases.AwaitingAnswer or MatchPhases.StealAvailable)
                    return Problems.Conflict("An in-progress match cannot be deleted; finish or forfeit it first.");
                store.Matches.Remove(match);
                EndpointHelpers.Audit(store, context, "delete", "match", id);
                return Results.NoContent();
            }
        }).WithTags("Matches");

        api.MapGet("/matches/{id}/state", (string id, IBibliochampStore store) =>
        {
            var match = Find(store, id);
            return match is null ? Problems.NotFound("Match", id) : Results.Ok(EndpointHelpers.ToDto(store, match));
        }).WithTags("Matches");

        api.MapGet("/matches/{id}/scoreboard", (string id, IBibliochampStore store) =>
        {
            var match = Find(store, id);
            if (match is null) return Problems.NotFound("Match", id);
            return Results.Ok(new
            {
                MatchId = match.Id,
                match.Phase,
                Rows = match.PlayerIds.Select(playerId => new
                {
                    PlayerId = playerId,
                    DisplayName = EndpointHelpers.FindPlayer(store, playerId)?.DisplayName ?? playerId,
                    Score = match.Scores.GetValueOrDefault(playerId),
                    Streak = match.Streaks.GetValueOrDefault(playerId),
                    BestStreak = match.BestStreaks.GetValueOrDefault(playerId),
                    Correct = match.CorrectCounts.GetValueOrDefault(playerId),
                }).OrderByDescending(r => r.Score).ToList(),
                match.WinnerId,
                match.IsTie,
            });
        }).WithTags("Matches");

        api.MapGet("/matches/{id}/history", (string id, IBibliochampStore store) =>
        {
            var match = Find(store, id);
            return match is null ? Problems.NotFound("Match", id) : Results.Ok(match.History);
        }).WithTags("Matches");

        api.MapGet("/matches/{id}/current-question", (string id, IBibliochampStore store) =>
        {
            var match = Find(store, id);
            if (match is null) return Problems.NotFound("Match", id);
            var question = match.CurrentQuestionId is null
                ? null : EndpointHelpers.FindQuestion(store, match.CurrentQuestionId);
            if (question is null) return Problems.NotFound("Question", match.CurrentQuestionId ?? "");
            // Hidden while live; revealed only once resolved.
            return match.Phase == MatchPhases.Resolved
                ? Results.Ok(QuestionRevealedDto.From(question))
                : Results.Ok(QuestionPublicDto.From(question));
        }).WithTags("Matches");

        api.MapGet("/matches/{id}/result", (string id, IBibliochampStore store) =>
        {
            var match = Find(store, id);
            if (match is null) return Problems.NotFound("Match", id);
            if (match.Phase is not (MatchPhases.Finished or MatchPhases.Forfeited))
                return Problems.Conflict($"Match is still '{match.Phase}'; no result yet.");
            return Results.Ok(new
            {
                MatchId = match.Id,
                match.Phase,
                match.WinnerId,
                match.IsTie,
                match.Scores,
                match.BestStreaks,
                match.FinishedAtUtc,
            });
        }).WithTags("Matches");

        api.MapPost("/matches/{id}/start", (string id, IBibliochampStore store, HttpContext context) =>
            Mutate(store, context, id, "start", match =>
            {
                MatchEngine.Start(match);
                return Results.Ok(EndpointHelpers.ToDto(store, match));
            })).WithTags("Matches");

        api.MapPost("/matches/{id}/answer",
            (string id, MatchActionRequest request, IBibliochampStore store, HttpContext context) =>
            Mutate(store, context, id, "answer", match =>
            {
                var playerId = RequirePlayer(request);
                if (request.ChoiceIndex is null)
                    throw new GameRuleException("choiceIndex is required.", 400);
                var result = MatchEngine.Answer(
                    match, qid => EndpointHelpers.FindQuestion(store, qid),
                    playerId, request.ChoiceIndex.Value,
                    EndpointHelpers.IdempotencyKey(context, request.IdempotencyKey));
                return Results.Ok(result);
            })).WithTags("Matches");

        api.MapPost("/matches/{id}/pass",
            (string id, MatchActionRequest request, IBibliochampStore store, HttpContext context) =>
            Mutate(store, context, id, "pass", match =>
                Results.Ok(MatchEngine.Pass(
                    match, qid => EndpointHelpers.FindQuestion(store, qid),
                    RequirePlayer(request),
                    EndpointHelpers.IdempotencyKey(context, request.IdempotencyKey)))))
            .WithTags("Matches");

        api.MapPost("/matches/{id}/steal",
            (string id, MatchActionRequest request, IBibliochampStore store, HttpContext context) =>
            Mutate(store, context, id, "steal", match =>
            {
                if (request.ChoiceIndex is null)
                    throw new GameRuleException("choiceIndex is required.", 400);
                return Results.Ok(MatchEngine.Steal(
                    match, qid => EndpointHelpers.FindQuestion(store, qid),
                    RequirePlayer(request), request.ChoiceIndex.Value,
                    EndpointHelpers.IdempotencyKey(context, request.IdempotencyKey)));
            })).WithTags("Matches");

        api.MapPost("/matches/{id}/steal/decline",
            (string id, MatchActionRequest request, IBibliochampStore store, HttpContext context) =>
            Mutate(store, context, id, "steal-decline", match =>
                Results.Ok(MatchEngine.DeclineSteal(
                    match, qid => EndpointHelpers.FindQuestion(store, qid),
                    RequirePlayer(request),
                    EndpointHelpers.IdempotencyKey(context, request.IdempotencyKey)))))
            .WithTags("Matches");

        api.MapPost("/matches/{id}/next", (string id, IBibliochampStore store, HttpContext context) =>
            Mutate(store, context, id, "next", match =>
            {
                var finished = MatchEngine.Next(match);
                if (finished) EndpointHelpers.ApplyMatchStats(store, match);
                return Results.Ok(EndpointHelpers.ToDto(store, match));
            })).WithTags("Matches");

        api.MapPost("/matches/{id}/finish", (string id, IBibliochampStore store, HttpContext context) =>
            Mutate(store, context, id, "finish", match =>
            {
                MatchEngine.Finish(match);
                EndpointHelpers.ApplyMatchStats(store, match);
                AdvanceChampionshipIfLinked(store, match);
                return Results.Ok(EndpointHelpers.ToDto(store, match));
            })).WithTags("Matches");

        api.MapPost("/matches/{id}/forfeit",
            (string id, MatchActionRequest request, IBibliochampStore store, HttpContext context) =>
            Mutate(store, context, id, "forfeit", match =>
            {
                MatchEngine.Forfeit(match, RequirePlayer(request));
                EndpointHelpers.ApplyMatchStats(store, match);
                AdvanceChampionshipIfLinked(store, match);
                return Results.Ok(EndpointHelpers.ToDto(store, match));
            })).WithTags("Matches");

        api.MapPost("/matches/{id}/rematch", (string id, IBibliochampStore store, HttpContext context) =>
        {
            lock (store.Sync)
            {
                var original = Find(store, id);
                if (original is null) return Problems.NotFound("Match", id);
                return EndpointHelpers.GameAction(() =>
                {
                    // Fresh deterministic selection, seeded off the original so
                    // a rematch is a new set rather than a replay.
                    var pool = store.Questions.AsEnumerable();
                    if (!string.IsNullOrWhiteSpace(original.BookFilter))
                        pool = pool.Where(q => q.Book == original.BookFilter);
                    if (!string.IsNullOrWhiteSpace(original.DifficultyFilter))
                        pool = pool.Where(q => q.Difficulty == original.DifficultyFilter);
                    var poolList = pool.ToList();
                    if (poolList.Count == 0) poolList = store.Questions.ToList();
                    var questions = QuestionSelectionService.Select(
                        poolList, original.QuestionIds.Count, $"rematch:{original.Id}:{store.Matches.Count}");
                    var rematch = MatchEngine.Create(
                        store.NextId("match"), original.PlayerIds,
                        questions.Select(q => q.Id).ToList(),
                        original.Mode, original.BookFilter, original.DifficultyFilter);
                    MatchEngine.Start(rematch);
                    store.Matches.Add(rematch);
                    EndpointHelpers.Audit(store, context, "rematch", "match", rematch.Id, $"of={original.Id}");
                    return Results.Created($"/api/v1/matches/{rematch.Id}", EndpointHelpers.ToDto(store, rematch));
                });
            }
        }).WithTags("Matches");

        return api;
    }

    private static Match? Find(IBibliochampStore store, string id)
        => store.Matches.FirstOrDefault(m => m.Id == id);

    private static string RequirePlayer(MatchActionRequest request)
        => string.IsNullOrWhiteSpace(request.PlayerId)
            ? throw new GameRuleException("playerId is required.", 400)
            : request.PlayerId;

    /// <summary>Locks, loads, runs one engine mutation, audits it.</summary>
    private static IResult Mutate(
        IBibliochampStore store, HttpContext context, string id, string action,
        Func<Match, IResult> body)
    {
        lock (store.Sync)
        {
            var match = Find(store, id);
            if (match is null) return Problems.NotFound("Match", id);
            return EndpointHelpers.GameAction(() =>
            {
                var result = body(match);
                EndpointHelpers.Audit(store, context, action, "match", id, $"phase={match.Phase}");
                return result;
            });
        }
    }

    /// <summary>Validates players/filters and builds a started match.</summary>
    public static Match CreateMatch(IBibliochampStore store, MatchCreateRequest request)
    {
        if (request.PlayerIds is null || request.PlayerIds.Count is < 1 or > 2)
            throw new GameRuleException("playerIds must contain one (solo) or two (duel) players.", 400);
        foreach (var playerId in request.PlayerIds)
        {
            var player = EndpointHelpers.FindPlayer(store, playerId)
                ?? throw new GameRuleException($"Player '{playerId}' was not found.", 404);
            if (player.IsSuspended)
                throw new GameRuleException($"Player '{playerId}' is suspended.", 403);
        }
        var mode = string.IsNullOrWhiteSpace(request.Mode)
            ? (request.PlayerIds.Count == 1 ? "solo" : "duel")
            : request.Mode;
        if (mode is not ("duel" or "solo" or "championship" or "daily"))
            throw new GameRuleException("mode must be one of: duel, solo, championship, daily.", 400);
        if (!string.IsNullOrWhiteSpace(request.Book) && BibleBooks.Find(request.Book) is null)
            throw new GameRuleException($"book '{request.Book}' is not one of the 66 canonical books.", 400);
        if (!string.IsNullOrWhiteSpace(request.Difficulty) &&
            Array.IndexOf(DomainValues.Difficulties, request.Difficulty) < 0)
            throw new GameRuleException(
                $"difficulty must be one of: {string.Join(", ", DomainValues.Difficulties)}.", 400);

        List<string> questionIds;
        if (request.QuestionIds is { Count: > 0 })
        {
            foreach (var questionId in request.QuestionIds)
            {
                if (EndpointHelpers.FindQuestion(store, questionId) is null)
                    throw new GameRuleException($"Question '{questionId}' was not found.", 404);
            }
            questionIds = request.QuestionIds.Distinct().ToList();
        }
        else
        {
            var pool = store.Questions.AsEnumerable();
            if (!string.IsNullOrWhiteSpace(request.Book))
                pool = pool.Where(q => string.Equals(q.Book, request.Book, StringComparison.OrdinalIgnoreCase));
            if (!string.IsNullOrWhiteSpace(request.Testament))
                pool = pool.Where(q => string.Equals(q.Testament, request.Testament, StringComparison.OrdinalIgnoreCase));
            if (!string.IsNullOrWhiteSpace(request.Category))
                pool = pool.Where(q => string.Equals(q.Category, request.Category, StringComparison.OrdinalIgnoreCase));
            if (!string.IsNullOrWhiteSpace(request.Difficulty))
                pool = pool.Where(q => string.Equals(q.Difficulty, request.Difficulty, StringComparison.OrdinalIgnoreCase));
            var poolList = pool.ToList();
            var count = Math.Clamp(request.QuestionCount <= 0 ? 10 : request.QuestionCount, 1, 50);
            if (poolList.Count == 0)
                throw new GameRuleException(
                    "No questions match those filters in the current bank. Import the full bank or widen the filters.", 422);
            var seed = string.IsNullOrWhiteSpace(request.Seed)
                ? Guid.NewGuid().ToString("N") : request.Seed;
            questionIds = QuestionSelectionService.Select(poolList, count, seed)
                .Select(q => q.Id).ToList();
        }

        var match = MatchEngine.Create(
            store.NextId("match"), request.PlayerIds, questionIds, mode,
            request.Book, request.Difficulty);
        match.ChampionshipId = request.ChampionshipId;
        match.BracketMatchId = request.BracketMatchId;
        MatchEngine.Start(match);
        return match;
    }

    /// <summary>When a championship-linked match ends, advance its bracket slot.</summary>
    private static void AdvanceChampionshipIfLinked(IBibliochampStore store, Match match)
    {
        if (match.ChampionshipId is null || match.BracketMatchId is null || match.WinnerId is null)
            return;
        var championship = store.Championships.FirstOrDefault(c => c.Id == match.ChampionshipId);
        if (championship is null) return;
        try
        {
            var champion = BracketService.Advance(championship.Bracket, match.BracketMatchId, match.WinnerId);
            if (champion is not null)
            {
                championship.ChampionId = champion;
                championship.Status = "finished";
                if (EndpointHelpers.FindPlayer(store, champion) is { } winner)
                {
                    winner.ChampionshipsWon++;
                    EndpointHelpers.EvaluateAchievements(store, champion);
                }
            }
        }
        catch (GameRuleException)
        {
            // Bracket already advanced (e.g. recorded manually); match result stands.
        }
    }
}
