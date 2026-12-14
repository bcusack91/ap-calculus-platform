export const actEngPunctPart1Data = {
  topicSlug: 'act-english-punctuation-marks-act',
  sections: [
    {
      id: 'epm1-semicolon',
      type: 'text' as const,
      content: `# Semicolons, Colons, Dashes & Apostrophes

**Part 1 of 3 — Semicolons & Colons**

When the four choices use the same words with different marks, test the structure on each side of the mark.

### The semicolon: a period in disguise

A **semicolon** joins two **complete sentences**. The test: **swap it for a period.** If both sides can stand alone, the semicolon is right. If either side cannot, it is wrong.

- *The trail was steep; the view was worth it.* (correct)
- *Although the trail was steep; the view was worth it.* (the left side cannot stand alone: wrong)

Three more facts:

- No **and, but** or **so** right after a semicolon.
- **However, therefore, nevertheless** and **instead** are not joining words. Between two sentences they take a semicolon before and a comma after: *The forecast was clear; however, it rained.*
- Rarely, semicolons separate list items that already contain commas: *Salem, Oregon; Boise, Idaho; and Reno, Nevada.*

A period and a semicolon do the same job. If two choices differ only in that way, both are wrong.

### Worked example

> The ferry runs only twice a [day, therefore,] most islanders plan their errands a week ahead.

Choices: NO CHANGE / day therefore / day; therefore, / day, therefore

1. Left side: *The ferry runs only twice a day.* A complete sentence.
2. Right side: *Most islanders plan their errands a week ahead.* Also complete.
3. A comma cannot join two sentences. Only **day; therefore,** works.

### The trap

Commas around *therefore* or *however* are sometimes right. **Cover the word.** If two sentences remain, use a semicolon. If only one remains, the word is an interruption and takes two commas: *The islanders, however, rarely complain.*`,
    },
    {
      id: 'epm1-q1',
      type: 'quiz' as const,
      question: `While the bread was [rising; Nadia] swept the flour from the counter.

Which choice is correct?`,
      options: [`NO CHANGE`, `rising. Nadia`, `rising: Nadia`, `rising, Nadia`],
      correctAnswer: 3,
      explanation: `"While the bread was rising" cannot stand alone, so nothing that needs a complete sentence before it can follow. That rules out the semicolon, the period and the colon in one step. A comma links the opening clause to the main sentence.`,
    },
    {
      id: 'epm1-q2',
      type: 'quiz' as const,
      question: `The first two prototypes cracked in the kiln. The [third; however, survived] the firing without a flaw.

Which choice is correct?`,
      options: [`NO CHANGE`, `third, however, survived`, `third, however; survived`, `third however survived`],
      correctAnswer: 1,
      explanation: `Cover "however" and one sentence remains: "The third survived the firing without a flaw." The word interrupts a single sentence, so it takes a comma on each side. Either semicolon fails the period test, because "The third" and "survived the firing" cannot stand alone, and leaving out both commas runs the interruption into the sentence.`,
    },
    {
      id: 'epm1-colon',
      type: 'text' as const,
      content: `### The colon: complete sentence first

A **colon** says "here it comes": a list or an explanation. One rule decides nearly every colon question: **the words before the colon must be a complete sentence.** What comes after can be a list, a phrase or another sentence.

- *The kit holds three tools: a wrench, a file, and a level.* (correct)
- *The kit holds: a wrench, a file, and a level.* (*The kit holds* is unfinished: wrong)

The test: **put a period where the colon is.** If the words before it stand alone, the colon can work.

So there is no colon directly after:

- a verb: *The winners are: Ana and Raj.*
- a preposition: *She traveled to: Lima and Quito.*
- *such as* or *including*: *He grows herbs, including: basil and mint.*

### Semicolon or colon?

| Mark | Before it | After it |
|---|---|---|
| Semicolon | complete sentence | complete sentence |
| Colon | complete sentence | list, explanation or sentence |

### Worked example

> The old clock tower needs three [repairs; a new] face, stronger beams, and a working bell.

Choices: NO CHANGE / repairs: a new / repairs, a new / repairs a new

1. Before the mark: *The old clock tower needs three repairs.* A complete sentence.
2. After the mark: *a new face, stronger beams, and a working bell.* A list, not a sentence, so the semicolon is out.
3. A complete sentence followed by a list that spells it out: **repairs: a new**.

### The trap

A list does not earn a colon. A complete sentence before the list does. When a colon follows a verb or *including*, pick the choice with no mark.`,
    },
    {
      id: 'epm1-q3',
      type: 'quiz' as const,
      question: `The bakery sells several breads made from old grains, [such as: spelt,] rye, and barley.

Which choice is correct?`,
      options: [`NO CHANGE`, `such as; spelt,`, `such as spelt,`, `such as, spelt,`],
      correctAnswer: 2,
      explanation: `Put a period where the colon is: the words before it end in "such as," which is unfinished, so the colon is wrong. A semicolon fails the same test. "Such as" leads straight into its examples, so no mark, not even a comma, belongs after it.`,
    },
    {
      id: 'epm1-q4',
      type: 'quiz' as const,
      question: `The rider survey pointed to one clear [conclusion: people] wanted buses that ran later at night.

Which choice is correct?`,
      options: [`NO CHANGE`, `conclusion, people`, `conclusion people`, `conclusion; and people`],
      correctAnswer: 0,
      explanation: `"The rider survey pointed to one clear conclusion" is a complete sentence, and what follows states the conclusion, so the colon is correct. A comma cannot join two complete sentences, and no mark at all runs them together. A semicolon is never followed by "and."`,
    },
  ],
}
