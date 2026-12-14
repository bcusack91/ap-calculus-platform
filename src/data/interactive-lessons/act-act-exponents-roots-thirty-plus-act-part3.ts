export const lessonData = {
  topicSlug: 'act-exponents-roots-thirty-plus-act',
  sections: [
    {
      id: 'exrt3-letters',
      type: 'text' as const,
      content: `# Exponents, Roots & Scientific Notation: 30+

**Part 3 of 3 — Scientific Notation With Letters and Leftovers**

Reminder: $a \\times 10^n$ needs $1 \\le a < 10$. Work the front numbers and the powers of ten separately, then fix the front number.

### Renormalizing with letter exponents

Hard items replace the exponent with a letter so a calculator cannot do the work. The front-number fix still moves the exponent:

- Front number 10 or more: divide it by 10 and **add 1** to the exponent. $42 \\times 10^{m} = 4.2 \\times 10^{m+1}$.
- Front number below 1: multiply it by 10 and **subtract 1**. $0.6 \\times 10^{m} = 6 \\times 10^{m-1}$.

**Worked example.** For integers $r$ and $s$, $(4 \\times 10^{r})(3.5 \\times 10^{s}) = 1.4 \\times 10^{k}$. Which expression equals $k$?

- $4 \\times 3.5 = 14$ and $10^{r} \\cdot 10^{s} = 10^{r+s}$, so the product is $14 \\times 10^{r+s}$.
- $14 = 1.4 \\times 10^1$, so $k = r + s + 1$.

Trap: answering $r + s$ because 1.4 already looks finished. Always ask where the 14 went.

### Powers and quotients with letters

A power applies to both parts: $(3 \\times 10^{n})^{3} = 27 \\times 10^{3n} = 2.7 \\times 10^{3n+1}$. When dividing, subtract the whole exponent expression in parentheses: $\\frac{10^{a}}{10^{a+3}} = 10^{a-(a+3)} = 10^{-3}$.

**Worked example.** If $u = 2 \\times 10^{c+4}$ and $w = 5 \\times 10^{c}$, what is $\\frac{w}{u}$?

- $5 \\div 2 = 2.5$ and $10^{c-(c+4)} = 10^{-4}$.
- Result: $2.5 \\times 10^{-4}$, already in scientific notation.

Trap: computing $\\frac{u}{w}$ by mistake. Read which letter is on top, and check the size: $w$ is thousands of times smaller than $u$, so the quotient must be far below 1.`
    },
    {
      id: 'exrt3-q1',
      type: 'quiz' as const,
      question: `Let $p$ and $q$ be integers. Written in scientific notation, $\\frac{2 \\times 10^{p}}{8 \\times 10^{q}}$ equals $2.5 \\times 10^{k}$. Which expression gives $k$?`,
      options: [`$p - q - 1$`, `$p - q$`, `$p - q + 1$`, `$q - p - 1$`],
      correctAnswer: 0,
      explanation: `$2 \\div 8 = 0.25$ and $10^{p-q}$, so the quotient is $0.25 \\times 10^{p-q}$. Changing 0.25 to 2.5 multiplies it by 10, so the exponent drops by 1: $k = p - q - 1$. $p - q$ forgets to adjust the exponent, and $p - q + 1$ adjusts it the wrong way. $q - p - 1$ subtracts the exponents in the wrong order.`
    },
    {
      id: 'exrt3-q2',
      type: 'quiz' as const,
      question: `A square tile has a side length of $5 \\times 10^{n}$ micrometers, where $n$ is an integer. Which of the following gives the area of the tile, in square micrometers, in scientific notation?`,
      options: [`$2.5 \\times 10^{2n}$`, `$2.5 \\times 10^{2n+1}$`, `$2.5 \\times 10^{n^2+1}$`, `$1 \\times 10^{2n+1}$`],
      correctAnswer: 1,
      explanation: `Square both parts: $5^2 = 25$ and $(10^n)^2 = 10^{2n}$, giving $25 \\times 10^{2n} = 2.5 \\times 10^{2n+1}$. $2.5 \\times 10^{2n}$ moves the decimal point in 25 without raising the exponent. $2.5 \\times 10^{n^2+1}$ squares the exponent instead of doubling it, and $1 \\times 10^{2n+1}$ doubles the 5 instead of squaring it.`
    },
    {
      id: 'exrt3-gaps',
      type: 'text' as const,
      content: `### Adding and subtracting far-apart powers

Before adding or subtracting, rewrite the larger power as a multiple of the smaller one: $10^{a} = 10^{a-b} \\times 10^{b}$. Then combine the front numbers. The gap between the exponents is the number of zeros in the multiplier: a gap of 2 means a factor of 100.

**Worked example.** If $10^{21} + 10^{19} = k \\times 10^{19}$, what is $k$?

- $10^{21} = 100 \\times 10^{19}$.
- $100 \\times 10^{19} + 1 \\times 10^{19} = 101 \\times 10^{19}$, so $k = 101$.

Traps: answering $k = 2$ by subtracting the exponents, which is the rule for dividing, and writing $10^{21}$ as $10 \\times 10^{19}$ instead of $100 \\times 10^{19}$. With front numbers attached, shift the smaller one: $7 \\times 10^{12} + 3 \\times 10^{9} = 7.003 \\times 10^{12}$, because a gap of 3 moves the 3 three places right.

### Fractions of a power of ten

Halving or quartering a power of ten changes the front number and lowers the exponent by at most 1. Write the fraction as a decimal, then renormalize.

**Worked example.** Which is equal to one-fifth of $10^{40}$?

- $\\frac{1}{5} = 0.2$, so the value is $0.2 \\times 10^{40}$.
- $0.2 = 2 \\times 10^{-1}$, giving $2 \\times 10^{39}$.

Traps: $10^{8}$ divides the exponent by 5, which takes a fifth root; $2^{40}$ divides the base; and $2 \\times 10^{40}$ forgets to lower the exponent, which makes the result twice the original. Sanity check: one-fifth of a number is smaller but has the same order of size, so its exponent can drop by at most 1.`
    },
    {
      id: 'exrt3-q3',
      type: 'quiz' as const,
      question: `The sum $4 \\times 10^{15} + 6 \\times 10^{13}$ can be written as $k \\times 10^{15}$. What is $k$?`,
      options: [`$4.006$`, `$4.06$`, `$4.6$`, `$10$`],
      correctAnswer: 1,
      explanation: `Match the powers: $6 \\times 10^{13} = 0.06 \\times 10^{15}$, so the sum is $4.06 \\times 10^{15}$ and $k = 4.06$. $10$ adds the front numbers without matching the exponents. $4.6$ shifts the 6 only one place for a gap of two, and $4.006$ shifts it three places.`
    },
    {
      id: 'exrt3-q4',
      type: 'quiz' as const,
      question: `When one-fourth of $10^{24}$ is written in scientific notation as $a \\times 10^{n}$, what is the value of $a + n$?`,
      options: [`$7$`, `$24.25$`, `$25.5$`, `$26.5$`],
      correctAnswer: 2,
      explanation: `One-fourth of $10^{24}$ is $0.25 \\times 10^{24} = 2.5 \\times 10^{23}$, so $a + n = 2.5 + 23 = 25.5$. $26.5$ changes 0.25 to 2.5 without lowering the exponent, and $24.25$ never renormalizes, so 0.25 is not a valid front number. $7$ divides the exponent by 4 to get $10^6$, which is a fourth root.`
    }
  ]
}
