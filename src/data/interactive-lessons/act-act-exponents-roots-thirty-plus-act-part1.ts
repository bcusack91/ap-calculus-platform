export const lessonData = {
  topicSlug: 'act-exponents-roots-thirty-plus-act',
  sections: [
    {
      id: 'exrt1-hidden',
      type: 'text' as const,
      content: `# Exponents, Roots & Scientific Notation: 30+

**Part 1 of 3 — Hidden Exponents and Mismatched Bases**

Reminder: with one base, multiplying adds exponents, dividing subtracts them, and a power of a power multiplies them. The hard items hide these rules inside an equation or behind different bases.

### Solving for a missing exponent

When an identity holds "for all $x$," the exponents on the two sides must be equal. Collapse each side to a single power of $x$, set the exponents equal, and solve the linear equation.

**Worked example.** For all nonzero $x$, $\\frac{x^{5k}}{(x^{3})^{2} \\cdot x^{-2}} = x^{16}$. What is $k$?

- Denominator: $(x^3)^2 = x^6$, and $x^6 \\cdot x^{-2} = x^4$.
- The left side is $x^{5k-4}$, so $5k - 4 = 16$ and $k = 4$.

Trap: writing $(x^3)^2$ as $x^5$ gives $5k - 3 = 16$ and a fraction. When you expected an integer and get a fraction, recheck the power step first.

### Matching bases

The rules work only for one base. Rewrite every base as a power of the smallest one: $4 = 2^2$, $8 = 2^3$, $9 = 3^2$, $27 = 3^3$, $25 = 5^2$, $125 = 5^3$.

**Worked example.** If $\\frac{8^{5}}{4^{3}} = 2^{n}$, what is $n$?

- $8^5 = (2^3)^5 = 2^{15}$ and $4^3 = (2^2)^3 = 2^6$.
- $2^{15-6} = 2^9$, so $n = 9$.

Trap one: subtracting $5 - 3 = 2$ before converting. Trap two: writing $8^5$ as $2^8$ by adding $3 + 5$. Converting a base is a power of a power, so the exponents multiply.

Calculator check: $8^5 \\div 4^3 = 32{,}768 \\div 64 = 512$, and $2^9 = 512$.`
    },
    {
      id: 'exrt1-q1',
      type: 'quiz' as const,
      question: `The equation $\\frac{x^{3k}}{(x^{2})^{4}} = x^{7}$ is true for every nonzero $x$. What is $k$?`,
      options: [`$-\\frac{1}{3}$`, `$\\frac{13}{3}$`, `$5$`, `$\\frac{56}{3}$`],
      correctAnswer: 2,
      explanation: `The denominator is $x^8$, so the left side is $x^{3k-8}$, and $3k - 8 = 7$ gives $k = 5$. $\\frac{13}{3}$ writes $(x^2)^4$ as $x^6$ by adding the exponents. $-\\frac{1}{3}$ adds the 8 instead of subtracting it, and $\\frac{56}{3}$ divides the exponents ($\\frac{3k}{8} = 7$).`
    },
    {
      id: 'exrt1-q2',
      type: 'quiz' as const,
      question: `If $\\frac{9^{4} \\cdot 3^{5}}{27^{3}} = 3^{k}$, what is the value of $k$?`,
      options: [`$2$`, `$4$`, `$6$`, `$7$`],
      correctAnswer: 1,
      explanation: `Match the bases: $9^4 = 3^8$ and $27^3 = 3^9$, so the expression is $3^{8+5-9} = 3^4$ and $k = 4$. $6$ combines $4 + 5 - 3$ without converting the bases. $2$ writes $9^4$ as $3^6$ by adding 2 and 4, and $7$ writes $27^3$ as $3^6$ by adding 3 and 3.`
    },
    {
      id: 'exrt1-sums',
      type: 'text' as const,
      content: `### Adding equal powers

The rules multiply powers; they do not add them. A sum needs factoring.

- Copies of the same power: $3^n + 3^n + 3^n = 3 \\cdot 3^n = 3^{n+1}$. This collapses neatly when the number of copies is a power of the base.
- Different exponents: factor out the smaller power. $2^{n+3} - 2^{n} = 2^{n}(2^3 - 1) = 7 \\cdot 2^{n}$.

**Worked example.** If $4^{x} + 4^{x} + 4^{x} + 4^{x} = 16^{5}$, what is $x$?

- Left side: four copies is $4 \\cdot 4^x = 4^{x+1}$.
- Right side: $16^5 = (4^2)^5 = 4^{10}$.
- So $x + 1 = 10$ and $x = 9$.

Trap: reading the four copies as $4^{4x}$, which is the product $4^x \\cdot 4^x \\cdot 4^x \\cdot 4^x$, gives $x = \\frac{5}{2}$. A sum of four copies multiplies by 4 once.

### Negative exponents with an outside power

Work in a fixed order: simplify inside the parentheses to one power per base, multiply every exponent by the outside power, and only then move negative exponents across the fraction bar.

**Worked example.** For positive $m$ and $n$, simplify $\\left(\\frac{m^{2}n^{-5}}{m^{-3}n^{-1}}\\right)^{-2}$.

- Inside: $m^{2-(-3)} = m^{5}$ and $n^{-5-(-1)} = n^{-4}$.
- Outside power: $m^{5 \\cdot (-2)}n^{(-4)(-2)} = m^{-10}n^{8}$.
- Final form: $\\frac{n^{8}}{m^{10}}$.

Traps: $2 - (-3)$ is 5, not $-1$, and the outside $-2$ multiplies, so it flips the sign of every exponent. Dropping that negative sign produces the reciprocal of the right answer, and the reciprocal is almost always one of the choices.`
    },
    {
      id: 'exrt1-q3',
      type: 'quiz' as const,
      question: `If $5^{x} + 5^{x} + 5^{x} + 5^{x} + 5^{x} = 25^{6}$, what is the value of $x$?`,
      options: [`$\\frac{12}{5}$`, `$5$`, `$7$`, `$11$`],
      correctAnswer: 3,
      explanation: `Five copies of $5^x$ is $5 \\cdot 5^x = 5^{x+1}$, and $25^6 = 5^{12}$, so $x + 1 = 12$ and $x = 11$. $\\frac{12}{5}$ treats the sum as the product $5^{5x}$. $7$ treats the sum as $5^{x+5}$, and $5$ never rewrites $25^6$, solving $x + 1 = 6$.`
    },
    {
      id: 'exrt1-q4',
      type: 'quiz' as const,
      question: `Assuming $a > 0$ and $b > 0$, which expression equals $\\left(\\frac{a^{-1}b^{4}}{a^{3}b^{-2}}\\right)^{-3}$?`,
      options: [`$\\frac{a^{12}}{b^{18}}$`, `$\\frac{b^{18}}{a^{12}}$`, `$\\frac{b^{3}}{a^{7}}$`, `$\\frac{1}{a^{6}b^{6}}$`],
      correctAnswer: 0,
      explanation: `Inside, subtract exponents: $a^{-1-3} = a^{-4}$ and $b^{4-(-2)} = b^{6}$. The outside $-3$ multiplies each: $a^{12}b^{-18} = \\frac{a^{12}}{b^{18}}$. $\\frac{b^{18}}{a^{12}}$ drops the negative sign of the outside power, and $\\frac{b^{3}}{a^{7}}$ adds $-3$ to each exponent instead of multiplying. $\\frac{1}{a^{6}b^{6}}$ adds the inside exponents instead of subtracting.`
    }
  ]
}
