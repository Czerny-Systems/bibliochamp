# Bibliochamp Data Model

The domain model is shared in spirit across the TypeScript contracts
(`packages/shared/src/domain.ts`, `apps/web/src/domain/types.ts`) and the C#
entities (`apps/api/Bibliochamp.Api/Domain/Entities.cs`). PostgreSQL is the
canonical production database; the shipped API store is a seeded in-memory
implementation behind `IBibliochampStore`, and the web arena persists
player data in browser local storage.

## Entity map

```mermaid
erDiagram
  PLAYER ||--o{ MATCH : "plays (as starter or stealer)"
  MATCH ||--|{ TURN_RECORD : "records attempts"
  QUESTION ||--o{ TURN_RECORD : "is answered in"
  QUESTION ||--|| EXPLANATION : "teaches through"
  PLAYER ||--o{ BOOKMARK : "saves"
  QUESTION ||--o{ BOOKMARK : "is saved as"
  PLAYER ||--o{ NOTE : "writes"
  PLAYER ||--o{ STUDY_PROGRESS : "tracks per book"
  PLAYER ||--o{ STUDY_SESSION : "studies in"
  PLAYER ||--o{ PLAYER_ACHIEVEMENT : "earns"
  ACHIEVEMENT_DEF ||--o{ PLAYER_ACHIEVEMENT : "defines"
  CHAMPIONSHIP ||--|{ BRACKET_MATCH : "contains"
  PLAYER ||--o{ BRACKET_MATCH : "enters"
  LEAGUE ||--|{ DIVISION : "contains"
  DIVISION ||--o{ PLAYER : "members"
  DAILY_CONTENT ||--o{ MATCH : "seeds daily challenge"
  SETTING }o--|| PLAYER : "configures"
  AUDIT_ENTRY }o--|| PLAYER : "records admin action by"
```

## Core entities

| Entity | Key fields | Notes |
| --- | --- | --- |
| Question | id, book, testament, reference, category, difficulty, prompt, choices[4], correctIndex, verse | Answer hidden until resolved/revealed |
| Explanation | who, what, when, where, why, how, spiritualTruth, pointsToJesus, cultureToday | All nine required, validated |
| Player | id, displayName, title, avatarColor, isDemo, totals, streaks, steals, championships | Demo players labelled |
| Match | id, players, phase, question queue, attempts used, eliminated choices, scores, timer, tiebreak flag | Phases: answering, steal, revealed, finished |
| TurnRecord | match, question, player, attempt number, choice, correct, points, wasSteal | Scoring audit trail |
| DailyContent | dateKey, verse, topic, reflection, prayer, reading | 31-day deterministic cycle |
| Championship / BracketMatch | entrants, round, slots, scores, winner, champion | 8 entrants, single elimination |
| League / Division | name, divisions, members, standings | League points 3/4/1/0 |
| AchievementDef / PlayerAchievement | catalog entry, progress, target, unlocked | 12 honours |
| Bookmark / Note | player, question, text | Study library |
| StudyProgress / StudySession | player, book, seen, correct, percent | Powers the 66-book map |
| Setting | key, value | Product and player settings |
| AuditEntry | actor, action, target, timestamp | Admin accountability |

## Invariants

- A question's book must agree with its testament against the canonical
  66-book list (`BibleBooks.cs`, engine `BOOKS`).
- Eliminated choices are per player per question; the steal board is fresh.
- A match records history exactly once, however it finishes.
- Seeded demo records carry `IsDemo` and are never merged into a real
  player's stats.
- Idempotency keys on answer/pass actions make retries safe.

## Local storage keys (web)

Profile, history, bookmarks, notes, progress, bracket, daily completions,
championships won, and sound settings persist under namespaced keys via
`features/storage.ts` and the sound engine. Clearing history keeps
bookmarks and study progress. No player data leaves the device in local
play.

---

Bibliochamp is proprietary software by Czerny Systems, all rights reserved. See [LICENSE](../LICENSE). Builder: https://www.czernysystems.com
