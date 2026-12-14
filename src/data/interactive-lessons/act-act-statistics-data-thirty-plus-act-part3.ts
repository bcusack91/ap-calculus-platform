export const lessonData = {
  topicSlug: 'act-statistics-data-thirty-plus-act',
  sections: [
    {
      id: 'stdt3-spread',
      type: 'text' as const,
      content: `# Statistics & Data: 30+

**Part 3 of 3 — Spread, Box Plots and Lines of Fit**

Reminder: standard deviation (SD) is the typical distance of the values from the mean. The ACT asks you to compare SDs, not to compute them.

### Comparing spreads

List each value's distance from the mean. The set whose distances are mostly large has the larger SD, even when another set has the wider range.

**Worked example.** Both sets have mean 40. Set P is 10, 40, 40, 40, 70. Set Q is 16, 16, 40, 64, 64. Which has the larger SD?

- P's distances are 30, 0, 0, 0, 30. Q's are 24, 24, 0, 24, 24.
- Squared distances: P gives $900 + 900 = 1800$; Q gives $4 \\times 576 = 2304$. Q has the larger SD.

Trap: choosing P for its range of 60. Three of P's values sit exactly at the mean.

### Changing the data

- Adding a constant to every value moves the mean and leaves the SD alone.
- Multiplying every value by $k$ multiplies the mean and the SD by $k$.
- New values closer to the mean than one SD pull the SD down; new values farther away push it up. Values exactly at the mean always lower it.

### Box plots: what must be true

A box plot shows five numbers and nothing else: no mean, no SD, no count. Each of its four sections holds about 25% of the data.

**Worked example.** Plot A: 20, 30, 38, 46, 60. Plot B: 24, 32, 36, 44, 52. Must A have the greater IQR, the greater mean, or more values above 46?

- IQRs: $46 - 30 = 16$ and $44 - 32 = 12$, so A's IQR is greater.
- Means are not shown, and counts depend on how many values each set has.

Trap: reading a greater median as a greater mean. A skewed set can have a high median and a low mean.`,
    },
    {
      id: 'stdt3-q1',
      type: 'quiz' as const,
      question: `A data set of 15 values has a mean of 40 and a standard deviation of 5. Two values, 30 and 50, are added to the data set. Which of the following describes the mean and standard deviation of the 17 values?`,
      options: [`The mean is 40, and the standard deviation is 5.`, `The mean is 40, and the standard deviation is less than 5.`, `The mean is more than 40, and the standard deviation is more than 5.`, `The mean is 40, and the standard deviation is more than 5.`],
      correctAnswer: 3,
      explanation: `The new values are balanced around 40, so the mean stays 40, but each sits 10 from the mean, twice the typical distance of 5, so the SD goes up. Keeping the SD at 5 assumes that values balanced around the mean leave the spread alone, the way they leave the mean alone. Choosing less than 5 treats every pair of added values as filling in the middle, and a mean above 40 ignores that 30 offsets 50.`,
    },
    {
      id: 'stdt3-q2',
      type: 'quiz' as const,
      question: `Box plots summarize the heights, in inches, of the players on two teams. Team X has minimum 64, first quartile 68, median 71, third quartile 74, and maximum 79. Team Y has minimum 62, first quartile 69, median 72, third quartile 75, and maximum 77. Which of the following statements must be true?`,
      options: [`At least half of Team Y's players are taller than 71 inches.`, `Team Y has the greater interquartile range of heights.`, `Team Y has the greater mean height of the two teams.`, `Team Y has more players than Team X taller than 74 inches.`],
      correctAnswer: 0,
      explanation: `Team Y's median is 72, so at least half of its players are 72 inches or taller, which is taller than 71. Both interquartile ranges are 6 ($74 - 68$ and $75 - 69$), so neither is greater. A box plot does not show the mean, and comparing numbers of players needs the team sizes, which the plots do not give.`,
    },
    {
      id: 'stdt3-fit',
      type: 'text' as const,
      content: `### Lines of fit from two points

When a line of best fit is given by two points, find the slope, then step from the nearer point. Write the full equation only if you need it.

**Worked example.** A line of fit passes through $(2, 18)$ and $(7, 33)$. For what $x$ does it predict $y = 60$?

- Slope: $\\frac{33 - 18}{7 - 2} = 3$.
- From $(7, 33)$, $y$ must rise $60 - 33 = 27$, which takes $27 \\div 3 = 9$ more units of $x$, so $x = 7 + 9 = 16$.

Trap one: stopping at 9, the change in $x$, without adding it to the starting $x$. Trap two: dividing 60 by 3 to get 20, which assumes the line passes through the origin.

### Above, below and residuals

A **residual** is actual minus predicted. A point above the line has a positive residual: the line underestimates it. A point below has a negative residual: the line overestimates it.

**Worked example.** The line is $y = 2x + 5$, and the points are $(1, 8)$, $(3, 10)$, $(5, 15)$, and $(6, 19)$.

- Predictions: 7, 11, 15, 17.
- Residuals: $+1$, $-1$, $0$, $+2$. Two points lie above the line, one below, and one on it.
- The largest residual belongs to $(6, 19)$.

Trap: "the line overestimates" means the line is too high, so the point is below it. Strong students flip this under time pressure. A point on the line is neither above nor below, so leave it out of both counts.`,
    },
    {
      id: 'stdt3-q3',
      type: 'quiz' as const,
      question: `On a scatterplot of weekly practice hours $x$ and free-throw percentage $y$, the line of best fit passes through the points $(3, 41)$ and $(9, 59)$. For what number of practice hours does the line predict a free-throw percentage of 95?`,
      options: [`$36$`, `$21$`, `$18$`, `$12$`],
      correctAnswer: 1,
      explanation: `The slope is $\\frac{59 - 41}{9 - 3} = 3$, so from $(9, 59)$ the line must rise $95 - 59 = 36$, which takes $36 \\div 3 = 12$ more hours: $x = 9 + 12 = 21$. The value $12$ stops at the change in $x$ from the point $(9, 59)$, and $18$ stops at the change from $(3, 41)$, so each forgets the starting $x$. The value $36$ is the needed rise in $y$, not a number of hours.`,
    },
    {
      id: 'stdt3-q4',
      type: 'quiz' as const,
      question: `A scatterplot shows the number of employees $x$ and the weekly sales $y$, in thousands of dollars, at 5 stores. The line of best fit is $y = 1.5x + 4$.

| $x$ | 2 | 4 | 6 | 8 | 10 |
|---|---|---|---|---|---|
| $y$ | 8 | 9 | 14 | 17 | 19 |

For how many of the 5 stores does the line of best fit overestimate the weekly sales?`,
      options: [`$4$`, `$3$`, `$2$`, `$1$`],
      correctAnswer: 3,
      explanation: `The line predicts 7, 10, 13, 16, and 19, so the residuals are $+1$, $-1$, $+1$, $+1$, and $0$. Only the store at $(4, 9)$ sits below the line, so the line overestimates 1 store. The value $3$ counts the points above the line, where the line underestimates, and $4$ counts every point off the line. The value $2$ adds the point at $(10, 19)$, which lies on the line.`,
    },
  ],
}
