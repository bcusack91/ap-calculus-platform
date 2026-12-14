export const actSciTablesPart1Data = {
  topicSlug: 'act-science-tables-graphs-act',
  sections: [
    {
      id: 'stg1-lookup',
      type: 'text' as const,
      content: `# Reading Tables & Graphs

**Part 1 of 3 — Reading Tables**

Science is an optional section of the ACT: 40 questions in 40 minutes. Most of them ask you to read a number from a table or a graph.

### The three-step look-up

1. **Find the column.** Match the question's words to a column header, word for word.
2. **Check the units** in the header (cm or mm, seconds or minutes).
3. **Find the row** and read across.

A **reverse look-up** gives you the result and asks for the condition. Find the number in its own column, then read back to the left.

### Worked example

Table 1 shows how bean plants grew with four doses of fertilizer.

| Dose (g) | Height at Day 10 (cm) | Height at Day 20 (cm) | Leaves at Day 20 |
|---|---|---|---|
| 0 | 6 | 14 | 8 |
| 5 | 9 | 21 | 12 |
| 10 | 14 | 30 | 17 |
| 15 | 12 | 26 | 14 |

*According to Table 1, what was the height at Day 20 of the plants given 15 g of fertilizer?*

- Column: "Height at Day 20 (cm)". Row: 15 g. Answer: **26 cm**.
- The wrong choices are the neighbors: 12 cm (Day 10 column), 30 cm (the row above), 14 (the leaf count).

*Which dose gave a height of 14 cm at Day 10?*

- Find 14 in the **Day 10** column and read left: **10 g**.
- The number 14 also sits in the Day 20 column (0 g) and the leaves column (15 g). Both are traps.

### The trap

> Every wrong answer is a real number from the table. The right one has to sit in the right column **and** the right row.`
    },
    {
      id: 'stg1-q1',
      type: 'quiz' as const,
      question: `Students heated one end of four metal rods and timed how long a blob of wax on the other end took to melt.

**Table 1**

| Metal | Density (g/cm³) | Increase in length (mm) | Time for wax to melt (s) |
|---|---|---|---|
| Aluminum | 2.7 | 1.2 | 34 |
| Brass | 8.5 | 1.0 | 61 |
| Copper | 8.9 | 0.9 | 21 |
| Steel | 7.8 | 0.6 | 95 |

According to Table 1, how long did the wax on the copper rod take to melt?`,
      options: [`21 s`, `34 s`, `61 s`, `95 s`],
      correctAnswer: 0,
      explanation: `The copper row and the "Time for wax to melt (s)" column meet at 21 s. Reading 34 s slips up to the aluminum row, and 61 s slips up one row to brass. Reading 95 s takes the steel row, the last one in the table.`
    },
    {
      id: 'stg1-q2',
      type: 'quiz' as const,
      question: `Frog eggs were kept in four tanks at different water temperatures.

**Table 1**

| Tank | Water temperature (°C) | Days until eggs hatched | Tadpoles alive at Day 30 |
|---|---|---|---|
| 1 | 12 | 21 | 18 |
| 2 | 16 | 14 | 24 |
| 3 | 20 | 9 | 21 |
| 4 | 24 | 6 | 14 |

According to Table 1, the eggs took 14 days to hatch in the tank with a water temperature of:`,
      options: [`12°C`, `16°C`, `20°C`, `24°C`],
      correctAnswer: 1,
      explanation: `In the "Days until eggs hatched" column, 14 is in the Tank 2 row, and reading left gives 16°C. The number 14 also appears in the "Tadpoles alive" column for Tank 4, which leads to 24°C: the right number in the wrong column. Choosing 12°C or 20°C takes the row above or below Tank 2.`
    },
    {
      id: 'stg1-headers',
      type: 'text' as const,
      content: `### Read what the header really says

- **"Total" or "cumulative"** means a running total: each row includes every row before it. The amount for one interval is the later total minus the earlier total.
- **Notes and keys.** An asterisk, a symbol or an abbreviation such as ND is explained in a note under the table. Read it before you answer.

### Scanning questions

Some stems ask "Which sample had the greatest…?" or "How many trials had a value above 50?" Run down **one** column and mark each row that qualifies. If the stem adds a second condition ("of the wells deeper than 30 m…"), cross out the rows that fail that condition first, then scan what is left.

### Worked example

Table 2 gives results for water from five wells.

| Well | Depth (m) | Nitrate (mg/L) | Lead (µg/L) |
|---|---|---|---|
| 1 | 12 | 14 | 3 |
| 2 | 45 | 6 | ND |
| 3 | 30 | 11 | 2 |
| 4 | 60 | 9 | ND |
| 5 | 38 | 4 | 5 |

Note: ND = not detected (less than 1 µg/L).

*How many wells had a nitrate level above 10 mg/L?* Scan the nitrate column only: 14 and 11 qualify. **Two wells.**

*Of the wells deeper than 30 m, which had the highest nitrate level?* Cross out Well 1 (12 m) and Well 3 (exactly 30 m is not deeper than 30 m). Wells 2, 4 and 5 are left, with 6, 9 and 4 mg/L. **Well 4.** Well 1 has the highest nitrate of all, but it fails the depth condition.

*In how many wells was lead detected?* The note says ND means not detected, so count the rows with a number: **three wells.**

### The trap

> The largest number in a "total" column is not the interval where the most happened. Subtract first.`
    },
    {
      id: 'stg1-q3',
      type: 'quiz' as const,
      question: `A trap on a stream bed collected sediment for five weeks. The trap was not emptied during the study.

**Table 1**

| Week | Total mass of sediment in trap (g) |
|---|---|
| 1 | 12 |
| 2 | 33 |
| 3 | 40 |
| 4 | 55 |
| 5 | 61 |

Based on Table 1, during which week did the least sediment enter the trap?`,
      options: [`Week 1`, `Week 3`, `Week 4`, `Week 5`],
      correctAnswer: 3,
      explanation: `The column is a running total, so subtract to get each week: 12, 21, 7, 15 and 6 g. The least, 6 g, entered during Week 5, even though Week 5 has the largest total. Week 1 has the smallest total but took in 12 g, and Week 3 took in 7 g, one gram more than Week 5.`
    },
    {
      id: 'stg1-q4',
      type: 'quiz' as const,
      question: `A class measured the cloudiness (turbidity) of six river samples.

**Table 1**

| Sample | Site | Turbidity (NTU) |
|---|---|---|
| 1 | Upstream | 12 |
| 2 | Upstream | 27 |
| 3 | Bridge | 31* |
| 4 | Bridge | 44 |
| 5 | Outlet | 18* |
| 6 | Outlet | 22 |

*Measured after the sample was filtered.

According to Table 1, how many of the unfiltered samples had a turbidity above 20 NTU?`,
      options: [`1`, `2`, `3`, `4`],
      correctAnswer: 2,
      explanation: `The note says the starred samples (3 and 5) were filtered, so cross them out. Of Samples 1, 2, 4 and 6, three are above 20 NTU: 27, 44 and 22. Answering 4 ignores the note and counts Sample 3 as well. Answering 1 counts the filtered samples above 20 NTU, and 2 is the number of filtered samples.`
    }
  ]
}
