export const actEngSentencePart2Data = {
  topicSlug: 'act-english-sentence-structure-act',
  sections: [
    {
      id: 'ess2-splices',
      type: 'text' as const,
      content: `# Sentence Structure

**Part 2 of 3 — Run-Ons, Comma Splices and the Legal Joins**

Now the opposite problem: two independent clauses joined the wrong way.

### Two errors, one cause

| Error | What it is | Example |
|---|---|---|
| **Run-on** | two independent clauses with nothing between them | *The bell rang the hall filled.* |
| **Comma splice** | two independent clauses with only a comma | *The bell rang, the hall filled.* |

A splice often sounds fine aloud, so test with the rule, not your ear.

### The four legal joins

1. **Period:** *The bell rang. The hall filled.*
2. **Semicolon:** *The bell rang; the hall filled.*
3. **Comma + FANBOYS** (for, and, nor, but, or, yet, so): *The bell rang, and the hall filled.*
4. **Make one clause dependent:** *When the bell rang, the hall filled.*

### Worked example

> Tide pools form in the rocks at low [tide, they] shelter crabs and sea stars until the water returns.

- NO CHANGE
- tide they
- tide; they
- tide, these pools

1. The options change the join between two word groups, so test each side.
2. *Tide pools form in the rocks at low tide.* Complete. *They shelter crabs and sea stars.* Complete.
3. A comma alone is a splice, and nothing at all is a run-on. "These pools" keeps the comma-only join.
4. **tide; they** is the only legal join offered.

### The trap: a pronoun still starts a sentence

Splices are easy to miss when the second clause begins with **it, they, he, she** or **this**. A pronoun is a full subject: *The pools are shallow, they warm quickly.* is a splice.

### A shortcut

Between two independent clauses, a period and a semicolon do the same job. If two options differ only in that way, neither can be the one right answer.`
    },
    {
      id: 'ess2-q1',
      type: 'quiz' as const,
      question: `The community pool opens on the first of [June, and it] stays open until the last week of August.

Which choice is correct?`,
      options: [`NO CHANGE`, `June, it`, `June and, it`, `June it`],
      correctAnswer: 0,
      explanation: `Both sides are complete sentences ("The community pool opens on the first of June" and "it stays open until the last week of August"), and a comma plus the FANBOYS word "and" is a legal join. A comma alone is a comma splice, and no punctuation at all is a run-on. Moving the comma to follow "and" leaves nothing before the conjunction and splits it from its clause.`
    },
    {
      id: 'ess2-q2',
      type: 'quiz' as const,
      question: `My grandfather repairs clocks in a shop behind his [house, when I visit, he] lets me wind the oldest one.

Which choice is correct?`,
      options: [`NO CHANGE`, `house when I visit he`, `house, when I visit he`, `house; when I visit, he`],
      correctAnswer: 3,
      explanation: `"My grandfather repairs clocks in a shop behind his house" is a complete sentence, and so is "when I visit, he lets me wind the oldest one," so the two need a full join; the semicolon provides it. The versions with only commas are comma splices, and the version with no punctuation is a run-on. A sentence that follows a semicolon may open with its own dependent clause, as this one does.`
    },
    {
      id: 'ess2-fanboys',
      type: 'text' as const,
      content: `### Comma + FANBOYS, and when to leave the comma out

Look at what follows the conjunction:

| After the conjunction | Punctuation | Example |
|---|---|---|
| a new subject and its verb | comma before the conjunction | *Dana tuned the guitar, and the band began.* |
| only a second verb, same subject | no comma | *Dana tuned the guitar and began to play.* |

Cover the conjunction. A full sentence on **both** sides: comma. No subject on the second side: no comma.

### Words that are not FANBOYS

**however, therefore, then, instead, consequently, moreover** are not conjunctions. A comma before one of them, between two independent clauses, is still a splice.

- Wrong: *The trail was steep, however the view was worth it.*
- Right: *The trail was steep; however, the view was worth it.*

The semicolon goes where the first sentence **ends**, which is not always right before "however": *The trail was steep; the view, however, was worth it.*

### Worked example

> The first batch of bread burned in the new [oven, then the bakers] lowered the temperature and tried again.

- NO CHANGE
- oven then the bakers
- oven, the bakers then
- oven, so the bakers

1. Both sides are complete: *The first batch of bread burned in the new oven.* and *The bakers lowered the temperature and tried again.*
2. "Then" is not a FANBOYS word, so the original is a splice. Dropping the comma makes a run-on. Moving "then" still leaves a lone comma.
3. **oven, so the bakers** is a comma + FANBOYS join.

### The trap

A semicolon or a period needs a full sentence on each side. *The bakers lowered the heat; and tried again.* fails, because "and tried again" is not a sentence.`
    },
    {
      id: 'ess2-q3',
      type: 'quiz' as const,
      question: `Nadia sketched the bridge in [pencil, and] later painted over the lines in watercolor.

Which choice is correct?`,
      options: [`NO CHANGE`, `pencil and`, `pencil; and`, `pencil. And`],
      correctAnswer: 1,
      explanation: `"Later painted over the lines in watercolor" has no subject of its own; Nadia does both actions, so no comma belongs before "and." The comma would be right only if a new subject followed the conjunction. A semicolon or a period needs a complete sentence on each side, and "and later painted over the lines" is not one.`
    },
    {
      id: 'ess2-q4',
      type: 'quiz' as const,
      question: `The museum's new wing was supposed to open in [May, however, construction] delays pushed the date to October.

Which choice is correct?`,
      options: [`NO CHANGE`, `May, however construction`, `May; however, construction`, `May however, construction`],
      correctAnswer: 2,
      explanation: `A complete sentence stands on each side of "however," and "however" is not a FANBOYS word, so commas alone leave a comma splice. The first sentence ends at "May," so the semicolon goes there, with a comma after "however." Removing one comma or the other does not change the fact that nothing stronger than a comma joins the two sentences.`
    },
  ]
}
