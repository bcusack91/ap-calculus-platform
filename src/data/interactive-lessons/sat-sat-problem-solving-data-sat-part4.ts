export const satProbSolvDataPart4Data = {
  topicSlug: 'sat-problem-solving-data-sat',
  sections: [
    {
      id: 'psd4-intro',
      type: 'text' as const,
      content: `# Statistics: Center, Spread & Shape

**Part 4 of 7 — Mean, Median, Standard Deviation**

### Mean or Median? The Shape Decides

| Shape of the data | Mean vs. median | Better center |
|-------------------|-----------------|---------------|
| Symmetric | About equal | Either |
| Right-skewed (long tail of high values) | Mean $>$ median | Median |
| Left-skewed (long tail of low values) | Mean $<$ median | Median |
| One extreme value (outlier) | Mean pulled toward it | Median |

### When One Value Changes

| Change | Mean | Median | Range |
|--------|------|--------|-------|
| The largest value is made larger | Goes up | Stays the same | Goes up |
| A value above the mean is added | Goes up | Same or up | Same or up |
| An entry is corrected by $d$ | Changes by $\\frac{d}{n}$ | May not change | May not change |

### Worked Example 1 — Correcting an Entry

**The mean of $20$ scores is $74$. Then a score entered as $86$ turns out to be $68$. What is the corrected mean?**

| Step | Work |
|------|------|
| Change in the total | $68 - 86 = -18$ |
| Change in the mean | $\\frac{-18}{20} = -0.9$ |
| Corrected mean | $74 - 0.9 = 73.1$ |

### Worked Example 2 — Replacing the Largest Value

**In the data set $4, 7, 9, 12, 18$, the value $18$ is replaced by $30$. What happens to the mean, the median and the range?**

| Measure | Before | After |
|---------|--------|-------|
| Mean | $\\frac{50}{5} = 10$ | $\\frac{62}{5} = 12.4$ |
| Median | $9$ | $9$ |
| Range | $18 - 4 = 14$ | $30 - 4 = 26$ |

> **SAT Tip:** Changing an end value never moves the median as long as the middle value stays in the middle.`
    },
    {
      id: 'psd4-q1',
      type: 'quiz' as const,
      question: 'A dataset has values {2, 3, 3, 4, 4, 4, 5, 5, 100}. Which is the better measure of center?',
      options: [
        'Mean, because it is the only measure that uses every value',
        'Median, because the outlier 100 distorts the mean',
        'Mode, because the value 4 appears more often than any other',
        'Range, because it shows how far the data spread'
      ],
      correctAnswer: 1,
      explanation: 'The outlier 100 drags the mean to about 14.4, but most values are 2-5, so the mean describes almost none of the data. The range measures spread, not center. The median (4) better represents the typical value. On the SAT, when data has outliers, the median is usually the better measure.'
    },
    {
      id: 'psd4-text2',
      type: 'text' as const,
      content: `### Combining Groups: Weight Each Mean by Its Size

The mean of two groups together is NOT the average of the two means unless the groups are the same size. Add the totals, then divide by the total count.

### Worked Example 3 — Two Sections, One Mean

**Section A has $20$ students with a mean of $80$. Section B has $30$ students with a mean of $70$. What is the mean of all $50$ students?**

| Step | Work |
|------|------|
| Total for A | $20 \\times 80 = 1600$ |
| Total for B | $30 \\times 70 = 2100$ |
| Combined mean | $\\frac{3700}{50} = 74$ |

The planted answer is $75$, the plain average of $80$ and $70$.

### Worked Example 4 — Working Backward From the Whole

**Over $12$ games a player averages $15$ points. Over the first $8$ games the average was $18$. What was the average over the last $4$ games?**

| Step | Work |
|------|------|
| Total for all $12$ | $12 \\times 15 = 180$ |
| Total for the first $8$ | $8 \\times 18 = 144$ |
| Last $4$ games | $\\frac{180 - 144}{4} = 9$ |

> **SAT Tip:** If two groups have means $26$ and $34$ and the combined mean is $29$, the combined mean sits $3$ from one and $5$ from the other, so the group sizes are in the ratio $5 : 3$. The bigger group is the one the combined mean is closer to.

### Worked Example 5 — Mean and Median From a Frequency Table

| Number of pets | $0$ | $1$ | $2$ | $3$ |
|----------------|-----|-----|-----|-----|
| Students | $5$ | $8$ | $4$ | $3$ |

| Step | Work |
|------|------|
| Count | $5 + 8 + 4 + 3 = 20$ students |
| Mean | $\\frac{0(5) + 1(8) + 2(4) + 3(3)}{20} = \\frac{25}{20} = 1.25$ |
| Median | The 10th and 11th values are both $1$, so the median is $1$ |

### Worked Example 6 — "At Least" With Whole-Number Scores

**After $5$ quizzes a student's mean is $82$. Scores are whole numbers. What is the least score on quiz $6$ that makes the mean at least $84$?**

| Step | Work |
|------|------|
| Total so far | $5 \\times 82 = 410$ |
| Total needed | $6 \\times 84 = 504$ |
| Least score | $504 - 410 = 94$ |

If the needed score is not a whole number, round UP for "at least" and DOWN for "at most."

### Worked Example 7 — The Greatest Possible Value

**Five positive integers have a mean of $12$ and a median of $10$. The smallest is $6$. What is the greatest possible value of the largest?**

| Step | Work |
|------|------|
| Total | $5 \\times 12 = 60$ |
| Make the other four as small as allowed | $6, 6, 10, 10$ |
| Largest | $60 - 32 = 28$ |

### Box Plots and Histograms

- **Box plot:** the box runs from $Q_1$ to $Q_3$ (the middle half of the data), the line inside is the median, and the whiskers reach the least and greatest values. A longer box or longer whiskers means more spread.
- **Histogram:** each bar counts the values in an interval. You cannot read exact values, but you can find the interval that holds the median by counting. With bars of $4, 9, 5, 2$ for $0$–$9$, $10$–$19$, $20$–$29$, $30$–$39$, the 10th and 11th of the $20$ values are both in $10$–$19$.`
    },
    {
      id: 'psd4-quiz2',
      type: 'multiple-choice' as const,
      content: '**Advanced Statistics Problems** 🎯',
      exercise: {
        questions: [
          {
            question: 'Section A has 10 students with a mean score of 90. Section B has 30 students with a mean score of 70. What is the mean score of all 40 students?',
            options: ['$75$', '$80$', '$78$', '$72.5$'],
            correctAnswer: 0,
            explanation: 'Totals: $10 \\times 90 = 900$ and $30 \\times 70 = 2100$. Combined mean $= \\frac{3000}{40} = 75$. $80$ is the plain average of the two means, which ignores the group sizes.'
          },
          {
            question: 'The mean of 25 scores is 80. A score that was entered as 95 should have been 70. What is the corrected mean?',
            options: ['$79$', '$81$', '$55$', '$78$'],
            correctAnswer: 0,
            explanation: 'The total drops by $25$, so the mean drops by $\\frac{25}{25} = 1$, from $80$ to $79$. Getting $81$ moves the mean the wrong way.'
          },
          {
            question: 'A distribution is right-skewed. Which must be true?',
            options: ['Mean $>$ median', 'Mean $<$ median', 'Mean $=$ median', 'Mode $>$ mean'],
            correctAnswer: 0,
            explanation: 'Right-skewed = long tail to the right. The tail pulls the mean toward higher values, so mean $>$ median.'
          }
        ]
      }
    },
    {
      id: 'psd4-dropdown',
      type: 'dropdown-select' as const,
      content: '**Statistics Quick Check** — Select the correct answer.',
      exercise: {
        dropdowns: [
          'Data has an extreme outlier → best measure of center: [Median|Mean|Range|SD]',
          'Add 10 to every value → SD [stays the same|increases by 10|doubles|decreases]',
          'Right-skewed distribution → mean is [greater than median|less than median|equal to median|always 0]',
          'All values identical → SD = [0|1|undefined|the mean]'
        ],
        correctAnswers: ['Median', 'stays the same', 'greater than median', '0'],
        hint1: 'Outliers pull the mean but not the median.',
        hint2: 'Adding a constant shifts everything but doesn\'t change spread.',
        hint3: 'Right tail pulls the mean above the median.',
        explanation: 'Outliers → use median (resistant). Adding constant → SD unchanged (spread stays same). Right-skew → mean > median. Identical values → no spread → SD = 0.'
      }
    },
    {
      id: 'psd4-summary',
      type: 'text' as const,
      content: `## Key Takeaways — Choosing a Measure

| Situation | What to do |
|---|---|
| Skewed data or an outlier | Use the median; the mean is pulled toward the tail |
| One value changed or corrected | The total changes by $d$, the mean by $\\frac{d}{n}$ |
| Two groups combined | Add the totals, divide by the total count |
| "At least" or "at most" a mean | Find the needed total, then round the right way |
| Frequency table | Multiply each value by its count; find the median by position |`
    }
  ]
};
