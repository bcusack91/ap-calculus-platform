export const satRwTransitionsPart3Data = {
  topicSlug: 'sat-transitions',
  sections: [
    {
      id: 'tr3-intro',
      type: 'text' as const,
      content: `# Transitions

**Part 3 of 3 — Restatement, Emphasis, and Other Precise Transitions**

### Four Ways to Continue in the Same Direction

Start from one sentence: "The 1925 expedition was poorly supplied."

| Transition | Job | A sentence that keeps the promise |
|---|---|---|
| **In other words, / That is,** | **Restate**: the same idea in plainer words, no new fact | "…it set out without enough food or equipment." |
| **Indeed, / In fact,** | **Emphasize**: the claim pushed further by a stronger fact | "…it ran out of food before reaching its first camp." |
| **Specifically,** | **Specify**: the exact detail behind a vague phrase | "…it carried food for ten of the thirty days planned." |
| **For instance,** | **Give an example**: one case out of several | "…it had no spare tent poles." |

### Worked Example: Restatement

> Biologists describe the three-toed sloth as an obligate folivore. ______ the animal eats almost nothing but leaves and cannot stay healthy on any other diet.
>
> Which choice completes the text with the most logical transition?
>
> For instance, · Indeed, · In other words, · Nevertheless,

**In your own words:** a technical term, then what the term means. No new fact.

- **In other words,** is correct: the same idea in plain language.
- **For instance,** fails: sentence two is the whole claim again, not one case of it.
- **Indeed,** fails: it promises something stronger, and sentence two only equals sentence one.
- **Nevertheless,** fails: nothing pushes against the first sentence.

The test: could an equals sign go between the two sentences? If the second goes *beyond* the first, choose "indeed" or "in fact."

### Worked Example: Emphasis

> The glassmaker's early pieces sold poorly. ______ in her first three years she sold only eleven, most of them to relatives.
>
> In other words, · Indeed, · However, · Likewise,

"Only eleven, most of them to relatives" goes *beyond* "sold poorly," so **Indeed,** is correct. **In other words,** fails the equals-sign test because the second sentence adds new facts. Had the first sentence said "sold poorly in one market" and the second named the market, the answer would be **Specifically,**: the exact detail behind a vague phrase.`
    },
    {
      id: 'tr3-q1',
      type: 'quiz' as const,
      question: `The poet's later work is often described as elliptical. ______ it leaves out steps that a reader expects, moving from one image to the next without explaining the connection between them.

Which choice completes the text with the most logical transition?`,
      options: ['However,', 'That is,', 'In addition,', 'As a result,'],
      correctAnswer: 1,
      explanation: `The second sentence explains what "elliptical" means, so it restates the first in plainer words: "That is" fits. "In addition" promises a separate point, but leaving out steps is the same point made clear. Nothing contrasts with the first sentence ("However"), and being called elliptical does not cause the poems to skip steps ("As a result").`
    },
    {
      id: 'tr3-q2',
      type: 'quiz' as const,
      question: `When the town's first public library opened in 1904, skeptics on the council doubted that a farming community would have much use for it. The doubts proved unfounded. ______ within a year, residents had borrowed more books than the library owned, the average volume having gone out several times.

Which choice completes the text with the most logical transition?`,
      options: ['Nevertheless,', 'Instead,', 'Likewise,', 'Indeed,'],
      correctAnswer: 3,
      explanation: `The blank links the last two sentences. The doubts were unfounded, and the borrowing figures push that claim further with a striking fact, so "Indeed" fits. "Nevertheless" is tempting because the text opens with skeptics, but the sentence just before the blank already sides against them. "Instead" would need that sentence to deny something that the last one replaces, and "Likewise" needs a second, parallel subject.`
    },
    {
      id: 'tr3-precise',
      type: 'text' as const,
      content: `## Conceding, Following, and Reading Literally

### Concession Words Point Two Ways

- **Admittedly, / Granted,** introduce a point *against* what was just said. The writer gives ground.
- **Still, / Nevertheless,** come *after* such a point. The writer holds firm.

Ask where the weakness sits. After the blank: "admittedly." Before the blank: "still."

### Worked Example: Concession

> Electric ferries are quieter than diesel ones and release no exhaust in the harbor. ______ their batteries limit them to short crossings, and the charging equipment at each dock is costly to install.
>
> Which choice completes the text with the most logical transition?
>
> Consequently, · Subsequently, · Admittedly, · Similarly,

**In your own words:** praise for electric ferries, then two drawbacks of the same ferries.

- **Admittedly,** is correct: the writer concedes a weakness.
- **Consequently,** fails: being quiet does not cause short range.
- **Subsequently,** fails: no later event.
- **Similarly,** fails: same subject, opposite direction.

### Subsequently vs. Consequently

**Subsequently** means *later in time* and claims no cause. **Consequently** means *as a result*.

- "The bridge opened in 1931. *Subsequently*, a second deck was added."
- "The bridge cut the crossing to five minutes. *Consequently*, the ferry service closed."

Ask: did the first event *make* the second happen, or did the second only come after it?

### Less Common Transitions

Read an unfamiliar transition literally.

| Transition | What it promises |
|---|---|
| After all, | the reason the previous statement is fair |
| Sure enough, | what was predicted then happened |
| If so, | what follows if the previous suggestion is right |
| In those cases, / Today, / Ultimately, | the situation or time that applies |
| At best, / On balance, | a limited or weighed-up judgment |`
    },
    {
      id: 'tr3-q3',
      type: 'quiz' as const,
      question: `The island's lighthouse was built in 1848 to guide whaling ships into the harbor. ______ it was sold to the town, which now runs it as a small museum of local history.

Which choice completes the text with the most logical transition?`,
      options: ['Subsequently,', 'Consequently,', 'Similarly,', 'That is,'],
      correctAnswer: 0,
      explanation: `The sale came later than the building of the lighthouse, and nothing in the text says that one led to the other, so the time word "Subsequently" fits. "Consequently" would claim that building a lighthouse for whaling ships caused its sale. "That is" would make the sale a restatement of the building, and "Similarly" needs a second, parallel subject.`
    },
    {
      id: 'tr3-q4',
      type: 'quiz' as const,
      question: `The translation published in 1998 remains the most readable English version of the epic, and it is the one most often assigned in schools. ______ it takes liberties with the original, compressing several long speeches and dropping a number of repeated phrases.

Which choice completes the text with the most logical transition?`,
      options: ['Therefore,', 'Likewise,', 'Granted,', 'Subsequently,'],
      correctAnswer: 2,
      explanation: `The first sentence praises the translation, and the second admits a weakness in it, so the writer is giving ground: "Granted" fits. "Therefore" would make the liberties a result of the translation's being readable and widely assigned. "Likewise" needs a second subject that resembles the first, and "Subsequently" needs a later event, but the liberties are a feature of the translation itself.`
    }
  ]
};
