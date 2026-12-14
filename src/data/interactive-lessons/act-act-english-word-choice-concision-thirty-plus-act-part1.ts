export const lessonData = {
  topicSlug: 'act-english-word-choice-concision-thirty-plus-act',
  sections: [
    {
      id: 'ewct1-hidden',
      type: 'text' as const,
      content: `# Word Choice & Concision: 30+

**Part 1 of 3 — Redundancy You Have to Hunt For**

Reminder: when the choices mean the same thing, the shortest one that is grammatical and keeps the meaning wins. The hard items hide the repeat so that the long choices look like they add something.

### Where the first copy hides

- **In the sentence before.** The earlier sentence gives a date, a duration or a reason, and the bracket restates it in new words.
- **In an opening modifier.** A phrase at the start of the sentence already says what the bracket says at the end.
- **After the brackets.** *The [yearly] festival, held every summer* repeats itself across the bracket edge.

The disguise is a **paraphrase**: *three summers* comes back as *several seasons*, *self-taught* comes back as *no formal schooling*. Same fact, new words.

### Worked hard example

> The painter Rosa Ilic spent three full summers on the Hollis Street mural. [Having devoted several seasons to the project, she] signed it in the lower corner in 2019.

- NO CHANGE
- After three years of steady work on it, she
- She
- Once the long project was finally complete, she

**Read the sentence before.** It gives the duration: three summers.

**Test each long choice.** "Several seasons" and "three years of steady work" both restate the duration. "Once the long project was finally complete" adds only that the work ended, which signing it already implies.

**Answer: She.** The trap is "three years," which looks like a new fact; it is the three summers again, and wrongly converted.

### The trap

Strong students read only the bracketed sentence and judge each choice on its own. A choice can be well written and still be redundant. Before choosing, name the fact each choice adds and look for it in the earlier sentence and in the opening phrase.`,
    },
    {
      id: 'ewct1-q1',
      type: 'quiz' as const,
      question: `The ferry between Port Alden and Mira Island makes its last crossing of the day at 9 p.m. [Since no boat leaves the harbor after nine at night, travelers] who miss it must wait until morning.

Which choice is the most effective?`,
      options: [
        `NO CHANGE`,
        `Because the final ferry has gone by then, travelers`,
        `Travelers`,
        `With no later crossings on the schedule, travelers`,
      ],
      correctAnswer: 2,
      explanation: `The first sentence already says the last crossing is at 9 p.m., so any phrase saying that nothing leaves later repeats it. The original and "With no later crossings on the schedule" both restate that fact in new words. "Because the final ferry has gone by then" does the same, so the single word "Travelers" is the most effective.`,
    },
    {
      id: 'ewct1-q2',
      type: 'quiz' as const,
      question: `Raised on a sheep farm and handling flocks since early childhood, Tomasz Wren could shear a ewe in under two minutes [because he had grown up working with sheep].

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `thanks to a youth spent among livestock`,
        `having learned the trade as a young boy`,
        `DELETE the bracketed portion`,
      ],
      correctAnswer: 3,
      explanation: `The opening phrase already tells the reader that Tomasz grew up on a sheep farm handling flocks, so the bracketed reason repeats it. "A youth spent among livestock" and "learned the trade as a young boy" are paraphrases of the same fact. Deleting the portion leaves a complete sentence that loses nothing.`,
    },
    {
      id: 'ewct1-limits',
      type: 'text' as const,
      content: `### When the shortest choice is wrong

On hard items the shortest choice is often the bait. It fails in one of three ways.

| Failure | What happens |
|------|------|
| Broken grammar | the sentence loses its verb or becomes a fragment |
| Lost meaning | a small word that matters disappears: *only, not, almost, before* |
| Lost link | DELETE removes the word that joins two clauses |

NO CHANGE is right about one time in five. When the original is already lean, every other choice is either padding or a broken cut.

### Worked hard example

> Desert tortoises spend most of the year underground, [emerging only after] spring rains bring up the plants they eat.

- NO CHANGE
- and they come out only at the time after
- emerging
- which they leave only when it is after

**Shortest first, then reread.** "Emerging spring rains bring up the plants" has no link between the two ideas; the sentence breaks.

**Look at the padding.** "At the time after" and "when it is after" stretch the single word *after*.

**Answer: NO CHANGE.** Notice also that "emerging after" alone would be grammatical, but cutting *only* changes the meaning: the point is that they wait for the rains.

### The fast check

Read the full sentence with the shortest choice in it. If it works and the meaning is the same, take it. If not, move to the next shortest. That order finds the answer in two reads.

### The trap

Strong students learn that short wins, then stop reading the sentence. The ACT writes the shortest choice to fail on the second half of the sentence, after the brackets.`,
    },
    {
      id: 'ewct1-q3',
      type: 'quiz' as const,
      question: `Sea otters often float on their backs while they eat, [using their chests as] tables for cracking open clams.

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `and this is a habit in which they use their chests as`,
        `using`,
        `a habit that gives them the ability to use their chests as`,
      ],
      correctAnswer: 0,
      explanation: `The original is already lean and says exactly what the otters use. "Using tables for cracking open clams" is grammatical but loses the key fact that the tables are their chests. The "this is a habit in which" and "gives them the ability to" choices pad the same meaning with extra words.`,
    },
    {
      id: 'ewct1-q4',
      type: 'quiz' as const,
      question: `The hiking club called off Saturday's climb [owing to the fact that, because of the forecast,] heavy snow was expected on the ridge.

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `because`,
        `since, due to the forecast,`,
        `DELETE the bracketed portion`,
      ],
      correctAnswer: 1,
      explanation: `"Owing to the fact that" means "because," and "heavy snow was expected" already implies a forecast, so "because" keeps the full meaning. Deleting the portion joins two clauses with no link, which breaks the sentence. "Since, due to the forecast," still repeats the forecast idea that the original also repeats.`,
    },
  ],
}
