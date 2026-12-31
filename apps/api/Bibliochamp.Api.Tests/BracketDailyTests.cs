// Purpose: Tests for bracket construction/advancement (seeding, byes,
//          champion) and deterministic daily content.
// Product: Bibliochamp by Czerny Systems (https://www.czernysystems.com)
// Copyright (c) 2026 Czerny Systems. All rights reserved. Proprietary.
using System;
using System.Collections.Generic;
using Bibliochamp.Api.Data;
using Bibliochamp.Api.Domain;
using Bibliochamp.Api.Services;
using Xunit;

namespace Bibliochamp.Api.Tests;

public sealed class BracketDailyTests
{
    private static Func<string> IdFactory()
    {
        var counter = 0;
        return () => $"bracket-{++counter}";
    }

    private static List<string> Entrants(int count)
    {
        var list = new List<string>();
        for (var i = 1; i <= count; i++) list.Add($"seed{i}");
        return list;
    }

    [Theory]
    [InlineData(2, 2, 1)]
    [InlineData(3, 4, 2)]
    [InlineData(5, 8, 3)]
    [InlineData(8, 8, 3)]
    [InlineData(9, 16, 4)]
    [InlineData(16, 16, 4)]
    public void BracketSizing(int entrants, int size, int rounds)
    {
        Assert.Equal(size, BracketService.NextPowerOfTwo(entrants));
        Assert.Equal(rounds, BracketService.RoundCount(entrants));
    }

    [Fact]
    public void EightEntrants_StandardSeedingAndMatchCount()
    {
        var bracket = BracketService.Build(Entrants(8), IdFactory());
        Assert.Equal(7, bracket.Count); // 4 + 2 + 1
        var firstRound = bracket.FindAll(m => m.Round == 1);
        Assert.Equal(("seed1", "seed8"), (firstRound[0].PlayerAId, firstRound[0].PlayerBId));
        Assert.Equal(("seed4", "seed5"), (firstRound[1].PlayerAId, firstRound[1].PlayerBId));
        Assert.Equal(("seed2", "seed7"), (firstRound[2].PlayerAId, firstRound[2].PlayerBId));
        Assert.Equal(("seed3", "seed6"), (firstRound[3].PlayerAId, firstRound[3].PlayerBId));
    }

    [Fact]
    public void FiveEntrants_TopSeedsGetByesIntoSemis()
    {
        var bracket = BracketService.Build(Entrants(5), IdFactory());
        var firstRound = bracket.FindAll(m => m.Round == 1);
        // Seeds 1, 2, 3 receive byes; 4 plays 5.
        Assert.Equal("seed1", firstRound[0].WinnerId);
        Assert.True(firstRound[0].IsBye);
        Assert.Null(firstRound[1].WinnerId);
        Assert.Equal(("seed4", "seed5"), (firstRound[1].PlayerAId, firstRound[1].PlayerBId));
        Assert.Equal("seed2", firstRound[2].WinnerId);
        Assert.Equal("seed3", firstRound[3].WinnerId);
        // Bye winners are already placed in round two.
        var semis = bracket.FindAll(m => m.Round == 2);
        Assert.Equal("seed1", semis[0].PlayerAId);
        Assert.Equal("seed2", semis[1].PlayerAId);
        Assert.Equal("seed3", semis[1].PlayerBId);
    }

    [Fact]
    public void Advance_PlacesWinnerAndCrownsChampion()
    {
        var bracket = BracketService.Build(Entrants(4), IdFactory());
        var semis = bracket.FindAll(m => m.Round == 1);
        Assert.Null(BracketService.Advance(bracket, semis[0].Id, "seed1"));
        Assert.Null(BracketService.Advance(bracket, semis[1].Id, "seed2"));
        var final = bracket.Find(m => m.Round == 2)!;
        Assert.Equal("seed1", final.PlayerAId);
        Assert.Equal("seed2", final.PlayerBId);
        Assert.Equal("seed1", BracketService.Advance(bracket, final.Id, "seed1"));
        Assert.Equal("seed1", BracketService.Champion(bracket));
    }

    [Fact]
    public void Advance_RejectsNonParticipantAndDoubleResult()
    {
        var bracket = BracketService.Build(Entrants(4), IdFactory());
        var semi = bracket.Find(m => m.Round == 1)!;
        Assert.Throws<GameRuleException>(
            () => BracketService.Advance(bracket, semi.Id, "seed3"));
        BracketService.Advance(bracket, semi.Id, semi.PlayerAId!);
        Assert.Throws<GameRuleException>(
            () => BracketService.Advance(bracket, semi.Id, semi.PlayerBId!));
    }

    [Fact]
    public void Advance_RejectsUndecidedPairing()
    {
        var bracket = BracketService.Build(Entrants(8), IdFactory());
        var final = bracket.Find(m => m.Round == 3)!;
        Assert.Throws<GameRuleException>(
            () => BracketService.Advance(bracket, final.Id, "seed1"));
    }

    [Fact]
    public void Build_RejectsTooFewAndDuplicateEntrants()
    {
        Assert.Throws<GameRuleException>(
            () => BracketService.Build(new[] { "only" }, IdFactory()));
        Assert.Throws<GameRuleException>(
            () => BracketService.Build(new[] { "a", "a" }, IdFactory()));
    }

    // ----- Daily determinism -----
    [Fact]
    public void Daily_SameDateSameContent()
    {
        var pool = SeedData.Questions();
        var first = DailyService.ForDate("2026-12-31", pool);
        var second = DailyService.ForDate("2026-12-31", pool);
        Assert.Equal(first.VerseReference, second.VerseReference);
        Assert.Equal(first.Topic, second.Topic);
        Assert.Equal(first.ReflectionQuestion, second.ReflectionQuestion);
        Assert.Equal(first.ChallengeQuestionId, second.ChallengeQuestionId);
        Assert.Equal(first.ReadingReference, second.ReadingReference);
    }

    [Fact]
    public void Daily_ChallengeIsARealPoolQuestion()
    {
        var pool = SeedData.Questions();
        for (var day = 1; day <= 28; day++)
        {
            var daily = DailyService.ForDate($"2026-02-{day:00}", pool);
            Assert.Contains(pool, q => q.Id == daily.ChallengeQuestionId);
            Assert.False(string.IsNullOrWhiteSpace(daily.VerseText));
            Assert.False(string.IsNullOrWhiteSpace(daily.PrayerPrompt));
        }
    }

    [Fact]
    public void Daily_ContentRotatesAcrossDates()
    {
        var pool = SeedData.Questions();
        var verses = new HashSet<string>();
        var challenges = new HashSet<string>();
        for (var day = 1; day <= 31; day++)
        {
            var daily = DailyService.ForDate($"2026-01-{day:00}", pool);
            verses.Add(daily.VerseReference);
            challenges.Add(daily.ChallengeQuestionId);
        }
        Assert.True(verses.Count > 3, $"expected verse rotation, got {verses.Count}");
        Assert.True(challenges.Count > 3, $"expected challenge rotation, got {challenges.Count}");
    }

    [Theory]
    [InlineData("2026-12-31", "2026-12-31")]
    [InlineData("2026-13-01", null)]
    [InlineData("31-12-2026", null)]
    [InlineData("", null)]
    [InlineData(null, null)]
    public void DateKeyNormalisation(string? input, string? expected)
        => Assert.Equal(expected, DailyService.NormaliseDateKey(input));
}
