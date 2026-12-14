export const lessonData = {
  topicSlug: 'act-rational-radical-expressions-thirty-plus-act',
  sections: [
    {
      id: 'rret2-complex',
      type: 'text' as const,
      content: `# Rational & Radical Expressions: 30+

**Part 2 of 3 — Complex Fractions and Rational Equations**

Reminder: to clear a fraction inside a fraction, multiply the top and bottom of the big fraction by the LCD of **every** small fraction, plain numbers included.

### Watch for opposite factors

After clearing, the factors often appear as opposites, like $3 - x$ and $x - 3$. Keep the order you got; factor $9 - x^2$ as $(3 - x)(3 + x)$ so the match is visible.

**Worked example.** For $x \\neq 0$ and $x \\neq \\pm 3$, simplify $\\dfrac{\\frac{3}{x} - 1}{\\frac{9}{x^2} - 1}$.

- Multiply top and bottom by $x^2$: $\\frac{3x - x^2}{9 - x^2}$.
- Factor: $\\frac{x(3 - x)}{(3 - x)(3 + x)}$.
- Cancel: $\\frac{x}{x + 3}$.

**Traps:** writing $9 - x^2$ as $(x - 3)(x + 3)$ is a sign error, since that product is $x^2 - 9$, and it leads to $-\\frac{x}{x + 3}$. Multiplying the top by $x$ but the bottom by $x^2$ changes the value.

### Difference quotients

The **average rate of change** of $f$ from $x$ to $x + h$ is $\\frac{f(x + h) - f(x)}{h}$. With a rational $f$, combine the top into one fraction first, then divide by $h$.

**Worked example.** For $f(x) = \\frac{5}{x}$ and $h \\neq 0$, simplify $\\frac{f(x + h) - f(x)}{h}$.

- Top: $\\frac{5}{x + h} - \\frac{5}{x} = \\frac{5x - 5(x + h)}{x(x + h)} = \\frac{-5h}{x(x + h)}$.
- Divide by $h$: $-\\frac{5}{x(x + h)}$.

**Traps:** subtracting in the wrong order loses the negative sign; forgetting the final division leaves an extra $h$; writing $5(x + h)$ as $5x + h$ leaves an $h$ that never cancels.

**Fast check:** with $x = 1$ and $h = 1$, the original is $\\frac{2.5 - 5}{1} = -2.5$, and $-\\frac{5}{1 \\cdot 2} = -2.5$.`,
    },
    {
      id: 'rret2-q1',
      type: 'quiz' as const,
      question: `For $x \\neq 0$ and $x \\neq \\pm 4$, which expression is equivalent to $\\dfrac{\\frac{2}{x} - \\frac{1}{2}}{\\frac{4}{x^2} - \\frac{1}{4}}$?`,
      options: [`$\\frac{2x}{x + 4}$`, `$-\\frac{2x}{x + 4}$`, `$\\frac{x + 4}{2x}$`, `$\\frac{2}{x + 4}$`],
      correctAnswer: 0,
      explanation: `Multiply top and bottom by $4x^2$: $\\frac{8x - 2x^2}{16 - x^2} = \\frac{2x(4 - x)}{(4 - x)(4 + x)} = \\frac{2x}{x + 4}$. Factoring $16 - x^2$ as $(x - 4)(x + 4)$, which is really $x^2 - 16$, gives $-\\frac{2x}{x + 4}$, and turning the result over gives $\\frac{x + 4}{2x}$. Multiplying the top by $4x$ but the bottom by $4x^2$ gives $\\frac{2}{x + 4}$.`,
    },
    {
      id: 'rret2-q2',
      type: 'quiz' as const,
      question: `For $f(x) = \\frac{2}{x + 1}$ and nonzero $h$, which expression gives the average rate of change of $f$ from $x$ to $x + h$, for all $x$ where it is defined?`,
      options: [`$\\frac{2}{(x + 1)(x + h + 1)}$`, `$-\\frac{2}{(x + 1)(x + h + 1)}$`, `$-\\frac{2h}{(x + 1)(x + h + 1)}$`, `$-\\frac{1}{(x + 1)(x + h + 1)}$`],
      correctAnswer: 1,
      explanation: `The top is $\\frac{2}{x + h + 1} - \\frac{2}{x + 1} = \\frac{2(x + 1) - 2(x + h + 1)}{(x + 1)(x + h + 1)} = \\frac{-2h}{(x + 1)(x + h + 1)}$, and dividing by $h$ gives $-\\frac{2}{(x + 1)(x + h + 1)}$. Forgetting to divide by $h$ leaves $-\\frac{2h}{(x + 1)(x + h + 1)}$, and subtracting in the wrong order loses the negative sign. Combining the tops as $(x + 1) - (x + h + 1)$ without the factor 2 gives $-\\frac{1}{(x + 1)(x + h + 1)}$.`,
    },
    {
      id: 'rret2-equations',
      type: 'text' as const,
      content: `### Equations over a factored LCD

Factor every denominator first. A denominator like $x^2 - 16$ is already the LCD of $x - 4$ and $x + 4$, so do not multiply by everything in sight.

**Worked example.** What are all solutions of $\\frac{x}{x - 4} - \\frac{3}{x + 4} = \\frac{32}{x^2 - 16}$?

- Excluded values first: $x \\neq 4$ and $x \\neq -4$.
- Multiply every term by $(x - 4)(x + 4)$: $x(x + 4) - 3(x - 4) = 32$.
- Expand: $x^2 + 4x - 3x + 12 = 32$, so $x^2 + x - 20 = 0$.
- Factor: $(x + 5)(x - 4) = 0$, so $x = -5$ or $x = 4$.
- Throw out $x = 4$. The only solution is $x = -5$.

**Traps:** writing $-3(x - 4)$ as $-3x - 12$; keeping the excluded value; answering "no solution" when one root survives. If every candidate is excluded, then there really is no solution.

### Solving formulas with reciprocals

Isolate the reciprocal you want, combine the other side into one fraction, then flip. A coefficient on top comes along: if $\\frac{3}{b} = \\frac{N}{D}$, then $b = \\frac{3D}{N}$.

**Worked example.** If $\\frac{1}{p} = \\frac{2}{q} + \\frac{1}{r}$, which expression gives $q$?

- Isolate: $\\frac{2}{q} = \\frac{1}{p} - \\frac{1}{r} = \\frac{r - p}{pr}$.
- Flip both sides: $\\frac{q}{2} = \\frac{pr}{r - p}$.
- Multiply by 2: $q = \\frac{2pr}{r - p}$.

**Traps:** stopping before the flip; subtracting as $p - r$; dividing by 2 instead of multiplying; flipping each term separately, since $\\frac{1}{a + b}$ is not $\\frac{1}{a} + \\frac{1}{b}$.

**Fast check:** choose $p = 1$ and $r = 2$; then $\\frac{2}{q} = \\frac{1}{2}$, so $q = 4$, and $\\frac{2 \\cdot 1 \\cdot 2}{2 - 1} = 4$.`,
    },
    {
      id: 'rret2-q3',
      type: 'quiz' as const,
      question: `What are all solutions of the equation $\\frac{x}{x + 3} - \\frac{2}{x - 3} = \\frac{18}{x^2 - 9}$?`,
      options: [`$-8$ and $3$`, `$-3$ and $8$`, `$-3$ only`, `$8$ only`],
      correctAnswer: 3,
      explanation: `Multiply every term by $(x + 3)(x - 3)$: $x(x - 3) - 2(x + 3) = 18$, so $x^2 - 5x - 24 = (x - 8)(x + 3) = 0$ and $x = 8$ or $x = -3$. The value $-3$ makes two denominators 0, so only 8 remains. Keeping both values skips the check, and keeping $-3$ throws out the wrong one. Reading the signs straight off the factors gives $-8$ and $3$.`,
    },
    {
      id: 'rret2-q4',
      type: 'quiz' as const,
      question: `For nonzero $a$, $b$ and $c$ with $a \\neq 2c$, the equation $\\frac{2}{a} - \\frac{3}{b} = \\frac{1}{c}$ is true. Which expression gives $b$ in terms of $a$ and $c$?`,
      options: [`$\\frac{2c - a}{3ac}$`, `$\\frac{ac}{3(2c - a)}$`, `$\\frac{3ac}{a - 2c}$`, `$\\frac{3ac}{2c - a}$`],
      correctAnswer: 3,
      explanation: `Isolate the $b$ term: $\\frac{3}{b} = \\frac{2}{a} - \\frac{1}{c} = \\frac{2c - a}{ac}$. Flip both sides and multiply by 3: $b = \\frac{3ac}{2c - a}$. Stopping before the flip gives $\\frac{2c - a}{3ac}$, which is $\\frac{1}{b}$, and dividing by 3 instead of multiplying gives $\\frac{ac}{3(2c - a)}$. Subtracting the fractions in the wrong order gives $\\frac{3ac}{a - 2c}$.`,
    },
  ],
}
