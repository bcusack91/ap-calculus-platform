export const actStatsDataPart2Data = {
  topicSlug: 'act-statistics-data-act',
  sections: [
    {
      id: 'std2-graphs',
      type: 'text' as const,
      content: `
# Statistics & Data

**Part 2 of 3 — Reading Graphs and Tables**

### Bar graphs and line graphs

Read the title, the axis labels, and the scale (including notes such as "in thousands"), then pull out only the values the question needs. The rest is arithmetic, or a mean, median or range.

**Worked example (bar graph):** A bar graph shows books sold at a fair. The bar heights are Monday 35, Tuesday 50, Wednesday 20, and Thursday 45. What fraction of the four-day total was sold on Tuesday?

1. Total: $35 + 50 + 20 + 45 = 150$.
2. Tuesday's share: $\\frac{50}{150} = \\frac{1}{3}$.

On how many days were sales above the mean? The mean is $\\frac{150}{4} = 37.5$, and only Tuesday and Thursday are above it: 2 days.

**Worked example (line graph):** A line graph shows the temperature at 8 a.m. (54°), 10 a.m. (60°), noon (71°), and 2 p.m. (75°). Between which two readings did the temperature rise the most? The changes are 6, 11, and 4, so the answer is 10 a.m. to noon, the steepest segment (not the highest point).

### Circle graphs

The whole circle is 100% of the data and 360°.

- Count in a sector = percent × total.
- Central angle = fraction of the total × 360°.

**Worked example:** A circle graph shows the favorite sport of 200 students: soccer 45%, basketball 30%, tennis 15%, other 10%.

- Students choosing basketball: $0.30 \\times 200 = 60$.
- Central angle of the tennis sector: $0.15 \\times 360° = 54°$.

**Working backward:** if 18 students make up a 15% sector, the whole group is $18 \\div 0.15 = 120$ students. If two sectors differ by 10% and by 18 students, then 10% of the group is 18 and the group is 180.

**Trap:** mixing up the three numbers a sector carries: its percent, its count, and its degrees.
`,
    },
    {
      id: 'std2-q1',
      type: 'quiz' as const,
      question: 'A bar graph shows the number of cars washed at a fundraiser during each of 4 hours. The bar heights are 8 for hour 1, 14 for hour 2, 20 for hour 3, and 6 for hour 4. The number of cars washed during hour 3 is what fraction of the total for all 4 hours?',
      options: ['$\\frac{1}{4}$', '$\\frac{5}{12}$', '$\\frac{7}{12}$', '$\\frac{5}{7}$'],
      correctAnswer: 1,
      explanation: 'The total is $8 + 14 + 20 + 6 = 48$, and $\\frac{20}{48} = \\frac{5}{12}$. The fraction $\\frac{5}{7}$ compares hour 3 with the other three hours (20 to 28) instead of with the total, and $\\frac{7}{12}$ is the share of the other three hours. The fraction $\\frac{1}{4}$ assumes each of the 4 bars is an equal share.',
    },
    {
      id: 'std2-q2',
      type: 'quiz' as const,
      question: 'A circle graph shows how a family spends its monthly budget of 1,800 dollars: rent 40%, food 25%, transportation 15%, other 12%, and savings, whose percent is not labeled. How many dollars does the family save each month?',
      options: ['8', '28.8', '144', '216'],
      correctAnswer: 2,
      explanation: 'The labeled sectors total $40 + 25 + 15 + 12 = 92$ percent, so savings is 8% and $0.08 \\times 1{,}800 = 144$ dollars. The value 8 is the percent, not the dollar amount, and 28.8 is the sector\'s central angle in degrees ($0.08 \\times 360$). The value 216 is the 12% "other" sector.',
    },
    {
      id: 'std2-tables',
      type: 'text' as const,
      content: `
### Frequency tables and dot plots

A **frequency table** lists each value and how many times it occurs. A **dot plot** is the same information drawn with one dot per data value.

| Absences | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Number of students | 5 | 8 | 4 | 3 |

- **Count:** add the frequencies: $5 + 8 + 4 + 3 = 20$ students.
- **Mean:** $\\frac{0(5) + 1(8) + 2(4) + 3(3)}{20} = \\frac{25}{20} = 1.25$.
- **Median:** with 20 values, average the 10th and 11th. Running totals are 5, then 13, so both fall in the "1" column. Median = 1.
- **Mode:** the value with the largest frequency, 1.

**Trap:** dividing by the number of columns (4) instead of the number of data values (20).

**Unknown frequency:** call it $x$ and put it in both the total and the count. If 6 customers rate a product 1 and $x$ customers rate it 3, and the mean rating is 2.5, then $\\frac{6(1) + 3x}{6 + x} = 2.5$, so $6 + 3x = 15 + 2.5x$ and $x = 18$.

### Stem-and-leaf plots

The stem is the tens digit and each leaf is a ones digit, already in order.

| Stem | Leaf |
|---|---|
| 1 | 8 9 |
| 2 | 0 3 3 7 |
| 3 | 1 4 6 |

The 9 values run from 18 to 36. The median is the 5th value, 23. The range is $36 - 18 = 18$.

### Histograms

Each bar covers an interval, so you know how many values are in each interval but not the values themselves.

**Worked example:** A histogram of 20 ages has bars of height 3 (ages 10–19), 9 (ages 20–29), 6 (ages 30–39), and 2 (ages 40–49). Which interval contains the median? The 10th and 11th values both fall in positions 4 through 12, the 20–29 bar. The exact median, mean, mode, and range cannot be found from a histogram.
`,
    },
    {
      id: 'std2-q3',
      type: 'quiz' as const,
      question: 'The table shows the number of pets in each of 25 households.\n\n| Number of pets | 0 | 1 | 2 | 3 | 4 |\n|---|---|---|---|---|---|\n| Number of households | 6 | 9 | 5 | 3 | 2 |\n\nWhat is the mean number of pets per household?',
      options: ['1.44', '2', '5', '7.2'],
      correctAnswer: 0,
      explanation: 'The total number of pets is $0(6) + 1(9) + 2(5) + 3(3) + 4(2) = 36$, and $36 \\div 25 = 1.44$. The value 7.2 divides the 36 pets by the 5 columns instead of by the 25 households. The value 2 is the mean of the column labels 0 through 4, and 5 is the mean of the frequencies.',
    },
    {
      id: 'std2-q4',
      type: 'quiz' as const,
      question: 'The stem-and-leaf plot shows 10 test scores.\n\n| Stem | Leaf |\n|---|---|\n| 6 | 5 8 |\n| 7 | 2 4 4 9 |\n| 8 | 1 3 |\n| 9 | 0 6 |\n\nWhat is the median score?',
      options: ['79', '78.2', '76.5', '74'],
      correctAnswer: 2,
      explanation: 'The scores in order are 65, 68, 72, 74, 74, 79, 81, 83, 90, 96. With 10 scores the median is the average of the 5th and 6th: $\\frac{74 + 79}{2} = 76.5$. The values 74 and 79 each take just one of the two middle scores (74 is also the mode), and 78.2 is the mean.',
    },
  ],
}
