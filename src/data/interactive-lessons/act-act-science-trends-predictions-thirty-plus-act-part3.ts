export const lessonData = {
  topicSlug: 'act-science-trends-predictions-thirty-plus-act',
  sections: [
    {
      id: 'strt3-trials',
      type: 'text' as const,
      content: `# Trends, Interpolation & Extrapolation: 30+

**Part 3 of 3 — Hard New Trials and Graph Matching**

Reminder: use only the trials whose other conditions match, and predict before reading the choices.

### New trials that change two things

When no tested trial matches the new one:

1. Start from the tested trial **closest** to the new one.
2. Change one variable at a time. For each, find the trials where **only that variable** changed and read its direction.
3. If both changes push the same way, the result lies **beyond** the starting trial. If they push opposite ways, it lies **between** two trials that each match one condition.

### Worked example

| Trial | Coils of wire | Current (A) | Magnetic field (mT) |
|---|---|---|---|
| 1 | 50 | 1 | 2 |
| 2 | 100 | 1 | 4 |
| 3 | 200 | 1 | 8 |
| 4 | 200 | 2 | 16 |
| 5 | 200 | 3 | 24 |

If an electromagnet with 400 coils and a current of 4 A were tested, the field would most likely be:

Start at Trial 5 (200 coils, 3 A, 24 mT). Trials 1 to 3 show that more coils give a stronger field. Trials 3 to 5 show that more current gives a stronger field. Both changes push up, so the field is **greater than 24 mT**.

Traps: "exactly 24 mT" copies the closest trial without changing anything, and "between 16 and 24 mT" interpolates the current column although 4 A is beyond every current tested.

### Where the result crosses zero

"No change in mass," "neither grew nor shrank," "the same as the control": turn the words into a number (0, or the control's value). Find the two rows where the result passes that number, then interpolate x between them. If the change is +9 at 1 g and −3 at 2 g, zero is 9/12 = 3/4 of the way from 1 to 2, at 1.75 g. Answering with an x-value of 0 confuses "no salt" with "no change."`,
    },
    {
      id: 'strt3-q1',
      type: 'quiz' as const,
      question: `A student rolled a ball off the edge of a table and measured how far from the table it landed.

| Trial | Table height (cm) | Launch speed (m/s) | Landing distance (cm) |
|---|---|---|---|
| 1 | 50 | 1.0 | 32 |
| 2 | 50 | 2.0 | 64 |
| 3 | 50 | 3.0 | 96 |
| 4 | 80 | 3.0 | 121 |
| 5 | 125 | 3.0 | 151 |

If a sixth trial had been run with a table height of 160 cm and a launch speed of 4.0 m/s, the landing distance would most likely have been:`,
      options: [`less than 96 cm`, `between 96 cm and 151 cm`, `exactly 151 cm`, `greater than 151 cm`],
      correctAnswer: 3,
      explanation: `Start from Trial 5 (125 cm, 3.0 m/s, 151 cm). Trials 1 to 3 show that a faster launch lands farther, and Trials 3 to 5 show that a taller table lands farther, so both changes push the distance above 151 cm. "Exactly 151 cm" copies Trial 5 without making either change. "Between 96 cm and 151 cm" interpolates the height column even though 160 cm is taller than any table tested.`,
    },
    {
      id: 'strt3-q2',
      type: 'quiz' as const,
      question: `A bacterial culture was grown with different doses of an antibiotic, and the percent change in the number of bacteria after 1 hour was recorded.

| Antibiotic dose (µg/mL) | 0 | 2 | 4 | 6 |
|---|---|---|---|---|
| Change in number of bacteria (%) | +20 | +12 | −8 | −24 |

Assuming the change varies linearly between tested doses, the dose at which the number of bacteria would neither grow nor shrink is closest to:`,
      options: [`4.0 µg/mL`, `3.2 µg/mL`, `3.0 µg/mL`, `2.8 µg/mL`],
      correctAnswer: 1,
      explanation: `Neither growing nor shrinking means a change of 0, which lies between +12 at 2 µg/mL and −8 at 4 µg/mL. The change falls 20 points over that interval, and 0 is 12 points below +12, so the dose is 12/20 = 3/5 of the way from 2 to 4: 3.2 µg/mL. 3.0 µg/mL assumes the zero sits halfway, 2.8 µg/mL measures the fraction from the wrong neighbor, and 4.0 µg/mL picks the first dose at which the number fell.`,
    },
    {
      id: 'strt3-graphs',
      type: 'text' as const,
      content: `### Matching graphs: the hard twists

Reminder: check axes, direction, shape, then one point.

- **Uneven x-values.** The graph's x-axis is evenly scaled even when the table is not. Judge shape by the change **per unit of x**.
- **Two lines.** Compare the lines **row by row**. They cross only if the one on top changes, and the crossing lies between the two rows where it switches. One line falling while the other rises does **not** guarantee a crossing.

### Worked example 1: uneven x

| Time (min) | 0 | 1 | 3 | 7 |
|---|---|---|---|---|
| Distance (m) | 0 | 4 | 12 | 28 |

The column gains 4, 8 and 16 double, which suggests a curve that gets steeper. Per minute, though, they are 4 over 1, 8 over 2 and 16 over 4: **4 m per minute** every time. The graph is a **straight line** through the origin. Trap: the gains double only because the time steps double.

### Worked example 2: two lines

| Week | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Pond A algae (g) | 10 | 20 | 40 | 80 | 160 |
| Pond B algae (g) | 70 | 80 | 90 | 100 | 110 |

A doubles, so its line is a curve that gets steeper. B gains 10 g a week, so its line is straight. B is on top through Week 4 (100 against 80), and A is on top in Week 5 (160 against 110). The lines cross **between Weeks 4 and 5**.

Traps: "the lines never cross" checks only the first weeks, where B leads by a wide margin. "Between Weeks 3 and 4" guesses from A's fast growth without checking that A is still below B in Week 4.`,
    },
    {
      id: 'strt3-q3',
      type: 'quiz' as const,
      question: `A hot metal cube and a cold metal cube were placed in the same water bath, which was kept at 50°C.

| Time (min) | 0 | 2 | 4 | 6 | 8 |
|---|---|---|---|---|---|
| Hot cube (°C) | 90 | 74 | 64 | 58 | 54 |
| Cold cube (°C) | 10 | 30 | 40 | 45 | 48 |

Which graph, with time on the x-axis and temperature on the y-axis, best represents the data?`,
      options: [
        `Hot line falls, cold line rises, and they never cross`,
        `Hot line falls, cold line rises, and they cross near 4 min`,
        `Hot line falls, cold line rises, and they cross near 8 min`,
        `Hot line rises, cold line falls, and they cross near 8 min`,
      ],
      correctAnswer: 0,
      explanation: `The gaps between the cubes are 80, 44, 24, 13 and 6°C, so the hot cube stays on top in every row: the lines close in on each other and on 50°C but never cross. "Near 4 min" extends the first 2-minute changes as straight lines until they meet. "Near 8 min" assumes a falling line and a rising line must meet, and "Hot line rises, cold line falls" also swaps the directions.`,
    },
    {
      id: 'strt3-q4',
      type: 'quiz' as const,
      question: `Bean plants were grown with five concentrations of a fertilizer, and their heights were measured after 4 weeks.

| Fertilizer (g/L) | 1 | 2 | 4 | 8 | 16 |
|---|---|---|---|---|---|
| Plant height (cm) | 12 | 18 | 24 | 30 | 36 |

Which graph, with fertilizer concentration on an evenly scaled x-axis from 0 to 16 g/L and plant height on the y-axis, best represents the data?`,
      options: [
        `A straight line rising at the same slope throughout`,
        `A curve that rises slowly at first, then steeply`,
        `A curve that rises steeply at first, then flattens`,
        `A curve that rises to a peak, then falls`,
      ],
      correctAnswer: 2,
      explanation: `Each column adds 6 cm, but over 1, 2, 4 and then 8 g/L, so the gain per gram falls from 6 to 3 to 1.5 to 0.75 cm: the curve rises steeply and then flattens. The straight line comes from the equal column gains without checking the uneven x-steps. "Slowly at first, then steeply" copies the doubling of the x-values onto the heights, and no height falls, so there is no peak.`,
    },
  ],
}
