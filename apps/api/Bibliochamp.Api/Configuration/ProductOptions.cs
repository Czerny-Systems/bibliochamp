// ============================================================================
// Purpose: Single source of truth for product identity and runtime options.
//          All values come from appsettings / environment; no secrets here.
// Product: Bibliochamp by Czerny Systems (https://www.czernysystems.com)
// Copyright (c) 2026 Czerny Systems. All rights reserved. Proprietary.
// ============================================================================

// ===== Imports =====
using System.Collections.Generic;

// ===== Core Logic =====
namespace Bibliochamp.Api.Configuration;

/// <summary>Product identity, bound from the "Product" config section.</summary>
public sealed class ProductOptions
{
    public string Name { get; set; } = "Bibliochamp";
    public string Company { get; set; } = "Czerny Systems";
    public string Website { get; set; } = "https://www.czernysystems.com";
    public string Version { get; set; } = "1.0.0";
    public bool DemoMode { get; set; } = true;
}

/// <summary>CORS origins, bound from "Cors:AllowedOrigins".</summary>
public sealed class CorsOptions
{
    public List<string> AllowedOrigins { get; set; } = new() { "http://localhost:5173", "http://localhost:8083" };
}

/// <summary>Rate-limit knobs, bound from "RateLimiting".</summary>
public sealed class RateLimitOptions
{
    public int PermitLimit { get; set; } = 600;
    public int WindowSeconds { get; set; } = 60;
}

/// <summary>
/// Persistence knobs. PostgreSQL is the canonical production database.
/// This build ships a seeded in-memory demo store behind repository-style
/// interfaces (Data/IBibliochampStore.cs). In production, supply
/// ConnectionStrings:Postgres via environment / secret manager and swap the
/// store implementation; endpoints and services do not change.
/// </summary>
public sealed class PersistenceOptions
{
    public string Provider { get; set; } = "InMemoryDemo";
    public string PostgresConnectionStringName { get; set; } = "Postgres";
}

/// <summary>Game-rule knobs. Defaults encode the published Bibliochamp rules.</summary>
public sealed class GameOptions
{
    /// <summary>Answer attempts the question owner gets before a steal opens.</summary>
    public int MaxAttempts { get; set; } = 3;
    /// <summary>Base points by attempt number (1st, 2nd, 3rd), before difficulty.</summary>
    public List<int> AttemptBasePoints { get; set; } = new() { 100, 60, 30 };
    /// <summary>Points base for a successful steal, before difficulty.</summary>
    public int StealBasePoints { get; set; } = 30;
    public int DefaultMatchQuestions { get; set; } = 10;
}
