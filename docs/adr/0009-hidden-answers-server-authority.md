# ADR 0009: Hidden answers and server-authoritative scoring

**Status:** Accepted (v1.0.0) · **Product:** Bibliochamp by Czerny Systems
(https://www.czernysystems.com)

## Context

If the client holds the correct answer, connected play is trivially cheatable and scores mean nothing.

## Decision

API question payloads omit correct index and explanation until resolution or explicit reveal; the server validates turns and scores; idempotency keys guard retries.

## Consequences

Connected matches are trustworthy. Local play necessarily holds the bank in the bundle and is positioned as practice, not ranked competition.

---

Bibliochamp is proprietary software by Czerny Systems, all rights reserved. See [LICENSE](../../LICENSE). Builder: https://www.czernysystems.com
