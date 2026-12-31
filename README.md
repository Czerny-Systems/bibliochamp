<a id="top"></a>

<div align="center">

![Bibliochamp animated hero](docs/screenshots/hero-animated.svg)

# Bibliochamp

**Sixty-six books. Three attempts. One steal.**

The Bible Championship Arena by [Czerny Systems](https://www.czernysystems.com)

![Bibliochamp hero composite](docs/screenshots/hero.svg)

![Bibliochamp animated demo](docs/demo/demo.svg)

</div>

> **Proprietary software, all rights reserved.** Bibliochamp, including its
> source code, question bank, explanations, daily content, sound design,
> artwork, branding, and documentation, is the exclusive property of Czerny
> Systems. No permission is granted to use, copy, modify, distribute, or
> create derivative works without prior express written permission. Viewing
> this repository is for evaluation only. See [LICENSE](#123-licence-proprietary-all-rights-reserved)
> and the [LICENSE](LICENSE) file. Commercial licensing:
> https://www.czernysystems.com

**Measured scale (2026-12-31, `scripts/measure.py`):** 147 text files ·
23,792 lines (TypeScript 11,855 · C# 6,176 · Markdown 2,925 · TSX 1,147) ·
330 questions across all 66 books · 15 web views · 157 API routes under
`/api/v1` · 55 frontend tests passing · 82 backend test cases · 21 real
desktop and phone screenshots · 125-item table of contents below.

**Name note:** Bibliochamp was checked clear in web search at naming time.
That is a search check, not trademark clearance.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## Table of contents

### Overview

1. [What Bibliochamp is](#1-what-bibliochamp-is)
2. [Who it is for](#2-who-it-is-for)
3. [What it is not](#3-what-it-is-not)
4. [The slogan and the crown](#4-the-slogan-and-the-crown)
5. [Product name status](#5-product-name-status)
6. [Measured scale](#6-measured-scale)
7. [Repository map](#7-repository-map)

### Demo and screenshots

8. [Animated hero](#8-animated-hero)
9. [Hero composite: desktop and phone](#9-hero-composite-desktop-and-phone)
10. [Animated demo tour](#10-animated-demo-tour)
11. [How screenshots are made](#11-how-screenshots-are-made)
12. [Desktop screenshot index](#12-desktop-screenshot-index)
13. [Phone screenshot index](#13-phone-screenshot-index)
14. [Demo labelling in every image](#14-demo-labelling-in-every-image)

### Features

15. [Feature matrix](#15-feature-matrix)
16. [Arena home](#16-arena-home)
17. [Match setup](#17-match-setup)
18. [Match arena](#18-match-arena)
19. [Championship bracket](#19-championship-bracket)
20. [Leaderboard](#20-leaderboard)
21. [Daily Bread view](#21-daily-bread-view)
22. [Study library](#22-study-library)
23. [66-book map](#23-66-book-map)
24. [Profile and stats](#24-profile-and-stats)
25. [Achievements](#25-achievements)
26. [Match history](#26-match-history)
27. [Settings and sound](#27-settings-and-sound)
28. [Rules view](#28-rules-view)
29. [Admin question browser](#29-admin-question-browser)
30. [About view](#30-about-view)

### Game rules

31. [Alternating starts](#31-alternating-starts)
32. [Three attempts](#32-three-attempts)
33. [The steal](#33-the-steal)
34. [Why the steal board is fresh](#34-why-the-steal-board-is-fresh)
35. [Passing](#35-passing)
36. [Turn timer](#36-turn-timer)
37. [Scoring table](#37-scoring-table)
38. [Streak bonus](#38-streak-bonus)
39. [Tiebreak](#39-tiebreak)
40. [League points](#40-league-points)
41. [CPU strengths](#41-cpu-strengths)
42. [Pass and play fairness](#42-pass-and-play-fairness)

### Question bank and explanations

43. [330 questions, 66 books](#43-330-questions-66-books)
44. [Bank sections](#44-bank-sections)
45. [Difficulty mix](#45-difficulty-mix)
46. [Categories](#46-categories)
47. [Distractor standard](#47-distractor-standard)
48. [Verse excerpts](#48-verse-excerpts)
49. [Bank validation](#49-bank-validation)
50. [Explanation model overview](#50-explanation-model-overview)
51. [Who, What, When, Where](#51-who-what-when-where)
52. [Why and How](#52-why-and-how)
53. [Spiritual Truth](#53-spiritual-truth)
54. [Points to Jesus](#54-points-to-jesus)
55. [Culture Today](#55-culture-today)
56. [Reveal as teaching moment](#56-reveal-as-teaching-moment)

### Daily, sound, and championship

57. [Daily Bread cycle](#57-daily-bread-cycle)
58. [Daily challenge determinism](#58-daily-challenge-determinism)
59. [Daily design choices](#59-daily-design-choices)
60. [Sound palette](#60-sound-palette)
61. [Synthesized, no audio files](#61-synthesized-no-audio-files)
62. [Sound controls and safety](#62-sound-controls-and-safety)
63. [Championship format](#63-championship-format)
64. [Rising bracket difficulty](#64-rising-bracket-difficulty)
65. [Achievements catalogue](#65-achievements-catalogue)
66. [Honest championship scope](#66-honest-championship-scope)

### Architecture

67. [System context](#67-system-context)
68. [Container architecture](#68-container-architecture)
69. [Frontend structure](#69-frontend-structure)
70. [Pure engine design](#70-pure-engine-design)
71. [State and persistence](#71-state-and-persistence)
72. [Backend structure](#72-backend-structure)
73. [Shared contracts package](#73-shared-contracts-package)
74. [ERD and data model](#74-erd-and-data-model)
75. [Hidden answers invariant](#75-hidden-answers-invariant)
76. [Idempotency](#76-idempotency)
77. [Configuration and options](#77-configuration-and-options)
78. [Design system](#78-design-system)
79. [Accessibility posture](#79-accessibility-posture)
80. [Security posture](#80-security-posture)

### API reference

81. [API summary](#81-api-summary)
82. [Platform routes (25)](#82-platform-routes-25)
83. [Player routes (14)](#83-player-routes-14)
84. [Question and daily routes (21)](#84-question-and-daily-routes-21)
85. [Match routes (21)](#85-match-routes-21)
86. [Competition routes (44)](#86-competition-routes-44)
87. [Study routes (17)](#87-study-routes-17)
88. [Admin routes (15)](#88-admin-routes-15)
89. [API conventions](#89-api-conventions)

### Run, test, and deploy

90. [Prerequisites](#90-prerequisites)
91. [Install](#91-install)
92. [Run the web arena](#92-run-the-web-arena)
93. [Run the API](#93-run-the-api)
94. [Build everything](#94-build-everything)
95. [Test commands](#95-test-commands)
96. [Docker compose stack](#96-docker-compose-stack)
97. [Recapture screenshots and demo](#97-recapture-screenshots-and-demo)
98. [Deployment shapes](#98-deployment-shapes)
99. [Environment and secrets](#99-environment-and-secrets)

### Packages and releases

100. [npm package](#100-npm-package)
101. [NuGet package](#101-nuget-package)
102. [CI workflow](#102-ci-workflow)
103. [Publish workflow](#103-publish-workflow)
104. [Release workflow](#104-release-workflow)
105. [Changelog and release notes](#105-changelog-and-release-notes)
106. [Issue and PR templates](#106-issue-and-pr-templates)

### Documentation

107. [Documentation index](#107-documentation-index)
108. [Architecture decision records](#108-architecture-decision-records)
109. [Player guide](#109-player-guide)
110. [Admin guide](#110-admin-guide)
111. [Roadmap](#111-roadmap)

### Product operations

112. [Offline and local-first play](#112-offline-and-local-first-play)
113. [Data ownership on device](#113-data-ownership-on-device)
114. [Keyboard play](#114-keyboard-play)
115. [Performance notes](#115-performance-notes)
116. [Versioning policy](#116-versioning-policy)
117. [Content correction process](#117-content-correction-process)
118. [Evaluation use](#118-evaluation-use)
119. [Support and licensing enquiries](#119-support-and-licensing-enquiries)
120. [Quality gates](#120-quality-gates)
121. [Future direction summary](#121-future-direction-summary)

### Honest limits

122. [Honest limits and scope](#122-honest-limits-and-scope)

### Licence

123. [Licence: proprietary, all rights reserved](#123-licence-proprietary-all-rights-reserved)
124. [Folder tree (generated)](#124-folder-tree-generated)
125. [Built by Czerny Systems](#125-built-by-czerny-systems)

---


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 1. What Bibliochamp is

Bibliochamp is the Bible Championship Arena by [Czerny Systems](https://www.czernysystems.com): a majestic sapphire-and-gold contest over **330 authored questions covering all 66 books**, where two players alternate starting each question, get **three attempts** each, and a failed question passes to the opponent as a **steal**. Every reveal teaches through a verse and a **nine-part explanation**. It ships as a playable web arena, an ASP.NET Core API with 157 routes, and shared TypeScript contracts.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 2. Who it is for

Churches, families, Bible study groups, youth groups, and individual readers who want Scripture knowledge tested like a championship and taught like a study. Foundation questions welcome new believers; Champion questions separate finalists.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 3. What it is not

Not a live global ranking, not realtime online multiplayer, and not an open-source project. Demo rivals are labelled Demo, authentication is demo mode, and the software and content are proprietary, all rights reserved. Honest limits are listed near the end of this README.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 4. The slogan and the crown

**Sixty-six books. Three attempts. One steal.** The crown mark, midnight sapphire (`#060b26`), and gold (`#eec25e`) neumorphism give the arena a championship feel: buttons and cards pressed out with dual sapphire shadows, input fields pressed in with inset shadows, sapphire and gold all throughout with no isolated colors, Cinzel display type, and serif verses over a starfield-deep backdrop. Full system in [docs/design-system.md](docs/design-system.md); launch distance in [docs/publishing-checklist.md](docs/publishing-checklist.md).


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 5. Product name status

The name **Bibliochamp** was checked clear in web search at naming time: no competing product of that name surfaced. That is a search check, **not trademark clearance**. Proper trademark clearance is required before commercial launch under the name, and nothing in this repository should be read as a legal opinion.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 6. Measured scale

Counted by `scripts/measure.py` on 2026-12-31, excluding dependencies, build output, lockfiles, and binary media: **147 text files, 23,792 lines** (TypeScript 11,855 in 24 files, C# 6,176 in 27 files, Markdown 2,925 in 42 files, TSX 1,147, Python 309, capture script 282, CSS 222). Plus 330 questions, 66 books, 15 web views, 157 API routes, 55 frontend tests passing, 82 backend test cases, and 21 real screenshots.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 7. Repository map

`apps/web` is the React arena, `apps/api` is the ASP.NET Core API and its tests, `packages/shared` is the `@czerny-systems/bibliochamp-shared` contracts package, `docs/` holds guides, ADRs, screenshots, and demo assets, `scripts/` holds capture, demo-asset, and measurement tooling, and `.github/` holds CI, publishing, release workflows, and templates.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 8. Animated hero

![Bibliochamp animated hero](docs/screenshots/hero-animated.svg)

A pure-vector animated hero in sapphire and gold: crown, shimmering wordmark, slogan, and the three headline numbers. It is text, so it survives text-only pushes.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 9. Hero composite: desktop and phone

![Bibliochamp hero composite](docs/screenshots/hero.svg)

Real captures composited on the sapphire backdrop: desktop arena home beside a phone match in progress. The PNG twin (`docs/screenshots/hero.png`, 1920x1200) is a local binary asset; the SVG wrapper above embeds the same frame as text.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 10. Animated demo tour

![Bibliochamp animated demo](docs/demo/demo.svg)

An animated SVG cycling eight real captures (home, setup, match, bracket, daily, study, book map, leaderboard) with captions, 22.4 seconds per loop. A 1920x1080 MP4 of the same tour lives at `docs/demo/demo.mp4` as a local binary asset.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 11. How screenshots are made

`node scripts/capture-screenshots.mjs` serves the built frontend and drives headless Chromium over the DevTools protocol, with zero npm dependencies. The match arena shot really clicks **Start Match**; the bracket shot really clicks **Enter the Championship**. Each view must render its expected keywords or capture fails, and `docs/screenshots/manifest.json` records route, viewport, title, and checksums. No generated imagery is used anywhere.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 12. Desktop screenshot index

Desktop captures at 1440x900, each as `.png` (local) plus `.svg` text wrapper in `docs/screenshots/`: [home](docs/screenshots/home.svg), [play setup](docs/screenshots/play.svg), [match arena](docs/screenshots/match.svg), [championship bracket](docs/screenshots/championship.svg), [leaderboard](docs/screenshots/leaderboard.svg), [daily](docs/screenshots/daily.svg), [study](docs/screenshots/study.svg), [66-book map](docs/screenshots/books.svg), [profile](docs/screenshots/profile.svg), [achievements](docs/screenshots/achievements.svg), [settings](docs/screenshots/settings.svg), [rules](docs/screenshots/help.svg), [admin](docs/screenshots/admin.svg), [about](docs/screenshots/about.svg).


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 13. Phone screenshot index

Phone captures at 390x844 (2x) for the core flows: [home](docs/screenshots/home-phone.svg), [play setup](docs/screenshots/play-phone.svg), [match arena](docs/screenshots/match-phone.svg), [championship](docs/screenshots/championship-phone.svg), [daily](docs/screenshots/daily-phone.svg), [study](docs/screenshots/study-phone.svg), [66-book map](docs/screenshots/books-phone.svg). The arena is mobile first; desktop is the enhancement.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 14. Demo labelling in every image

Seeded rivals and leaderboard rows visible in captures carry a **Demo** badge in the app itself. Screenshots are never retouched to hide that, and captions in the demo assets repeat it. What you see is the shipping UI with its honest labels.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 15. Feature matrix

| Capability | Web arena | API | Notes |
| --- | --- | --- | --- |
| 330 questions, 66 books | Full bank in bundle | 40 demo seed + admin import | Nine-part explanations |
| Match: 3 attempts, steal, pass | Yes | Server-authoritative | Identical scoring tables |
| CPU rivals, 4 strengths | Yes | Modelled in services | 45/60/75/90 percent |
| Pass and play | Yes | Via match actions | One device, two humans |
| Championship bracket | Local, demo rivals | Championships + standings | Rising CPU strength |
| Daily Bread + challenge | Deterministic, offline | Daily endpoints | Same set for everyone today |
| Study library, bookmarks, notes | On-device | Study endpoints | Search and filters |
| 66-book progress map | Yes | Study progress endpoints | Genesis to Revelation |
| Leaderboards, leagues | Local + labelled demo | 8 leaderboard kinds | League points 3/4/1 |
| Achievements (12) | Yes | Catalog + evaluate | Progress tracked |
| Synthesized sound | WebAudio, no files | n/a | Pad soundtrack + cues |
| Admin content import | Read-only browser | Import validate + import | Audited |
| Realtime multiplayer | Not wired | SignalR not wired | Roadmap, stated plainly |
| Accounts | Local profile | Demo auth only | OIDC required in production |


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 16. Arena home

Crown hero, slogan, live bank size (330 questions across 66 books), today's challenge state, career stat cards, six ways to compete, and latest achievements. The home view is a dashboard, not a landing page.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 17. Match setup

Mode (CPU or pass-and-play), player names, CPU difficulty, rounds (5/10/15/20), turn timer (off/20/30/60), and filters for testament, book, category, and difficulty, with a live count of matching questions and an honest fallback to the full bank when filters leave fewer than three.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 18. Match arena

Scoreboard plates with attempt pips, streaks, and correct counts; question badges for book, testament, category, and difficulty; four lettered choice plates; steal banner; timer ring; pass button; CPU thinking state; and the teaching reveal with bookmarking.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 19. Championship bracket

Quarterfinal, semifinal, and final columns with winner crowns, scores, playable player matches, demo-versus-demo simulation, restart, and a champion banner. See [docs/championship.md](docs/championship.md).


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 20. Leaderboard

League table sorted by points, wins, then total score. Your row derives only from your real local results and is badged You; seeded rivals are badged Demo.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 21. Daily Bread view

Verse, reading, reflection, and prayer above the five-question challenge card, with completion state and a lifetime completion count. Devotion renders before competition.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 22. Study library

Search across prompt, book, reference, and verse; filter by testament, book, category, difficulty, and bookmarked-only; open any question for choices, the nine-part explanation, bookmark toggle, and a private note saved on-device.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 23. 66-book map

Old Testament 39 and New Testament 27 grids, each book cell showing progress bar, correct/seen counts, and a complete state at 100 percent, under headline stats for books covered and bank mastery.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 24. Profile and stats

Champion name editing, eight career stats, answer-accuracy donut, recent-scores bar chart, and shortcuts to achievements, history, and settings.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 25. Achievements

Twelve honours with icons, descriptions, progress bars, and unlocked badges: Enter the Arena through Whole Counsel. Locked honours stay visible as goals.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 26. Match history

Every finished contest recorded exactly once: date, mode, opponent, score, result badge, league points. Clearable without touching bookmarks or study progress.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 27. Settings and sound

Effects mute, soundtrack toggle, volume slider, cue test buttons, and a plain explanation of on-device data. Preferences persist across visits.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 28. Rules view

The published rules inside the app: contest flow, scoring table, league points, CPU strengths, championship, and daily, so players never need this README mid-match.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 29. Admin question browser

Read-only inspection of the bank by section counts with search, for content review. Real administration is the audited API surface in [docs/admin-guide.md](docs/admin-guide.md).


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 30. About view

Product identity, builder link (exactly https://www.czernysystems.com), bank and rules summary, and the proprietary notice in-app.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 31. Alternating starts

Players alternate starting each question, rotating first-attempt advantage fairly across the match. The scoreboard highlights whose turn it is; the starter for the next question is never a surprise.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 32. Three attempts

The starter gets exactly three attempts. A wrong attempt eliminates that choice for that player only and spends an attempt pip. Correct on any attempt scores and closes the question.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 33. The steal

Fail all three attempts, pass, or let the turn timer expire, and the question becomes a steal: the opponent gets three attempts of their own. A steal banner and alert cue announce the moment; the arena stays tense until both players have had their chance.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 34. Why the steal board is fresh

The stealer sees all four choices again, including ones the starter eliminated. The starter's eliminations are information paid for with attempts; handing over a narrowed board would reward the stealer for the starter's work, collapse the steal into a coin flip, and let elimination arithmetic replace knowledge. A fresh board keeps the steal a genuine second contest. Full rationale in [docs/game-rules.md](docs/game-rules.md) and ADR 0002.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 35. Passing

A player may pass at any time, handing the steal over immediately (or revealing the answer when passing during a steal). Passing is the honest move when you know you do not know.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 36. Turn timer

Optional per-turn timer of 20, 30, or 60 seconds, off by default. Final seconds tick audibly and the timer ring warns visually; expiry spends the turn and opens the steal. Timer-off is the accessibility default.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 37. Scoring table

Base points by attempt: 1st 100, 2nd 60, 3rd 30; a successful steal scores from the 30 base. Difficulty multiplies the base: Foundation x1, Disciple x1.5, Scholar x2, Champion x3, rounded to whole points. A Scholar first-attempt answer scores 200; a stolen Champion question scores 90.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 38. Streak bonus

From a streak of two consecutive correct answers, each further correct answer adds 10 points per streak step beyond the threshold, capped at +50 per answer. A scoreless question resets the streak. Fire is rewarded, runaway inflation is not.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 39. Tiebreak

Level scores after the final question go to sudden-death tiebreak questions until one player outscores the other on a question. An honourable draw is recorded only if the tiebreak pool ends level.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 40. League points

Win 3, blowout win by 300 or more 4, draw 1, loss 0. League points feed the leaderboard and championship seeding story without distorting match scoring.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 41. CPU strengths

Foundation 45 percent, Disciple 60, Scholar 75, Champion 90 percent correct per attempt, with think delays of 1400, 1100, 850, and 600 ms. The CPU chooses among non-eliminated choices by probability; it never peeks at the answer.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 42. Pass and play fairness

Two humans share one device under identical rules, alternating starts. Names are editable in setup; history records the opponent name honestly.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 43. 330 questions, 66 books

Every book from Genesis to Revelation has authored questions: 195 Old Testament, 135 New Testament. The home view states the live count from the bank itself, so the number on screen can never drift from the content.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 44. Bank sections

Eight authored files: Pentateuch 25, History 60, Poetry 25, Major Prophets 25, Minor Prophets 60, Gospels 20, Acts and Paul 70, General letters and Revelation 45. Section counts surface in the admin browser.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 45. Difficulty mix

Foundation 73, Disciple 145, Scholar 64, Champion 48. The centre of gravity is Disciple: stretching for a regular reader, welcoming to a new believer, with Champion depth for finals.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 46. Categories

Teaching themes such as Covenant, Prophecy, Judgment, Hope, Wisdom, Faith, Resurrection, and Prayer power study filtering and themed matches. Categories describe the lesson, not just the location.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 47. Distractor standard

Wrong choices must be plausible to someone who half-remembers the passage, never joke options, and never a second defensible answer. The correct answer must be defensible from the cited reference alone.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 48. Verse excerpts

Short public-domain (KJV) verse excerpts with precise references accompany every question and daily entry, shown in the reveal and study views.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 49. Bank validation

Unique ids, canonical book/testament agreement, exactly four distinct choices, correct index in range, and all nine explanation sections non-empty, enforced by engine validation, API validation, and CI bank tests.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 50. Explanation model overview

Nine sections move from text to truth to today: Who, What, When, Where, Why, How, Spiritual Truth, Points to Jesus, Culture Today. Full model in [docs/explanation-model.md](docs/explanation-model.md).


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 51. Who, What, When, Where

The first four sections anchor the passage: who is acting, what happened, when in redemptive history, and where, with place treated as meaningful rather than trivia.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 52. Why and How

Why names what was at stake in God's action; How traces the means. Together they stop explanations from becoming bare facts and start forming understanding.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 53. Spiritual Truth

The enduring doctrine the passage teaches about God or humanity, stated plainly and tied to this text, not generic filler.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 54. Points to Jesus

Every question, Old Testament included, makes a real canonical connection to Christ: promise, type, prophecy, contrast, or fulfilment. The whole Bible is read as one story.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 55. Culture Today

The passage landed in a concrete modern situation, so the reveal ends in the player's actual week rather than in the ancient world only.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 56. Reveal as teaching moment

The explanation renders for both players after every scored, stolen, or doubly-failed question, with the Next button below it. There is no path that skips teaching to reach the next contest.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 57. Daily Bread cycle

31 authored entries selected deterministically by local date: verse, topic and summary, reflection question, prayer prompt, and reading reference. No server needed for two devices to agree on today.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 58. Daily challenge determinism

Five questions chosen by hashing the date key into a seeded shuffle. Same date, same five, every device. The player faces a Disciple CPU under standard rules; completion marks once per date, replays allowed.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 59. Daily design choices

Same-for-everyone makes results comparable and conversational; five questions is coffee-length; devotion renders above competition. Expanding 31 entries toward a year is roadmap work at the same authoring standard.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 60. Sound palette

Warm sine and triangle tones, a slow ambient pad, brightness reserved for winning. Correct arpeggio, wrong fall, pass hand-off, steal alert, timer tick, countdown, win fanfare, lose descent, championship crown bells. Full table in [docs/sound-design.md](docs/sound-design.md).


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 61. Synthesized, no audio files

Every cue is note data rendered by WebAudio in `soundEngine.ts`. Nothing to download, cache-bust, or licence, and the arena sounds identical offline.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 62. Sound controls and safety

Unlock on first gesture (autoplay-safe), mute, soundtrack toggle, volume, and cue test buttons in Settings, all persisted. If WebAudio is unavailable the game plays silently and normally.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 63. Championship format

Eight entrants, single elimination: quarterfinal, semifinal, final. You plus seven demo rivals labelled Demo; demo-versus-demo matches simulate deterministically so the bracket completes around you.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 64. Rising bracket difficulty

Your CPU opponent strengthens by round: Disciple, then Scholar, then Champion at 90 percent per attempt. The crown is earned against the strongest rival last.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 65. Achievements catalogue

Enter the Arena, First Victory, Seasoned Contender, Century of Light, On Fire, Unquenchable, Thief in the Night, Treasury, Bibliochamp, Daily Bread, Half the Canon, Whole Counsel, each with progress toward its target.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 66. Honest championship scope

No live global season ships in v1.0.0. The bracket is local and labelled; the API provides championships, leagues, divisions, and standings structures for a hosted season later.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 67. System context

```mermaid
flowchart LR
  Player[Player] --> Web[Web arena<br/>15 views, local play]
  Web -. optional .-> API[ASP.NET Core API<br/>157 routes]
  API --> Store[(Store: in-memory demo seed<br/>PostgreSQL in production)]
  Shared[Shared contracts] -.-> Web
  Shared -.-> API
  Admin[Content admin] --> API
```

The arena is complete alone; the API adds server authority, accounts-shaped data, leagues, and content administration. Detail in [docs/architecture.md](docs/architecture.md).


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 68. Container architecture

```mermaid
flowchart TB
  subgraph Web[apps/web]
    Shell[App.tsx shell + hash routing]
    Engine[Pure match engine]
    Bank[330-question bank + daily]
    Sound[WebAudio sound engine]
    Local[(localStorage)]
  end
  subgraph Api[apps/api]
    Endpoints[Minimal API endpoint groups]
    Services[Game / competition / daily services]
    Store[(IBibliochampStore)]
  end
  Shared[packages/shared contracts]
  Shell --> Engine & Bank & Sound & Local
  Endpoints --> Services --> Store
  Shared -.-> Shell
  Shared -.-> Endpoints
```


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 69. Frontend structure

`App.tsx` (997 lines) is the shell: hash routing over 15 views, match orchestration, CPU turns, timer, one-time history recording. Pure logic sits outside React in the engine and sound engine; content in data modules; persistence in `features/storage.ts`; primitives in `components/ui.tsx`; one design system in `styles/app.css`.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 70. Pure engine design

`matchEngine.ts` (515 lines) is framework-free: create/answer/pass/tick/next, scoring, CPU choice, bracket build/advance/simulate, daily selection, achievements, book progress, validation. Inputs in, new state out, which is why 40 engine tests run in Node.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 71. State and persistence

React state for the session; namespaced local-storage keys for profile, history, bookmarks, notes, progress, bracket, daily completions, championships won, and sound settings. Clearing history preserves study data by design.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 72. Backend structure

Minimal APIs grouped by concern (platform, players, questions, matches, competition, study, admin), domain entities, DTOs, validators, security middleware, rate limiting, Swagger in development, and the store behind `IBibliochampStore`. Composition root is `Program.cs` with configuration-bound options and no secrets.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 73. Shared contracts package

`@czerny-systems/bibliochamp-shared` exports domain types, game-rule constants, API envelopes, and typed `/api/v1` route constants so TypeScript clients never hand-type URLs or re-derive rules.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 74. ERD and data model

```mermaid
erDiagram
  PLAYER ||--o{ MATCH : plays
  MATCH ||--|{ TURN_RECORD : records
  QUESTION ||--o{ TURN_RECORD : answered-in
  QUESTION ||--|| EXPLANATION : teaches-through
  PLAYER ||--o{ BOOKMARK : saves
  PLAYER ||--o{ NOTE : writes
  PLAYER ||--o{ STUDY_PROGRESS : tracks
  CHAMPIONSHIP ||--|{ BRACKET_MATCH : contains
  LEAGUE ||--|{ DIVISION : contains
  PLAYER ||--o{ PLAYER_ACHIEVEMENT : earns
```

Full entity table and invariants in [docs/data-model.md](docs/data-model.md).


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 75. Hidden answers invariant

API question payloads omit the correct index and explanation until resolution or explicit reveal. The server validates turn, phase, and attempts, then scores. Clients render; they never grade.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 76. Idempotency

Answer and pass actions accept idempotency keys; retries return the original result instead of double-scoring. Match history records exactly once however a match finishes, guarded on both sides.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 77. Configuration and options

Product identity, CORS origins, rate limits, persistence provider, and game-rule knobs bind from appsettings plus environment overrides (`ProductOptions.cs`). Secrets arrive via environment or secret manager only.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 78. Design system

Sapphire neumorphism with gold: raised dual-shadow buttons/cards/choices (pressed out), inset-shadow inputs/search/explanation panels (pressed in), active presses sink, correct is gold glow with a check label, wrong is dim sunken sapphire with a cross, and a color audit (`scripts/color-audit.py`) fails any isolated non-sapphire/gold color. Cinzel display, EB Garamond verses, Inter UI, 22px radii, gold focus rings, measured contrast (ink 14.75:1 on surface), mobile-first stacking. One stylesheet, no parallel theme copies. See [docs/design-system.md](docs/design-system.md).


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 79. Accessibility posture

Semantic buttons and labels, aria-labelled choices with eliminated state, visible focus, no colour-only meaning, sound-optional design, reduced-motion respect, phone-first layout. Gaps and the no-unearned-compliance-claims rule are in [docs/accessibility.md](docs/accessibility.md).


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 80. Security posture

Hidden answers, server authority, validation, rate limiting, config-driven CORS, security headers, audit log, non-root containers, demo labelling, and an explicit list of what is not shipped (real auth, PostgreSQL, TLS) in [docs/security.md](docs/security.md).


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 81. API summary

ASP.NET Core (.NET 8) minimal APIs: **157 routes under `/api/v1`** plus `GET /` and `GET /health`. Problem-details errors, rate limiting (429), config-driven CORS, Swagger in development, demo auth in this build. Full reference in [docs/api-reference.md](docs/api-reference.md).


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 82. Platform routes (25)

Health live/ready, version, product, demo auth (login, guest, me, session, logout, refresh), settings, books, categories, difficulties, search, audit log with CSV export, and stats overview.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 83. Player routes (14)

Player CRUD plus stats, rank, history, matches, achievements, bookmarks, notes, and study progress per player.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 84. Question and daily routes (21)

Question list/search/random/count/coverage, by-book/category/difficulty, get, reveal, explanation; daily content by date and facet, challenge set, history, and attempt recording.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 85. Match routes (21)

Match lists (all, active, completed, by player), create/get/delete, state, scoreboard, history, current question, result, and turn actions: start, answer, pass, steal, steal decline, next, finish, forfeit, rematch.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 86. Competition routes (44)

Championships with entrants, bracket, match results, advance, finish, standings; leagues and divisions with members and standings; eight leaderboard kinds; achievement catalog and evaluation.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 87. Study routes (17)

Bookmarks and notes CRUD, study books, per-player per-book progress with summary and complete actions, and study sessions.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 88. Admin routes (15)

Overview, coverage, question CRUD and export, import validate and import, player suspend/reinstate/reset-stats, audit log, and demo seed reset. Audited throughout.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 89. API conventions

Versioned `/api/v1` base; breaking changes get a new version. Demo payloads carry `isDemo` where the shape supports it. The shared package mirrors routes as typed constants.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 90. Prerequisites

Node 20 or newer for the web arena and shared package; .NET 8 SDK for the API; Docker optional for the compose stack; Chromium only if recapturing screenshots; ffmpeg only if rebuilding the demo MP4.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 91. Install

```bash
npm ci
```

Installs the workspace (web arena plus shared package) from the lockfile.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 92. Run the web arena

```bash
npm run dev     # http://localhost:5173
```

Fully playable alone: full bank, CPU, pass-and-play, daily, study, bracket, sound.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 93. Run the API

```bash
dotnet run --project apps/api/Bibliochamp.Api
```

Serves `/api/v1` with Swagger in development and the labelled demo seed (40 sample questions, demo players).


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 94. Build everything

```bash
npm run build                                   # tsc + vite build
npm --prefix packages/shared run build          # shared contracts
dotnet build apps/api/Bibliochamp.sln -c Release
```


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 95. Test commands

```bash
npm test                                        # 55 frontend tests
dotnet test apps/api/Bibliochamp.sln -c Release # 82 backend cases
```

Frontend suite and build verified for v1.0.0; rerun the backend suite on a .NET 8 machine before production reliance. Detail in [docs/testing.md](docs/testing.md).


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 96. Docker compose stack

```bash
docker compose up --build   # web :8083, api :5080
```

Web image serves the static arena via nginx with SPA fallback; API image runs non-root with a healthcheck. The arena still plays locally if the API is down.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 97. Recapture screenshots and demo

```bash
npm run build
node scripts/capture-screenshots.mjs     # 21 real desktop+phone captures
python3 scripts/build-demo-assets.py     # hero, animated SVG, MP4
python3 scripts/measure.py               # scale counts for docs
```


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 98. Deployment shapes

Local development, compose evaluation, and a production topology adding OIDC auth, PostgreSQL, TLS, secret management, and full-bank import. Checklist and rollback in [docs/deployment.md](docs/deployment.md); on-call guidance in [docs/runbook.md](docs/runbook.md).


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 99. Environment and secrets

No secrets in the repository. Connection strings and identity settings arrive via environment or secret manager; CORS origins and rate limits are configuration. Rotate anything that ever touched a shell history.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 100. npm package

`@czerny-systems/bibliochamp-shared` version 1.0.0: domain types, rule constants, API envelopes, route constants. Published to GitHub Packages with restricted access and `UNLICENSED` licence metadata. Installing it grants no licence; see LICENSE.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 101. NuGet package

`CzernySystems.Bibliochamp.Api` version 1.0.0, `IsPackable` enabled, proprietary LICENSE file and README packed inside, deliberately no open-source licence expression. Published to GitHub Packages on version tags.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 102. CI workflow

`.github/workflows/ci.yml`: frontend tests and build, shared package build, backend restore/build/test/pack, and a branding guard enforcing the canonical URL and proprietary licence presence.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 103. Publish workflow

`.github/workflows/publish-packages.yml` publishes the npm and NuGet packages to GitHub Packages on `v*.*.*` tags using the workflow token, with restricted npm access.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 104. Release workflow

`.github/workflows/release.yml` tests and builds everything, packs the npm tarball and NuGet package, bundles the web dist, and creates the GitHub Release with `RELEASE-v1.0.0.md` notes plus demo MP4 and hero image.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 105. Changelog and release notes

History in [CHANGELOG.md](CHANGELOG.md); the v1.0.0 story, honest limits, and licence notice in [RELEASE-v1.0.0.md](RELEASE-v1.0.0.md).


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 106. Issue and PR templates

Bug, feature, and question-bank correction templates plus a PR checklist covering tests, screenshots, secrets, canonical URL, and the proprietary notice.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 107. Documentation index

Guides: [architecture](docs/architecture.md), [game rules](docs/game-rules.md), [question bank](docs/question-bank.md), [explanation model](docs/explanation-model.md), [daily content](docs/daily-content.md), [sound design](docs/sound-design.md), [championship](docs/championship.md), [API reference](docs/api-reference.md), [data model](docs/data-model.md), [security](docs/security.md), [deployment](docs/deployment.md), [testing](docs/testing.md), [accessibility](docs/accessibility.md), [contributing](docs/contributing.md), [roadmap](docs/roadmap.md), [runbook](docs/runbook.md), [glossary](docs/glossary.md), [admin guide](docs/admin-guide.md), [player guide](docs/player-guide.md).


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 108. Architecture decision records

Twelve ADRs in [docs/adr](docs/adr/README.md): proprietary licence, three attempts and steal, nine-part explanation, pure engine, hash routing, synthesized sound, deterministic daily, demo labelling, hidden answers, store strategy, demo auth seam, and real-capture screenshots.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 109. Player guide

[docs/player-guide.md](docs/player-guide.md) walks a new player from first match to championship, daily, study, sound, and on-device data, with screenshots.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 110. Admin guide

[docs/admin-guide.md](docs/admin-guide.md) covers coverage checks, export/validate/import content operations, moderation, seed management, and settings discipline.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 111. Roadmap

Production-real first (OIDC, PostgreSQL, full-bank import, test gate, trademark clearance), then connected play (SignalR, seasons, sync), then depth (bank growth, daily expansion, study plans, accessibility audit). See [docs/roadmap.md](docs/roadmap.md).


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 112. Offline and local-first play

The full bank, engine, daily cycle, and sound ship in the web bundle, so the arena plays with no server and no account. Connected API features layer on without taking local play away.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 113. Data ownership on device

Profile, history, bookmarks, notes, progress, bracket, and sound settings live in browser local storage under namespaced keys. Clearing history keeps study data; nothing leaves the device in local play.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 114. Keyboard play

Choices and actions are real buttons with visible gold focus rings, labelled fields throughout setup and study, and no interaction that requires a pointer. Sound cues always have visible equivalents.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 115. Performance notes

The production bundle is a single-page arena; hashed assets cache immutably behind nginx or a CDN. The question bank is the bulk of the payload by design: content is the product, and it loads once.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 116. Versioning policy

Product versions follow semantic versioning; the API is versioned at `/api/v1` and breaking changes get a new base path. Packages version with the product for v1.0.0.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 117. Content correction process

Wrong answer, reference, or explanation reports use the question-bank issue template with the exact prompt and a verifiable source. Corrections are reviewed, validated, and recorded in the changelog.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 118. Evaluation use

Repository viewing, release downloads, and package installation are for evaluation only and grant no licence. That sentence is repeated in the licence, package metadata, templates, and release notes on purpose.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 119. Support and licensing enquiries

Commercial licensing, hosted deployment, and product enquiries go through Czerny Systems at https://www.czernysystems.com. Security reports should be private, never public issues with exploit detail.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 120. Quality gates

CI runs frontend tests and build, shared package build, backend build/test/pack, and a branding guard. Screenshot recapture is required when the UI changes; docs update in the same change as behaviour.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 121. Future direction summary

Real auth and PostgreSQL first, then SignalR connected play and hosted seasons, then bank and daily depth. The full queue with explicit non-goals is in [docs/roadmap.md](docs/roadmap.md).


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 122. Honest limits and scope

- **Demo authentication only.** Production requires real OIDC/JWT auth and admin roles; never expose demo-login publicly.
- **Realtime SignalR is not wired.** Local, CPU, pass-and-play, and request/response API matches are what ships.
- **Backend seed is a labelled demo sample of 40 questions.** Import the full 330 bank through the admin import endpoint; verify 66-book coverage after import.
- **Backend tests:** 82 cases written, backend compiles and packs; rerun `dotnet test` on a .NET 8 SDK machine before production reliance.
- **Persistence:** in-memory demo store in this build; PostgreSQL is the canonical production database behind the same interface.
- **Name:** Bibliochamp checked clear in web search, which is not trademark clearance.
- **No live global rankings:** leaderboard demo rivals are labelled Demo; your row is your real local record.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 123. Licence: proprietary, all rights reserved

**Bibliochamp is proprietary software. All rights reserved.**

Copyright (c) 2026 Czerny Systems. The software, including source code, question bank, explanations, daily content, sound design, artwork, branding, and documentation, is the exclusive property of Czerny Systems.

**No permission is granted** to use, copy, reproduce, modify, merge, publish, distribute, sublicense, sell, rent, lease, lend, reverse engineer, or create derivative works, in whole or in part, without prior express written permission of Czerny Systems. Viewing this repository, downloading a release, or installing a package is for evaluation only and grants no licence or right to use the software. The npm package is `UNLICENSED`; the NuGet package carries this licence file. No open-source licence applies to any part of this repository.

Commercial use, redistribution, hosting, or incorporation into another product requires a written licence from Czerny Systems: https://www.czernysystems.com

Full text: [LICENSE](LICENSE). The software is provided as-is, without warranty of any kind.


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 124. Folder tree (generated)

Generated from the real tree, excluding dependencies and build output. Screenshot PNG/SVG pairs and demo assets are listed where they live.

```text
bibliochamp/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   ├── config.yml
│   │   ├── feature_request.md
│   │   └── question_bank.md
│   ├── workflows/
│   │   ├── ci.yml
│   │   ├── publish-packages.yml
│   │   └── release.yml
│   └── pull_request_template.md
├── apps/
│   ├── api/
│   │   ├── Bibliochamp.Api/
│   │   │   ├── Configuration/
│   │   │   │   └── ProductOptions.cs
│   │   │   ├── Data/
│   │   │   │   ├── IBibliochampStore.cs
│   │   │   │   ├── InMemoryBibliochampStore.cs
│   │   │   │   └── SeedData.cs
│   │   │   ├── Domain/
│   │   │   │   ├── BibleBooks.cs
│   │   │   │   └── Entities.cs
│   │   │   ├── Dtos/
│   │   │   │   ├── Requests.cs
│   │   │   │   └── Responses.cs
│   │   │   ├── Endpoints/
│   │   │   │   ├── AdminEndpoints.cs
│   │   │   │   ├── CompetitionEndpoints.cs
│   │   │   │   ├── EndpointHelpers.cs
│   │   │   │   ├── MatchEndpoints.cs
│   │   │   │   ├── PlatformEndpoints.cs
│   │   │   │   ├── PlayerEndpoints.cs
│   │   │   │   ├── QuestionEndpoints.cs
│   │   │   │   └── StudyEndpoints.cs
│   │   │   ├── Middleware/
│   │   │   │   └── SecurityMiddleware.cs
│   │   │   ├── Properties/
│   │   │   │   └── launchSettings.json
│   │   │   ├── Services/
│   │   │   │   ├── CompetitionServices.cs
│   │   │   │   ├── DailyServices.cs
│   │   │   │   └── GameServices.cs
│   │   │   ├── Validation/
│   │   │   │   ├── QuestionValidator.cs
│   │   │   │   └── Validator.cs
│   │   │   ├── appsettings.json
│   │   │   ├── appsettings.Production.json
│   │   │   ├── Bibliochamp.Api.csproj
│   │   │   ├── GlobalUsings.cs
│   │   │   └── Program.cs
│   │   ├── Bibliochamp.Api.Tests/
│   │   │   ├── Bibliochamp.Api.Tests.csproj
│   │   │   ├── BracketDailyTests.cs
│   │   │   ├── MatchEngineTests.cs
│   │   │   └── SeedValidationTests.cs
│   │   ├── Bibliochamp.sln
│   │   ├── Dockerfile
│   │   └── README.md
│   └── web/
│       ├── src/
│       │   ├── audio/
│       │   │   ├── soundEngine.test.ts
│       │   │   └── soundEngine.ts
│       │   ├── components/
│       │   │   └── ui.tsx
│       │   ├── data/
│       │   │   ├── questions/
│       │   │   │   ├── index.ts
│       │   │   │   ├── nt-acts-paul.ts
│       │   │   │   ├── nt-general-revelation.ts
│       │   │   │   ├── nt-gospels.ts
│       │   │   │   ├── ot-history.ts
│       │   │   │   ├── ot-major-prophets.ts
│       │   │   │   ├── ot-minor-prophets.ts
│       │   │   │   ├── ot-pentateuch.ts
│       │   │   │   └── ot-poetry.ts
│       │   │   ├── bank.test.ts
│       │   │   ├── daily.ts
│       │   │   └── fallback.ts
│       │   ├── domain/
│       │   │   └── types.ts
│       │   ├── engine/
│       │   │   ├── matchEngine.test.ts
│       │   │   └── matchEngine.ts
│       │   ├── features/
│       │   │   └── storage.ts
│       │   ├── styles/
│       │   │   └── app.css
│       │   ├── App.tsx
│       │   ├── main.tsx
│       │   └── vite-env.d.ts
│       ├── Dockerfile
│       ├── index.html
│       ├── package.json
│       ├── README.md
│       ├── tsconfig.json
│       └── vite.config.ts
├── docs/
│   ├── adr/
│   │   ├── 0001-proprietary-licence.md
│   │   ├── 0002-three-attempts-and-steal.md
│   │   ├── 0003-nine-part-explanation.md
│   │   ├── 0004-pure-engine-shared-rules.md
│   │   ├── 0005-hash-routing-static-arena.md
│   │   ├── 0006-synthesized-sound-no-audio-files.md
│   │   ├── 0007-deterministic-daily.md
│   │   ├── 0008-demo-labelling.md
│   │   ├── 0009-hidden-answers-server-authority.md
│   │   ├── 0010-inmemory-seed-postgres-production.md
│   │   ├── 0011-demo-auth-explicit-seam.md
│   │   ├── 0012-screenshots-real-captures.md
│   │   └── README.md
│   ├── demo/
│   │   ├── demo.mp4
│   │   └── demo.svg
│   ├── screenshots/
│   │   ├── about.png
│   │   ├── about.svg
│   │   ├── achievements.png
│   │   ├── achievements.svg
│   │   ├── admin.png
│   │   ├── admin.svg
│   │   ├── books-phone.png
│   │   ├── books-phone.svg
│   │   ├── books.png
│   │   ├── books.svg
│   │   ├── championship-phone.png
│   │   ├── championship-phone.svg
│   │   ├── championship.png
│   │   ├── championship.svg
│   │   ├── daily-phone.png
│   │   ├── daily-phone.svg
│   │   ├── daily.png
│   │   ├── daily.svg
│   │   ├── help.png
│   │   ├── help.svg
│   │   ├── hero-animated.svg
│   │   ├── hero.png
│   │   ├── hero.svg
│   │   ├── home-phone.png
│   │   ├── home-phone.svg
│   │   ├── home.png
│   │   ├── home.svg
│   │   ├── leaderboard.png
│   │   ├── leaderboard.svg
│   │   ├── manifest.json
│   │   ├── match-phone.png
│   │   ├── match-phone.svg
│   │   ├── match.png
│   │   ├── match.svg
│   │   ├── play-phone.png
│   │   ├── play-phone.svg
│   │   ├── play.png
│   │   ├── play.svg
│   │   ├── profile.png
│   │   ├── profile.svg
│   │   ├── settings.png
│   │   ├── settings.svg
│   │   ├── study-phone.png
│   │   ├── study-phone.svg
│   │   ├── study.png
│   │   └── study.svg
│   ├── accessibility.md
│   ├── admin-guide.md
│   ├── api-reference.md
│   ├── architecture.md
│   ├── championship.md
│   ├── contributing.md
│   ├── daily-content.md
│   ├── data-model.md
│   ├── deployment.md
│   ├── explanation-model.md
│   ├── game-rules.md
│   ├── glossary.md
│   ├── player-guide.md
│   ├── question-bank.md
│   ├── roadmap.md
│   ├── runbook.md
│   ├── security.md
│   ├── sound-design.md
│   └── testing.md
├── packages/
│   └── shared/
│       ├── src/
│       │   ├── api.ts
│       │   ├── domain.ts
│       │   ├── index.ts
│       │   └── routes.ts
│       ├── LICENSE
│       ├── package.json
│       ├── README.md
│       └── tsconfig.json
├── scripts/
│   ├── build-demo-assets.py
│   ├── capture-screenshots.mjs
│   └── measure.py
├── .gitignore
├── CHANGELOG.md
├── docker-compose.yml
├── LICENSE
├── package.json
├── README.md
└── RELEASE-v1.0.0.md
```


<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>

## 125. Built by Czerny Systems

Bibliochamp is built by **Czerny Systems**, Derry, New Hampshire: https://www.czernysystems.com

Sixty-six books. Three attempts. One steal. Answer with courage, and let every question teach you something eternal.

<p align="center"><a href="#top"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="170" height="44" /></a></p>
