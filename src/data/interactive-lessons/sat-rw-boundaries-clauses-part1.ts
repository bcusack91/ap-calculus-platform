export const satRwBoundariesClausesPart1Data = {
  topicSlug: 'sat-boundaries-clauses',
  sections: [
    {
      id: 'bc1-clauses',
      type: 'text' as const,
      content: `# Boundaries: Linking Clauses

**Part 1 of 3 — Complete Clauses and the Three Full Stops**

These questions put a blank where two parts of a sentence meet. The four options differ only in punctuation. You do not have to "hear" the answer: find the clauses, then check which marks are legal.

### Step 1: Mark the complete clauses

A **complete clause** has a subject and a verb and can stand alone as a sentence: *The glacier retreated.* A word group with no subject, with no verb, or opening with a word such as *because*, *although* or *which* is not complete.

Cover the blank. Could the words on its left be a sentence? Could the words on its right?

### Step 2: Two complete clauses need a full stop

When both sides are complete, only three joins are legal.

| Legal join | Example |
|---|---|
| Period | The glacier retreated. The valley flooded. |
| Semicolon | The glacier retreated; the valley flooded. |
| Comma + *for, and, nor, but, or, yet, so* | The glacier retreated, and the valley flooded. |

Two joins are always wrong: a **comma alone** (a comma splice) and **no mark at all** (a run-on). A period and a semicolon do the same job, so the test never makes you choose between them.

### Worked example

> Marine biologist Ilse Brandt tagged forty reef sharks near a remote atoll in ______ animals returned to the same lagoon every night for two years, a pattern no earlier survey had recorded.

*Which choice completes the text so that it conforms to the conventions of Standard English?*

- 2019, the
- 2019 the
- 2019. The
- 2019 and the

**Left:** *Brandt tagged forty reef sharks... in 2019.* Subject *Brandt*, verb *tagged*: complete. **Right:** *The animals returned...* Subject *animals*, verb *returned*: complete.

Two complete clauses, so the join must come from the table. Only **2019. The** does.

- *2019, the* is a comma splice.
- *2019 the* is a run-on.
- *2019 and the* has a conjunction but no comma, so it is not the third legal join.`
    },
    {
      id: 'bc1-q1',
      type: 'quiz' as const,
      question: `The potter Maria Okafor fires her stoneware in a kiln fueled entirely by ______ process takes three days and requires someone to feed the fire every twenty minutes.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: ['wood, the', 'wood the', 'wood; the', 'wood and, the'],
      correctAnswer: 2,
      explanation: `Both sides can stand alone: "Maria Okafor fires her stoneware in a kiln fueled entirely by wood" and "the process takes three days," so a semicolon is legal. A comma alone makes a comma splice, and no mark at all makes a run-on. "And" needs a comma before it, not after it.`
    },
    {
      id: 'bc1-q2',
      type: 'quiz' as const,
      question: `Unlike most plants of the Chihuahuan Desert, the resurrection plant does not store water in thick leaves or deep ______ lets itself dry out almost completely, curling into a brown knot that can survive for years, and then unfurls within hours of rain.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: ['roots. It', 'roots, it', 'roots it', 'roots and it'],
      correctAnswer: 0,
      explanation: `The left side is complete (subject "the resurrection plant," verb "does not store"), and so is the right side: the pronoun "It" is a subject, with the verbs "lets" and "unfurls." Two complete clauses can be separated by a period. The comma alone is a comma splice, no mark is a run-on, and "and" with no comma before it is not a legal join for two complete clauses.`
    },
    {
      id: 'bc1-conjunction',
      type: 'text' as const,
      content: `### Comma + conjunction: look for a second subject

A comma with *and, but, so, or, yet* joins two complete clauses. Before you pick it, check that the words after the conjunction have their own subject.

| Sentence | After the conjunction | Mark |
|---|---|---|
| The council met on Monday, **and it approved** the budget. | subject *it* + verb | comma |
| The council met on Monday **and approved** the budget. | verb only | none |

In the second sentence one subject does two things. That is one clause, so no mark goes before *and*.

### Three marks that never go with a conjunction

- A semicolon or colon in front of it (*; but*, *: so*). A semicolon joins two clauses without help.
- A comma after it (*but, the*).
- Nothing at all, when a complete clause stands on each side.

### Worked example

> In 1931 the town council voted to pave the market ______ the stallholders objected that carts would slip on wet stone.

- square but,
- square; but
- square, but
- square but

**Left:** *the town council voted to pave the market square*: complete. **Right, after "but":** subject *stallholders*, verb *objected*: complete. Two complete clauses and a conjunction need a comma before the conjunction: **square, but**.

- *square but,* puts the comma on the wrong side.
- *square; but* uses a semicolon and a conjunction for one join.
- *square but* leaves two complete clauses with no mark.

### Same sentence, different right side

> The stallholders signed a petition ______ delivered it to the mayor that evening.

The options are *petition and*, *petition, and*, *petition; and*, *petition. And*. After *and* comes *delivered*: a verb with no subject. The stallholders signed and delivered, so this is one clause. The answer is **petition and**. A semicolon or period would leave *delivered it to the mayor* with no subject.`
    },
    {
      id: 'bc1-q3',
      type: 'quiz' as const,
      question: `The violinist Tomás Rey had memorized the concerto years ______ he still practiced its opening passage for an hour before every performance.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: ['earlier yet', 'earlier, yet', 'earlier; yet,', 'earlier yet,'],
      correctAnswer: 1,
      explanation: `After "yet" comes a complete clause with its own subject and verb ("he still practiced"), and the left side is complete too, so a comma goes before the conjunction. With no mark, two complete clauses run together. A semicolon does not pair with "yet," and a comma after the conjunction is on the wrong side.`
    },
    {
      id: 'bc1-q4',
      type: 'quiz' as const,
      question: `Ecologist Dana Whitfield expected the fire to have wiped out the ground beetles in the burned sections of the pine ______ found, after three summers of counting, nearly as many there as in stands the flames never reached.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: ['forest; but', 'forest. But', 'forest: but', 'forest but'],
      correctAnswer: 3,
      explanation: `After "but" there is no new subject: "found" belongs to "Dana Whitfield," who both expected and found. One subject with two verbs is one clause, so no mark goes before the conjunction. The semicolon and the period each need a complete clause on the right, and "found... nearly as many there" has no subject. A colon is not followed by a conjunction.`
    }
  ]
}
