// ============================================================================
// Purpose: Bibliochamp domain entities. Shapes mirror the web domain types
//          (apps/web/src/domain/types.ts) and packages/shared contracts:
//          Testament, Difficulty, Explanation, Question, DailyContent.
// Product: Bibliochamp by Czerny Systems (https://www.czernysystems.com)
// Copyright (c) 2026 Czerny Systems. All rights reserved. Proprietary.
// ============================================================================

// ===== Imports =====
using System;
using System.Collections.Generic;

// ===== Types / Interfaces =====
namespace Bibliochamp.Api.Domain;

/// <summary>Canonical string values, shared verbatim with the TypeScript contracts.</summary>
public static class DomainValues
{
    public const string OldTestament = "old";
    public const string NewTestament = "new";
    public static readonly string[] Testaments = { OldTestament, NewTestament };
    public static readonly string[] Difficulties = { "foundation", "disciple", "scholar", "champion" };
    public static readonly string[] Categories =
    {
        "people", "places", "events", "teachings", "miracles", "prophecy",
        "parables", "letters", "worship", "history",
    };
}

/// <summary>The nine-part explanation shown only after a question is resolved/revealed.</summary>
public sealed class Explanation
{
    public string Who { get; set; } = "";
    public string What { get; set; } = "";
    public string When { get; set; } = "";
    public string Where { get; set; } = "";
    public string Why { get; set; } = "";
    public string How { get; set; } = "";
    public string SpiritualTruth { get; set; } = "";
    public string PointsToJesus { get; set; } = "";
    public string CultureToday { get; set; } = "";
}

/// <summary>
/// A bank question. CorrectIndex and Explanation are server secrets until the
/// question is resolved in a match or explicitly revealed; public DTOs omit them.
/// </summary>
public sealed class Question
{
    public string Id { get; set; } = "";
    public string Book { get; set; } = "";
    public string Testament { get; set; } = DomainValues.OldTestament;
    public string Reference { get; set; } = "";
    public string Category { get; set; } = "events";
    public string Difficulty { get; set; } = "foundation";
    public string Prompt { get; set; } = "";
    public List<string> Choices { get; set; } = new();
    public int CorrectIndex { get; set; }
    public string Verse { get; set; } = "";
    public Explanation Explanation { get; set; } = new();
    /// <summary>True for seeded demo sample questions (the full bank lives in the frontend / import).</summary>
    public bool IsDemo { get; set; }
    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAtUtc { get; set; } = DateTime.UtcNow;
}

/// <summary>A player profile plus lifetime aggregates (backend is the authority).</summary>
public sealed class Player
{
    public string Id { get; set; } = "";
    public string DisplayName { get; set; } = "";
    public string? Email { get; set; }
    public string AvatarColor { get; set; } = "#7c3aed";
    public string Title { get; set; } = "Challenger";
    public bool IsDemo { get; set; }
    public bool IsSuspended { get; set; }
    public int TotalPoints { get; set; }
    public int MatchesPlayed { get; set; }
    public int MatchesWon { get; set; }
    public int QuestionsAnswered { get; set; }
    public int QuestionsCorrect { get; set; }
    public int BestStreak { get; set; }
    public int CurrentStreak { get; set; }
    public int StealsWon { get; set; }
    public int ChampionshipsWon { get; set; }
    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAtUtc { get; set; } = DateTime.UtcNow;
    public double AccuracyPercent => QuestionsAnswered == 0
        ? 0d
        : Math.Round(100d * QuestionsCorrect / QuestionsAnswered, 1);
}

/// <summary>Match lifecycle phases (server-authoritative state machine).</summary>
public static class MatchPhases
{
    public const string Lobby = "lobby";
    public const string AwaitingAnswer = "awaiting-answer";
    public const string StealAvailable = "steal-available";
    public const string Resolved = "resolved";
    public const string Finished = "finished";
    public const string Forfeited = "forfeited";
}

/// <summary>One recorded turn action inside a match (answer, pass, steal, decline).</summary>
public sealed class TurnRecord
{
    public int Sequence { get; set; }
    public string QuestionId { get; set; } = "";
    public string PlayerId { get; set; } = "";
    public string Action { get; set; } = ""; // answer | pass | steal | steal-decline
    public int? ChoiceIndex { get; set; }
    public bool? WasCorrect { get; set; }
    public int PointsAwarded { get; set; }
    public int AttemptNumber { get; set; }
    public DateTime AtUtc { get; set; } = DateTime.UtcNow;
}

/// <summary>
/// A match. The server owns attempts, steal state, scoring and streaks;
/// clients only submit a choice index. ProcessedIdempotency maps a scoped
/// idempotency key to the stored action result so replays never double-score.
/// </summary>
public sealed class Match
{
    public string Id { get; set; } = "";
    public List<string> PlayerIds { get; set; } = new();
    public List<string> QuestionIds { get; set; } = new();
    public string Mode { get; set; } = "duel"; // duel | solo | championship | daily
    public string? BookFilter { get; set; }
    public string? DifficultyFilter { get; set; }
    public string Phase { get; set; } = MatchPhases.Lobby;
    public int CurrentIndex { get; set; }
    /// <summary>Player who owns the current question (gets the attempts).</summary>
    public string? CurrentPlayerId { get; set; }
    /// <summary>Opponent allowed to steal while Phase is steal-available.</summary>
    public string? StealPlayerId { get; set; }
    public int AttemptsUsed { get; set; }
    public Dictionary<string, int> Scores { get; set; } = new();
    public Dictionary<string, int> Streaks { get; set; } = new();
    public Dictionary<string, int> BestStreaks { get; set; } = new();
    public Dictionary<string, int> CorrectCounts { get; set; } = new();
    public List<TurnRecord> History { get; set; } = new();
    public string? WinnerId { get; set; }
    public bool IsTie { get; set; }
    public bool StatsApplied { get; set; }
    public string? ChampionshipId { get; set; }
    public string? BracketMatchId { get; set; }
    public Dictionary<string, string> ProcessedIdempotency { get; set; } = new();
    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;
    public DateTime? StartedAtUtc { get; set; }
    public DateTime? FinishedAtUtc { get; set; }

    public string? CurrentQuestionId =>
        CurrentIndex >= 0 && CurrentIndex < QuestionIds.Count ? QuestionIds[CurrentIndex] : null;

    /// <summary>The other player in a two-player match, or null in solo play.</summary>
    public string? OpponentOf(string playerId)
        => PlayerIds.Count == 2 ? PlayerIds.FirstOrDefault(p => p != playerId) : null;
}

/// <summary>Result of one match action; also the stored idempotency replay payload shape.</summary>
public sealed class MatchActionResult
{
    public string MatchId { get; set; } = "";
    public string Action { get; set; } = "";
    public string PlayerId { get; set; } = "";
    public bool? WasCorrect { get; set; }
    public int PointsAwarded { get; set; }
    public int AttemptsUsed { get; set; }
    public int AttemptsRemaining { get; set; }
    public string Phase { get; set; } = "";
    public string? NextPlayerId { get; set; }
    public bool QuestionResolved { get; set; }
    /// <summary>Populated only once the question is resolved; never before.</summary>
    public int? CorrectIndex { get; set; }
    public Explanation? Explanation { get; set; }
    public Dictionary<string, int> Scores { get; set; } = new();
    public Dictionary<string, int> Streaks { get; set; } = new();
    public bool IdempotentReplay { get; set; }
    public string Message { get; set; } = "";
}

/// <summary>Deterministic daily content for one calendar date (UTC date key).</summary>
public sealed class DailyContent
{
    public string DateKey { get; set; } = "";
    public string VerseReference { get; set; } = "";
    public string VerseText { get; set; } = "";
    public string Topic { get; set; } = "";
    public string TopicSummary { get; set; } = "";
    public string ReflectionQuestion { get; set; } = "";
    public string PrayerPrompt { get; set; } = "";
    public string ReadingReference { get; set; } = "";
    public string ChallengeQuestionId { get; set; } = "";
    public bool IsDemo { get; set; } = true;
}

/// <summary>One slot in a single-elimination bracket.</summary>
public sealed class BracketMatch
{
    public string Id { get; set; } = "";
    public int Round { get; set; } // 1-based
    public int Slot { get; set; } // 0-based within the round
    public string? PlayerAId { get; set; }
    public string? PlayerBId { get; set; }
    public string? WinnerId { get; set; }
    public string? NextMatchId { get; set; }
    /// <summary>"A" or "B": which side of the next match the winner fills.</summary>
    public string? NextSlot { get; set; }
    public bool IsBye => (PlayerAId is null) != (PlayerBId is null) && WinnerId is not null;
}

/// <summary>A championship tournament with entrants and a seeded bracket.</summary>
public sealed class Championship
{
    public string Id { get; set; } = "";
    public string Name { get; set; } = "";
    public string Status { get; set; } = "registration"; // registration | active | finished
    public List<string> EntrantIds { get; set; } = new();
    public List<BracketMatch> Bracket { get; set; } = new();
    public string? ChampionId { get; set; }
    public bool IsDemo { get; set; }
    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;
}

/// <summary>A league containing divisions.</summary>
public sealed class League
{
    public string Id { get; set; } = "";
    public string Name { get; set; } = "";
    public string Season { get; set; } = "";
    public bool IsDemo { get; set; }
    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;
}

/// <summary>A division inside a league, with member players.</summary>
public sealed class Division
{
    public string Id { get; set; } = "";
    public string LeagueId { get; set; } = "";
    public string Name { get; set; } = "";
    public List<string> MemberIds { get; set; } = new();
    public bool IsDemo { get; set; }
}

/// <summary>An achievement definition in the catalog.</summary>
public sealed class AchievementDef
{
    public string Id { get; set; } = "";
    public string Name { get; set; } = "";
    public string Description { get; set; } = "";
    public string Metric { get; set; } = ""; // points | wins | correct | streak | steals | championships | books-completed
    public int Threshold { get; set; }
    public string Icon { get; set; } = "trophy";
}

/// <summary>An achievement earned by a player.</summary>
public sealed class PlayerAchievement
{
    public string Id { get; set; } = "";
    public string PlayerId { get; set; } = "";
    public string AchievementId { get; set; } = "";
    public DateTime EarnedAtUtc { get; set; } = DateTime.UtcNow;
}

/// <summary>A saved question/verse bookmark.</summary>
public sealed class Bookmark
{
    public string Id { get; set; } = "";
    public string PlayerId { get; set; } = "";
    public string QuestionId { get; set; } = "";
    public string? Label { get; set; }
    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;
}

/// <summary>A player's study note, optionally tied to a question or book.</summary>
public sealed class Note
{
    public string Id { get; set; } = "";
    public string PlayerId { get; set; } = "";
    public string? QuestionId { get; set; }
    public string? Book { get; set; }
    public string Title { get; set; } = "";
    public string Body { get; set; } = "";
    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAtUtc { get; set; } = DateTime.UtcNow;
}

/// <summary>Per-player progress through one of the 66 books.</summary>
public sealed class StudyProgress
{
    public string Id { get; set; } = "";
    public string PlayerId { get; set; } = "";
    public string Book { get; set; } = "";
    public int ChaptersRead { get; set; }
    public int QuestionsCorrect { get; set; }
    public int QuestionsAnswered { get; set; }
    public bool Completed { get; set; }
    public DateTime UpdatedAtUtc { get; set; } = DateTime.UtcNow;
}

/// <summary>A recorded study session.</summary>
public sealed class StudySession
{
    public string Id { get; set; } = "";
    public string PlayerId { get; set; } = "";
    public string Book { get; set; } = "";
    public int Minutes { get; set; }
    public int ChaptersRead { get; set; }
    public DateTime AtUtc { get; set; } = DateTime.UtcNow;
}

/// <summary>A key/value application setting.</summary>
public sealed class Setting
{
    public string Key { get; set; } = "";
    public string Value { get; set; } = "";
    public string Description { get; set; } = "";
}

/// <summary>Append-only audit record for every mutation.</summary>
public sealed class AuditEntry
{
    public string Id { get; set; } = "";
    public DateTime AtUtc { get; set; } = DateTime.UtcNow;
    public string Actor { get; set; } = "";
    public string Action { get; set; } = "";
    public string Entity { get; set; } = "";
    public string EntityId { get; set; } = "";
    public string Details { get; set; } = "";
}
