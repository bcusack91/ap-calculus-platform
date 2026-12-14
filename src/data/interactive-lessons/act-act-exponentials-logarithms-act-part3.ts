export const actExpLogPart3Data = {
  topicSlug: 'act-exponentials-logarithms-act',
  sections: [
    {
      id: 'exl3-rules',
      type: 'text' as const,
      content: `# Exponentials & Logarithms

**Part 3 of 3 — Log Rules and Log Equations**

Logs are exponents, so each log rule copies an exponent rule. All three need the **same base**.

| Rule | Formula | In words |
|------|------|------|
| **Product** | $\\log_b(MN) = \\log_b M + \\log_b N$ | multiply inside, add outside |
| **Quotient** | $\\log_b \\frac{M}{N} = \\log_b M - \\log_b N$ | divide inside, subtract outside |
| **Power** | $\\log_b(M^k) = k\\log_b M$ | the exponent comes down in front |

### Worked example: combine to get a number

What is the value of $\\log_2 48 - \\log_2 3$?

The quotient rule joins them: $\\log_2 \\frac{48}{3} = \\log_2 16 = 4$.

### Worked example: expand

Which expression is equivalent to $\\log_3(9x^2)$ for $x > 0$?

1. Product rule: $\\log_3 9 + \\log_3 x^2$.
2. $\\log_3 9 = 2$, and the power rule gives $2\\log_3 x$.

Answer: $2 + 2\\log_3 x$.

### Worked example: condense

Write $2\\log a + \\log b - \\log c$ as one log.

Move each coefficient up as a power, then multiply for plus and divide for minus: $\\log a^2 + \\log b - \\log c = \\log \\frac{a^2b}{c}$.

### Worked example: logs given as letters

If $\\log_b 2 = p$ and $\\log_b 5 = q$, what is $\\log_b 50$ in terms of $p$ and $q$?

Factor 50 using only 2 and 5: $50 = 2 \\cdot 5^2$. Then $\\log_b 50 = \\log_b 2 + 2\\log_b 5 = p + 2q$.

### The traps

The rules work on products, quotients and powers **inside one log**. They say nothing about these:

- $\\log(M + N)$ is **not** $\\log M + \\log N$.
- $(\\log M)(\\log N)$ is **not** $\\log(MN)$.
- $\\frac{\\log M}{\\log N}$ is **not** $\\log \\frac{M}{N}$.
- $3 + \\log_2 x$ is **not** $3\\log_2 x$.`
    },
    {
      id: 'exl3-q1',
      type: 'quiz' as const,
      question: `What is the value of $\\log_6 4 + \\log_6 9$?`,
      options: [`$\\log_6 13$`, `$13$`, `$2$`, `$36$`],
      correctAnswer: 2,
      explanation: `The product rule turns a sum of logs into the log of a product: $\\log_6(4 \\cdot 9) = \\log_6 36$, and $6^2 = 36$, so the value is 2. $36$ stops at the number inside the log. $\\log_6 13$ adds the 4 and the 9 instead of multiplying them, and $13$ makes the same error and drops the log.`
    },
    {
      id: 'exl3-q2',
      type: 'quiz' as const,
      question: `For positive numbers $x$ and $y$, which expression is equivalent to $\\log \\frac{x^3}{y^2}$?`,
      options: [`$\\frac{3\\log x}{2\\log y}$`, `$3\\log x + 2\\log y$`, `$6\\log(x - y)$`, `$3\\log x - 2\\log y$`],
      correctAnswer: 3,
      explanation: `The quotient rule gives $\\log x^3 - \\log y^2$, and the power rule brings each exponent down: $3\\log x - 2\\log y$. $\\frac{3\\log x}{2\\log y}$ divides the logs, but division inside a log becomes subtraction outside. $3\\log x + 2\\log y$ is the log of the product $x^3y^2$, and $6\\log(x - y)$ subtracts inside the log, which no rule allows.`
    },
    {
      id: 'exl3-solve',
      type: 'text' as const,
      content: `### Solving a log equation

1. If there is more than one log, **combine** them into one.
2. **Rewrite** in exponential form: $\\log_b(\\text{stuff}) = c$ becomes $\\text{stuff} = b^c$.
3. Solve.
4. **Check** that every log in the original equation has a positive number inside.

### Worked example: one log

If $\\log_2(3x + 1) = 4$, then $3x + 1 = 2^4 = 16$, so $x = 5$.

### Worked example: a sum of logs

Solve $\\log_6 x + \\log_6(x - 5) = 2$.

1. Product rule: $\\log_6[x(x - 5)] = 2$.
2. Exponential form: $x^2 - 5x = 36$.
3. $x^2 - 5x - 36 = 0$ factors as $(x - 9)(x + 4) = 0$, so $x = 9$ or $x = -4$.
4. $x = -4$ would put a negative number inside a log, so reject it.

Answer: $x = 9$ only.

### Worked example: a difference of logs

Solve $\\log_3(x + 16) - \\log_3 x = 2$.

Quotient rule: $\\log_3 \\frac{x + 16}{x} = 2$, so $\\frac{x + 16}{x} = 9$. Then $x + 16 = 9x$ and $x = 2$. If the logs start on opposite sides, move them to the same side first. For a log inside a log, undo the outside one first.

### When the bases will not match

$2^x = 7$ cannot be written with a common base. By the definition, $x = \\log_2 7$. To get a decimal, use the **change of base** rule, which works with the LOG key:

$$\\log_b a = \\frac{\\log a}{\\log b}$$

So $x = \\frac{\\log 7}{\\log 2} \\approx 2.81$. The number inside goes on top and the base goes on the bottom.

### Worked example: time in a model

An investment is worth $1{,}000(1.05)^t$ dollars after $t$ years. Which expression gives the time when it is worth 2,000 dollars?

Divide first: $1.05^t = 2$. Then $t = \\log_{1.05} 2 = \\frac{\\log 2}{\\log 1.05}$.

### The traps

- Using $b \\cdot c$ in place of $b^c$ in step 2.
- Flipping the change of base fraction.`
    },
    {
      id: 'exl3-q3',
      type: 'quiz' as const,
      question: `What value of $x$ satisfies $\\log_5(2x - 3) = 2$?`,
      options: [`$14$`, `$17.5$`, `$28$`, `$35$`],
      correctAnswer: 0,
      explanation: `Rewrite in exponential form: $2x - 3 = 5^2 = 25$, so $2x = 28$ and $x = 14$. $28$ stops at $2x$ without dividing by 2. $17.5$ and $35$ both switch the base and the exponent, using $2^5 = 32$ to get $2x = 35$.`
    },
    {
      id: 'exl3-q4',
      type: 'quiz' as const,
      question: `What value of $x$ satisfies $\\log_2(x + 14) - \\log_2 x = 3$?`,
      options: [`$1.75$`, `$2$`, `$2.8$`, `$7$`],
      correctAnswer: 1,
      explanation: `The quotient rule gives $\\log_2 \\frac{x + 14}{x} = 3$, so $\\frac{x + 14}{x} = 2^3 = 8$, then $x + 14 = 8x$ and $x = 2$. $2.8$ uses $2 \\cdot 3 = 6$ in place of $2^3$, and $1.75$ uses $3^2 = 9$. $7$ sets the fraction equal to 3, never changing to exponential form.`
    },
  ]
}
