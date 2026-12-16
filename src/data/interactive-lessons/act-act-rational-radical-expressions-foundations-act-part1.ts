export const lessonData = {
  topicSlug: 'act-rational-radical-expressions-foundations-act',
  sections: [
    {
      id: 'rref1-fractions',
      type: 'text' as const,
      content: `# Rational & Radical Expressions: Foundations

**Part 1 of 2 — Fractions with Variables**

A **rational expression** is a fraction with $x$ in it, like $\\frac{x + 1}{x - 4}$. The top is the **numerator**. The bottom is the **denominator**. These fractions follow the same rules as number fractions.

### When is it undefined?

You can never divide by 0. So the expression is **undefined** at any $x$ that makes the denominator 0.

**Worked example.** For what value of $x$ is $\\frac{x - 2}{3x + 9}$ undefined?

**Step 1.** Set the bottom equal to 0: $3x + 9 = 0$.

**Step 2.** Subtract 9: $3x = -9$.

**Step 3.** Divide by 3: $x = -3$.

Trap: the top does not matter. At $x = 2$ the top is 0, so the fraction equals 0. That is allowed.

### Factors and terms

A **factor** is something being multiplied. A **term** is something being added or subtracted. Only factors can cancel. In $\\frac{x + 5}{x}$ the $x$ on top is part of a term, so nothing cancels.

### Simplifying: factor, then cancel

**Worked example.** Simplify $\\frac{x^2 - 9}{x^2 + 5x + 6}$.

**Step 1.** Factor the top: $x^2 - 9 = (x - 3)(x + 3)$.

**Step 2.** Factor the bottom. Two numbers that multiply to 6 and add to 5 are 2 and 3, so it is $(x + 2)(x + 3)$.

**Step 3.** Cancel the shared factor $x + 3$. The answer is $\\frac{x - 3}{x + 2}$.

Check with $x = 1$: the original gives $\\frac{-8}{12} = -\\frac{2}{3}$ and the answer gives $\\frac{-2}{3}$. They match.

When the bottom is one term, split the top: $\\frac{8x^2 + 4x}{4x} = \\frac{8x^2}{4x} + \\frac{4x}{4x} = 2x + 1$. Divide **every** term on top, not just the first.

### Dividing fractions

To divide, keep the first fraction, flip the second, and multiply. A fraction stacked over a fraction is a division too, so only the bottom fraction flips.

$\\dfrac{\\frac{x}{5}}{\\frac{x^2}{10}} = \\frac{x}{5} \\cdot \\frac{10}{x^2} = \\frac{10x}{5x^2} = \\frac{2}{x}$

### Adding fractions

**Same bottom:** add the tops and keep the bottom. $\\frac{2}{3x} + \\frac{7}{3x} = \\frac{9}{3x} = \\frac{3}{x}$.

**Different bottoms:** make them match first. For $\\frac{4}{x} + \\frac{1}{y}$ the common bottom is $xy$. Multiply the first fraction by $\\frac{y}{y}$ and the second by $\\frac{x}{x}$:

$\\frac{4y}{xy} + \\frac{x}{xy} = \\frac{4y + x}{xy}$

The beginner's trap is adding the bottoms. $\\frac{4}{x} + \\frac{1}{y}$ is not $\\frac{5}{x + y}$.`,
    },
    {
      id: 'rref1-q1',
      type: 'quiz' as const,
      question: `For what value of $x$ is the expression $\\frac{x + 4}{3x - 12}$ undefined?`,
      options: [`$-4$`, `$3$`, `$4$`, `$12$`],
      correctAnswer: 2,
      explanation: `The expression is undefined when the bottom is 0: $3x - 12 = 0$, so $3x = 12$ and $x = 4$. Stopping at $3x = 12$ without dividing by 3 gives 12. The value $-4$ makes the top 0, which makes the fraction equal 0, and that is allowed.`,
    },
    {
      id: 'rref1-q2',
      type: 'quiz' as const,
      question: `For all $x$ where it is defined, which expression is equivalent to $\\frac{x^2 + x - 12}{x^2 - 16}$?`,
      options: [`$\\frac{x - 3}{x - 4}$`, `$\\frac{x + 3}{x - 4}$`, `$\\frac{x - 3}{x + 4}$`, `$\\frac{x - 12}{-16}$`],
      correctAnswer: 0,
      explanation: `Factor both parts: $\\frac{(x + 4)(x - 3)}{(x + 4)(x - 4)}$, then cancel $x + 4$ to get $\\frac{x - 3}{x - 4}$. A sign slip when factoring the top gives $\\frac{x + 3}{x - 4}$, and cancelling the wrong binomial leaves $\\frac{x - 3}{x + 4}$. Crossing out the $x^2$ terms gives $\\frac{x - 12}{-16}$, but terms cannot cancel.`,
    },
    {
      id: 'rref1-q3',
      type: 'quiz' as const,
      question: `For $x \\neq 0$, which expression is equivalent to $\\dfrac{\\frac{x^2}{4}}{\\frac{x}{8}}$?`,
      options: [`$\\frac{1}{2x}$`, `$2x$`, `$2x^2$`, `$\\frac{x^3}{32}$`],
      correctAnswer: 1,
      explanation: `Keep the top fraction and flip the bottom one: $\\frac{x^2}{4} \\cdot \\frac{8}{x} = \\frac{8x^2}{4x} = 2x$. Flipping the top fraction instead gives $\\frac{1}{2x}$, and multiplying straight across without flipping gives $\\frac{x^3}{32}$. Forgetting to cancel the $x$ on the bottom leaves $2x^2$.`,
    },
    {
      id: 'rref1-q4',
      type: 'quiz' as const,
      question: `For nonzero $x$ and $y$, which expression is equivalent to $\\frac{3}{x} - \\frac{2}{y}$?`,
      options: [`$\\frac{1}{x - y}$`, `$\\frac{1}{xy}$`, `$\\frac{3x - 2y}{xy}$`, `$\\frac{3y - 2x}{xy}$`],
      correctAnswer: 3,
      explanation: `The common bottom is $xy$: $\\frac{3y}{xy} - \\frac{2x}{xy} = \\frac{3y - 2x}{xy}$. Multiplying each top by its own bottom letter instead of the other one gives $\\frac{3x - 2y}{xy}$. Subtracting tops and bottoms separately gives $\\frac{1}{x - y}$, and putting $3 - 2$ over $xy$ skips rewriting the tops.`,
    },
    {
      id: 'rref1-q5',
      type: 'quiz' as const,
      question: `When $10x^2 + 15x$ is divided by $5x$, where $x \\neq 0$, what is the result?`,
      options: [`$2x + 3$`, `$2x + 15x$`, `$5x$`, `$2x^2 + 3$`],
      correctAnswer: 0,
      explanation: `Split the top and divide each term by $5x$: $\\frac{10x^2}{5x} + \\frac{15x}{5x} = 2x + 3$. Dividing only the first term gives $2x + 15x$. Dividing by 5 but forgetting one $x$ gives $2x^2 + 3$, and $5x$ is the bottom, not the result.`,
    },
    {
      id: 'rref1-q6',
      type: 'quiz' as const,
      question: `What is the sum of $\\frac{4}{3x}$ and $\\frac{5}{3x}$, in simplest form, when $x \\neq 0$?`,
      options: [`$\\frac{9}{6x}$`, `$\\frac{3}{x}$`, `$\\frac{20}{3x}$`, `$\\frac{9}{x}$`],
      correctAnswer: 1,
      explanation: `The bottoms already match, so add the tops and keep the bottom: $\\frac{9}{3x}$, which reduces to $\\frac{3}{x}$. Adding the bottoms as well gives $\\frac{9}{6x}$. Multiplying the tops gives $\\frac{20}{3x}$, and dropping the 3 from the bottom without dividing the top gives $\\frac{9}{x}$.`,
    },
  ],
}
