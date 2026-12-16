export const lessonData = {
  topicSlug: 'act-statistics-data-foundations-act',
  sections: [
    {
      id: 'stdf1-intro',
      type: 'text' as const,
      content: `# Statistics & Data: Foundations

**Part 1 of 2 — Mean, Median, Mode and Range**

A **data set** is a list of numbers, such as test scores or ages. Four numbers describe a data set, and the ACT asks about all four.

### The mean

The **mean** is the average. Add all the values, then divide by how many values there are.

**Worked example.** A student read 4, 7, 2, 5, and 7 pages. What is the mean?

**Step 1.** Add: $4 + 7 + 2 + 5 + 7 = 25$.

**Step 2.** Count the values: there are $5$.

**Step 3.** Divide: $25 \\div 5 = 5$. The mean is $5$ pages.

### The median

The **median** is the middle value. First put the values in order from smallest to largest.

- With an odd number of values, the median is the one in the middle.
- With an even number of values, there are two middle values. The median is their mean.

**Worked example.** Find the median of 9, 3, 6, 12, 4, 10.

**Step 1.** Put them in order: 3, 4, 6, 9, 10, 12.

**Step 2.** There are $6$ values, so the middle two are the 3rd and 4th: $6$ and $9$.

**Step 3.** Average them: $(6 + 9) \\div 2 = 7.5$. The median is $7.5$.

The trap: taking the middle of the list before sorting it. The unsorted list has $6$ and $12$ in the middle, which gives $9$, a wrong answer.

### The mode and the range

- The **mode** is the value that appears most often. If two values tie, both are modes. If no value repeats, there is no mode.
- The **range** is the largest value minus the smallest value. For 3, 4, 6, 9, 10, 12 the range is $12 - 3 = 9$.

The range is always a subtraction, never just the largest value.

### Data in a table or a plot

The ACT often shows data as a picture instead of a list.

- **Frequency table:** one row lists the values, and the other row says how many times each value occurs. That count is the value's **frequency**.
- **Dot plot:** each dot is one piece of data. Count the dots to find how many values there are.
- **Stem-and-leaf plot:** the stem is the tens digit and each leaf is a ones digit. The row "4 | 2 7" means 42 and 47.

**Worked example.** A frequency table shows pets per home: 0 pets in 4 homes, 1 pet in 9 homes, and 2 pets in 5 homes. What is the mode?

**Step 1.** Find the biggest frequency: $9$.

**Step 2.** Read the value above it: $1$ pet. The mode is $1$, not $9$. The frequency only tells you which value wins.`,
    },
    {
      id: 'stdf1-q1',
      type: 'quiz' as const,
      question: `A plant grew 3, 8, 2, 6, 5, and 6 centimeters during six weeks. What is the mean growth, in centimeters per week?`,
      options: [`$5$`, `$5.5$`, `$6$`, `$30$`],
      correctAnswer: 0,
      explanation: `The total is $3 + 8 + 2 + 6 + 5 + 6 = 30$, and $30 \\div 6 = 5$. The value $5.5$ is the median of the sorted list 2, 3, 5, 6, 6, 8, and $6$ is the mode. The value $30$ is the total before dividing by the $6$ weeks.`,
    },
    {
      id: 'stdf1-q2',
      type: 'quiz' as const,
      question: `The ages of the 6 members of a swim relay squad are 15, 11, 18, 13, 16, and 12. What is the median age?`,
      options: [`$7$`, `$13$`, `$14$`, `$15.5$`],
      correctAnswer: 2,
      explanation: `In order the ages are 11, 12, 13, 15, 16, 18, so the median is the mean of the two middle ages: $(13 + 15) \\div 2 = 14$. The value $15.5$ averages $18$ and $13$, the middle of the unsorted list. The value $13$ uses only one of the two middle ages, and $7$ is the range.`,
    },
    {
      id: 'stdf1-q3',
      type: 'quiz' as const,
      question: `The table shows the shoe sizes of the 18 students in a gym class.

| Shoe size | 7 | 8 | 9 | 10 |
|---|---|---|---|---|
| Number of students | 3 | 5 | 6 | 4 |

What is the mode of the shoe sizes?`,
      options: [`$6$`, `$9$`, `$10$`, `$18$`],
      correctAnswer: 1,
      explanation: `The mode is the size with the biggest frequency, and $6$ students wear size $9$, more than any other size. The value $6$ is that frequency, not the shoe size. The value $10$ is the largest size, and $18$ is the number of students.`,
    },
    {
      id: 'stdf1-q4',
      type: 'quiz' as const,
      question: `The stem-and-leaf plot shows the heights, in inches, of 8 tomato plants.

| Stem | Leaf |
|---|---|
| 1 | 4 9 |
| 2 | 0 3 3 7 |
| 3 | 1 5 |

What is the range of the heights?`,
      options: [`$1$`, `$2$`, `$21$`, `$35$`],
      correctAnswer: 2,
      explanation: `The shortest plant is $14$ inches and the tallest is $35$ inches, so the range is $35 - 14 = 21$. The value $2$ subtracts only the stems ($3 - 1$), and $1$ subtracts only the last and first leaves ($5 - 4$). The value $35$ is the tallest height, not a difference.`,
    },
    {
      id: 'stdf1-q5',
      type: 'quiz' as const,
      question: `A dot plot shows the number of goals a team scored in each game this season. There are 4 dots above 0, 6 dots above 1, 3 dots above 2, and 2 dots above 3. How many games did the team play this season?`,
      options: [`$4$`, `$6$`, `$15$`, `$18$`],
      correctAnswer: 2,
      explanation: `Each dot is one game, so count all the dots: $4 + 6 + 3 + 2 = 15$. The value 18 is the number of goals, $6(1) + 3(2) + 2(3)$. There are 4 stacks of dots, and 6 is the tallest stack.`,
    },
  ],
}
