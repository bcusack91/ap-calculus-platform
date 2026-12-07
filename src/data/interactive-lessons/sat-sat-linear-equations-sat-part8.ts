export const satLinearEquationsPart8Data = {
  topicSlug: 'sat-linear-equations-sat',
  sections: [
    {
      id: 'le8-intro',
      type: 'text' as const,
      content: `# Linear Equations & Inequalities

**Part 8 of 8 — Solving Linear Equations**

### Solving a Linear Equation

Undo what was done to the variable, in reverse order, and do the same thing to both sides.

**Example:** $4x - 7 = 21$. Add $7$: $4x = 28$. Divide by $4$: $x = 7$.

### Worked Example 1 — Two Steps, With a Fraction

**Solve $\\frac{x}{3} - 4 = 2$.**

| Step | Work |
|------|------|
| Add 4 to both sides | $\\frac{x}{3} = 6$ |
| Multiply both sides by 3 | $x = 18$ |
| Check | $\\frac{18}{3} - 4 = 2$ ✓ |

### Worked Example 2 — Distribute and Combine First

**Solve $3(x + 5) + 4 = 31$.**

| Step | Work |
|------|------|
| Distribute | $3x + 15 + 4 = 31$ |
| Combine like terms | $3x + 19 = 31$ |
| Subtract 19 | $3x = 12$ |
| Divide by 3 | $x = 4$ |

### Worked Example 3 — Variables on Both Sides

**Solve $5x - 9 = 2x + 12$.**

| Step | Work |
|------|------|
| Subtract $2x$ from both sides | $3x - 9 = 12$ |
| Add 9 | $3x = 21$ |
| Divide by 3 | $x = 7$ |

The answer does not have to be a whole number: $4x + 7 = x + 2$ gives $3x = -5$, so $x = -\\frac{5}{3}$.

### Answer What Is Asked

"If $6x + 5 = 29$, what is the value of $6x$?" Subtract $5$ and stop: $6x = 24$. You never need $x$.

> **SAT Tip:** Read the last line before you solve. When the question asks for $6x$, $3x$ or $x + 2$, the value of $x$ itself is one of the wrong choices.`
    },
    {
      id: 'le8-quiz1',
      type: 'multiple-choice' as const,
      content: '**Solving Linear Equations** 🎯',
      exercise: {
        questions: [
          {
            question: 'Solve for $x$: $2(x - 3) + 5 = 15$',
            options: ['$8$', '$7$', '$13$', '$5$'],
            correctAnswer: 0,
            explanation: 'Distribute: $2x - 6 + 5 = 15$, so $2x - 1 = 15$, $2x = 16$ and $x = 8$. Getting $7$ adds $1$ on the wrong side.'
          },
          {
            question: 'Solve for $x$: $7x - 4 = 3x + 10$',
            options: ['$\\frac{7}{2}$', '$\\frac{3}{2}$', '$14$', '$\\frac{7}{5}$'],
            correctAnswer: 0,
            explanation: 'Subtract $3x$: $4x - 4 = 10$. Add $4$: $4x = 14$, so $x = \\frac{14}{4} = \\frac{7}{2}$. $14$ is $4x$, not $x$.'
          },
          {
            question: 'If $5x - 3 = 32$, what is the value of $10x$?',
            options: ['$70$', '$7$', '$35$', '$58$'],
            correctAnswer: 0,
            explanation: '$5x = 35$, so $10x = 2(35) = 70$. $7$ is $x$ and $35$ is $5x$; the question asks for $10x$.'
          }
        ]
      }
    },
    {
      id: 'le8-text2',
      type: 'text' as const,
      content: `### Clearing Fractions

Multiply EVERY term on both sides by the least common denominator. The fractions disappear in one step.

### Worked Example 4 — Clear the Fractions

**Solve $\\frac{x}{2} + \\frac{x - 1}{3} = 3$.**

| Step | Work |
|------|------|
| Multiply every term by 6 | $3x + 2(x - 1) = 18$ |
| Distribute and combine | $5x - 2 = 18$ |
| Solve | $x = 4$ |
| Check | $\\frac{4}{2} + \\frac{3}{3} = 3$ ✓ |

### Worked Example 5 — A Fraction Times a Parenthesis

**If $\\frac{3}{4}(8x - 4) = 2(x + 5) + 3$, what is the value of $\\frac{x}{2}$?**

| Step | Work |
|------|------|
| Distribute on the left | $6x - 3$ |
| Distribute on the right | $2x + 13$ |
| Solve | $4x = 16$ → $x = 4$ |
| Answer the question | $\\frac{x}{2} = 2$ |

### How Many Solutions?

Simplify both sides, then look at what is left.

| What is left | Number of solutions |
|--------------|---------------------|
| $x = $ a number | Exactly one |
| The $x$-terms cancel and the statement is false, like $4 = 7$ | None |
| The $x$-terms cancel and the statement is true, like $14 = 14$ | Infinitely many |

### Worked Example 6 — No Solution, With an Unknown Constant

**In the equation $4x + 9 = a(2x - 3) + 1$, $a$ is a constant. The equation has no solution. What is the value of $a$?**

| Step | Work |
|------|------|
| Distribute | $4x + 9 = 2ax - 3a + 1$ |
| The $x$-terms must cancel | $4 = 2a$ → $a = 2$ |
| Check the constants differ | Left: $9$. Right: $-6 + 1 = -5$ ✓ |

### Worked Example 7 — True for All Values of $x$

**The equation $a(3x + 2) = 15x + b$ is true for all values of $x$. What is the value of $a + b$?**

| Step | Work |
|------|------|
| Distribute | $3ax + 2a = 15x + b$ |
| Match the $x$-terms | $3a = 15$ → $a = 5$ |
| Match the constants | $b = 2a = 10$ |
| Answer the question | $a + b = 15$ |

> **SAT Tip:** "No solution" means same $x$-coefficient, different constants. "Infinitely many solutions" or "true for all $x$" means both match.

### Equivalent Expressions

Two expressions are equivalent when they are equal for every value of $x$. Distribute and combine: $2(x + 4) + 3x = 5x + 8$, not $5x + 4$.`
    },
    {
      id: 'le8-quiz2',
      type: 'multiple-choice' as const,
      content: '**Fractions and the Number of Solutions** 🎯',
      exercise: {
        questions: [
          {
            question: 'How many solutions does the equation $3(x + 2) = 3x + 5$ have?',
            options: ['No solution', 'Exactly one solution', 'Infinitely many solutions', 'Exactly two solutions'],
            correctAnswer: 0,
            explanation: 'Distribute: $3x + 6 = 3x + 5$. The $x$-terms cancel and leave $6 = 5$, which is false, so there is no solution.'
          },
          {
            question: 'Solve for $x$: $\\frac{x}{4} + \\frac{x}{2} = 9$',
            options: ['$12$', '$6$', '$36$', '$18$'],
            correctAnswer: 0,
            explanation: 'Multiply every term by $4$: $x + 2x = 36$, so $3x = 36$ and $x = 12$. $36$ is $3x$.'
          },
          {
            question: 'In the equation $5x - 2 = k(x + 1) - 7$, $k$ is a constant. For what value of $k$ does the equation have infinitely many solutions?',
            options: ['$5$', '$-2$', '$7$', '$0$'],
            correctAnswer: 0,
            explanation: 'With $k = 5$ the right side is $5x + 5 - 7 = 5x - 2$, the same as the left side, so every $x$ works.'
          },
          {
            question: 'Which expression is equivalent to $4(x - 2) + 6$?',
            options: ['$4x - 2$', '$4x + 4$', '$4x - 8$', '$10x - 2$'],
            correctAnswer: 0,
            explanation: 'Distribute: $4x - 8 + 6 = 4x - 2$. $4x + 4$ forgets to multiply the $2$ by $4$; $4x - 8$ drops the $+6$.'
          }
        ]
      }
    },
    {
      id: 'le8-text3',
      type: 'text' as const,
      content: `### The Same Ideas With Fractions

### Worked Example 8 — Fractions and "How Many Solutions?"

**How many solutions does $\\frac{x}{3} + \\frac{x - 2}{6} = \\frac{3x + 1}{6}$ have?**

| Step | Work |
|------|------|
| Multiply every term by 6 | $2x + (x - 2) = 3x + 1$ |
| Combine | $3x - 2 = 3x + 1$ |
| The $x$-terms cancel | $-2 = 1$, false |
| Conclusion | No solution |

### Worked Example 9 — Infinitely Many Solutions, With Fractions

**In $\\frac{x + k}{2} = \\frac{2x + 10}{4}$, $k$ is a constant. For what value of $k$ does the equation have infinitely many solutions?**

| Step | Work |
|------|------|
| Multiply both sides by 4 | $2x + 2k = 2x + 10$ |
| The constants must match | $2k = 10$ |
| Solve | $k = 5$ |

### Worked Example 10 — Solve, Then Evaluate

**If $2(3x - 1) + 4 = 4(x + 3)$, what is the value of $x^2 - x$?**

| Step | Work |
|------|------|
| Distribute | $6x + 2 = 4x + 12$ |
| Solve | $2x = 10$ → $x = 5$ |
| Answer the question | $5^2 - 5 = 20$ |`
    },
    {
      id: 'le8-quiz3',
      type: 'multiple-choice' as const,
      content: '**Fractions, Constants and the Last Step** 🎯',
      exercise: {
        questions: [
          {
            question: 'How many solutions does the equation $\\frac{x + 1}{2} + \\frac{x}{4} = \\frac{3x + 2}{4}$ have?',
            options: ['Infinitely many solutions', 'No solution', 'Exactly one solution', 'Exactly two solutions'],
            correctAnswer: 0,
            explanation: 'Multiply every term by $4$: $2x + 2 + x = 3x + 2$, so $3x + 2 = 3x + 2$. Both sides are identical, so every value of $x$ is a solution.'
          },
          {
            question: 'If $3(x + 2) - 5 = x + 9$, what is the value of $x^2 + 1$?',
            options: ['$17$', '$4$', '$16$', '$5$'],
            correctAnswer: 0,
            explanation: '$3x + 1 = x + 9$ gives $2x = 8$ and $x = 4$, so $x^2 + 1 = 17$. $4$ is $x$ and $16$ is $x^2$.'
          }
        ]
      }
    },
    {
      id: 'le8-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Solving Linear Equations

| Situation | What to do |
|-----------|------------|
| Parentheses | Distribute first, then combine like terms |
| Variables on both sides | Collect the $x$-terms on one side |
| Fractions | Multiply every term by the least common denominator |
| The $x$-terms cancel, false statement | No solution |
| The $x$-terms cancel, true statement | Infinitely many solutions |
| An unknown constant | Match the $x$-coefficients, then compare the constants |

- Check a solution by substituting it back
- Answer the expression the question asks for, not always $x$`
    }
  ]
};
