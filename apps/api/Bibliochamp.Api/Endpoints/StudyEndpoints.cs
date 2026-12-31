// ============================================================================
// Purpose: Bookmarks, notes, and study progress across all 66 books
//          (per-book progress, completion, sessions, summaries).
// Product: Bibliochamp by Czerny Systems (https://www.czernysystems.com)
// Copyright (c) 2026 Czerny Systems. All rights reserved. Proprietary.
// ============================================================================

// ===== Imports =====
using System;
using Bibliochamp.Api.Data;
using Bibliochamp.Api.Domain;
using Bibliochamp.Api.Dtos;
using Bibliochamp.Api.Validation;

// ===== Core Logic =====
namespace Bibliochamp.Api.Endpoints;

public static class StudyEndpoints
{
    /// <summary>All 66 books with the player's progress merged in (zero-filled).</summary>
    public static object ProgressForPlayer(IBibliochampStore store, string playerId)
    {
        var mine = store.StudyProgress.Where(s => s.PlayerId == playerId)
            .ToDictionary(s => s.Book, StringComparer.OrdinalIgnoreCase);
        return BibleBooks.All.Select(book =>
        {
            mine.TryGetValue(book.Name, out var progress);
            return new
            {
                book.Name,
                book.Testament,
                book.Chapters,
                book.Order,
                ChaptersRead = progress?.ChaptersRead ?? 0,
                QuestionsAnswered = progress?.QuestionsAnswered ?? 0,
                QuestionsCorrect = progress?.QuestionsCorrect ?? 0,
                Completed = progress?.Completed ?? false,
                PercentRead = book.Chapters == 0
                    ? 0d
                    : Math.Round(100d * (progress?.ChaptersRead ?? 0) / book.Chapters, 1),
            };
        }).ToList();
    }

    public static RouteGroupBuilder MapStudy(this RouteGroupBuilder api)
    {
        // ---- Bookmarks ----
        api.MapGet("/bookmarks", (IBibliochampStore store, HttpContext context) =>
        {
            var playerId = context.Request.Query["playerId"].ToString();
            var bookmarks = store.Bookmarks.AsEnumerable();
            if (!string.IsNullOrWhiteSpace(playerId))
                bookmarks = bookmarks.Where(b => b.PlayerId == playerId);
            return Results.Ok(EndpointHelpers.Page(
                bookmarks.OrderByDescending(b => b.CreatedAtUtc), context));
        }).WithTags("Bookmarks");

        api.MapPost("/bookmarks", (BookmarkWriteRequest request, IBibliochampStore store, HttpContext context) =>
        {
            var invalid = new Validator()
                .Required(request.PlayerId, "playerId")
                .Required(request.QuestionId, "questionId")
                .ToProblem();
            if (invalid is not null) return invalid;
            lock (store.Sync)
            {
                if (EndpointHelpers.FindPlayer(store, request.PlayerId!) is null)
                    return Problems.NotFound("Player", request.PlayerId!);
                if (EndpointHelpers.FindQuestion(store, request.QuestionId!) is null)
                    return Problems.NotFound("Question", request.QuestionId!);
                var existing = store.Bookmarks.FirstOrDefault(b =>
                    b.PlayerId == request.PlayerId && b.QuestionId == request.QuestionId);
                if (existing is not null) return Results.Ok(existing);
                var bookmark = new Bookmark
                {
                    Id = store.NextId("bookmark"),
                    PlayerId = request.PlayerId!,
                    QuestionId = request.QuestionId!,
                    Label = request.Label,
                };
                store.Bookmarks.Add(bookmark);
                EndpointHelpers.Audit(store, context, "create", "bookmark", bookmark.Id);
                return Results.Created($"/api/v1/bookmarks/{bookmark.Id}", bookmark);
            }
        }).WithTags("Bookmarks");

        api.MapGet("/bookmarks/{id}", (string id, IBibliochampStore store) =>
        {
            var bookmark = store.Bookmarks.FirstOrDefault(b => b.Id == id);
            return bookmark is null ? Problems.NotFound("Bookmark", id) : Results.Ok(bookmark);
        }).WithTags("Bookmarks");

        api.MapDelete("/bookmarks/{id}", (string id, IBibliochampStore store, HttpContext context) =>
        {
            lock (store.Sync)
            {
                var bookmark = store.Bookmarks.FirstOrDefault(b => b.Id == id);
                if (bookmark is null) return Problems.NotFound("Bookmark", id);
                store.Bookmarks.Remove(bookmark);
                EndpointHelpers.Audit(store, context, "delete", "bookmark", id);
                return Results.NoContent();
            }
        }).WithTags("Bookmarks");

        // ---- Notes ----
        api.MapGet("/notes", (IBibliochampStore store, HttpContext context) =>
        {
            var playerId = context.Request.Query["playerId"].ToString();
            var book = context.Request.Query["book"].ToString();
            var notes = store.Notes.AsEnumerable();
            if (!string.IsNullOrWhiteSpace(playerId))
                notes = notes.Where(n => n.PlayerId == playerId);
            if (!string.IsNullOrWhiteSpace(book))
                notes = notes.Where(n => string.Equals(n.Book, book, StringComparison.OrdinalIgnoreCase));
            return Results.Ok(EndpointHelpers.Page(
                notes.OrderByDescending(n => n.UpdatedAtUtc), context));
        }).WithTags("Notes");

        api.MapPost("/notes", (NoteWriteRequest request, IBibliochampStore store, HttpContext context) =>
        {
            var invalid = new Validator()
                .Required(request.PlayerId, "playerId")
                .Required(request.Title, "title")
                .Required(request.Body, "body")
                .Check(string.IsNullOrWhiteSpace(request.Book) || BibleBooks.IsBook(request.Book),
                    "book must be one of the 66 canonical books.")
                .ToProblem();
            if (invalid is not null) return invalid;
            lock (store.Sync)
            {
                if (EndpointHelpers.FindPlayer(store, request.PlayerId!) is null)
                    return Problems.NotFound("Player", request.PlayerId!);
                if (!string.IsNullOrWhiteSpace(request.QuestionId) &&
                    EndpointHelpers.FindQuestion(store, request.QuestionId) is null)
                    return Problems.NotFound("Question", request.QuestionId);
                var note = new Note
                {
                    Id = store.NextId("note"),
                    PlayerId = request.PlayerId!,
                    QuestionId = request.QuestionId,
                    Book = BibleBooks.Find(request.Book)?.Name,
                    Title = request.Title!.Trim(),
                    Body = request.Body!,
                };
                store.Notes.Add(note);
                EndpointHelpers.Audit(store, context, "create", "note", note.Id);
                return Results.Created($"/api/v1/notes/{note.Id}", note);
            }
        }).WithTags("Notes");

        api.MapGet("/notes/{id}", (string id, IBibliochampStore store) =>
        {
            var note = store.Notes.FirstOrDefault(n => n.Id == id);
            return note is null ? Problems.NotFound("Note", id) : Results.Ok(note);
        }).WithTags("Notes");

        api.MapPut("/notes/{id}", (string id, NoteWriteRequest request, IBibliochampStore store, HttpContext context) =>
        {
            lock (store.Sync)
            {
                var note = store.Notes.FirstOrDefault(n => n.Id == id);
                if (note is null) return Problems.NotFound("Note", id);
                if (!string.IsNullOrWhiteSpace(request.Title)) note.Title = request.Title.Trim();
                if (!string.IsNullOrWhiteSpace(request.Body)) note.Body = request.Body;
                if (request.Book is not null) note.Book = BibleBooks.Find(request.Book)?.Name;
                if (request.QuestionId is not null) note.QuestionId = request.QuestionId;
                note.UpdatedAtUtc = DateTime.UtcNow;
                EndpointHelpers.Audit(store, context, "update", "note", id);
                return Results.Ok(note);
            }
        }).WithTags("Notes");

        api.MapDelete("/notes/{id}", (string id, IBibliochampStore store, HttpContext context) =>
        {
            lock (store.Sync)
            {
                var note = store.Notes.FirstOrDefault(n => n.Id == id);
                if (note is null) return Problems.NotFound("Note", id);
                store.Notes.Remove(note);
                EndpointHelpers.Audit(store, context, "delete", "note", id);
                return Results.NoContent();
            }
        }).WithTags("Notes");

        // ---- Study progress (66 books) ----
        api.MapGet("/study/books", (IBibliochampStore store) => Results.Ok(
            BibleBooks.All.Select(book => new
            {
                book.Name, book.Testament, book.Chapters, book.Order,
                QuestionCount = store.Questions.Count(q => q.Book == book.Name),
            }).ToList())).WithTags("Study");

        api.MapGet("/study/books/{book}", (string book, IBibliochampStore store) =>
        {
            var found = BibleBooks.Find(book);
            if (found is null) return Problems.NotFound("Book", book);
            return Results.Ok(new
            {
                found.Name, found.Testament, found.Chapters, found.Order,
                QuestionCount = store.Questions.Count(q => q.Book == found.Name),
                PlayersStudying = store.StudyProgress.Count(s => s.Book == found.Name),
                PlayersCompleted = store.StudyProgress.Count(s => s.Book == found.Name && s.Completed),
            });
        }).WithTags("Study");

        api.MapGet("/study/progress/{playerId}", (string playerId, IBibliochampStore store) =>
        {
            if (EndpointHelpers.FindPlayer(store, playerId) is null)
                return Problems.NotFound("Player", playerId);
            return Results.Ok(ProgressForPlayer(store, playerId));
        }).WithTags("Study");

        api.MapGet("/study/progress/{playerId}/summary", (string playerId, IBibliochampStore store) =>
        {
            if (EndpointHelpers.FindPlayer(store, playerId) is null)
                return Problems.NotFound("Player", playerId);
            var mine = store.StudyProgress.Where(s => s.PlayerId == playerId).ToList();
            var totalChapters = BibleBooks.All.Sum(b => b.Chapters);
            var chaptersRead = mine.Sum(s => s.ChaptersRead);
            return Results.Ok(new
            {
                PlayerId = playerId,
                TotalBooks = BibleBooks.All.Count,
                BooksStarted = mine.Count(s => s.ChaptersRead > 0),
                BooksCompleted = mine.Count(s => s.Completed),
                TotalChapters = totalChapters,
                ChaptersRead = chaptersRead,
                PercentOfBibleRead = Math.Round(100d * chaptersRead / totalChapters, 1),
                QuestionsAnswered = mine.Sum(s => s.QuestionsAnswered),
                QuestionsCorrect = mine.Sum(s => s.QuestionsCorrect),
                StudySessions = store.StudySessions.Count(s => s.PlayerId == playerId),
                StudyMinutes = store.StudySessions
                    .Where(s => s.PlayerId == playerId).Sum(s => s.Minutes),
            });
        }).WithTags("Study");

        api.MapPut("/study/progress/{playerId}/{book}",
            (string playerId, string book, StudyProgressWriteRequest request,
             IBibliochampStore store, HttpContext context) =>
        {
            var found = BibleBooks.Find(book);
            if (found is null) return Problems.NotFound("Book", book);
            var invalid = new Validator()
                .Range(request.ChaptersRead, 0, found.Chapters, "chaptersRead")
                .NonNegative(request.QuestionsAnswered, "questionsAnswered")
                .NonNegative(request.QuestionsCorrect, "questionsCorrect")
                .Check(request.QuestionsCorrect <= request.QuestionsAnswered,
                    "questionsCorrect cannot exceed questionsAnswered.")
                .ToProblem();
            if (invalid is not null) return invalid;
            lock (store.Sync)
            {
                if (EndpointHelpers.FindPlayer(store, playerId) is null)
                    return Problems.NotFound("Player", playerId);
                var progress = UpsertProgress(store, playerId, found.Name);
                progress.ChaptersRead = request.ChaptersRead;
                progress.QuestionsAnswered = request.QuestionsAnswered;
                progress.QuestionsCorrect = request.QuestionsCorrect;
                progress.Completed = request.Completed || request.ChaptersRead >= found.Chapters;
                progress.UpdatedAtUtc = DateTime.UtcNow;
                EndpointHelpers.EvaluateAchievements(store, playerId);
                EndpointHelpers.Audit(store, context, "upsert", "study-progress", progress.Id,
                    $"player={playerId} book={found.Name}");
                return Results.Ok(progress);
            }
        }).WithTags("Study");

        api.MapPost("/study/progress/{playerId}/{book}/complete",
            (string playerId, string book, IBibliochampStore store, HttpContext context) =>
        {
            var found = BibleBooks.Find(book);
            if (found is null) return Problems.NotFound("Book", book);
            lock (store.Sync)
            {
                if (EndpointHelpers.FindPlayer(store, playerId) is null)
                    return Problems.NotFound("Player", playerId);
                var progress = UpsertProgress(store, playerId, found.Name);
                progress.ChaptersRead = found.Chapters;
                progress.Completed = true;
                progress.UpdatedAtUtc = DateTime.UtcNow;
                var newly = EndpointHelpers.EvaluateAchievements(store, playerId);
                EndpointHelpers.Audit(store, context, "complete", "study-progress", progress.Id,
                    $"player={playerId} book={found.Name}");
                return Results.Ok(new { Progress = progress, NewlyEarnedAchievements = newly });
            }
        }).WithTags("Study");

        api.MapPost("/study/sessions", (StudySessionRequest request, IBibliochampStore store, HttpContext context) =>
        {
            var book = BibleBooks.Find(request.Book);
            var invalid = new Validator()
                .Required(request.PlayerId, "playerId")
                .Check(book is not null, "book must be one of the 66 canonical books.")
                .Range(request.Minutes, 1, 1440, "minutes")
                .NonNegative(request.ChaptersRead, "chaptersRead")
                .ToProblem();
            if (invalid is not null) return invalid;
            lock (store.Sync)
            {
                if (EndpointHelpers.FindPlayer(store, request.PlayerId!) is null)
                    return Problems.NotFound("Player", request.PlayerId!);
                var session = new StudySession
                {
                    Id = store.NextId("study-session"),
                    PlayerId = request.PlayerId!,
                    Book = book!.Name,
                    Minutes = request.Minutes,
                    ChaptersRead = request.ChaptersRead,
                };
                store.StudySessions.Add(session);
                var progress = UpsertProgress(store, request.PlayerId!, book.Name);
                progress.ChaptersRead = Math.Min(book.Chapters, progress.ChaptersRead + request.ChaptersRead);
                progress.Completed = progress.ChaptersRead >= book.Chapters;
                progress.UpdatedAtUtc = DateTime.UtcNow;
                EndpointHelpers.EvaluateAchievements(store, request.PlayerId!);
                EndpointHelpers.Audit(store, context, "create", "study-session", session.Id);
                return Results.Created($"/api/v1/study/sessions/{session.PlayerId}", session);
            }
        }).WithTags("Study");

        api.MapGet("/study/sessions/{playerId}", (string playerId, IBibliochampStore store, HttpContext context) =>
        {
            if (EndpointHelpers.FindPlayer(store, playerId) is null)
                return Problems.NotFound("Player", playerId);
            return Results.Ok(EndpointHelpers.Page(
                store.StudySessions.Where(s => s.PlayerId == playerId)
                    .OrderByDescending(s => s.AtUtc), context));
        }).WithTags("Study");

        return api;
    }

    private static StudyProgress UpsertProgress(IBibliochampStore store, string playerId, string book)
    {
        var progress = store.StudyProgress.FirstOrDefault(
            s => s.PlayerId == playerId && s.Book == book);
        if (progress is null)
        {
            progress = new StudyProgress
            {
                Id = store.NextId("study-progress"),
                PlayerId = playerId,
                Book = book,
            };
            store.StudyProgress.Add(progress);
        }
        return progress;
    }
}
