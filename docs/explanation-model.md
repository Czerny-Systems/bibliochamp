# The Nine-Part Explanation Model

Bibliochamp is a teaching game wearing a championship's clothes. The reveal
after every question is the product: a verse, its reference, and nine short
sections that move from facts to faith to Monday morning.

## The nine parts

| # | Section | Question it answers |
| --- | --- | --- |
| 1 | Who | Who is acting or being addressed in this passage? |
| 2 | What | What actually happened or was said? |
| 3 | When | When in redemptive history does this sit? |
| 4 | Where | Where does it happen, and why does place matter? |
| 5 | Why | Why did God do or say this; what was at stake? |
| 6 | How | How did it unfold; by what means? |
| 7 | Spiritual Truth | What enduring truth about God or humanity is taught? |
| 8 | Points to Jesus | How does this passage point to Christ? |
| 9 | Culture Today | How does it speak to life and culture now? |

The first six sections keep the player honest about the text itself: context
before application. Spiritual Truth names the doctrine. Points to Jesus
keeps the whole canon Christ-centred, including Old Testament questions.
Culture Today lands the passage in the player's actual week without turning
the explanation into a sermon outline.

## Where explanations appear

- **Match reveal:** after any scored, stolen, or doubly-failed question,
  both players read the verse and all nine sections before the next
  question. There is no skip-to-next that hides teaching; the Next button
  sits below the explanation.
- **Study library:** open any of the 330 questions to read its explanation,
  bookmark it, and keep a private on-device note.
- **API:** `GET /api/v1/questions/{id}/explanation` and the reveal endpoint
  return the same nine sections; hidden-answer question responses never
  include them early.

## Writing standard

Each section is one to three sentences, specific to the passage, in plain
language. Generic filler ("this teaches us to trust God") without passage
specifics fails review. Points to Jesus must make a real canonical
connection (promise, type, prophecy, contrast, or fulfilment), not merely
mention Jesus. Culture Today must name a concrete modern situation.

## Data shape

```ts
interface Explanation {
  who: string; what: string; when: string; where: string;
  why: string; how: string; spiritualTruth: string;
  pointsToJesus: string; cultureToday: string;
}
```

The C# `Explanation` entity mirrors these fields, and both validators reject
a question with any empty section. Adding a tenth section would be a
breaking content change: new ADR, bank-wide authoring pass, API version
consideration. The nine are the contract.

---

Bibliochamp is proprietary software by Czerny Systems, all rights reserved. See [LICENSE](../LICENSE). Builder: https://www.czernysystems.com
