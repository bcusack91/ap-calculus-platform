export const lessonData = {
  topicSlug: 'act-science-trends-predictions-foundations-act',
  sections: [
    {
      id: 'strf2-estimate',
      type: 'text' as const,
      content: `# Trends, Interpolation & Extrapolation: Foundations

**Part 2 of 2 — Estimating Values Nobody Measured**

Some ACT Science questions ask for a value that was never measured. You estimate it from the pattern in the data.

### Two new words

- To **interpolate** is to estimate a value **between** two measured values.
- To **extrapolate** is to estimate a value **beyond** the last measured value by continuing the pattern.

### Interpolating: the halfway idea

1. Find the two measured x-values on either side of the new x. These are its **neighbors**.
2. Check how far along the new x is. Halfway is the most common case.
3. Go the same distance between the neighbors' y-values. To find halfway, add the two numbers and divide by 2.

### Worked example 1

| Depth under water (m) | 0 | 10 | 20 | 30 |
|---|---|---|---|---|
| Water pressure (kPa) | 100 | 200 | 300 | 400 |

What is the pressure at a depth of 15 m?

**Step 1.** 15 is between 10 and 20. The neighbors are 10 m (200 kPa) and 20 m (300 kPa).
**Step 2.** 15 is exactly halfway from 10 to 20.
**Step 3.** Halfway from 200 to 300 is (200 + 300) ÷ 2 = 500 ÷ 2 = **250 kPa**.

### When the choices are ranges

Many choices read "between 30 and 40." Then you only need the neighbors: the answer lies **between the neighbors' y-values**. A question that starts "If a fifth trial had been run at 25°C" works the same way. Find the tested trials just below and just above 25°C.

### Extrapolating: keep the pattern going

1. Find how much y changes from one column to the next.
2. Count how many more steps it takes to reach the new x.
3. Apply the change that many times.

### Worked example 2

| Day | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Depth of a pond (cm) | 80 | 75 | 70 | 65 |

If the pattern continues, how deep is the pond on Day 6?

**Step 1.** The depth drops 5 cm each day.
**Step 2.** From Day 4 to Day 6 is 2 more steps.
**Step 3.** 65 − 5 − 5 = **55 cm**.

### Halving patterns

Some data do not drop by the same amount. Instead, each number is **half** of the one before, like 64, 32, 16, 8. Check: is half of 64 equal to 32? If so, keep halving. The next values are 4, then 2.

### The beginner's trap

**Copying a neighbor.** If the new x is between two measured x-values, the answer is not either neighbor's y-value. It sits between them. When you extend a pattern, count the steps one at a time: stopping one step short is the most common slip.`,
    },
    {
      id: 'strf2-q1',
      type: 'quiz' as const,
      question: `A student measured the speed of sound in air at four temperatures.

| Air temperature (°C) | 0 | 10 | 20 | 30 |
|---|---|---|---|---|
| Speed of sound (m/s) | 331 | 337 | 343 | 349 |

Based on the table, the speed of sound at 15°C would be closest to:`,
      options: [`337 m/s`, `340 m/s`, `343 m/s`, `346 m/s`],
      correctAnswer: 1,
      explanation: `15°C is halfway between 10°C (337 m/s) and 20°C (343 m/s), so the speed is halfway between them: (337 + 343) ÷ 2 = 340 m/s. Choosing 337 m/s or 343 m/s copies a neighbor instead of estimating between them. The value 346 m/s is halfway between the 20°C and 30°C readings, which are not the neighbors of 15°C.`,
    },
    {
      id: 'strf2-q2',
      type: 'quiz' as const,
      question: `A student shone a flashlight on a small solar cell from different distances and measured the voltage the cell produced.

| Trial | Distance (cm) | Voltage (V) |
|---|---|---|
| 1 | 10 | 2.0 |
| 2 | 20 | 1.4 |
| 3 | 30 | 1.0 |
| 4 | 40 | 0.8 |

If a fifth trial had been run at a distance of 15 cm, the voltage would most likely have been:`,
      options: [`less than 0.8 V`, `between 0.8 V and 1.0 V`, `between 1.0 V and 1.4 V`, `between 1.4 V and 2.0 V`],
      correctAnswer: 3,
      explanation: `15 cm lies between 10 cm (2.0 V) and 20 cm (1.4 V), so the voltage lies between 1.4 V and 2.0 V. "Between 1.0 V and 1.4 V" places 15 cm between 20 cm and 30 cm. "Less than 0.8 V" would need a distance farther than 40 cm, the farthest one tested.`,
    },
    {
      id: 'strf2-q3',
      type: 'quiz' as const,
      question: `A line graph shows heating time (min) on the x-axis and the temperature of a beaker of water (°C) on the y-axis. The data form a straight line through the points (0, 20), (2, 30), (4, 40) and (6, 50).

If the line were extended, the temperature at 10 min would be closest to which of the following?`,
      options: [`70°C`, `60°C`, `50°C`, `40°C`],
      correctAnswer: 0,
      explanation: `The temperature rises 10°C every 2 minutes. From 6 min to 10 min is two more steps: 50 + 10 + 10 = 70°C. 60°C stops at 8 min, one step short. 50°C copies the last plotted point, and 40°C steps the wrong way along the line.`,
    },
    {
      id: 'strf2-q4',
      type: 'quiz' as const,
      question: `A rubber ball was dropped onto a hard floor, and the height of each bounce was measured.

| Bounce number | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Bounce height (cm) | 128 | 64 | 32 | 16 |

If the pattern continues, the height of the 6th bounce would be closest to:`,
      options: [`0 cm`, `2 cm`, `4 cm`, `8 cm`],
      correctAnswer: 2,
      explanation: `Each bounce is half as high as the one before, so bounce 5 reaches 8 cm and bounce 6 reaches 4 cm. 8 cm stops one bounce short, and 2 cm goes one bounce too far. 0 cm comes from subtracting the last drop of 16 cm again, which treats a halving pattern as if it dropped by the same amount each time.`,
    },
  ],
}
