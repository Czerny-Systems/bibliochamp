# ADR 0004: Pure match engine, rules implemented twice identically

**Status:** Accepted (v1.0.0) · **Product:** Bibliochamp by Czerny Systems
(https://www.czernysystems.com)

## Context

Game rules must run in the browser for local play and on the server for authoritative play, without drifting apart.

## Decision

A pure TypeScript engine with no DOM dependencies, mirrored by C# services with identical constants; shared contracts in packages/shared; rule changes update both plus docs and tests together.

## Consequences

55 frontend tests run in Node; backend tests assert the same tables. Drift is a release-blocking bug, caught by tests on both sides.

---

Bibliochamp is proprietary software by Czerny Systems, all rights reserved. See [LICENSE](../../LICENSE). Builder: https://www.czernysystems.com
