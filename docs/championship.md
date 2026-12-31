# The Bibliochamp Championship

The championship is the arena's crown: eight entrants, single elimination,
three wins between you and the title of Bibliochamp.

## Format

- **Quarterfinal, Semifinal, Championship Final.** Win and advance; lose and
  the bracket records it honestly.
- **Entrants:** you, plus seven demo rivals clearly labelled Demo in the
  bracket, leaderboard, and data (`IsDemo`). Demo-versus-demo matches are
  simulated deterministically from a season seed, so the bracket always
  completes around your matches.
- **Rising difficulty:** your quarterfinal CPU plays at Disciple strength,
  semifinal at Scholar, final at Champion (90% per-attempt accuracy). The
  crown is earned against the strongest rival last.
- **Match rules unchanged:** 10 questions, three attempts, steal, standard
  scoring and tiebreak. A championship match is a match, with stakes.
- **Persistence:** the bracket saves on-device between visits; championships
  won feed profile stats and the Bibliochamp achievement. Restarting a
  bracket is explicit and labelled.

## League and leaderboard

Alongside the bracket, league points accumulate from every match: 3 for a
win, 4 for a blowout win by 300+, 1 for a draw. The leaderboard sorts by
points, then wins, then total score. Your row is built only from your real
local results; demo rivals are labelled Demo so the table never pretends to
be a live global ranking. The API exposes the same concepts properly:
championships, entrants, brackets, standings, leagues, divisions, and
overall, weekly, monthly, all-time, streak, accuracy, by-book, and
by-difficulty leaderboards under `/api/v1`.

## Achievements

Twelve honours track the journey: Enter the Arena, First Victory, Seasoned
Contender, Century of Light, On Fire, Unquenchable, Thief in the Night
(steals), Treasury, Bibliochamp (win the bracket), Daily Bread, Half the
Canon, and Whole Counsel (answer correctly from all 66 books). Each shows
progress toward its target; locked honours stay visible as goals.

## Honest scope

There is no live global championship in v1.0.0: no accounts-backed seasons,
no realtime bracket. The bracket you play is local and labelled as such,
and the API provides the server-side structures a hosted season would use.
Claiming a worldwide title from a local bracket would be exactly the kind
of fake success Bibliochamp refuses to ship.

---

Bibliochamp is proprietary software by Czerny Systems, all rights reserved. See [LICENSE](../LICENSE). Builder: https://www.czernysystems.com
