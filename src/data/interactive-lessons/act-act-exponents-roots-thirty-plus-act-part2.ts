export const lessonData = {
  topicSlug: 'act-exponents-roots-thirty-plus-act',
  sections: [
    {
      id: 'exrt2-reverse',
      type: 'text' as const,
      content: `# Exponents, Roots & Scientific Notation: 30+

**Part 2 of 3 — Fractional Exponents in Reverse**

Reminder: $x^{m/n} = (\\sqrt[n]{x})^m$. The denominator is the root and the numerator is the power.

### Undoing a fractional exponent

To solve $x^{m/n} = c$, raise both sides to the reciprocal power $\\frac{n}{m}$, because $(x^{m/n})^{n/m} = x^1$. Then evaluate with the root first so the numbers stay small.

**Worked example.** If $x > 0$ and $(3x)^{2/3} = 36$, what is $x$?

- Raise both sides to $\\frac{3}{2}$: $3x = 36^{3/2} = (\\sqrt{36})^3 = 6^3 = 216$.
- Divide by 3: $x = 72$.
- Check: $(3 \\cdot 72)^{2/3} = 216^{2/3} = 6^2 = 36$.

Traps: stopping at $\\sqrt{36} = 6$; forgetting the 3 inside the parentheses and answering 216; and raising to $\\frac{2}{3}$ again instead of to the reciprocal $\\frac{3}{2}$.

### A negative fractional exponent

The negative sign only means reciprocal. Deal with it first by flipping both sides, then undo the fraction as above.

**Worked example.** If $x > 0$ and $x^{-3/2} = \\frac{1}{125}$, what is $x$?

- Flip both sides: $x^{3/2} = 125$.
- Raise both sides to $\\frac{2}{3}$: $x = 125^{2/3} = (\\sqrt[3]{125})^2 = 5^2 = 25$.

Trap: answering $\\frac{1}{25}$ by flipping only one side. Sanity test: when a negative exponent produces a value less than 1, the base must be greater than 1, so a fraction cannot be the answer.

### Backsolving

With numeric choices, testing is fast and safe. Put each choice into the original equation on a calculator, using parentheses around the exponent: 25^(-3/2) returns 0.008, which is $\\frac{1}{125}$.`
    },
    {
      id: 'exrt2-q1',
      type: 'quiz' as const,
      question: `A positive number $x$ satisfies $(2x)^{3/2} = 64$. What is $x$?`,
      options: [`$256$`, `$16$`, `$8$`, `$2$`],
      correctAnswer: 2,
      explanation: `Raise both sides to $\\frac{2}{3}$: $2x = 64^{2/3} = (\\sqrt[3]{64})^2 = 16$, so $x = 8$. $16$ forgets to divide by the 2 inside the parentheses, and $2$ stops at the cube root, solving $2x = 4$. $256$ applies the power $\\frac{3}{2}$ again ($64^{3/2} = 512$) instead of undoing it.`
    },
    {
      id: 'exrt2-q2',
      type: 'quiz' as const,
      question: `A positive number $x$ satisfies $x^{-2/3} = \\frac{1}{16}$. What is $x$?`,
      options: [`$\\frac{1}{64}$`, `$4$`, `$24$`, `$64$`],
      correctAnswer: 3,
      explanation: `Flip both sides to get $x^{2/3} = 16$, then raise to $\\frac{3}{2}$: $x = 16^{3/2} = (\\sqrt{16})^3 = 64$. $\\frac{1}{64}$ keeps the reciprocal on only one side. $4$ stops at the square root of 16, and $24$ multiplies 16 by $\\frac{3}{2}$ instead of raising it to that power.`
    },
    {
      id: 'exrt2-indices',
      type: 'text' as const,
      content: `### Radicals with different indices

To combine radicals with different roots, convert every radical to a fractional exponent, then use the exponent rules on the fractions. A bare $x$ has exponent 1, and $\\sqrt[n]{x^m} = x^{m/n}$.

**Worked example.** For positive $y$, $\\frac{y^{2}\\sqrt[3]{y}}{\\sqrt{y^{3}}} = y^{k}$. What is $k$?

- Exponents: $2 + \\frac{1}{3} - \\frac{3}{2}$.
- Common denominator 6: $\\frac{12}{6} + \\frac{2}{6} - \\frac{9}{6} = \\frac{5}{6}$.

Traps: forgetting the exponent of the factor outside the radical, and reading $\\sqrt{y^3}$ as $y^{2/3}$. The index of the root is always the denominator.

### Integers trapped by two roots

"$a < \\sqrt{n} < b$" means $a^2 < n < b^2$, and "$c < \\sqrt[3]{n} < d$" means $c^3 < n < d^3$. Convert both, keep only the overlap, then count. Strict inequalities exclude the endpoints, and the number of integers from $p$ to $q$ inclusive is $q - p + 1$.

**Worked example.** How many integers $n$ satisfy both $5 < \\sqrt{n} < 10$ and $3 < \\sqrt[3]{n} < 4$?

- First condition: $25 < n < 100$. Second: $27 < n < 64$.
- Overlap: $27 < n < 64$, the integers 28 through 63.
- Count: $63 - 28 + 1 = 36$.

Traps: $64 - 27 = 37$ counts an endpoint, $63 - 28 = 35$ drops one, and answering from one condition alone ignores the word "both." Sketch the two intervals on one number line; the overlap may take its left end from one condition and its right end from the other.`
    },
    {
      id: 'exrt2-q3',
      type: 'quiz' as const,
      question: `The equation $\\frac{x\\sqrt[4]{x}}{\\sqrt[3]{x^{2}}} = x^{k}$ holds for every positive $x$. What is $k$?`,
      options: [`$-\\frac{5}{12}$`, `$-\\frac{1}{4}$`, `$\\frac{7}{12}$`, `$\\frac{23}{12}$`],
      correctAnswer: 2,
      explanation: `The exponents are $1 + \\frac{1}{4} - \\frac{2}{3} = \\frac{12}{12} + \\frac{3}{12} - \\frac{8}{12} = \\frac{7}{12}$. $-\\frac{5}{12}$ forgets the exponent 1 on the bare $x$, and $-\\frac{1}{4}$ reads $\\sqrt[3]{x^2}$ as $x^{3/2}$. $\\frac{23}{12}$ adds the denominator's exponent instead of subtracting it.`
    },
    {
      id: 'exrt2-q4',
      type: 'quiz' as const,
      question: `How many integers $n$ satisfy both $9 < \\sqrt{n} < 12$ and $4 < \\sqrt[3]{n} < 5$?`,
      options: [`$42$`, `$43$`, `$44$`, `$62$`],
      correctAnswer: 1,
      explanation: `The first condition gives $81 < n < 144$ and the second gives $64 < n < 125$, so both hold for 82 through 124, which is $124 - 82 + 1 = 43$ integers. $44$ is $125 - 81$, which counts an endpoint, and $42$ is $124 - 82$, which leaves one out. $62$ counts 82 through 143, using only the square-root condition.`
    }
  ]
}
