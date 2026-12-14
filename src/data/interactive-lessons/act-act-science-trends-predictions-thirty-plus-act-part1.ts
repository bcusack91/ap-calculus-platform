export const lessonData = {
  topicSlug: 'act-science-trends-predictions-thirty-plus-act',
  sections: [
    {
      id: 'strt1-columns',
      type: 'text' as const,
      content: `# Trends, Interpolation & Extrapolation: 30+

**Part 1 of 3 — Multi-Column Trends and Rates**

Reminder: read x from smallest to largest, mark each step up or down, and choose the description that fits **every** step.

### Three twists in multi-column tables

- **"All" and "every" claims.** One column, or one row, that breaks the pattern sinks the choice. Check each column top to bottom and each row across.
- **Peak shifts.** "Compared with A, B reached its greatest value at..." Find each column's peak on its own, then compare both where it sits (the x-value) and how high it is.
- **Derived quantities.** "The difference between A and B" is a column you must build: subtract row by row in the stated order, then describe the new list.

### Worked example

| Salinity (ppt) | Species P growth (mm/day) | Species Q growth (mm/day) |
|---|---|---|
| 0 | 2.0 | 0.4 |
| 10 | 3.1 | 1.2 |
| 20 | 2.6 | 2.5 |
| 30 | 1.4 | 3.3 |
| 40 | 0.5 | 2.9 |

**(a)** Compared with P, Q reached its greatest growth at a higher or lower salinity, and was that growth higher or lower?

P peaks at 3.1 (10 ppt). Q peaks at 3.3 (30 ppt). Q's peak is at a **higher salinity** and is **higher**. The trap: comparing Q's peak with P's value in the same row (3.3 against 1.4), or the two columns at 10 ppt (1.2 against 3.1), answers a different question.

**(b)** Is "Q grew faster than P at every salinity above 10 ppt" supported? Check the closest row first: at 20 ppt, Q is 2.5 and P is 2.6. **No.** Hard "every" choices usually fail on the one row where the values nearly tie.`,
    },
    {
      id: 'strt1-q1',
      type: 'quiz' as const,
      question: `Three varieties of wheat were grown with five amounts of nitrogen fertilizer, and the yield of each was measured.

| Nitrogen (kg/ha) | Variety A yield (t/ha) | Variety B yield (t/ha) | Variety C yield (t/ha) |
|---|---|---|---|
| 0 | 2.1 | 2.4 | 1.8 |
| 50 | 3.0 | 3.3 | 2.9 |
| 100 | 3.6 | 3.9 | 3.8 |
| 150 | 3.9 | 3.7 | 4.4 |
| 200 | 4.0 | 3.2 | 4.7 |

Which statement is supported by the table?`,
      options: [
        `Yield rose with nitrogen for Varieties A and C only`,
        `Yield rose with nitrogen for all three varieties`,
        `Variety B had the highest yield at every nitrogen level`,
        `Variety C had the lowest yield at every nitrogen level`,
      ],
      correctAnswer: 0,
      explanation: `Varieties A and C rise at every step, but Variety B goes 2.4, 3.3, 3.9, 3.7, 3.2, rising and then falling, so "all three" fails on column B. Variety B is highest only up to 100 kg/ha; at 150 and 200 kg/ha Variety C leads. Variety C is lowest only at 0 and 50 kg/ha, since at 100 kg/ha Variety A's 3.6 is lower than its 3.8.`,
    },
    {
      id: 'strt1-q2',
      type: 'quiz' as const,
      question: `The activity of an enzyme was measured at five temperatures in a solution at pH 5 and in a solution at pH 8.

| Temperature (°C) | Activity at pH 5 (units) | Activity at pH 8 (units) |
|---|---|---|
| 20 | 14 | 22 |
| 30 | 26 | 40 |
| 40 | 38 | 31 |
| 50 | 30 | 17 |
| 60 | 9 | 5 |

Compared with the enzyme at pH 5, the enzyme at pH 8 reached its greatest activity at:`,
      options: [
        `a higher temperature, and that activity was higher`,
        `a higher temperature, and that activity was lower`,
        `a lower temperature, and that activity was higher`,
        `a lower temperature, and that activity was lower`,
      ],
      correctAnswer: 2,
      explanation: `At pH 5 the activity peaks at 38 units at 40°C; at pH 8 it peaks at 40 units at 30°C. So the pH 8 peak came at a lower temperature and was higher. "A lower temperature, and that activity was lower" compares the pH 8 value at 40°C (31 units) with the pH 5 peak instead of comparing peak with peak. The "higher temperature" choices swap the two columns' peaks.`,
    },
    {
      id: 'strt1-rates',
      type: 'text' as const,
      content: `### Rate words: quickly, slowly, levels off

When the choices agree on direction, they test the **rate**. List the changes, with two twists.

- **Reversed tables.** If x runs from largest to smallest, rewrite it from small to large first. Reading left to right flips the direction **and** the rate words: "increases quickly, then levels off" turns into "decreases slowly, then quickly."
- **Uneven x-steps.** Judge the change **per unit of x**. Equal gains per column over growing x-steps are really shrinking.

### Worked example

| Light intensity (units) | 800 | 400 | 200 | 100 | 50 |
|---|---|---|---|---|---|
| Oxygen output (mL/h) | 30 | 28 | 24 | 16 | 8 |

As light intensity increases, the oxygen output:

Rewrite from small to large: at 50, 100, 200, 400 and 800 units, the output is 8, 16, 24, 28 and 30. The gains are 8 over 50 units, 8 over 100 units, 4 over 200 units and 2 over 400 units. Each gain is smaller and needs more light, so the output **increases quickly, then levels off**.

Traps: reading left to right gives "decreases slowly, then quickly." Seeing the two equal gains of 8 and calling the start "constant" ignores that the second gain needed twice as much light.

### Building a new column

| Time (h) | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Tank A (L) | 50 | 46 | 40 | 32 |
| Tank B (L) | 20 | 20 | 20 | 20 |

As time increases, the difference A minus B goes 30, 26, 20, 12: it **decreases**. "Remains constant" describes Tank B alone, the most common wrong pick when one column never moves. If both columns move, subtract in every row; never judge the gap from the ends alone.`,
    },
    {
      id: 'strt1-q3',
      type: 'quiz' as const,
      question: `Shrub seedlings were grown in soil containing different concentrations of a salt, and the percent of seedlings that survived was recorded.

| Salt concentration (ppm) | 40 | 30 | 20 | 10 | 0 |
|---|---|---|---|---|---|
| Seedlings surviving (%) | 10 | 50 | 80 | 94 | 98 |

According to the table, as the salt concentration increases, the percent of seedlings surviving:`,
      options: [
        `increases quickly at first, then levels off`,
        `decreases quickly at first, then levels off`,
        `increases slowly at first, then quickly`,
        `decreases slowly at first, then quickly`,
      ],
      correctAnswer: 3,
      explanation: `Read from 0 ppm up: survival is 98, 94, 80, 50 and 10%, so the drops are 4, 14, 30 and 40 points, small at first and then large. "Increases quickly at first, then levels off" reads the table left to right, where the concentration is falling. "Decreases quickly at first, then levels off" has the direction right but the rate words reversed.`,
    },
    {
      id: 'strt1-q4',
      type: 'quiz' as const,
      question: `Two identical cups of hot water were left on a bench. One cup had an insulating sleeve, and the other did not.

| Time (min) | 0 | 10 | 20 | 30 | 40 | 50 |
|---|---|---|---|---|---|---|
| Cup with sleeve (°C) | 80 | 72 | 64 | 56 | 49 | 44 |
| Cup without sleeve (°C) | 80 | 58 | 44 | 34 | 28 | 25 |

As time increases, the temperature of the cup with the sleeve minus the temperature of the cup without the sleeve:`,
      options: [`decreases only`, `increases, then decreases`, `increases only`, `decreases, then increases`],
      correctAnswer: 1,
      explanation: `Subtract in each row: 0, 14, 20, 22, 21 and 19°C, so the gap rises to 22°C at 30 min and then shrinks. "Decreases only" describes each cup's own temperature, not the gap. "Increases only" stops reading at 30 min, and "decreases, then increases" subtracts in the reverse order, which turns the same gap into negative numbers.`,
    },
  ],
}
