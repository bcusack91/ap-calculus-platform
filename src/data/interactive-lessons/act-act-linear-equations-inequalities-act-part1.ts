export const actLinEqPart1Data = {
  topicSlug: 'act-linear-equations-inequalities-act',
  sections: [
    {
      id: 'lei1-solve',
      type: 'text' as const,
      content: `# Linear Equations & Inequalities

**Part 1 of 3 — Solving Linear Equations**

A linear equation has one variable to the first power. Every one is solved with the same four moves, in the same order.

### The four moves

1. **Distribute** to clear parentheses.
2. **Combine like terms** on each side.
3. **Collect:** move the variable terms to one side and the numbers to the other.
4. **Divide** by the coefficient of the variable.

Whatever you do to one side, do to the other.

### Worked example

If $4(2x - 3) - 5 = 3x + 18$, what is the value of $x$?

- Distribute: $8x - 12 - 5 = 3x + 18$
- Combine: $8x - 17 = 3x + 18$
- Collect: subtract $3x$ and add 17 to get $5x = 35$
- Divide: $x = 7$

**Check** in the original: $4(11) - 5 = 39$ and $3(7) + 18 = 39$. With four choices you can also **backsolve**: put each choice into the equation on your calculator and keep the one that makes both sides equal.

### The trap: a negative in front of parentheses

If $7 - 2(x - 4) = 3$, what is the value of $5x$?

The $-2$ multiplies **both** terms, and $-2 \\cdot -4 = +8$:

$7 - 2x + 8 = 3$, so $15 - 2x = 3$, $-2x = -12$ and $x = 6$.

The question asks for $5x$, so the answer is 30, not 6. Two mistakes are waiting in every question like this:

- writing $-2x - 8$ (the negative never reached the 4);
- stopping at $x$ when the question asks for an expression. **Reread the last line of the question before you choose.**`
    },
    {
      id: 'lei1-q1',
      type: 'quiz' as const,
      question: `If $3(2x - 5) + 4 = 2x + 9$, what is the value of $x$?`,
      options: [`$-\\frac{1}{2}$`, `$\\frac{5}{2}$`, `$5$`, `$7$`],
      correctAnswer: 2,
      explanation: `Distribute: $6x - 15 + 4 = 2x + 9$, so $6x - 11 = 2x + 9$, $4x = 20$ and $x = 5$. Multiplying only the $2x$ by 3 gives $6x - 1 = 2x + 9$ and $\\frac{5}{2}$. Combining $-15 + 4$ as $-19$ gives $4x = 28$ and 7, and moving the $-11$ across without changing its sign gives $4x = -2$ and $-\\frac{1}{2}$.`
    },
    {
      id: 'lei1-q2',
      type: 'quiz' as const,
      question: `If $9 - 4(x - 2) = 1$, what is the value of $3x$?`,
      options: [`$0$`, `$4$`, `$6.6$`, `$12$`],
      correctAnswer: 3,
      explanation: `The $-4$ multiplies both terms: $9 - 4x + 8 = 1$, so $-4x = -16$ and $x = 4$. The question asks for $3x$, which is 12. The choice 4 is $x$ itself. Writing $-4x - 8$ gives $1 - 4x = 1$, so $x = 0$ and $3x = 0$; subtracting $9 - 4$ first gives $5(x - 2) = 1$ and 6.6.`
    },
    {
      id: 'lei1-fractions',
      type: 'text' as const,
      content: `### Equations with fractions

Clear the fractions first. Multiply **every term on both sides** by the least common denominator (LCD).

If $\\frac{x}{4} + \\frac{x}{6} = 10$, what is $x$? The LCD of 4 and 6 is 12:

$12 \\cdot \\frac{x}{4} + 12 \\cdot \\frac{x}{6} = 12 \\cdot 10$, so $3x + 2x = 120$, $5x = 120$ and $x = 24$.

When the equation is **one fraction equal to one fraction**, cross-multiply, and keep each numerator in parentheses:

$\\frac{x + 3}{5} = \\frac{x - 1}{3}$ gives $3(x + 3) = 5(x - 1)$, so $3x + 9 = 5x - 5$, $14 = 2x$ and $x = 7$.

**Trap:** multiplying only the fractions. The plain number on the other side (the 10 above) is multiplied by the LCD too.

### When the variable disappears

Sometimes the variable terms cancel. What is left decides the answer.

| What is left | Meaning |
|------|------|
| A true statement, such as $12 = 12$ | **Infinitely many solutions** (every $x$ works) |
| A false statement, such as $12 = 5$ | **No solution** |

### Worked example

For what value of $c$ does $4(x + 3) = 4x + c$ have infinitely many solutions?

Distribute: $4x + 12 = 4x + c$. The $x$-terms already match, so the two sides are identical only when $c = 12$. For any other $c$, such as 5, subtracting $4x$ leaves $12 = 5$, which is false: no solution.

The rule to carry into the test:

- **Same coefficients of $x$, same constants:** infinitely many solutions.
- **Same coefficients of $x$, different constants:** no solution.
- **Different coefficients of $x$:** exactly one solution.

So "$kx + 7 = 5x - 2$ has no solution" means $k = 5$.`
    },
    {
      id: 'lei1-q3',
      type: 'quiz' as const,
      question: `If $\\frac{x}{3} - \\frac{x}{5} = 4$, what is the value of $x$?`,
      options: [`$2$`, `$8$`, `$30$`, `$60$`],
      correctAnswer: 2,
      explanation: `Multiply every term by the LCD, 15: $5x - 3x = 60$, so $2x = 60$ and $x = 30$. Multiplying only the left side by 15 gives $2x = 4$ and 2. Subtracting the denominators to get $\\frac{x}{2} = 4$ gives 8, and 60 clears the fractions but never divides by 2.`
    },
    {
      id: 'lei1-q4',
      type: 'quiz' as const,
      question: `For what value of $a$ does the equation $3(ax - 2) = 12x + 5$ have no solution?`,
      options: [`$\\frac{1}{4}$`, `$4$`, `$9$`, `$12$`],
      correctAnswer: 1,
      explanation: `Distribute: $3ax - 6 = 12x + 5$. There is no solution when the $x$-coefficients match and the constants differ: $3a = 12$, so $a = 4$, which leaves the false statement $-6 = 5$. The choice 12 forgets to distribute the 3 to $ax$, 9 subtracts 3 from 12 where it should divide, and $\\frac{1}{4}$ divides the wrong way round.`
    },
  ],
}
