export const lessonData = {
  topicSlug: 'act-rational-radical-expressions-thirty-plus-act',
  sections: [
    {
      id: 'rret3-radicals',
      type: 'text' as const,
      content: `# Rational & Radical Expressions: 30+

**Part 3 of 3 — Radical Equations, Conjugates and Asymptotes**

Reminder: isolate the root, square both sides, solve, and check every answer in the original equation.

### Radical equations with a trap root

When the other side contains $x$, squaring produces a quadratic, and one root is often extraneous. The question may also hide the isolation step.

**Worked example.** What are all real solutions of $\\sqrt{3x + 1} + 3 = x$?

- Isolate: $\\sqrt{3x + 1} = x - 3$.
- Square: $3x + 1 = x^2 - 6x + 9$, so $x^2 - 9x + 8 = 0$ and $(x - 1)(x - 8) = 0$.
- Check $x = 8$: $\\sqrt{25} + 3 = 8$. It works.
- Check $x = 1$: $\\sqrt{4} + 3 = 5$, not 1. It is extraneous.

The only solution is $x = 8$.

**Traps:** squaring before isolating, since $(\\sqrt{3x + 1} + 3)^2$ is not $3x + 1 + 9$; writing $(x - 3)^2$ as $x^2 - 9$; keeping both roots.

**Shortcut:** a square root is never negative, so the isolated side $x - 3$ must be at least 0. Any candidate below 3 fails at once.

### Conjugates with variables

For $x \\geq 0$, $(\\sqrt{x} - a)(\\sqrt{x} + a) = x - a^2$. So read $x - 9$ as $(\\sqrt{x} - 3)(\\sqrt{x} + 3)$ and factor:

$\\frac{2\\sqrt{x} - 6}{x - 9} = \\frac{2(\\sqrt{x} - 3)}{(\\sqrt{x} - 3)(\\sqrt{x} + 3)} = \\frac{2}{\\sqrt{x} + 3}$

When the root covers a binomial, multiply by the conjugate instead:

$\\frac{\\sqrt{x + 5} - 3}{x - 4} \\cdot \\frac{\\sqrt{x + 5} + 3}{\\sqrt{x + 5} + 3} = \\frac{(x + 5) - 9}{(x - 4)(\\sqrt{x + 5} + 3)} = \\frac{1}{\\sqrt{x + 5} + 3}$

**Traps:** the product of conjugates is a difference, so $(x + 5) + 9$ is wrong; keeping the original sign in the answer; splitting $\\sqrt{x + 5}$ into $\\sqrt{x} + \\sqrt{5}$.

**Fast check:** at $x = 11$, the original is $\\frac{4 - 3}{7} = \\frac{1}{7}$ and the answer is $\\frac{1}{4 + 3} = \\frac{1}{7}$.`,
    },
    {
      id: 'rret3-q1',
      type: 'quiz' as const,
      question: `What are all real solutions of the equation $\\sqrt{x + 10} + 2 = x$?`,
      options: [`$-1$ and $6$`, `$-1$ only`, `$6$ only`, `$-6$ and $1$`],
      correctAnswer: 2,
      explanation: `Isolate the root: $\\sqrt{x + 10} = x - 2$. Square: $x + 10 = x^2 - 4x + 4$, so $x^2 - 5x - 6 = (x - 6)(x + 1) = 0$. Checking, $\\sqrt{16} + 2 = 6$ works but $\\sqrt{9} + 2 = 5$ is not $-1$, so only 6 remains. Keeping both values skips the check, keeping $-1$ throws out the wrong one, and reading the signs straight off the factors gives $-6$ and $1$.`,
    },
    {
      id: 'rret3-q2',
      type: 'quiz' as const,
      question: `For $x \\geq -3$ and $x \\neq 1$, which expression is equivalent to $\\frac{x - 1}{\\sqrt{x + 3} - 2}$?`,
      options: [`$\\sqrt{x + 3} - 2$`, `$\\sqrt{x + 3} + 2$`, `$\\sqrt{x} + 1$`, `$\\frac{(x - 1)(\\sqrt{x + 3} + 2)}{x + 7}$`],
      correctAnswer: 1,
      explanation: `Multiply top and bottom by the conjugate $\\sqrt{x + 3} + 2$: the bottom becomes $(x + 3) - 4 = x - 1$, which cancels the top and leaves $\\sqrt{x + 3} + 2$. Writing the new bottom as $(x + 3) + 4$ gives the fraction over $x + 7$, and keeping the original sign gives $\\sqrt{x + 3} - 2$. Treating the bottom as $\\sqrt{x} - 1$ ignores the 3 under the root and gives $\\sqrt{x} + 1$.`,
    },
    {
      id: 'rret3-asymptotes',
      type: 'text' as const,
      content: `### Hole or asymptote?

Factor the top and bottom. A factor that cancels gives a **hole**; a denominator factor that remains gives a **vertical asymptote**. For the horizontal asymptote, compare the highest powers: equal powers give the ratio of the leading coefficients, and a higher power on the bottom gives $y = 0$.

**Worked example.** Describe the graph of $f(x) = \\frac{x^2 - 2x - 8}{2x^2 - 8}$.

- Factor: $\\frac{(x - 4)(x + 2)}{2(x - 2)(x + 2)}$.
- $x + 2$ cancels, so $x = -2$ is a hole. The simplified form $\\frac{x - 4}{2(x - 2)}$ gives its height: $\\frac{-6}{-8} = \\frac{3}{4}$, so the hole is at $(-2, \\frac{3}{4})$.
- $x - 2$ remains, so the vertical asymptote is $x = 2$.
- Equal powers: the horizontal asymptote is $y = \\frac{1}{2}$.

**Traps:** listing $x = -2$ as an asymptote; taking the ratio of the constants, $\\frac{-8}{-8} = 1$; forgetting the 2 factored out of the bottom.

### Working backward to parameters

When the asymptotes are given, turn each into an equation.

- Vertical asymptote $x = r$: the denominator is 0 at $r$ (and the top is not).
- Horizontal asymptote with equal powers: leading coefficient of the top divided by leading coefficient of the bottom.

**Worked example.** The graph of $y = \\frac{ax - 3}{2x + c}$ has a vertical asymptote at $x = 4$ and a horizontal asymptote at $y = -3$. What is $a + c$?

- Vertical: $2(4) + c = 0$, so $c = -8$.
- Horizontal: $\\frac{a}{2} = -3$, so $a = -6$.
- So $a + c = -14$.

**Traps:** setting $c = 8$ from a sign slip; setting $a = -3$ by ignoring the 2 in front of $x$. In the shifted form $y = \\frac{a}{x - h} + k$, the asymptotes are simply $x = h$ and $y = k$.`,
    },
    {
      id: 'rret3-q3',
      type: 'quiz' as const,
      question: `In the standard $(x, y)$ coordinate plane, which describes all the asymptotes of the graph of $f(x) = \\frac{2x^2 - 8}{x^2 + x - 6}$?`,
      options: [`Vertical asymptote $x = -3$ only; horizontal asymptote $y = 2$`, `Vertical asymptotes $x = -3$ and $x = 2$; horizontal asymptote $y = 2$`, `Vertical asymptote $x = 2$ only; horizontal asymptote $y = 2$`, `Vertical asymptote $x = -3$ only; horizontal asymptote $y = \\frac{4}{3}$`],
      correctAnswer: 0,
      explanation: `Factor: $\\frac{2(x - 2)(x + 2)}{(x + 3)(x - 2)}$. The factor $x - 2$ cancels, so $x = 2$ is a hole and $x = -3$ is the only vertical asymptote; equal powers give $y = \\frac{2}{1} = 2$. Listing both zeros of the bottom misses the cancellation, and keeping $x = 2$ keeps the wrong one. The ratio of the constants, $\\frac{-8}{-6}$, gives the wrong height $\\frac{4}{3}$.`,
    },
    {
      id: 'rret3-q4',
      type: 'quiz' as const,
      question: `In the standard $(x, y)$ coordinate plane, the graph of $y = \\frac{6x - 1}{bx + 8}$, where $b$ is a constant, has a vertical asymptote at $x = -2$. What is its horizontal asymptote?`,
      options: [`$y = -\\frac{3}{2}$`, `$y = -\\frac{1}{8}$`, `$y = \\frac{3}{2}$`, `$y = 6$`],
      correctAnswer: 2,
      explanation: `The bottom is 0 at $x = -2$: $-2b + 8 = 0$, so $b = 4$. Equal powers give $y = \\frac{6}{4} = \\frac{3}{2}$. A sign slip that makes $b = -4$ gives $-\\frac{3}{2}$, and ignoring $b$ entirely gives 6. The ratio of the constants gives $-\\frac{1}{8}$.`,
    },
  ],
}
