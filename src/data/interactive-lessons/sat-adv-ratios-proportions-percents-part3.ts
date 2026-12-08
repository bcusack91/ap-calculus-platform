export const lessonData = {
  topicSlug: 'sat-ratios-proportions-percents-advanced',
  sections: [
    {
      id: 'advrpp3-drill-intro',
      type: 'text' as const,
      content: `# Ratios, Proportions & Percents: Timed Drill

**Part 3 of 3 — Four Questions at Full Difficulty**

Allow about **90 seconds per question**. For each one: spend the first $15$ seconds writing the chain (the multipliers, or the conversions with units), enter it as one calculator expression, and use the last $20$ seconds on the ask. Is it a cost or a quantity, a percent or a dollar amount, a total or a difference, hours or minutes?

If a number in the stem is not needed, leave it out. Hard items sometimes include one.`
    },
    {
      id: 'advrpp3-q5',
      type: 'quiz' as const,
      question: `After a $25$ percent markdown, a coat is priced at $\\$240$. A loyalty card takes an additional $5$ percent off that marked-down price, and an $8$ percent sales tax is then applied to the cardholder's price. What does the cardholder pay?`,
      options: ['$\\$181.44$', '$\\$228.00$', '$\\$246.24$', '$\\$320.00$'],
      correctAnswer: 2,
      explanation: `The $\\$240$ price already includes the markdown, so work forward from it: $240 \\times 0.95 = 228$, and $228 \\times 1.08 = 246.24$ dollars. $\\$228.00$ is the cardholder's price before tax. $\\$320.00$ is the coat's original price, $240 \\div 0.75$, which the question does not ask for. $\\$181.44$ takes $30$ percent off the $\\$240$, applying the markdown a second time.`
    },
    {
      id: 'advrpp3-q6',
      type: 'quiz' as const,
      question: `At a college, $30$ percent of the students live on campus. Of the students who live on campus, $40$ percent have a meal plan, and of the students who live off campus, $10$ percent have a meal plan. If $475$ students have a meal plan, how many students attend the college?`,
      options: ['$950$', '$1{,}900$', '$2{,}500$', '$11{,}875$'],
      correctAnswer: 2,
      explanation: `Meal-plan students are $0.30 \\times 0.40 + 0.70 \\times 0.10 = 0.12 + 0.07 = 0.19$ of the college, so there are $475 \\div 0.19 = 2{,}500$ students. (Check: $750$ on campus give $300$, and $1{,}750$ off campus give $175$.) $950$ adds the two percents to $50$ percent, and $1{,}900$ averages them to $25$ percent; neither weights the percents by group size. $11{,}875$ multiplies them to $4$ percent.`
    },
    {
      id: 'advrpp3-q7',
      type: 'quiz' as const,
      question: `On a map, $5$ centimeters represents $12$ kilometers, and a ferry route is $8$ centimeters long on the map. The ferry usually averages $16$ kilometers per hour, but in fog its average speed is reduced by $25$ percent. In fog, how long is the crossing, in minutes?`,
      options: ['$1.6$', '$57.6$', '$72$', '$96$'],
      correctAnswer: 3,
      explanation: `Route: $\\frac{8}{5} \\times 12 = 19.2$ kilometers. Speed in fog: $16 \\times 0.75 = 12$ kilometers per hour. Time: $19.2 \\div 12 = 1.6$ hours $= 96$ minutes. $1.6$ is the time in hours, not minutes. $72$ is the time at the usual speed, and $57.6$ increases the speed by $25$ percent instead of reducing it.`
    },
    {
      id: 'advrpp3-q8',
      type: 'quiz' as const,
      question: `A cleaning crew mixes concentrate and water in the ratio $2 : 13$ by volume. The crew mixes $45$ liters of the solution each day for $20$ days. The concentrate costs $\\$8.50$ per liter. What is the total cost of the concentrate?`,
      options: ['$\\$1{,}020.00$', '$\\$1{,}176.92$', '$\\$6{,}630.00$', '$\\$7{,}650.00$'],
      correctAnswer: 0,
      explanation: `The ratio has $15$ parts, so each day uses $\\frac{2}{15} \\times 45 = 6$ liters of concentrate, and $20$ days use $120$ liters. Cost: $120 \\times 8.50 = 1{,}020$ dollars. $\\$1{,}176.92$ takes $\\frac{2}{13}$ of the solution, treating a part-to-part ratio as a share of the total. $\\$7{,}650.00$ prices all $900$ liters, and $\\$6{,}630.00$ prices the water's share.`
    }
  ]
};
