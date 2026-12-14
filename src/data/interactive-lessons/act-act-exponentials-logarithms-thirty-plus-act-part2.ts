export const lessonData = {
  topicSlug: 'act-exponentials-logarithms-thirty-plus-act',
  sections: [
    {
      id: 'exlt2-bases',
      type: 'text' as const,
      content: `# Exponentials & Logarithms: 30+

**Part 2 of 3 — Disguised Common Bases and Fractional Logs**

Reminder: if $b^m = b^n$ then $m = n$. The hard items hide the common base behind fractions, products and pairs of equations.

### Collapse each side to one power

1. Rewrite every number as a power of the smallest base: $\\frac{1}{27} = 3^{-3}$, $\\sqrt{3} = 3^{1/2}$.
2. Combine products by **adding** exponents and quotients by **subtracting**.
3. Only then set the exponents equal.

**Worked example.** Solve $9^{x} \\cdot 3 = \\left(\\frac{1}{27}\\right)^{x - 2}$.

- Left: $3^{2x} \\cdot 3^1 = 3^{2x + 1}$.
- Right: $(3^{-3})^{x - 2} = 3^{-3x + 6}$.
- $2x + 1 = -3x + 6$, so $5x = 5$ and $x = 1$. Check: $9 \\cdot 3 = 27$ and $\\left(\\frac{1}{27}\\right)^{-1} = 27$.

Traps: writing $-3(x - 2)$ as $-3x - 6$ (the sign must reach both terms), and turning $9^x \\cdot 3$ into $27^x$. You can multiply powers only when the **exponents** match, never by multiplying the bases while one exponent is missing.

### Two equations, two unknowns

Each exponential equation becomes a linear equation in the exponents. Then solve the linear system, usually by adding or subtracting.

**Worked example.** If $2^{x + y} = 256$ and $8^{x - y} = 64$, what is $y$?

- $256 = 2^8$, so $x + y = 8$.
- $8^2 = 64$, so $x - y = 2$.
- Subtract: $2y = 6$, so $y = 3$ (and $x = 5$).

Trap: switching to base 2 but writing $8^{x - y} = 2^{x - y}$. That gives $x - y = 6$ and $y = 1$. Since $8 = 2^3$, the correct form is $2^{3(x - y)} = 2^6$, which agrees with $x - y = 2$. Convert every base, every time.

### When the algebra stalls

Backsolve. Type each answer choice into both sides with a calculator. Negative and fractional choices are where students slip, so test those carefully.`
    },
    {
      id: 'exlt2-q1',
      type: 'quiz' as const,
      question: `What value of $x$ satisfies $\\left(\\frac{1}{8}\\right)^{x} = 16^{x + 7}$?`,
      options: [`$4$`, `$-1$`, `$-4$`, `$-28$`],
      correctAnswer: 2,
      explanation: `In base 2, $\\frac{1}{8} = 2^{-3}$ and $16 = 2^4$, so $2^{-3x} = 2^{4x + 28}$. Then $-7x = 28$ and $x = -4$. $-1$ comes from $-3x = 4x + 7$, where the 4 was not multiplied by the 7, and $-28$ drops the negative sign of $2^{-3}$ and solves $3x = 4x + 28$. $4$ is a sign slip in the last step.`
    },
    {
      id: 'exlt2-q2',
      type: 'quiz' as const,
      question: `If $2^{x} \\cdot 4^{y} = 256$ and $3^{x - y} = 9$, what is the value of $x$?`,
      options: [`$2$`, `$4$`, `$5$`, `$8$`],
      correctAnswer: 1,
      explanation: `In base 2, $2^x \\cdot 2^{2y} = 2^{x + 2y} = 2^8$, so $x + 2y = 8$, and $3^{x - y} = 3^2$ gives $x - y = 2$. Subtracting gives $3y = 6$, so $y = 2$ and $x = 4$. $5$ treats $4^y$ as $2^y$, giving $x + y = 8$. $2$ is the value of $y$, and $8$ stops at the exponent $x + 2y$.`
    },
    {
      id: 'exlt2-frac',
      type: 'text' as const,
      content: `### Logs that are not whole numbers

$\\log_b a = c$ means $b^c = a$. When $a$ is not a whole-number power of $b$, set the log equal to $c$ and write $b$ and $a$ as powers of a shared base.

**Worked example.** What is $\\log_{16} 8$?

- Let $16^c = 8$. In base 2: $2^{4c} = 2^3$.
- So $4c = 3$ and $c = \\frac{3}{4}$.

Traps: $\\frac{4}{3}$ flips the fraction (that is $\\log_8 16$), and $\\frac{1}{2}$ divides $8 \\div 16$. A log is an exponent, never a quotient.

The same move handles odd bases. $\\log_{1/3} 81$: $3^{-c} = 3^4$, so $c = -4$. A base between 0 and 1 makes big numbers give negative logs.

### Fractional exponents in the answer

To undo $\\log_b x = \\frac{m}{n}$, write $x = b^{m/n}$: take the $n$th root of $b$, then raise to the $m$th power.

**Worked example.** If $\\log_8 x = \\frac{5}{3}$, what is $x$?

- $x = 8^{5/3}$. Cube root first: $\\sqrt[3]{8} = 2$.
- Then $2^5 = 32$.

Traps: $8 \\cdot \\frac{5}{3} = \\frac{40}{3}$ multiplies, and $8^5 = 32{,}768$ forgets the root. Taking the root first keeps the numbers small.

### The base is the unknown

If $\\log_x 125 = \\frac{3}{2}$, then $x^{3/2} = 125$. Raise both sides to the reciprocal power: $x = 125^{2/3} = 5^2 = 25$. The base of a log must be positive and not 1, so reject any other root.

### Negative answers

A number between 0 and 1 with a base above 1 gives a negative log, and a negative log value gives a fraction: $\\log_9 x = -\\frac{1}{2}$ means $x = 9^{-1/2} = \\frac{1}{3}$. The negative sign makes a reciprocal; it never makes $x$ negative.`
    },
    {
      id: 'exlt2-q3',
      type: 'quiz' as const,
      question: `What is the value of $\\log_{\\sqrt{2}} 8$?`,
      options: [`$\\frac{3}{2}$`, `$3$`, `$4\\sqrt{2}$`, `$6$`],
      correctAnswer: 3,
      explanation: `Let $(\\sqrt{2})^c = 8$. Since $\\sqrt{2} = 2^{1/2}$, this is $2^{c/2} = 2^3$, so $\\frac{c}{2} = 3$ and $c = 6$. $\\frac{3}{2}$ multiplies 3 by $\\frac{1}{2}$ instead of dividing by it, and $3$ ignores the square root and finds $\\log_2 8$. $4\\sqrt{2}$ divides 8 by $\\sqrt{2}$, but a log is an exponent, not a quotient.`
    },
    {
      id: 'exlt2-q4',
      type: 'quiz' as const,
      question: `If $\\log_{27} x = -\\frac{2}{3}$, what is the value of $x$?`,
      options: [`$-18$`, `$-9$`, `$\\frac{1}{9}$`, `$9$`],
      correctAnswer: 2,
      explanation: `In exponential form, $x = 27^{-2/3}$. The cube root of 27 is 3, $3^2 = 9$, and the negative exponent makes a reciprocal, so $x = \\frac{1}{9}$. $9$ drops the negative sign, and $-9$ reads the negative exponent as a negative number. $-18$ multiplies 27 by $-\\frac{2}{3}$.`
    },
  ]
}
