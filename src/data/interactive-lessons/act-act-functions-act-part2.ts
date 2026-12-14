export const actFunctionsPart2Data = {
  topicSlug: 'act-functions-act',
  sections: [
    {
      id: 'fun2-compose',
      type: 'text' as const,
      content: `# Functions

**Part 2 of 3 — Composition, Inverses & Piecewise Functions**

### Composition: work from the inside out

$f(g(x))$ means: put $x$ into $g$ first, then put that result into $f$. It is also written $(f \\circ g)(x)$. Either way, the function nearest the $x$ goes first.

**Worked example.** Let $f(x) = 2x + 1$ and $g(x) = x^2 - 3$. What is $f(g(4))$?

1. Inside: $g(4) = 16 - 3 = 13$.
2. Outside: $f(13) = 26 + 1 = 27$.

**Traps.** Going in the wrong order gives $g(f(4)) = g(9) = 78$. Multiplying the two outputs gives $f(4) \\cdot g(4) = 117$.

### Composition with expressions

Substitute the whole inner rule for $x$ in the outer rule.

**Worked example.** With the same functions:

- $f(g(x)) = 2(x^2 - 3) + 1 = 2x^2 - 5$
- $g(f(x)) = (2x + 1)^2 - 3 = 4x^2 + 4x + 1 - 3 = 4x^2 + 4x - 2$

**Trap.** $(2x + 1)^2$ is not $4x^2 + 1$. Write the square as two factors and multiply. If you are unsure, test $x = 1$ in the functions and in the answer choices.

### Composition from a table

| $x$ | 1 | 2 | 3 |
|---|---|---|---|
| $f(x)$ | 6 | 4 | 1 |
| $g(x)$ | 2 | 3 | 1 |

To find $f(g(2))$, look up $g(2) = 3$, then look up $f(3) = 1$.

### An unknown constant

**Worked example.** If $f(x) = 2x + c$ and $f(f(3)) = 27$, what is $c$?

1. Inside: $f(3) = 6 + c$.
2. Outside: $f(6 + c) = 2(6 + c) + c = 12 + 3c$.
3. Solve: $12 + 3c = 27$, so $c = 5$.
`,
    },
    {
      id: 'fun2-q1',
      type: 'quiz' as const,
      question: `Let $f(x) = x^2 + 2$ and $g(x) = 5 - x$. What is $f(g(-1))$?`,
      options: [`$2$`, `$6$`, `$18$`, `$38$`],
      correctAnswer: 3,
      explanation: `Work from the inside: $g(-1) = 5 - (-1) = 6$, then $f(6) = 36 + 2 = 38$. Stopping after the inner step gives 6. Going in the wrong order gives $g(f(-1)) = g(3) = 2$, and multiplying $f(-1) \\cdot g(-1) = 3 \\cdot 6$ gives 18.`,
    },
    {
      id: 'fun2-q2',
      type: 'quiz' as const,
      question: `If $f(x) = 4x - 1$ and $g(x) = x^2 + 3x$, which expression is equal to $g(f(x))$?`,
      options: [`$16x^2 + 4x - 2$`, `$4x^2 + 12x - 1$`, `$16x^2 + 12x - 2$`, `$16x^2 + 4x + 2$`],
      correctAnswer: 0,
      explanation: `$g(f(x)) = (4x - 1)^2 + 3(4x - 1) = 16x^2 - 8x + 1 + 12x - 3 = 16x^2 + 4x - 2$. The expression $4x^2 + 12x - 1$ is $f(g(x))$, the reverse order. Squaring term by term, which loses the $-8x$, gives $16x^2 + 12x - 2$.`,
    },
    {
      id: 'fun2-inverse',
      type: 'text' as const,
      content: `### Inverse functions

The **inverse** $f^{-1}$ undoes $f$. If $f(2) = 7$, then $f^{-1}(7) = 2$: input and output trade places. The notation $f^{-1}(x)$ does not mean $\\frac{1}{f(x)}$.

To find the rule: write $y = f(x)$, swap $x$ and $y$, solve for $y$.

**Worked example.** If $f(x) = \\frac{x + 5}{2}$, what is $f^{-1}(x)$?

1. Swap: $x = \\frac{y + 5}{2}$.
2. Solve: $2x = y + 5$, so $y = 2x - 5$.

So $f^{-1}(x) = 2x - 5$. Check: $f(3) = 4$ and $f^{-1}(4) = 3$.

**Shortcut for one value.** $f^{-1}(4)$ asks "which input gives an output of 4?" Set $\\frac{x + 5}{2} = 4$ and solve: $x = 3$. In a table, read backward from the output row.

### Piecewise functions

A **piecewise function** uses different rules on different parts of its domain. First decide which condition the input satisfies, then use only that rule.

| Rule for $f(x)$ | Use it when |
|---|---|
| $x^2 + 1$ | $x < 2$ |
| $3x - 4$ | $x \\geq 2$ |

- $f(-3)$: $-3 < 2$, so $f(-3) = 9 + 1 = 10$.
- $f(5)$: $5 \\geq 2$, so $f(5) = 15 - 4 = 11$.
- $f(2)$: the boundary belongs to the rule with the "or equal to" sign, so $f(2) = 6 - 4 = 2$, not 5.

**Working backward.** To solve $f(x) = 17$, solve each rule and keep only answers that fit that rule's condition. $x^2 + 1 = 17$ gives $x = 4$ or $x = -4$, but only $-4$ is less than 2. $3x - 4 = 17$ gives $x = 7$, which fits. So $x = -4$ or $x = 7$.

### Piecewise functions in word problems

**Worked example.** A garage charges 6 dollars for up to 2 hours and 2.50 dollars for each hour after that: $C(h) = 6$ for $h \\leq 2$, and $C(h) = 6 + 2.5(h - 2)$ for $h > 2$. What does 5 hours cost?

$5 > 2$, so $C(5) = 6 + 2.5(3) = 13.50$ dollars.

**Trap.** Charging the hourly rate on all 5 hours: $6 + 2.5(5) = 18.50$.
`,
    },
    {
      id: 'fun2-q3',
      type: 'quiz' as const,
      question: `If $f(x) = \\frac{2x - 7}{3}$, which expression is equal to $f^{-1}(x)$?`,
      options: [`$\\frac{3}{2x - 7}$`, `$\\frac{3x - 7}{2}$`, `$\\frac{3x + 7}{2}$`, `$\\frac{3x}{2} + 7$`],
      correctAnswer: 2,
      explanation: `Swap and solve: $x = \\frac{2y - 7}{3}$ gives $3x = 2y - 7$, so $y = \\frac{3x + 7}{2}$. Flipping the fraction gives $\\frac{3}{2x - 7}$, the reciprocal, which is not the inverse. Subtracting 7 instead of adding it gives $\\frac{3x - 7}{2}$, and dividing by 2 before adding the 7 gives $\\frac{3x}{2} + 7$.`,
    },
    {
      id: 'fun2-q4',
      type: 'quiz' as const,
      question: `A phone plan's monthly cost, in dollars, for $g$ gigabytes of data is $C(g) = 30$ for $g \\leq 5$ and $C(g) = 30 + 8(g - 5)$ for $g > 5$. How many dollars more does a month with 9 gigabytes cost than a month with 5 gigabytes?`,
      options: [`32`, `62`, `72`, `102`],
      correctAnswer: 0,
      explanation: `$C(9) = 30 + 8(4) = 62$ and $C(5) = 30$, so the difference is 32 dollars. The value 62 is the 9-gigabyte cost itself, not the difference. Charging 8 dollars on all 9 gigabytes instead of the 4 beyond the limit gives 72 as the difference, or 102 as the total.`,
    },
  ],
}
