// ============================================================================
// Purpose: Seeded in-memory demo implementation of IBibliochampStore.
//          PostgreSQL-ready: swap this class for a database-backed store
//          (connection string via environment / secret manager only) and
//          endpoints/services are unchanged. Demo data is labelled demo.
// Product: Bibliochamp by Czerny Systems (https://www.czernysystems.com)
// Copyright (c) 2026 Czerny Systems. All rights reserved. Proprietary.
// ============================================================================

// ===== Imports =====
using System;
using System.Collections.Generic;
using Bibliochamp.Api.Domain;

// ===== Core Logic =====
namespace Bibliochamp.Api.Data;

/// <summary>Thread-safe (single lock) in-memory demo store.</summary>
public sealed class InMemoryBibliochampStore : IBibliochampStore
{
    private readonly Dictionary<string, int> _counters = new();

    public object Sync { get; } = new();
    public List<Player> Players { get; private set; } = new();
    public List<Question> Questions { get; private set; } = new();
    public List<Match> Matches { get; private set; } = new();
    public List<Championship> Championships { get; private set; } = new();
    public List<League> Leagues { get; private set; } = new();
    public List<Division> Divisions { get; private set; } = new();
    public List<PlayerAchievement> PlayerAchievements { get; private set; } = new();
    public List<Bookmark> Bookmarks { get; private set; } = new();
    public List<Note> Notes { get; private set; } = new();
    public List<StudyProgress> StudyProgress { get; private set; } = new();
    public List<StudySession> StudySessions { get; private set; } = new();
    public List<Setting> Settings { get; private set; } = new();
    public List<AuditEntry> AuditLog { get; private set; } = new();
    public Dictionary<string, string> IdempotencyKeys { get; private set; } = new();
    public Dictionary<string, string> DailyAttempts { get; private set; } = new();

    public InMemoryBibliochampStore() => ResetToSeed();

    public void ResetToSeed()
    {
        lock (Sync)
        {
            Players = SeedData.Players();
            Questions = SeedData.Questions();
            Matches = new List<Match>();
            Championships = SeedData.Championships();
            Leagues = SeedData.Leagues();
            Divisions = SeedData.Divisions();
            PlayerAchievements = new List<PlayerAchievement>();
            Bookmarks = new List<Bookmark>();
            Notes = new List<Note>();
            StudyProgress = SeedData.StudyProgress();
            StudySessions = new List<StudySession>();
            Settings = SeedData.Settings();
            AuditLog = new List<AuditEntry>();
            IdempotencyKeys = new Dictionary<string, string>();
            DailyAttempts = new Dictionary<string, string>();
            _counters.Clear();
            AddAudit("system", "seed", "store", "demo", "Demo seed loaded (labelled demo data).");
        }
    }

    public void AddAudit(string actor, string action, string entityName, string entityId, string details = "")
    {
        // Callers generally hold Sync; Monitor is re-entrant on the same thread.
        lock (Sync)
        {
            AuditLog.Add(new AuditEntry
            {
                Id = NextIdLocked("audit"),
                AtUtc = DateTime.UtcNow,
                Actor = string.IsNullOrWhiteSpace(actor) ? "demo-player" : actor,
                Action = action,
                Entity = entityName,
                EntityId = entityId,
                Details = details,
            });
        }
    }

    public string NextId(string prefix)
    {
        lock (Sync) return NextIdLocked(prefix);
    }

    private string NextIdLocked(string prefix)
    {
        var next = _counters.GetValueOrDefault(prefix, 1000) + 1;
        _counters[prefix] = next;
        return $"{prefix}-{next}";
    }
}
