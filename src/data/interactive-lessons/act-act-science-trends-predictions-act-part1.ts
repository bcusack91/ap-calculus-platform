export const actSciTrendsPart1Data = {
  topicSlug: 'act-science-trends-predictions-act',
  sections: [
    {
      id: 'str1-direction',
      type: 'text' as const,
      content: `# Trends, Interpolation & Extrapolation

**Part 1 of 3 — Describing Trends**

"As X increases, Y..." is one of the most common stems in ACT Science, the optional section of the Enhanced ACT. A **trend** is what one variable does as the other goes up.

### Direct and inverse

- **Direct:** both variables rise together (y goes 4, 7, 11, 16).
- **Inverse:** one rises while the other falls (y goes 50, 38, 29, 23).

Method: read the x-values **from smallest to largest** and mark each step in y with an up or down arrow. All up is direct. All down is inverse.

### Steady, or leveling off

When the choices agree on direction, they differ on the **rate**. Subtract each y-value from the next.

| Differences | Trend |
|---|---|
| All equal | changes at a constant rate (a straight line) |
| Shrinking toward 0 | levels off |
| Growing | changes faster and faster |

### Worked example

| Light intensity (lux) | 100 | 200 | 300 | 400 | 500 |
|---|---|---|---|---|---|
| Oxygen produced (mL/h) | 6 | 14 | 19 | 22 | 23 |

According to the table, as light intensity increases, the oxygen produced:

- increases at a constant rate
- increases, then levels off
- increases, then decreases
- decreases, then levels off

**Step 1, direction.** The arrows are up, up, up, up. No value falls, so the last two choices are out.

**Step 2, rate.** The differences are 8, 5, 3 and 1. They shrink toward 0, so the answer is **increases, then levels off**.

### The trap

The ACT sometimes lists x from largest to smallest. Reading in table order then gives the trend backward. Always describe what y does as x gets **bigger**.`,
    },
    {
      id: 'str1-q1',
      type: 'quiz' as const,
      question: `A diver measured the light reaching different depths of a lake.

| Depth (m) | 20 | 15 | 10 | 5 |
|---|---|---|---|---|
| Light (lux) | 40 | 90 | 210 | 480 |

According to the table, as depth increases, the light reaching that depth:`,
      options: [`increases only`, `decreases only`, `increases, then decreases`, `remains constant`],
      correctAnswer: 1,
      explanation: `Read the depths from smallest to largest: at 5, 10, 15 and 20 m the light is 480, 210, 90 and 40 lux, so it decreases only. "Increases only" comes from reading the table left to right, where depth is getting smaller. No step reverses, so there is no peak, and a change from 480 to 40 lux is far from constant.`,
    },
    {
      id: 'str1-q2',
      type: 'quiz' as const,
      question: `A cart was released from rest at the top of a long ramp, and its distance from the start was recorded each second.

| Time (s) | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Distance (cm) | 0 | 5 | 20 | 45 | 80 |

Which statement best describes the data?`,
      options: [
        `Distance increases by the same amount each second`,
        `Distance increases by a smaller amount each second`,
        `Distance increases by a larger amount each second`,
        `Distance increases at first, then stays the same`,
      ],
      correctAnswer: 2,
      explanation: `The differences are 5, 15, 25 and 35 cm, and they grow, so the distance increases by a larger amount each second. Equal amounts would need four equal differences, which is the mistake of seeing "it goes up" and calling it steady. Smaller amounts, or staying the same, would need differences that shrink toward 0.`,
    },
    {
      id: 'str1-shape',
      type: 'text' as const,
      content: `### Increases, then decreases

A trend choice must fit **every** step of the data. If the arrows go up and then down, the answer is "increases, then decreases." The **peak** is at the largest y-value, not at the biggest jump. Down and then up is "decreases, then increases," with a lowest point in the middle.

### Worked example 1

| Fertilizer (g/L) | 0 | 2 | 4 | 6 | 8 |
|---|---|---|---|---|---|
| Plant height (cm) | 12 | 20 | 31 | 34 | 18 |

The steps are +8, +11, +3 and then −16. Height increases, then decreases, and it is greatest at **6 g/L**. "Increases only" ignores the last step, and "greatest at 4 g/L" picks the biggest jump instead of the biggest value.

### No relationship

If y stays about the same while x changes a lot (31, 29, 32, 30, 31), then y does not depend on x. A wobble of a unit or two with no direction is not a trend.

### Worked example 2: two variables in one table

| Trial | String length (cm) | Bob mass (g) | Time for one swing (s) |
|---|---|---|---|
| 1 | 25 | 50 | 1.0 |
| 2 | 50 | 50 | 1.4 |
| 3 | 100 | 50 | 2.0 |
| 4 | 100 | 100 | 2.0 |
| 5 | 100 | 200 | 2.0 |

As the mass of the bob increases, the time for one swing:

To judge one variable, use only the trials where the **other variable stays the same**. Mass changes in Trials 3, 4 and 5 while the length stays at 100 cm, and the time is 2.0 s in all three. The answer is **remains constant**.

### The trap

Comparing Trial 1 with Trial 5 suggests that more mass means a longer swing, but both variables changed between those trials. With several data columns, check each one: a statement about "all three conditions" is wrong if one column breaks the pattern.`,
    },
    {
      id: 'str1-q3',
      type: 'quiz' as const,
      question: `A farmer planted corn at five densities and weighed the harvest from each plot.

| Plants per square meter | 2 | 4 | 6 | 8 | 10 |
|---|---|---|---|---|---|
| Yield (kg per plot) | 30 | 52 | 61 | 58 | 43 |

According to the table, as planting density increases from 2 to 10 plants per square meter, the yield:`,
      options: [`increases, then decreases`, `decreases, then increases`, `increases only`, `decreases only`],
      correctAnswer: 0,
      explanation: `The steps are +22, +9, −3 and −15, so the yield rises to 61 kg at 6 plants per square meter and then falls. "Increases only" stops reading after the third column and misses the last two steps. "Decreases, then increases" has the order of the arrows reversed, and "decreases only" ignores the first two gains.`,
    },
    {
      id: 'str1-q4',
      type: 'quiz' as const,
      question: `A student timed how long an antacid tablet took to dissolve.

| Trial | Water temperature (°C) | Water volume (mL) | Dissolving time (s) |
|---|---|---|---|
| 1 | 20 | 100 | 95 |
| 2 | 20 | 200 | 94 |
| 3 | 20 | 300 | 96 |
| 4 | 30 | 300 | 62 |
| 5 | 40 | 300 | 41 |

Based on the table, as the volume of water increases at a constant temperature, the dissolving time:`,
      options: [`increases steadily`, `decreases steadily`, `decreases, then increases`, `stays about the same`],
      correctAnswer: 3,
      explanation: `Volume changes in Trials 1 to 3 while the temperature stays at 20°C, and the times are 95, 94 and 96 s, so the time stays about the same. "Decreases steadily" compares Trial 1 with Trial 5, where the temperature changed as well. "Decreases, then increases" treats a wobble of 1 or 2 s as a trend.`,
    },
  ],
}
