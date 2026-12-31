// ============================================================================
// Purpose: Server-authoritative game rules engine. Three attempts for the
//          question owner, then a one-shot steal for the opponent; scoring
//          is 100 / 60 / 30 by attempt, multiplied by difficulty; streaks
//          are tracked per player; idempotency keys make action replays
//          safe. Clients submit only a choice index - never points.
// Product: Bibliochamp by Czerny Systems (https://www.czernysystems.com)
// Copyright (c) 2026 Czerny Systems. All rights reserved. Proprietary.
// ============================================================================

// ===== Imports =====
using System;
using System.Collections.Generic;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using Bibliochamp.Api.Domain;

// ===== Core Logic =====
namespace Bibliochamp.Api.Services;

/// <summary>Published scoring table: base points by attempt, times difficulty.</summary>
public static class ScoringService
{
    public const int MaxAttempts = 3;
    public static readonly int[] AttemptBasePoints = { 100, 60, 30 };
    public const int StealBasePoints = 30;

    /// <summary>Difficulty multiplier applied to every base award.</summary>
    public static double DifficultyMultiplier(string? difficulty) => difficulty switch
    {
        "foundation" => 1.0,
        "disciple" => 1.5,
        "scholar" => 2.0,
        "champion" => 3.0,
        _ => 1.0,
    };

    /// <summary>Points for a correct answer on attempt 1, 2 or 3 (1-based).</summary>
    public static int PointsForAttempt(int attemptNumber, string? difficulty)
    {
        if (attemptNumber < 1 || attemptNumber > AttemptBasePoints.Length) return 0;
        return (int)Math.Round(AttemptBasePoints[attemptNumber - 1] * DifficultyMultiplier(difficulty));
    }

    /// <summary>Points for a successful steal (third-attempt base, times difficulty).</summary>
    public static int PointsForSteal(string? difficulty)
        => (int)Math.Round(StealBasePoints * DifficultyMultiplier(difficulty));
}

/// <summary>Idempotency-key shape rules shared by endpoints and the engine.</summary>
public static class IdempotencyService
{
    public static bool IsValidKey(string? key)
        => !string.IsNullOrWhiteSpace(key) && key.Length <= 128;

    public static string Scope(string matchId, string playerId, string action, string key)
        => $"{matchId}:{playerId}:{action}:{key}";
}

/// <summary>Deterministic hashing helpers (stable across processes and restarts).</summary>
public static class DeterministicHash
{
    /// <summary>SHA-256 of the input, first 8 bytes as an unsigned integer.</summary>
    public static ulong Of(string input)
    {
        var bytes = SHA256.HashData(Encoding.UTF8.GetBytes(input ?? ""));
        return BitConverter.ToUInt64(bytes, 0);
    }

    /// <summary>Stable index into a list of the given size for a seed string.</summary>
    public static int Index(string seed, int count)
        => count <= 0 ? 0 : (int)(Of(seed) % (ulong)count);
}

/// <summary>Deterministic question selection: same seed + pool = same order.</summary>
public static class QuestionSelectionService
{
    public static List<Question> Select(IEnumerable<Question> pool, int count, string seed)
        => pool
            .OrderBy(q => DeterministicHash.Of($"{seed}:{q.Id}"))
            .ThenBy(q => q.Id, StringComparer.Ordinal)
            .Take(Math.Max(0, count))
            .ToList();
}

/// <summary>Thrown for rule violations; endpoints map it to problem details.</summary>
public sealed class GameRuleException : Exception
{
    public int StatusCode { get; }
    public GameRuleException(string message, int statusCode = 409) : base(message)
        => StatusCode = statusCode;
}

/// <summary>
/// The match state machine. Pure with respect to persistence: it mutates the
/// supplied Match and reads questions through a lookup delegate, so it is
/// fully unit-testable without HTTP or a database.
/// </summary>
public static class MatchEngine
{
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
    };

    /// <summary>Creates a lobby match with zeroed score/streak tables.</summary>
    public static Match Create(
        string id, IReadOnlyList<string> playerIds, IReadOnlyList<string> questionIds,
        string mode = "duel", string? bookFilter = null, string? difficultyFilter = null)
    {
        if (playerIds.Count is < 1 or > 2)
            throw new GameRuleException("A match needs one (solo) or two (duel) players.", 400);
        if (playerIds.Distinct().Count() != playerIds.Count)
            throw new GameRuleException("Players in a match must be distinct.", 400);
        if (questionIds.Count == 0)
            throw new GameRuleException("A match needs at least one question.", 400);

        var match = new Match
        {
            Id = id,
            PlayerIds = playerIds.ToList(),
            QuestionIds = questionIds.ToList(),
            Mode = mode,
            BookFilter = bookFilter,
            DifficultyFilter = difficultyFilter,
            Phase = MatchPhases.Lobby,
        };
        foreach (var playerId in match.PlayerIds)
        {
            match.Scores[playerId] = 0;
            match.Streaks[playerId] = 0;
            match.BestStreaks[playerId] = 0;
            match.CorrectCounts[playerId] = 0;
        }
        return match;
    }

    /// <summary>Lobby -> awaiting-answer, first player owns the first question.</summary>
    public static Match Start(Match match)
    {
        if (match.Phase != MatchPhases.Lobby)
            throw new GameRuleException($"Match cannot start from phase '{match.Phase}'.");
        match.Phase = MatchPhases.AwaitingAnswer;
        match.CurrentIndex = 0;
        match.CurrentPlayerId = match.PlayerIds[0];
        match.StealPlayerId = null;
        match.AttemptsUsed = 0;
        match.StartedAtUtc = DateTime.UtcNow;
        return match;
    }

    private static Question CurrentQuestion(Match match, Func<string, Question?> findQuestion)
    {
        var id = match.CurrentQuestionId
            ?? throw new GameRuleException("The match has no current question.");
        return findQuestion(id)
            ?? throw new GameRuleException($"Question '{id}' no longer exists.", 422);
    }

    private static MatchActionResult? Replay(Match match, string playerId, string action, string? key)
    {
        if (!IdempotencyService.IsValidKey(key)) return null;
        var scope = IdempotencyService.Scope(match.Id, playerId, action, key!);
        if (!match.ProcessedIdempotency.TryGetValue(scope, out var json)) return null;
        var stored = JsonSerializer.Deserialize<MatchActionResult>(json, JsonOptions);
        if (stored is null) return null;
        stored.IdempotentReplay = true;
        return stored;
    }

    private static MatchActionResult Remember(
        Match match, string playerId, string action, string? key, MatchActionResult result)
    {
        if (IdempotencyService.IsValidKey(key))
        {
            var scope = IdempotencyService.Scope(match.Id, playerId, action, key!);
            match.ProcessedIdempotency[scope] = JsonSerializer.Serialize(result, JsonOptions);
        }
        return result;
    }

    private static MatchActionResult Snapshot(
        Match match, string action, string playerId, bool? wasCorrect, int points,
        bool resolved, Question? reveal, string message)
        => new()
        {
            MatchId = match.Id,
            Action = action,
            PlayerId = playerId,
            WasCorrect = wasCorrect,
            PointsAwarded = points,
            AttemptsUsed = match.AttemptsUsed,
            AttemptsRemaining = Math.Max(0, ScoringService.MaxAttempts - match.AttemptsUsed),
            Phase = match.Phase,
            NextPlayerId = match.Phase == MatchPhases.StealAvailable ? match.StealPlayerId : match.CurrentPlayerId,
            QuestionResolved = resolved,
            // The answer is revealed only once the question is resolved.
            CorrectIndex = resolved && reveal is not null ? reveal.CorrectIndex : null,
            Explanation = resolved && reveal is not null ? reveal.Explanation : null,
            Scores = new Dictionary<string, int>(match.Scores),
            Streaks = new Dictionary<string, int>(match.Streaks),
            Message = message,
        };

    private static void Record(
        Match match, string playerId, string action, int? choice, bool? correct, int points, int attempt)
        => match.History.Add(new TurnRecord
        {
            Sequence = match.History.Count + 1,
            QuestionId = match.CurrentQuestionId ?? "",
            PlayerId = playerId,
            Action = action,
            ChoiceIndex = choice,
            WasCorrect = correct,
            PointsAwarded = points,
            AttemptNumber = attempt,
            AtUtc = DateTime.UtcNow,
        });

    private static void Award(Match match, string playerId, int points)
    {
        match.Scores[playerId] = match.Scores.GetValueOrDefault(playerId) + points;
        match.CorrectCounts[playerId] = match.CorrectCounts.GetValueOrDefault(playerId) + 1;
        var streak = match.Streaks.GetValueOrDefault(playerId) + 1;
        match.Streaks[playerId] = streak;
        if (streak > match.BestStreaks.GetValueOrDefault(playerId))
            match.BestStreaks[playerId] = streak;
    }

    private static void Resolve(Match match)
    {
        match.Phase = MatchPhases.Resolved;
        match.StealPlayerId = null;
    }

    private static void OpenStealOrResolve(Match match)
    {
        var opponent = match.CurrentPlayerId is null ? null : match.OpponentOf(match.CurrentPlayerId);
        if (opponent is null)
        {
            Resolve(match);
        }
        else
        {
            match.Phase = MatchPhases.StealAvailable;
            match.StealPlayerId = opponent;
        }
    }

    /// <summary>
    /// Owner answers. Correct: attempt-based points, question resolves.
    /// Wrong: attempts increment and the streak breaks; after the third wrong
    /// attempt the steal opens for the opponent (or the question resolves solo).
    /// </summary>
    public static MatchActionResult Answer(
        Match match, Func<string, Question?> findQuestion,
        string playerId, int choiceIndex, string? idempotencyKey = null)
    {
        var replay = Replay(match, playerId, "answer", idempotencyKey);
        if (replay is not null) return replay;

        if (match.Phase != MatchPhases.AwaitingAnswer)
            throw new GameRuleException($"Cannot answer while the match is '{match.Phase}'.");
        if (playerId != match.CurrentPlayerId)
            throw new GameRuleException("It is not this player's question.", 403);
        if (choiceIndex < 0 || choiceIndex > 3)
            throw new GameRuleException("choiceIndex must be between 0 and 3.", 400);

        var question = CurrentQuestion(match, findQuestion);
        match.AttemptsUsed++;
        var attempt = match.AttemptsUsed;
        var correct = choiceIndex == question.CorrectIndex;
        MatchActionResult result;
        if (correct)
        {
            var points = ScoringService.PointsForAttempt(attempt, question.Difficulty);
            Award(match, playerId, points);
            Record(match, playerId, "answer", choiceIndex, true, points, attempt);
            Resolve(match);
            result = Snapshot(match, "answer", playerId, true, points, true, question,
                $"Correct on attempt {attempt}.");
        }
        else
        {
            match.Streaks[playerId] = 0;
            Record(match, playerId, "answer", choiceIndex, false, 0, attempt);
            if (attempt >= ScoringService.MaxAttempts)
            {
                OpenStealOrResolve(match);
                var resolved = match.Phase == MatchPhases.Resolved;
                result = Snapshot(match, "answer", playerId, false, 0, resolved,
                    resolved ? question : null,
                    resolved ? "Out of attempts." : "Out of attempts. The steal is open.");
            }
            else
            {
                result = Snapshot(match, "answer", playerId, false, 0, false, null,
                    $"Not correct. {ScoringService.MaxAttempts - attempt} attempt(s) remain.");
            }
        }
        return Remember(match, playerId, "answer", idempotencyKey, result);
    }

    /// <summary>Owner passes: the steal opens for the opponent, or the question resolves solo.</summary>
    public static MatchActionResult Pass(
        Match match, Func<string, Question?> findQuestion,
        string playerId, string? idempotencyKey = null)
    {
        var replay = Replay(match, playerId, "pass", idempotencyKey);
        if (replay is not null) return replay;
        if (match.Phase != MatchPhases.AwaitingAnswer)
            throw new GameRuleException($"Cannot pass while the match is '{match.Phase}'.");
        if (playerId != match.CurrentPlayerId)
            throw new GameRuleException("It is not this player's question.", 403);

        var question = CurrentQuestion(match, findQuestion);
        match.Streaks[playerId] = 0;
        Record(match, playerId, "pass", null, null, 0, match.AttemptsUsed);
        OpenStealOrResolve(match);
        var resolved = match.Phase == MatchPhases.Resolved;
        var result = Snapshot(match, "pass", playerId, null, 0, resolved,
            resolved ? question : null,
            resolved ? "Passed." : "Passed. The steal is open.");
        return Remember(match, playerId, "pass", idempotencyKey, result);
    }

    /// <summary>
    /// Opponent's single steal attempt. Correct earns the steal base (30 x
    /// difficulty) regardless of how the question was surrendered; either way
    /// the question resolves and the answer is revealed.
    /// </summary>
    public static MatchActionResult Steal(
        Match match, Func<string, Question?> findQuestion,
        string playerId, int choiceIndex, string? idempotencyKey = null)
    {
        var replay = Replay(match, playerId, "steal", idempotencyKey);
        if (replay is not null) return replay;
        if (match.Phase != MatchPhases.StealAvailable)
            throw new GameRuleException("No steal is available right now.");
        if (playerId != match.StealPlayerId)
            throw new GameRuleException("Only the opponent may steal this question.", 403);
        if (choiceIndex < 0 || choiceIndex > 3)
            throw new GameRuleException("choiceIndex must be between 0 and 3.", 400);

        var question = CurrentQuestion(match, findQuestion);
        var correct = choiceIndex == question.CorrectIndex;
        int points = 0;
        if (correct)
        {
            points = ScoringService.PointsForSteal(question.Difficulty);
            Award(match, playerId, points);
        }
        else
        {
            match.Streaks[playerId] = 0;
        }
        Record(match, playerId, "steal", choiceIndex, correct, points, 1);
        Resolve(match);
        var result = Snapshot(match, "steal", playerId, correct, points, true, question,
            correct ? "Steal successful." : "Steal missed.");
        return Remember(match, playerId, "steal", idempotencyKey, result);
    }

    /// <summary>Opponent declines the steal; the question resolves with no points.</summary>
    public static MatchActionResult DeclineSteal(
        Match match, Func<string, Question?> findQuestion,
        string playerId, string? idempotencyKey = null)
    {
        var replay = Replay(match, playerId, "steal-decline", idempotencyKey);
        if (replay is not null) return replay;
        if (match.Phase != MatchPhases.StealAvailable)
            throw new GameRuleException("No steal is available right now.");
        if (playerId != match.StealPlayerId)
            throw new GameRuleException("Only the opponent may decline this steal.", 403);

        var question = CurrentQuestion(match, findQuestion);
        Record(match, playerId, "steal-decline", null, null, 0, 0);
        Resolve(match);
        var result = Snapshot(match, "steal-decline", playerId, null, 0, true, question, "Steal declined.");
        return Remember(match, playerId, "steal-decline", idempotencyKey, result);
    }

    /// <summary>
    /// Resolved -> next question (ownership alternates in a duel), or -> finished
    /// when the question set is exhausted. Returns true when the match finished.
    /// </summary>
    public static bool Next(Match match)
    {
        if (match.Phase != MatchPhases.Resolved)
            throw new GameRuleException($"Cannot advance while the match is '{match.Phase}'.");
        if (match.CurrentIndex + 1 >= match.QuestionIds.Count)
        {
            Finish(match);
            return true;
        }
        var previousOwner = match.CurrentPlayerId;
        match.CurrentIndex++;
        match.AttemptsUsed = 0;
        match.StealPlayerId = null;
        match.CurrentPlayerId = previousOwner is null
            ? match.PlayerIds[0]
            : match.OpponentOf(previousOwner) ?? previousOwner;
        match.Phase = MatchPhases.AwaitingAnswer;
        return false;
    }

    /// <summary>Ends the match now and computes the winner (tie = no winner).</summary>
    public static Match Finish(Match match)
    {
        if (match.Phase is MatchPhases.Finished or MatchPhases.Forfeited)
            throw new GameRuleException($"The match is already '{match.Phase}'.");
        match.Phase = MatchPhases.Finished;
        match.FinishedAtUtc = DateTime.UtcNow;
        ComputeWinner(match);
        return match;
    }

    /// <summary>The forfeiting player loses immediately, whatever the score.</summary>
    public static Match Forfeit(Match match, string playerId)
    {
        if (!match.PlayerIds.Contains(playerId))
            throw new GameRuleException("Only a match player can forfeit.", 403);
        if (match.Phase is MatchPhases.Finished or MatchPhases.Forfeited)
            throw new GameRuleException($"The match is already '{match.Phase}'.");
        match.Phase = MatchPhases.Forfeited;
        match.FinishedAtUtc = DateTime.UtcNow;
        match.WinnerId = match.OpponentOf(playerId);
        match.IsTie = false;
        return match;
    }

    private static void ComputeWinner(Match match)
    {
        if (match.PlayerIds.Count == 1)
        {
            match.WinnerId = match.PlayerIds[0];
            match.IsTie = false;
            return;
        }
        var a = match.PlayerIds[0];
        var b = match.PlayerIds[1];
        var scoreA = match.Scores.GetValueOrDefault(a);
        var scoreB = match.Scores.GetValueOrDefault(b);
        match.IsTie = scoreA == scoreB;
        match.WinnerId = match.IsTie ? null : (scoreA > scoreB ? a : b);
    }
}
