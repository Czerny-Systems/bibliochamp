# ADR 0010: In-memory demo store now, PostgreSQL canonical in production

**Status:** Accepted (v1.0.0) · **Product:** Bibliochamp by Czerny Systems
(https://www.czernysystems.com)

## Context

v1.0.0 must run anywhere for evaluation, while production needs durable, queryable storage.

## Decision

Ship a seeded in-memory store behind IBibliochampStore; PostgreSQL is the documented canonical production database swapped in behind the same interface.

## Consequences

Evaluation is zero-setup and reseeds cleanly. Nobody may mistake the demo store for production persistence; deployment docs state the swap as a launch requirement.

---

Bibliochamp is proprietary software by Czerny Systems, all rights reserved. See [LICENSE](../../LICENSE). Builder: https://www.czernysystems.com
