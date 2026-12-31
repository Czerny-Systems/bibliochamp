// ============================================================================
// Purpose: Question browsing (list/filter/search/get with the answer hidden),
//          explicit reveal, coverage reporting, and deterministic daily
//          verse/topic/reflection/challenge routes. The correct index and
//          explanation never appear in a public question payload.
// Product: Bibliochamp by Czerny Systems (https://www.czernysystems.com)
// Copyright (c) 2026 Czerny Systems. All rights reserved. Proprietary.
// ============================================================================

// ===== Imports =====
using System;
using System.Text.Json;
using Bibliochamp.Api.Data;
using Bibliochamp.Api.Domain;
using Bibliochamp.Api.Dtos;
using Bibliochamp.Api.Services;
using Bibliochamp.Api.Validation;

// ===== Core Logic =====
namespace Bibliochamp.Api.Endpoints;

public static class QuestionEndpoints
{
    /// <summary>Shared filter pipeline for list/search/random question routes.</summary>
    public static List<Question> Filter(IBibliochampStore store, HttpContext context)
    {
        var query = context.Request.Query;
        var book = query["book"].ToString();
        var testament = query["testament"].ToString();
        var category = query["category"].ToString();
        var difficulty = query["difficulty"].ToString();
        var search = query["search"].ToString();
        if (string.IsNullOrWhiteSpace(search)) search = query["q"].ToString();

        var questions = store.Questions.AsEnumerable();
        if (!string.IsNullOrWhiteSpace(book))
            questions = questions.Where(q => string.Equals(q.Book, book, StringComparison.OrdinalIgnoreCase));
        if (!string.IsNullOrWhiteSpace(testament))
            questions = questions.Where(q => string.Equals(q.Testament, testament, StringComparison.OrdinalIgnoreCase));
        if (!string.IsNullOrWhiteSpace(category))
            questions = questions.Where(q => string.Equals(q.Category, category, StringComparison.OrdinalIgnoreCase));
        if (!string.IsNullOrWhiteSpace(difficulty))
            questions = questions.Where(q => string.Equals(q.Difficulty, difficulty, StringComparison.OrdinalIgnoreCase));
        if (!string.IsNullOrWhiteSpace(search))
            questions = questions.Where(q =>
                q.Prompt.Contains(search, StringComparison.OrdinalIgnoreCase) ||
                q.Reference.Contains(search, StringComparison.OrdinalIgnoreCase) ||
                q.Book.Contains(search, StringComparison.OrdinalIgnoreCase));
        return questions.OrderBy(q => BibleBooks.Find(q.Book)?.Order ?? 999).ThenBy(q => q.Id).ToList();
    }

    public static RouteGroupBuilder MapQuestions(this RouteGroupBuilder api)
    {
        api.MapGet("/questions", (IBibliochampStore store, HttpContext context) =>
            Results.Ok(EndpointHelpers.Page(
                Filter(store, context).Select(QuestionPublicDto.From), context)))
            .WithTags("Questions");

        api.MapGet("/questions/search", (IBibliochampStore store, HttpContext context) =>
        {
            var search = context.Request.Query["q"].ToString();
            if (string.IsNullOrWhiteSpace(search))
                return Problems.BadRequest("Query parameter 'q' is required.");
            return Results.Ok(EndpointHelpers.Page(
                Filter(store, context).Select(QuestionPublicDto.From), context));
        }).WithTags("Questions");

        api.MapGet("/questions/random", (IBibliochampStore store, HttpContext context) =>
        {
            var pool = Filter(store, context);
            if (pool.Count == 0) return Problems.NotFound("Question", "random (empty filter pool)");
            var seed = context.Request.Query["seed"].ToString();
            if (string.IsNullOrWhiteSpace(seed)) seed = Guid.NewGuid().ToString("N");
            var count = int.TryParse(context.Request.Query["count"], out var parsed)
                ? Math.Clamp(parsed, 1, 50) : 1;
            var picked = QuestionSelectionService.Select(pool, count, seed)
                .Select(QuestionPublicDto.From).ToList();
            return count == 1 ? Results.Ok(picked[0]) : Results.Ok(picked);
        }).WithTags("Questions");

        api.MapGet("/questions/count", (IBibliochampStore store, HttpContext context) => Results.Ok(new
        {
            Total = Filter(store, context).Count,
            BankTotal = store.Questions.Count,
            DemoSample = store.Questions.Count(q => q.IsDemo),
            Note = "Backend seed is a representative demo sample; the full bank lives in the frontend and loads via POST /api/v1/admin/questions/import.",
        })).WithTags("Questions");

        api.MapGet("/questions/coverage", (IBibliochampStore store) => Results.Ok(new
        {
            TotalBooks = BibleBooks.All.Count,
            BooksWithQuestions = store.Questions.Select(q => q.Book).Distinct().Count(),
            Books = BibleBooks.All.Select(book => new
            {
                book.Name, book.Testament, book.Chapters, book.Order,
                QuestionCount = store.Questions.Count(q => q.Book == book.Name),
            }).ToList(),
        })).WithTags("Questions");

        api.MapGet("/questions/by-book/{book}", (string book, IBibliochampStore store, HttpContext context) =>
        {
            var found = BibleBooks.Find(book);
            if (found is null) return Problems.NotFound("Book", book);
            return Results.Ok(EndpointHelpers.Page(
                store.Questions.Where(q => q.Book == found.Name).Select(QuestionPublicDto.From), context));
        }).WithTags("Questions");

        api.MapGet("/questions/by-category/{category}", (string category, IBibliochampStore store, HttpContext context) =>
            Results.Ok(EndpointHelpers.Page(
                store.Questions.Where(q => string.Equals(q.Category, category, StringComparison.OrdinalIgnoreCase))
                    .Select(QuestionPublicDto.From), context)))
            .WithTags("Questions");

        api.MapGet("/questions/by-difficulty/{difficulty}", (string difficulty, IBibliochampStore store, HttpContext context) =>
            Results.Ok(EndpointHelpers.Page(
                store.Questions.Where(q => string.Equals(q.Difficulty, difficulty, StringComparison.OrdinalIgnoreCase))
                    .Select(QuestionPublicDto.From), context)))
            .WithTags("Questions");

        api.MapGet("/questions/{id}", (string id, IBibliochampStore store) =>
        {
            var question = EndpointHelpers.FindQuestion(store, id);
            return question is null
                ? Problems.NotFound("Question", id)
                : Results.Ok(QuestionPublicDto.From(question));
        }).WithTags("Questions");

        // Reveal is the only public route that discloses the answer, and it is
        // audited. In matches, resolution reveals automatically.
        api.MapPost("/questions/{id}/reveal", (string id, RevealRequest? request, IBibliochampStore store, HttpContext context) =>
        {
            var question = EndpointHelpers.FindQuestion(store, id);
            if (question is null) return Problems.NotFound("Question", id);
            EndpointHelpers.Audit(store, context, "reveal", "question", id,
                request?.PlayerId is null ? "study reveal" : $"revealed for {request.PlayerId}");
            return Results.Ok(QuestionRevealedDto.From(question));
        }).WithTags("Questions");

        api.MapGet("/questions/{id}/explanation", (string id, IBibliochampStore store, HttpContext context) =>
        {
            var question = EndpointHelpers.FindQuestion(store, id);
            if (question is null) return Problems.NotFound("Question", id);
            var revealed = string.Equals(
                context.Request.Query["revealed"].ToString(), "true", StringComparison.OrdinalIgnoreCase);
            if (!revealed)
                return Problems.Conflict(
                    "The explanation stays hidden until the question is resolved. POST /api/v1/questions/{id}/reveal to reveal it, or pass ?revealed=true after resolution.");
            return Results.Ok(new
            {
                QuestionId = question.Id,
                question.Reference,
                question.Verse,
                question.Explanation,
            });
        }).WithTags("Questions");

        return api;
    }

    public static RouteGroupBuilder MapDaily(this RouteGroupBuilder api)
    {
        static string? DateOrToday(string? value)
            => value is null ? DailyService.TodayKey() : DailyService.NormaliseDateKey(value);

        api.MapGet("/daily", (IBibliochampStore store) =>
            Results.Ok(DailyService.ForDate(DailyService.TodayKey(), store.Questions)))
            .WithTags("Daily");

        api.MapGet("/daily/{date}", (string date, IBibliochampStore store) =>
        {
            var key = DailyService.NormaliseDateKey(date);
            return key is null
                ? Problems.BadRequest("Date must be yyyy-MM-dd.")
                : Results.Ok(DailyService.ForDate(key, store.Questions));
        }).WithTags("Daily");

        api.MapGet("/daily/verse", (IBibliochampStore store, HttpContext context) =>
        {
            var key = DateOrToday(context.Request.Query["date"].ToString() is { Length: > 0 } d ? d : null);
            if (key is null) return Problems.BadRequest("Date must be yyyy-MM-dd.");
            var daily = DailyService.ForDate(key, store.Questions);
            return Results.Ok(new { daily.DateKey, daily.VerseReference, daily.VerseText, daily.IsDemo });
        }).WithTags("Daily");

        api.MapGet("/daily/topic", (IBibliochampStore store, HttpContext context) =>
        {
            var key = DateOrToday(context.Request.Query["date"].ToString() is { Length: > 0 } d ? d : null);
            if (key is null) return Problems.BadRequest("Date must be yyyy-MM-dd.");
            var daily = DailyService.ForDate(key, store.Questions);
            return Results.Ok(new { daily.DateKey, daily.Topic, daily.TopicSummary, daily.IsDemo });
        }).WithTags("Daily");

        api.MapGet("/daily/reflection", (IBibliochampStore store, HttpContext context) =>
        {
            var key = DateOrToday(context.Request.Query["date"].ToString() is { Length: > 0 } d ? d : null);
            if (key is null) return Problems.BadRequest("Date must be yyyy-MM-dd.");
            var daily = DailyService.ForDate(key, store.Questions);
            return Results.Ok(new
            {
                daily.DateKey, daily.ReflectionQuestion, daily.PrayerPrompt, daily.IsDemo,
            });
        }).WithTags("Daily");

        api.MapGet("/daily/reading", (IBibliochampStore store, HttpContext context) =>
        {
            var key = DateOrToday(context.Request.Query["date"].ToString() is { Length: > 0 } d ? d : null);
            if (key is null) return Problems.BadRequest("Date must be yyyy-MM-dd.");
            var daily = DailyService.ForDate(key, store.Questions);
            return Results.Ok(new { daily.DateKey, daily.ReadingReference, daily.IsDemo });
        }).WithTags("Daily");

        api.MapGet("/daily/challenge", (IBibliochampStore store) =>
            DailyChallenge(store, DailyService.TodayKey())).WithTags("Daily");

        api.MapGet("/daily/challenge/{date}", (string date, IBibliochampStore store) =>
        {
            var key = DailyService.NormaliseDateKey(date);
            return key is null ? Problems.BadRequest("Date must be yyyy-MM-dd.") : DailyChallenge(store, key);
        }).WithTags("Daily");

        api.MapGet("/daily/history", (IBibliochampStore store, HttpContext context) =>
        {
            var days = int.TryParse(context.Request.Query["days"], out var parsed)
                ? Math.Clamp(parsed, 1, 31) : 7;
            var today = DateTime.UtcNow.Date;
            var history = Enumerable.Range(0, days)
                .Select(offset => DailyService.ForDate(
                    today.AddDays(-offset).ToString("yyyy-MM-dd"), store.Questions))
                .ToList();
            return Results.Ok(history);
        }).WithTags("Daily");

        // One scored attempt per idempotency key; answer reveals on resolution.
        api.MapPost("/daily/challenge/{date}/attempt",
            (string date, DailyAttemptRequest request, IBibliochampStore store, HttpContext context) =>
        {
            var key = DailyService.NormaliseDateKey(date);
            if (key is null) return Problems.BadRequest("Date must be yyyy-MM-dd.");
            if (request.ChoiceIndex < 0 || request.ChoiceIndex > 3)
                return Problems.BadRequest("choiceIndex must be between 0 and 3.");
            lock (store.Sync)
            {
                var daily = DailyService.ForDate(key, store.Questions);
                var question = EndpointHelpers.FindQuestion(store, daily.ChallengeQuestionId);
                if (question is null) return Problems.NotFound("Question", daily.ChallengeQuestionId);

                var idempotencyKey = EndpointHelpers.IdempotencyKey(context, request.IdempotencyKey);
                var scope = $"daily:{key}:{request.PlayerId ?? "anonymous"}:{idempotencyKey}";
                if (IdempotencyService.IsValidKey(idempotencyKey) &&
                    store.DailyAttempts.TryGetValue(scope, out var storedJson))
                {
                    return Results.Content(storedJson, "application/json");
                }

                var correct = request.ChoiceIndex == question.CorrectIndex;
                var points = correct ? ScoringService.PointsForAttempt(1, question.Difficulty) : 0;
                if (correct && !string.IsNullOrWhiteSpace(request.PlayerId) &&
                    EndpointHelpers.FindPlayer(store, request.PlayerId) is { } player)
                {
                    player.TotalPoints += points;
                    player.QuestionsAnswered++;
                    player.QuestionsCorrect++;
                    player.UpdatedAtUtc = DateTime.UtcNow;
                    EndpointHelpers.EvaluateAchievements(store, player.Id);
                }
                else if (!correct && !string.IsNullOrWhiteSpace(request.PlayerId) &&
                         EndpointHelpers.FindPlayer(store, request.PlayerId) is { } wrongPlayer)
                {
                    wrongPlayer.QuestionsAnswered++;
                    wrongPlayer.UpdatedAtUtc = DateTime.UtcNow;
                }
                EndpointHelpers.Audit(store, context, "daily-attempt", "question", question.Id,
                    $"date={key} correct={correct} points={points}");
                var payload = new
                {
                    DateKey = key,
                    QuestionId = question.Id,
                    WasCorrect = correct,
                    PointsAwarded = points,
                    Question = QuestionRevealedDto.From(question),
                };
                var json = JsonSerializer.Serialize(payload, new JsonSerializerOptions
                {
                    PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
                });
                if (IdempotencyService.IsValidKey(idempotencyKey))
                    store.DailyAttempts[scope] = json;
                return Results.Content(json, "application/json");
            }
        }).WithTags("Daily");

        return api;
    }

    private static IResult DailyChallenge(IBibliochampStore store, string dateKey)
    {
        var daily = DailyService.ForDate(dateKey, store.Questions);
        var question = EndpointHelpers.FindQuestion(store, daily.ChallengeQuestionId);
        return Results.Ok(new
        {
            daily.DateKey,
            daily.IsDemo,
            Question = question is null ? null : QuestionPublicDto.From(question),
            AttemptEndpoint = $"/api/v1/daily/challenge/{dateKey}/attempt",
        });
    }
}
