export const lessonData = {
  topicSlug: 'sat-statistics-data-interpretation-advanced',
  sections: [
    {
      id: 'sdi-adv-p2-traps',
      type: 'text' as const,
      content: `# Statistics & Data Interpretation: Traps & Speed

**Part 2 of 3 — The Distractor Species**

### Archetype 5: Frequency Tables

A frequency table is a long list written compactly. A row "2 | 8" means the value 2 appears 8 times.

- **Mean:** multiply each value by its count, add, divide by the total count.
- **Median:** find the middle position, then run a cumulative count down the table until you reach it. With $n$ values the middle is position $\\frac{n+1}{2}$ for odd $n$, and the average of positions $\\frac{n}{2}$ and $\\frac{n}{2} + 1$ for even $n$.

### Worked Example: Mean and Median From a Table

| Books read | Students |
|---|---|
| 0 | 9 |
| 1 | 8 |
| 2 | 4 |
| 3 | 3 |
| 4 | 1 |

There are 25 students. Total books: $0(9) + 1(8) + 2(4) + 3(3) + 4(1) = 29$, so the mean is $29/25 = 1.16$. The median is the 13th value. Cumulative counts run 9, 17, so positions 10 through 17 are all 1 and the median is $1$.

**Planted choices:** $2$, the middle row of the table, and $4$, the median of the counts column. When a table has two count columns, one per group, do each column separately. Equal group sizes do not make the means equal.

### Worked Example: The Median Moves When the Top Grows

**Ten more students, each of whom read 4 books, are added to the table. By how much does the median increase?**

Now $n = 35$ and the median is the 18th value. Cumulative counts run 9, 17, 21, so the 18th value is 2. The median rises from 1 to 2, an increase of $1$. **Trap:** $0$, on the theory that values added at the top cannot touch the middle. They do not change the middle values, but they move the middle position, here from 13th to 18th, across a row boundary. With even $n$, if the two middle positions fall in different rows, the median is their average, such as 1.5.

### Archetype 6: Comparing Standard Deviations

You never compute a standard deviation on the SAT. You compare two, using one idea: standard deviation measures how far values typically lie from the mean.

**Set J is 12, 14, 15, 15, 16, 18. Set K is 3, 9, 15, 15, 21, 27. Both have mean 15 and median 15.** K's values lie up to 12 from the mean and J's at most 3, so K has the greater standard deviation.

### Standard Deviation From a Table

Look at where the counts pile up.

| Rating | Shop R | Shop S |
|---|---|---|
| 1 | 5 | 1 |
| 2 | 2 | 3 |
| 3 | 2 | 8 |
| 4 | 2 | 3 |
| 5 | 5 | 1 |

Both shops have 16 ratings, mean 3, median 3. Shop S is piled at the center. Shop R has 10 of 16 ratings two points from the mean, so R has the greater standard deviation.

### Standard Deviation: The Planted Choices

Three wrong statements recur: "equal, because the means and medians are equal" (center says nothing about spread); "greater for the set with more distinct values"; "cannot be determined without calculating." When one set is plainly farther from a shared mean, the comparison is settled by inspection.`
    },
    {
      id: 'sdi-adv-p2-q1',
      type: 'quiz' as const,
      question: 'The frequency table shows the number of pets in each of 20 households.\n\n| Number of pets | Households |\n|---|---|\n| 0 | 6 |\n| 1 | 5 |\n| 2 | 4 |\n| 3 | 3 |\n| 6 | 2 |\n\nBy how much does the mean number of pets per household exceed the median?',
      options: [
        '$0.2$',
        '$1.4$',
        '$0.7$',
        '$1.7$'
      ],
      correctAnswer: 2,
      explanation: 'The total is $0(6) + 1(5) + 2(4) + 3(3) + 6(2) = 34$ pets, so the mean is $34/20 = 1.7$. The 10th and 11th values both fall in the row for 1 pet (positions 7 through 11), so the median is 1 and the difference is $0.7$. The value $1.7$ is the mean alone. The value $1.4$ uses the average of the five row labels, $12/5 = 2.4$, as the mean, and $0.2$ takes the median to be 1.5 by placing the 11th value in the next row.'
    },
    {
      id: 'sdi-adv-p2-q2',
      type: 'quiz' as const,
      question: 'The frequency table shows the number of absences last month for the 30 employees of a company.\n\n| Absences | Employees |\n|---|---|\n| 0 | 8 |\n| 1 | 7 |\n| 2 | 9 |\n| 3 | 4 |\n| 4 | 2 |\n\nSix employees who each had 4 absences are then added to the data. By how much does the median number of absences increase?',
      options: [
        '$0.5$',
        '$0$',
        '$1$',
        '$2$'
      ],
      correctAnswer: 0,
      explanation: 'With 30 employees the median averages the 15th and 16th values: cumulative counts 8, 15, 24 put the 15th at 1 and the 16th at 2, so the median is 1.5. With 36 employees it averages the 18th and 19th values, both 2, so the median is 2 and the increase is $0.5$. The value $0$ assumes values added at the top cannot move the middle position. The value $1$ takes the old median to be 1, using only the 15th value, and $2$ is the new median, not the change.'
    },
    {
      id: 'sdi-adv-p2-speed',
      type: 'text' as const,
      content: `### Trap 1: "Greatest Possible" Under a Fixed Total

**A set of five positive integers has a mean of 15 and a median of 13. The least value is 6 and the greatest is 30. What is the greatest possible value of the second-largest number?**

In order the set is $6, b, 13, d, 30$. The total is $5(15) = 75$, so $b + d = 26$. To make $d$ large, make $b$ as small as the order allows: $b = 6$, $d = 20$, and $13 \\le 20 \\le 30$ holds.

**Planted choices:** $13$ puts $b$ at its largest, which gives the least possible $d$. $30$ is the greatest value, not the second-largest. With a fixed total, push one value up by pushing the others down to their limits.

### Trap 2: A Target Mean With Whole-Number Scores

**After 6 laps a swimmer's mean lap time is 48.5 seconds. Lap times are recorded in whole seconds. What is the slowest seventh lap that keeps the mean for all 7 laps at most 47.8 seconds?**

Total so far: $6(48.5) = 291$. Allowed total: $7(47.8) = 334.6$. So $s \\le 43.6$, and the answer is $43$.

**Planted choices:** $43.6$ is not a whole number of seconds. $44$ rounds to the nearest and breaks the condition. $47.1$ subtracts the 0.7 gap once instead of once per completed lap.

"At most" rounds the bound **down**. "At least" rounds it **up**: a needed score of at least 93.2 means 94.

### Trap 3: The Same Change Applied to Every Value

**A data set has mean 14 and median 12. Every value is decreased by 4, and each result is then tripled. What are the new mean and median?**

Each value $x$ becomes $3(x - 4)$ and the order of the values is preserved, so the mean and the median follow the same rule: mean $3(14 - 4) = 30$, median $3(12 - 4) = 24$. **Planted choices:** mean 38 and median 32 reverse the order of operations, computing $3x - 4$. A mixed choice does one statistic each way.

Spread follows a different rule. Adding or subtracting a constant moves every value together and leaves the range and standard deviation unchanged. Multiplying by 3 triples both. So $3(x - 4)$ triples the standard deviation, and the 4 has no effect on it.

### Speed Rules

- One value changes by $d$: the mean changes by $d/n$. No need to rebuild the total.
- Two groups: decide which is bigger before computing. The answer is on that side of the midpoint, which usually removes two choices.
- Read the last sentence twice. Change or new value? Mean or median? A count or a mean? The intermediate result is always among the choices.`
    },
    {
      id: 'sdi-adv-p2-q3',
      type: 'quiz' as const,
      question: 'A data set of 12 values has a mean of 25 and a median of 22. Every value in the data set is first halved, and then 6 is added to every resulting value. Which of the following describes the mean and the median of the final data set?',
      options: [
        'The mean is 15.5 and the median is 14.',
        'The mean is 18.5 and the median is 14.',
        'The mean is 12.5 and the median is 11.',
        'The mean is 18.5 and the median is 17.'
      ],
      correctAnswer: 3,
      explanation: 'Each value $x$ becomes $\\frac{x}{2} + 6$, and the mean and median transform the same way: $\\frac{25}{2} + 6 = 18.5$ and $\\frac{22}{2} + 6 = 17$. The pair 15.5 and 14 adds 6 before halving, reversing the stated order. The pair 12.5 and 11 halves and never adds the 6, and the pair 18.5 and 14 uses the correct order for the mean but the reversed order for the median.'
    },
    {
      id: 'sdi-adv-p2-q4',
      type: 'quiz' as const,
      question: 'A set of five positive integers has a mean of 18 and a median of 20. The least value in the set is 9 and the greatest value is 25. What is the least possible value of the second-smallest number in the set?',
      options: [
        '$9$',
        '$11$',
        '$16$',
        '$18$'
      ],
      correctAnswer: 1,
      explanation: 'In order the set is $9, b, 20, d, 25$ with total $5(18) = 90$, so $b + d = 36$. To make $b$ as small as possible, make $d$ as large as possible, $d = 25$, which gives $b = 11$. The value $9$ lets $b$ equal the least value but would force $d = 27$, above the greatest value. The value $16$ puts $d$ at its minimum of 20, which gives the greatest possible $b$, and $18$ splits the 36 evenly, which the order forbids because $d$ must be at least 20.'
    }
  ]
};
