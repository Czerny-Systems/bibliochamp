// ============================================================================
// Purpose: Admin routes (demo RBAC: X-Role: Admin). Full question CRUD with
//          answers visible, bulk import with per-item validation (how the
//          full frontend bank is loaded), export, player administration,
//          coverage/overview, and demo seed reset.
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

public static class AdminEndpoints
{
    public static RouteGroupBuilder MapAdmin(this RouteGroupBuilder api)
    {
        api.MapGet("/admin/overview", (IBibliochampStore store, HttpContext context) =>
        {
            if (EndpointHelpers.RequireAdmin(context) is { } denied) return denied;
            return Results.Ok(new
            {
                Demo = true,
                Players = store.Players.Count,
                SuspendedPlayers = store.Players.Count(p => p.IsSuspended),
                Questions = store.Questions.Count,
                DemoQuestions = store.Questions.Count(q => q.IsDemo),
                BooksCovered = store.Questions.Select(q => q.Book).Distinct().Count(),
                Matches = store.Matches.Count,
                Championships = store.Championships.Count,
                AuditEntries = store.AuditLog.Count,
            });
        }).WithTags("Admin");

        api.MapGet("/admin/coverage", (IBibliochampStore store, HttpContext context) =>
        {
            if (EndpointHelpers.RequireAdmin(context) is { } denied) return denied;
            return Results.Ok(BibleBooks.All.Select(book => new
            {
                book.Name, book.Testament, book.Chapters, book.Order,
                QuestionCount = store.Questions.Count(q => q.Book == book.Name),
                ByDifficulty = DomainValues.Difficulties.ToDictionary(
                    difficulty => difficulty,
                    difficulty => store.Questions.Count(
                        q => q.Book == book.Name && q.Difficulty == difficulty)),
            }).ToList());
        }).WithTags("Admin");

        // ---- Question administration (full shape, answers included) ----
        api.MapGet("/admin/questions", (IBibliochampStore store, HttpContext context) =>
        {
            if (EndpointHelpers.RequireAdmin(context) is { } denied) return denied;
            return Results.Ok(EndpointHelpers.Page(
                QuestionEndpoints.Filter(store, context), context));
        }).WithTags("Admin");

        api.MapGet("/admin/questions/export", (IBibliochampStore store, HttpContext context) =>
        {
            if (EndpointHelpers.RequireAdmin(context) is { } denied) return denied;
            return Results.Ok(new
            {
                ExportedAtUtc = DateTime.UtcNow,
                Count = store.Questions.Count,
                Questions = store.Questions,
            });
        }).WithTags("Admin");

        api.MapPost("/admin/questions",
            (QuestionWriteRequest request, IBibliochampStore store, HttpContext context) =>
        {
            if (EndpointHelpers.RequireAdmin(context) is { } denied) return denied;
            var errors = QuestionValidator.Validate(request);
            if (errors.Count > 0)
                return Problems.BadRequest(string.Join(" ", errors));
            lock (store.Sync)
            {
                var id = string.IsNullOrWhiteSpace(request.Id) ? store.NextId("question") : request.Id.Trim();
                if (EndpointHelpers.FindQuestion(store, id) is not null)
                    return Problems.Conflict($"Question '{id}' already exists.");
                var question = Materialise(request, id);
                store.Questions.Add(question);
                EndpointHelpers.Audit(store, context, "create", "question", id);
                return Results.Created($"/api/v1/admin/questions/{id}", question);
            }
        }).WithTags("Admin");

        api.MapPut("/admin/questions/{id}",
            (string id, QuestionWriteRequest request, IBibliochampStore store, HttpContext context) =>
        {
            if (EndpointHelpers.RequireAdmin(context) is { } denied) return denied;
            var errors = QuestionValidator.Validate(request);
            if (errors.Count > 0)
                return Problems.BadRequest(string.Join(" ", errors));
            lock (store.Sync)
            {
                var existing = EndpointHelpers.FindQuestion(store, id);
                if (existing is null) return Problems.NotFound("Question", id);
                var updated = Materialise(request, id);
                updated.IsDemo = existing.IsDemo;
                updated.CreatedAtUtc = existing.CreatedAtUtc;
                updated.UpdatedAtUtc = DateTime.UtcNow;
                store.Questions[store.Questions.IndexOf(existing)] = updated;
                EndpointHelpers.Audit(store, context, "update", "question", id);
                return Results.Ok(updated);
            }
        }).WithTags("Admin");

        api.MapDelete("/admin/questions/{id}", (string id, IBibliochampStore store, HttpContext context) =>
        {
            if (EndpointHelpers.RequireAdmin(context) is { } denied) return denied;
            lock (store.Sync)
            {
                var question = EndpointHelpers.FindQuestion(store, id);
                if (question is null) return Problems.NotFound("Question", id);
                if (store.Matches.Any(m => m.QuestionIds.Contains(id) &&
                        m.Phase is MatchPhases.AwaitingAnswer or MatchPhases.StealAvailable or MatchPhases.Resolved))
                    return Problems.Conflict("Question is in an active match and cannot be deleted.");
                store.Questions.Remove(question);
                EndpointHelpers.Audit(store, context, "delete", "question", id);
                return Results.NoContent();
            }
        }).WithTags("Admin");

        // Dry-run validation for a bulk import payload (nothing is stored).
        api.MapPost("/admin/questions/import/validate",
            (QuestionImportRequest request, IBibliochampStore store, HttpContext context) =>
        {
            if (EndpointHelpers.RequireAdmin(context) is { } denied) return denied;
            return Results.Ok(ValidateImport(store, request));
        }).WithTags("Admin");

        // Bulk import: valid items are stored, invalid/duplicate items are
        // reported per item. ReplaceExisting overwrites same-id questions.
        api.MapPost("/admin/questions/import",
            (QuestionImportRequest request, IBibliochampStore store, HttpContext context) =>
        {
            if (EndpointHelpers.RequireAdmin(context) is { } denied) return denied;
            if (request.Questions is null || request.Questions.Count == 0)
                return Problems.BadRequest("questions must contain at least one item.");
            lock (store.Sync)
            {
                var report = Import(store, request);
                EndpointHelpers.Audit(store, context, "import", "question", "bulk",
                    $"imported={report.Imported} replaced={report.Replaced} rejected={report.Rejected}");
                return Results.Ok(report);
            }
        }).WithTags("Admin");

        // ---- Player administration ----
        api.MapGet("/admin/players", (IBibliochampStore store, HttpContext context) =>
        {
            if (EndpointHelpers.RequireAdmin(context) is { } denied) return denied;
            return Results.Ok(EndpointHelpers.Page(
                store.Players.OrderByDescending(p => p.TotalPoints).Select(PlayerDto.From), context));
        }).WithTags("Admin");

        api.MapPost("/admin/players/{id}/suspend", (string id, IBibliochampStore store, HttpContext context) =>
            SetSuspended(id, true, store, context)).WithTags("Admin");

        api.MapPost("/admin/players/{id}/reinstate", (string id, IBibliochampStore store, HttpContext context) =>
            SetSuspended(id, false, store, context)).WithTags("Admin");

        api.MapPost("/admin/players/{id}/reset-stats", (string id, IBibliochampStore store, HttpContext context) =>
        {
            if (EndpointHelpers.RequireAdmin(context) is { } denied) return denied;
            lock (store.Sync)
            {
                var player = EndpointHelpers.FindPlayer(store, id);
                if (player is null) return Problems.NotFound("Player", id);
                player.TotalPoints = 0;
                player.MatchesPlayed = 0;
                player.MatchesWon = 0;
                player.QuestionsAnswered = 0;
                player.QuestionsCorrect = 0;
                player.BestStreak = 0;
                player.CurrentStreak = 0;
                player.StealsWon = 0;
                player.ChampionshipsWon = 0;
                player.UpdatedAtUtc = DateTime.UtcNow;
                EndpointHelpers.Audit(store, context, "reset-stats", "player", id);
                return Results.Ok(PlayerDto.From(player));
            }
        }).WithTags("Admin");

        api.MapGet("/admin/audit-log", (IBibliochampStore store, HttpContext context) =>
        {
            if (EndpointHelpers.RequireAdmin(context) is { } denied) return denied;
            return Results.Ok(EndpointHelpers.Page(store.AuditLog.AsEnumerable().Reverse(), context));
        }).WithTags("Admin");

        api.MapPost("/admin/seed/reset", (IBibliochampStore store, HttpContext context) =>
        {
            if (EndpointHelpers.RequireAdmin(context) is { } denied) return denied;
            store.ResetToSeed();
            EndpointHelpers.Audit(store, context, "seed-reset", "store", "demo");
            return Results.Ok(new
            {
                Demo = true,
                Message = "Demo seed restored (labelled demo data).",
                Players = store.Players.Count,
                Questions = store.Questions.Count,
            });
        }).WithTags("Admin");

        return api;
    }

    private static IResult SetSuspended(
        string id, bool suspended, IBibliochampStore store, HttpContext context)
    {
        if (EndpointHelpers.RequireAdmin(context) is { } denied) return denied;
        lock (store.Sync)
        {
            var player = EndpointHelpers.FindPlayer(store, id);
            if (player is null) return Problems.NotFound("Player", id);
            player.IsSuspended = suspended;
            player.UpdatedAtUtc = DateTime.UtcNow;
            EndpointHelpers.Audit(store, context, suspended ? "suspend" : "reinstate", "player", id);
            return Results.Ok(PlayerDto.From(player));
        }
    }

    /// <summary>Builds a stored question from a validated write payload.</summary>
    public static Question Materialise(QuestionWriteRequest request, string id)
    {
        var book = BibleBooks.Find(request.Book)!;
        return new Question
        {
            Id = id,
            Book = book.Name,
            Testament = book.Testament,
            Reference = request.Reference!.Trim(),
            Category = string.IsNullOrWhiteSpace(request.Category) ? "events" : request.Category,
            Difficulty = request.Difficulty!,
            Prompt = request.Prompt!.Trim(),
            Choices = request.Choices!.Select(c => c.Trim()).ToList(),
            CorrectIndex = request.CorrectIndex,
            Verse = request.Verse!.Trim(),
            Explanation = request.Explanation!,
            IsDemo = false,
            CreatedAtUtc = DateTime.UtcNow,
            UpdatedAtUtc = DateTime.UtcNow,
        };
    }

    /// <summary>Per-item import report row.</summary>
    public sealed class ImportItemReport
    {
        public int Index { get; set; }
        public string? Id { get; set; }
        public bool Valid { get; set; }
        public string Status { get; set; } = ""; // valid | imported | replaced | rejected
        public List<string> Errors { get; set; } = new();
    }

    /// <summary>Bulk import/validation summary.</summary>
    public sealed class ImportReport
    {
        public int Submitted { get; set; }
        public int Valid { get; set; }
        public int Imported { get; set; }
        public int Replaced { get; set; }
        public int Rejected { get; set; }
        public List<ImportItemReport> Items { get; set; } = new();
    }

    /// <summary>Dry-run: validates every item and flags duplicates, stores nothing.</summary>
    public static ImportReport ValidateImport(IBibliochampStore store, QuestionImportRequest request)
    {
        var report = new ImportReport { Submitted = request.Questions?.Count ?? 0 };
        var seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        var items = request.Questions ?? new List<QuestionWriteRequest>();
        for (var i = 0; i < items.Count; i++)
        {
            var item = items[i];
            var errors = QuestionValidator.Validate(item);
            if (!string.IsNullOrWhiteSpace(item.Id))
            {
                if (!seen.Add(item.Id.Trim()))
                    errors.Add($"duplicate id '{item.Id}' inside the import payload.");
                else if (!request.ReplaceExisting &&
                         EndpointHelpers.FindQuestion(store, item.Id.Trim()) is not null)
                    errors.Add($"question '{item.Id}' already exists (set replaceExisting to overwrite).");
            }
            var valid = errors.Count == 0;
            if (valid) report.Valid++; else report.Rejected++;
            report.Items.Add(new ImportItemReport
            {
                Index = i,
                Id = item.Id,
                Valid = valid,
                Status = valid ? "valid" : "rejected",
                Errors = errors,
            });
        }
        return report;
    }

    /// <summary>Imports valid items; caller holds store.Sync.</summary>
    public static ImportReport Import(IBibliochampStore store, QuestionImportRequest request)
    {
        var report = ValidateImport(store, request);
        var items = request.Questions ?? new List<QuestionWriteRequest>();
        foreach (var row in report.Items.Where(r => r.Valid))
        {
            var item = items[row.Index];
            var id = string.IsNullOrWhiteSpace(item.Id) ? store.NextId("question") : item.Id.Trim();
            row.Id = id;
            var existing = EndpointHelpers.FindQuestion(store, id);
            if (existing is not null && request.ReplaceExisting)
            {
                var updated = Materialise(item, id);
                updated.CreatedAtUtc = existing.CreatedAtUtc;
                store.Questions[store.Questions.IndexOf(existing)] = updated;
                row.Status = "replaced";
                report.Replaced++;
            }
            else
            {
                store.Questions.Add(Materialise(item, id));
                row.Status = "imported";
                report.Imported++;
            }
        }
        return report;
    }
}
