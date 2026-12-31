# Daily Bread: Daily Content and Challenge

Daily Bread gives the arena a rhythm: come back tomorrow, there is a fresh
verse and a fresh five-question challenge, and everyone playing today faces
the same set.

## The 31-day cycle

`apps/web/src/data/daily.ts` holds 31 authored entries, one per day of a
repeating cycle selected deterministically by calendar date. Each entry
carries:

- **Verse of the day:** short public-domain (KJV) excerpt with reference.
- **Topic and summary:** the day's theme in one or two sentences.
- **Reflection question:** a personal prompt tied to the verse.
- **Prayer prompt:** a short written prayer the player can pray as-is.
- **Reading reference:** the fuller passage to read around the verse.

Deterministic selection means no server is needed for two devices to agree
on today's entry, and the date key (`YYYY-MM-DD`, local date) is the only
input. The API mirrors this with `/api/v1/daily`, `/daily/{date}`,
`/daily/verse`, `/daily/topic`, `/daily/reflection`, and `/daily/reading`.

## The daily challenge

Five questions chosen deterministically from the bank by hashing the date
key into a seeded shuffle (`dailyQuestions` in the engine). Same date, same
five questions, every device, no coordination. The player faces a Disciple
CPU under standard match rules (three attempts, steal, scoring). Completing
today's challenge marks the date done on-device, feeds the Daily Bread
achievement, and is recorded in match history like any other contest.
Replaying is allowed for practice; completion is recorded once per date.

## Design choices

- **Same for everyone** makes the daily challenge comparable and
  conversation-friendly ("did you get the Esther one?") without needing
  accounts or realtime infrastructure.
- **Five questions** is a coffee-length contest: long enough for a steal to
  matter, short enough to finish daily.
- **Devotion before competition:** the verse, reflection, and prayer render
  above the challenge card. The arena serves the reading, not the reverse.
- **31 entries, not 365:** a month of authored depth that repeats beats a
  year of thin filler. Expanding the cycle is roadmap work with the same
  authoring standard as the question bank.

## API surface

`GET /api/v1/daily/challenge` and `/daily/challenge/{date}` return the set
with answers hidden; `POST /api/v1/daily/challenge/{date}/attempt` records
an attempt; `GET /api/v1/daily/history` lists past days. See
[api-reference.md](api-reference.md).

---

Bibliochamp is proprietary software by Czerny Systems, all rights reserved. See [LICENSE](../LICENSE). Builder: https://www.czernysystems.com
