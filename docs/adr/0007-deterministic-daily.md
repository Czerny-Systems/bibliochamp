# ADR 0007: Deterministic daily content and challenge

**Status:** Accepted (v1.0.0) · **Product:** Bibliochamp by Czerny Systems
(https://www.czernysystems.com)

## Context

A daily challenge that differs per device cannot be compared or discussed; a server dependency breaks offline play.

## Decision

31-entry daily cycle and five-question challenge selected by hashing the local date key into a seeded shuffle.

## Consequences

Same set everywhere today with no coordination. The cycle repeats monthly; expansion is roadmap work. Date-boundary behaviour follows the player's local date.

---

Bibliochamp is proprietary software by Czerny Systems, all rights reserved. See [LICENSE](../../LICENSE). Builder: https://www.czernysystems.com
