// ============================================================================
// Purpose: Repository-style store contract. Endpoints/services depend only on
//          this interface, so the seeded in-memory demo store can be swapped
//          for a PostgreSQL implementation (canonical DB, UUID PKs, FKs,
//          indexes, versioned migrations) without changing callers.
// Product: Bibliochamp by Czerny Systems (https://www.czernysystems.com)
// Copyright (c) 2026 Czerny Systems. All rights reserved. Proprietary.
// ============================================================================

// ===== Imports =====
using System.Collections.Generic;
using Bibliochamp.Api.Domain;

// ===== Types / Interfaces =====
namespace Bibliochamp.Api.Data;

/// <summary>
/// Unit-of-work style access to every aggregate. A PostgreSQL implementation
/// would map each list to a table (players, questions, matches, match_turns,
/// championships, bracket_matches, leagues, divisions, achievements,
/// bookmarks, notes, study_progress, audit_log, ...) with foreign keys
/// between them and row-version optimistic concurrency. Match mutations must
/// be transactional so attempts/steal/scoring stay server-authoritative.
/// </summary>
public interface IBibliochampStore
{
    object Sync { get; }
    List<Player> Players { get; }
    List<Question> Questions { get; }
    List<Match> Matches { get; }
    List<Championship> Championships { get; }
    List<League> Leagues { get; }
    List<Division> Divisions { get; }
    List<PlayerAchievement> PlayerAchievements { get; }
    List<Bookmark> Bookmarks { get; }
    List<Note> Notes { get; }
    List<StudyProgress> StudyProgress { get; }
    List<StudySession> StudySessions { get; }
    List<Setting> Settings { get; }
    List<AuditEntry> AuditLog { get; }

    /// <summary>Idempotency-Key -> created entity id, scoped per endpoint.</summary>
    Dictionary<string, string> IdempotencyKeys { get; }

    /// <summary>Daily-challenge attempt idempotency: scoped key -> result JSON.</summary>
    Dictionary<string, string> DailyAttempts { get; }

    /// <summary>Append an audit record. Called on every mutation.</summary>
    void AddAudit(string actor, string action, string entityName, string entityId, string details = "");

    /// <summary>Next human-readable id, e.g. match-1042.</summary>
    string NextId(string prefix);

    /// <summary>Restores the labelled demo seed (admin demo reset).</summary>
    void ResetToSeed();
}
