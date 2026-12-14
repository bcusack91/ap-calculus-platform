export const lessonData = {
  topicSlug: 'act-science-trends-predictions-thirty-plus-act',
  sections: [
    {
      id: 'strt2-limits',
      type: 'text' as const,
      content: `# Trends, Interpolation & Extrapolation: 30+

**Part 2 of 3 — Hard Interpolation and Extrapolation**

Reminder: interpolate between the **true** neighbors; extrapolate by applying the pattern one step at a time.

### Threshold questions

"The value will first fall below 1 mg..." or "will first exceed 500..." asks for an **interval**. Do not estimate in one jump. List every step until the value crosses, then name the two x-values on either side.

### Worked example

| Week | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Pond area covered by duckweed (m²) | 3 | 6 | 12 | 24 |

If the pattern continues, the area covered will first exceed 300 m²:

The area doubles each week: 48 (Week 4), 96 (Week 5), 192 (Week 6), 384 (Week 7). It first passes 300 m² **between Weeks 6 and 7**.

Traps: adding the last gain of 12 each week treats doubling as a constant difference and puts the crossing more than 20 weeks out. Stopping at 192 and naming Week 6 forgets that 192 is still below 300.

### Limits the pattern cannot cross

A straight extension can run into a physical limit. Read the units and the setup for one:

- A **running total** (gas collected, seeds sprouted) never falls.
- A **percent of a group** cannot pass 100.
- A cooling or warming object stops at **room temperature**.
- A mass or a count cannot go below **0**.

When the extended pattern would cross the limit, the answer is a range that **ends at the limit**, especially when the gains are already shrinking. If the gains are 30, 20 and 12 and the last value is 85% of a group, the next values creep toward 100%: "between 85% and 100%" beats "about 121%," which continues the last gain for three more steps.`,
    },
    {
      id: 'strt2-q1',
      type: 'quiz' as const,
      question: `The concentration of a medicine in a patient's blood was measured every 6 hours after a single dose.

| Time (h) | 0 | 6 | 12 | 18 |
|---|---|---|---|---|
| Concentration (mg/L) | 48 | 24 | 12 | 6 |

If the pattern in the table continues, the concentration will first fall below 0.5 mg/L:`,
      options: [`between 18 and 24 h`, `between 30 and 36 h`, `between 36 and 42 h`, `between 42 and 48 h`],
      correctAnswer: 2,
      explanation: `The concentration halves every 6 hours: 3 at 24 h, 1.5 at 30 h, 0.75 at 36 h and about 0.38 at 42 h, so it first drops below 0.5 mg/L between 36 and 42 h. "Between 18 and 24 h" subtracts the last drop of 6 mg/L again, treating halving as a constant difference. "Between 30 and 36 h" stops at 0.75 mg/L, which is still above 0.5 mg/L.`,
    },
    {
      id: 'strt2-q2',
      type: 'quiz' as const,
      question: `A cold drink was taken out of a refrigerator and left in a room kept at 22°C.

| Time (min) | 0 | 10 | 20 | 30 |
|---|---|---|---|---|
| Drink temperature (°C) | 4 | 12 | 17 | 20 |

Based on the table, the temperature of the drink at 60 min would most likely be:`,
      options: [
        `between 20°C and 22°C`,
        `about 29°C, from the last 10-minute gain`,
        `about 44°C, from the first 10-minute gain`,
        `exactly 20°C, since the warming has stopped`,
      ],
      correctAnswer: 0,
      explanation: `The gains are 8, 5 and 3°C and shrinking, and a drink warming in a 22°C room cannot pass room temperature, so at 60 min it lies between 20°C and 22°C. Adding the last gain of 3°C for three more steps gives 29°C, and the first gain of 8°C gives 44°C; both carry the drink past the room's temperature. "Exactly 20°C" assumes the warming has stopped, but the drink is still 2°C below the room.`,
    },
    {
      id: 'strt2-uneven',
      type: 'text' as const,
      content: `### Uneven x-steps: work per unit

When the x-values are unevenly spaced, the column-to-column changes mean little. Divide each change by its x-step. If every interval gives the same rate, the data are linear, and you can extend to any x.

### Worked example 1

| Distance from a hot spring (m) | 0 | 4 | 10 | 20 |
|---|---|---|---|---|
| Water temperature (°C) | 90 | 82 | 70 | 50 |

If the trend continues, the temperature 32 m from the spring is closest to:

The drops are 8 over 4 m, 12 over 6 m and 20 over 10 m: 2°C per meter every time. From 20 m to 32 m is 12 m, so the water is 24°C cooler: **26°C**. Repeating the last column drop of 20 gives 30°C, which treats 12 m as if it were one 10 m column.

### Working backward on a curve that turns

"At what x would y equal 35?" If the data rise and then fall, every value below the peak is reached **twice**. Interpolate on each side with that side's own neighbors.

### Worked example 2

| pH | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|
| Enzyme activity (units) | 10 | 30 | 50 | 40 | 20 |

Activity 35 on the rising side: between 30 (pH 5) and 50 (pH 6), a quarter of the way, so pH **5.25**. On the falling side, 35 is not between 50 and 40; it lies between 40 (pH 7) and 20 (pH 8), a quarter of the way, so pH **7.25**. The answer names both.

Traps: stopping after the rising side, using 50 and 40 as neighbors on the falling side, and mirroring the rising answer across the peak. The falling side need not drop at the same rate the rising side climbed.`,
    },
    {
      id: 'strt2-q3',
      type: 'quiz' as const,
      question: `A small robot rolled across a lab floor, and its distance from the starting line was recorded at four times.

| Time (s) | 0 | 3 | 8 | 15 |
|---|---|---|---|---|
| Distance (m) | 0 | 18 | 48 | 90 |

If the trend in the table continues, the robot's distance from the starting line at 20 s will be closest to which of the following?`,
      options: [`90 m`, `120 m`, `132 m`, `144 m`],
      correctAnswer: 1,
      explanation: `The gains are 18 m over 3 s, 30 m over 5 s and 42 m over 7 s, which is 6 m per second every time, so the robot moves at a steady speed. Five more seconds adds 30 m: 90 + 30 = 120 m. 132 m repeats the last column gain of 42 m, and 144 m continues the growing gains 18, 30, 42 with 54; both read the columns instead of the seconds.`,
    },
    {
      id: 'strt2-q4',
      type: 'quiz' as const,
      question: `The number of eggs laid per day by female beetles was measured at five temperatures.

| Temperature (°C) | 10 | 20 | 30 | 40 | 50 |
|---|---|---|---|---|---|
| Eggs per female per day | 6 | 20 | 44 | 40 | 24 |

Based on the table, a rate of 32 eggs per female per day would most likely occur at which temperature or temperatures?`,
      options: [
        `About 25°C only`,
        `About 45°C only`,
        `About 25°C and about 35°C`,
        `About 25°C and about 45°C`,
      ],
      correctAnswer: 3,
      explanation: `The rate rises to 44 at 30°C and then falls, so 32 is passed twice. Rising, 32 is halfway between 20 (20°C) and 44 (30°C), at about 25°C; falling, it is halfway between 40 (40°C) and 24 (50°C), at about 45°C. The "only" choices each miss one side of the peak. "About 35°C" mirrors 25°C across the peak, but the rate falls slowly at first (44 to 40), so 32 is not reached until well past 40°C.`,
    },
  ],
}
