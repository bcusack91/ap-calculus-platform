export const lessonData = {
  topicSlug: 'act-science-combining-figures-thirty-plus-act',
  sections: [
    {
      id: 'scft1-interp',
      type: 'text' as const,
      content: `# Combining Data from Several Figures: 30+

**Part 1 of 3 — Hard Bridge Chains**

Reminder: find the shared variable, go in through one figure, come out through the other, and check that the answer is the variable asked for.

### Interpolating twice

The hardest bridge questions use a value that appears in neither table. Then you estimate twice: once going in, once coming out. Each estimate uses the two rows that surround **its own** value. The second table usually lists different bridge values from the first, so the fraction of the way across changes between steps.

**Worked example.** Table 1: after heating for 10, 20, 30 and 40 minutes, a beaker of water is at 22, 26, 38 and 46°C. Table 2: at 20, 30, 40 and 50°C, a spoonful of salt dissolves in 110, 90, 70 and 50 s. *Assuming linear changes, how long does the salt take to dissolve after 25 minutes of heating?*

- **In:** 25 minutes is halfway from 20 to 30, so the water is halfway from 26 to 38°C: **32°C**.
- **Out:** 32°C sits between the 30°C and 40°C rows of Table 2, 2 of the 10 degrees across. The time falls 20 s over that span, so it falls 2/10 of 20 = 4 s: 90 − 4 = **86 s**.

### The traps

- **Halving by habit.** "Halfway in" does not mean "halfway out." Taking 80 s (halfway from 90 to 70) assumes 32°C is the midpoint of 30 and 40.
- **Snapping to a row.** 90 s reads the 30°C row and drops the extra 2 degrees.
- **Carrying the input across.** 100 s treats 25 minutes as 25°C and skips Table 1.
- **Units.** If the bridge is in cm/s in one figure and m/s in the other, convert before you look anything up.

Working backward, interpolate in the second table first to find the bridge value, then in the first table.`,
    },
    {
      id: 'scft1-q1',
      type: 'quiz' as const,
      question: `Table 1 gives the noise level at several distances from a highway. Table 2 gives the mean number of songbird species found in woodland at different noise levels.

Table 1

| Distance from highway (m) | Noise level (dB) |
|---|---|
| 50 | 80 |
| 100 | 72 |
| 200 | 64 |
| 400 | 56 |

Table 2

| Noise level (dB) | Mean number of songbird species |
|---|---|
| 50 | 17 |
| 60 | 12 |
| 70 | 7 |
| 80 | 2 |

Assuming linear changes between listed values, the mean number of songbird species 150 m from the highway is closest to:`,
      options: [`7`, `8`, `9.5`, `12`],
      correctAnswer: 1,
      explanation: `In Table 1, 150 m is halfway from 100 m (72 dB) to 200 m (64 dB), so the noise is 68 dB. In Table 2, 68 dB is 8/10 of the way from 60 dB (12 species) to 70 dB (7 species), so the count is 12 − 4 = 8. The value 9.5 takes the midpoint of 12 and 7, as if 68 were halfway from 60 to 70. The values 12 and 7 snap 68 dB to the 60 dB or 70 dB row.`,
    },
    {
      id: 'scft1-q2',
      type: 'quiz' as const,
      question: `Table 1 gives the soil temperature at several depths in a field. Table 2 gives the number of days that seeds of one plant took to germinate at different soil temperatures.

Table 1

| Depth (cm) | Soil temperature (°C) |
|---|---|
| 10 | 24 |
| 20 | 21 |
| 40 | 17 |
| 80 | 13 |

Table 2

| Soil temperature (°C) | Time to germinate (days) |
|---|---|
| 13 | 20 |
| 17 | 12 |
| 21 | 8 |
| 24 | 6 |

Seeds buried at one depth took 10 days to germinate. Assuming linear changes between listed values, that depth was closest to:`,
      options: [`19 cm`, `20 cm`, `30 cm`, `40 cm`],
      correctAnswer: 2,
      explanation: `Work backward. In Table 2, 10 days is halfway from 12 days (17°C) to 8 days (21°C), so the soil was at 19°C. In Table 1, 19°C is halfway from 21°C (20 cm) to 17°C (40 cm), so the depth was 30 cm. The value 19 cm reports the bridge temperature as a depth, and 20 cm and 40 cm snap the temperature to one listed row.`,
    },
    {
      id: 'scft1-turn',
      type: 'text' as const,
      content: `### Backward through a curve that turns

A curve that rises and then falls reaches most heights **twice**. Working backward from such a curve, find both crossings, carry both bridge values into the other figure, and keep both answers. Choices worded "only" are built for students who find one crossing and stop. A third trap reads "at least that value" and includes every point between the two crossings.

### Trends through a bridge

"As X increases, Y..." when X and Y sit in different figures:

1. List the X values in increasing order.
2. Carry each one through the bridge to Y.
3. Write the Y values in that same order and read the pattern.

If the first figure runs **downhill** (the bridge falls as X rises), you meet the second figure from right to left. A plateau that comes last when you read the graph from left to right then comes first in the answer.

**Worked example.** Table 1: at altitudes of 0, 1, 2, 3 and 4 km on a mountain, the mean air temperature is 18, 12, 6, 0 and −6°C. Figure 1 is a line graph of a moss's growth rate (mm per month) against air temperature; the line passes through (−6, 0), (0, 3), (6, 7), (12, 7) and (18, 7). *As altitude increases from 0 to 4 km, the moss's growth rate:*

Carry each altitude: 0 km is 18°C, rate 7; 1 km is 12°C, rate 7; 2 km is 6°C, rate 7; 3 km is 0°C, rate 3; 4 km is −6°C, rate 0. The rate **remains constant, then decreases**.

### The trap

Reading Figure 1 alone, left to right, gives "increases, then remains constant," the right shape in the wrong direction. The choices always include it. Never describe a trend from the second figure until every X value has gone through the bridge.`,
    },
    {
      id: 'scft1-q3',
      type: 'quiz' as const,
      question: `Table 1 gives the mean soil temperature of a meadow in five months.

Table 1

| Month | Mean soil temperature (°C) |
|---|---|
| March | 8 |
| April | 12 |
| May | 16 |
| June | 20 |
| July | 24 |

Figure 1 is a line graph with soil temperature (°C) on the x-axis and earthworm activity (castings per square meter per day) on the y-axis. The curve passes through the points (8, 2), (12, 6), (16, 9), (20, 6) and (24, 3).

Based on Table 1 and Figure 1, in which month or months was the earthworm activity 6 castings per square meter per day?`,
      options: [`April and June`, `June only`, `April only`, `April, May and June`],
      correctAnswer: 0,
      explanation: `The curve rises to a peak at 16°C and then falls, so it reaches 6 castings twice: at 12°C and at 20°C. Table 1 matches 12°C to April and 20°C to June. Each "only" choice finds one crossing and stops. "April, May and June" includes May, where activity is 9, as if the question asked for at least 6.`,
    },
    {
      id: 'scft1-q4',
      type: 'quiz' as const,
      question: `Table 1 gives the water temperature at five depths in a lake.

Table 1

| Depth (m) | Water temperature (°C) |
|---|---|
| 0 | 24 |
| 4 | 20 |
| 8 | 14 |
| 12 | 8 |
| 16 | 6 |

Figure 1 is a line graph with water temperature (°C) on the x-axis and the time a fish's eggs take to hatch (days) on the y-axis. The line passes through the points (6, 30), (8, 22), (14, 12), (20, 9) and (24, 9).

Based on Table 1 and Figure 1, as depth increases from 0 m to 16 m, the time the eggs take to hatch:`,
      options: [
        `decreases, then remains constant`,
        `increases only`,
        `increases, then remains constant`,
        `remains constant, then increases`,
      ],
      correctAnswer: 3,
      explanation: `Carry each depth through the bridge: 0 m and 4 m are 24°C and 20°C, which both give 9 days, and then 8 m, 12 m and 16 m give 12, 22 and 30 days. The time stays level and then rises. "Decreases, then remains constant" reads Figure 1 from left to right without going through depth. "Increases only" misses that the two shallowest depths give the same 9 days.`,
    },
  ],
}
