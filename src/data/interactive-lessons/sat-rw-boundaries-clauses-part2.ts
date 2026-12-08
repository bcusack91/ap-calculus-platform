export const satRwBoundariesClausesPart2Data = {
  topicSlug: 'sat-boundaries-clauses',
  sections: [
    {
      id: 'bc2-colon',
      type: 'text' as const,
      content: `# Boundaries: Linking Clauses

**Part 2 of 3 — Colons, Dashes and Linking Words**

### The colon: one test on the left, one job on the right

**Left of a colon** there must be a complete clause. **Right of a colon** comes whatever spells out or explains what the left side just said: a list, a single phrase, or a whole clause. A **single dash** at the same spot follows the same two rules, so treat it as a colon.

| Mark | Left side must be | Right side must be |
|---|---|---|
| Period, semicolon | complete clause | complete clause |
| Colon, single dash | complete clause | a list, phrase or clause that explains the left side |

Two results follow.

- If the right side is a list or a phrase, the period and the semicolon are out.
- If the left side is not complete, the colon and the dash are out. *The three finalists were: Ortiz, Bell and Nakamura* is wrong because *The three finalists were* stops in the middle of its thought.

A colon does not mean "and" or "but." If the right side adds a new fact or a contrast instead of explaining, the colon is wrong.

### Worked example

> The 1890 expedition returned to the museum with three kinds of ______ ferns, beetles pinned in cork-lined boxes, and nearly two hundred watercolor sketches of orchids.

- material; pressed
- material: pressed
- material. Pressed
- material, pressed

**Left:** *The 1890 expedition returned... with three kinds of material.* Complete. **Right:** a list with no verb. It names the three kinds of material.

Complete clause, then a list that spells it out: **material: pressed**.

- *material; pressed* and *material. Pressed* need a complete clause on the right, and a list is not one.
- *material, pressed* turns the introduction into one more comma in a row of commas, so the reader cannot tell where the list starts.`
    },
    {
      id: 'bc2-q1',
      type: 'quiz' as const,
      question: `For decades, historians could not explain how the small port of Vennholm paid for its enormous cathedral. Ledgers found in 2011 finally revealed the source of the ______ tax on every barrel of herring that left the harbor.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: ['money: a', 'money; a', 'money. A', 'money a'],
      correctAnswer: 0,
      explanation: `The left side is a complete clause, and the right side is a phrase with no verb of its own that says what the source was, which is the colon's job. A semicolon and a period both need a complete clause on the right, and "a tax on every barrel of herring that left the harbor" is not one. With no mark, "the money a tax" runs the explanation into the clause.`
    },
    {
      id: 'bc2-q2',
      type: 'quiz' as const,
      question: `The instruments that composer Leila Haddad wrote for most often in her final decade ______ cello, the bass clarinet, and a set of tuned glass bowls she had built herself.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: ['were: the', 'were the', 'were, the', 'were — the'],
      correctAnswer: 1,
      explanation: `"The instruments that composer Leila Haddad wrote for most often in her final decade were" is not a complete clause: it stops at the verb, and the list is needed to finish it. A colon or a single dash needs a complete clause on the left, so both are wrong even though a list follows. A comma would also cut the verb off from the words that complete it.`
    },
    {
      id: 'bc2-linking',
      type: 'text' as const,
      content: `### Linking words are not conjunctions

*However, therefore, moreover, instead, consequently, for example, by contrast*: these words show how two ideas relate, but they cannot join two clauses. A comma plus *however* between two complete clauses is still a comma splice.

### The test: take the linking word out

Cross out the linking word and count the complete clauses on each side of the blank.

| What is left | Punctuation | Example |
|---|---|---|
| Two complete clauses | semicolon or period before the word, comma after it | The first trial failed; however, the second succeeded. |
| One clause, with the word in the middle of it | comma before and comma after | The second trial, however, succeeded. |

### Worked example

> Early printers assumed that readers wanted books to look like ______ the first printed pages imitated handwriting, complete with initials painted in by hand.

- manuscripts, therefore,
- manuscripts therefore
- manuscripts, therefore
- manuscripts; therefore,

Cross out *therefore*. **Left:** *Early printers assumed... manuscripts.* Complete. **Right:** *the first printed pages imitated handwriting.* Complete. Two clauses, so a semicolon goes before the linking word and a comma after it: **manuscripts; therefore,**.

- *manuscripts, therefore,* is the common trap: two complete clauses with only commas between them. A comma splice.
- *manuscripts therefore* and *manuscripts, therefore* give even less.

### When the linking word comes late

> The oldest bell in the tower is cracked ______ newer bells, however, still ring every hour.

The options are *cracked, the*, *cracked; the*, *cracked the*, *cracked: the*. Here *however* sits inside the second clause, between commas. It joins nothing. Cross it out: *The oldest bell in the tower is cracked* and *the newer bells still ring every hour* are two complete clauses, so the blank needs **cracked; the**. The colon fails because the second clause is a contrast, not an explanation.`
    },
    {
      id: 'bc2-q3',
      type: 'quiz' as const,
      question: `Most of the canal's backers expected it to carry coal from the mines to the coast. The cargo that filled the first ______ was ice, cut from northern lakes and bound for city kitchens.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: ['barges; however,', 'barges however', 'barges, however;', 'barges, however,'],
      correctAnswer: 3,
      explanation: `Take "however" out: "The cargo that filled the first barges was ice" is one clause, so the linking word sits in the middle of it and takes a comma on each side. A semicolon on either side would need a complete clause on both sides, and neither "The cargo that filled the first barges" nor "was ice" is one. With no commas, the interrupting word is not marked off.`
    },
    {
      id: 'bc2-q4',
      type: 'quiz' as const,
      question: `The archive's oldest maps were drawn on vellum and have survived four centuries in good ______ later maps, by contrast, were printed on cheap acidic paper and are already crumbling.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: ['condition, the', 'condition: the', 'condition; the', 'condition the'],
      correctAnswer: 2,
      explanation: `"By contrast" sits inside the second clause and joins nothing; with it removed, a complete clause stands on each side of the blank, so a semicolon is needed. The comma alone is a comma splice, and no mark is a run-on. The colon is wrong because the second clause sets up a contrast and does not explain the first.`
    }
  ]
}
