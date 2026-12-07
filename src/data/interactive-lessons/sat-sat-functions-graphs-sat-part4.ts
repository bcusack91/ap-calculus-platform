export const satFunctionsPart4Data = {
  topicSlug: 'sat-functions-graphs-sat',
  sections: [
    {
      id: 'fn4-intro',
      type: 'text' as const,
      content: `# Functions & Graphs

**Part 4 of 7 — Piecewise & Absolute Value Functions**

### Piecewise Functions

A function defined by different rules for different parts of its domain:

$$f(x) = \\begin{cases} x + 3 & \\text{if } x < 0 \\\\ x^2 & \\text{if } x \\geq 0 \\end{cases}$$

$f(-2) = -2 + 3 = 1$ (use first rule since $-2 < 0$)

$f(3) = 9$ (use second rule since $3 \\geq 0$)

### Absolute Value as Piecewise

$$|x| = \\begin{cases} x & \\text{if } x \\geq 0 \\\\ -x & \\text{if } x < 0 \\end{cases}$$

### Graphing $y = a|x - h| + k$

- V-shaped graph with vertex at $(h, k)$
- Opens up if $a > 0$, opens down if $a < 0$
- Slope of right branch is $a$, left branch is $-a$

---

### Worked Example 1

**Evaluate $f(x) = \\begin{cases} 2x - 1 & x \\leq 3 \\\\ x^2 - 4 & x > 3 \\end{cases}$ at $x = 3$ and $x = 5$.**

| Input | Which rule? | Calculation | Result |
|-------|------------|-------------|--------|
| $x = 3$ | $3 \\leq 3$ → first rule | $2(3) - 1$ | $5$ |
| $x = 5$ | $5 > 3$ → second rule | $5^2 - 4$ | $21$ |

### SAT Graph Reading

When the SAT shows a piecewise graph, read each segment separately. Check:
- What's the y-value at specific x-values?
- Are the endpoints open circles (excluded) or closed circles (included)?`
    },
    {
      id: 'fn4-quiz1',
      type: 'multiple-choice' as const,
      content: '**Piecewise Functions** 🎯',
      exercise: {
        questions: [
          {
            question: 'If $f(x) = |x - 3| + 2$, what is $f(1)$?',
            options: ['$4$', '$2$', '$0$', '$6$'],
            correctAnswer: 0,
            explanation: '$f(1) = |1 - 3| + 2 = |-2| + 2 = 2 + 2 = 4$.'
          },
          {
            question: 'For $g(x) = \\begin{cases} 2x + 1 & x < 3 \\\\ x^2 - 2 & x \\geq 3 \\end{cases}$, what is $g(3)$?',
            options: ['$7$', '$6$', '$9$', '$5$'],
            correctAnswer: 0,
            explanation: 'Since $3 \\geq 3$, use the second rule: $g(3) = 3^2 - 2 = 7$.'
          },
          {
            question: 'The graph of $y = -|x + 1| + 5$ has its vertex at:',
            options: ['$(-1, 5)$', '$(1, 5)$', '$(-1, -5)$', '$(1, -5)$'],
            correctAnswer: 0,
            explanation: 'Form $y = a|x - h| + k$: here $h = -1$, $k = 5$, $a = -1$. Vertex at $(-1, 5)$, opening downward.'
          }
        ]
      }
    },
    {
      id: 'fn4-text3',
      type: 'text' as const,
      content: `### Worked Example 2 — A Two-Rate Model, Solved Backward

A price or a rate that changes at a cutoff is a piecewise function. Write the rule for each stretch before you compute.

**A data plan costs 30 dollars for the first 5 GB and 4 dollars for each GB after that. A bill is 54 dollars. How many GB were used?**

| Step | Work |
|------|------|
| Write the rule past the cutoff | $C = 30 + 4(g - 5)$ for $g > 5$ |
| Set it equal to the bill | $30 + 4(g - 5) = 54$ |
| Solve | $4(g - 5) = 24$ → $g = 11$ |

> **SAT Tip:** The higher rate applies only to the amount PAST the cutoff. Dividing the whole bill by one rate is the planted mistake.

### Worked Example 3 — "Each Hour or Part of an Hour"

**Parking costs 3 dollars for each hour or part of an hour, up to a maximum of 20 dollars a day. What do 4 hours 10 minutes cost? What do 9 hours cost?**

| Time | Hours charged | Cost |
|------|---------------|------|
| 4 h 10 min | Round UP to 5 | $5 \\times 3 = 15$ dollars |
| 9 h | 9, but $27$ is over the maximum | $20$ dollars |

"Each hour or part of an hour" rounds up. "Each FULL hour" rounds down.

### Worked Example 4 — The Most You Can Afford

**A print shop charges a 25 dollar setup fee plus 0.40 dollars per copy for the first 200 copies and 0.25 dollars per copy after that. A club has 150 dollars. What is the greatest number of copies it can order?**

| Step | Work |
|------|------|
| Cost of the first 200 copies | $25 + 0.40(200) = 105$ dollars |
| Money left for the cheaper rate | $150 - 105 = 45$ dollars |
| Copies at 0.25 dollars | $45 \\div 0.25 = 180$ |
| Total | $200 + 180 = 380$ copies |

> **SAT Tip:** "Greatest number within a budget" is an inequality. If the last division does not come out whole, round DOWN: one more would go over the budget.

### Worked Example 5 — A Fee That Starts at a Threshold

**A caterer charges 50 dollars plus 12 dollars per guest. A party of more than 30 guests also pays a one-time 60 dollar staffing fee. The budget is 500 dollars. What is the greatest number of guests?**

| Step | Work |
|------|------|
| Try the rule without the fee | $50 + 12n \\leq 500$ → $n \\leq 37.5$, but $37$ is more than $30$, so the fee applies |
| Use the rule with the fee | $110 + 12n \\leq 500$ → $n \\leq 32.5$ |
| Check the side of the threshold | $32$ is more than $30$, so this rule is the right one |
| Answer | $32$ guests |

$37$ is the planted choice: it comes from the rule that no longer applies.

### Worked Example 6 — More Than Two Rates

**A phone plan costs 20 dollars a month and includes 3 GB. Each extra GB up to a total of 8 GB costs 10 dollars, and each GB beyond 8 GB costs 6 dollars. One bill is 88 dollars. How many GB were used?**

| Tier | Cost | Running total |
|------|------|---------------|
| First 3 GB | $20$ | $20$ dollars |
| GB 4 through 8 | $5 \\times 10 = 50$ | $70$ dollars |
| Beyond 8 GB | $88 - 70 = 18$, and $18 \\div 6 = 3$ GB | $88$ dollars |

Total: $8 + 3 = 11$ GB. Fill the tiers in order and stop in the tier where the money runs out.`
    },
    {
      id: 'fn4-quiz3',
      type: 'multiple-choice' as const,
      content: '**Piecewise Models** 🎯',
      exercise: {
        questions: [
          {
            question: 'A taxi charges 4 dollars for the first mile and 2.50 dollars for each additional mile. A ride costs 24 dollars. How many miles long was the ride?',
            options: ['$9$', '$8$', '$9.6$', '$10$'],
            correctAnswer: 0,
            explanation: 'Past the first mile the rule is $4 + 2.5(m - 1) = 24$, so $2.5(m - 1) = 20$ and $m = 9$. Getting $8$ forgets to add back the first mile, and $9.6$ divides the whole fare by $2.50$.'
          },
          {
            question: 'A gym charges 40 dollars a month for the first 3 months and 25 dollars a month after that. With 300 dollars, what is the greatest number of months a member can pay for?',
            options: ['$10$', '$7$', '$12$', '$11$'],
            correctAnswer: 0,
            explanation: 'The first 3 months cost $120$ dollars, leaving $180$. At $25$ dollars a month that is $7.2$, so $7$ more whole months: $3 + 7 = 10$. Getting $7$ forgets the first 3 months, $12$ divides $300$ by $25$, and $11$ rounds up past the budget.'
          },
          {
            question: 'A courier charges 6 dollars for a package weighing up to 2 pounds, plus 1.50 dollars for each additional pound or part of a pound. What does it cost to send a package that weighs 4.3 pounds?',
            options: ['$10.50$ dollars', '$9.45$ dollars', '$9.00$ dollars', '$12.45$ dollars'],
            correctAnswer: 0,
            explanation: 'The package is $2.3$ pounds over, and "part of a pound" rounds that UP to $3$: $6 + 3(1.50) = 10.50$ dollars. $9.45$ charges for exactly $2.3$ pounds, $9.00$ rounds down, and $12.45$ charges the extra rate on all $4.3$ pounds.'
          }
        ]
      }
    },
    {
      id: 'fn4-text2',
      type: 'text' as const,
      content: `### Solving Absolute Value Equations

$$|ax + b| = c$$

Split into two cases: $ax + b = c$ or $ax + b = -c$ (only when $c \\geq 0$).

### Worked Example 4

**Solve $|2x - 5| = 7$.**

| Case | Equation | Solution |
|------|----------|----------|
| Positive | $2x - 5 = 7$ | $x = 6$ |
| Negative | $2x - 5 = -7$ | $x = -1$ |

Both solutions: $x = 6$ and $x = -1$.

### Worked Example 5

**For what values of $x$ is $|x - 4| \\leq 3$?**

| Step | Work |
|------|------|
| Remove absolute value | $-3 \\leq x - 4 \\leq 3$ |
| Add 4 to all parts | $1 \\leq x \\leq 7$ |
| In interval notation | $[1, 7]$ |

> **SAT Tip:** $|x - a| \\leq d$ means "$x$ is within $d$ units of $a$."  So $|x - 4| \\leq 3$ means $x$ is within 3 of 4.

### Worked Example 6 — Absolute Value on Both Sides

**Solve $|x - 6| = 2|x|$.**

| Case | Equation | Solution |
|------|----------|----------|
| Same sign | $x - 6 = 2x$ | $x = -6$ |
| Opposite sign | $x - 6 = -2x$ | $x = 2$ |

Check both in the original: $|-12| = 2|-6|$ ✓ and $|-4| = 2|2|$ ✓. Two solutions.

### How Many Solutions Does $|ax + b| = k$ Have?

| Value of $k$ | Solutions |
|--------------|-----------|
| $k > 0$ | Two |
| $k = 0$ | Exactly one: $ax + b = 0$ |
| $k < 0$ | None |

**Example:** $|3x - 12| = k$ has exactly one solution only when $k = 0$, and that solution is $x = 4$.

### Absolute Value Inequalities at a Glance

| Inequality | Solution |
|------------|----------|
| $|x - a| < d$ | BETWEEN: $a - d < x < a + d$ |
| $|x - a| > d$ | OUTSIDE: $x < a - d$ or $x > a + d$ |
| $|x - a| <$ a negative number | No solution |
| $|x - a| >$ a negative number | All real numbers |

### Worked Example 7 — Isolate the Absolute Value First

**Solve $3|x - 2| + 1 \\leq 16$.**

| Step | Work |
|------|------|
| Subtract 1, divide by 3 | $|x - 2| \\leq 5$ |
| Between | $-5 \\leq x - 2 \\leq 5$ |
| Solve | $-3 \\leq x \\leq 7$ |

The interval is $10$ units wide: twice the $5$.

### Worked Example 8 — An Absolute Value Model

**A machine's output is $y = 90 - 6|x - 4|$ units per hour at dial setting $x$. For how many integer settings is the output at least $60$?**

| Step | Work |
|------|------|
| Inequality | $90 - 6|x - 4| \\geq 60$ |
| Isolate | $|x - 4| \\leq 5$ |
| Solve | $-1 \\leq x \\leq 9$ |
| Count | $9 - (-1) + 1 = 11$ settings |

"Within $0.3$ of $12$" is the same idea: $|L - 12| \\leq 0.3$, so $11.7 \\leq L \\leq 12.3$.`
    },
    {
      id: 'fn4-quiz2',
      type: 'multiple-choice' as const,
      content: '**Absolute Value Equations** 🎯',
      exercise: {
        questions: [
          {
            question: 'How many solutions does $|3x + 1| = -5$ have?',
            options: ['$0$', '$1$', '$2$', 'Infinitely many'],
            correctAnswer: 0,
            explanation: 'Absolute value is always $\\geq 0$, so it can never equal $-5$. No solutions.'
          },
          {
            question: 'What is the sum of all solutions to $|x - 2| = 6$?',
            options: ['$4$', '$8$', '$0$', '$10$'],
            correctAnswer: 0,
            explanation: '$x - 2 = 6$ → $x = 8$. $x - 2 = -6$ → $x = -4$. Sum: $8 + (-4) = 4$.'
          },
          {
            question: 'The function $f(x) = 2|x| - 3$ has how many x-intercepts?',
            options: ['$2$', '$0$', '$1$', '$3$'],
            correctAnswer: 0,
            explanation: 'Set $2|x| - 3 = 0$ → $|x| = 3/2$ → $x = \\pm 3/2$. Two x-intercepts.'
          },
          {
            question: 'Which describes all solutions of $|x + 4| > 3$?',
            options: ['$x < -7$ or $x > -1$', '$-7 < x < -1$', '$x < -1$ or $x > 7$', '$x > -1$ only'],
            correctAnswer: 0,
            explanation: '"Greater than" means outside: $x + 4 < -3$ or $x + 4 > 3$, so $x < -7$ or $x > -1$. The interval $-7 < x < -1$ solves $|x + 4| < 3$ instead.'
          },
          {
            question: 'For how many integer values of $x$ is $2|x - 5| \\leq 4$?',
            options: ['$5$', '$4$', '$2$', '$3$'],
            correctAnswer: 0,
            explanation: 'Divide by $2$: $|x - 5| \\leq 2$, so $3 \\leq x \\leq 7$. The integers $3, 4, 5, 6, 7$ number $5$.'
          }
        ]
      }
    },
    {
      id: 'fn4-dropdown',
      type: 'dropdown-select' as const,
      content: '**Piecewise or Absolute Value?** 🔍\n\nClassify each function type and identify key features.',
      exercise: {
        dropdowns: [
          { label: '$f(x) = |x - 2| + 1$: vertex', options: ['(2, 1)', '(-2, 1)', '(2, -1)', '(1, 2)'] },
          { label: '$f(x) = -3|x| + 6$: opens', options: ['Downward', 'Upward', 'Left', 'Right'] },
          { label: '$|x + 5| = 0$: number of solutions', options: ['1', '0', '2', 'Infinitely many'] },
          { label: '$|2x - 1| = 9$: sum of solutions', options: ['1', '5', '10', '0'] }
        ],
        correctAnswers: ['(2, 1)', 'Downward', '1', '1'],
        hint1: 'For $a|x - h| + k$, the vertex is at $(h, k)$.',
        hint2: 'Negative coefficient → opens downward.',
        hint3: '$|x + 5| = 0$ → $x = -5$ only.',
        explanation: 'Vertex of $|x-2|+1$ is $(2,1)$. $-3|x|+6$ opens down ($a < 0$). $|x+5|=0$ has one solution $x=-5$. $|2x-1|=9$: $x=5$ or $x=-4$, sum $= 1$.'
      }
    },
    {
      id: 'fn4-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 4

| Concept | Key Rule |
|---------|----------|
| Piecewise | Check which condition $x$ satisfies, use that rule |
| $y = a|x - h| + k$ | V-shape, vertex at $(h, k)$ |
| $|A| = c$ ($c > 0$) | Two solutions: $A = c$ or $A = -c$ |
| $|A| = 0$ | One solution: $A = 0$ |
| $|A| = c$ ($c < 0$) | No solution — absolute value can't be negative |
| $|x - a| \\leq d$ | $x$ is within $d$ units of $a$: $a - d \\leq x \\leq a + d$ |
| Open vs closed circles | Open = excluded, closed = included |`
    }
  ]
};
