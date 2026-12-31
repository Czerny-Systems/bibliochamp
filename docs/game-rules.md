# Bibliochamp Game Rules

The published rules of the arena. The TypeScript engine and the C# services
both implement exactly this document; if code and document disagree, that is
a bug in one of them.

## The contest

- Two players alternate **starting** each question, so first-attempt
  advantage rotates fairly across a match.
- The starter gets **3 attempts** on the question. A wrong attempt
  eliminates that choice **for that player only**.
- Answer correctly on any attempt and you score (table below); the question
  closes and the explanation is revealed to both players.
- Fail all three attempts, pass, or run out of turn timer, and the question
  becomes a **steal**: your opponent gets their own 3 attempts.
- If both players fail, nobody scores and the answer is revealed with its
  full nine-part explanation. Every question teaches, win or lose.
- Match lengths offered in setup: 5, 10, 15, or 20 questions. Optional turn
  timer: off, 20, 30, or 60 seconds per turn.

## Why the steal uses a fresh board

The stealing player sees all four choices again, including choices the
starter already eliminated. Three reasons:

1. **Fairness of information.** The starter's eliminations are information
   the starter paid attempts to learn. Handing that narrowed board to the
   stealer would reward the stealer for the starter's work and punish
   attempting at all.
2. **Comeback drama.** A fresh board keeps the steal a genuine second
   contest rather than a coin flip between two remaining choices, which is
   what makes the arena tense until the last question.
3. **Teaching value.** Both players must actually know or reason out the
   answer; nobody scores by elimination arithmetic alone.

The stealer's scoring reflects the second chance: a steal scores from the
third-attempt base (30 points before difficulty), so steals rescue points
without outscoring a first-attempt answer.

## Scoring

| Attempt | Base points |
| --- | ---: |
| 1st | 100 |
| 2nd | 60 |
| 3rd | 30 |
| Steal (any attempt) | 30 base |

Difficulty multiplier applies to the base: Foundation x1, Disciple x1.5,
Scholar x2, Champion x3. Scores are rounded to whole points.

**Streak bonus:** from a streak of 2 correct answers in a row, each further
correct answer adds 10 points per streak step beyond the threshold, capped
at +50 on a single answer. A wrong question (no score) resets the streak.

Worked examples: a Scholar question answered first try scores 100 x 2 = 200.
A Champion question stolen scores 30 x 3 = 90. A Disciple question answered
second try with a streak of 4 scores 60 x 1.5 + 20 = 110.

## Winning, draws, tiebreak

Higher total after the final question wins. A level score goes to
**sudden-death tiebreak** questions until one player outscores the other on
a question; an honourable draw is recorded only if the tiebreak pool is
exhausted level.

## League points

| Result | League points |
| --- | ---: |
| Win | 3 |
| Win by 300+ (blowout) | 4 |
| Draw | 1 |
| Loss | 0 |

## CPU rivals

Four strengths mirror the question difficulties. Per-attempt correct
probability: Foundation 45%, Disciple 60%, Scholar 75%, Champion 90%. Think
delay before answering: 1400, 1100, 850, and 600 ms respectively, so the CPU
feels like an opponent, not a slot machine. The CPU never sees the correct
answer; it chooses among non-eliminated choices by the same probability
model in the engine tests.

## Pass and play

Two named humans on one device, alternating starts, identical rules. Pass
hands the steal over immediately, which is the right move when you know you
do not know and want to deny yourself a lucky guess narrative.

## Championship and daily

Bracket and daily rules live in [championship.md](championship.md) and
[daily-content.md](daily-content.md); both reuse these match rules unchanged.

---

Bibliochamp is proprietary software by Czerny Systems, all rights reserved. See [LICENSE](../LICENSE). Builder: https://www.czernysystems.com
