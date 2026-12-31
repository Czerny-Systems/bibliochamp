# Changelog

All notable changes to Bibliochamp are recorded here. Bibliochamp is
proprietary software by Czerny Systems, all rights reserved; see
[LICENSE](LICENSE). Builder: https://www.czernysystems.com

The format follows Keep a Changelog conventions; versions follow semantic
versioning for the product as a whole.

## [1.0.0] - 2026-12-31

### Added
- Web arena with 15 hash-routed views: home, match setup, match arena,
  championship bracket, leaderboard, daily, study library, 66-book map,
  profile, achievements, history, settings and sound, rules, admin question
  browser, and about. Sapphire and gold liquid-glass theme, mobile first.
- Question bank: 330 authored questions covering all 66 books (195 Old
  Testament, 135 New Testament), four difficulties, four choices each, verse
  and reference, and a nine-part explanation on every question.
- Match engine: three attempts per player per question, steal on a fresh
  board after three failures or a pass, attempt and difficulty scoring,
  streak bonuses, optional turn timer, sudden-death tiebreak, CPU rivals at
  four strengths, pass-and-play, league points.
- Championship: eight-entrant single-elimination bracket with demo rivals
  labelled Demo and rising CPU strength by round.
- Daily Bread: 31-day deterministic cycle of verse, topic, reflection,
  prayer, and reading, plus a five-question daily challenge that is the same
  on every device for a given date.
- Study library with search, filters, bookmarks, and on-device notes;
  66-book progress map; profile, career stats, charts, 12 achievements,
  match history, all persisted locally in the browser.
- Synthesized sound design with WebAudio: ambient pad soundtrack and arena
  effects, no audio files, mute and volume persisted.
- ASP.NET Core (.NET 8) API with 157 routes under `/api/v1` plus root and
  health: players, hidden-answer questions, server-authoritative matches,
  daily content, championships, leagues, leaderboards, achievements,
  bookmarks, notes, study progress, admin import and audit log.
- Shared TypeScript contracts package `@czerny-systems/bibliochamp-shared`
  and NuGet package `CzernySystems.Bibliochamp.Api`, both proprietary.
- Real desktop and phone screenshots, hero composite, animated demo SVG,
  and demo MP4, all captured from the running app.
- Documentation set under `docs/`, architecture decision records, CI,
  package publishing, and release workflows, Dockerfiles, and compose stack.

### Known limits (honest scope)
- Demo authentication only; production needs real OIDC/JWT auth.
- Realtime SignalR play is not wired; matches are local or request/response.
- Backend seeds a labelled demo sample of 40 questions; the full 330 bank
  loads through the admin import endpoint.
- Backend test cases (82) compile and pack; rerun `dotnet test` on a
  machine with the .NET SDK before relying on them in production.

## [Unreleased]
- Nothing yet. Planned work lives in [docs/roadmap.md](docs/roadmap.md).
