export const lessonData = {
  topicSlug: 'act-science-trends-predictions-foundations-act',
  sections: [
    {
      id: 'strf1-direction',
      type: 'text' as const,
      content: `# Trends, Interpolation & Extrapolation: Foundations

**Part 1 of 2 — Which Way the Data Go**

ACT Science, the optional fourth section of the ACT, often asks what one measurement does when another one changes. A short, careful routine answers these questions.

### Two words to know

- A **variable** is anything that is measured or changed, such as temperature, time or mass.
- A **trend** is the pattern one variable follows as the other variable gets bigger.

### The three basic trends

- **Increases:** the numbers go up. This is a **direct** trend.
- **Decreases:** the numbers go down. This is an **inverse** trend.
- **Remains constant:** the numbers stay the same. The two variables have **no relationship**.

### The arrow method

1. Find the variable the question says "increases." Call it x.
2. Read the x-values from smallest to largest.
3. For each step, look at the other number. Write ↑ if it goes up, ↓ if it goes down, and = if it stays the same.
4. Pick the choice that matches **every** arrow.

### Worked example 1

| Water temperature (°C) | 10 | 20 | 30 | 40 |
|---|---|---|---|---|
| Time for a sugar cube to dissolve (s) | 90 | 70 | 50 | 30 |

As the water temperature increases, the dissolving time:

**Step 1.** x is the water temperature.
**Step 2.** It already reads 10, 20, 30, 40, smallest to largest.
**Step 3.** 90 to 70 is ↓. 70 to 50 is ↓. 50 to 30 is ↓.
**Step 4.** Every arrow points down, so the time **decreases**.

### Scatterplots

A **scatterplot** is a graph made of separate dots. Do not study single dots. Look at the shape of the whole group.

- Lower left to upper right: as x increases, y **increases**.
- Upper left to lower right: as x increases, y **decreases**.
- A flat band: **no relationship**.

### Matching data to a graph

- On a **line graph**, numbers that rise by the same amount each step (5, 10, 15, 20) make a **straight line** going up.
- On a **bar graph**, the largest number gets the **tallest** bar, and the smallest number gets the **shortest** bar.

### Worked example 2

| Shoe sole | A | B | C |
|---|---|---|---|
| Grip score | 40 | 75 | 55 |

Which bar is tallest, and which is shortest?

**Step 1.** The largest number is 75. It belongs to B, so B's bar is tallest.
**Step 2.** The smallest number is 40. It belongs to A, so A's bar is shortest.

### The beginner's trap

Some tables list x from biggest to smallest, like 40, 30, 20, 10. Reading left to right then gives the trend **backward**. Before you draw any arrows, check the order of x and read it from small to large.`,
    },
    {
      id: 'strf1-q1',
      type: 'quiz' as const,
      question: `A student measured how far a paper airplane flew while carrying different numbers of paper clips.

| Number of paper clips | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Distance flown (m) | 9.0 | 7.5 | 6.0 | 4.5 |

According to the table, as the number of paper clips increases, the distance flown:`,
      options: [`increases only`, `decreases only`, `remains constant`, `increases, then decreases`],
      correctAnswer: 1,
      explanation: `Each added clip shortens the flight by 1.5 m (9.0, 7.5, 6.0, 4.5), so every arrow points down and the distance decreases only. "Increases only" describes the paper-clip row instead of the distance row. A drop from 9.0 m to 4.5 m is not constant, and no step goes back up, so "increases, then decreases" does not fit either.`,
    },
    {
      id: 'strf1-q2',
      type: 'quiz' as const,
      question: `A student froze different volumes of pure water and recorded the temperature at which each sample froze.

| Volume of water (mL) | 50 | 100 | 200 | 400 |
|---|---|---|---|---|
| Freezing temperature (°C) | 0.0 | 0.0 | 0.0 | 0.0 |

According to the table, as the volume of water increases, the freezing temperature:`,
      options: [`gets higher each time`, `gets lower each time`, `gets higher, then lower`, `stays the same`],
      correctAnswer: 3,
      explanation: `The freezing temperature is 0.0°C for every volume, so it stays the same: in this table, the freezing temperature does not depend on how much water there is. "Gets higher each time" describes the volume row, not the temperature row. "Gets lower each time" comes from guessing that more water is harder to freeze instead of reading the values.`,
    },
    {
      id: 'strf1-q3',
      type: 'quiz' as const,
      question: `A scatterplot shows the elevation (m) of 15 weather stations on the x-axis, from 0 to 3,000, and each station's average yearly temperature (°C) on the y-axis, from 0 to 20. The points form a narrow band running from about (200, 18) at the upper left to about (2,800, 3) at the lower right.

Which statement is best supported by the scatterplot?`,
      options: [
        `Higher stations tended to be colder`,
        `Higher stations tended to be warmer`,
        `Temperature was about the same at every station`,
        `Temperature rose, then fell as elevation rose`,
      ],
      correctAnswer: 0,
      explanation: `The band runs from upper left to lower right, so as elevation goes up, temperature goes down: higher stations tended to be colder. "Warmer" would need a band running from lower left to upper right. Temperatures range from about 18°C down to about 3°C, which is not "about the same," and the band never turns, so it does not rise and then fall.`,
    },
    {
      id: 'strf1-q4',
      type: 'quiz' as const,
      question: `A lab tank was filled from a hose, and the depth of the water was measured each minute.

| Time (min) | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Water depth (cm) | 0 | 4 | 8 | 12 | 16 |

Which graph, with time on the x-axis and water depth on the y-axis, best represents the data?`,
      options: [
        `A straight line that falls from 16 cm to 0 cm`,
        `A flat line at a depth of 4 cm the whole time`,
        `A straight line that rises from 0 cm to 16 cm`,
        `A curve that rises fast, then levels off at 16 cm`,
      ],
      correctAnswer: 2,
      explanation: `The depth goes up by the same 4 cm every minute, and equal steps up make a straight line rising from 0 cm to 16 cm. The falling line reads the trend backward. The flat line at 4 cm graphs the amount added each minute instead of the depth, and a curve that levels off would need the gains to get smaller.`,
    },
  ],
}
