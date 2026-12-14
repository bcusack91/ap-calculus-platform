export const lessonData = {
  topicSlug: 'act-statistics-data-thirty-plus-act',
  sections: [
    {
      id: 'stdt2-median',
      type: 'text' as const,
      content: `# Statistics & Data: 30+

**Part 2 of 3 — Medians, Histograms and Circle Graphs**

Reminder: for $n$ sorted values, the median is value number $\\frac{n + 1}{2}$; for even $n$ it is the mean of values $\\frac{n}{2}$ and $\\frac{n}{2} + 1$.

### Adding a value to hit a target median

Adding one value to an odd-sized set makes the count even, so the new median is the mean of two middle values. Decide which two values become the middle before writing any equation.

**Worked example.** Seven scores are 12, 18, 21, 26, 30, 35, 41 (median 26). An 8th score is added, and the median becomes 24. What is the 8th score?

- With 8 scores, the median is the mean of the 4th and 5th.
- A median below 26 means the new score lands below 26, so 26 becomes the 5th value. The 4th is the new score $s$ or 21.
- If $s$ is the 4th: $\\frac{s + 26}{2} = 24$, so $s = 22$, which does sit between 21 and 26. It checks.

Trap: adding the target itself. Adding 24 gives $\\frac{24 + 26}{2} = 25$. The new value must sit far enough below 26 to pull the average down to 24.

### What a histogram cannot tell you

A histogram shows how many values fall in each interval, not the values themselves. It can locate the median's interval, but it cannot give the exact mean, the exact range, or the single most common value.

**Worked example.** Bars for 0 to 9, 10 to 19, 20 to 29, and 30 to 39 have heights 5, 9, 6, and 4 (24 values). The median is the mean of the 12th and 13th values. Running totals of 5 and 14 place both in the 10 to 19 bar, so the median must be from 10 to 19.

Trap: if the two middle positions fall in different bars, the median is known only to lie somewhere across both intervals. Check both positions, not just one, and never assume the tallest bar holds the median.`,
    },
    {
      id: 'stdt2-q1',
      type: 'quiz' as const,
      question: `The stem-and-leaf plot shows 9 values.

| Stem | Leaf |
|---|---|
| 1 | 4 9 |
| 2 | 2 5 9 |
| 3 | 3 6 |
| 4 | 0 7 |

A 10th value is added, and the median of the 10 values is 28. What is the 10th value?`,
      options: [`$27$`, `$28$`, `$29$`, `$31$`],
      correctAnswer: 0,
      explanation: `The 9 values in order are 14, 19, 22, 25, 29, 33, 36, 40, 47, with median 29. With 10 values the median is the mean of the 5th and 6th, so the new value $v$ must land between 25 and 29 and become the 5th: $\\frac{v + 29}{2} = 28$ gives $v = 27$. Adding 28 itself gives a median of 28.5, and 29 leaves it at 29. The value 31 pairs the new value with 25 instead of 29, and adding 31 actually makes the median 30.`,
    },
    {
      id: 'stdt2-q2',
      type: 'quiz' as const,
      question: `A histogram shows the commute times, in whole minutes, of 40 workers. The bar heights are 8 for 0 to 9 minutes, 12 for 10 to 19 minutes, 9 for 20 to 29 minutes, 7 for 30 to 39 minutes, and 4 for 40 to 49 minutes. Which of the following statements must be true?`,
      options: [`The median commute time is from 10 to 19 minutes.`, `The median commute time is from 10 to 29 minutes.`, `The median commute time is from 20 to 29 minutes.`, `The range of the commute times is 49 minutes.`],
      correctAnswer: 1,
      explanation: `The median is the mean of the 20th and 21st times. Running totals of 8 and 20 put the 20th time in the 10 to 19 bar and the 21st in the 20 to 29 bar, so the median is only known to lie from 10 to 29. Choosing 10 to 19 trusts the tallest bar and the 20th time alone, and choosing 20 to 29 uses only the 21st time; the median could be 15 or 24. A histogram does not show the exact shortest or longest time, so the range need not be 49.`,
    },
    {
      id: 'stdt2-circle',
      type: 'text' as const,
      content: `### Circle graphs from a difference

When the total is hidden, a difference between two sectors gives it. Subtract the percents, match that difference to the given count, and scale up to the whole.

**Worked example.** A circle graph shows a theater's ticket sales: adult 46%, student 28%, child 16%, and senior for the rest. There were 270 more adult tickets than child tickets. How many senior tickets were sold?

- Adult minus child is $46\\% - 16\\% = 30\\%$, and 30% of the total is 270, so the total is $270 \\div 0.30 = 900$.
- Senior is $100\\% - 46\\% - 28\\% - 16\\% = 10\\%$, and $0.10 \\times 900 = 90$.

Trap one: taking 10% of 270, which applies the senior percent to the difference instead of the total. Trap two: stopping at 900, the total, when the question asks for one sector.

### Angles instead of percents

A full circle is 360°, so a sector's share is its angle divided by 360°. When two angles and a count difference are given, every degree stands for the same number of people.

**Worked example.** In a circle graph of votes, the red sector is 150° and the blue sector is 90°. Red has 40 more votes than blue. How many votes were cast in all?

- The difference $150° - 90° = 60°$ stands for 40 votes, so each degree is $\\frac{40}{60} = \\frac{2}{3}$ of a vote.
- The whole circle is $360 \\times \\frac{2}{3} = 240$ votes.

Trap: treating degrees as percents. Reading 60° as 60% and computing $40 \\div 0.60$ gives about 67, which is not the total. Scale through 360, never through 100.`,
    },
    {
      id: 'stdt2-q3',
      type: 'quiz' as const,
      question: `A circle graph shows how a soccer club spends its budget: equipment 42%, travel 24%, food 12%, and uniforms for the rest. The club spends 2,700 dollars more on equipment than on food. How many dollars does the club spend on uniforms?`,
      options: [`$594$`, `$1{,}080$`, `$1{,}980$`, `$9{,}000$`],
      correctAnswer: 2,
      explanation: `Equipment minus food is $42\\% - 12\\% = 30\\%$, so 30% of the budget is 2,700 dollars and the budget is $2{,}700 \\div 0.30 = 9{,}000$ dollars. Uniforms get $100\\% - 42\\% - 24\\% - 12\\% = 22\\%$, and $0.22 \\times 9{,}000 = 1{,}980$. The value $594$ takes 22% of the 2,700-dollar difference instead of the budget, $1{,}080$ is the food sector, and $9{,}000$ is the whole budget.`,
    },
    {
      id: 'stdt2-q4',
      type: 'quiz' as const,
      question: `In a circle graph of a survey on favorite sports, the soccer sector has a central angle of 126° and the basketball sector has a central angle of 72°. In the survey, 27 more people chose soccer than chose basketball. How many people were surveyed?`,
      options: [`$50$`, `$63$`, `$99$`, `$180$`],
      correctAnswer: 3,
      explanation: `The difference $126° - 72° = 54°$ stands for 27 people, so each degree is half a person and the full 360° is 180 people. The value $50$ reads 54° as 54% and computes $27 \\div 0.54$. The value $63$ is the soccer count alone, and $99$ adds the soccer and basketball counts.`,
    },
  ],
}
