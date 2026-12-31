// Purpose: Tests for the 66-book catalog, demo seed integrity (every seeded
//          question passes bank validation), question validation rules,
//          import validation, leaderboard ordering, and achievements.
// Product: Bibliochamp by Czerny Systems (https://www.czernysystems.com)
// Copyright (c) 2026 Czerny Systems. All rights reserved. Proprietary.
using System.Collections.Generic;
using Bibliochamp.Api.Data;
using Bibliochamp.Api.Domain;
using Bibliochamp.Api.Dtos;
using Bibliochamp.Api.Endpoints;
using Bibliochamp.Api.Services;
using Bibliochamp.Api.Validation;
using Xunit;

namespace Bibliochamp.Api.Tests;

public sealed class SeedValidationTests
{
    // ----- 66-book canon -----
    [Fact]
    public void Canon_Has66BooksSplit39And27()
    {
        Assert.Equal(66, BibleBooks.All.Count);
        Assert.Equal(39, BibleBooks.All.Count(b => b.Testament == "old"));
        Assert.Equal(27, BibleBooks.All.Count(b => b.Testament == "new"));
    }

    [Fact]
    public void Canon_ChapterTotalIs1189()
        => Assert.Equal(1189, BibleBooks.All.Sum(b => b.Chapters));

    [Fact]
    public void Canon_OrderIsSequentialAndNamesUnique()
    {
        for (var i = 0; i < BibleBooks.All.Count; i++)
            Assert.Equal(i + 1, BibleBooks.All[i].Order);
        Assert.Equal(66, BibleBooks.All.Select(b => b.Name).Distinct().Count());
        Assert.Equal("Genesis", BibleBooks.All[0].Name);
        Assert.Equal("Revelation", BibleBooks.All[65].Name);
    }

    [Fact]
    public void BookLookup_IsCaseInsensitive()
    {
        Assert.Equal("John", BibleBooks.Find("john")?.Name);
        Assert.Equal("1 Samuel", BibleBooks.Find(" 1 samuel ")?.Name);
        Assert.Null(BibleBooks.Find("Enoch"));
    }

    // ----- Seed integrity -----
    [Fact]
    public void SeedQuestions_AllPassBankValidation()
    {
        foreach (var question in SeedData.Questions())
        {
            var errors = QuestionValidator.Validate(question);
            Assert.True(errors.Count == 0,
                $"{question.Id}: {string.Join(" ", errors)}");
        }
    }

    [Fact]
    public void SeedQuestions_AreLabelledDemoAndRepresentative()
    {
        var questions = SeedData.Questions();
        Assert.True(questions.Count >= 30, $"seed sample too small: {questions.Count}");
        Assert.All(questions, q => Assert.True(q.IsDemo));
        Assert.True(questions.Select(q => q.Book).Distinct().Count() >= 20);
        Assert.Contains(questions, q => q.Testament == "old");
        Assert.Contains(questions, q => q.Testament == "new");
        foreach (var difficulty in DomainValues.Difficulties)
            Assert.Contains(questions, q => q.Difficulty == difficulty);
        Assert.Equal(questions.Count, questions.Select(q => q.Id).Distinct().Count());
    }

    [Fact]
    public void SeedPlayers_AreLabelledDemo()
    {
        var players = SeedData.Players();
        Assert.True(players.Count >= 8);
        Assert.All(players, p => Assert.True(p.IsDemo));
        Assert.Equal(players.Count, players.Select(p => p.Id).Distinct().Count());
    }

    [Fact]
    public void Store_SeedsAndAudits()
    {
        var store = new InMemoryBibliochampStore();
        Assert.NotEmpty(store.Players);
        Assert.NotEmpty(store.Questions);
        Assert.NotEmpty(store.AuditLog);
        var firstId = store.NextId("match");
        var secondId = store.NextId("match");
        Assert.NotEqual(firstId, secondId);
    }

    [Fact]
    public void PublicQuestionDto_HidesAnswerAndExplanation()
    {
        var question = SeedData.Questions()[0];
        var dto = QuestionPublicDto.From(question);
        Assert.True(dto.AnswerHidden);
        var json = System.Text.Json.JsonSerializer.Serialize(dto);
        Assert.DoesNotContain("CorrectIndex", json);
        Assert.DoesNotContain("Explanation", json);
    }

    // ----- Question validation -----
    private static QuestionWriteRequest ValidRequest() => new()
    {
        Id = "test-001",
        Book = "John",
        Testament = "new",
        Reference = "John 1:1",
        Category = "teachings",
        Difficulty = "foundation",
        Prompt = "In the beginning was the what?",
        Choices = new List<string> { "Word", "Law", "Temple", "King" },
        CorrectIndex = 0,
        Verse = "In the beginning was the Word.",
        Explanation = new Explanation
        {
            Who = "w", What = "w", When = "w", Where = "w", Why = "w", How = "w",
            SpiritualTruth = "s", PointsToJesus = "j", CultureToday = "c",
        },
    };

    [Fact]
    public void ValidQuestion_Passes()
        => Assert.Empty(QuestionValidator.Validate(ValidRequest()));

    [Fact]
    public void InvalidBookAndTestamentMismatch_Fail()
    {
        var request = ValidRequest();
        request.Book = "Enoch";
        Assert.NotEmpty(QuestionValidator.Validate(request));
        request = ValidRequest();
        request.Testament = "old"; // John is new
        Assert.NotEmpty(QuestionValidator.Validate(request));
    }

    [Fact]
    public void ChoiceRules_Fail()
    {
        var request = ValidRequest();
        request.Choices = new List<string> { "A", "B", "C" };
        Assert.NotEmpty(QuestionValidator.Validate(request));
        request = ValidRequest();
        request.Choices = new List<string> { "A", "A", "B", "C" };
        Assert.NotEmpty(QuestionValidator.Validate(request));
        request = ValidRequest();
        request.CorrectIndex = 4;
        Assert.NotEmpty(QuestionValidator.Validate(request));
    }

    [Fact]
    public void IncompleteExplanation_Fails()
    {
        var request = ValidRequest();
        request.Explanation!.PointsToJesus = "";
        Assert.NotEmpty(QuestionValidator.Validate(request));
    }

    // ----- Import validation -----
    [Fact]
    public void ImportValidation_FlagsDuplicatesAndInvalidItems()
    {
        var store = new InMemoryBibliochampStore();
        var duplicate = ValidRequest();
        duplicate.Id = store.Questions[0].Id; // already in the bank
        var invalid = ValidRequest();
        invalid.Id = "test-invalid";
        invalid.Prompt = "";
        var report = AdminEndpoints.ValidateImport(store, new QuestionImportRequest
        {
            Questions = new List<QuestionWriteRequest> { ValidRequest(), duplicate, invalid },
        });
        Assert.Equal(3, report.Submitted);
        Assert.Equal(1, report.Valid);
        Assert.Equal(2, report.Rejected);
    }

    [Fact]
    public void Import_StoresValidAndReportsRejected()
    {
        var store = new InMemoryBibliochampStore();
        var before = store.Questions.Count;
        var invalid = ValidRequest();
        invalid.Id = "test-invalid-2";
        invalid.Difficulty = "impossible";
        var report = AdminEndpoints.Import(store, new QuestionImportRequest
        {
            Questions = new List<QuestionWriteRequest> { ValidRequest(), invalid },
        });
        Assert.Equal(1, report.Imported);
        Assert.Equal(1, report.Rejected);
        Assert.Equal(before + 1, store.Questions.Count);
        Assert.NotNull(EndpointHelpers.FindQuestion(store, "test-001"));
    }

    [Fact]
    public void ImportReplace_OverwritesExisting()
    {
        var store = new InMemoryBibliochampStore();
        AdminEndpoints.Import(store, new QuestionImportRequest
        {
            Questions = new List<QuestionWriteRequest> { ValidRequest() },
        });
        var replacement = ValidRequest();
        replacement.Prompt = "Replacement prompt?";
        var report = AdminEndpoints.Import(store, new QuestionImportRequest
        {
            ReplaceExisting = true,
            Questions = new List<QuestionWriteRequest> { replacement },
        });
        Assert.Equal(1, report.Replaced);
        Assert.Equal("Replacement prompt?",
            EndpointHelpers.FindQuestion(store, "test-001")?.Prompt);
    }

    // ----- Leaderboards / achievements -----
    [Fact]
    public void Leaderboard_OrdersByPointsThenWins()
    {
        var players = new List<Player>
        {
            new() { Id = "a", DisplayName = "A", TotalPoints = 100, MatchesWon = 1 },
            new() { Id = "b", DisplayName = "B", TotalPoints = 200, MatchesWon = 0 },
            new() { Id = "c", DisplayName = "C", TotalPoints = 100, MatchesWon = 5 },
        };
        var ordered = LeaderboardService.Overall(players);
        Assert.Equal(new[] { "b", "c", "a" }, ordered.ConvertAll(p => p.Id));
        Assert.Equal(1, LeaderboardService.RankOf(players, "b"));
        Assert.Null(LeaderboardService.RankOf(players, "missing"));
    }

    [Fact]
    public void AccuracyBoard_RequiresMinimumSample()
    {
        var players = new List<Player>
        {
            new() { Id = "a", DisplayName = "A", QuestionsAnswered = 2, QuestionsCorrect = 2 },
            new() { Id = "b", DisplayName = "B", QuestionsAnswered = 50, QuestionsCorrect = 40 },
        };
        var board = LeaderboardService.ByAccuracy(players);
        Assert.Single(board);
        Assert.Equal("b", board[0].Id);
    }

    [Fact]
    public void Achievements_EvaluateThresholdsOnce()
    {
        var player = new Player
        {
            Id = "p", DisplayName = "P", TotalPoints = 1500,
            MatchesWon = 3, QuestionsCorrect = 120, BestStreak = 6,
        };
        var newly = AchievementService.NewlyEarned(player, new string[0]);
        Assert.Contains(newly, a => a.Id == "points-1000");
        Assert.Contains(newly, a => a.Id == "century");
        Assert.Contains(newly, a => a.Id == "streak-5");
        Assert.DoesNotContain(newly, a => a.Id == "points-10000");
        var again = AchievementService.NewlyEarned(
            player, newly.ConvertAll(a => a.Id));
        Assert.Empty(again);
    }
}
