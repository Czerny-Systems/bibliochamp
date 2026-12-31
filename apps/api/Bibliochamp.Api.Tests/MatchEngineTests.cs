// Purpose: Tests for the server-authoritative match engine: attempts, steal,
//          scoring, streaks, pass/decline, turn alternation, finish/forfeit,
//          and idempotency replay safety.
// Product: Bibliochamp by Czerny Systems (https://www.czernysystems.com)
// Copyright (c) 2026 Czerny Systems. All rights reserved. Proprietary.
using System.Collections.Generic;
using Bibliochamp.Api.Domain;
using Bibliochamp.Api.Services;
using Xunit;

namespace Bibliochamp.Api.Tests;

public sealed class MatchEngineTests
{
    private static Question Q(string id, int correct = 0, string difficulty = "foundation") => new()
    {
        Id = id,
        Book = "Genesis",
        Testament = "old",
        Reference = "Genesis 1:1",
        Category = "events",
        Difficulty = difficulty,
        Prompt = "Prompt?",
        Choices = new List<string> { "A", "B", "C", "D" },
        CorrectIndex = correct,
        Verse = "Verse.",
        Explanation = new Explanation
        {
            Who = "w", What = "w", When = "w", Where = "w", Why = "w", How = "w",
            SpiritualTruth = "s", PointsToJesus = "j", CultureToday = "c",
        },
    };

    private static (Match Match, Dictionary<string, Question> Bank) Duel(
        string difficulty = "foundation", int questions = 2)
    {
        var bank = new Dictionary<string, Question>();
        var ids = new List<string>();
        for (var i = 1; i <= questions; i++)
        {
            var question = Q($"q{i}", correct: 0, difficulty);
            bank[question.Id] = question;
            ids.Add(question.Id);
        }
        var match = MatchEngine.Create("match-1", new[] { "p1", "p2" }, ids);
        MatchEngine.Start(match);
        return (match, bank);
    }

    private static Question? Find(Dictionary<string, Question> bank, string id)
        => bank.TryGetValue(id, out var q) ? q : null;

    // ----- Scoring table -----
    [Theory]
    [InlineData(1, "foundation", 100)]
    [InlineData(2, "foundation", 60)]
    [InlineData(3, "foundation", 30)]
    [InlineData(1, "disciple", 150)]
    [InlineData(2, "disciple", 90)]
    [InlineData(3, "disciple", 45)]
    [InlineData(1, "scholar", 200)]
    [InlineData(2, "scholar", 120)]
    [InlineData(3, "scholar", 60)]
    [InlineData(1, "champion", 300)]
    [InlineData(2, "champion", 180)]
    [InlineData(3, "champion", 90)]
    [InlineData(4, "foundation", 0)]
    [InlineData(0, "foundation", 0)]
    public void PointsForAttempt_Table(int attempt, string difficulty, int expected)
        => Assert.Equal(expected, ScoringService.PointsForAttempt(attempt, difficulty));

    [Theory]
    [InlineData("foundation", 30)]
    [InlineData("disciple", 45)]
    [InlineData("scholar", 60)]
    [InlineData("champion", 90)]
    public void PointsForSteal_Table(string difficulty, int expected)
        => Assert.Equal(expected, ScoringService.PointsForSteal(difficulty));

    // ----- Attempts -----
    [Fact]
    public void CorrectFirstAttempt_Scores100AndResolvesWithReveal()
    {
        var (match, bank) = Duel();
        var result = MatchEngine.Answer(match, id => Find(bank, id), "p1", 0);
        Assert.True(result.WasCorrect);
        Assert.Equal(100, result.PointsAwarded);
        Assert.True(result.QuestionResolved);
        Assert.Equal(0, result.CorrectIndex);
        Assert.NotNull(result.Explanation);
        Assert.Equal(MatchPhases.Resolved, match.Phase);
        Assert.Equal(100, match.Scores["p1"]);
    }

    [Fact]
    public void WrongAttempt_KeepsAnswerHiddenAndTurn()
    {
        var (match, bank) = Duel();
        var result = MatchEngine.Answer(match, id => Find(bank, id), "p1", 1);
        Assert.False(result.WasCorrect);
        Assert.Equal(0, result.PointsAwarded);
        Assert.False(result.QuestionResolved);
        Assert.Null(result.CorrectIndex);
        Assert.Null(result.Explanation);
        Assert.Equal(2, result.AttemptsRemaining);
        Assert.Equal(MatchPhases.AwaitingAnswer, match.Phase);
        Assert.Equal("p1", match.CurrentPlayerId);
    }

    [Fact]
    public void CorrectSecondAttempt_Scores60()
    {
        var (match, bank) = Duel();
        MatchEngine.Answer(match, id => Find(bank, id), "p1", 1);
        var result = MatchEngine.Answer(match, id => Find(bank, id), "p1", 0);
        Assert.Equal(60, result.PointsAwarded);
        Assert.Equal(60, match.Scores["p1"]);
    }

    [Fact]
    public void CorrectThirdAttempt_Scores30TimesDifficulty()
    {
        var (match, bank) = Duel("scholar");
        MatchEngine.Answer(match, id => Find(bank, id), "p1", 1);
        MatchEngine.Answer(match, id => Find(bank, id), "p1", 2);
        var result = MatchEngine.Answer(match, id => Find(bank, id), "p1", 0);
        Assert.Equal(60, result.PointsAwarded); // 30 x 2.0
    }

    [Fact]
    public void ThirdWrongAttempt_OpensStealForOpponent()
    {
        var (match, bank) = Duel();
        MatchEngine.Answer(match, id => Find(bank, id), "p1", 1);
        MatchEngine.Answer(match, id => Find(bank, id), "p1", 2);
        var result = MatchEngine.Answer(match, id => Find(bank, id), "p1", 3);
        Assert.Equal(MatchPhases.StealAvailable, match.Phase);
        Assert.Equal("p2", match.StealPlayerId);
        Assert.False(result.QuestionResolved);
        Assert.Null(result.CorrectIndex); // still hidden until the steal resolves
    }

    [Fact]
    public void NonOwnerCannotAnswer()
    {
        var (match, bank) = Duel();
        Assert.Throws<GameRuleException>(
            () => MatchEngine.Answer(match, id => Find(bank, id), "p2", 0));
    }

    [Fact]
    public void InvalidChoiceRejected()
    {
        var (match, bank) = Duel();
        Assert.Throws<GameRuleException>(
            () => MatchEngine.Answer(match, id => Find(bank, id), "p1", 4));
    }

    // ----- Steal -----
    [Fact]
    public void StealCorrect_AwardsStealPointsAndResolves()
    {
        var (match, bank) = Duel("disciple");
        MatchEngine.Pass(match, id => Find(bank, id), "p1");
        var result = MatchEngine.Steal(match, id => Find(bank, id), "p2", 0);
        Assert.True(result.WasCorrect);
        Assert.Equal(45, result.PointsAwarded); // 30 x 1.5
        Assert.True(result.QuestionResolved);
        Assert.Equal(0, result.CorrectIndex);
        Assert.Equal(45, match.Scores["p2"]);
        Assert.Equal(MatchPhases.Resolved, match.Phase);
    }

    [Fact]
    public void StealWrong_ResolvesWithNoPointsAndReveal()
    {
        var (match, bank) = Duel();
        MatchEngine.Pass(match, id => Find(bank, id), "p1");
        var result = MatchEngine.Steal(match, id => Find(bank, id), "p2", 2);
        Assert.False(result.WasCorrect);
        Assert.Equal(0, result.PointsAwarded);
        Assert.Equal(0, result.CorrectIndex);
        Assert.Equal(0, match.Scores["p2"]);
    }

    [Fact]
    public void OnlyOpponentMaySteal()
    {
        var (match, bank) = Duel();
        MatchEngine.Pass(match, id => Find(bank, id), "p1");
        Assert.Throws<GameRuleException>(
            () => MatchEngine.Steal(match, id => Find(bank, id), "p1", 0));
    }

    [Fact]
    public void StealUnavailableBeforeAttemptsExhausted()
    {
        var (match, bank) = Duel();
        Assert.Throws<GameRuleException>(
            () => MatchEngine.Steal(match, id => Find(bank, id), "p2", 0));
    }

    [Fact]
    public void DeclineSteal_ResolvesWithReveal()
    {
        var (match, bank) = Duel();
        MatchEngine.Pass(match, id => Find(bank, id), "p1");
        var result = MatchEngine.DeclineSteal(match, id => Find(bank, id), "p2");
        Assert.True(result.QuestionResolved);
        Assert.Equal(0, result.CorrectIndex);
        Assert.Equal(0, match.Scores["p1"]);
        Assert.Equal(0, match.Scores["p2"]);
    }

    [Fact]
    public void PassInSolo_ResolvesImmediately()
    {
        var bank = new Dictionary<string, Question> { ["q1"] = Q("q1") };
        var match = MatchEngine.Create("m", new[] { "p1" }, new[] { "q1" }, "solo");
        MatchEngine.Start(match);
        var result = MatchEngine.Pass(match, id => Find(bank, id), "p1");
        Assert.True(result.QuestionResolved);
        Assert.Equal(MatchPhases.Resolved, match.Phase);
    }

    [Fact]
    public void ThirdWrongInSolo_ResolvesWithoutSteal()
    {
        var bank = new Dictionary<string, Question> { ["q1"] = Q("q1") };
        var match = MatchEngine.Create("m", new[] { "p1" }, new[] { "q1" }, "solo");
        MatchEngine.Start(match);
        MatchEngine.Answer(match, id => Find(bank, id), "p1", 1);
        MatchEngine.Answer(match, id => Find(bank, id), "p1", 2);
        var result = MatchEngine.Answer(match, id => Find(bank, id), "p1", 3);
        Assert.True(result.QuestionResolved);
        Assert.Equal(0, result.CorrectIndex);
    }

    // ----- Streaks / turns / finish -----
    [Fact]
    public void StreaksTrackAndBreak()
    {
        var (match, bank) = Duel(questions: 3);
        MatchEngine.Answer(match, id => Find(bank, id), "p1", 0); // p1 correct, streak 1
        MatchEngine.Next(match); // p2 owns q2
        MatchEngine.Answer(match, id => Find(bank, id), "p2", 0); // p2 correct
        MatchEngine.Next(match); // p1 owns q3
        MatchEngine.Answer(match, id => Find(bank, id), "p1", 1); // wrong breaks p1 streak
        Assert.Equal(0, match.Streaks["p1"]);
        Assert.Equal(1, match.BestStreaks["p1"]);
        MatchEngine.Answer(match, id => Find(bank, id), "p1", 0); // correct again
        Assert.Equal(1, match.Streaks["p1"]);
    }

    [Fact]
    public void OwnershipAlternatesEachQuestion()
    {
        var (match, bank) = Duel(questions: 3);
        Assert.Equal("p1", match.CurrentPlayerId);
        MatchEngine.Answer(match, id => Find(bank, id), "p1", 0);
        MatchEngine.Next(match);
        Assert.Equal("p2", match.CurrentPlayerId);
        Assert.Equal(0, match.AttemptsUsed);
        MatchEngine.Pass(match, id => Find(bank, id), "p2");
        MatchEngine.DeclineSteal(match, id => Find(bank, id), "p1");
        MatchEngine.Next(match);
        Assert.Equal("p1", match.CurrentPlayerId);
    }

    [Fact]
    public void NextAfterLastQuestion_FinishesAndPicksWinner()
    {
        var (match, bank) = Duel(questions: 1);
        MatchEngine.Answer(match, id => Find(bank, id), "p1", 0);
        var finished = MatchEngine.Next(match);
        Assert.True(finished);
        Assert.Equal(MatchPhases.Finished, match.Phase);
        Assert.Equal("p1", match.WinnerId);
        Assert.False(match.IsTie);
    }

    [Fact]
    public void TiedScores_ProduceTieWithNoWinner()
    {
        var (match, bank) = Duel(questions: 2);
        MatchEngine.Pass(match, id => Find(bank, id), "p1");
        MatchEngine.DeclineSteal(match, id => Find(bank, id), "p2");
        MatchEngine.Next(match);
        MatchEngine.Pass(match, id => Find(bank, id), "p2");
        MatchEngine.DeclineSteal(match, id => Find(bank, id), "p1");
        MatchEngine.Next(match);
        Assert.True(match.IsTie);
        Assert.Null(match.WinnerId);
    }

    [Fact]
    public void Forfeit_LosesRegardlessOfScore()
    {
        var (match, bank) = Duel();
        MatchEngine.Answer(match, id => Find(bank, id), "p1", 0); // p1 leads 100-0
        MatchEngine.Forfeit(match, "p1");
        Assert.Equal(MatchPhases.Forfeited, match.Phase);
        Assert.Equal("p2", match.WinnerId);
    }

    [Fact]
    public void CreateRejectsDuplicatePlayersAndEmptyQuestions()
    {
        Assert.Throws<GameRuleException>(
            () => MatchEngine.Create("m", new[] { "p1", "p1" }, new[] { "q1" }));
        Assert.Throws<GameRuleException>(
            () => MatchEngine.Create("m", new[] { "p1" }, new string[0]));
        Assert.Throws<GameRuleException>(
            () => MatchEngine.Create("m", new[] { "p1", "p2", "p3" }, new[] { "q1" }));
    }

    // ----- Idempotency -----
    [Fact]
    public void AnswerReplay_DoesNotDoubleScoreOrConsumeAttempt()
    {
        var (match, bank) = Duel();
        var first = MatchEngine.Answer(match, id => Find(bank, id), "p1", 1, "key-1");
        var replay = MatchEngine.Answer(match, id => Find(bank, id), "p1", 1, "key-1");
        Assert.False(first.IdempotentReplay);
        Assert.True(replay.IdempotentReplay);
        Assert.Equal(1, match.AttemptsUsed);
        Assert.Single(match.History);
    }

    [Fact]
    public void CorrectAnswerReplay_ReturnsStoredResultAfterResolution()
    {
        var (match, bank) = Duel();
        var first = MatchEngine.Answer(match, id => Find(bank, id), "p1", 0, "key-2");
        // Phase is now resolved; a naive retry would throw. Replay must not.
        var replay = MatchEngine.Answer(match, id => Find(bank, id), "p1", 0, "key-2");
        Assert.True(replay.IdempotentReplay);
        Assert.Equal(first.PointsAwarded, replay.PointsAwarded);
        Assert.Equal(100, match.Scores["p1"]);
    }

    [Fact]
    public void StealReplay_DoesNotDoubleScore()
    {
        var (match, bank) = Duel();
        MatchEngine.Pass(match, id => Find(bank, id), "p1");
        MatchEngine.Steal(match, id => Find(bank, id), "p2", 0, "steal-key");
        var replay = MatchEngine.Steal(match, id => Find(bank, id), "p2", 0, "steal-key");
        Assert.True(replay.IdempotentReplay);
        Assert.Equal(30, match.Scores["p2"]);
    }

    [Fact]
    public void DifferentKeysAreIndependentActions()
    {
        var (match, bank) = Duel();
        MatchEngine.Answer(match, id => Find(bank, id), "p1", 1, "a");
        MatchEngine.Answer(match, id => Find(bank, id), "p1", 2, "b");
        Assert.Equal(2, match.AttemptsUsed);
    }

    [Fact]
    public void QuestionSelection_IsDeterministicForSeed()
    {
        var pool = new List<Question>();
        for (var i = 0; i < 20; i++) pool.Add(Q($"q{i}"));
        var first = QuestionSelectionService.Select(pool, 5, "seed-42");
        var second = QuestionSelectionService.Select(pool, 5, "seed-42");
        Assert.Equal(
            first.ConvertAll(q => q.Id),
            second.ConvertAll(q => q.Id));
        Assert.Equal(5, first.Count);
    }
}
