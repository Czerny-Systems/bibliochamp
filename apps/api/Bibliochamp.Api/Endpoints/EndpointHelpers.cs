// ============================================================================
// Purpose: Shared endpoint plumbing: actor/audit, idempotency replay,
//          paging, CSV rendering, game-rule error mapping, and applying
//          finished-match aggregates to player profiles exactly once.
// Product: Bibliochamp by Czerny Systems (https://www.czernysystems.com)
// Copyright (c) 2026 Czerny Systems. All rights reserved. Proprietary.
// ============================================================================

// ===== Imports =====
using System;
using System.Collections.Generic;
using System.Text;
using Bibliochamp.Api.Data;
using Bibliochamp.Api.Domain;
using Bibliochamp.Api.Dtos;
using Bibliochamp.Api.Services;
using Bibliochamp.Api.Validation;
using Microsoft.AspNetCore.Http;

// ===== Core Logic =====
namespace Bibliochamp.Api.Endpoints;

public static class EndpointHelpers
{
    /// <summary>Demo actor identity from header; production uses authenticated claims.</summary>
    public static string Actor(HttpContext context)
    {
        var actor = context.Request.Headers["X-User"].ToString();
        return string.IsNullOrWhiteSpace(actor) ? "demo-player" : actor;
    }

    public static string Role(HttpContext context)
    {
        var role = context.Request.Headers["X-Role"].ToString();
        return string.IsNullOrWhiteSpace(role) ? "Player" : role;
    }

    public static bool IsAdmin(HttpContext context)
        => string.Equals(Role(context), "Admin", StringComparison.OrdinalIgnoreCase);

    /// <summary>Admin guard result, or null when the caller is a demo admin.</summary>
    public static IResult? RequireAdmin(HttpContext context)
        => IsAdmin(context)
            ? null
            : Problems.Forbidden("Admin routes require the demo header 'X-Role: Admin' (labelled demo RBAC; production uses real authenticated claims).");

    public static void Audit(IBibliochampStore store, HttpContext context, string action, string entity, string id, string details = "")
        => store.AddAudit(Actor(context), action, entity, id, details);

    /// <summary>
    /// If the request carries an Idempotency-Key already seen for this scope,
    /// return the originally created entity instead of creating a duplicate.
    /// </summary>
    public static IResult? IdempotentReplay<T>(
        IBibliochampStore store, HttpContext context, string scope, Func<string, T?> findById) where T : class
    {
        var key = context.Request.Headers["Idempotency-Key"].ToString();
        if (!IdempotencyService.IsValidKey(key)) return null;
        lock (store.Sync)
        {
            if (store.IdempotencyKeys.TryGetValue(scope + ":" + key, out var existingId))
            {
                var existing = findById(existingId);
                if (existing is not null) return Results.Ok(existing);
            }
        }
        return null;
    }

    public static void RememberIdempotency(IBibliochampStore store, HttpContext context, string scope, string entityId)
    {
        var key = context.Request.Headers["Idempotency-Key"].ToString();
        if (!IdempotencyService.IsValidKey(key)) return;
        lock (store.Sync)
        {
            store.IdempotencyKeys[scope + ":" + key] = entityId;
        }
    }

    /// <summary>Idempotency key from header, falling back to the request body value.</summary>
    public static string? IdempotencyKey(HttpContext context, string? bodyKey)
    {
        var header = context.Request.Headers["Idempotency-Key"].ToString();
        return IdempotencyService.IsValidKey(header) ? header : bodyKey;
    }

    /// <summary>Optional ?skip=&take= paging; defaults return the full demo list.</summary>
    public static List<T> Page<T>(IEnumerable<T> source, HttpContext context)
    {
        var query = context.Request.Query;
        var skip = int.TryParse(query["skip"], out var parsedSkip) ? Math.Max(0, parsedSkip) : 0;
        var take = int.TryParse(query["take"], out var parsedTake) ? Math.Clamp(parsedTake, 1, 1000) : 1000;
        return source.Skip(skip).Take(take).ToList();
    }

    public static string CsvEscape(object? value)
    {
        var text = value?.ToString() ?? "";
        return text.Contains(',') || text.Contains('"') || text.Contains('\n')
            ? "\"" + text.Replace("\"", "\"\"") + "\""
            : text;
    }

    public static IResult Csv(string fileName, IEnumerable<string> header, IEnumerable<IEnumerable<object?>> rows)
    {
        var builder = new StringBuilder();
        builder.AppendLine(string.Join(",", header.Select(CsvEscape)));
        foreach (var row in rows)
            builder.AppendLine(string.Join(",", row.Select(CsvEscape)));
        return Results.Text(builder.ToString(), "text/csv");
    }

    public static string Today() => DailyService.TodayKey();

    /// <summary>Runs a game-engine action, mapping rule violations to problem details.</summary>
    public static IResult GameAction(Func<IResult> action)
    {
        try
        {
            return action();
        }
        catch (GameRuleException ex)
        {
            return Results.Problem(title: "Game rule violation", detail: ex.Message, statusCode: ex.StatusCode);
        }
    }

    public static Question? FindQuestion(IBibliochampStore store, string id)
        => store.Questions.FirstOrDefault(q => q.Id == id);

    public static Player? FindPlayer(IBibliochampStore store, string id)
        => store.Players.FirstOrDefault(p => p.Id == id);

    public static MatchDto ToDto(IBibliochampStore store, Match match)
        => MatchDto.From(match, id => FindQuestion(store, id), ScoringService.MaxAttempts);

    /// <summary>
    /// Applies a finished/forfeited match to lifetime player aggregates.
    /// Guarded by Match.StatsApplied so finish/next/rematch replays and
    /// idempotent retries can never double-count. Caller holds store.Sync.
    /// </summary>
    public static void ApplyMatchStats(IBibliochampStore store, Match match)
    {
        if (match.StatsApplied) return;
        if (match.Phase is not (MatchPhases.Finished or MatchPhases.Forfeited)) return;
        match.StatsApplied = true;

        foreach (var playerId in match.PlayerIds)
        {
            var player = FindPlayer(store, playerId);
            if (player is null) continue;
            player.MatchesPlayed++;
            if (match.WinnerId == playerId) player.MatchesWon++;
            player.TotalPoints += match.Scores.GetValueOrDefault(playerId);
            player.BestStreak = Math.Max(player.BestStreak, match.BestStreaks.GetValueOrDefault(playerId));
            player.CurrentStreak = match.Streaks.GetValueOrDefault(playerId);
            player.UpdatedAtUtc = DateTime.UtcNow;
        }
        foreach (var turn in match.History)
        {
            var player = FindPlayer(store, turn.PlayerId);
            if (player is null) continue;
            if (turn.Action is "answer" or "steal")
            {
                player.QuestionsAnswered++;
                if (turn.WasCorrect == true) player.QuestionsCorrect++;
            }
            if (turn.Action == "steal" && turn.WasCorrect == true) player.StealsWon++;
        }
        // Award any newly earned achievements for participants.
        foreach (var playerId in match.PlayerIds)
            EvaluateAchievements(store, playerId);
    }

    /// <summary>Awards newly qualified achievements; returns the new definitions.</summary>
    public static List<AchievementDef> EvaluateAchievements(IBibliochampStore store, string playerId)
    {
        var player = FindPlayer(store, playerId);
        if (player is null) return new List<AchievementDef>();
        var booksCompleted = store.StudyProgress.Count(s => s.PlayerId == playerId && s.Completed);
        var already = store.PlayerAchievements
            .Where(a => a.PlayerId == playerId).Select(a => a.AchievementId);
        var newly = AchievementService.NewlyEarned(player, already, booksCompleted);
        foreach (var def in newly)
        {
            store.PlayerAchievements.Add(new PlayerAchievement
            {
                Id = store.NextId("achievement"),
                PlayerId = playerId,
                AchievementId = def.Id,
                EarnedAtUtc = DateTime.UtcNow,
            });
        }
        return newly;
    }
}
