export const lessonData = {
  topicSlug: 'act-numbers-fractions-percents-thirty-plus-act',
  sections: [
    {
      id: 'nfpt3-multipliers',
      type: 'text' as const,
      content: `# Numbers, Fractions & Percents: 30+

**Part 3 of 3 — Percent Chains and Shifting Bases**

Reminder: up $p\\%$ means multiply by $1 + \\frac{p}{100}$; down $p\\%$ means multiply by $1 - \\frac{p}{100}$.

### Chains multiply

Successive changes multiply, and the net change is the product minus 1. To return to the start after a change with multiplier $m$, the next multiplier must be $\\frac{1}{m}$.

### Worked hard example

A town's population grows $25\\%$ one year. By what percent must it then fall to return to its starting size?

1. The multiplier so far is 1.25. The return multiplier is $\\frac{1}{1.25} = 0.80$.
2. A multiplier of 0.80 is a **20%** decrease.

> Trap: answering $25\\%$. The fall is taken from the larger population, so a smaller percent does the same work.

### Undoing a chain

To find a starting value, divide the final value by the **product** of all the multipliers.

### Worked hard example

A coat is discounted $20\\%$, and then $8\\%$ sales tax is added to the sale price. The customer pays 64.80 dollars. What was the original price?

1. Combined multiplier: $0.80 \\times 1.08 = 0.864$.
2. Original: $64.80 \\div 0.864 = 75$ dollars. Check: $75 \\times 0.80 = 60$, and $60 \\times 1.08 = 64.80$.

> Trap: netting the percents into one $12\\%$ discount, or undoing only one of the two changes. Another slip is multiplying by 0.864 again, which applies the changes a second time instead of undoing them.`,
    },
    {
      id: 'nfpt3-q1',
      type: 'quiz' as const,
      question: `The value of a painting rose $20\\%$ in one year and fell $25\\%$ the next year. By what percent must its value rise in the third year to return to its original value?`,
      options: [`$5\\%$`, `$10\\%$`, `$11\\frac{1}{9}\\%$`, `$25\\%$`],
      correctAnswer: 2,
      explanation: `After two years the multiplier is $1.20 \\times 0.75 = 0.90$, so the return multiplier is $\\frac{1}{0.90} = 1.111\\ldots$, a rise of $11\\frac{1}{9}\\%$. $5\\%$ nets the percents by adding them, and $10\\%$ finds the correct 10% loss but takes the rise on the original value instead of the lower one. $25\\%$ just reverses the second change.`,
    },
    {
      id: 'nfpt3-q2',
      type: 'quiz' as const,
      question: `A laptop's price is reduced by $15\\%$, and then a $10\\%$ sales tax is added to the reduced price. The total cost is 561 dollars. What was the price, in dollars, before the reduction and the tax?`,
      options: [`$660.00$`, `$600.00$`, `$590.53$`, `$524.54$`],
      correctAnswer: 1,
      explanation: `The combined multiplier is $0.85 \\times 1.10 = 0.935$, and $561 \\div 0.935 = 600$ dollars. $590.53$ nets the changes into one $5\\%$ discount and divides by 0.95. $660.00$ undoes only the discount, and $524.54$ multiplies by 0.935 again instead of dividing.`,
    },
    {
      id: 'nfpt3-bases',
      type: 'text' as const,
      content: `### When the base changes

A percent comparison is always measured from the number after "than" or "of." Swap the two numbers and the percent changes. The fastest reliable move is to **set the base to 100**.

### Worked hard example

$A$ is $20\\%$ less than $B$. $B$ is what percent greater than $A$?

1. Let $B = 100$. Then $A = 80$.
2. $B$ is $20$ more than $A$, measured from $A$: $\\frac{20}{80} = 25\\%$.

> Trap: answering $20\\%$. Also watch for "B is what percent of A," which is $\\frac{100}{80} = 125\\%$, not $25\\%$.

### Percents of different-size groups

An overall percent is total part over total whole. Add or average the percents only when the groups are the same size. With group shares, the overall rate is a weighted average:

overall $=$ (share of group 1)(its rate) $+$ (share of group 2)(its rate)

### Worked hard example

At a school, $40\\%$ of the students are seniors. Of the seniors, $30\\%$ drive to school, and of the other students, $15\\%$ drive. What percent of all students drive?

1. Seniors who drive: $0.40 \\times 0.30 = 0.12$ of the school.
2. Others who drive: $0.60 \\times 0.15 = 0.09$ of the school.
3. Total: $0.12 + 0.09 = 0.21$, so $21\\%$.

> Trap: averaging $30\\%$ and $15\\%$ to get $22.5\\%$. The groups differ in size. When the overall rate is given and one group's rate is missing, find counts with an easy total such as 100 or the real total, then solve for the missing count.`,
    },
    {
      id: 'nfpt3-q3',
      type: 'quiz' as const,
      question: `A theater sold $30\\%$ fewer tickets on Tuesday than on Monday. To the nearest tenth of a percent, Monday's ticket sales were what percent greater than Tuesday's?`,
      options: [`$142.9\\%$`, `$70.0\\%$`, `$42.9\\%$`, `$30.0\\%$`],
      correctAnswer: 2,
      explanation: `Let Monday be 100 tickets, so Tuesday is 70. Monday is 30 more, measured from Tuesday: $\\frac{30}{70} \\approx 42.9\\%$. $30.0\\%$ reuses the first percent even though the base has changed. $70.0\\%$ is Tuesday as a percent of Monday, and $142.9\\%$ is Monday as a percent of Tuesday, not how much greater it is.`,
    },
    {
      id: 'nfpt3-q4',
      type: 'quiz' as const,
      question: `A company has 400 employees, and $25\\%$ of them work remotely. Last month, $40\\%$ of the remote employees and $22\\%$ of all 400 employees attended a training session. What percent of the employees who do not work remotely attended?`,
      options: [`$4\\%$`, `$12\\%$`, `$16\\%$`, `$48\\%$`],
      correctAnswer: 2,
      explanation: `Remote: $0.25 \\times 400 = 100$, and 40 of them attended. In all, $0.22 \\times 400 = 88$ attended, so 48 of the other 300 did: $\\frac{48}{300} = 16\\%$. $4\\%$ treats $22\\%$ as a plain average of the two rates, $2(22) - 40$. $12\\%$ divides 48 by all 400 employees, and $48\\%$ reports the count as a percent.`,
    },
  ],
}
