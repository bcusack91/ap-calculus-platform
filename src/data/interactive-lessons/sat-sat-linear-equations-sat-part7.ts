export const satLinearEquationsPart7Data = {
  topicSlug: 'sat-linear-equations-sat',
  sections: [
    {
      id: 'le7-intro',
      type: 'text' as const,
      content: `# Linear Equations & Inequalities

**Part 7 of 7 — Harder Linear Word Problems**

### Name One Unknown, Write One Equation

Hard word problems hide the equation. Name one quantity $x$, write every other quantity in terms of it, solve, then answer the LAST sentence of the question.

### Worked Example 1 — Consecutive Integers

**The sum of three consecutive integers is $72$. What is the largest of them?**

| Step | Work |
|------|------|
| Name them | $x$, $x + 1$, $x + 2$ |
| Equation | $3x + 3 = 72$ |
| Solve | $x = 23$ |
| Answer the question | The largest is $25$ |

Consecutive EVEN or ODD integers go up by 2: $x$, $x + 2$, $x + 4$.

### Worked Example 2 — Pieces of a Whole

**A $150$-centimeter board is cut into three pieces. The second piece is $3$ times as long as the first, and the third is $10$ centimeters longer than the first. How much longer is the second piece than the third?**

| Step | Work |
|------|------|
| Name the pieces | $x$, $3x$, $x + 10$ |
| Equation | $5x + 10 = 150$ → $x = 28$ |
| The pieces | $28$, $84$, $38$ |
| Answer the question | $84 - 38 = 46$ centimeters |

### Worked Example 3 — A Rectangle From Its Perimeter

**A rectangle has a perimeter of $58$ feet. Its length is $5$ feet more than twice its width. What is its area?**

| Step | Work |
|------|------|
| Name the sides | Width $w$, length $2w + 5$ |
| Perimeter | $2(w + 2w + 5) = 58$ → $3w + 5 = 29$ |
| Solve | $w = 8$, length $21$ |
| Answer the question | Area $= 8 \\times 21 = 168$ square feet |

### Worked Example 4 — A Fraction of the Whole

**A painter has finished $\\frac{1}{4}$ of a wall. After painting $90$ more square feet, $\\frac{7}{10}$ of the wall is finished. How many square feet are still unpainted?**

| Step | Work |
|------|------|
| The $90$ square feet as a fraction | $\\frac{7}{10} - \\frac{1}{4} = \\frac{9}{20}$ of the wall |
| Whole wall | $\\frac{9}{20}W = 90$ → $W = 200$ |
| Answer the question | $\\frac{3}{10}$ is left: $60$ square feet |

> **SAT Tip:** Every value you find on the way ($x$, the width, the whole wall) is among the choices. Check what the last sentence asks for.`
    },
    {
      id: 'le7-quiz1',
      type: 'multiple-choice' as const,
      content: '**Setting Up the Equation** 🎯',
      exercise: {
        questions: [
          {
            question: 'The sum of three consecutive odd integers is $51$. What is the smallest of the three?',
            options: ['$15$', '$17$', '$19$', '$13$'],
            correctAnswer: 0,
            explanation: '$x + (x + 2) + (x + 4) = 51$ gives $3x + 6 = 51$, so $x = 15$. $17$ is the middle integer and $19$ the largest.'
          },
          {
            question: 'A $96$-meter rope is cut into two pieces. One piece is $12$ meters longer than twice the other. How long is the longer piece, in meters?',
            options: ['$68$', '$28$', '$56$', '$42$'],
            correctAnswer: 0,
            explanation: '$x + (2x + 12) = 96$ gives $3x = 84$ and $x = 28$. The longer piece is $2(28) + 12 = 68$. $28$ is the shorter piece.'
          },
          {
            question: 'A rectangle has a perimeter of $40$. Its length is $4$ less than $3$ times its width. What is its area?',
            options: ['$84$', '$6$', '$14$', '$96$'],
            correctAnswer: 0,
            explanation: '$2(w + 3w - 4) = 40$ gives $4w - 4 = 20$, so $w = 6$ and the length is $14$. The area is $6 \\times 14 = 84$.'
          }
        ]
      }
    },
    {
      id: 'le7-text2',
      type: 'text' as const,
      content: `### Two Data Points Make a Linear Model

"A flat fee plus a fixed amount per unit" is a line. Two known totals give two points: the rate is the slope, and the fee is the $y$-intercept.

### Worked Example 5 — Find the Rate, Then the Fee

**A plumber charges a flat fee plus an hourly rate. A $2$-hour job costs $155$ dollars and a $5$-hour job costs $320$ dollars. What does an $8$-hour job cost?**

| Step | Work |
|------|------|
| Rate (slope) | $\\frac{320 - 155}{5 - 2} = 55$ dollars per hour |
| Fee (intercept) | $155 - 2(55) = 45$ dollars |
| Answer the question | $45 + 8(55) = 485$ dollars |

### Worked Example 6 — When Two Plans Differ by a Given Amount

**Plan A costs $30$ dollars to join plus $18$ dollars a month. Plan B costs $90$ dollars to join plus $12$ dollars a month. After how many months has Plan B cost exactly $24$ dollars more than Plan A?**

| Step | Work |
|------|------|
| Totals | $A = 30 + 18m$, $B = 90 + 12m$ |
| Difference | $B - A = 60 - 6m$ |
| Set it equal to 24 | $60 - 6m = 24$ → $m = 6$ |

### Worked Example 7 — "Twice as Much"

**Tank A holds $100$ gallons and drains at $4$ gallons per minute. Tank B holds $10$ gallons and fills at $2$ gallons per minute. How many gallons are in Tank A when it holds exactly twice as much as Tank B?**

| Step | Work |
|------|------|
| Amounts after $t$ minutes | $A = 100 - 4t$, $B = 10 + 2t$ |
| Equation | $100 - 4t = 2(10 + 2t)$ |
| Solve | $80 = 8t$ → $t = 10$ |
| Answer the question | $A = 100 - 40 = 60$ gallons |

### Worked Example 8 — A Model With One More Step

**A print job of $p$ pages costs $C(p) = 0.05p + 8$ dollars, and the press prints $40$ pages per minute. A job cost $26$ dollars. How many minutes did it take to print?**

| Step | Work |
|------|------|
| Use the model | $0.05p + 8 = 26$ → $p = 360$ pages |
| Convert | $360 \\div 40 = 9$ minutes |

### Worked Example 9 — Moving Toward Each Other

**Two trains start $330$ miles apart and travel toward each other at $50$ and $60$ miles per hour. After how many hours do they meet?** Together they close $110$ miles each hour, so $110t = 330$ and $t = 3$ hours.`
    },
    {
      id: 'le7-quiz2',
      type: 'multiple-choice' as const,
      content: '**Linear Models** 🎯',
      exercise: {
        questions: [
          {
            question: 'A taxi charges a flat fee plus a fixed amount per mile. A $4$-mile ride costs $11$ dollars and a $10$-mile ride costs $23$ dollars. What does a $15$-mile ride cost, in dollars?',
            options: ['$33$', '$30$', '$34.50$', '$28$'],
            correctAnswer: 0,
            explanation: 'The rate is $\\frac{23 - 11}{10 - 4} = 2$ dollars per mile and the fee is $11 - 8 = 3$ dollars. A $15$-mile ride costs $3 + 30 = 33$ dollars. $30$ forgets the fee.'
          },
          {
            question: 'Ana has $200$ dollars and saves $15$ dollars a week. Ben has $80$ dollars and saves $25$ dollars a week. After how many weeks do they have the same amount?',
            options: ['$12$', '$7$', '$28$', '$3$'],
            correctAnswer: 0,
            explanation: '$200 + 15w = 80 + 25w$ gives $120 = 10w$, so $w = 12$.'
          },
          {
            question: 'A rental costs $C = 0.25m + 40$ dollars for $m$ miles driven, and the car travels $30$ miles per gallon of fuel. A rental cost $100$ dollars. How many gallons of fuel were used?',
            options: ['$8$', '$240$', '$60$', '$12$'],
            correctAnswer: 0,
            explanation: '$0.25m + 40 = 100$ gives $m = 240$ miles. At $30$ miles per gallon that is $240 \\div 30 = 8$ gallons. $240$ is the miles driven.'
          }
        ]
      }
    },
    {
      id: 'le7-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Harder Linear Word Problems

| Problem type | Set-up |
|--------------|--------|
| Consecutive integers | $x$, $x + 1$, $x + 2$ (even or odd: $x$, $x + 2$, $x + 4$) |
| Pieces of a whole | Write every piece in terms of one piece; the pieces add to the whole |
| Perimeter with a relationship | $2(\\text{length} + \\text{width})$ with one side written in terms of the other |
| A fraction of the whole | Subtract the fractions to find what fraction the given amount is |
| Flat fee plus a rate | Rate $=$ slope from two totals; fee $=$ $y$-intercept |
| Two plans or two tanks | Write both amounts, then set up the comparison the question states |

- The model often gives one quantity while the question asks for another: finish with the conversion
- Moving toward each other: add the speeds`
    }
  ]
};
