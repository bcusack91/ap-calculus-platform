export const lessonData = {
  topicSlug: 'act-science-combining-figures-foundations-act',
  sections: [
    {
      id: 'scff2-teach',
      type: 'text' as const,
      content: `# Combining Data from Several Figures: Foundations

**Part 2 of 2 — Two Figures and the Passage Text**

Some questions say "Based on Tables 1 and 2." No single table holds the answer. You carry a number from one table to the other.

### The bridge

Two tables can work together when they share a variable: the same heading appears in both. That shared variable is the **bridge**.

**Worked example 1.**

Table 1

| Day | Water temperature (°C) |
|---|---|
| 1 | 10 |
| 2 | 15 |
| 3 | 20 |

Table 2

| Water temperature (°C) | Fish heart rate (beats/min) |
|---|---|
| 20 | 60 |
| 15 | 45 |
| 10 | 30 |

*What was the fish's heart rate on Day 1?*
- Step 1. Find the bridge: water temperature is in both tables.
- Step 2. Go in: Table 1 gives 10°C on Day 1.
- Step 3. Go out: find 10°C in Table 2. It gives **30 beats/min**.

The bridge also runs backward. *On which day was the heart rate 45 beats/min?* Table 2: 45 means 15°C. Table 1: 15°C means **Day 2**.

### Two traps

- **Stopping at the bridge.** 10 is a temperature, not a heart rate. That number is often a choice.
- **Matching by position.** Day 1 is the first row of Table 1, but the first row of Table 2 is 20°C. Match the **value**, not the row.

### When the bridge is a name

Sometimes two figures describe the same samples, such as Pond A and Pond B. Then the name is the bridge. A bar graph may show the bars in a different order from the table, so find each sample by its **label**.

### Using the passage text

Some questions use a word that no figure shows. The words above the figure supply it:
- a **cutoff**: "water is hard when its calcium is above 120 mg/L"
- a **starting amount**: "each dish held 30 seeds"
- **which is which**: "Tanks 1 and 2 held salt water"

**Worked example 2.** *Passage:* A day is a frost day when its lowest temperature is below 0°C.

| Day | Lowest temperature (°C) |
|---|---|
| Mon | 2 |
| Tue | −3 |
| Wed | 0 |
| Thu | −1 |

*How many frost days were there?*
- Step 1. The cutoff is "below 0."
- Step 2. Tuesday (−3) and Thursday (−1) are below 0.
- Step 3. Wednesday is exactly 0, and 0 is not below 0. Answer: **2**.

For a starting amount, subtract. If a dish held 30 seeds and 22 sprouted, then 30 − 22 = 8 did not sprout.

### The beginner's trap

> Read the exact words of a cutoff. "Below 0" leaves out 0. "0 or below" keeps it.`,
    },
    {
      id: 'scff2-q1',
      type: 'quiz' as const,
      question: `Table 1 gives the speed of a toy car at the bottom of a ramp when it was released from different heights. Table 2 gives the distance the car then rolled across the floor at different speeds.

Table 1

| Release height (cm) | Speed at bottom (m/s) |
|---|---|
| 10 | 1.4 |
| 20 | 2.0 |
| 40 | 2.8 |
| 80 | 4.0 |

Table 2

| Speed at bottom (m/s) | Distance rolled (m) |
|---|---|
| 4.0 | 3.2 |
| 2.8 | 1.6 |
| 2.0 | 0.8 |
| 1.4 | 0.4 |

Based on Tables 1 and 2, a car released from a height of 20 cm would roll a distance of:`,
      options: [`2.0 m`, `1.6 m`, `0.8 m`, `0.4 m`],
      correctAnswer: 2,
      explanation: `The bridge is speed. Table 1 gives 2.0 m/s for 20 cm, and Table 2 gives 0.8 m at 2.0 m/s. The value 1.6 m comes from matching by position, because 20 cm is the second row of Table 1 but the second row of Table 2 is 2.8 m/s. The value 2.0 m stops at the bridge, which is a speed, not a distance.`,
    },
    {
      id: 'scff2-q2',
      type: 'quiz' as const,
      question: `Table 1 gives the heat lost in 1 hour from four boxes wrapped in different thicknesses of foam. Table 2 gives how much the air inside a box cooled in 1 hour for different amounts of heat lost.

Table 1

| Foam thickness (cm) | Heat lost (kJ) |
|---|---|
| 0 | 80 |
| 2 | 50 |
| 4 | 35 |
| 6 | 28 |

Table 2

| Heat lost (kJ) | Temperature drop inside box (°C) |
|---|---|
| 28 | 4 |
| 35 | 5 |
| 50 | 7 |
| 80 | 11 |

The air inside one box cooled by 4°C in 1 hour. Based on Tables 1 and 2, the foam on that box was how thick?`,
      options: [`0 cm`, `2 cm`, `4 cm`, `6 cm`],
      correctAnswer: 3,
      explanation: `Work backward. Table 2: a drop of 4°C means 28 kJ of heat lost. Table 1: 28 kJ means 6 cm of foam. The value 0 cm comes from matching by position, because 4°C is the first row of Table 2 but the first row of Table 1 is 0 cm. The value 2 cm belongs to a drop of 7°C, and 4 cm to a drop of 5°C.`,
    },
    {
      id: 'scff2-q3',
      type: 'quiz' as const,
      question: `Table 1 gives the mean hours of sunlight per day at four gardens.

Table 1

| Garden | Sunlight (hours per day) |
|---|---|
| North | 4 |
| South | 9 |
| East | 6 |
| West | 7 |

Figure 1 is a bar graph of the mass of tomatoes picked from one plant in each garden. From left to right, the bars are West: 2.6 kg, North: 1.2 kg, South: 3.4 kg, East: 2.1 kg.

Based on Table 1 and Figure 1, the garden with the least sunlight produced what mass of tomatoes per plant?`,
      options: [`1.2 kg`, `2.1 kg`, `2.6 kg`, `3.4 kg`],
      correctAnswer: 0,
      explanation: `In Table 1 the least sunlight is 4 hours, at the North garden. Matching by label, the North bar in Figure 1 is 1.2 kg. The value 2.6 kg is the first bar, which belongs to West, not to the first garden in the table. The value 3.4 kg belongs to South, the garden with the most sunlight.`,
    },
    {
      id: 'scff2-q4',
      type: 'quiz' as const,
      question: `A beach is closed to swimmers when its water has more than 100 bacteria per 100 mL. The table shows the bacteria counts at five beaches on one day.

| Beach | Bacteria (per 100 mL of water) |
|---|---|
| 1 | 85 |
| 2 | 130 |
| 3 | 100 |
| 4 | 210 |
| 5 | 60 |

Based on the passage and the table, how many of the five beaches were closed that day?`,
      options: [`1`, `2`, `3`, `4`],
      correctAnswer: 1,
      explanation: `The cutoff is "more than 100," so only Beach 2 (130) and Beach 4 (210) qualify: 2 beaches. Answering 3 counts Beach 3, but exactly 100 is not more than 100. Answering 1 counts only Beach 4, the one far above the cutoff, and forgets Beach 2.`,
    },
  ],
}
