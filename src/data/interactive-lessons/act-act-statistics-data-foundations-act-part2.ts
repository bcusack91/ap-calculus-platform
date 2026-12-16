export const lessonData = {
  topicSlug: 'act-statistics-data-foundations-act',
  sections: [
    {
      id: 'stdf2-intro',
      type: 'text' as const,
      content: `# Statistics & Data: Foundations

**Part 2 of 2 — Graphs, Box Plots and Scatterplots**

On the ACT, every graph has clear labels. Your job is to read the right numbers, then do one small step.

### Bar graphs and line graphs

A **bar graph** shows a count for each category as the height of a bar. To compare two bars, subtract their heights.

A **line graph** shows how something changes over time. The **change** between two points is the later value minus the earlier value. The steepest piece of the line is the biggest change.

**Worked example.** A line graph shows a library's visitors: 30 in week 1, 34 in week 2, 43 in week 3, and 47 in week 4. When did visits rise the most?

**Step 1.** Find each change: $34 - 30 = 4$, $43 - 34 = 9$, and $47 - 43 = 4$.

**Step 2.** The biggest change is $9$, from week 2 to week 3.

The trap: picking the period that ends at the highest point. Week 4 is the highest, but the rise into it was only $4$.

### Circle graphs

A **circle graph** (pie chart) splits a whole into parts. Each part, called a **sector**, is a percent of the total. To find how many are in a sector, multiply the percent, as a decimal, by the total.

**Worked example.** A circle graph shows the lunch choices of 300 students. The "Salad" sector is 30%. How many students chose salad?

**Step 1.** Write 30% as a decimal: $0.30$.

**Step 2.** Multiply: $0.30 \\times 300 = 90$ students.

The answer is $90$, not $30$. A percent is not a count of students.

### Box plots

A **box plot** shows five numbers: the minimum, the **first quartile** ($Q_1$), the median, the **third quartile** ($Q_3$), and the maximum. The box runs from $Q_1$ to $Q_3$ and holds the middle half of the data.

The **interquartile range** (IQR) is the length of the box: $Q_3 - Q_1$. The range uses the ends of the whiskers instead: maximum minus minimum.

### Scatterplots and the line of best fit

A **scatterplot** shows pairs of numbers as points.

- Points that rise from left to right show a **positive** association.
- Points that fall from left to right show a **negative** association.
- Points close to a line show a **strong** association. Loosely scattered points show a weak one.

A **line of best fit** runs through the middle of the points. To make a prediction, put the $x$-value into its equation.

**Worked example.** The line is $y = 4x + 10$. Predict $y$ when $x = 5$.

**Step 1.** Multiply first: $4 \\times 5 = 20$.

**Step 2.** Then add: $20 + 10 = 30$.`,
    },
    {
      id: 'stdf2-q1',
      type: 'quiz' as const,
      question: `A line graph shows the number of umbrellas a store sold each month: 40 in January, 52 in February, 57 in March, 61 in April, and 70 in May. Between which two consecutive months did sales increase the most?`,
      options: [`January to February`, `February to March`, `March to April`, `April to May`],
      correctAnswer: 0,
      explanation: `The increases are $52 - 40 = 12$, $57 - 52 = 5$, $61 - 57 = 4$, and $70 - 61 = 9$, so the biggest rise is from January to February. April to May ends at the highest point, but the rise into May was only $9$. March to April has the smallest rise of all.`,
    },
    {
      id: 'stdf2-q2',
      type: 'quiz' as const,
      question: `A circle graph shows the favorite season of 400 people in a survey. The sector labeled "Winter" is 15% of the circle. How many people chose winter?`,
      options: [`$340$`, `$60$`, `$54$`, `$15$`],
      correctAnswer: 1,
      explanation: `Multiply the percent by the total: $0.15 \\times 400 = 60$. The value $15$ is the percent, not a number of people, and $54$ is the sector's angle in degrees ($0.15 \\times 360$). The value $340$ is the number of people who did not choose winter.`,
    },
    {
      id: 'stdf2-q3',
      type: 'quiz' as const,
      question: `A box plot of the weights, in pounds, of the dogs at a shelter has minimum 20, first quartile 26, median 33, third quartile 41, and maximum 50. What is the interquartile range of the weights?`,
      options: [`$7$`, `$8$`, `$15$`, `$30$`],
      correctAnswer: 2,
      explanation: `The interquartile range is $Q_3 - Q_1 = 41 - 26 = 15$. The value $30$ is the range, $50 - 20$. The value $7$ runs only from $Q_1$ to the median, and $8$ runs only from the median to $Q_3$.`,
    },
    {
      id: 'stdf2-q4',
      type: 'quiz' as const,
      question: `A scatterplot shows the number of hours $x$ that each student studied and the student's quiz score $y$. The line of best fit is $y = 3x + 12$. What score does the line predict for a student who studied 6 hours?`,
      options: [`$15$`, `$18$`, `$21$`, `$30$`],
      correctAnswer: 3,
      explanation: `Substitute $x = 6$: $3(6) + 12 = 18 + 12 = 30$. The value $18$ stops after multiplying and leaves out the $12$. The value $21$ adds $3 + 6 + 12$, and $15$ adds $3 + 12$ and ignores the $6$ hours.`,
    },
    {
      id: 'stdf2-q5',
      type: 'quiz' as const,
      question: `A bar graph shows the number of books students borrowed from a library on four days. The bar heights are Monday 35, Tuesday 18, Wednesday 47, and Thursday 29. How many more books were borrowed on Wednesday than on Tuesday?`,
      options: [`$12$`, `$18$`, `$29$`, `$65$`],
      correctAnswer: 2,
      explanation: `Subtract the heights of the two bars: $47 - 18 = 29$. Adding them gives 65. Comparing Wednesday with Monday, the next tallest bar, gives 12, and 18 is the height for Tuesday alone.`,
    },
    {
      id: 'stdf2-q6',
      type: 'quiz' as const,
      question: `A scatterplot shows the age $x$ of each car on a lot and its price $y$. The points fall from the upper left to the lower right and lie close to a straight line. Which phrase best describes the association between age and price?`,
      options: [`Strong positive`, `Strong negative`, `Weak positive`, `Weak negative`],
      correctAnswer: 1,
      explanation: `Points that fall from left to right show a negative association: older cars cost less. Points close to a line make it strong. "Positive" would need points that rise from left to right, and "weak" would need points that are loosely scattered.`,
    },
  ],
}
