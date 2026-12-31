// ============================================================================
// Purpose: Platform routes: health/version/product, demo-labelled auth,
//          settings, global search, audit log, book/category/difficulty
//          catalogs, and overview statistics.
// Product: Bibliochamp by Czerny Systems (https://www.czernysystems.com)
// Copyright (c) 2026 Czerny Systems. All rights reserved. Proprietary.
// ============================================================================

// ===== Imports =====
using System;
using Bibliochamp.Api.Configuration;
using Bibliochamp.Api.Data;
using Bibliochamp.Api.Domain;
using Bibliochamp.Api.Dtos;
using Bibliochamp.Api.Services;
using Bibliochamp.Api.Validation;
using Microsoft.Extensions.Options;

// ===== Core Logic =====
namespace Bibliochamp.Api.Endpoints;

public static class PlatformEndpoints
{
    public static RouteGroupBuilder MapPlatform(this RouteGroupBuilder api)
    {
        // ---- Health / identity ----
        api.MapGet("/health", (IBibliochampStore store) => Results.Ok(new
        {
            Status = "Healthy",
            Product = "Bibliochamp",
            Version = "1.0.0",
            Website = "https://www.czernysystems.com",
            DemoMode = true,
            Questions = store.Questions.Count,
            Players = store.Players.Count,
            Timestamp = DateTime.UtcNow,
        })).WithTags("Platform");

        api.MapGet("/health/live", () => Results.Ok(new { Status = "Live", Timestamp = DateTime.UtcNow }))
            .WithTags("Platform");

        api.MapGet("/health/ready", (IBibliochampStore store) => Results.Ok(new
        {
            Status = store.Questions.Count > 0 ? "Ready" : "NotReady",
            Store = "InMemoryDemo (PostgreSQL-ready interface)",
            Timestamp = DateTime.UtcNow,
        })).WithTags("Platform");

        api.MapGet("/version", () => Results.Ok(new
        {
            Product = "Bibliochamp",
            Version = "1.0.0",
            ApiVersion = "v1",
            Company = "Czerny Systems",
            Website = "https://www.czernysystems.com",
            License = "Proprietary. Copyright (c) 2026 Czerny Systems. All rights reserved.",
        })).WithTags("Platform");

        api.MapGet("/product", (IOptions<ProductOptions> options) =>
        {
            var product = options.Value;
            return Results.Ok(new
            {
                product.Name,
                product.Company,
                product.Website,
                product.Version,
                product.DemoMode,
                Tagline = "Three attempts, one steal, sixty-six books.",
                Rules = new
                {
                    MaxAttempts = ScoringService.MaxAttempts,
                    AttemptBasePoints = ScoringService.AttemptBasePoints,
                    StealBasePoints = ScoringService.StealBasePoints,
                    DifficultyMultipliers = new
                    {
                        Foundation = ScoringService.DifficultyMultiplier("foundation"),
                        Disciple = ScoringService.DifficultyMultiplier("disciple"),
                        Scholar = ScoringService.DifficultyMultiplier("scholar"),
                        Champion = ScoringService.DifficultyMultiplier("champion"),
                    },
                },
            });
        }).WithTags("Platform");

        // ---- Demo-labelled auth (NOT production authentication) ----
        api.MapPost("/auth/demo-login", (DemoLoginRequest request, IBibliochampStore store, HttpContext context) =>
        {
            lock (store.Sync)
            {
                Player? player = null;
                if (!string.IsNullOrWhiteSpace(request.PlayerId))
                    player = EndpointHelpers.FindPlayer(store, request.PlayerId);
                else if (!string.IsNullOrWhiteSpace(request.DisplayName))
                    player = store.Players.FirstOrDefault(p =>
                        string.Equals(p.DisplayName, request.DisplayName, StringComparison.OrdinalIgnoreCase));
                if (player is null)
                    return Problems.NotFound("Player", request.PlayerId ?? request.DisplayName ?? "");
                if (player.IsSuspended)
                    return Problems.Forbidden("This player is suspended.");
                EndpointHelpers.Audit(store, context, "demo-login", "player", player.Id);
                return Results.Ok(new
                {
                    Demo = true,
                    Warning = "Demo login only. This token is a labelled stand-in, not production authentication; production requires real OIDC/JWT.",
                    Token = $"demo-token-{player.Id}",
                    TokenType = "Demo",
                    Player = PlayerDto.From(player),
                });
            }
        }).WithTags("Auth");

        api.MapPost("/auth/guest", (IBibliochampStore store, HttpContext context) =>
        {
            lock (store.Sync)
            {
                var guest = new Player
                {
                    Id = store.NextId("guest"),
                    DisplayName = "Demo Guest",
                    Title = "Challenger",
                    IsDemo = true,
                };
                store.Players.Add(guest);
                EndpointHelpers.Audit(store, context, "guest-created", "player", guest.Id);
                return Results.Created($"/api/v1/players/{guest.Id}", new
                {
                    Demo = true,
                    Warning = "Guest demo session; not production authentication.",
                    Token = $"demo-token-{guest.Id}",
                    Player = PlayerDto.From(guest),
                });
            }
        }).WithTags("Auth");

        api.MapGet("/auth/me", (HttpContext context, IBibliochampStore store) =>
        {
            var actor = EndpointHelpers.Actor(context);
            var player = EndpointHelpers.FindPlayer(store, actor);
            return Results.Ok(new
            {
                Demo = true,
                Actor = actor,
                Role = EndpointHelpers.Role(context),
                Player = player is null ? null : PlayerDto.From(player),
                Note = "Identity comes from the X-User/X-Role demo headers; production uses authenticated claims.",
            });
        }).WithTags("Auth");

        api.MapGet("/auth/session", (HttpContext context) => Results.Ok(new
        {
            Demo = true,
            Authenticated = false,
            Actor = EndpointHelpers.Actor(context),
            Role = EndpointHelpers.Role(context),
            Note = "No production session exists in demo mode.",
        })).WithTags("Auth");

        api.MapPost("/auth/logout", (HttpContext context, IBibliochampStore store) =>
        {
            EndpointHelpers.Audit(store, context, "demo-logout", "session", EndpointHelpers.Actor(context));
            return Results.Ok(new { Demo = true, LoggedOut = true });
        }).WithTags("Auth");

        api.MapPost("/auth/refresh", (HttpContext context) => Results.Ok(new
        {
            Demo = true,
            Warning = "Demo refresh only; no production token is issued.",
            Token = $"demo-token-{EndpointHelpers.Actor(context)}",
        })).WithTags("Auth");

        // ---- Settings ----
        api.MapGet("/settings", (IBibliochampStore store) => Results.Ok(store.Settings))
            .WithTags("Settings");

        api.MapPut("/settings", (SettingWriteRequest request, IBibliochampStore store, HttpContext context) =>
        {
            var invalid = new Validator()
                .Required(request.Key, "key").Required(request.Value, "value").ToProblem();
            if (invalid is not null) return invalid;
            lock (store.Sync)
            {
                var setting = store.Settings.FirstOrDefault(s => s.Key == request.Key);
                if (setting is null)
                {
                    setting = new Setting { Key = request.Key! };
                    store.Settings.Add(setting);
                }
                setting.Value = request.Value!;
                if (!string.IsNullOrWhiteSpace(request.Description)) setting.Description = request.Description;
                EndpointHelpers.Audit(store, context, "upsert", "setting", setting.Key);
                return Results.Ok(setting);
            }
        }).WithTags("Settings");

        api.MapGet("/settings/{key}", (string key, IBibliochampStore store) =>
        {
            var setting = store.Settings.FirstOrDefault(s => s.Key == key);
            return setting is null ? Problems.NotFound("Setting", key) : Results.Ok(setting);
        }).WithTags("Settings");

        api.MapPut("/settings/{key}", (string key, SettingWriteRequest request, IBibliochampStore store, HttpContext context) =>
        {
            var invalid = new Validator().Required(request.Value, "value").ToProblem();
            if (invalid is not null) return invalid;
            lock (store.Sync)
            {
                var setting = store.Settings.FirstOrDefault(s => s.Key == key);
                if (setting is null)
                {
                    setting = new Setting { Key = key };
                    store.Settings.Add(setting);
                }
                setting.Value = request.Value!;
                if (!string.IsNullOrWhiteSpace(request.Description)) setting.Description = request.Description;
                EndpointHelpers.Audit(store, context, "upsert", "setting", key);
                return Results.Ok(setting);
            }
        }).WithTags("Settings");

        // ---- Catalogs ----
        api.MapGet("/books", (HttpContext context) =>
        {
            var testament = context.Request.Query["testament"].ToString();
            var books = BibleBooks.All.AsEnumerable();
            if (!string.IsNullOrWhiteSpace(testament))
                books = books.Where(b => string.Equals(b.Testament, testament, StringComparison.OrdinalIgnoreCase));
            return Results.Ok(books.Select(b => new
            {
                b.Name, b.Testament, b.Chapters, b.Order,
            }).ToList());
        }).WithTags("Catalog");

        api.MapGet("/books/{book}", (string book, IBibliochampStore store) =>
        {
            var found = BibleBooks.Find(book);
            if (found is null) return Problems.NotFound("Book", book);
            return Results.Ok(new
            {
                found.Name, found.Testament, found.Chapters, found.Order,
                QuestionCount = store.Questions.Count(q => q.Book == found.Name),
            });
        }).WithTags("Catalog");

        api.MapGet("/books/{book}/questions", (string book, IBibliochampStore store, HttpContext context) =>
        {
            var found = BibleBooks.Find(book);
            if (found is null) return Problems.NotFound("Book", book);
            var questions = store.Questions.Where(q => q.Book == found.Name)
                .Select(QuestionPublicDto.From);
            return Results.Ok(EndpointHelpers.Page(questions, context));
        }).WithTags("Catalog");

        api.MapGet("/categories", (IBibliochampStore store) => Results.Ok(
            DomainValues.Categories.Select(category => new
            {
                Category = category,
                QuestionCount = store.Questions.Count(q => q.Category == category),
            }).ToList())).WithTags("Catalog");

        api.MapGet("/difficulties", (IBibliochampStore store) => Results.Ok(
            DomainValues.Difficulties.Select(difficulty => new
            {
                Difficulty = difficulty,
                Multiplier = ScoringService.DifficultyMultiplier(difficulty),
                QuestionCount = store.Questions.Count(q => q.Difficulty == difficulty),
            }).ToList())).WithTags("Catalog");

        // ---- Global search (answers never leak through search) ----
        api.MapGet("/search", (HttpContext context, IBibliochampStore store) =>
        {
            var query = context.Request.Query["q"].ToString().Trim();
            if (query.Length < 2) return Problems.BadRequest("Query parameter 'q' needs at least 2 characters.");
            bool Matches(string? value) =>
                value is not null && value.Contains(query, StringComparison.OrdinalIgnoreCase);
            return Results.Ok(new
            {
                Query = query,
                Questions = store.Questions
                    .Where(q => Matches(q.Prompt) || Matches(q.Reference) || Matches(q.Book) || Matches(q.Category))
                    .Take(25).Select(QuestionPublicDto.From).ToList(),
                Players = store.Players
                    .Where(p => Matches(p.DisplayName) || Matches(p.Title))
                    .Take(25).Select(PlayerDto.From).ToList(),
                Books = BibleBooks.All.Where(b => Matches(b.Name))
                    .Select(b => new { b.Name, b.Testament, b.Chapters, b.Order }).ToList(),
                Championships = store.Championships
                    .Where(c => Matches(c.Name)).Take(25).ToList(),
                Leagues = store.Leagues.Where(l => Matches(l.Name)).Take(25).ToList(),
            });
        }).WithTags("Search");

        // ---- Audit log ----
        api.MapGet("/audit-log", (IBibliochampStore store, HttpContext context) =>
        {
            var entity = context.Request.Query["entity"].ToString();
            var entries = store.AuditLog.AsEnumerable().Reverse();
            if (!string.IsNullOrWhiteSpace(entity))
                entries = entries.Where(e => string.Equals(e.Entity, entity, StringComparison.OrdinalIgnoreCase));
            return Results.Ok(EndpointHelpers.Page(entries, context));
        }).WithTags("Audit");

        api.MapGet("/audit-log/export.csv", (IBibliochampStore store) =>
            EndpointHelpers.Csv("audit-log.csv",
                new[] { "id", "atUtc", "actor", "action", "entity", "entityId", "details" },
                store.AuditLog.Select(e => new object?[]
                    { e.Id, e.AtUtc.ToString("o"), e.Actor, e.Action, e.Entity, e.EntityId, e.Details })))
            .WithTags("Audit");

        api.MapGet("/audit-log/{id}", (string id, IBibliochampStore store) =>
        {
            var entry = store.AuditLog.FirstOrDefault(e => e.Id == id);
            return entry is null ? Problems.NotFound("AuditEntry", id) : Results.Ok(entry);
        }).WithTags("Audit");

        // ---- Overview stats ----
        api.MapGet("/stats/overview", (IBibliochampStore store) => Results.Ok(new
        {
            Demo = true,
            Players = store.Players.Count,
            Questions = store.Questions.Count,
            DemoQuestions = store.Questions.Count(q => q.IsDemo),
            BooksCovered = store.Questions.Select(q => q.Book).Distinct().Count(),
            TotalBooks = BibleBooks.All.Count,
            Matches = store.Matches.Count,
            ActiveMatches = store.Matches.Count(m =>
                m.Phase is MatchPhases.AwaitingAnswer or MatchPhases.StealAvailable or MatchPhases.Resolved),
            Championships = store.Championships.Count,
            Leagues = store.Leagues.Count,
            Bookmarks = store.Bookmarks.Count,
            Notes = store.Notes.Count,
        })).WithTags("Stats");

        return api;
    }
}
