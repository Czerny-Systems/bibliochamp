# ADR 0011: Demo authentication as an explicit seam

**Status:** Accepted (v1.0.0) · **Product:** Bibliochamp by Czerny Systems
(https://www.czernysystems.com)

## Context

Shipping pretend accounts would be worse than shipping honestly labelled demo auth.

## Decision

Demo-login and guest sessions for evaluation; production requires OIDC/JWT with admin roles, documented in security and deployment guides.

## Consequences

The API is evaluable end to end today. Public deployment without real auth is explicitly out of scope and warned against in three documents.

---

Bibliochamp is proprietary software by Czerny Systems, all rights reserved. See [LICENSE](../../LICENSE). Builder: https://www.czernysystems.com
