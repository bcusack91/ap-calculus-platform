export const lessonData = {
  topicSlug: 'act-science-combining-figures-thirty-plus-act',
  sections: [
    {
      id: 'scft2-derived',
      type: 'text' as const,
      content: `# Combining Data from Several Figures: 30+

**Part 2 of 3 — Computed Comparisons**

Reminder: pair samples by label, never by row position, and rank only by the variable the question names.

### Rank by a number no figure shows

Some rankings use a quantity you must build: density (mass ÷ volume), speed (distance ÷ time), efficiency, a ratio. The passage gives the formula, and each figure gives one ingredient.

1. Pair the ingredients by label.
2. Compute the quantity for **every** sample.
3. Rank only then.

**Worked example.** A lamp's efficiency is its light output divided by its power. Table 1 gives power: Lamp W 40 W, X 10 W, Y 25 W, Z 60 W. Table 2 lists light output in the order Z 960, W 400, Y 500, X 150 lumens. *Rank the lamps from most to least efficient.*

Pair and divide: W is 400 ÷ 40 = 10, X is 150 ÷ 10 = 15, Y is 500 ÷ 25 = 20, Z is 960 ÷ 60 = 16. The order is **Y, Z, X, W**.

### The traps

- **One ingredient only.** Ranking by output gives Z, Y, W, X. The brightest lamp is not the most efficient.
- **Row pairing.** Dividing 960 by 40 because both sit in the first row pairs Z's output with W's power.
- **Ranking before computing.** Two samples that look close can swap once divided. Work out all four numbers first.

### Two rankings, one statement

"Which statement is supported?" questions about two figures often turn on whether two rankings match at the top, at the bottom, or all the way through. Write both rankings as strings of labels, one above the other:

- "The most X also had the most Y" checks only first place.
- "The least X had the least Y" checks only last place.
- "Y decreased at every step as X increased" checks every neighboring pair.

One swapped pair in the middle kills "every step" but leaves both ends intact. Test each choice against the two strings, not against the overall trend.`,
    },
    {
      id: 'scft2-q1',
      type: 'quiz' as const,
      question: `A spring's stiffness is the force applied to it divided by the distance it stretches. Table 1 gives the force applied to each of four springs. Table 2 gives the distance each spring stretched.

Table 1

| Spring | Force applied (N) |
|---|---|
| P | 12 |
| Q | 6 |
| R | 20 |
| S | 9 |

Table 2

| Spring | Stretch (cm) |
|---|---|
| R | 5 |
| S | 3 |
| P | 2 |
| Q | 4 |

Based on the passage and Tables 1 and 2, which of the following lists the springs from least stiff to most stiff?`,
      options: [`Q, S, R, P`, `Q, S, P, R`, `P, R, S, Q`, `P, S, Q, R`],
      correctAnswer: 0,
      explanation: `Pair by label and divide: P is 12 ÷ 2 = 6, Q is 6 ÷ 4 = 1.5, R is 20 ÷ 5 = 4 and S is 9 ÷ 3 = 3 N/cm, so the order is Q, S, R, P. The list Q, S, P, R ranks by force alone, and pairing the tables row by row gives the same wrong list. The list P, R, S, Q is the correct order reversed.`,
    },
    {
      id: 'scft2-q2',
      type: 'quiz' as const,
      question: `Table 1 gives the phosphorus concentration of five lakes. Table 2 gives the water clarity of the same lakes, measured as the depth at which a white disk lowered into the water disappears from view (a greater depth means clearer water).

Table 1

| Lake | Phosphorus (µg/L) |
|---|---|
| J | 18 |
| K | 42 |
| L | 9 |
| M | 30 |
| N | 25 |

Table 2

| Lake | Water clarity (m) |
|---|---|
| M | 1.8 |
| J | 3.0 |
| N | 2.4 |
| L | 4.5 |
| K | 2.1 |

Which of the following statements is supported by Tables 1 and 2?`,
      options: [
        `The lake with the most phosphorus had the least clear water.`,
        `Water clarity fell at every step as phosphorus rose.`,
        `Lake J had less phosphorus and less clear water than Lake N.`,
        `The lake with the least phosphorus had the clearest water.`,
      ],
      correctAnswer: 3,
      explanation: `By phosphorus from least to most, the lakes are L, J, N, M, K, and their clarities by label are 4.5, 3.0, 2.4, 1.8 and 2.1 m. Lake L is last in phosphorus and first in clarity, so the last statement holds. The most phosphorus is Lake K, but the least clear water is Lake M, and that same swap breaks "at every step." The statement about Lake J pairs the tables row by row: by label, J (3.0 m) is clearer than N (2.4 m).`,
    },
    {
      id: 'scft2-change',
      type: 'text' as const,
      content: `### Totals hide the rate

A column headed "total" or "cumulative" includes everything collected so far. The amount added in an interval is the difference between neighboring entries. One data set can lead in total for the whole table while the other is adding more in every late interval.

### Unequal intervals

If the times are 0, 2, 4 and 8 minutes, the last interval is twice as long as the others. A bigger change over a longer interval can be a slower rate. Divide each change by the length of its interval before you compare rates across intervals.

**Worked example.** The table gives the total volume of gas (mL) collected from two reactions.

| Time (min) | 0 | 2 | 4 | 8 |
|---|---|---|---|---|
| Reaction 1 | 0 | 30 | 50 | 70 |
| Reaction 2 | 0 | 10 | 24 | 50 |

*During which interval was Reaction 2 producing gas fastest?*

Changes for Reaction 2: 10, 14 and 26 mL. Rates: 10 ÷ 2 = 5, 14 ÷ 2 = 7 and 26 ÷ 4 = 6.5 mL per minute. The fastest interval is **2 to 4 minutes**, even though the largest change is from 4 to 8.

*During which interval did Reaction 2 first produce gas faster than Reaction 1?*

Rates for Reaction 1: 15, 10 and 5 mL per minute. Reaction 2 is behind from 0 to 2 (5 against 15) and from 2 to 4 (7 against 10), and ahead from 4 to 8 (6.5 against 5). The answer is **4 to 8 minutes**.

### The traps

- **Comparing totals.** Reaction 1 leads in every row, so "never" is always offered.
- **Comparing raw changes across unequal intervals.** 26 mL over 4 minutes is slower than 14 mL over 2 minutes.
- **Comparing a set with itself.** "Reaction 2 sped up" is not "Reaction 2 was faster than Reaction 1."`,
    },
    {
      id: 'scft2-q3',
      type: 'quiz' as const,
      question: `Two weather stations recorded the total rainfall during a storm.

| Time (hours) | Station 1, total rainfall (mm) | Station 2, total rainfall (mm) |
|---|---|---|
| 0 | 0 | 0 |
| 1 | 18 | 6 |
| 2 | 30 | 14 |
| 3 | 38 | 21 |
| 4 | 42 | 35 |
| 5 | 44 | 48 |

During which 1-hour interval did Station 2 first receive more rain than Station 1 received in that same hour?`,
      options: [`1 to 2 hours`, `2 to 3 hours`, `3 to 4 hours`, `4 to 5 hours`],
      correctAnswer: 2,
      explanation: `Subtract to get each hour's rain. Station 1 received 18, 12, 8, 4 and 2 mm, and Station 2 received 6, 8, 7, 14 and 13 mm, so Station 2 first received more from 3 to 4 hours (14 mm against 4 mm). "4 to 5 hours" compares the totals, which is when Station 2's total first passes Station 1's. "1 to 2 hours" notices that Station 2's hourly rain rose while Station 1's fell, but Station 1 still received more that hour.`,
    },
    {
      id: 'scft2-q4',
      type: 'quiz' as const,
      question: `The table gives the heights of two seedlings measured on four days.

| Day | Plant A height (cm) | Plant B height (cm) |
|---|---|---|
| 0 | 2 | 2 |
| 2 | 9 | 5 |
| 4 | 12 | 11 |
| 10 | 24 | 26 |

Based on the table, the greatest growth rate, in cm per day, in any of the three intervals was that of:`,
      options: [
        `Plant A, from Day 0 to Day 2`,
        `Plant B, from Day 2 to Day 4`,
        `Plant A, from Day 4 to Day 10`,
        `Plant B, from Day 4 to Day 10`,
      ],
      correctAnswer: 0,
      explanation: `Divide each change by the number of days. Plant A grew 7 ÷ 2 = 3.5, 3 ÷ 2 = 1.5 and 12 ÷ 6 = 2 cm per day, and Plant B grew 1.5, 6 ÷ 2 = 3 and 15 ÷ 6 = 2.5 cm per day, so the greatest rate is Plant A from Day 0 to Day 2. Choosing either Day 4 to Day 10 interval picks the largest raw change, ignoring that the interval lasts 6 days. Plant B from Day 2 to Day 4 is Plant B's fastest interval, but at 3 cm per day it is slower than Plant A's start.`,
    },
  ],
}
