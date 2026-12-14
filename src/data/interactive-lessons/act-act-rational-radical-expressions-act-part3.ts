export const actRatRadPart3Data = {
  topicSlug: 'act-rational-radical-expressions-act',
  sections: [
    {
      id: 'rre3-radical',
      type: 'text' as const,
      content: `# Rational & Radical Expressions

**Part 3 of 3 — Radical Equations, Rationalizing & Asymptotes**

### Solving a radical equation

1. **Isolate** the radical (get it alone on one side).
2. **Square** both sides.
3. **Solve** what is left.
4. **Check** in the original equation.

If $\\sqrt{2x + 1} - 3 = 2$, what is $x$?

Add 3: $\\sqrt{2x + 1} = 5$. Square: $2x + 1 = 25$. So $x = 12$.

**Trap:** squaring before the radical is alone, or forgetting to square the other side.

### Why the check matters

Squaring can create an extraneous answer. What are all solutions of $\\sqrt{x + 7} = x + 1$?

Square: $x + 7 = (x + 1)^2 = x^2 + 2x + 1$, so $x^2 + x - 6 = 0$ and $(x + 3)(x - 2) = 0$.

- $x = 2$: $\\sqrt{9} = 3$ and $2 + 1 = 3$. It works.
- $x = -3$: $\\sqrt{4} = 2$ but $-3 + 1 = -2$. It fails.

The only solution is $x = 2$. A square root is never negative, so an equation like $\\sqrt{x} = -4$ has no solution at all.

### Rationalizing a denominator

ACT answer choices do not leave a root in a denominator. **Rationalizing** removes it without changing the value.

**One term:** multiply top and bottom by the root.

$\\frac{6}{\\sqrt{3}} = \\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}$

**Two terms:** multiply top and bottom by the **conjugate**, the same two terms with the opposite sign between them. The bottom becomes a difference of squares and the root disappears.

$\\frac{4}{3 - \\sqrt{5}} \\cdot \\frac{3 + \\sqrt{5}}{3 + \\sqrt{5}} = \\frac{4(3 + \\sqrt{5})}{9 - 5} = 3 + \\sqrt{5}$

It works with variables too: $\\frac{x - 4}{\\sqrt{x} + 2} \\cdot \\frac{\\sqrt{x} - 2}{\\sqrt{x} - 2} = \\frac{(x - 4)(\\sqrt{x} - 2)}{x - 4} = \\sqrt{x} - 2$.

**Trap:** multiplying by the denominator itself. $(3 - \\sqrt{5})^2$ still contains a root.`
    },
    {
      id: 'rre3-q1',
      type: 'quiz' as const,
      question: `If $\\sqrt{3x - 2} + 4 = 9$, what is the value of $x$?`,
      options: [`$\\frac{7}{3}$`, `$9$`, `$\\frac{67}{3}$`, `$57$`],
      correctAnswer: 1,
      explanation: `Subtract 4 to isolate the radical: $\\sqrt{3x - 2} = 5$. Square: $3x - 2 = 25$, so $x = 9$. Forgetting to square the 5 gives $3x - 2 = 5$ and $\\frac{7}{3}$. Squaring each piece before isolating gives $3x - 2 + 16 = 81$ and $\\frac{67}{3}$, and adding 4 instead of subtracting gives $3x - 2 = 169$ and 57.`
    },
    {
      id: 'rre3-q2',
      type: 'quiz' as const,
      question: `Which expression is equivalent to $\\frac{6}{4 + \\sqrt{10}}$?`,
      options: [`$4 - \\sqrt{10}$`, `$4 + \\sqrt{10}$`, `$\\frac{12 - 3\\sqrt{10}}{13}$`, `$\\frac{12 + 3\\sqrt{10}}{13}$`],
      correctAnswer: 0,
      explanation: `Multiply top and bottom by the conjugate $4 - \\sqrt{10}$: $\\frac{6(4 - \\sqrt{10})}{16 - 10} = \\frac{6(4 - \\sqrt{10})}{6} = 4 - \\sqrt{10}$. Writing the new denominator as $16 + 10 = 26$ gives $\\frac{12 - 3\\sqrt{10}}{13}$, and multiplying by $4 + \\sqrt{10}$ with the same slip gives $\\frac{12 + 3\\sqrt{10}}{13}$. Keeping the original sign gives $4 + \\sqrt{10}$, which is larger than 6 divided by a number greater than 7.`
    },
    {
      id: 'rre3-asymptotes',
      type: 'text' as const,
      content: `### Asymptotes of rational functions

An **asymptote** is a line that a graph gets closer and closer to. You can read them from the equation without graphing.

### Vertical asymptotes

A vertical asymptote is the line $x = a$ where the **denominator is 0** and the factor does not cancel.

For $f(x) = \\frac{2x + 1}{x - 3}$, the denominator is 0 at $x = 3$, so the vertical asymptote is $x = 3$.

**Trap:** using the zero of the top. $x = -\\frac{1}{2}$ is where the graph crosses the $x$-axis, not an asymptote.

### Horizontal asymptotes

A horizontal asymptote is the height the graph levels off at far to the left and right. Compare the highest power of $x$ on the top and on the bottom.

| Highest powers | Horizontal asymptote |
|------|------|
| Bottom is higher | $y = 0$ |
| Equal | $y = $ ratio of the leading coefficients |
| Top is higher | none |

For $f(x) = \\frac{2x + 1}{x - 3}$ the powers are equal, so the asymptote is $y = \\frac{2}{1} = 2$. Calculator check: $f(1000) = \\frac{2001}{997} \\approx 2.007$.

### Worked example

What are the asymptotes of $f(x) = \\frac{3x^2 - 12}{x^2 - x - 6}$?

Factor: $\\frac{3(x - 2)(x + 2)}{(x - 3)(x + 2)}$. The factor $x + 2$ cancels, so $x = -2$ is only a missing point (a **hole**), not an asymptote. The one vertical asymptote is $x = 3$. The highest powers are equal, so the horizontal asymptote is $y = \\frac{3}{1} = 3$.

### Shifted form

$y = \\frac{a}{x - h} + k$ has vertical asymptote $x = h$ and horizontal asymptote $y = k$. For $y = \\frac{5}{x + 4} - 1$, they are $x = -4$ and $y = -1$.

**Trap:** mixing up the letters. Vertical lines are $x = $ a number, and horizontal lines are $y = $ a number.`
    },
    {
      id: 'rre3-q3',
      type: 'quiz' as const,
      question: `In the standard $(x, y)$ coordinate plane, what are the vertical asymptotes of the graph of $y = \\frac{x - 1}{x^2 - 4x - 12}$?`,
      options: [`$x = 1$ only`, `$x = -6$ and $x = 2$`, `$x = -2$ and $x = 6$`, `$x = -2$, $x = 1$, and $x = 6$`],
      correctAnswer: 2,
      explanation: `Set the denominator equal to 0: $x^2 - 4x - 12 = (x - 6)(x + 2) = 0$, so $x = 6$ and $x = -2$, and neither factor cancels with the top. $x = 1$ is the zero of the top, where the graph crosses the $x$-axis, so including it or choosing it alone is wrong. Reading the signs straight off the factors gives $-6$ and $2$.`
    },
    {
      id: 'rre3-q4',
      type: 'quiz' as const,
      question: `What is the horizontal asymptote of the graph of $f(x) = \\frac{6x^2 + 1}{2x^2 - 8}$?`,
      options: [`$y = -\\frac{1}{8}$`, `$y = 0$`, `$y = 2$`, `$y = 3$`],
      correctAnswer: 3,
      explanation: `The highest powers on top and bottom are both $x^2$, so the horizontal asymptote is the ratio of the leading coefficients: $y = \\frac{6}{2} = 3$. The ratio of the constants gives $-\\frac{1}{8}$, which is only the value at $x = 0$. The value 2 comes from the zeros of the denominator, which give the vertical asymptotes $x = 2$ and $x = -2$, and $y = 0$ applies only when the bottom has the higher power.`
    },
  ],
}
