export const lessonData = {
  topicSlug: 'act-exponentials-logarithms-foundations-act',
  sections: [
    {
      id: 'exlf1-intro',
      type: 'text' as const,
      content: `# Exponentials & Logarithms: Foundations

**Part 1 of 2 — Growth and Decay Models**

Some amounts change by **multiplying** by the same number each time period. That is called **exponential** change. The model is $y = a \\cdot b^t$.

- $a$ is the **starting amount**.
- $b$ is the **factor**: the number you multiply by each period.
- $t$ is the number of periods, and it sits up in the **exponent**.

### Turning a percent into a factor

Write the percent as a decimal: 7% is 0.07.

- A 7% **increase** keeps all of it plus 7%: factor $1 + 0.07 = 1.07$.
- A 7% **decrease** keeps 93%: factor $1 - 0.07 = 0.93$.

Going backward works too. In $y = 500(0.96)^t$, the factor 0.96 means 96% is kept, so the amount drops **4%** each period.

### Worked example 1

A painting is worth 900 dollars, and its value goes up 6% each year. Which expression gives its value after $t$ years?

- **Step 1.** The starting amount is 900.
- **Step 2.** A 6% increase gives the factor $1 + 0.06 = 1.06$.
- **Answer:** $900(1.06)^t$.

### Evaluating a model

Do the power **first**, then multiply. If $N = 20 \\cdot 3^t$, then at $t = 2$ you get $3^2 = 9$ and $20 \\cdot 9 = 180$.

### Doubling and half-life

- **Doubling** means the factor is 2.
- **Half-life** is the time it takes for half of a substance to be gone. Each half-life, cut the amount in half.

### Worked example 2

A sample of 120 grams has a half-life of 6 hours. How much is left after 18 hours?

- **Step 1.** Count the half-lives: $18 \\div 6 = 3$.
- **Step 2.** Halve three times: $120 \\to 60 \\to 30 \\to 15$.
- **Answer:** 15 grams.

### Linear or exponential?

- **Linear:** the same amount is **added** or subtracted each period. "Loses 5 dollars a month" is linear.
- **Exponential:** each period **multiplies** by the same number. "Loses 5% a month" is exponential.

The word **percent** in a "per period" change is the usual sign of exponential change.

### When the unknown is the exponent

To solve $2^x = 16$, ask "how many 2s multiply to 16?" $2 \\cdot 2 \\cdot 2 \\cdot 2 = 16$, so $x = 4$. It is not $16 \\div 2 = 8$.

### The beginner trap

Treating the exponent as a multiplier. In $120 \\cdot 2^3$, the 3 means "multiply by 2 three times," which is multiplying by 8. It does not mean multiply by $2 \\times 3 = 6$.`
    },
    {
      id: 'exlf1-q1',
      type: 'quiz' as const,
      question: `A used bicycle is worth 300 dollars, and its value goes down by 10% each year. Which expression gives the value of the bicycle, in dollars, after $t$ years?`,
      options: [`$300(0.9)^t$`, `$300(0.1)^t$`, `$300(1.1)^t$`, `$300 - 0.9t$`],
      correctAnswer: 0,
      explanation: `A 10% decrease keeps 90% of the value each year, so the factor is $1 - 0.10 = 0.9$ and the value is $300(0.9)^t$. $300(0.1)^t$ uses the rate as the factor, which would keep only 10% each year. $300(1.1)^t$ uses the growth factor for an increase, and $300 - 0.9t$ subtracts a fixed amount instead of multiplying.`
    },
    {
      id: 'exlf1-q2',
      type: 'quiz' as const,
      question: `The number of fish in a pond is modeled by $F = 40 \\cdot 3^t$, where $t$ is the number of years from now. According to the model, how many fish will be in the pond when $t = 2$?`,
      options: [`$120$`, `$240$`, `$360$`, `$1{,}080$`],
      correctAnswer: 2,
      explanation: `Do the power first: $3^2 = 9$, and $40 \\cdot 9 = 360$. $240$ multiplies $40 \\cdot 3 \\cdot 2$, treating the exponent as a multiplier, and $120$ multiplies by 3 only once. $1{,}080$ triples one time too many.`
    },
    {
      id: 'exlf1-q3',
      type: 'quiz' as const,
      question: `A medicine has a half-life of 4 days. A patient's body holds 96 milligrams of the medicine now. If no more is taken, how many milligrams will remain after 12 days?`,
      options: [`$6$`, `$12$`, `$24$`, `$32$`],
      correctAnswer: 1,
      explanation: `Twelve days is $12 \\div 4 = 3$ half-lives, so halve three times: $96 \\to 48 \\to 24 \\to 12$ milligrams. $32$ divides 96 by 3, the number of half-lives, instead of halving 3 times. $24$ halves only twice, and $6$ halves four times.`
    },
    {
      id: 'exlf1-q4',
      type: 'quiz' as const,
      question: `Which of the following situations is best modeled by an exponential function?`,
      options: [
        `A gym charges 15 dollars for each visit.`,
        `A pool fills at 40 gallons each minute.`,
        `A worker's pay rises 500 dollars a year.`,
        `A savings account earns 2% interest a year.`,
      ],
      correctAnswer: 3,
      explanation: `Earning 2% each year multiplies the balance by 1.02 every year, and repeated multiplication is exponential. The gym charge, the pool and the pay raise each change by the same fixed amount per period, which is linear. A fixed number of dollars or gallons per period is the sign of a linear model.`
    },
    {
      id: 'exlf1-q5',
      type: 'quiz' as const,
      question: `To what power must 5 be raised to give 125?`,
      options: [`$3$`, `$5$`, `$25$`, `$120$`],
      correctAnswer: 0,
      explanation: `Ask how many 5s multiply to 125: $5 \\cdot 5 \\cdot 5 = 125$, so $x = 3$. Dividing 125 by 5 gives 25, and subtracting 5 gives 120. The value 5 is the base, not the exponent.`,
    },
  ]
}
