export const actRatRadPart1Data = {
  topicSlug: 'act-rational-radical-expressions-act',
  sections: [
    {
      id: 'rre1-simplify',
      type: 'text' as const,
      content: `# Rational & Radical Expressions

**Part 1 of 3 — Simplifying, Multiplying & Dividing**

A **rational expression** is a fraction with a polynomial on top and on the bottom. The ACT asks you to rewrite one in simpler form, or to say which values of $x$ it cannot take.

### Factor, then cancel

1. **Factor** the top and the bottom completely.
2. **Cancel** any factor that appears in both.
3. Write what is left.

Which expression is equivalent to $\\frac{x^2 + 2x - 8}{x^2 - 16}$?

$\\frac{(x + 4)(x - 2)}{(x + 4)(x - 4)} = \\frac{x - 2}{x - 4}$

When the bottom is a single term, pull out the common factor on top: $\\frac{4x^2 + 10x}{2x} = \\frac{2x(2x + 5)}{2x} = 2x + 5$. Every term on top is divided, not just the first.

**Check by picking a number.** Put $x = 1$ into the original, $\\frac{1 + 2 - 8}{1 - 16} = \\frac{1}{3}$, and into the answer, $\\frac{1 - 2}{1 - 4} = \\frac{1}{3}$. They match.

### The trap: cancelling terms

Only **factors** (things multiplied) cancel. **Terms** (things added) do not. In $\\frac{x + 6}{x + 2}$ nothing cancels: the answer is not 3 and not $\\frac{6}{2}$.

One special case: opposites cancel to $-1$. Since $5 - x = -(x - 5)$,

$\\frac{9 - x^2}{x - 3} = \\frac{(3 - x)(3 + x)}{x - 3} = -(x + 3) = -x - 3$

### Undefined values

A fraction is **undefined** when its denominator is 0. Set the **original** denominator equal to 0 and solve.

For what values of $x$ is $\\frac{x + 1}{x^2 - 3x - 10}$ undefined?

$x^2 - 3x - 10 = (x - 5)(x + 2) = 0$, so $x = 5$ or $x = -2$.

Two traps:

- $x = -1$ makes the **top** zero. That makes the fraction equal 0, which is allowed.
- Find the undefined values **before** you cancel. A factor you cancel still made the original denominator 0.`
    },
    {
      id: 'rre1-q1',
      type: 'quiz' as const,
      question: `For all $x$ where it is defined, which expression is equivalent to $\\frac{x^2 - 7x + 12}{x^2 - 9}$?`,
      options: [`$\\frac{x + 4}{x + 3}$`, `$\\frac{x - 4}{x + 3}$`, `$\\frac{x - 4}{x - 3}$`, `$\\frac{7x - 12}{9}$`],
      correctAnswer: 1,
      explanation: `Factor: $\\frac{(x - 3)(x - 4)}{(x - 3)(x + 3)} = \\frac{x - 4}{x + 3}$. Cancelling $x + 3$ instead of the shared factor $x - 3$ leaves $\\frac{x - 4}{x - 3}$, and a sign slip in factoring the top gives $\\frac{x + 4}{x + 3}$. Crossing out the $x^2$ terms gives $\\frac{7x - 12}{9}$, but terms cannot be cancelled.`
    },
    {
      id: 'rre1-q2',
      type: 'quiz' as const,
      question: `For which values of $x$ is the expression $\\frac{x - 4}{x^2 + 3x - 28}$ undefined?`,
      options: [`$-7$ only`, `$4$ only`, `$-7$ and $4$`, `$-4$ and $7$`],
      correctAnswer: 2,
      explanation: `Set the original denominator equal to 0: $x^2 + 3x - 28 = (x + 7)(x - 4) = 0$, so $x = -7$ or $x = 4$. Cancelling $x - 4$ first hides one of the values and leaves $-7$ only, and looking only at the top gives $4$ only. Reading the signs straight off the factors gives $-4$ and $7$.`
    },
    {
      id: 'rre1-muldiv',
      type: 'text' as const,
      content: `### Multiplying

Factor everything first. Any factor on a top cancels with the same factor on **any** bottom. Then multiply what is left.

Which expression is equivalent to $\\frac{x^2 - 4}{3x} \\cdot \\frac{6x^2}{x + 2}$?

$\\frac{(x - 2)(x + 2)}{3x} \\cdot \\frac{6x^2}{x + 2}$

Cancel $x + 2$. Then $\\frac{6x^2}{3x} = 2x$. The result is $2x(x - 2)$.

### Dividing: keep, flip, multiply

Keep the first fraction, **flip the second**, then multiply as above.

Which expression is equivalent to $\\frac{x^2 - 1}{x + 5} \\div \\frac{x - 1}{2x + 10}$?

$\\frac{(x - 1)(x + 1)}{x + 5} \\cdot \\frac{2(x + 5)}{x - 1} = 2(x + 1)$

**Traps:** flipping the first fraction instead of the second, and cancelling across the two fractions before you flip. Nothing cancels across a division sign.

### A fraction over a fraction

A fraction bar means "divided by", so a fraction over a fraction is a division question written tall:

$\\dfrac{\\frac{4}{x^3}}{\\frac{10}{x}} = \\frac{4}{x^3} \\cdot \\frac{x}{10} = \\frac{4x}{10x^3} = \\frac{2}{5x^2}$

The top fraction stays as it is. Only the bottom one flips.

### Divisions in word problems

Some questions hide the division. A rectangle has area $x^2 + 3x - 10$ and width $x - 2$. Its length is area divided by width:

$\\frac{x^2 + 3x - 10}{x - 2} = \\frac{(x + 5)(x - 2)}{x - 2} = x + 5$

### Pick a number when you are stuck

Choose an easy value such as $x = 2$ (not 0 or 1, and not a value that makes a denominator 0). Work out the original expression on your calculator, then each choice. Only the right choice gives the same number.`
    },
    {
      id: 'rre1-q3',
      type: 'quiz' as const,
      question: `For $x \\neq 0$ and $x \\neq 5$, which expression is equivalent to $\\frac{x^2 - 25}{4x} \\cdot \\frac{8x^3}{x - 5}$?`,
      options: [`$2x^2(x + 5)$`, `$2x^2(x - 5)$`, `$2x^3(x + 5)$`, `$2x^2(x^2 - 25)$`],
      correctAnswer: 0,
      explanation: `Factor: $\\frac{(x - 5)(x + 5)}{4x} \\cdot \\frac{8x^3}{x - 5}$. Cancel $x - 5$, and $\\frac{8x^3}{4x} = 2x^2$, leaving $2x^2(x + 5)$. Keeping the wrong binomial gives $2x^2(x - 5)$, and forgetting to cancel the $x$ in $4x$ gives $2x^3(x + 5)$. Dropping the denominator $x - 5$ without cancelling it leaves $2x^2(x^2 - 25)$.`
    },
    {
      id: 'rre1-q4',
      type: 'quiz' as const,
      question: `For all $x$ where it is defined, which expression is equivalent to $\\frac{x^2 + 3x}{x - 2} \\div \\frac{x + 3}{x^2 - 4}$?`,
      options: [`$x + 2$`, `$\\frac{x + 2}{x}$`, `$x(x - 2)$`, `$x(x + 2)$`],
      correctAnswer: 3,
      explanation: `Flip the second fraction and factor: $\\frac{x(x + 3)}{x - 2} \\cdot \\frac{(x - 2)(x + 2)}{x + 3}$. Cancel $x + 3$ and $x - 2$ to get $x(x + 2)$. Cancelling $x + 2$ instead of $x - 2$ leaves $x(x - 2)$, and losing the $x$ factored out of $x^2 + 3x$ leaves $x + 2$. Putting that $x$ on the bottom gives $\\frac{x + 2}{x}$.`
    },
  ],
}
