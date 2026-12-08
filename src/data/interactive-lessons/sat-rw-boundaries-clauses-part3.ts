export const satRwBoundariesClausesPart3Data = {
  topicSlug: 'sat-boundaries-clauses',
  sections: [
    {
      id: 'bc3-subordinate',
      type: 'text' as const,
      content: `# Boundaries: Linking Clauses

**Part 3 of 3 — Subordinate Clauses and Mixed Boundaries**

### A subordinate clause is not complete

Put *because, although, since, while, when, if, unless, after, before, until* or *whereas* in front of a clause and it can no longer stand alone: *Because the rains came late* leaves the reader waiting. That is a **subordinate clause**. It has a subject and a verb, but it must lean on a main clause.

So a period, a semicolon or a colon can never stand between a subordinate clause and its main clause. Each of those marks needs a complete clause on its left.

| Order | Mark | Example |
|---|---|---|
| Subordinate clause first | comma after it | Because the rains came late, the crops failed. |
| Subordinate clause last | usually none | The crops failed because the rains came late. |

### Length does not matter

A subordinate clause can run for thirty words and hold commas of its own. Find the word that opens it, then the subject of the main clause. The comma goes just before that subject.

### Worked example

> When the mill on Carrow Creek shut down in 1924 after decades of supplying flour to farms across three ______ families who had worked there for generations moved to the city within a year.

- counties. The
- counties; the
- counties, the
- counties, and the

**Left:** it opens with *When*, so everything up to the blank is one subordinate clause. Not complete. **Right:** *the families... moved to the city.* Complete; this is the main clause.

Subordinate clause first, then the main clause: **counties, the**.

- *counties. The* leaves the *When* clause as a sentence by itself, which it cannot be.
- *counties; the* needs a complete clause on the left.
- *counties, and the* adds a conjunction, but there is only one main clause, so *and* has nothing to join.`
    },
    {
      id: 'bc3-q1',
      type: 'quiz' as const,
      question: `For centuries, glassmakers on the island of Murano were forbidden to leave the Venetian ______ the government feared that they would carry their trade secrets to rival cities.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: ['Republic. Because', 'Republic; because', 'Republic because', 'Republic: because,'],
      correctAnswer: 2,
      explanation: `"Because the government feared..." is a subordinate clause that follows its main clause, so no mark is needed. A period would leave the "because" clause standing alone as a sentence, and a semicolon needs a complete clause on its right. The colon version also puts a comma between "because" and its own subject.`
    },
    {
      id: 'bc3-q2',
      type: 'quiz' as const,
      question: `Although the telescope's main mirror had been ground to within a fraction of a wavelength of its intended shape, a feat that took the opticians nearly two ______ faint ripple near its edge blurred every image from the first night of observation.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: ['years, a', 'years; a', 'years. A', 'years, but a'],
      correctAnswer: 0,
      explanation: `Everything before the blank belongs to the "Although" clause, including the added phrase "a feat that took the opticians nearly two years," so the left side is not complete and a comma separates it from the main clause. The semicolon and the period both need a complete clause on the left. "But" repeats the contrast that "Although" already makes and leaves the sentence with no main clause.`
    },
    {
      id: 'bc3-mixed',
      type: 'text' as const,
      content: `### The full check

1. Cover the blank. Is the left side complete? Is the right side? Cross out linking words such as *however*, look for *because* and *although* words, and look for a subject after *and* or *but*.
2. Match what you found to a row.

| Left | Right | Legal marks |
|---|---|---|
| complete | complete | period; semicolon; comma + conjunction; colon or dash only if the right side explains the left |
| complete | list or phrase that explains | colon or dash |
| complete | subordinate clause | usually none |
| subordinate clause | complete | comma |
| complete | verb with no subject, after *and* or *but* | none |

### Semicolon or colon between two complete clauses

Both need a complete clause on the left, so the right side decides. Ask what the second clause does.

- It **explains, answers or spells out** the first: colon or dash.
- It **adds, contrasts or moves on**: semicolon.

### Worked example

> The terraces above the village were farmed for six hundred ______ hillside beside them was never cleared at all.

- years: the
- years, the
- years; the
- years the

Both sides are complete. The comma is a splice and no mark is a run-on, so two options are gone.

Now the second clause's job. It does not explain why the terraces were farmed. It sets a different piece of land against them. That is a contrast: **years; the**.

### Same topic, different right side

> Soil scientist Amara Dike noticed something odd about the ______ topsoil was deeper than that of the untouched hillside beside them.

With the options *terraces, their*, *terraces — their*, *terraces their* and *terraces and, their*, the dash wins. The left side promises *something odd*, and the right side says what it was.`
    },
    {
      id: 'bc3-q3',
      type: 'quiz' as const,
      question: `For years, conservators could not say why the paintings in the museum's east gallery faded faster than those elsewhere in the building. A 2018 inspection gave a plain ______ gallery's skylights had never been fitted with ultraviolet filters.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: ['answer, the', 'answer — the', 'answer the', 'answer and, the'],
      correctAnswer: 1,
      explanation: `"A 2018 inspection gave a plain answer" is complete, and the clause after the blank states what the answer was, so a single dash (used like a colon) is correct. A comma alone between two complete clauses is a comma splice, and no mark is a run-on. "And" would need a comma before it, not after, and the second clause is an explanation, not an added event.`
    },
    {
      id: 'bc3-q4',
      type: 'quiz' as const,
      question: `Although the estuary's oyster reefs once filtered the entire bay every few days, fewer than a tenth of them ______ water now stays cloudy all summer, and the eelgrass that depends on sunlight has thinned.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: ['remain, consequently, the', 'remain consequently the', 'remain, consequently the', 'remain; consequently, the'],
      correctAnswer: 3,
      explanation: `The left side opens with "Although," but it already contains its main clause ("fewer than a tenth of them remain"), so it is complete; the right side ("the water now stays cloudy...") is complete too. "Consequently" is a linking word and cannot join them, so a semicolon goes before it and a comma after. Both comma versions are comma splices, and the version with no marks is a run-on.`
    }
  ]
}
