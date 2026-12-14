export const lessonData = {
  topicSlug: 'act-exponentials-logarithms-thirty-plus-act',
  sections: [
    {
      id: 'exlt1-periods',
      type: 'text' as const,
      content: `# Exponentials & Logarithms: 30+

**Part 1 of 3 — Rescaled Periods, Thresholds and Crossovers**

Reminder: $y = a \\cdot b^{t/k}$, where $b$ is the factor for one period and $k$ is the length of a period. The hard items change the units, ask for a time instead of an amount, or give the ending amount and ask for the period.

### The exponent counts periods

The exponent must equal "number of periods," with time and period in the **same units**. If an amount triples every 8 months and $t$ is in years, one year holds $12 \\div 8 = 1.5$ periods, so the model is $y = a \\cdot 3^{1.5t}$.

Check by plugging in one period. Eight months is $t = \\frac{2}{3}$ year, and $1.5 \\cdot \\frac{2}{3} = 1$: exactly one tripling. The trap answer $3^{t/8}$ divides years by months.

### Solving for a time or a period

1. Divide the end amount by the start amount.
2. Write that ratio as a power of the factor. The power is the number of periods.
3. Multiply by the period length (for a time) or divide the time by the count (for a period).

**Worked example.** A model gives $P = 250 \\cdot 2^{t/3}$, with $t$ in days. When is $P = 8{,}000$?

- $8{,}000 \\div 250 = 32 = 2^5$, so there are 5 doublings.
- Each takes 3 days: $t = 15$.

Traps: answering 5 (the count, not the time) or $32 \\cdot 3 = 96$ (using the ratio as the count).

**Worked example.** Only 3.125% of a tracer dye remains after 40 minutes. What is its half-life?

- Halve from 100%: $50, 25, 12.5, 6.25, 3.125$. That is 5 halvings.
- One half-life is $40 \\div 5 = 8$ minutes.

The trap is miscounting the halvings. Check with $\\left(\\frac{1}{2}\\right)^5 = \\frac{1}{32} = 0.03125$.`
    },
    {
      id: 'exlt1-q1',
      type: 'quiz' as const,
      question: `A culture of 50 cells quadruples every 6 hours. Which expression gives the number of cells after $d$ days?`,
      options: [`$50 \\cdot 4^{d/6}$`, `$50 \\cdot 4^{d/4}$`, `$50 \\cdot 4^{6d}$`, `$50 \\cdot 4^{4d}$`],
      correctAnswer: 3,
      explanation: `A day has 24 hours, which is $24 \\div 6 = 4$ quadrupling periods, so after $d$ days there have been $4d$ periods: $50 \\cdot 4^{4d}$. $50 \\cdot 4^{d/6}$ divides days by hours, mixing units, and $50 \\cdot 4^{6d}$ multiplies by the period length instead of by the number of periods per day. $50 \\cdot 4^{d/4}$ turns the 4 periods per day upside down.`
    },
    {
      id: 'exlt1-q2',
      type: 'quiz' as const,
      question: `In a lab test, 240 milligrams of a compound decay to 15 milligrams in 20 hours. If the compound decays exponentially, what is its half-life, in hours?`,
      options: [`$4$`, `$5$`, `$10$`, `$16$`],
      correctAnswer: 1,
      explanation: `The ratio is $240 \\div 15 = 16 = 2^4$, so 4 half-lives passed in 20 hours and one half-life is $20 \\div 4 = 5$ hours. $4$ is the number of half-lives, not their length, and $16$ is the ratio of the amounts. $10$ takes half of the 20 hours, as if only one halving happened.`
    },
    {
      id: 'exlt1-cross',
      type: 'text' as const,
      content: `### First whole period past a threshold

"After how many whole years is it first below (or above) some level?" Write the fraction of the start you need, then test powers of the factor with a calculator. Never divide percents.

**Worked example.** A machine loses 30% of its value each year. After how many whole years is it first worth less than 20% of its original value?

- The fraction kept is $0.7^t$. Test: $0.7^4 = 0.2401$ and $0.7^5 = 0.1681$.
- After 4 years about 24% is left, still above 20%. The answer is **5**.

Trap: "it must lose 80%, and $80 \\div 30 \\approx 2.7$, so 3 years." That treats each year's loss as 30% of the original. Each 30% comes off a smaller value, so the decline takes longer than the linear guess. Growth works the same way with a factor above 1.

### Linear against exponential

Exponential growth always passes linear growth eventually, but **when** it passes takes a table.

**Worked example.** Account A holds $5{,}000 + 400t$ dollars and Account B holds $3{,}000(1.08)^t$ dollars after $t$ years. In which year does B first hold more?

- Jump ahead, then step: at $t = 18$, A is 12,200 and B is about 11,988.
- At $t = 19$, A is 12,600 and B is about 12,947. The answer is year **19**.

The strong-student trap is confusing "grows faster" with "is larger." B's yearly gain passes 400 dollars around year 8, but B is still thousands behind then. The crossover is where the **amounts** meet, not the rates.

### Fast checks

- Use the table function or type both expressions for two neighboring years.
- If the answer choices are years, test the middle choice first and move up or down.`
    },
    {
      id: 'exlt1-q3',
      type: 'quiz' as const,
      question: `A town has 10,000 residents, and its population grows by 25% each year. After how many whole years will the population first be greater than 30,000?`,
      options: [`$4$`, `$5$`, `$8$`, `$12$`],
      correctAnswer: 1,
      explanation: `The population is $10{,}000(1.25)^t$, and it must pass 3 times the start: $1.25^4 \\approx 2.44$ and $1.25^5 \\approx 3.05$, so the answer is 5 years. $8$ divides the needed 200% increase by 25% as if the growth were linear. $12$ divides 300% by 25%, and $4$ stops at the last year the population is still below 30,000.`
    },
    {
      id: 'exlt1-q4',
      type: 'quiz' as const,
      question: `The population of Town P is $40{,}000 + 1{,}500t$ and the population of Town Q is $25{,}000(1.06)^t$, where $t$ is the number of years from now. In which whole year $t$ will Town Q first have a larger population than Town P?`,
      options: [`$2$`, `$16$`, `$17$`, `Town Q never passes Town P`],
      correctAnswer: 2,
      explanation: `Test neighboring years: at $t = 16$, P is 64,000 and Q is about 63,509, and at $t = 17$, P is 65,500 and Q is about 67,320, so the answer is 17. $16$ is the last year P is still larger. $2$ is the first year Q's yearly gain (1,590) beats P's 1,500, which compares growth rates instead of populations. "Never" treats 6% of 25,000 as a fixed 1,500 a year, but Q's yearly gain keeps growing.`
    },
  ]
}
