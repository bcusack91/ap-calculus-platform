export const actSciCombinePart2Data = {
  topicSlug: 'act-science-combining-figures-act',
  sections: [
    {
      id: 'scf2-compare',
      type: 'text' as const,
      content: `# Combining Data from Several Figures

**Part 2 of 3 — Comparing and Ranking**

Many questions set two data sets side by side: two studies, two species, two conditions. Four checks cover almost all of them.

### Four comparison checks

- **"Both"** must be true in each data set separately. Test each one over every interval.
- **"How much greater"** means subtract at the **same** x-value. For "where is the difference greatest," subtract in every row.
- **Higher is not faster.** Compare values for "greater." Compare changes for "increased more."
- **Like with like.** Compare only where both sets have data, in the same units.

### Worked example

**Table 1.** Activity of two enzymes (units)

| Temperature (°C) | 10 | 20 | 30 | 40 | 50 |
|---|---|---|---|---|---|
| Enzyme P | 12 | 25 | 40 | 34 | 10 |
| Enzyme Q | 5 | 14 | 27 | 41 | 38 |

*Over which range does the activity of both enzymes increase as temperature increases?*

P rises until 30°C, then falls. Q rises until 40°C. Both rise only from **10°C to 30°C**. "10°C to 40°C" is true of Q alone.

*At which temperature do the two activities differ most?*

Subtract in every column: 7, 11, 13, 7, 28. The answer is **50°C**.

### The traps

- Choosing 30°C because P peaks there. The **highest value** is not the **largest gap**.
- Ignoring a gap because the other set is on top. At 50°C, Q is ahead by 28. A difference counts in either direction unless the question names one.
- Testing "both" on one data set. From 30°C to 40°C, Q rises and P falls, so "both increase" fails there.`
    },
    {
      id: 'scf2-q1',
      type: 'quiz' as const,
      question: `The table shows the mean flow of two rivers in each of five months.

| Month | River 1 flow (m³/s) | River 2 flow (m³/s) |
|---|---|---|
| March | 40 | 30 |
| April | 65 | 50 |
| May | 90 | 60 |
| June | 70 | 75 |
| July | 45 | 50 |

Over which period did the flow of both rivers increase from each month to the next?`,
      options: [`March to May only`, `March to June only`, `May to June only`, `June to July only`],
      correctAnswer: 0,
      explanation: `River 1 rises from March to May (40, 65, 90) and then falls. River 2 rises from March to June. Both rise only from March to May. "March to June" is true of River 2 alone, because River 1 drops from 90 to 70 in June, and that same drop rules out "May to June." From June to July both rivers fall.`
    },
    {
      id: 'scf2-q2',
      type: 'quiz' as const,
      question: `Two types of battery were each used to run the same motor. The table shows the voltage of each battery over time.

| Time (hours) | Battery X voltage (V) | Battery Y voltage (V) |
|---|---|---|
| 0 | 1.50 | 1.25 |
| 2 | 1.40 | 1.24 |
| 4 | 1.30 | 1.22 |
| 6 | 1.10 | 1.20 |
| 8 | 0.80 | 1.10 |

At which time was the difference between the two voltages greatest?`,
      options: [`0 hours`, `4 hours`, `6 hours`, `8 hours`],
      correctAnswer: 3,
      explanation: `Subtract in every row: the differences are 0.25, 0.16, 0.08, 0.10 and 0.30 V, so the gap is greatest at 8 hours. Choosing 0 hours counts only the rows where Battery X is ahead, or picks the row with the highest single voltage. At 4 hours the gap is the smallest, not the greatest, and at 6 hours it is only 0.10 V.`
    },
    {
      id: 'scf2-rank',
      type: 'text' as const,
      content: `### Ranking and ordering

Ranking questions ask "Which of the following lists the samples from lowest to highest...?" The four choices are four orders.

1. **Which variable?** Rank by the one the question names, not by the first column.
2. **Which direction?** Lowest to highest, or highest to lowest. One wrong choice is usually the right order reversed.
3. **Find the two ends.** Pick out the first and last items only. That often removes two or three choices without sorting the middle.
4. If the samples are spread over two figures, match by **label** first.

### Worked example

**Table 1**

| Solution | A | B | C | D |
|---|---|---|---|---|
| Salt (g/L) | 30 | 10 | 40 | 20 |

**Table 2**

| Solution | C | A | D | B |
|---|---|---|---|---|
| Freezing point (°C) | −2.4 | −1.8 | −1.2 | −0.6 |

*Which of the following lists the solutions from lowest freezing point to highest?*

The variable is freezing point and the direction is lowest first. The lowest is the most negative: C at −2.4°C. The highest is B at −0.6°C. The order starts with C and ends with B: **C, A, D, B**.

*The solution with the second-highest salt content freezes at what temperature?*

Table 1: the highest is C (40), so the second-highest is A (30). Table 2, by label: A freezes at **−1.8°C**.

### The traps

- **Negative numbers.** −2.4 is lower than −0.6. Ranking by the size of the digits gives B, D, A, C: the right list reversed.
- **Wrong variable or no ranking.** "A, B, C, D" is only the order of the labels. It is among the choices because it is easy to produce.
- **Derived values.** If the ranking is by a difference or a ratio (a change, a density), work that number out for every sample before you order anything.`
    },
    {
      id: 'scf2-q3',
      type: 'quiz' as const,
      question: `A student mixed four pairs of chemicals and recorded the temperature change of each mixture. A negative value means the mixture cooled.

| Reaction | Temperature change (°C) |
|---|---|
| 1 | +12 |
| 2 | −8 |
| 3 | −15 |
| 4 | +5 |

Which of the following lists the reactions from the one whose mixture cooled the most to the one whose mixture warmed the most?`,
      options: [`1, 4, 2, 3`, `3, 2, 4, 1`, `2, 3, 4, 1`, `3, 1, 2, 4`],
      correctAnswer: 1,
      explanation: `The most cooling is the most negative change, Reaction 3 (−15°C), and the most warming is Reaction 1 (+12°C), so the list runs 3, 2, 4, 1. The list 1, 4, 2, 3 is that order reversed. The list 2, 3, 4, 1 treats −8 as lower than −15, and 3, 1, 2, 4 ranks by the size of the numbers while ignoring their signs.`
    },
    {
      id: 'scf2-q4',
      type: 'quiz' as const,
      question: `Table 1 gives the hours of light that four trays of seedlings received each day. Table 2 gives the mean height of the seedlings in each tray after two weeks.

Table 1

| Tray | Light (hours per day) |
|---|---|
| A | 4 |
| B | 12 |
| C | 8 |
| D | 16 |

Table 2

| Tray | Mean height (cm) |
|---|---|
| D | 9 |
| B | 14 |
| A | 6 |
| C | 11 |

When the trays are ordered from least light to most light, their mean heights, in cm, are:`,
      options: [`6, 9, 11, 14`, `9, 14, 6, 11`, `6, 11, 14, 9`, `6, 14, 11, 9`],
      correctAnswer: 2,
      explanation: `From least light to most, the trays are A (4 h), C (8 h), B (12 h) and D (16 h). Matching by label in Table 2, their heights are 6, 11, 14 and 9 cm. The list 6, 9, 11, 14 sorts the heights instead of the light. The list 9, 14, 6, 11 copies Table 2 from top to bottom, and 6, 14, 11, 9 uses the tray order A, B, C, D without sorting by light.`
    }
  ]
}
