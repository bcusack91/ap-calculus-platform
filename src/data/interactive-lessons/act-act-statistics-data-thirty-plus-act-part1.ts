export const lessonData = {
  topicSlug: 'act-statistics-data-thirty-plus-act',
  sections: [
    {
      id: 'stdt1-chains',
      type: 'text' as const,
      content: `# Statistics & Data: 30+

**Part 1 of 3 — Totals, Chains and Missing Values**

Reminder: total = mean $\\times$ count. Every hard mean question is solved with totals, never by nudging means up and down.

### Chained means

When values are added one at a time and the mean is reported after each step, write the total at every stage. Each new value is the difference of two consecutive totals.

**Worked example.** The mean of 4 numbers is 15. With a fifth number, the mean is 17. With a sixth, the mean is 16. What is the sixth number?

- Totals: $4 \\times 15 = 60$, $5 \\times 17 = 85$, $6 \\times 16 = 96$.
- Sixth number: $96 - 85 = 11$. (The fifth was $85 - 60 = 25$.)

Trap: subtracting $96 - 60 = 36$, which is the fifth and sixth numbers together. Use consecutive totals only.

### Two unknowns from one total

Sometimes two values are added at once with one extra fact about them, such as "the second is 10 more than the first." The totals give their sum; the fact gives the split.

**Worked example.** After 3 games a player averaged 20 points. After 5 games the average was 22. The player scored 10 more points in the 5th game than in the 4th. How many points in the 5th game?

- Totals: $3 \\times 20 = 60$ and $5 \\times 22 = 110$, so games 4 and 5 sum to $50$.
- Let the 4th be $g$: $g + (g + 10) = 50$, so $g = 20$ and the 5th is $30$.

Shortcut: two numbers with sum $S$ and difference $D$ are $\\frac{S + D}{2}$ and $\\frac{S - D}{2}$. Here $\\frac{50 + 10}{2} = 30$.

Trap: answering $25$, the average of the two games, or $35$, which adds the whole gap to that average instead of half of it.`,
    },
    {
      id: 'stdt1-q1',
      type: 'quiz' as const,
      question: `A bakery's mean daily sales over its first 4 days were 21 loaves. After the 5th day, the mean for the 5 days was 24 loaves. After the 6th day, the mean for the 6 days was 22 loaves. How many loaves did the bakery sell on the 6th day?`,
      options: [`$12$`, `$22$`, `$36$`, `$48$`],
      correctAnswer: 0,
      explanation: `The totals are $4 \\times 21 = 84$, $5 \\times 24 = 120$, and $6 \\times 22 = 132$, so the 6th day's sales were $132 - 120 = 12$. The value $36$ is the 5th day ($120 - 84$), and $48$ subtracts nonconsecutive totals ($132 - 84$), which gives the 5th and 6th days together. The value $22$ assumes the new day matched the new mean.`,
    },
    {
      id: 'stdt1-q2',
      type: 'quiz' as const,
      question: `Jordan's mean score on the first 4 quizzes of a unit was 80. After 6 quizzes, the mean was 83. Jordan's score on the 6th quiz was 8 points lower than the score on the 5th quiz. What was Jordan's score on the 5th quiz?`,
      options: [`$85$`, `$89$`, `$93$`, `$97$`],
      correctAnswer: 2,
      explanation: `The totals are $4 \\times 80 = 320$ and $6 \\times 83 = 498$, so the last two quizzes sum to $178$, and the larger is $\\frac{178 + 8}{2} = 93$. The value $85$ is the 6th quiz score, and $89$ is the average of the two, which ignores the gap. The value $97$ adds the whole 8-point gap to that average instead of half of it.`,
    },
    {
      id: 'stdt1-weighted',
      type: 'text' as const,
      content: `### Weighted means run backward

A combined mean is a weighted mean, $\\frac{n_1 m_1 + n_2 m_2}{n_1 + n_2}$. Hard items give the combined mean and hide a group size or a frequency.

**Balance method.** Each group's distance from the combined mean, times its size, must balance. If 10 values average 60, $n$ values average 90, and the combined mean is 70, then $10(70 - 60) = n(90 - 70)$, so $100 = 20n$ and $n = 5$. Check: $\\frac{10(60) + 5(90)}{15} = \\frac{1050}{15} = 70$. The smaller group sits farther from the combined mean.

Trap: assuming equal group sizes. Equal sizes would put the combined mean exactly halfway, at 75.

### A missing frequency in a table

**Worked example.** The table shows how many hours each volunteer worked. The mean is 3 hours.

| Hours | 1 | 2 | 4 | 5 |
|---|---|---|---|---|
| Volunteers | 3 | 4 | $k$ | 2 |

What is $k$?

- Hours total: $1(3) + 2(4) + 4k + 5(2) = 21 + 4k$.
- Volunteers total: $3 + 4 + k + 2 = 9 + k$.
- Set $\\frac{21 + 4k}{9 + k} = 3$, so $21 + 4k = 27 + 3k$ and $k = 6$.

Balance check: the volunteers below 3 hours sit $3(2) + 4(1) = 10$ hours under the mean in total, and those above sit $k(1) + 2(2) = k + 4$ over it. So $k + 4 = 10$ and $k = 6$.

Trap one: dividing by 9, the known volunteers only, which leaves $k$ out of the count. Trap two: answering 15, the total number of volunteers, when the question asks for $k$.`,
    },
    {
      id: 'stdt1-q3',
      type: 'quiz' as const,
      question: `The table shows how many times each student in a reading club visited the library last month. The mean number of visits per student is 3.

| Visits | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Number of students | 2 | 5 | 8 | $x$ |

What is the value of $x$?`,
      options: [`$2.25$`, `$9$`, `$24$`, `$72$`],
      correctAnswer: 1,
      explanation: `The visits total $1(2) + 2(5) + 3(8) + 4x = 36 + 4x$ and the students total $15 + x$, so $36 + 4x = 3(15 + x)$ and $x = 9$. The value $2.25$ divides by only the 15 known students, leaving $x$ out of the count. The value $24$ is the total number of students once $x = 9$, and $72$ is the total number of visits.`,
    },
    {
      id: 'stdt1-q4',
      type: 'quiz' as const,
      question: `A class of 12 students had a mean score of 70 on a test. Some new students joined the class and took the same test, and their mean score was 85. The mean score of the whole class is now 76. How many new students joined?`,
      options: [`$6$`, `$8$`, `$18$`, `$20$`],
      correctAnswer: 1,
      explanation: `Balance the distances from 76: $12(76 - 70) = n(85 - 76)$, so $72 = 9n$ and $n = 8$. The value $18$ swaps the two distances ($12 \\times 9 = 6n$), and $20$ is the size of the whole class after the new students join. The value $6$ is how far the class mean moved, not a number of students.`,
    },
  ],
}
