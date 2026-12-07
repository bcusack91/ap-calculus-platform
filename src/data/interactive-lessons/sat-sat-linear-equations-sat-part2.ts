export const satLinearEquationsPart2Data = {
  topicSlug: 'sat-linear-equations-sat',
  sections: [
    {
      id: 'le2-intro',
      type: 'text' as const,
      content: `# Linear Equations & Inequalities

**Part 2 of 7 — Systems of Linear Equations**

Systems of equations appear on nearly every SAT. You need to be fast and flexible with solving methods.

### Method 1: Substitution

Best when one variable is already isolated.

**Example:**
$$y = 2x + 1$$
$$3x + y = 11$$

Substitute: $3x + (2x + 1) = 11$ → $5x = 10$ → $x = 2$, $y = 5$

### Method 2: Elimination

Best when coefficients can be matched easily.

**Example:**
$$2x + 3y = 7$$
$$2x - y = 3$$

Subtract: $4y = 4$ → $y = 1$, $x = 2$

---

### Worked Example 1 — Deciding Which Method

**Solve:** $3x + 4y = 18$ and $x - 2y = -1$

| Step | Work |
|------|------|
| Check for isolated variable | Second eq: $x = 2y - 1$ ✓ → use substitution |
| Substitute into first | $3(2y - 1) + 4y = 18$ |
| Simplify | $6y - 3 + 4y = 18$ → $10y = 21$ |
| Solve for $y$ | $y = 2.1$ |
| Back-substitute | $x = 2(2.1) - 1 = 3.2$ |

### Worked Example 2 — Elimination with Multiplication

**Solve:** $2x + 5y = 1$ and $3x + 2y = -4$

| Step | Work |
|------|------|
| Make $x$-coefficients match | Multiply eq 1 by 3, eq 2 by 2 |
| New system | $6x + 15y = 3$ and $6x + 4y = -8$ |
| Subtract | $11y = 11$ → $y = 1$ |
| Back-substitute | $2x + 5(1) = 1$ → $x = -2$ |

### Special Cases

| Condition | Result | Lines |
|-----------|--------|-------|
| One solution | $x = a, y = b$ | Lines intersect |
| No solution | $0 = k$ (contradiction) | Lines are parallel |
| Infinite solutions | $0 = 0$ (identity) | Lines are the same |

### SAT Strategy 💡

If the SAT asks "For what value of $k$ does the system have no solution?" — make the slopes equal but the y-intercepts different. Parallel lines = no solution.`
    },
    {
      id: 'le2-quiz1',
      type: 'multiple-choice' as const,
      content: '**Systems of Equations — Solving** 🎯',
      exercise: {
        questions: [
          {
            question: 'If $x + y = 10$ and $x - y = 4$, what is $x$?',
            options: ['$7$', '$3$', '$5$', '$6$'],
            correctAnswer: 0,
            explanation: 'Add the equations: $2x = 14$ → $x = 7$. (Then $y = 3$.) Elimination is fastest here.'
          },
          {
            question: 'The system $2x + 3y = 6$ and $4x + 6y = k$ has infinitely many solutions when $k$ equals:',
            options: ['$12$', '$6$', '$0$', '$24$'],
            correctAnswer: 0,
            explanation: 'The second equation is exactly 2 \\times  the first. So $k = 2 \\times 6 = 12$. If $k \\neq 12$, there are no solutions (parallel lines).'
          },
          {
            question: 'A store sells apples for \\$2 each and bananas for \\$1 each. Maria buys 8 fruits for \\$11. How many apples did she buy?',
            options: ['$3$', '$5$', '$4$', '$6$'],
            correctAnswer: 0,
            explanation: 'Let $a$ = apples, $b$ = bananas. $a + b = 8$ and $2a + b = 11$. Subtract: $a = 3$. She bought 3 apples and 5 bananas.'
          }
        ]
      }
    },
    {
      id: 'le2-text2',
      type: 'text' as const,
      content: `### The "Combo" Shortcut

Sometimes the SAT asks for an *expression* like $x + y$ or $2x - y$ rather than individual values. You can often find these directly!

### Worked Example 3

**Given:** $4x + 3y = 17$ and $2x + 3y = 11$. **Find $2x$.**

| Step | Work |
|------|------|
| Subtract equations | $(4x + 3y) - (2x + 3y) = 17 - 11$ |
| Simplify | $2x = 6$ |

No need to find $x$ and $y$ separately!

### Worked Example 4

**Given:** $x + 2y = 5$ and $3x - 2y = 7$. **Find $x + y$.**

| Step | Work |
|------|------|
| Add equations | $4x = 12$ → $x = 3$ |
| Substitute | $3 + 2y = 5$ → $y = 1$ |
| Answer | $x + y = 4$ |

> **SAT Tip:** Always check if the requested expression can be obtained by adding or subtracting the two equations before solving individually.`
    },
    {
      id: 'le2-quiz2',
      type: 'multiple-choice' as const,
      content: '**Systems — Harder Problems** 🎯',
      exercise: {
        questions: [
          {
            question: 'If $5x - 3y = 22$ and $5x + 3y = 8$, what is the value of $y$?',
            options: ['$-\\frac{7}{3}$', '$3$', '$\\frac{7}{3}$', '$-\\frac{3}{7}$'],
            correctAnswer: 0,
            explanation: 'Subtract the first equation from the second: $6y = -14$ → $y = -7/3$. Or add: $10x = 30$ → $x = 3$, then $15 + 3y = 8$ → $y = -7/3$. Note that $3$ is the value of $x$, not $y$.'
          },
          {
            question: 'For what value of $a$ does $ax - 2y = 5$ and $6x - 4y = 3$ have no solution?',
            options: ['$3$', '$6$', '$-3$', '$12$'],
            correctAnswer: 0,
            explanation: 'No solution → parallel → same slope. First: $y = (a/2)x - 5/2$. Second: $y = (3/2)x - 3/4$. Set $a/2 = 3/2$ → $a = 3$. Check intercepts differ: $-5/2 \\neq -3/4$ ✓.'
          },
          {
            question: 'If $2x + y = a$ and $x - y = b$, what is $x$ in terms of $a$ and $b$?',
            options: ['$\\frac{a + b}{3}$', '$\\frac{a - b}{3}$', '$a + b$', '$\\frac{a + b}{2}$'],
            correctAnswer: 0,
            explanation: 'Add: $3x = a + b$ → $x = (a + b)/3$. This works exactly like a system with numbers — just with letters.'
          }
        ]
      }
    },
    {
      id: 'le2-text3',
      type: 'text' as const,
      content: `### What a Solution Means on a Graph

The solution of a system is the point where the two lines cross. Lines that cross once give one solution; parallel lines give none; the same line written twice gives infinitely many.

**Example:** $y = 2x - 1$ and $y = -x + 8$ cross where $2x - 1 = -x + 8$, so $x = 3$ and $y = 5$: the point $(3, 5)$.

### Worked Example 5 — No Solution, With an Unknown Constant

**The system $2x - 5y = 7$ and $ax + 15y = 4$ has no solution. What is the value of $a$?**

| Step | Work |
|------|------|
| Compare the $y$-coefficients | $15 = -3 \\times (-5)$: the second equation is the first times $-3$ on the left |
| Scale the $x$-coefficient the same way | $a = -3 \\times 2 = -6$ |
| Check the constants do NOT scale | $-3 \\times 7 = -21 \\neq 4$ ✓ |

### Worked Example 6 — Infinitely Many Solutions, Two Unknown Constants

**The system $2x - 8y = 6$ and $5x + cy = d$ has infinitely many solutions. What is the value of $c + d$?**

| Step | Work |
|------|------|
| Find the multiplier | $5 = 2.5 \\times 2$ |
| Scale everything | $c = 2.5 \\times (-8) = -20$ and $d = 2.5 \\times 6 = 15$ |
| Answer the question | $c + d = -5$ |

### Worked Example 7 — Lines in Slope-Intercept Form

**The system $y = 5x - 2$ and $y = mx + 9$ has no solution. What is the value of $4m$?** Parallel lines have equal slopes, so $m = 5$ and $4m = 20$.

### Worked Example 8 — Clear the Fractions First

**Solve $\\frac{1}{3}x + \\frac{1}{2}y = 4$ and $x - y = 2$.**

| Step | Work |
|------|------|
| Multiply the first equation by 6 | $2x + 3y = 24$ |
| Substitute $x = y + 2$ | $2(y + 2) + 3y = 24$ |
| Solve | $5y = 20$ → $y = 4$, $x = 6$ |`
    },
    {
      id: 'le2-quiz3',
      type: 'multiple-choice' as const,
      content: '**Graphs and Unknown Constants** 🎯',
      exercise: {
        questions: [
          {
            question: 'At what point do the lines $y = 3x - 4$ and $y = -x + 8$ intersect?',
            options: ['$(3, 5)$', '$(5, 3)$', '$(3, -5)$', '$(4, 4)$'],
            correctAnswer: 0,
            explanation: 'Set them equal: $3x - 4 = -x + 8$, so $4x = 12$ and $x = 3$. Then $y = 3(3) - 4 = 5$.'
          },
          {
            question: 'The system $3x + 2y = 8$ and $9x + ky = 10$ has no solution. What is the value of $k$?',
            options: ['$6$', '$2$', '$24$', '$-6$'],
            correctAnswer: 0,
            explanation: 'The left side of the second equation must be $3$ times the left side of the first: $9x + 6y$, so $k = 6$. The constants $24$ and $10$ differ, so there is no solution.'
          },
          {
            question: 'The system $x - 3y = 4$ and $2x + cy = d$ has infinitely many solutions. What is the value of $c + d$?',
            options: ['$2$', '$14$', '$-2$', '$4$'],
            correctAnswer: 0,
            explanation: 'The second equation must be the first times $2$: $2x - 6y = 8$. So $c = -6$, $d = 8$ and $c + d = 2$.'
          }
        ]
      }
    },
    {
      id: 'le2-text4',
      type: 'text' as const,
      content: `### Systems From Word Problems

Two unknowns need two relationships. The most common pair is a COUNT equation and a VALUE equation.

### Worked Example 9 — Count and Value

**A stand sells small cups for $2$ dollars and large cups for $5$ dollars. It sold $60$ cups for $204$ dollars. How much of the money came from large cups?**

| Step | Work |
|------|------|
| Count | $s + l = 60$ |
| Value | $2s + 5l = 204$ |
| Substitute $s = 60 - l$ | $120 + 3l = 204$ → $l = 28$ |
| Answer the question | $28 \\times 5 = 140$ dollars |

### Worked Example 10 — One Quantity Described by the Other

**Adult tickets cost $12$ dollars and child tickets cost $7$ dollars. The number of child tickets sold was $4$ more than twice the number of adult tickets, and sales totaled $262$ dollars. How many tickets were sold in all?**

| Step | Work |
|------|------|
| Relationship | $c = 2a + 4$ |
| Value | $12a + 7(2a + 4) = 262$ |
| Solve | $26a = 234$ → $a = 9$, $c = 22$ |
| Answer the question | $31$ tickets |

### Worked Example 11 — A Blend

**Nuts costing $6$ dollars a pound are mixed with nuts costing $10$ dollars a pound to make $20$ pounds worth $7.20$ dollars a pound. How many pounds of the $10$-dollar nuts are used?**

| Step | Work |
|------|------|
| Count | $x + y = 20$ |
| Value | $6x + 10y = 20(7.20) = 144$ |
| Substitute $x = 20 - y$ | $120 + 4y = 144$ → $y = 6$ pounds |

### Worked Example 12 — Combine Instead of Solving

**If $3x + 7y = 44$ and $7x + 3y = 36$, what are $x + y$ and $x^2 - y^2$?**

| Step | Work |
|------|------|
| Add the equations | $10x + 10y = 80$ → $x + y = 8$ |
| Subtract the first from the second | $4x - 4y = -8$ → $x - y = -2$ |
| Difference of squares | $x^2 - y^2 = (x + y)(x - y) = -16$ |

### Worked Example 13 — Two Rates Toward Each Other

**Two hikers start $42$ miles apart and walk toward each other. One walks $2$ miles per hour faster than the other, and they meet after $3$ hours. How far does the faster hiker walk?**

| Step | Work |
|------|------|
| Speeds | $r$ and $r + 2$ |
| Together they cover 42 miles | $3(2r + 2) = 42$ → $r = 6$ |
| Answer the question | The faster hiker walks $3 \\times 8 = 24$ miles |`
    },
    {
      id: 'le2-quiz4',
      type: 'multiple-choice' as const,
      content: '**Systems in Context** 🎯',
      exercise: {
        questions: [
          {
            question: 'A shop sells pens for $2$ dollars and notebooks for $6$ dollars. A customer buys $30$ items for $100$ dollars. How many notebooks did the customer buy?',
            options: ['$10$', '$20$', '$15$', '$25$'],
            correctAnswer: 0,
            explanation: '$p + n = 30$ and $2p + 6n = 100$. Substituting $p = 30 - n$ gives $60 + 4n = 100$, so $n = 10$. $20$ is the number of pens.'
          },
          {
            question: 'If $4x + 3y = 31$ and $3x + 4y = 25$, what is the value of $x - y$?',
            options: ['$6$', '$8$', '$56$', '$1$'],
            correctAnswer: 0,
            explanation: 'Subtract the second equation from the first: $x - y = 6$. Adding them instead gives $7(x + y) = 56$, so $8$ is $x + y$.'
          },
          {
            question: 'A jar holds $20$ coins, all dimes and quarters, worth $3.20$ dollars in total. How many quarters are in the jar?',
            options: ['$8$', '$12$', '$10$', '$6$'],
            correctAnswer: 0,
            explanation: 'In cents: $10d + 25q = 320$ with $d + q = 20$. Substituting $d = 20 - q$ gives $200 + 15q = 320$, so $q = 8$. $12$ is the number of dimes.'
          }
        ]
      }
    },
    {
      id: 'le2-dropdown',
      type: 'dropdown-select' as const,
      content: '**Classify the System** 🔍\n\nFor each system, determine the number of solutions.',
      exercise: {
        dropdowns: [
          { label: '$y = 3x + 1$ and $y = 3x - 4$', options: ['No solution', 'One solution', 'Infinitely many'] },
          { label: '$2x + y = 5$ and $x - y = 1$', options: ['No solution', 'One solution', 'Infinitely many'] },
          { label: '$4x - 6y = 10$ and $2x - 3y = 5$', options: ['No solution', 'One solution', 'Infinitely many'] },
          { label: '$y = -x + 3$ and $y = 2x - 6$', options: ['No solution', 'One solution', 'Infinitely many'] }
        ],
        correctAnswers: ['No solution', 'One solution', 'Infinitely many', 'One solution'],
        hint1: 'Compare the slopes. Same slope + different intercept = no solution.',
        hint2: 'If the second equation is a multiple of the first, the lines are identical.',
        hint3: 'Different slopes always means the lines intersect at exactly one point.',
        explanation: 'Same slope ($m = 3$) with different intercepts → no solution (parallel). Different slopes → one solution. $4x - 6y = 10$ is exactly $2(2x - 3y = 5)$ → infinitely many. $m = -1$ vs $m = 2$ → one solution.'
      }
    },
    {
      id: 'le2-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 2

| Strategy | When to Use |
|----------|-------------|
| Substitution | One variable is already isolated |
| Elimination | Coefficients match or nearly match |
| Combo shortcut | SAT asks for an expression, not individual values |

- **No solution**: same slope, different intercept (parallel lines)
- **Infinite solutions**: same slope AND same intercept (same line)
- **One solution**: different slopes (lines intersect)
- Always read what the question asks — $x$? $y$? $x + y$? $3x - 2y$?
- If the answer choices are simple numbers, try back-solving`
    }
  ]
};
