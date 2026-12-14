export const actNumFracPctPart3Data = {
  topicSlug: 'act-numbers-fractions-percents-act',
  sections: [
    {
      id: 'nfp3-partwhole',
      type: 'text' as const,
      content: `# Numbers, Fractions & Percents

**Part 3 of 3 — Percents**

### Percent as an equation

**Percent** means "out of 100": $35\\% = 0.35$. Translate word by word: "is" means equals, "of" means times, and "what" is the unknown. Every question becomes **part = percent × whole** with one piece missing.

| Question | Equation | Answer |
|---|---|---|
| What is 15% of 240? | $x = 0.15 \\times 240$ | 36 |
| 18 is what percent of 72? | $18 = p \\times 72$ | $p = 0.25$, so 25% |
| 42 is 30% of what number? | $42 = 0.30x$ | 140 |

> Trap: the whole follows "of". In the third row, $42 \\times 0.30 = 12.6$ cannot be right: the whole must be larger than the part.

Letters work the same way. If 20% of $a$ equals 50% of $b$, then $0.2a = 0.5b$, so $a = 2.5b$, and $a$ is 250% of $b$.

### Tax, tip and discount

Use one **multiplier**. Adding $p\\%$ multiplies by $1 + \\frac{p}{100}$. Taking off $p\\%$ multiplies by $1 - \\frac{p}{100}$.

**Worked example.** An 80-dollar coat is 25% off, and a 6% sales tax is charged on the sale price. What is the total?

Sale price: $80 \\times 0.75 = 60$. With tax: $60 \\times 1.06 = 63.60$ dollars.

Check what each percent is taken of. On a 40-dollar bill with 5% tax and a 20% tip on the pre-tax amount, both percents use 40: $40 + 2 + 8 = 50$ dollars.

### Percents of different groups

**Worked example.** A club has 200 members, and 70% are students. In a race, 20% of the students and 50% of the other members ran. What percent of all members ran?

1. Students: $0.70 \\times 200 = 140$. Runners: $0.20 \\times 140 = 28$.
2. Others: $200 - 140 = 60$. Runners: $0.50 \\times 60 = 30$.
3. Total: $28 + 30 = 58$ of 200, which is **29%**.

> Trap: adding the percents (70%) or averaging them (35%). The groups differ in size, so find the actual counts.`
    },
    {
      id: 'nfp3-q1',
      type: 'quiz' as const,
      question: `A soccer team won 21 of the 28 games it played and lost the rest. What percent of its games did the team win?`,
      options: [`7%`, `25%`, `33%`, `75%`],
      correctAnswer: 3,
      explanation: `Part over whole: $\\frac{21}{28} = 0.75 = 75\\%$. 25% is the share of games lost, $\\frac{7}{28}$. 33% compares the 7 losses with the 21 wins instead of with all 28 games, and 7% treats the number of losses as a percent.`
    },
    {
      id: 'nfp3-q2',
      type: 'quiz' as const,
      question: `45 is 60% of what number?`,
      options: [`105`, `75`, `27`, `18`],
      correctAnswer: 1,
      explanation: `Translate: $45 = 0.60x$, so $x = 45 \\div 0.60 = 75$. Check: 60% of 75 is 45. 27 is 60% of 45, which multiplies when the whole is the unknown. 18 is 40% of 45, and 105 adds 45 and 60.`
    },
    {
      id: 'nfp3-change',
      type: 'text' as const,
      content: `### Percent change

$\\text{percent change} = \\dfrac{\\text{new} - \\text{old}}{\\text{old}} \\times 100\\%$

Always divide by the **original** value, the one you start from.

**Worked example.** A price rises from 60 dollars to 75 dollars. The change is 15, and $\\frac{15}{60} = 25\\%$, a 25% increase. Going back from 75 to 60, the same 15 dollars is $\\frac{15}{75} = 20\\%$, a 20% decrease.

The base changed, so the percent changed. In the same way, if $x$ is 25% greater than $y$, then $y$ is 20% less than $x$. Pick $y = 100$ to see it: $x = 125$, and $\\frac{25}{125} = 20\\%$.

### Successive percents

Percent changes made one after another **multiply**. They never add.

**Worked example.** A stock price rises 20% and then falls 20%. The final price is what percent of the starting price?

$1.20 \\times 0.80 = 0.96$, so the final price is **96%** of the start, a 4% loss.

> Trap: saying that up 20% and down 20% cancel, or that 30% off then 10% off is 40% off. The second percent is taken of a new amount: $0.70 \\times 0.90 = 0.63$, which is 37% off.

### Working back to the original

**Worked example.** After a 15% discount, a bike costs 340 dollars. What was the original price?

The sale price is 85% of the original: $0.85x = 340$, so $x = 340 \\div 0.85 = 400$ dollars.

> Trap: adding 15% of 340 to get 391. The discount was 15% of the original price, not of the sale price. To undo a percent change, **divide by the multiplier**.`
    },
    {
      id: 'nfp3-q3',
      type: 'quiz' as const,
      question: `The monthly rent for an apartment increased from 800 dollars to 920 dollars. By what percent did the rent increase?`,
      options: [`120%`, `115%`, `15%`, `13%`],
      correctAnswer: 2,
      explanation: `The change is 120 dollars and the original rent is 800 dollars: $\\frac{120}{800} = 0.15 = 15\\%$. 13% divides by the new rent, 920. 115% is the new rent as a percent of the old rent, and 120% treats the dollar change as a percent.`
    },
    {
      id: 'nfp3-q4',
      type: 'quiz' as const,
      question: `A phone priced at 500 dollars is marked down 20%. A week later, the reduced price is marked down another 10%. What is the final price, in dollars?`,
      options: [`350`, `360`, `390`, `400`],
      correctAnswer: 1,
      explanation: `Multiply the two multipliers: $500 \\times 0.80 \\times 0.90 = 360$ dollars. 350 adds the percents and takes 30% off at once, but the 10% applies to the reduced price of 400. 400 stops after the first markdown, and 390 takes the second 10% of the 100-dollar discount instead of the 400-dollar price.`
    },
  ]
}
