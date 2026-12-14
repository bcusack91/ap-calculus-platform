export const lessonData = {
  topicSlug: 'act-exponentials-logarithms-thirty-plus-act',
  sections: [
    {
      id: 'exlt3-letters',
      type: 'text' as const,
      content: `# Exponentials & Logarithms: 30+

**Part 3 of 3 — Log Rules in Disguise and Log Equations**

Reminder: product inside means sum outside, quotient means difference, and a power comes down as a multiplier. A root is a power of $\\frac{1}{2}$ or $\\frac{1}{3}$.

### Logs given as letters

Factor the number using **only** the numbers whose logs you were given, including fractions and roots. Then each factor becomes a term.

**Worked example.** If $\\log_b 2 = p$ and $\\log_b 5 = q$, what is $\\log_b 1.25$?

- $1.25 = \\frac{5}{4} = \\frac{5}{2^2}$.
- $\\log_b 5 - 2\\log_b 2 = q - 2p$.

Traps: $\\frac{q}{p^2}$ copies the fraction instead of turning it into a difference, and $q - p^2$ writes $\\log_b 4$ as $p^2$. Logs turn powers into **multiples**, never squares.

### Extraneous solutions

Combining logs can create a solution that does not work, because the combined log accepts values the original logs reject. Check every answer in the **original** equation: each log needs a positive number inside.

**Worked example.** Solve $\\log_2(x + 2) + \\log_2(x - 4) = 4$.

- Product rule: $(x + 2)(x - 4) = 2^4 = 16$.
- $x^2 - 2x - 8 = 16$, so $x^2 - 2x - 24 = 0$ and $(x - 6)(x + 4) = 0$.
- $x = -4$ makes both $x + 2$ and $x - 4$ negative. Their product is positive, but each log on its own is undefined. Reject it.
- Answer: $x = 6$ only. Check: $\\log_2 8 + \\log_2 2 = 3 + 1 = 4$.

The strong-student trap is checking the combined log $\\log_2[(x + 2)(x - 4)]$ instead of the original two. A second trap is forgetting to move 16 to the left before factoring, which gives $x^2 - 2x - 8 = 0$ and the wrong roots 4 and $-2$.`
    },
    {
      id: 'exlt3-q1',
      type: 'quiz' as const,
      question: `If $\\log_b 2 = p$ and $\\log_b 3 = q$, which expression is equal to $\\log_b \\sqrt{12}$?`,
      options: [`$p + \\frac{q}{2}$`, `$2p + q$`, `$\\sqrt{2p + q}$`, `$\\frac{p^2 + q}{2}$`],
      correctAnswer: 0,
      explanation: `Since $12 = 2^2 \\cdot 3$, $\\log_b \\sqrt{12} = \\frac{1}{2}(2p + q) = p + \\frac{q}{2}$. $2p + q$ is $\\log_b 12$, which forgets the square root, and $\\sqrt{2p + q}$ puts the root outside the log instead of bringing it down as $\\frac{1}{2}$. $\\frac{p^2 + q}{2}$ writes $\\log_b 4$ as $p^2$ instead of $2p$.`
    },
    {
      id: 'exlt3-q2',
      type: 'quiz' as const,
      question: `What is the solution set of $\\log_5(x + 3) + \\log_5(x - 1) = 1$?`,
      options: [`$\\{2\\}$`, `$\\{-4\\}$`, `$\\{-4, 2\\}$`, `$\\{1.5\\}$`],
      correctAnswer: 0,
      explanation: `The product rule gives $(x + 3)(x - 1) = 5^1 = 5$, so $x^2 + 2x - 8 = 0$ and $(x + 4)(x - 2) = 0$. The value $-4$ makes $x + 3$ and $x - 1$ negative, so it is extraneous and only $2$ works (check: $\\log_5 5 + \\log_5 1 = 1$); any set containing $-4$ is wrong. $\\{1.5\\}$ adds the insides, solving $2x + 2 = 5$, which the product rule does not allow.`
    },
    {
      id: 'exlt3-mixed',
      type: 'text' as const,
      content: `### A constant next to a log

A plain number beside a log is itself a log: $1 = \\log_3 3$ and $2 = \\log_2 4$. Move every log to one side, combine, then switch to exponential form.

**Worked example.** Solve $\\log_3(2x + 7) - 1 = \\log_3(x - 1)$.

- Logs together: $\\log_3(2x + 7) - \\log_3(x - 1) = 1$.
- Quotient rule: $\\frac{2x + 7}{x - 1} = 3^1 = 3$.
- $2x + 7 = 3x - 3$, so $x = 10$. Check: $\\log_3 27 - 1 = 2$ and $\\log_3 9 = 2$.

Traps: dropping the logs term by term ($2x + 7 - 1 = x - 1$), and writing $3x - 1$ for $3(x - 1)$.

### A log inside a log

Peel from the outside in. $\\log_2(\\log_3 x) = 2$ means $\\log_3 x = 2^2 = 4$, so $x = 3^4 = 81$. Skipping the outer log gives $x = 3^2 = 9$, and swapping the base and the exponent in the last step gives $4^3 = 64$.

### Solving a model for the time

When the ratio is not a neat power, isolate the power, then use the definition and change of base: $b^t = k$ gives $t = \\frac{\\log k}{\\log b}$.

**Worked example.** A fund is worth $1{,}200(1.04)^t$ dollars after $t$ years. Which expression gives the time when it is worth 3,000 dollars?

- Divide first: $1.04^t = 2.5$.
- $t = \\log_{1.04} 2.5 = \\frac{\\log 2.5}{\\log 1.04}$, about 23.4 years.

Traps: $\\frac{\\log 1.04}{\\log 2.5}$ puts the base on top, and $\\frac{\\log 3{,}000}{\\log 1{,}248}$ multiplies 1,200 by 1.04 before the exponent acts. Decay works the same way: the log of a number below 1 is negative, and two negatives give a positive time.

Fast check: $1.04^{23.4}$ on a calculator should be close to 2.5.`
    },
    {
      id: 'exlt3-q3',
      type: 'quiz' as const,
      question: `What value of $x$ satisfies $\\log_2(x + 6) = 2 + \\log_2(x - 3)$?`,
      options: [`$-9$`, `$3$`, `$6$`, `$12$`],
      correctAnswer: 2,
      explanation: `Gather the logs: $\\log_2 \\frac{x + 6}{x - 3} = 2$, so $\\frac{x + 6}{x - 3} = 2^2 = 4$, then $x + 6 = 4x - 12$ and $x = 6$ (check: $\\log_2 12 = 2 + \\log_2 3$). $12$ uses $2$ in place of $2^2$, solving $x + 6 = 2(x - 3)$. $3$ comes from $x + 6 = 4x - 3$, where the 4 was not multiplied by both terms, and $-9$ flips the fraction.`
    },
    {
      id: 'exlt3-q4',
      type: 'quiz' as const,
      question: `The value of a machine, in dollars, is modeled by $V = 600(0.75)^t$, where $t$ is the time in years. Which expression gives the value of $t$ when $V = 150$?`,
      options: [`$\\frac{\\log 0.25}{\\log 0.75}$`, `$\\frac{\\log 0.75}{\\log 0.25}$`, `$\\frac{\\log 150}{\\log 450}$`, `$3$`],
      correctAnswer: 0,
      explanation: `Divide by 600 first: $0.75^t = 0.25$, so $t = \\log_{0.75} 0.25 = \\frac{\\log 0.25}{\\log 0.75}$, about 4.8 years. $\\frac{\\log 0.75}{\\log 0.25}$ flips the change-of-base fraction, and $\\frac{\\log 150}{\\log 450}$ multiplies 600 by 0.75 before the exponent acts. $3$ assumes a linear loss of 150 dollars a year.`
    },
  ]
}
