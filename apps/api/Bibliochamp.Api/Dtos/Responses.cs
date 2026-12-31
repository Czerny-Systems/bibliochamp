// ============================================================================
// Purpose: Response DTO projections. The public question shape deliberately
//          omits CorrectIndex and Explanation: the answer stays hidden until
//          the question is resolved in a match or revealed via the reveal
//          endpoint. Only admin routes return the full question.
// Product: Bibliochamp by Czerny Systems (https://www.czernysystems.com)
// Copyright (c) 2026 Czerny Systems. All rights reserved. Proprietary.
// ============================================================================

// ===== Imports =====
using System;
using System.Collections.Generic;
using Bibliochamp.Api.Domain;

// ===== Types / Interfaces =====
namespace Bibliochamp.Api.Dtos;

/// <summary>Question as players see it: no correct index, no explanation.</summary>
public sealed class QuestionPublicDto
{
    public string Id { get; set; } = "";
    public string Book { get; set; } = "";
    public string Testament { get; set; } = "";
    public string Reference { get; set; } = "";
    public string Category { get; set; } = "";
    public string Difficulty { get; set; } = "";
    public string Prompt { get; set; } = "";
    public List<string> Choices { get; set; } = new();
    public bool IsDemo { get; set; }
    public bool AnswerHidden { get; set; } = true;

    public static QuestionPublicDto From(Question q) => new()
    {
        Id = q.Id, Book = q.Book, Testament = q.Testament, Reference = q.Reference,
        Category = q.Category, Difficulty = q.Difficulty, Prompt = q.Prompt,
        Choices = new List<string>(q.Choices), IsDemo = q.IsDemo, AnswerHidden = true,
    };
}

/// <summary>Question after resolution/reveal: answer, verse and explanation included.</summary>
public sealed class QuestionRevealedDto
{
    public string Id { get; set; } = "";
    public string Book { get; set; } = "";
    public string Testament { get; set; } = "";
    public string Reference { get; set; } = "";
    public string Category { get; set; } = "";
    public string Difficulty { get; set; } = "";
    public string Prompt { get; set; } = "";
    public List<string> Choices { get; set; } = new();
    public int CorrectIndex { get; set; }
    public string CorrectChoice { get; set; } = "";
    public string Verse { get; set; } = "";
    public Explanation Explanation { get; set; } = new();
    public bool IsDemo { get; set; }

    public static QuestionRevealedDto From(Question q) => new()
    {
        Id = q.Id, Book = q.Book, Testament = q.Testament, Reference = q.Reference,
        Category = q.Category, Difficulty = q.Difficulty, Prompt = q.Prompt,
        Choices = new List<string>(q.Choices), CorrectIndex = q.CorrectIndex,
        CorrectChoice = q.CorrectIndex >= 0 && q.CorrectIndex < q.Choices.Count ? q.Choices[q.CorrectIndex] : "",
        Verse = q.Verse, Explanation = q.Explanation, IsDemo = q.IsDemo,
    };
}

/// <summary>Player profile projection (email only ever echoes what was supplied).</summary>
public sealed class PlayerDto
{
    public string Id { get; set; } = "";
    public string DisplayName { get; set; } = "";
    public string? Email { get; set; }
    public string AvatarColor { get; set; } = "";
    public string Title { get; set; } = "";
    public bool IsDemo { get; set; }
    public bool IsSuspended { get; set; }
    public int TotalPoints { get; set; }
    public int MatchesPlayed { get; set; }
    public int MatchesWon { get; set; }
    public int QuestionsAnswered { get; set; }
    public int QuestionsCorrect { get; set; }
    public double AccuracyPercent { get; set; }
    public int BestStreak { get; set; }
    public int CurrentStreak { get; set; }
    public int StealsWon { get; set; }
    public int ChampionshipsWon { get; set; }
    public DateTime CreatedAtUtc { get; set; }

    public static PlayerDto From(Player p) => new()
    {
        Id = p.Id, DisplayName = p.DisplayName, Email = p.Email, AvatarColor = p.AvatarColor,
        Title = p.Title, IsDemo = p.IsDemo, IsSuspended = p.IsSuspended, TotalPoints = p.TotalPoints,
        MatchesPlayed = p.MatchesPlayed, MatchesWon = p.MatchesWon,
        QuestionsAnswered = p.QuestionsAnswered, QuestionsCorrect = p.QuestionsCorrect,
        AccuracyPercent = p.AccuracyPercent, BestStreak = p.BestStreak, CurrentStreak = p.CurrentStreak,
        StealsWon = p.StealsWon, ChampionshipsWon = p.ChampionshipsWon, CreatedAtUtc = p.CreatedAtUtc,
    };
}

/// <summary>
/// Match projection. CurrentQuestion is the hidden-answer shape while play is
/// live; ResolvedQuestion carries the reveal only in the resolved phase.
/// </summary>
public sealed class MatchDto
{
    public string Id { get; set; } = "";
    public List<string> PlayerIds { get; set; } = new();
    public string Mode { get; set; } = "";
    public string Phase { get; set; } = "";
    public int CurrentIndex { get; set; }
    public int QuestionCount { get; set; }
    public string? CurrentPlayerId { get; set; }
    public string? StealPlayerId { get; set; }
    public int AttemptsUsed { get; set; }
    public int AttemptsRemaining { get; set; }
    public Dictionary<string, int> Scores { get; set; } = new();
    public Dictionary<string, int> Streaks { get; set; } = new();
    public Dictionary<string, int> BestStreaks { get; set; } = new();
    public string? WinnerId { get; set; }
    public bool IsTie { get; set; }
    public QuestionPublicDto? CurrentQuestion { get; set; }
    public QuestionRevealedDto? ResolvedQuestion { get; set; }
    public List<TurnRecord> History { get; set; } = new();
    public string? ChampionshipId { get; set; }
    public string? BracketMatchId { get; set; }
    public DateTime CreatedAtUtc { get; set; }
    public DateTime? FinishedAtUtc { get; set; }

    public static MatchDto From(Match match, Func<string, Question?> findQuestion, int maxAttempts)
    {
        var current = match.CurrentQuestionId is null ? null : findQuestion(match.CurrentQuestionId);
        var resolved = match.Phase == MatchPhases.Resolved && current is not null;
        return new MatchDto
        {
            Id = match.Id, PlayerIds = new List<string>(match.PlayerIds), Mode = match.Mode,
            Phase = match.Phase, CurrentIndex = match.CurrentIndex, QuestionCount = match.QuestionIds.Count,
            CurrentPlayerId = match.CurrentPlayerId, StealPlayerId = match.StealPlayerId,
            AttemptsUsed = match.AttemptsUsed,
            AttemptsRemaining = Math.Max(0, maxAttempts - match.AttemptsUsed),
            Scores = new Dictionary<string, int>(match.Scores),
            Streaks = new Dictionary<string, int>(match.Streaks),
            BestStreaks = new Dictionary<string, int>(match.BestStreaks),
            WinnerId = match.WinnerId, IsTie = match.IsTie,
            CurrentQuestion = current is null || resolved ? null : QuestionPublicDto.From(current),
            ResolvedQuestion = resolved ? QuestionRevealedDto.From(current!) : null,
            History = match.History, ChampionshipId = match.ChampionshipId,
            BracketMatchId = match.BracketMatchId, CreatedAtUtc = match.CreatedAtUtc,
            FinishedAtUtc = match.FinishedAtUtc,
        };
    }
}

/// <summary>One leaderboard row.</summary>
public sealed class LeaderboardRowDto
{
    public int Rank { get; set; }
    public string PlayerId { get; set; } = "";
    public string DisplayName { get; set; } = "";
    public string Title { get; set; } = "";
    public bool IsDemo { get; set; }
    public int TotalPoints { get; set; }
    public int MatchesWon { get; set; }
    public int MatchesPlayed { get; set; }
    public double AccuracyPercent { get; set; }
    public int BestStreak { get; set; }
    public int StealsWon { get; set; }
    public int ChampionshipsWon { get; set; }

    public static LeaderboardRowDto From(Player p, int rank) => new()
    {
        Rank = rank, PlayerId = p.Id, DisplayName = p.DisplayName, Title = p.Title, IsDemo = p.IsDemo,
        TotalPoints = p.TotalPoints, MatchesWon = p.MatchesWon, MatchesPlayed = p.MatchesPlayed,
        AccuracyPercent = p.AccuracyPercent, BestStreak = p.BestStreak, StealsWon = p.StealsWon,
        ChampionshipsWon = p.ChampionshipsWon,
    };
}
