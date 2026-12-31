// ============================================================================
// Purpose: Competition logic: single-elimination bracket construction and
//          advancement (seeded, byes for top seeds), leaderboard ranking,
//          and achievement evaluation against player aggregates.
// Product: Bibliochamp by Czerny Systems (https://www.czernysystems.com)
// Copyright (c) 2026 Czerny Systems. All rights reserved. Proprietary.
// ============================================================================

// ===== Imports =====
using System;
using System.Collections.Generic;
using Bibliochamp.Api.Domain;

// ===== Core Logic =====
namespace Bibliochamp.Api.Services;

/// <summary>
/// Builds and advances single-elimination brackets. Entrants are seeded in
/// the order supplied (seed 1 first); the field is padded to the next power
/// of two and the empty slots become first-round byes for the top seeds.
/// Standard seeding pairs seed s with seed (size + 1 - s) in round one.
/// </summary>
public static class BracketService
{
    public static int NextPowerOfTwo(int value)
    {
        var size = 1;
        while (size < value) size *= 2;
        return size;
    }

    public static int RoundCount(int entrantCount)
    {
        if (entrantCount < 2) return 0;
        var rounds = 0;
        var size = NextPowerOfTwo(entrantCount);
        while (size > 1) { size /= 2; rounds++; }
        return rounds;
    }

    /// <summary>Creates every bracket match for the entrant list (seed order).</summary>
    public static List<BracketMatch> Build(IReadOnlyList<string> entrantIds, Func<string> nextId)
    {
        if (entrantIds.Count < 2)
            throw new GameRuleException("A championship needs at least two entrants.", 400);
        if (entrantIds.Distinct().Count() != entrantIds.Count)
            throw new GameRuleException("Entrants must be distinct.", 400);

        var size = NextPowerOfTwo(entrantIds.Count);
        var rounds = RoundCount(entrantIds.Count);
        var bracket = new List<BracketMatch>();

        // Create rounds from the final backwards so NextMatchId links exist,
        // then present them in round/slot order.
        var byRound = new Dictionary<int, List<BracketMatch>>();
        for (var round = rounds; round >= 1; round--)
        {
            var slots = size >> round; // matches in this round
            var matches = new List<BracketMatch>();
            for (var slot = 0; slot < slots; slot++)
            {
                BracketMatch? next = null;
                string? nextSlot = null;
                if (round < rounds)
                {
                    next = byRound[round + 1][slot / 2];
                    nextSlot = slot % 2 == 0 ? "A" : "B";
                }
                matches.Add(new BracketMatch
                {
                    Id = nextId(),
                    Round = round,
                    Slot = slot,
                    NextMatchId = next?.Id,
                    NextSlot = nextSlot,
                });
            }
            byRound[round] = matches;
        }

        // Seed round one in standard bracket order (1v8, 4v5, 2v7, 3v6 for
        // eight), so the top two seeds can only meet in the final. Missing
        // seeds (field padded to a power of two) become byes for top seeds.
        var seedOrder = new List<int> { 1, 2 };
        while (seedOrder.Count < size)
        {
            var expanded = new List<int>();
            foreach (var seed in seedOrder)
            {
                expanded.Add(seed);
                expanded.Add(2 * seedOrder.Count + 1 - seed);
            }
            seedOrder = expanded;
        }
        var firstRound = byRound[1];
        for (var slot = 0; slot < firstRound.Count; slot++)
        {
            var seedA = seedOrder[slot * 2];
            var seedB = seedOrder[slot * 2 + 1];
            var match = firstRound[slot];
            match.PlayerAId = seedA <= entrantIds.Count ? entrantIds[seedA - 1] : null;
            match.PlayerBId = seedB <= entrantIds.Count ? entrantIds[seedB - 1] : null;
            // A bye advances immediately.
            if ((match.PlayerAId is null) != (match.PlayerBId is null))
            {
                match.WinnerId = match.PlayerAId ?? match.PlayerBId;
            }
        }

        for (var round = 1; round <= rounds; round++) bracket.AddRange(byRound[round]);

        // Propagate bye winners into their next-round slots.
        foreach (var match in bracket.Where(m => m.WinnerId is not null && m.NextMatchId is not null))
            PlaceWinner(bracket, match);
        return bracket;
    }

    private static void PlaceWinner(List<BracketMatch> bracket, BracketMatch match)
    {
        var next = bracket.FirstOrDefault(m => m.Id == match.NextMatchId);
        if (next is null || match.WinnerId is null) return;
        if (match.NextSlot == "A") next.PlayerAId = match.WinnerId;
        else next.PlayerBId = match.WinnerId;
    }

    /// <summary>
    /// Records a bracket result and advances the winner. Returns the champion
    /// id when the final is decided, otherwise null.
    /// </summary>
    public static string? Advance(List<BracketMatch> bracket, string bracketMatchId, string winnerId)
    {
        var match = bracket.FirstOrDefault(m => m.Id == bracketMatchId)
            ?? throw new GameRuleException($"Bracket match '{bracketMatchId}' was not found.", 404);
        if (match.WinnerId is not null)
            throw new GameRuleException("This bracket match already has a winner.");
        if (match.PlayerAId is null || match.PlayerBId is null)
            throw new GameRuleException("Both players must be known before a result can be recorded.");
        if (winnerId != match.PlayerAId && winnerId != match.PlayerBId)
            throw new GameRuleException("The winner must be one of the two players in this bracket match.", 400);

        match.WinnerId = winnerId;
        if (match.NextMatchId is null) return winnerId; // final decided
        PlaceWinner(bracket, match);
        return null;
    }

    /// <summary>Champion when the final has a winner, else null.</summary>
    public static string? Champion(List<BracketMatch> bracket)
        => bracket.Count == 0
            ? null
            : bracket.OrderByDescending(m => m.Round).First().WinnerId;
}

/// <summary>Leaderboard orderings. Ties break by wins, then accuracy, then name.</summary>
public static class LeaderboardService
{
    public static List<Player> Overall(IEnumerable<Player> players)
        => players
            .OrderByDescending(p => p.TotalPoints)
            .ThenByDescending(p => p.MatchesWon)
            .ThenByDescending(p => p.AccuracyPercent)
            .ThenBy(p => p.DisplayName, StringComparer.OrdinalIgnoreCase)
            .ToList();

    public static List<Player> ByStreak(IEnumerable<Player> players)
        => players
            .OrderByDescending(p => p.BestStreak)
            .ThenByDescending(p => p.TotalPoints)
            .ThenBy(p => p.DisplayName, StringComparer.OrdinalIgnoreCase)
            .ToList();

    public static List<Player> ByAccuracy(IEnumerable<Player> players, int minimumAnswered = 10)
        => players
            .Where(p => p.QuestionsAnswered >= minimumAnswered)
            .OrderByDescending(p => p.AccuracyPercent)
            .ThenByDescending(p => p.QuestionsAnswered)
            .ThenBy(p => p.DisplayName, StringComparer.OrdinalIgnoreCase)
            .ToList();

    /// <summary>1-based rank of a player in the overall table; null when absent.</summary>
    public static int? RankOf(IEnumerable<Player> players, string playerId)
    {
        var ordered = Overall(players);
        var index = ordered.FindIndex(p => p.Id == playerId);
        return index < 0 ? null : index + 1;
    }
}

/// <summary>Achievement catalog and threshold evaluation.</summary>
public static class AchievementService
{
    public static readonly IReadOnlyList<AchievementDef> Catalog = new List<AchievementDef>
    {
        new() { Id = "first-steps", Name = "First Steps", Description = "Answer your first question correctly.", Metric = "correct", Threshold = 1, Icon = "footprints" },
        new() { Id = "century", Name = "Century", Description = "Answer 100 questions correctly.", Metric = "correct", Threshold = 100, Icon = "medal" },
        new() { Id = "scholar-500", Name = "Scholar", Description = "Answer 500 questions correctly.", Metric = "correct", Threshold = 500, Icon = "book" },
        new() { Id = "points-1000", Name = "Thousand Club", Description = "Earn 1,000 lifetime points.", Metric = "points", Threshold = 1000, Icon = "star" },
        new() { Id = "points-10000", Name = "Ten Thousand Club", Description = "Earn 10,000 lifetime points.", Metric = "points", Threshold = 10000, Icon = "crown" },
        new() { Id = "first-win", Name = "First Victory", Description = "Win your first match.", Metric = "wins", Threshold = 1, Icon = "trophy" },
        new() { Id = "wins-25", Name = "Seasoned Champion", Description = "Win 25 matches.", Metric = "wins", Threshold = 25, Icon = "trophy" },
        new() { Id = "streak-5", Name = "On Fire", Description = "Reach a streak of 5 correct answers.", Metric = "streak", Threshold = 5, Icon = "flame" },
        new() { Id = "streak-10", Name = "Unstoppable", Description = "Reach a streak of 10 correct answers.", Metric = "streak", Threshold = 10, Icon = "flame" },
        new() { Id = "steal-1", Name = "First Steal", Description = "Win your first steal.", Metric = "steals", Threshold = 1, Icon = "hand" },
        new() { Id = "steal-25", Name = "Master Thief of Points", Description = "Win 25 steals.", Metric = "steals", Threshold = 25, Icon = "hand" },
        new() { Id = "champion-1", Name = "Bibliochamp", Description = "Win a championship.", Metric = "championships", Threshold = 1, Icon = "crown" },
        new() { Id = "books-10", Name = "Book by Book", Description = "Complete study progress in 10 books.", Metric = "books-completed", Threshold = 10, Icon = "library" },
        new() { Id = "books-66", Name = "Whole Counsel", Description = "Complete study progress in all 66 books.", Metric = "books-completed", Threshold = 66, Icon = "library" },
    };

    public static int MetricValue(Player player, string metric, int booksCompleted = 0) => metric switch
    {
        "points" => player.TotalPoints,
        "wins" => player.MatchesWon,
        "correct" => player.QuestionsCorrect,
        "streak" => player.BestStreak,
        "steals" => player.StealsWon,
        "championships" => player.ChampionshipsWon,
        "books-completed" => booksCompleted,
        _ => 0,
    };

    /// <summary>Catalog entries the player qualifies for but has not yet been awarded.</summary>
    public static List<AchievementDef> NewlyEarned(
        Player player, IEnumerable<string> alreadyEarnedIds, int booksCompleted = 0)
    {
        var earned = new HashSet<string>(alreadyEarnedIds);
        return Catalog
            .Where(def => !earned.Contains(def.Id) &&
                          MetricValue(player, def.Metric, booksCompleted) >= def.Threshold)
            .ToList();
    }
}
