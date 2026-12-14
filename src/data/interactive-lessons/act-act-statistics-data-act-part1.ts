export const actStatsDataPart1Data = {
  topicSlug: 'act-statistics-data-act',
  sections: [
    {
      id: 'std1-center',
      type: 'text' as const,
      content: `
# Statistics & Data

**Part 1 of 3 — Mean, Median, Mode and Range**

### The four measures

| Measure | How to find it | For 3, 8, 8, 10, 16 |
|---|---|---|
| **Mean** (average) | Add the values, divide by how many | $\\frac{45}{5} = 9$ |
| **Median** | Sort, then take the middle value | 8 |
| **Mode** | The value that appears most often | 8 |
| **Range** | Largest minus smallest | $16 - 3 = 13$ |

With an **even** number of values there are two middle values, and the median is their average. Always **sort first**.

### Worked example: all four from one list

A player scored 14, 6, 21, 9, 6, and 16 points in six games. What is the median?

1. Sort: 6, 6, 9, 14, 16, 21.
2. Six values, so the middle two are the 3rd and 4th: 9 and 14.
3. Median $= \\frac{9 + 14}{2} = 11.5$.

For the same list, the mean is $\\frac{72}{6} = 12$, the mode is 6, and the range is $21 - 6 = 15$.

**Trap:** the middle two entries of the unsorted list, 21 and 9, average to 15. Wrong choices are often the other measures.

### When a value is added or changed

The **mean** uses every value, so one extreme value (an **outlier**) pulls it. The **median** depends only on the middle position, so an outlier barely moves it.

**Worked example:** In the list above, the 21 is corrected to 51. What happens to the mean and the median?

- The total rises by 30, so the mean rises by $\\frac{30}{6} = 5$, from 12 to 17.
- Sorted, the list is 6, 6, 9, 14, 16, 51. The middle two are still 9 and 14, so the median stays 11.5.

A value added above the mean raises the mean; one below lowers it. An added value also changes the count, so find the median's new middle position.
`,
    },
    {
      id: 'std1-q1',
      type: 'quiz' as const,
      question: 'The ages, in years, of 7 cousins are 12, 5, 9, 17, 5, 14, and 8. What is the median age?',
      options: ['5', '9', '10', '17'],
      correctAnswer: 1,
      explanation: 'Sorted, the ages are 5, 5, 8, 9, 12, 14, 17, and the 4th of the 7 values is 9. The value 17 is the middle entry of the unsorted list. The value 5 is the mode, and 10 is the mean ($70 \\div 7$).',
    },
    {
      id: 'std1-q2',
      type: 'quiz' as const,
      question: 'Five houses on a street sold for 180, 195, 200, 210, and 215 thousand dollars. A sixth house on the street then sold for 500 thousand dollars. Compared with the first five sales, how do the mean and the median of all six sales change, in thousands of dollars?',
      options: [
        'The mean rises by 50, and the median rises by 5.',
        'The mean rises by 50, and the median stays the same.',
        'The mean rises by 5, and the median rises by 50.',
        'The mean rises by 50, and the median rises by 50.',
      ],
      correctAnswer: 0,
      explanation: 'The first five sales total 1,000, so the mean is 200; with the sixth the total is 1,500 and the mean is $1{,}500 \\div 6 = 250$, a rise of 50. The median moves from the 3rd value, 200, to the average of the 3rd and 4th, $\\frac{200 + 210}{2} = 205$, a rise of 5. Saying the median stays the same forgets that six values have a new middle position, and a median rise of 50 treats the median as if the outlier pulled it the way it pulls the mean.',
    },
    {
      id: 'std1-sums',
      type: 'text' as const,
      content: `
### Think in totals

The most useful fact about the mean:

$$\\text{total} = \\text{mean} \\times \\text{count}$$

Turn every mean into a total, then add or subtract.

**Worked example (missing value):** The mean of 5 quiz scores is 82. Four of the scores are 75, 80, 88, and 90. What is the fifth score?

1. Total needed: $5 \\times 82 = 410$.
2. Known scores: $75 + 80 + 88 + 90 = 333$.
3. Fifth score: $410 - 333 = 77$.

**Worked example (score needed):** After 4 rounds a bowler's mean is 150. What must the bowler score in round 5 for the mean of all 5 rounds to be 156? The total needed is $5 \\times 156 = 780$ and the total so far is $4 \\times 150 = 600$, so round 5 must be 180.

**Worked example (value removed):** The mean of 6 numbers is 15. One number is removed, and the mean of the other 5 is 16. The totals are 90 and 80, so the removed number is 10.

### Weighted mean

When groups have different sizes, you cannot average the group means. Rebuild each group's total, add, and divide by the combined count.

**Worked example:** A store sold 30 shirts at 12 dollars each and 10 shirts at 20 dollars each. What was the mean price per shirt?

$$\\frac{30(12) + 10(20)}{30 + 10} = \\frac{560}{40} = 14$$

**Trap:** averaging 12 and 20 gives 16. As a check, the true mean sits closer to the mean of the larger group.

**Percent weights** work the same way: multiply each score by its weight and add. If homework counts 40% and tests count 60%, a homework average of 90 and a test average of 80 give $0.40(90) + 0.60(80) = 36 + 48 = 84$.
`,
    },
    {
      id: 'std1-q3',
      type: 'quiz' as const,
      question: 'The mean of 6 numbers is 24. Five of the numbers are 15, 22, 25, 28, and 33. What is the sixth number?',
      options: ['20.5', '21', '24', '24.6'],
      correctAnswer: 1,
      explanation: 'The six numbers total $6 \\times 24 = 144$, and the five known numbers total 123, so the sixth is $144 - 123 = 21$. The value 24 just repeats the mean, and 24.6 is the mean of the five known numbers. The value 20.5 divides 123 by 6.',
    },
    {
      id: 'std1-q4',
      type: 'quiz' as const,
      question: 'On a basketball team, the 8 guards have a mean height of 72 inches and the 4 centers have a mean height of 81 inches. What is the mean height, in inches, of all 12 players?',
      options: ['75', '76.5', '78', '81'],
      correctAnswer: 0,
      explanation: 'Rebuild the totals: $8(72) + 4(81) = 576 + 324 = 900$, and $900 \\div 12 = 75$. The value 76.5 averages 72 and 81 as if the groups were the same size, and 78 swaps the group sizes. The value 81 is the centers\' mean alone; the combined mean must fall between the two group means.',
    },
  ],
}
