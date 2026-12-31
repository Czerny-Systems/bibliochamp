# Bibliochamp Question Bank

330 authored questions covering **all 66 books** of the Bible: 195 Old
Testament and 135 New Testament. Every question has a prompt, exactly four
choices, one correct index, a verse excerpt, a reference, a category, a
difficulty, and the full nine-part explanation (see
[explanation-model.md](explanation-model.md)).

## Composition

| Section file | Coverage | Questions |
| --- | --- | ---: |
| `ot-pentateuch.ts` | Genesis to Deuteronomy | 25 |
| `ot-history.ts` | Joshua to Esther | 60 |
| `ot-poetry.ts` | Job to Song of Solomon | 25 |
| `ot-major-prophets.ts` | Isaiah to Daniel | 25 |
| `ot-minor-prophets.ts` | Hosea to Malachi | 60 |
| `nt-gospels.ts` | Matthew to John | 20 |
| `nt-acts-paul.ts` | Acts and Paul's letters | 70 |
| `nt-general-revelation.ts` | General letters and Revelation | 45 |
| **Total** | **66 books** | **330** |

Difficulty mix: Foundation 73, Disciple 145, Scholar 64, Champion 48. The
centre of gravity is Disciple on purpose: the arena should stretch a regular
reader without shutting out a new believer, and Champion questions exist to
separate finalists.

## Authoring standard

- The correct answer must be defensible from the cited reference alone.
- Distractors must be plausible to someone who half-remembers the passage,
  never joke options, never two defensible answers.
- Verse excerpts are short public-domain (KJV) quotations with reference.
- Every explanation section is written, not templated filler; the bank test
  suite rejects empty or placeholder sections.
- Categories describe the teaching theme (Covenant, Prophecy, Faith,
  Resurrection, and so on) and power study filtering.

## Validation

`validateBank` in the engine and `QuestionValidator` in the API enforce:
unique ids, known book and testament agreement, exactly four distinct
choices, correct index in range, non-empty prompt, verse, reference, and all
nine explanation sections. The frontend bank tests (6 of the 55) run this
over the whole bank on every CI build, and the admin import endpoints run
the same validation server-side before accepting content.

## Frontend bank vs backend seed

The full bank ships in the web bundle (`apps/web/src/data/questions/`), so
the arena is playable with no server. The API seeds a labelled demo sample
of 40 questions so endpoints, Swagger, and tests have realistic data; load
the full bank into a production API through
`POST /api/v1/admin/questions/import` (validate first with
`.../import/validate`). Coverage endpoints report per-book counts so an
admin can prove 66-book coverage after import.

## Corrections

Report a wrong answer, reference, or explanation through the question-bank
issue template with the exact prompt and a verifiable source. Content is
proprietary; corrections are reviewed and incorporated by Czerny Systems.

---

Bibliochamp is proprietary software by Czerny Systems, all rights reserved. See [LICENSE](../LICENSE). Builder: https://www.czernysystems.com
