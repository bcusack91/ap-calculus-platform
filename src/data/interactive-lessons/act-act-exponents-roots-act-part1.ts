export const actExpRootPart1Data = {
  topicSlug: 'act-exponents-roots-act',
  sections: [
    {
      id: 'exr1-rules',
      type: 'text' as const,
      content: `# Exponents, Roots & Scientific Notation

**Part 1 of 3 — Exponent Rules**

An **exponent** counts repeated multiplication: $x^4 = x \\cdot x \\cdot x \\cdot x$. Every rule below comes from counting factors, and each one needs the **same base**.

### Three rules for one base

| Rule | Exponents | Example |
|------|------|------|
| **Product** | add | $x^3 \\cdot x^5 = x^8$ |
| **Quotient** | subtract | $\\frac{x^9}{x^4} = x^5$ |
| **Power of a power** | multiply | $(x^3)^4 = x^{12}$ |

A power outside parentheses goes to **every factor** inside: $(2x^3)^4 = 2^4x^{12} = 16x^{12}$. Number coefficients follow ordinary arithmetic. If you forget a rule, write out a small case: $x^2 \\cdot x^3 = (xx)(xxx) = x^5$.

### Worked example

Which expression is equivalent to $\\frac{(3a^2b)^3}{9a^4b}$?

1. Outside power first: $(3a^2b)^3 = 27a^6b^3$.
2. Numbers: $27 \\div 9 = 3$.
3. Letters, one at a time: $a^{6-4} = a^2$ and $b^{3-1} = b^2$.

Answer: $3a^2b^2$.

### Different bases and missing exponents

- **Make the bases match.** To simplify $\\frac{9^5}{3^4}$, write $9 = 3^2$: $\\frac{(3^2)^5}{3^4} = \\frac{3^{10}}{3^4} = 3^6$.
- **Missing exponent.** If $(x^k)^3 \\cdot x^2 = x^{20}$ for all $x$, the exponents must agree: $3k + 2 = 20$, so $k = 6$.
- **Adding equal powers.** The rules cover multiplying, not adding. $2^5 + 2^5$ is two copies of $2^5$: $2 \\cdot 2^5 = 2^6$.

### The traps

- Adding when you should multiply: $(x^3)^4$ is $x^{12}$, not $x^7$.
- Leaving out the coefficient: $(2x^3)^4$ is $16x^{12}$, not $2x^{12}$ or $8x^{12}$.
- Combining unlike terms: $x^3 + x^5$ cannot be simplified, and $x^3 + x^3 = 2x^3$, not $x^6$.`
    },
    {
      id: 'exr1-q1',
      type: 'quiz' as const,
      question: `Which of the following is equivalent to $(2x^4)^3 \\cdot x^2$?`,
      options: [`$2x^{14}$`, `$6x^{14}$`, `$8x^{14}$`, `$8x^{9}$`],
      correctAnswer: 2,
      explanation: `The outside power goes to both factors: $(2x^4)^3 = 2^3x^{12} = 8x^{12}$, and multiplying by $x^2$ adds exponents to give $8x^{14}$. $6x^{14}$ multiplies 2 by 3 instead of cubing it, and $2x^{14}$ never applies the power to the 2. $8x^{9}$ adds $4 + 3 + 2$ instead of multiplying 4 by 3 first.`
    },
    {
      id: 'exr1-q2',
      type: 'quiz' as const,
      question: `A rectangle has an area of $24a^7b^3$ square units and a width of $6a^2b^3$ units, where $a$ and $b$ are positive. Which expression gives the length of the rectangle, in units?`,
      options: [`$4a^5$`, `$4a^5b$`, `$18a^5$`, `$4a^9b^6$`],
      correctAnswer: 0,
      explanation: `Length is area divided by width: $24 \\div 6 = 4$, $a^{7-2} = a^5$, and $b^{3-3} = b^0 = 1$, so the length is $4a^5$. $4a^5b$ treats $b^3 \\div b^3$ as $b$ instead of 1. $18a^5$ subtracts the coefficients, and $4a^9b^6$ adds the exponents as if multiplying.`
    },
    {
      id: 'exr1-zeroneg',
      type: 'text' as const,
      content: `### Zero and negative exponents

Follow the pattern $2^3 = 8$, $2^2 = 4$, $2^1 = 2$. Each step down divides by 2, so the pattern continues: $2^0 = 1$, $2^{-1} = \\frac{1}{2}$, $2^{-2} = \\frac{1}{4}$.

- **Zero exponent:** $a^0 = 1$ for any nonzero $a$.
- **Negative exponent:** $a^{-n} = \\frac{1}{a^n}$. It means **reciprocal**, never a negative number.
- A factor with a negative exponent crosses the fraction bar and its exponent turns positive: $\\frac{x^{-3}}{y^{-2}} = \\frac{y^2}{x^3}$, and $\\left(\\frac{2}{3}\\right)^{-2} = \\left(\\frac{3}{2}\\right)^2 = \\frac{9}{4}$.
- Only the factor that carries the exponent moves: $5x^{-2} = \\frac{5}{x^2}$. The 5 stays on top.

### Worked example

For nonzero $x$ and $y$, which expression is equivalent to $\\frac{12x^{-2}y^5}{4x^3y^{-1}}$?

1. Numbers: $12 \\div 4 = 3$.
2. $x$: $-2 - 3 = -5$, so $x^{-5}$, which is $x^5$ in the denominator.
3. $y$: $5 - (-1) = 6$, so $y^6$ on top.

Answer: $\\frac{3y^6}{x^5}$.

When a negative power sits outside parentheses, multiply as usual: $(x^{-5}y^6)^{-2} = x^{10}y^{-12} = \\frac{x^{10}}{y^{12}}$.

### Negative bases

$(-3)^2 = 9$, but $-3^2 = -9$. Without parentheses the exponent belongs only to the 3, and the negative sign is applied afterward. A negative base gives a positive result for an **even** power and a negative result for an **odd** power.

### Worked example

What is the value of $-3^2 + (-2)^3 + 7^0$?

- $-3^2 = -9$ (no parentheses)
- $(-2)^3 = -8$ (odd power)
- $7^0 = 1$

Sum: $-9 - 8 + 1 = -16$.

### The traps

- $4^{-2}$ is $\\frac{1}{16}$, not $-16$ and not $-8$.`
    },
    {
      id: 'exr1-q3',
      type: 'quiz' as const,
      question: `What is the value of $3^{-2} + 4^0$?`,
      options: [`$-8$`, `$-5$`, `$\\frac{1}{9}$`, `$\\frac{10}{9}$`],
      correctAnswer: 3,
      explanation: `$3^{-2} = \\frac{1}{9}$ and $4^0 = 1$, so the sum is $\\frac{10}{9}$. $\\frac{1}{9}$ treats $4^0$ as 0. $-8$ reads $3^{-2}$ as $-9$ and $-5$ reads it as $3 \\times (-2) = -6$; a negative exponent gives a reciprocal, not a negative number.`
    },
    {
      id: 'exr1-q4',
      type: 'quiz' as const,
      question: `For nonzero $x$ and $y$, which of the following is equivalent to $\\frac{(x^{-2}y^3)^2}{x^3y^{-1}}$?`,
      options: [`$\\frac{y^5}{x^7}$`, `$\\frac{y^7}{x^7}$`, `$\\frac{y^7}{x}$`, `$\\frac{y^4}{x^5}$`],
      correctAnswer: 1,
      explanation: `The numerator is $x^{-4}y^6$. Subtract exponents: $x^{-4-3} = x^{-7}$ and $y^{6-(-1)} = y^7$, which is $\\frac{y^7}{x^7}$. $\\frac{y^5}{x^7}$ computes $6 - 1$ instead of $6 - (-1)$, and $\\frac{y^7}{x}$ adds $-4 + 3$ for the $x$ exponents. $\\frac{y^4}{x^5}$ skips the outside power of 2.`
    }
  ]
}
