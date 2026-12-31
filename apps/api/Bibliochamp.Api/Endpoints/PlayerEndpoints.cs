// ============================================================================
// Purpose: Player CRUD and per-player views (stats, history, achievements,
//          bookmarks, notes, study progress, matches, rank). Lifetime
//          aggregates are server-owned; clients cannot write points.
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

public static class PlayerEndpoints
{
    public static RouteGroupBuilder MapPlayers(this RouteGroupBuilder api)
    {
        api.MapGet("/players", (IBibliochampStore store, HttpContext context) =>
        {
            var search = context.Request.Query["search"].ToString();
            var players = store.Players.AsEnumerable();
            if (!string.IsNullOrWhiteSpace(search))
                players = players.Where(p => p.DisplayName.Contains(search, StringComparison.OrdinalIgnoreCase));
            return Results.Ok(EndpointHelpers.Page(
                players.OrderByDescending(p => p.TotalPoints).Select(PlayerDto.From), context));
        }).WithTags("Players");

        api.MapPost("/players", (PlayerWriteRequest request, IBibliochampStore store, HttpContext context) =>
        {
            var replay = EndpointHelpers.IdempotentReplay<PlayerDto>(
                store, context, "players:create",
                id => EndpointHelpers.FindPlayer(store, id) is { } p ? PlayerDto.From(p) : null);
            if (replay is not null) return replay;

            var invalid = new Validator()
                .Required(request.DisplayName, "displayName")
                .MaxLength(request.DisplayName, 80, "displayName")
                .Email(request.Email, "email")
                .ToProblem();
            if (invalid is not null) return invalid;

            lock (store.Sync)
            {
                if (store.Players.Any(p => string.Equals(
                        p.DisplayName, request.DisplayName!.Trim(), StringComparison.OrdinalIgnoreCase)))
                    return Problems.Conflict($"A player named '{request.DisplayName}' already exists.");
                var player = new Player
                {
                    Id = store.NextId("player"),
                    DisplayName = request.DisplayName!.Trim(),
                    Email = request.Email,
                    AvatarColor = string.IsNullOrWhiteSpace(request.AvatarColor) ? "#7c3aed" : request.AvatarColor,
                    Title = string.IsNullOrWhiteSpace(request.Title) ? "Challenger" : request.Title,
                    IsDemo = false,
                };
                store.Players.Add(player);
                EndpointHelpers.RememberIdempotency(store, context, "players:create", player.Id);
                EndpointHelpers.Audit(store, context, "create", "player", player.Id);
                return Results.Created($"/api/v1/players/{player.Id}", PlayerDto.From(player));
            }
        }).WithTags("Players");

        api.MapGet("/players/{id}", (string id, IBibliochampStore store) =>
        {
            var player = EndpointHelpers.FindPlayer(store, id);
            return player is null ? Problems.NotFound("Player", id) : Results.Ok(PlayerDto.From(player));
        }).WithTags("Players");

        api.MapPut("/players/{id}", (string id, PlayerWriteRequest request, IBibliochampStore store, HttpContext context) =>
            UpdatePlayer(id, request, store, context)).WithTags("Players");

        api.MapPatch("/players/{id}", (string id, PlayerWriteRequest request, IBibliochampStore store, HttpContext context) =>
            UpdatePlayer(id, request, store, context)).WithTags("Players");

        api.MapDelete("/players/{id}", (string id, IBibliochampStore store, HttpContext context) =>
        {
            lock (store.Sync)
            {
                var player = EndpointHelpers.FindPlayer(store, id);
                if (player is null) return Problems.NotFound("Player", id);
                if (store.Matches.Any(m => m.PlayerIds.Contains(id) &&
                        m.Phase is MatchPhases.AwaitingAnswer or MatchPhases.StealAvailable or MatchPhases.Resolved))
                    return Problems.Conflict("Player has an active match and cannot be deleted.");
                store.Players.Remove(player);
                EndpointHelpers.Audit(store, context, "delete", "player", id);
                return Results.NoContent();
            }
        }).WithTags("Players");

        api.MapGet("/players/{id}/stats", (string id, IBibliochampStore store) =>
        {
            var player = EndpointHelpers.FindPlayer(store, id);
            if (player is null) return Problems.NotFound("Player", id);
            return Results.Ok(new
            {
                PlayerId = player.Id,
                player.DisplayName,
                player.IsDemo,
                player.TotalPoints,
                player.MatchesPlayed,
                player.MatchesWon,
                WinRatePercent = player.MatchesPlayed == 0
                    ? 0d : Math.Round(100d * player.MatchesWon / player.MatchesPlayed, 1),
                player.QuestionsAnswered,
                player.QuestionsCorrect,
                player.AccuracyPercent,
                player.BestStreak,
                player.CurrentStreak,
                player.StealsWon,
                player.ChampionshipsWon,
                Rank = LeaderboardService.RankOf(store.Players, id),
                AchievementsEarned = store.PlayerAchievements.Count(a => a.PlayerId == id),
                BooksCompleted = store.StudyProgress.Count(s => s.PlayerId == id && s.Completed),
            });
        }).WithTags("Players");

        api.MapGet("/players/{id}/rank", (string id, IBibliochampStore store) =>
        {
            var player = EndpointHelpers.FindPlayer(store, id);
            if (player is null) return Problems.NotFound("Player", id);
            return Results.Ok(new
            {
                PlayerId = id,
                Rank = LeaderboardService.RankOf(store.Players, id),
                TotalPlayers = store.Players.Count,
                player.TotalPoints,
            });
        }).WithTags("Players");

        api.MapGet("/players/{id}/history", (string id, IBibliochampStore store, HttpContext context) =>
        {
            if (EndpointHelpers.FindPlayer(store, id) is null) return Problems.NotFound("Player", id);
            var matches = store.Matches
                .Where(m => m.PlayerIds.Contains(id))
                .OrderByDescending(m => m.CreatedAtUtc)
                .Select(m => EndpointHelpers.ToDto(store, m));
            return Results.Ok(EndpointHelpers.Page(matches, context));
        }).WithTags("Players");

        api.MapGet("/players/{id}/matches", (string id, IBibliochampStore store, HttpContext context) =>
        {
            if (EndpointHelpers.FindPlayer(store, id) is null) return Problems.NotFound("Player", id);
            var matches = store.Matches
                .Where(m => m.PlayerIds.Contains(id))
                .OrderByDescending(m => m.CreatedAtUtc)
                .Select(m => EndpointHelpers.ToDto(store, m));
            return Results.Ok(EndpointHelpers.Page(matches, context));
        }).WithTags("Players");

        api.MapGet("/players/{id}/achievements", (string id, IBibliochampStore store) =>
        {
            if (EndpointHelpers.FindPlayer(store, id) is null) return Problems.NotFound("Player", id);
            var earned = store.PlayerAchievements.Where(a => a.PlayerId == id).ToList();
            return Results.Ok(AchievementService.Catalog.Select(def => new
            {
                def.Id, def.Name, def.Description, def.Metric, def.Threshold, def.Icon,
                Earned = earned.Any(a => a.AchievementId == def.Id),
                EarnedAtUtc = earned.FirstOrDefault(a => a.AchievementId == def.Id)?.EarnedAtUtc,
            }).ToList());
        }).WithTags("Players");

        api.MapGet("/players/{id}/bookmarks", (string id, IBibliochampStore store) =>
        {
            if (EndpointHelpers.FindPlayer(store, id) is null) return Problems.NotFound("Player", id);
            return Results.Ok(store.Bookmarks.Where(b => b.PlayerId == id).ToList());
        }).WithTags("Players");

        api.MapGet("/players/{id}/notes", (string id, IBibliochampStore store) =>
        {
            if (EndpointHelpers.FindPlayer(store, id) is null) return Problems.NotFound("Player", id);
            return Results.Ok(store.Notes.Where(n => n.PlayerId == id)
                .OrderByDescending(n => n.UpdatedAtUtc).ToList());
        }).WithTags("Players");

        api.MapGet("/players/{id}/study-progress", (string id, IBibliochampStore store) =>
        {
            if (EndpointHelpers.FindPlayer(store, id) is null) return Problems.NotFound("Player", id);
            return Results.Ok(StudyEndpoints.ProgressForPlayer(store, id));
        }).WithTags("Players");

        return api;
    }

    private static IResult UpdatePlayer(
        string id, PlayerWriteRequest request, IBibliochampStore store, HttpContext context)
    {
        var invalid = new Validator()
            .MaxLength(request.DisplayName, 80, "displayName")
            .Email(request.Email, "email")
            .ToProblem();
        if (invalid is not null) return invalid;
        lock (store.Sync)
        {
            var player = EndpointHelpers.FindPlayer(store, id);
            if (player is null) return Problems.NotFound("Player", id);
            if (!string.IsNullOrWhiteSpace(request.DisplayName)) player.DisplayName = request.DisplayName.Trim();
            if (request.Email is not null) player.Email = request.Email;
            if (!string.IsNullOrWhiteSpace(request.AvatarColor)) player.AvatarColor = request.AvatarColor;
            if (!string.IsNullOrWhiteSpace(request.Title)) player.Title = request.Title;
            player.UpdatedAtUtc = DateTime.UtcNow;
            EndpointHelpers.Audit(store, context, "update", "player", id);
            return Results.Ok(PlayerDto.From(player));
        }
    }
}
