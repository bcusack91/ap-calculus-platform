export const actSciTrendsPart2Data = {
  topicSlug: 'act-science-trends-predictions-act',
  sections: [
    {
      id: 'str2-interpolate',
      type: 'text' as const,
      content: `# Trends, Interpolation & Extrapolation

**Part 2 of 3 — Interpolation and Extrapolation**

ACT Science often asks for a value nobody measured. **Interpolation** estimates a value **inside** the measured range. **Extrapolation** estimates one **outside** it.

### Interpolating between data points

1. **Find the true neighbors:** the measured x-values just below and just above the new x. Take care when the x-values are unevenly spaced (0, 20, 40, 80).
2. **Ask how far along the new x is:** halfway, a quarter of the way?
3. **Go the same fraction of the way** between the two y-values.

The answer must lie **between the two neighboring y-values**. Many ACT choices are ranges ("between 30 and 54"), so this alone can settle the question. On a graph, go up from the new x to the line, then across to the y-axis.

### Worked example

| Water temperature (°C) | 0 | 20 | 40 | 80 |
|---|---|---|---|---|
| Mass of salt dissolved (g) | 14 | 22 | 30 | 54 |

**Question 1.** Based on the table, the mass dissolved at 60°C would be closest to which value?

The neighbors of 60 are **40 and 80**. 60 is halfway between them, so go halfway from 30 to 54: **42 g**.

**Question 2, working backward.** At about what temperature would 26 g dissolve?

26 lies between 22 g (20°C) and 30 g (40°C), exactly halfway. Halfway from 20°C to 40°C is **30°C**.

### The traps

- **Copying a neighbor.** 30 g and 54 g belong to other temperatures. An interpolated value sits strictly between them.
- **Answering in the wrong variable.** In Question 2, "26" is a mass. The question asks for a temperature.`,
    },
    {
      id: 'str2-q1',
      type: 'quiz' as const,
      question: `A line graph shows altitude (km) on the x-axis from 0 to 8 and air pressure (kPa) on the y-axis from 0 to 100. Straight segments join the plotted points (0, 100), (2, 80), (4, 62), (6, 48) and (8, 36).

Based on the graph, the air pressure at an altitude of 5 km is closest to which of the following?`,
      options: [`48 kPa`, `55 kPa`, `62 kPa`, `71 kPa`],
      correctAnswer: 1,
      explanation: `5 km is halfway between 4 km and 6 km, so the pressure is halfway between 62 and 48 kPa, which is 55 kPa. 62 kPa and 48 kPa copy a neighboring point instead of estimating between them. 71 kPa is halfway between the points at 2 km and 4 km, which are not the neighbors of 5 km.`,
    },
    {
      id: 'str2-q2',
      type: 'quiz' as const,
      question: `The height of a bean seedling was measured on four days.

| Day | 0 | 4 | 10 | 20 |
|---|---|---|---|---|
| Height (cm) | 2 | 10 | 19 | 25 |

Based on the table, the seedling was most likely 22 cm tall on which day?`,
      options: [`Day 7`, `Day 12`, `Day 15`, `Day 22`],
      correctAnswer: 2,
      explanation: `22 cm is halfway between 19 cm (Day 10) and 25 cm (Day 20), so the day is halfway between 10 and 20: Day 15. Day 22 repeats the height as if it were a day, and it lies outside the days measured. Day 7 is halfway between Days 4 and 10, where the seedling was only 10 to 19 cm tall.`,
    },
    {
      id: 'str2-extrapolate',
      type: 'text' as const,
      content: `### Extrapolating beyond the data

1. **Find the pattern in the measured values.** A constant difference (down 3 each step): keep subtracting. A constant ratio (doubles or halves each step): keep multiplying.
2. **Count the steps** from the last measured value to the new x.
3. **Apply the pattern** that many times.

When the choices are ranges ("greater than 40"), the direction of the trend is often enough.

### Worked example 1: constant difference

| Burning time (min) | 0 | 10 | 20 | 30 |
|---|---|---|---|---|
| Candle height (cm) | 24 | 21 | 18 | 15 |

If the trend continues, what is the height at 50 min? The height drops 3 cm every 10 min. From 30 to 50 min is two more steps: 15 − 3 − 3 = **9 cm**.

### Worked example 2: constant ratio

| Time (h) | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Bacteria (thousands) | 5 | 10 | 20 | 40 |

The count **doubles** each hour, so hour 4 is 80 and hour 5 is **160** thousand. Adding the last gain of 20 each hour gives 80, which treats a doubling as a constant difference.

### When the data are leveling off

If the differences are shrinking (40, 60, 70, 75), the next gain is smaller again. Expect about 77 or 78, not 95.

A prediction also cannot cross a **physical limit**: a mass cannot go below 0, a percent of seeds sprouted cannot pass 100, and an object cooling in a room stops at room temperature.

### The traps

- **Uneven x-steps.** If x goes 0, 5, 15, 30, find the change **per unit** of x before extending.
- **Reporting the extra time.** If a tank drains 3 L/min and holds 30 L at minute 10, it is empty 10 minutes later, at **minute 20**. Add the extra time to the last measured time.`,
    },
    {
      id: 'str2-q3',
      type: 'quiz' as const,
      question: `The caffeine remaining in a volunteer's blood was measured every 5 hours after one cup of coffee.

| Time (h) | 0 | 5 | 10 | 15 |
|---|---|---|---|---|
| Caffeine (mg) | 160 | 80 | 40 | 20 |

If the pattern in the table continues, the caffeine remaining at 25 h will be closest to which of the following?`,
      options: [`0 mg`, `2.5 mg`, `5 mg`, `10 mg`],
      correctAnswer: 2,
      explanation: `The amount halves every 5 hours, so it is 10 mg at 20 h and 5 mg at 25 h. 10 mg stops one step short, and 2.5 mg goes one step too far. 0 mg comes from subtracting the last drop of 20 mg again, which treats a halving pattern as a constant difference.`,
    },
    {
      id: 'str2-q4',
      type: 'quiz' as const,
      question: `A hot metal block was left to cool in a room kept at 25°C.

| Time (min) | 0 | 10 | 20 | 30 |
|---|---|---|---|---|
| Block temperature (°C) | 85 | 55 | 40 | 32 |

Based on the table, the temperature of the block at 40 min would most likely be closest to which of the following?`,
      options: [`32°C`, `28°C`, `24°C`, `17°C`],
      correctAnswer: 1,
      explanation: `The drops are 30, 15 and 8°C, roughly halving each time, so the next drop is about 4°C and the block is near 28°C. 24°C repeats the last drop of 8°C and 17°C repeats the drop of 15°C; both also put the block below the 25°C room, which cannot happen. 32°C assumes the cooling has already stopped, but the block is still warmer than the room.`,
    },
  ],
}
