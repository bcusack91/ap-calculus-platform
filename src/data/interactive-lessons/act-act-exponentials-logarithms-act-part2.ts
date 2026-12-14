export const actExpLogPart2Data = {
  topicSlug: 'act-exponentials-logarithms-act',
  sections: [
    {
      id: 'exl2-base',
      type: 'text' as const,
      content: `# Exponentials & Logarithms

**Part 2 of 3 — Exponential Equations and What a Logarithm Is**

When the unknown is in the exponent, use one fact: if $b^m = b^n$, then $m = n$. Two powers of the same base are equal only when their exponents are equal.

### The method

1. Rewrite both sides as powers of the **same base**.
2. Set the exponents equal.
3. Solve the equation that is left.

Know these powers on sight:

| Base | Powers |
|------|------|
| 2 | 2, 4, 8, 16, 32, 64 |
| 3 | 3, 9, 27, 81, 243 |
| 5 | 5, 25, 125, 625 |

### Worked example

If $3^{2x - 1} = 27$, what is $x$?

$27 = 3^3$, so $2x - 1 = 3$ and $x = 2$.

### Worked example: two bases

If $4^{x + 1} = 8^{x - 1}$, what is $x$?

1. Both are powers of 2: $4 = 2^2$ and $8 = 2^3$.
2. $(2^2)^{x+1} = (2^3)^{x-1}$ becomes $2^{2x + 2} = 2^{3x - 3}$.
3. $2x + 2 = 3x - 3$, so $x = 5$.

The trap is in step 2: the 2 and the 3 multiply **every term** of the exponent. Writing $2x + 1 = 3x - 1$ gives $x = 2$, which is wrong.

### Fractions and products

- A fraction is a negative power: $\\frac{1}{32} = 2^{-5}$, so $2^x = \\frac{1}{32}$ gives $x = -5$.
- The exponent can be a fraction: $9^x = 27$ becomes $3^{2x} = 3^3$, so $x = \\frac{3}{2}$.
- Combine a product first: $3^x \\cdot 9 = 3^{10}$ is $3^{x+2} = 3^{10}$, so $x = 8$.

### If you get stuck

Backsolve. Type each answer choice into your calculator in place of $x$ and see which one makes the two sides equal.

### The trap

Never treat the bases as multipliers. $25^x = 125$ does not mean $25x = 125$. Match the bases first: $5^{2x} = 5^3$, so $x = \\frac{3}{2}$.`
    },
    {
      id: 'exl2-q1',
      type: 'quiz' as const,
      question: `If $2^{3x - 1} = 32$, what is the value of $x$?`,
      options: [`$\\frac{4}{3}$`, `$2$`, `$\\frac{17}{3}$`, `$11$`],
      correctAnswer: 1,
      explanation: `Since $32 = 2^5$, the exponents must match: $3x - 1 = 5$, so $3x = 6$ and $x = 2$. $11$ sets the exponent equal to 32 itself, solving $3x - 1 = 32$. $\\frac{17}{3}$ uses $32 \\div 2 = 16$ as the exponent, and $\\frac{4}{3}$ subtracts 1 from 5 instead of adding it.`
    },
    {
      id: 'exl2-q2',
      type: 'quiz' as const,
      question: `If $9^{x + 2} = 27^{x}$, what is the value of $x$?`,
      options: [`$-4$`, `$1$`, `$2$`, `$4$`],
      correctAnswer: 3,
      explanation: `Write both sides with base 3: $3^{2(x + 2)} = 3^{3x}$, so $2x + 4 = 3x$ and $x = 4$. $2$ comes from $2x + 2 = 3x$, where the 2 was not multiplied by both terms. $1$ treats the bases as multipliers, solving $9(x + 2) = 27x$, and $-4$ is a sign error in the last step.`
    },
    {
      id: 'exl2-log',
      type: 'text' as const,
      content: `### A logarithm is an exponent

$\\log_b a = c$ means exactly the same thing as $b^c = a$. Read $\\log_2 8$ as a question: "2 to what power gives 8?" The answer is 3.

| Exponential form | Log form |
|------|------|
| $2^3 = 8$ | $\\log_2 8 = 3$ |
| $10^2 = 100$ | $\\log 100 = 2$ |
| $5^{-1} = \\frac{1}{5}$ | $\\log_5 \\frac{1}{5} = -1$ |

The **base stays the base** in both forms, and the log **equals the exponent**.

### Facts to know

- $\\log_b b = 1$ and $\\log_b 1 = 0$, because $b^1 = b$ and $b^0 = 1$.
- $\\log$ with no base written means base 10: $\\log 1{,}000 = 3$.
- A fraction between 0 and 1 gives a negative log: $\\log_2 \\frac{1}{8} = -3$.
- You cannot take the log of 0 or of a negative number.

### Worked example

What is the value of $\\log_4 64$?

Ask "4 to what power gives 64?" $4^3 = 64$, so the answer is 3.

### Worked example: a fractional answer

What is $\\log_8 4$?

Let $8^c = 4$. Both are powers of 2: $2^{3c} = 2^2$, so $c = \\frac{2}{3}$.

### An unknown inside the log

Rewrite in exponential form, then solve.

- $\\log_5 x = 3$ means $x = 5^3 = 125$. It is not $5 \\cdot 3 = 15$ and not $3^5 = 243$.
- $\\log_x 49 = 2$ means $x^2 = 49$, so $x = 7$. A base is always positive.

### Estimating a log

Between which two consecutive integers is $\\log_2 20$?

Bracket 20 with powers of 2: $2^4 = 16$ and $2^5 = 32$. Since $16 < 20 < 32$, the log is between 4 and 5.

### The trap

A log is never found by dividing. $\\log_3 81$ is 4 because $3^4 = 81$. It is not $81 \\div 3 = 27$.`
    },
    {
      id: 'exl2-q3',
      type: 'quiz' as const,
      question: `What is the value of $\\log_5 \\frac{1}{125}$?`,
      options: [`$-3$`, `$-\\frac{1}{3}$`, `$\\frac{1}{3}$`, `$3$`],
      correctAnswer: 0,
      explanation: `$5^3 = 125$, so $5^{-3} = \\frac{1}{125}$ and the log is $-3$. $3$ ignores that the number is a fraction less than 1, which needs a negative exponent. $\\frac{1}{3}$ and $-\\frac{1}{3}$ take the reciprocal of the exponent, but $5^{1/3}$ is the cube root of 5, not $\\frac{1}{125}$.`
    },
    {
      id: 'exl2-q4',
      type: 'quiz' as const,
      question: `If $\\log_4 x = 3$, what is the value of $x$?`,
      options: [`$7$`, `$12$`, `$64$`, `$81$`],
      correctAnswer: 2,
      explanation: `In exponential form the base 4 is raised to the power 3: $x = 4^3 = 64$. $12$ multiplies the base by the exponent, and $7$ adds them. $81$ is $3^4$, with the base and the exponent switched.`
    },
  ]
}
