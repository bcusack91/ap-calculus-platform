export const actSciPacingPart2Data = {
  topicSlug: 'act-science-pacing-strategy-act',
  sections: [
    {
      id: 'sps2-vocab',
      type: 'text' as const,
      content: `# Science Strategy & Pacing

**Part 2 of 3 — Strange Words and Opposing Views**

### Unfamiliar words are labels

Science passages are full of names you have never seen: an enzyme, a mineral, a species. You do not need to know them. Treat each one as a **label** on a row or a line, the way you would treat "Sample 3".

1. Do not stop to puzzle out the word. Swap it for a short tag if that helps ("the enzyme").
2. Find what was **changed** and what was **measured**. That is the whole story.
3. Answer from the numbers. A choice that needs a fact the passage never gives is wrong, however scientific it sounds.

If the passage defines a term, use that definition exactly as written.

### Worked example

> The enzyme subtilisin breaks down the protein casein. Researchers measured the mass of casein hydrolyzed in 10 minutes at four pH values.

| pH | Casein hydrolyzed (mg) |
|---|---|
| 5 | 6 |
| 7 | 15 |
| 9 | 28 |
| 11 | 12 |

Which statement is supported by the table?

- Subtilisin is destroyed completely at pH 11.
- Subtilisin hydrolyzed the most casein at pH 9.
- Subtilisin works best at human body temperature.
- Subtilisin hydrolyzed more casein at pH 5 than at pH 7.

Translate the passage: something broke down some amount of stuff at each pH. The largest amount, 28 mg, is in the pH 9 row, so the second choice is correct.

"Destroyed completely" fails: 12 mg was still hydrolyzed at pH 11. Temperature is never mentioned, so the third choice needs an outside fact. The last choice reverses the table (6 is less than 15).

### The trap

Picking the choice that sounds most like a textbook. Most questions are answered by the passage alone, and a choice the data cannot back up is wrong even when it is true in real life.`
    },
    {
      id: 'sps2-q1',
      type: 'quiz' as const,
      question: `The cyanobacterium Anabaena fixes nitrogen in specialized cells called heterocysts. Researchers grew Anabaena filaments in media with different nitrate concentrations and counted the heterocysts.

| Nitrate concentration (mM) | Heterocysts per 100 cells |
|---|---|
| 0 | 9 |
| 1 | 6 |
| 5 | 2 |
| 10 | 0 |

Based on the table, as the nitrate concentration increased, the number of heterocysts per 100 cells:`,
      options: [`increased only.`, `increased, then decreased.`, `remained constant.`, `decreased only.`],
      correctAnswer: 3,
      explanation: `Treat "heterocysts" as a label for the thing counted. Reading down the column, the count goes 9, 6, 2, 0 while nitrate goes up, so it decreased only. "Increased only" reads the nitrate column instead of the count. No value rises before it falls, and the four counts are clearly not the same.`
    },
    {
      id: 'sps2-q2',
      type: 'quiz' as const,
      question: `A sample of a newly described mineral, velsite, was heated in steps, and its mass was recorded at each temperature.

| Temperature (°C) | Mass of sample (g) |
|---|---|
| 100 | 5.00 |
| 200 | 5.00 |
| 300 | 4.40 |
| 400 | 4.40 |

Which statement is supported by the table?`,
      options: [
        `Velsite lost mass between 200°C and 300°C.`,
        `Velsite melts when it is heated to 300°C.`,
        `Velsite is a harder mineral than quartz.`,
        `Velsite lost mass at every heating step.`
      ],
      correctAnswer: 0,
      explanation: `You do not need to know what velsite is. The mass column reads 5.00, 5.00, 4.40, 4.40, so the only drop is between 200°C and 300°C. Melting and hardness are never measured, so those two choices need facts the passage does not give. "At every step" fails because the mass did not change from 100°C to 200°C or from 300°C to 400°C.`
    },
    {
      id: 'sps2-views',
      type: 'text' as const,
      content: `### Conflicting viewpoints: read all of it

One kind of passage has no data hunt. Two or more scientists or students explain the same observation in paragraphs. Questions first fails here, because every question depends on exactly what each view claims. Read the whole passage before any question.

1. Read the opening: the **observation** that everyone accepts.
2. After each view, jot three to five words: its **cause** and its **prediction**.
3. Notice where the views agree and where they split.

### Worked example

> In Lake Orrin, the number of mayfly larvae fell sharply between 2010 and 2020.
>
> **Student 1:** Trout were released into the lake in 2011. Trout eat mayfly larvae, so the trout caused the decline. Larvae should remain common in nearby lakes that have no trout.
>
> **Student 2:** Trout eat few larvae. Road salt has washed into the lake since 2009, and salty water kills mayfly eggs. Larvae should be scarce in any salty lake, with or without trout.

Notes: Student 1, trout eat them, fine where no trout. Student 2, salt kills eggs, scarce wherever salty.

A nearby lake has no trout, salty water and very few mayfly larvae. This finding supports the explanation of:

- Student 1 only.
- Student 2 only.
- both students.
- neither student.

Test each prediction. Student 1 said larvae stay common where there are no trout: this lake contradicts that. Student 2 said larvae are scarce in any salty lake: this lake matches. The answer is **Student 2 only**.

Both predictions sit in the last sentence of each view. A reader who skimmed only the opening sentences could not answer.

### The trap

Swapping the views. A wrong choice often states one student's idea correctly and pins it on the other. Check the name against your notes.`
    },
    {
      id: 'sps2-q3',
      type: 'quiz' as const,
      question: `A hiker sealed an empty plastic bottle at the top of a mountain. At the bottom of the mountain, the sides of the bottle had caved in.

Student 1: Air pressure is greater at the bottom of a mountain than at the top. The outside air pressed harder on the bottle and squeezed it. No air entered or left the bottle.

Student 2: The cap did not seal fully, and some air leaked out on the way down. With less air inside, the sides caved in. The outside air pressure was the same at the top and at the bottom.

Which finding would support Student 1's explanation and weaken Student 2's?`,
      options: [
        `A gauge read the same air pressure at the top and the bottom.`,
        `The sealed bottle had less mass at the bottom than at the top.`,
        `The sealed bottle had the same mass at the top and the bottom.`,
        `The bottle was made of plastic thin enough to bend easily.`
      ],
      correctAnswer: 2,
      explanation: `Notes: Student 1, outside pressure rose and no air left; Student 2, air leaked out and pressure stayed the same. An unchanged mass means no air left the bottle, which matches Student 1 and contradicts Student 2's leak. Less mass at the bottom and equal pressure readings would both support Student 2 instead. Thin plastic fits either view, so it supports neither over the other.`
    },
    {
      id: 'sps2-q4',
      type: 'quiz' as const,
      question: `The soil on Kell Hill has grown thinner over the past fifty years.

Scientist 1: Heavy summer rain runs down the slope and carries soil with it. The loss is greatest on bare ground, because plant roots hold soil in place.

Scientist 2: Rain soaks into the hill and moves little soil. Strong winter winds lift dry, fine soil and blow it away. Plant cover shields the soil from the wind, so bare ground loses the most.

Scientist 1 and Scientist 2 would most likely agree that:`,
      options: [
        `most of the soil is lost during the summer.`,
        `bare ground loses more soil than planted ground.`,
        `wind removes more soil than rain does.`,
        `rain soaks in and moves little soil.`
      ],
      correctAnswer: 1,
      explanation: `The agreement is in the last sentence of each view: Scientist 1 says the loss is greatest on bare ground, and Scientist 2 says bare ground loses the most. Summer loss is Scientist 1's claim only, since Scientist 2 blames winter winds. The claims about wind and about rain soaking in belong to Scientist 2 only, and Scientist 1 says the opposite.`
    }
  ]
}
