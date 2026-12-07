export const satQuadraticsPart1Data = {
  topicSlug: 'sat-quadratic-equations-sat',
  sections: [
    {
      id: 'qe1-intro',
      type: 'text' as const,
      content: `# Quadratic Equations

**Part 1 of 7 — Standard Form and Factoring**

Quadratics are one of the most heavily tested topics on the SAT Math section.

### Standard Form: $ax^2 + bx + c = 0$

To solve a quadratic equation, first move every term to one side so the other side is $0$. Its solutions are also called roots or zeros.

### Zero Product Property

If $ab = 0$, then $a = 0$ or $b = 0$. So once one side is factored and the other side is $0$, set each factor equal to zero. Factoring is the tool here; the factoring methods themselves are in Polynomials: Operations & Factoring.

**Example:** $x^2 + 7x + 12 = 0$ factors as $(x + 3)(x + 4) = 0$, so $x = -3$ or $x = -4$. The signs flip.

---

### Worked Example 1

**Factor and solve $x^2 - 2x - 15 = 0$.**

| Step | Work |
|------|------|
| Find two numbers | Multiply to $-15$, add to $-2$: **3 and $-5$** |
| Factor | $(x + 3)(x - 5) = 0$ |
| Solve | $x = -3$ or $x = 5$ |
| Verify | $(-3)^2 - 2(-3) - 15 = 9 + 6 - 15 = 0$ ✓ |

### Worked Example 2 — Leading Coefficient ≠ 1

**Solve $2x^2 + 7x + 3 = 0$.**

| Step | Work |
|------|------|
| Multiply $a \\cdot c$ | $2 \\times 3 = 6$ |
| Find numbers | Multiply to 6, add to 7: **1 and 6** |
| Split and group | $2x^2 + x + 6x + 3 = x(2x + 1) + 3(2x + 1)$ |
| Factor | $(x + 3)(2x + 1) = 0$ |
| Solve | $x = -3$ or $x = -1/2$ |

### Worked Example 3 — Get Zero on One Side First

**Solve $x^2 - 3x = 10$.**

| Step | Work |
|------|------|
| Move everything to one side | $x^2 - 3x - 10 = 0$ |
| Factor | $(x - 5)(x + 2) = 0$ |
| Solve | $x = 5$ or $x = -2$ |

> **SAT Tip:** The zero product property needs a $0$. Setting $x(x - 3) = 10$ and then writing $x = 10$ or $x - 3 = 10$ is the classic mistake.`
    },
    {
      id: 'qe1-quiz1',
      type: 'multiple-choice' as const,
      content: '**Factoring Quadratics** 🎯',
      exercise: {
        questions: [
          {
            question: 'What are the solutions to $x^2 - 5x + 6 = 0$?',
            options: ['$x = 2$ and $x = 3$', '$x = -2$ and $x = -3$', '$x = 1$ and $x = 6$', '$x = -1$ and $x = -6$'],
            correctAnswer: 0,
            explanation: 'Find numbers that multiply to 6 and add to $-5$: $-2$ and $-3$. So $(x-2)(x-3) = 0$, giving $x = 2$ or $x = 3$.'
          },
          {
            question: 'If $(x + k)(x + 3) = x^2 + 7x + 12$, what is the value of $k$?',
            options: ['$4$', '$3$', '$9$', '$12$'],
            correctAnswer: 0,
            explanation: 'Expand: $x^2 + (k+3)x + 3k$. Compare: $k + 3 = 7$ → $k = 4$. (Check: $3k = 12$ ✓)'
          },
          {
            question: 'What are the solutions to $2x^2 + 5x - 3 = 0$?',
            options: ['$x = \\frac{1}{2}$ and $x = -3$', '$x = -\\frac{1}{2}$ and $x = 3$', '$x = \\frac{3}{2}$ and $x = -1$', '$x = 1$ and $x = -3$'],
            correctAnswer: 0,
            explanation: 'Multiply $a \\cdot c = -6$; the numbers $6$ and $-1$ add to $5$. $2x^2 + 6x - x - 3 = 2x(x + 3) - (x + 3) = (2x - 1)(x + 3)$, so $x = \\frac{1}{2}$ or $x = -3$.'
          }
        ]
      }
    },
    {
      id: 'qe1-text2',
      type: 'text' as const,
      content: `### When You Do Not Need to Factor a Trinomial

Two shapes are solved with square roots, and one by pulling out $x$.

### Worked Example 4 — Square Roots: $x^2 = k$

**Solve $4x^2 - 25 = 0$.**

| Step | Work |
|------|------|
| Isolate $x^2$ | $x^2 = \\frac{25}{4}$ |
| Take square roots, keep BOTH signs | $x = \\pm\\frac{5}{2}$ |

Factoring gives the same thing: $(2x + 5)(2x - 5) = 0$.

### Worked Example 5 — A Squared Binomial

**Solve $(x - 3)^2 = 16$.**

| Step | Work |
|------|------|
| Take square roots, keep both signs | $x - 3 = \\pm 4$ |
| Solve each | $x = 7$ or $x = -1$ |

> **SAT Tip:** Do not expand $(x - 3)^2$. And do not drop the negative root: a choice listing only $x = 7$ is always there.

### Worked Example 6 — A Common Factor of $x$

**Solve $3x^2 = 12x$.**

| Step | Work |
|------|------|
| Move everything to one side | $3x^2 - 12x = 0$ |
| Factor out the common factor | $3x(x - 4) = 0$ |
| Zero product property | $3x = 0$ or $x - 4 = 0$ |
| Solve | $x = 0$ or $x = 4$ |

> **SAT Tip:** Never divide both sides by $x$: that throws away the solution $x = 0$. A constant in front changes nothing: $5(x + 2)(x - 4) = 0$ still has the solutions $x = -2$ and $x = 4$.`
    },
    {
      id: 'qe1-quiz2',
      type: 'multiple-choice' as const,
      content: '**Special Patterns** 🎯',
      exercise: {
        questions: [
          {
            question: 'What are the solutions to $9x^2 - 16 = 0$?',
            options: ['$x = \\frac{4}{3}$ and $x = -\\frac{4}{3}$', '$x = \\frac{4}{3}$ only', '$x = \\frac{16}{9}$ and $x = -\\frac{16}{9}$', '$x = \\frac{3}{4}$ and $x = -\\frac{3}{4}$'],
            correctAnswer: 0,
            explanation: '$x^2 = \\frac{16}{9}$, so $x = \\pm\\frac{4}{3}$. Keep both signs. $\\frac{16}{9}$ is $x^2$, not $x$.'
          },
          {
            question: 'What are the solutions to $(x + 2)^2 = 49$?',
            options: ['$x = 5$ and $x = -9$', '$x = 7$ and $x = -7$', '$x = 5$ only', '$x = 9$ and $x = -5$'],
            correctAnswer: 0,
            explanation: 'Take square roots: $x + 2 = \\pm 7$, so $x = 5$ or $x = -9$. The values $\\pm 7$ are $x + 2$, not $x$.'
          },
          {
            question: 'Factor: $x^2 + 3x - 18 = 0$. What is the positive solution?',
            options: ['$3$', '$6$', '$-6$', '$18$'],
            correctAnswer: 0,
            explanation: 'Find numbers that multiply to $-18$ and add to $3$: $6$ and $-3$. $(x + 6)(x - 3) = 0$ → $x = -6$ or $x = 3$. Positive: $3$.'
          }
        ]
      }
    },
    {
      id: 'qe1-dropdown',
      type: 'dropdown-select' as const,
      content: '**Identify the Factoring Method** 🔍\n\nFor each expression, select the best factoring approach.',
      exercise: {
        dropdowns: [
          { label: '$x^2 - 49$', options: ['Difference of squares', 'AC method', 'Perfect square', 'GCF first'] },
          { label: '$x^2 + 10x + 25$', options: ['Difference of squares', 'AC method', 'Perfect square', 'GCF first'] },
          { label: '$3x^2 + 11x + 6$', options: ['Difference of squares', 'AC method', 'Perfect square', 'GCF first'] },
          { label: '$6x^2 + 12x$', options: ['Difference of squares', 'AC method', 'Perfect square', 'GCF first'] }
        ],
        correctAnswers: ['Difference of squares', 'Perfect square', 'AC method', 'GCF first'],
        hint1: '$x^2 - 49 = x^2 - 7^2$ — two perfect squares with a minus sign.',
        hint2: 'Check if $10x = 2(x)(5)$ and $25 = 5^2$.',
        hint3: '$6x^2 + 12x$: both terms share a factor of $6x$.',
        explanation: '$x^2 - 49$: difference of squares. $x^2 + 10x + 25 = (x+5)^2$: perfect square. $3x^2 + 11x + 6$: leading coefficient ≠ 1, use AC method. $6x^2 + 12x = 6x(x+2)$: factor out GCF first.'
      }
    },
    {
      id: 'qe1-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 1

| The equation looks like | How to solve it |
|-------------------------|-----------------|
| $x^2 + bx + c = 0$ | Factor, then set each factor to zero |
| $ax^2 + bx + c = 0$ | Multiply $a \\cdot c$, split the middle term, group |
| $x^2 = k$ or $(x - h)^2 = k$ | Square roots, keep both signs |
| $ax^2 + bx = 0$ | Factor out $x$; never divide by it |

- Get $0$ on one side before using the zero product property
- The signs flip between the factor and the solution: $(x + 3)$ gives $x = -3$
- Check a solution by substituting it back`
    }
  ]
};
