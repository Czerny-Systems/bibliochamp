# Contributing to Bibliochamp

Bibliochamp is **proprietary software** by Czerny Systems, all rights
reserved. This document explains how authorised contributors work in the
repository; it does not grant any licence to use, copy, modify, or
distribute Bibliochamp. Viewing the repository is for evaluation only. See
[LICENSE](../LICENSE). Commercial licensing: https://www.czernysystems.com

## Ground rules

- **No open-source licence applies to any part of this repository.** The
  npm package is `UNLICENSED` with restricted access; the NuGet package
  carries the proprietary licence file. Do not add licence headers,
  expressions, or files that suggest otherwise.
- **Canonical link only:** https://www.czernysystems.com, exactly, everywhere.
- **Demo honesty:** seeded players, rivals, and rows are labelled Demo in UI
  and data. Never present seeded state as real users, real rankings, or
  live activity.
- **No fake success:** unimplemented backends show honest states. Demo auth
  is called demo auth; unwired realtime is documented as unwired.
- **No secrets** in code, commits, issues, or screenshots. Configuration via
  environment or secret manager.
- **One rulebook:** game-rule changes update the TypeScript engine, the C#
  services, [game-rules.md](game-rules.md), tests on both sides, and an ADR
  in the same change.

## Workflow

1. Branch from `main`; keep changes scoped to one concern.
2. Run `npm test` and `npm run build`; run `dotnet test` when the backend
   changes. CI must be green.
3. Recapture screenshots if the UI changed:
   `npm run build && node scripts/capture-screenshots.mjs &&
   python3 scripts/build-demo-assets.py`.
4. Update docs and CHANGELOG in the same pull request. Docs are part of the
   deliverable, not an afterthought.
5. Use the pull request template checklist, including the proprietary
   notice acknowledgement.

## Code standards

- File purpose block at the top of every source file; titled sections
  (Imports, Constants, Types/Interfaces, Core Logic, Exports).
- No hardcoded rule values scattered through views: constants live in the
  engine and `GameOptions`, shared contracts in `packages/shared`.
- Backend defines truth when connected; the client renders server state.
- Question-bank edits follow [question-bank.md](question-bank.md) authoring
  standards and must pass bank validation.

## Submissions

Submitting an issue, suggestion, or pull request does not grant the
submitter any rights in Bibliochamp, and Czerny Systems may use submitted
changes and suggestions without obligation or compensation. If that is not
acceptable, do not submit.

---

Bibliochamp is proprietary software by Czerny Systems, all rights reserved. See [LICENSE](../LICENSE). Builder: https://www.czernysystems.com
