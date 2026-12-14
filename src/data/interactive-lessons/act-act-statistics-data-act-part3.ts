export const actStatsDataPart3Data = {
  topicSlug: 'act-statistics-data-act',
  sections: [
    {
      id: 'std3-spread',
      type: 'text' as const,
      content: `
# Statistics & Data

**Part 3 of 3 — Spread, Box Plots and Scatterplots**

### Box plots and quartiles

A **box plot** draws five numbers: the minimum, the first quartile ($Q_1$), the median, the third quartile ($Q_3$), and the maximum. They cut the sorted data into four pieces, and **each piece holds about 25% of the values**.

- The box runs from $Q_1$ to $Q_3$ and holds the middle 50%.
- **Interquartile range:** $\\text{IQR} = Q_3 - Q_1$.

**Worked example:** For 3, 5, 6, 8, 11, 12, 15, 20, the median is 9.5. The lower half 3, 5, 6, 8 has median $Q_1 = 5.5$, and the upper half 11, 12, 15, 20 has median $Q_3 = 13.5$. The IQR is $13.5 - 5.5 = 8$.

**Worked example:** A box plot of 60 wait times has minimum 20, $Q_1 = 32$, median 40, $Q_3 = 46$, and maximum 70. About how many times are between 32 and 40? That is one of the four pieces: 25% of 60, or 15.

**Trap:** a long whisker means those values are spread out, not that there are more of them. A box plot also does not show the mean.

### Standard deviation

**Standard deviation** measures how far the values typically sit from the mean. The ACT asks you to compare it, not compute it.

Values packed near the mean give a small standard deviation (0 if all values are equal). Values far from the mean give a large one.

**Worked example:** Each list has mean 10. The list 9, 10, 10, 11 has a small standard deviation; 2, 4, 16, 18 has a large one, because every value is far from 10.

- Adding the same number to every value shifts the mean but leaves the standard deviation and range unchanged.
- Multiplying every value by 3 multiplies the mean, the range, and the standard deviation by 3.
- New values equal to the mean keep the mean the same and make the standard deviation smaller.

**Trap:** choosing the list with the widest range. What counts is the typical distance from the mean.
`,
    },
    {
      id: 'std3-q1',
      type: 'quiz' as const,
      question: 'A box plot summarizes 120 delivery times, in minutes: minimum 15, first quartile 22, median 28, third quartile 37, and maximum 55. About how many of the deliveries took more than 37 minutes?',
      options: ['9', '15', '18', '30'],
      correctAnswer: 3,
      explanation: 'The values above the third quartile are the top 25% of the data, and 25% of 120 is 30. The value 18 is the length of the upper whisker in minutes ($55 - 37$), and 15 is the IQR ($37 - 22$); both are numbers of minutes, not numbers of deliveries. The value 9 is $37 - 28$.',
    },
    {
      id: 'std3-q2',
      type: 'quiz' as const,
      question: 'Which of the following data sets has the smallest standard deviation?',
      options: ['10, 20, 30, 40, 50', '1, 1, 5, 9, 9', '0, 5, 5, 5, 10', '101, 102, 103, 104, 105'],
      correctAnswer: 3,
      explanation: 'In 101, 102, 103, 104, 105 the mean is 103 and no value is more than 2 away from it, the tightest cluster of the four. The size of the numbers does not matter, only their distance from the mean. In 1, 1, 5, 9, 9 four values sit 4 away from the mean, in 0, 5, 5, 5, 10 two values sit 5 away, and in 10, 20, 30, 40, 50 the values are up to 20 away.',
    },
    {
      id: 'std3-scatter',
      type: 'text' as const,
      content: `
### Scatterplots

A **scatterplot** shows pairs of values as points $(x, y)$. Look at the overall direction:

| Pattern, left to right | Association |
|---|---|
| Points rise | **Positive**: as $x$ increases, $y$ tends to increase |
| Points fall | **Negative**: as $x$ increases, $y$ tends to decrease |
| No pattern | None |

The closer the points hug a straight line, the **stronger** the association.

### Line of best fit

A **line of best fit** runs through the middle of the points. It gives a **predicted** $y$ for any $x$: substitute.

**Worked example:** A scatterplot shows the height $y$, in centimeters, of plants $x$ weeks after planting. The line of best fit is $y = 3.5x + 6$.

- Predicted height at week 8: $3.5(8) + 6 = 34$ cm.
- The slope, 3.5, is the predicted growth per week. The 6 is the predicted height at week 0.
- One plant measured 31 cm at week 8. Its point $(8, 31)$ lies **below** the line, 3 cm less than predicted. A point **above** the line has an actual value greater than predicted.

To count the points above a line, compare each point's actual $y$ with the line's $y$ at the same $x$.

**When no equation is given**, read two points that are on the line and find its rate.

**Worked example:** A line of best fit passes through $(2, 40)$ and $(6, 60)$. What does it predict at $x = 10$?

1. Rate: $\\frac{60 - 40}{6 - 2} = 5$ per unit of $x$.
2. From $x = 6$ to $x = 10$ is 4 more units: $60 + 4(5) = 80$.

**Trap:** scaling a point in proportion ($60 \\times \\frac{10}{6} = 100$). That works only for a line through the origin.
`,
    },
    {
      id: 'std3-q3',
      type: 'quiz' as const,
      question: 'A scatterplot shows the number of years $x$ that employees have worked at a company and their hourly wage $y$, in dollars. The line of best fit is $y = 1.2x + 12$. What hourly wage, in dollars, does the line predict for an employee who has worked 15 years?',
      options: ['13.2', '18', '28.2', '30'],
      correctAnswer: 3,
      explanation: 'Substitute $x = 15$: $1.2(15) + 12 = 18 + 12 = 30$. The value 18 stops after multiplying and leaves out the 12, and 13.2 adds 1.2 and 12 without using the 15 years. The value 28.2 adds all three numbers instead of multiplying the slope by $x$.',
    },
    {
      id: 'std3-q4',
      type: 'quiz' as const,
      question: 'On a scatterplot of weekly practice hours $x$ and recital score $y$, the line of best fit passes through the points $(4, 62)$ and $(10, 80)$. What score does the line predict for a student who practices 14 hours per week?',
      options: ['74', '83', '92', '112'],
      correctAnswer: 2,
      explanation: 'The line rises $80 - 62 = 18$ points over 6 hours, or 3 points per hour, so 4 more hours past 10 gives $80 + 4(3) = 92$. The value 112 scales 80 by $\\frac{14}{10}$, which would only work for a line through the origin. The value 83 adds a single hour of increase, and 74 adds the 12 points to 62 instead of to 80.',
    },
  ],
}
