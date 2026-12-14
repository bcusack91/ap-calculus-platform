export const actSciCombinePart3Data = {
  topicSlug: 'act-science-combining-figures-act',
  sections: [
    {
      id: 'scf3-text',
      type: 'text' as const,
      content: `# Combining Data from Several Figures

**Part 3 of 3 — Using the Passage Text with a Figure**

The sentences above a figure are easy to skip, and for most questions you can. But some questions use a word that appears in no table or graph. The text is then the second "figure."

### What the text supplies

- A **definition or cutoff**: "water is called hard when its calcium is above 120 mg/L."
- A **starting amount**: "each dish held 40 seeds."
- An **identity**: "Samples 1 and 2 were metals."

When a question uses a term the figure does not show, scan the text for that term, then go back to the figure.

### Worked example

*Passage:* Water is called **hard** when its calcium concentration is above 120 mg/L. Table 1 shows water from five wells.

| Well | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Calcium (mg/L) | 95 | 120 | 180 | 140 | 60 |
| Sodium (mg/L) | 40 | 5 | 25 | 8 | 30 |

*Based on the passage and Table 1, how many wells had hard water?*

The table never says "hard." The text gives the cutoff: above 120. Wells 3 and 4 qualify. Well 2 is exactly 120, which is not above 120. The answer is **2**.

*Of the wells with hard water, which had the lower sodium concentration?*

Use the text first to narrow the table to Wells 3 and 4, then compare sodium: 25 and 8. The answer is **Well 4**.

### The traps

- **The edge of the cutoff.** "Above 120" leaves out 120. "120 or more" includes it. Read the exact words.
- **Skipping the filter.** Well 2 has the lowest sodium of all five wells, but its water is not hard. Apply the definition first, then search only the columns that pass.
- **Wrong row.** The cutoff is for calcium. Do not test it against the sodium row.`
    },
    {
      id: 'scf3-q1',
      type: 'quiz' as const,
      question: `A weather station recorded wind speed once an hour during a storm. In the station's records, a wind is listed as a gale when its speed is 62 km/h or more.

| Time | Wind speed (km/h) |
|---|---|
| 9 a.m. | 48 |
| 10 a.m. | 62 |
| 11 a.m. | 71 |
| Noon | 66 |
| 1 p.m. | 59 |
| 2 p.m. | 40 |

Based on the passage and the table, at how many of the six readings was the wind a gale?`,
      options: [`2`, `3`, `4`, `5`],
      correctAnswer: 1,
      explanation: `The cutoff is "62 km/h or more," so a reading of exactly 62 counts. The readings of 62, 71 and 66 km/h qualify, which makes 3. Answering 2 leaves out the 10 a.m. reading as if the cutoff were "above 62." Answering 4 also counts the 59 km/h reading, which is close to the cutoff but below it.`
    },
    {
      id: 'scf3-q2',
      type: 'quiz' as const,
      question: `A biologist grew a culture of bacteria and counted the cells every 2 hours. The biologist defined the lag time of a culture as the time that passes before the population first exceeds twice its starting size.

| Time (hours) | Cells per mL |
|---|---|
| 0 | 100 |
| 2 | 110 |
| 4 | 150 |
| 6 | 260 |
| 8 | 500 |

Based on the passage and the table, the lag time of this culture was between:`,
      options: [`0 and 2 hours`, `2 and 4 hours`, `4 and 6 hours`, `6 and 8 hours`],
      correctAnswer: 2,
      explanation: `The starting size is 100 cells per mL, so the definition asks when the count first passes 200. It is 150 at 4 hours and 260 at 6 hours, so the lag time is between 4 and 6 hours. "2 and 4 hours" marks the first large rise, not the doubling. "6 and 8 hours" is the interval with the biggest increase, which the definition does not ask about.`
    },
    {
      id: 'scf3-cond',
      type: 'text' as const,
      content: `### Amounts and identities from the text

A table often records only what was counted at the end. The text tells you what each group started with and what each group was. Harder questions need both, plus the figure.

**Method**

1. Note the words in the question that the figure does not contain.
2. Find each one in the text and turn it into a row, a column or a number.
3. Then read the figure and do the arithmetic.

### Worked example

*Passage:* A student placed 40 seeds of each of three plant species in dishes at each of two temperatures. Species 1 and 2 are grasses. Species 3 is a legume. Table 1 shows how many seeds had germinated by Day 10.

| Species | 15°C | 25°C |
|---|---|---|
| 1 | 22 | 34 |
| 2 | 15 | 28 |
| 3 | 30 | 37 |

*Based on the passage and Table 1, how many grass seeds at 25°C had not germinated by Day 10?*

- "Grass" is not in the table. Text: the grasses are Species 1 and 2.
- "Not germinated" is not in the table. Text: each dish started with 40 seeds.
- Table, 25°C column: 34 and 28 germinated.
- Not germinated: 40 − 34 = 6 and 40 − 28 = 12. Total: **18**.

### The traps

- **Answering with what the table counts.** 34 + 28 = 62 is the number that did germinate.
- **Including every row.** Adding Species 3 gives 21, but a legume is not a grass.
- **Wrong column.** The 15°C column gives 18 + 25 = 43.

### When a question names two sources

"Based on the passage and Figure 1" is a promise that the figure alone is not enough. If you reached an answer without the text, check again.`
    },
    {
      id: 'scf3-q3',
      type: 'quiz' as const,
      question: `A student placed 250 g of ice in each of three beakers and set each beaker under a lamp of a different power. The table shows the mass of ice remaining in each beaker after 10 minutes.

| Lamp power (W) | Ice remaining (g) |
|---|---|
| 40 | 232 |
| 60 | 221 |
| 100 | 198 |

Based on the passage and the table, what mass of ice melted under the 40 W lamp in the 10 minutes?`,
      options: [`18 g`, `29 g`, `52 g`, `232 g`],
      correctAnswer: 0,
      explanation: `The table gives the ice that remained, and the text gives the starting mass of 250 g. Under the 40 W lamp, 250 − 232 = 18 g melted. Answering 232 g reports the ice remaining, which is what the table counts. The values 29 g and 52 g are the masses that melted under the 60 W and 100 W lamps.`
    },
    {
      id: 'scf3-q4',
      type: 'quiz' as const,
      question: `A student coated one end of each of four rods with wax and heated the other end. Rods A and B were made of metals, and Rods C and D were made of plastics. Figure 1 is a bar graph of the time the wax on each rod took to melt: A, 40 s; B, 65 s; C, 310 s; D, 240 s.

Based on the passage and Figure 1, the slower of the two plastic rods took how much longer to melt its wax than the slower of the two metal rods?`,
      options: [`70 s`, `175 s`, `200 s`, `245 s`],
      correctAnswer: 3,
      explanation: `The text says the plastics are Rods C and D, and the slower of them is C at 310 s. The metals are A and B, and the slower is B at 65 s. The difference is 310 − 65 = 245 s. The value 175 s uses the faster plastic rod (240 − 65), and 70 s compares the two plastic rods with each other (310 − 240).`
    }
  ]
}
