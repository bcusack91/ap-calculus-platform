export const actSciResearchPart1Data = {
  topicSlug: 'act-science-research-summaries-act',
  sections: [
    {
      id: 'srs1-except',
      type: 'text' as const,
      content: `# Research Summaries

**Part 1 of 3 — How the Experiments Differ**

A **Research Summaries** passage describes two or three experiments on one question, each with a short procedure and a table or graph. These passages make up a large share of the Science section (which is optional on the Enhanced ACT). The experiments differ in one planned way, and the questions test whether you saw how.

### The "except" sentence

Experiment 1 gets the full procedure. Later experiments are usually described by what changed:

> "The procedure of Experiment 1 was repeated, except that..."

That sentence tells you what is **newly varied**, what is now **fixed** (and at what value), and that everything else stayed as it was in Experiment 1.

Next to each experiment, write a **one-line map**: what changes and what is fixed.

### Worked example

> Experiment 1: Students mixed 2 g of yeast into each of three balls of dough, kept the balls at 20°C, 30°C or 40°C, and measured how far each rose in 1 hour.
>
> Experiment 2: The procedure of Experiment 1 was repeated, except that every ball was kept at 30°C and the mass of yeast was 1 g, 2 g or 4 g.

How did Experiment 2 differ from Experiment 1?

**Map:** E1: temperature varies, yeast 2 g. E2: yeast varies, temperature 30°C.

So in Experiment 2 the mass of yeast was varied and the temperature was held constant: the reverse of Experiment 1. The rise was measured in both.

### The traps

- A choice that describes **Experiment 1** correctly. Check which experiment the stem names.
- A choice that says the **measured result** (the rise) "was varied". Researchers set the conditions and only record the result.`
    },
    {
      id: 'srs1-q1',
      type: 'quiz' as const,
      question: `Experiment 1: Students wound 20, 40 or 60 turns of wire around an iron nail, connected the wire to one 1.5 V battery, and counted how many paper clips the nail lifted.

Experiment 2: The procedure of Experiment 1 was repeated, except that every nail had 40 turns of wire and the wire was connected to 1, 2 or 3 batteries.

Which of the following best describes how Experiment 2 differed from Experiment 1?`,
      options: [
        `The number of turns was varied, and one battery was used in every trial.`,
        `The number of paper clips was varied, and 40 turns were used in every trial.`,
        `The number of batteries was varied, and 40 turns were used in every trial.`,
        `The number of batteries and the number of turns were both varied together.`
      ],
      correctAnswer: 2,
      explanation: `The "except" sentence fixes the turns at 40 and changes the number of batteries. Varying the turns with one battery describes Experiment 1, not Experiment 2. The paper clips lifted were the result that was counted, not a condition the students set, and no trial changed turns and batteries together.`
    },
    {
      id: 'srs1-q2',
      type: 'quiz' as const,
      question: `Experiment 1: A 20 g ice cube was placed in 200 mL of water at 10°C, 20°C or 30°C, and the time for the cube to melt completely was recorded.

Experiment 2: The procedure of Experiment 1 was repeated, except that the water was at 20°C in every trial and the ice cube had a mass of 10 g, 20 g or 40 g.

Which quantity had the same value in every trial of both experiments?`,
      options: [
        `The volume of the water`,
        `The mass of the ice cube`,
        `The temperature of the water`,
        `The time for the cube to melt`
      ],
      correctAnswer: 0,
      explanation: `Experiment 2 changed only what its "except" sentence names, so the 200 mL of water from Experiment 1 carried over to every trial. The water temperature was fixed only in Experiment 2 (it varied in Experiment 1), and the cube's mass was fixed only in Experiment 1. The melting time is the result that was measured, so it changed from trial to trial.`
    },
    {
      id: 'srs1-which',
      type: 'text' as const,
      content: `### Start from the question

Do not study every table first. Each question points to the experiment you need.

1. If the stem **names** an experiment ("Based on the results of Experiment 2"), go straight to it.
2. If it names only a **condition** ("as the mass of yeast increased"), find the experiment in which that condition was **varied**. Your one-line map tells you.
3. Read that table from top to bottom, then answer.

### One experiment, one question

An experiment can only answer a question about the condition it varied. Experiment 1 kept the yeast at 2 g, so it says nothing about what more yeast does.

### Worked example

| Experiment 1 (2 g yeast) | Rise (cm) | Experiment 2 (30°C) | Rise (cm) |
|---|---|---|---|
| 20°C | 2.0 | 1 g yeast | 2.5 |
| 30°C | 4.5 | 2 g yeast | 4.5 |
| 40°C | 3.0 | 4 g yeast | 6.0 |

A student claims that dough always rises farther when it is kept warmer. Do the results support this claim?

- Yes; in Experiment 2 the rise increased from 2.5 cm to 6.0 cm.
- Yes; in Experiment 1 the rise increased from 2.0 cm to 4.5 cm.
- No; in Experiment 1 the rise decreased from 4.5 cm to 3.0 cm.
- No; in Experiment 2 the rise decreased from 6.0 cm to 2.5 cm.

1. The claim is about temperature, so use Experiment 1.
2. Read the whole column: 2.0, 4.5, 3.0. The rise went up and then came down.
3. "Always" fails. The answer is No, with the reason from Experiment 1: the fall from 4.5 cm to 3.0 cm.

### The traps

- **True numbers from the wrong experiment.** The first choice quotes Experiment 2, where the yeast changed and the temperature did not.
- **Part of the trend.** The second choice stops at 30°C and ignores the last row.
- **A false reason.** The last choice reads the Experiment 2 table backward. Check the reason even when its Yes or No is right.`
    },
    {
      id: 'srs1-q3',
      type: 'quiz' as const,
      question: `Students tested how much water a strip of paper towel soaked up in 30 seconds.

Experiment 1 (strips 4 cm wide, water at 25°C): strips of Brands X, Y and Z soaked up 6 mL, 9 mL and 5 mL.

Experiment 2 (Brand Y, water at 25°C): strips 2 cm, 4 cm and 8 cm wide soaked up 4.5 mL, 9 mL and 18 mL.

Experiment 3 (Brand Y, strips 4 cm wide): strips dipped in water at 10°C, 25°C and 40°C soaked up 8 mL, 9 mL and 10 mL.

A student wants to know whether a wider strip soaks up more water. The results of which experiment should the student use?`,
      options: [
        `Experiment 1 only`,
        `Experiment 2 only`,
        `Experiment 3 only`,
        `Experiments 1 and 3 only`
      ],
      correctAnswer: 1,
      explanation: `Strip width was varied only in Experiment 2, where the amount soaked up rose from 4.5 mL to 18 mL as the width went from 2 cm to 8 cm. Experiment 1 changed the brand and Experiment 3 changed the water temperature, and both kept every strip 4 cm wide, so neither one can show what width does.`
    },
    {
      id: 'srs1-q4',
      type: 'quiz' as const,
      question: `Students counted how many times per minute a goldfish opened its gill covers.

| Experiment 1 (medium light) | Gill beats per minute |
|---|---|
| Water at 10°C | 30 |
| Water at 15°C | 45 |
| Water at 20°C | 60 |
| Water at 25°C | 75 |

| Experiment 2 (water at 20°C) | Gill beats per minute |
|---|---|
| Dim light | 60 |
| Medium light | 61 |
| Bright light | 60 |

A student predicts that a goldfish's gill rate depends on how brightly its tank is lit. Do the results support this prediction?`,
      options: [
        `Yes; in Experiment 1 the gill rate rose from 30 to 75 beats per minute.`,
        `Yes; in Experiment 2 the gill rate was highest under the bright light.`,
        `No; in Experiment 1 the gill rate fell as the water was made warmer.`,
        `No; in Experiment 2 the gill rate stayed within 1 beat per minute of 60.`
      ],
      correctAnswer: 3,
      explanation: `Light was varied in Experiment 2, and the rate barely moved (60, 61, 60), so the prediction is not supported. The rise from 30 to 75 is real, but it comes from Experiment 1, where the water temperature changed and the light did not. The other two choices misread the tables: the rate under bright light was 60, not the highest, and in Experiment 1 the rate rose with warmer water.`
    }
  ]
}
