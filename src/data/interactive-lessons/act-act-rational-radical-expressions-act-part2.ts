export const actRatRadPart2Data = {
  topicSlug: 'act-rational-radical-expressions-act',
  sections: [
    {
      id: 'rre2-add',
      type: 'text' as const,
      content: `# Rational & Radical Expressions

**Part 2 of 3 — Adding, Subtracting & Rational Equations**

Adding rational expressions follows the rule for number fractions: you may add the tops only when the bottoms match.

### Build a common denominator

Multiply the top and bottom of each fraction by whatever its denominator is missing.

Which expression is equivalent to $\\frac{2}{x + 3} + \\frac{5}{x}$?

The common denominator is $x(x + 3)$:

$\\frac{2x}{x(x + 3)} + \\frac{5(x + 3)}{x(x + 3)} = \\frac{2x + 5x + 15}{x(x + 3)} = \\frac{7x + 15}{x(x + 3)}$

With plain letters the same steps give $\\frac{1}{a} + \\frac{1}{b} = \\frac{b + a}{ab}$.

The common denominator is not always the product. For $\\frac{3}{2x} + \\frac{1}{6x}$ use $6x$: $\\frac{9}{6x} + \\frac{1}{6x} = \\frac{10}{6x} = \\frac{5}{3x}$.

**Trap:** adding tops and bottoms. $\\frac{2}{x + 3} + \\frac{5}{x}$ is not $\\frac{7}{2x + 3}$.

### Subtracting: use parentheses

$\\frac{4}{x - 1} - \\frac{3}{x + 2} = \\frac{4(x + 2) - 3(x - 1)}{(x - 1)(x + 2)} = \\frac{4x + 8 - 3x + 3}{(x - 1)(x + 2)} = \\frac{x + 11}{(x - 1)(x + 2)}$

The minus sign reaches **both** terms of the second numerator: $-3 \\cdot -1 = +3$. Writing $-3$ there is the most common wrong answer.

### Small fractions inside a big fraction

Multiply the top and bottom of the big fraction by the common denominator of **all** the small fractions.

Which expression is equivalent to $\\dfrac{1 + \\frac{3}{x}}{1 - \\frac{9}{x^2}}$?

Multiply top and bottom by $x^2$:

$\\frac{x^2 + 3x}{x^2 - 9} = \\frac{x(x + 3)}{(x - 3)(x + 3)} = \\frac{x}{x - 3}$

**Trap:** multiplying only the small fractions. Every term gets multiplied, including each plain 1.`
    },
    {
      id: 'rre2-q1',
      type: 'quiz' as const,
      question: `Which expression is equivalent to $\\frac{3}{x + 2} + \\frac{4}{x - 3}$?`,
      options: [`$\\frac{7}{2x - 1}$`, `$\\frac{7}{(x + 2)(x - 3)}$`, `$\\frac{7x - 6}{(x + 2)(x - 3)}$`, `$\\frac{7x - 1}{(x + 2)(x - 3)}$`],
      correctAnswer: 3,
      explanation: `Over the common denominator the numerator is $3(x - 3) + 4(x + 2) = 3x - 9 + 4x + 8 = 7x - 1$. Multiplying each numerator by its own denominator instead of the other one gives $3(x + 2) + 4(x - 3) = 7x - 6$. Adding tops and bottoms separately gives $\\frac{7}{2x - 1}$, and putting $3 + 4$ over the common denominator skips rewriting the numerators.`
    },
    {
      id: 'rre2-q2',
      type: 'quiz' as const,
      question: `For all $x$ where it is defined, which expression is equivalent to $\\dfrac{2 - \\frac{1}{x}}{4 - \\frac{1}{x^2}}$?`,
      options: [`$\\frac{x}{2x + 1}$`, `$\\frac{x}{2x - 1}$`, `$\\frac{1}{2x + 1}$`, `$\\frac{1}{2}$`],
      correctAnswer: 0,
      explanation: `Multiply top and bottom by $x^2$: $\\frac{2x^2 - x}{4x^2 - 1} = \\frac{x(2x - 1)}{(2x - 1)(2x + 1)} = \\frac{x}{2x + 1}$. Multiplying the top by only $x$ gives $\\frac{2x - 1}{4x^2 - 1} = \\frac{1}{2x + 1}$, and cancelling the wrong binomial leaves $\\frac{x}{2x - 1}$. Dividing 2 by 4 and ignoring the small fractions gives $\\frac{1}{2}$.`
    },
    {
      id: 'rre2-equations',
      type: 'text' as const,
      content: `### Rational equations: clear the denominators

An equation with a variable in a denominator is solved in three steps.

1. **Multiply every term** by the common denominator, so the fractions disappear.
2. **Solve** the equation that is left.
3. **Check** that your answer does not make an original denominator 0.

When one fraction equals one fraction, step 1 is cross-multiplying:

If $\\frac{3}{x + 2} = \\frac{5}{x + 6}$, then $3(x + 6) = 5(x + 2)$, so $3x + 18 = 5x + 10$, $8 = 2x$ and $x = 4$.

With more terms, multiply through. If $\\frac{1}{x} + \\frac{1}{3} = \\frac{5}{6}$, multiply every term by $6x$:

$6 + 2x = 5x$, so $x = 2$.

### Formulas with reciprocals

If $\\frac{1}{T} = \\frac{1}{a} + \\frac{1}{b}$, what is $T$? Add the right side first: $\\frac{1}{T} = \\frac{a + b}{ab}$. Then flip both sides: $T = \\frac{ab}{a + b}$.

**Trap:** flipping each piece separately. $T$ is not $a + b$.

### Extraneous solutions

Multiplying by an expression that contains $x$ can create an answer that does not work. It is called **extraneous**, and it is always a value that makes a denominator 0.

What are all solutions of $\\frac{x^2}{x - 4} = \\frac{16}{x - 4}$?

Multiply both sides by $x - 4$: $x^2 = 16$, so $x = 4$ or $x = -4$. But $x = 4$ makes both denominators 0, so it is thrown out. The only solution is $x = -4$.

Sometimes nothing survives. In $\\frac{x}{x - 3} = \\frac{3}{x - 3} + 2$, multiplying by $x - 3$ gives $x = 3 + 2(x - 3)$, so $x = 3$. That value is not allowed, so the equation has **no solution**.

### Backsolve

When the choices are numbers, put each one into the original equation. Only the right one makes both sides equal.`
    },
    {
      id: 'rre2-q3',
      type: 'quiz' as const,
      question: `If $\\frac{4}{x - 1} = \\frac{6}{x + 2}$, what is the value of $x$?`,
      options: [`$-8$`, `$\\frac{3}{2}$`, `$7$`, `$14$`],
      correctAnswer: 2,
      explanation: `Cross-multiply: $4(x + 2) = 6(x - 1)$, so $4x + 8 = 6x - 6$, $14 = 2x$ and $x = 7$. Stopping at $2x = 14$ gives 14. Multiplying each numerator by its own denominator, $4(x - 1) = 6(x + 2)$, gives $-8$, and failing to distribute ($4x + 2 = 6x - 1$) gives $\\frac{3}{2}$.`
    },
    {
      id: 'rre2-q4',
      type: 'quiz' as const,
      question: `What are all solutions of the equation $\\frac{x^2 - 3x}{x - 5} = \\frac{10}{x - 5}$?`,
      options: [`$-2$ and $5$`, `$-2$ only`, `$5$ only`, `$-5$ and $2$`],
      correctAnswer: 1,
      explanation: `Multiply both sides by $x - 5$: $x^2 - 3x = 10$, so $x^2 - 3x - 10 = (x - 5)(x + 2) = 0$ and $x = 5$ or $x = -2$. The value 5 makes the denominators 0, so only $-2$ remains. Keeping both values skips the check, and keeping 5 throws out the wrong one. Reading the signs straight off the factors gives $-5$ and $2$.`
    },
  ],
}
