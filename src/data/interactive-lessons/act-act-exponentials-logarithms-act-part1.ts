export const actExpLogPart1Data = {
  topicSlug: 'act-exponentials-logarithms-act',
  sections: [
    {
      id: 'exl1-models',
      type: 'text' as const,
      content: `# Exponentials & Logarithms

**Part 1 of 3 — Exponential Growth and Decay Models**

An **exponential model** multiplies by the same number every time period: $y = a \\cdot b^t$.

- $a$ is the **starting amount**, the value when $t = 0$.
- $b$ is the **growth factor**, the number you multiply by each period.
- $t$ counts the periods.

If $b > 1$ the amount grows. If $0 < b < 1$ it decays.

### From a percent to a factor

| Change each period | Factor $b$ |
|------|------|
| 6% increase | $1.06$ |
| 6% decrease | $0.94$ |
| 0.5% increase | $1.005$ |
| doubles | $2$ |

Growth uses $1 + r$ and decay uses $1 - r$, with the rate $r$ written as a decimal. Read a model the same way in reverse: in $y = 800(0.9)^t$ the start is 800 and the amount falls **10%** each period, not 90%.

### Worked example: build the model

A town of 12,000 people grows 3% per year. Which expression gives the population after $t$ years?

Start 12,000, factor $1 + 0.03 = 1.03$. Answer: $12{,}000(1.03)^t$. Expect the wrong choices $12{,}000(0.03)^t$, which keeps only 3% each year, and $12{,}000(1.3)^t$, which is 30% growth.

### Worked example: find a value

A car bought for 20,000 dollars loses 15% of its value each year. What is it worth after 3 years?

1. Factor: $1 - 0.15 = 0.85$.
2. Type it in one line: $20{,}000(0.85)^3 = 12{,}282.50$ dollars.

The trap is $3 \\times 15\\% = 45\\%$ off, which gives 11,000. Each year's 15% is taken from a smaller value, so the yearly loss shrinks.

### Compound interest

Interest compounded once a year is the same model: $A = P(1 + r)^t$.

When interest is compounded $n$ times a year, the ACT gives $A = P\\left(1 + \\frac{r}{n}\\right)^{nt}$. Split the rate and multiply the periods: 6% compounded monthly for 2 years has factor $1 + \\frac{0.06}{12} = 1.005$ and exponent $12 \\cdot 2 = 24$.`
    },
    {
      id: 'exl1-q1',
      type: 'quiz' as const,
      question: `A savings bond worth 2,500 dollars increases in value by 4% each year. Which expression gives the value of the bond, in dollars, after $t$ years?`,
      options: [`$2{,}500(0.04)^t$`, `$2{,}500(1.04)^t$`, `$2{,}500(1.4)^t$`, `$2{,}500 + 1.04t$`],
      correctAnswer: 1,
      explanation: `The starting amount is 2,500 and a 4% increase means multiplying by $1 + 0.04 = 1.04$ each year, so the value is $2{,}500(1.04)^t$. $2{,}500(0.04)^t$ uses the rate as the factor, which would keep only 4% of the value each year. $2{,}500(1.4)^t$ writes 4% as 0.4, a 40% increase, and $2{,}500 + 1.04t$ adds a fixed amount instead of multiplying.`
    },
    {
      id: 'exl1-q2',
      type: 'quiz' as const,
      question: `A laptop bought for 1,200 dollars loses 20% of its value each year. What is the value of the laptop, in dollars, after 3 years?`,
      options: [`$9.60$`, `$480.00$`, `$614.40$`, `$768.00$`],
      correctAnswer: 2,
      explanation: `The decay factor is $1 - 0.20 = 0.80$, so the value is $1{,}200(0.80)^3 = 1{,}200(0.512) = 614.40$ dollars. $480.00$ takes $3 \\times 20\\% = 60\\%$ off the original price, ignoring that each year's loss is taken from a smaller value. $768.00$ stops after 2 years, and $9.60$ uses 0.20 as the factor.`
    },
    {
      id: 'exl1-doubling',
      type: 'text' as const,
      content: `### Doubling and half-life

When an amount doubles every $k$ time units, count the doublings: after time $t$ there have been $\\frac{t}{k}$ of them, so $y = a \\cdot 2^{t/k}$. A **half-life** works the same way with factor $\\frac{1}{2}$: $y = a\\left(\\frac{1}{2}\\right)^{t/k}$. If the amount triples every $k$ units, the base is 3.

### Worked example

A colony of 300 bacteria doubles every 4 hours. How many bacteria are there after 12 hours?

1. Number of doublings: $12 \\div 4 = 3$.
2. $300 \\to 600 \\to 1{,}200 \\to 2{,}400$, which is $300 \\cdot 2^3$.

The trap is $300 \\cdot 2 \\cdot 3 = 1{,}800$, multiplying by 6 instead of by $2^3 = 8$.

### Working backward

An 80-milligram dose falls to 10 milligrams in 18 hours. What is the half-life?

$80 \\to 40 \\to 20 \\to 10$ is 3 halvings, so one half-life is $18 \\div 3 = 6$ hours. To find a time instead, divide the final amount by the start, write the result as a power of the factor, and multiply the count by $k$.

### Linear or exponential?

- **Linear:** the same amount is **added** each step (constant difference).
- **Exponential:** each step **multiplies** by the same number (constant ratio).

| $x$ | 0 | 1 | 2 | 3 |
|------|------|------|------|------|
| $f(x)$ | 5 | 8 | 11 | 14 |
| $g(x)$ | 5 | 10 | 20 | 40 |

$f$ adds 3 each step, so $f(x) = 5 + 3x$. $g$ doubles each step, so $g(x) = 5 \\cdot 2^x$. The number in front is the value at $x = 0$. If a table starts at $x = 1$, divide the first value by the ratio to step back to $x = 0$.

In words, "rises by 50 dollars each month" is linear and "rises by 5% each month" is exponential.

### Worked example

Plan A pays 100 dollars plus 20 dollars per week. Plan B pays 10 dollars in week 0 and doubles each week. In which week does Plan B first pay more?

| Week | 3 | 4 | 5 |
|------|------|------|------|
| A | 160 | 180 | 200 |
| B | 80 | 160 | 320 |

Week 5. A short table is the fastest method.`
    },
    {
      id: 'exl1-q3',
      type: 'quiz' as const,
      question: `A radioactive sample has a half-life of 8 days. If 160 grams of the sample are present now, how many grams will remain after 32 days?`,
      options: [`$10$`, `$20$`, `$40$`, `$80$`],
      correctAnswer: 0,
      explanation: `There are $32 \\div 8 = 4$ half-lives, so the amount is halved 4 times: $160 \\to 80 \\to 40 \\to 20 \\to 10$ grams. $40$ divides 160 by 4, the number of half-lives, instead of halving 4 times. $20$ stops after 3 halvings and $80$ after only 1.`
    },
    {
      id: 'exl1-q4',
      type: 'quiz' as const,
      question: `A function $f$ has the values $f(0) = 4$, $f(1) = 12$, $f(2) = 36$, and $f(3) = 108$. Which equation defines $f$?`,
      options: [`$f(x) = 4 + 8x$`, `$f(x) = 3(4)^x$`, `$f(x) = 12^x$`, `$f(x) = 4(3)^x$`],
      correctAnswer: 3,
      explanation: `Each value is 3 times the one before it, so the function is exponential with factor 3, and the value at $x = 0$ is 4: $f(x) = 4(3)^x$. $f(x) = 3(4)^x$ switches the starting value and the factor, giving $f(0) = 3$. $f(x) = 4 + 8x$ fits the first two values only (it gives $f(2) = 20$), and $12^x$ gives $f(0) = 1$.`
    },
  ]
}
