// ============================================================================
// Purpose: Request DTOs for /api/v1 write endpoints. Clients submit intent
//          (a choice index, a name, a filter); the server computes truth.
// Product: Bibliochamp by Czerny Systems (https://www.czernysystems.com)
// Copyright (c) 2026 Czerny Systems. All rights reserved. Proprietary.
// ============================================================================

// ===== Imports =====
using System.Collections.Generic;
using Bibliochamp.Api.Domain;

// ===== Types / Interfaces =====
namespace Bibliochamp.Api.Dtos;

public sealed class DemoLoginRequest
{
    public string? PlayerId { get; set; }
    public string? DisplayName { get; set; }
}

public sealed class PlayerWriteRequest
{
    public string? DisplayName { get; set; }
    public string? Email { get; set; }
    public string? AvatarColor { get; set; }
    public string? Title { get; set; }
}

public sealed class QuestionWriteRequest
{
    public string? Id { get; set; }
    public string? Book { get; set; }
    public string? Testament { get; set; }
    public string? Reference { get; set; }
    public string? Category { get; set; }
    public string? Difficulty { get; set; }
    public string? Prompt { get; set; }
    public List<string>? Choices { get; set; }
    public int CorrectIndex { get; set; }
    public string? Verse { get; set; }
    public Explanation? Explanation { get; set; }
}

/// <summary>Bulk import payload: the full question bank, loaded item by item.</summary>
public sealed class QuestionImportRequest
{
    public List<QuestionWriteRequest> Questions { get; set; } = new();
    /// <summary>When true, an existing id is replaced instead of rejected as a duplicate.</summary>
    public bool ReplaceExisting { get; set; }
}

public sealed class RevealRequest
{
    public string? PlayerId { get; set; }
    /// <summary>Caller asserts the question is resolved (study mode); reveal is audited.</summary>
    public bool Resolved { get; set; }
}

public sealed class MatchCreateRequest
{
    public List<string> PlayerIds { get; set; } = new();
    public string? Mode { get; set; } // duel | solo | championship | daily
    public int QuestionCount { get; set; } = 10;
    public string? Book { get; set; }
    public string? Testament { get; set; }
    public string? Category { get; set; }
    public string? Difficulty { get; set; }
    /// <summary>Optional explicit question ids (validated server-side).</summary>
    public List<string>? QuestionIds { get; set; }
    /// <summary>Deterministic selection seed; same seed + filters = same set.</summary>
    public string? Seed { get; set; }
    public string? ChampionshipId { get; set; }
    public string? BracketMatchId { get; set; }
}

public sealed class MatchActionRequest
{
    public string? PlayerId { get; set; }
    public int? ChoiceIndex { get; set; }
    /// <summary>Body alternative to the Idempotency-Key header.</summary>
    public string? IdempotencyKey { get; set; }
}

public sealed class DailyAttemptRequest
{
    public string? PlayerId { get; set; }
    public int ChoiceIndex { get; set; }
    public string? IdempotencyKey { get; set; }
}

public sealed class ChampionshipWriteRequest
{
    public string? Name { get; set; }
    public List<string>? EntrantIds { get; set; }
}

public sealed class EntrantRequest
{
    public string? PlayerId { get; set; }
}

public sealed class BracketResultRequest
{
    public string? WinnerId { get; set; }
}

public sealed class LeagueWriteRequest
{
    public string? Name { get; set; }
    public string? Season { get; set; }
}

public sealed class DivisionWriteRequest
{
    public string? Name { get; set; }
    public List<string>? MemberIds { get; set; }
}

public sealed class MemberRequest
{
    public string? PlayerId { get; set; }
}

public sealed class BookmarkWriteRequest
{
    public string? PlayerId { get; set; }
    public string? QuestionId { get; set; }
    public string? Label { get; set; }
}

public sealed class NoteWriteRequest
{
    public string? PlayerId { get; set; }
    public string? QuestionId { get; set; }
    public string? Book { get; set; }
    public string? Title { get; set; }
    public string? Body { get; set; }
}

public sealed class StudyProgressWriteRequest
{
    public int ChaptersRead { get; set; }
    public int QuestionsCorrect { get; set; }
    public int QuestionsAnswered { get; set; }
    public bool Completed { get; set; }
}

public sealed class StudySessionRequest
{
    public string? PlayerId { get; set; }
    public string? Book { get; set; }
    public int Minutes { get; set; }
    public int ChaptersRead { get; set; }
}

public sealed class SettingWriteRequest
{
    public string? Key { get; set; }
    public string? Value { get; set; }
    public string? Description { get; set; }
}
