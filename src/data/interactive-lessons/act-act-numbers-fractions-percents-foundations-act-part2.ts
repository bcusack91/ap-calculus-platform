export const lessonData = {
  topicSlug: 'act-numbers-fractions-percents-foundations-act',
  sections: [
    {
      id: 'nfpf2-percents',
      type: 'text' as const,
      content: `# Numbers, Fractions & Percents: Foundations

**Part 2 of 2 — Fractions, Decimals and Percents**

### Multiplying fractions

To multiply fractions, multiply the tops and multiply the bottoms. You do not need a common denominator. Then **simplify**: divide the top and bottom by the same number.

**Worked example.** What is $\\frac{3}{4} \\times \\frac{2}{5}$?

**Step 1.** Tops: $3 \\times 2 = 6$. Bottoms: $4 \\times 5 = 20$.

**Step 2.** That gives $\\frac{6}{20}$. Divide top and bottom by 2 to get $\\frac{3}{10}$.

> Trap: flipping a fraction. Flipping is only for division.

### Fractions and decimals

A fraction is a division. To change a fraction to a decimal, divide the top by the bottom: $\\frac{5}{8} = 5 \\div 8 = 0.625$.

To change a decimal to a fraction, read its place value. $0.35$ is "35 hundredths," so $0.35 = \\frac{35}{100}$. Divide top and bottom by 5 to get $\\frac{7}{20}$.

> Trap: dividing the wrong way. $8 \\div 5 = 1.6$ is not $\\frac{5}{8}$.

### What a percent means

**Percent** means "out of 100." So $25\\% = \\frac{25}{100} = 0.25$. To change a percent to a decimal, move the decimal point two places left: $8\\% = 0.08$, not $0.8$.

To find a percent **of** a number, multiply, because "of" means times.

**Worked example.** What is $15\\%$ of 60?

**Step 1.** Change the percent: $15\\% = 0.15$.

**Step 2.** Multiply: $0.15 \\times 60 = 9$.

### What percent is it?

To find what percent one number is of another, divide the **part** by the **whole**. Then multiply by 100.

**Worked example.** A class has 25 students, and 7 wear glasses. What percent wear glasses?

**Step 1.** Part over whole: $7 \\div 25 = 0.28$.

**Step 2.** Times 100: $28\\%$.

### Discounts and tax

A **discount** takes a percent off a price. A **sales tax** adds a percent on. Find the percent of the price, then subtract it or add it.

**Worked example.** A game costs 30 dollars and is $10\\%$ off. The discount is $0.10 \\times 30 = 3$ dollars, so the game costs $30 - 3 = 27$ dollars.

**Worked example.** A lamp costs 40 dollars, plus $5\\%$ sales tax. The tax is $0.05 \\times 40 = 2$ dollars, so the total is $40 + 2 = 42$ dollars.

> Trap: stopping at the discount. The 3 dollars is the amount saved, not the price.`,
    },
    {
      id: 'nfpf2-q1',
      type: 'quiz' as const,
      question: `What is $\\frac{5}{6} \\times \\frac{3}{10}$?`,
      options: [`$\\frac{1}{4}$`, `$\\frac{1}{2}$`, `$\\frac{17}{15}$`, `$\\frac{25}{9}$`],
      correctAnswer: 0,
      explanation: `Multiply across: $\\frac{5 \\times 3}{6 \\times 10} = \\frac{15}{60} = \\frac{1}{4}$. $\\frac{25}{9}$ flips the second fraction, which is division. $\\frac{1}{2}$ adds straight across to get $\\frac{8}{16}$, and $\\frac{17}{15}$ is the sum of the two fractions.`,
    },
    {
      id: 'nfpf2-q2',
      type: 'quiz' as const,
      question: `On a map, two towns are $\\frac{7}{8}$ inch apart. What is this distance written as a decimal, in inches?`,
      options: [`$0.78$`, `$0.875$`, `$1.143$`, `$8.75$`],
      correctAnswer: 1,
      explanation: `Divide the top by the bottom: $7 \\div 8 = 0.875$. $1.143$ divides 8 by 7, the wrong way round. $0.78$ just writes the two digits after a decimal point, and $8.75$ puts the decimal point in the wrong place.`,
    },
    {
      id: 'nfpf2-q3',
      type: 'quiz' as const,
      question: `A bakery sold 40 loaves of bread on Monday, and 14 of them were whole wheat. What percent of the loaves sold were whole wheat?`,
      options: [`$0.35\\%$`, `$14\\%$`, `$26\\%$`, `$35\\%$`],
      correctAnswer: 3,
      explanation: `Part over whole: $14 \\div 40 = 0.35$, and times 100 that is $35\\%$. $0.35\\%$ forgets to multiply by 100. $14\\%$ treats the count of whole wheat loaves as a percent, and $26\\%$ does the same with the 26 other loaves.`,
    },
    {
      id: 'nfpf2-q4',
      type: 'quiz' as const,
      question: `Shoes that normally cost 70 dollars are marked $30\\%$ off. How much does a customer pay for the shoes, in dollars, before tax?`,
      options: [`$21$`, `$40$`, `$49$`, `$91$`],
      correctAnswer: 2,
      explanation: `The discount is $0.30 \\times 70 = 21$ dollars, so the price is $70 - 21 = 49$ dollars. $21$ is the amount saved, not the price paid. $40$ takes off 30 dollars instead of $30\\%$, and $91$ adds the discount instead of subtracting it.`,
    },
    {
      id: 'nfpf2-q5',
      type: 'quiz' as const,
      question: `Which fraction, in lowest terms, is equal to the decimal $0.36$?`,
      options: [`$\\frac{3}{6}$`, `$\\frac{9}{25}$`, `$\\frac{18}{25}$`, `$\\frac{9}{250}$`],
      correctAnswer: 1,
      explanation: `The last digit is in the hundredths place, so $0.36 = \\frac{36}{100}$. Divide the top and bottom by 4: $\\frac{9}{25}$. Using the two digits as the top and the bottom gives $\\frac{3}{6}$, which is 0.5. Writing 36 over 1,000 gives $\\frac{9}{250}$, and $\\frac{18}{25}$ divides the top by 2 and the bottom by 4.`,
    },
    {
      id: 'nfpf2-q6',
      type: 'quiz' as const,
      question: `A bicycle costs 250 dollars, and an $8\\%$ sales tax is added. What is the total cost, in dollars?`,
      options: [`$230$`, `$258$`, `$270$`, `$450$`],
      correctAnswer: 2,
      explanation: `The tax is $0.08 \\times 250 = 20$ dollars, and a tax is added, so the total is $250 + 20 = 270$ dollars. Subtracting the tax gives 230. Adding 8 as if the percent were dollars gives 258, and using 0.8 for 8% gives a tax of 200 and a total of 450.`,
    },
  ],
}
