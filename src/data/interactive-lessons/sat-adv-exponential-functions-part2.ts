export const lessonData = {
  topicSlug: 'sat-exponential-functions-advanced',
  sections: [
    {
      id: 'ea2-traps',
      type: 'text' as const,
      content: `# Exponential Functions: Traps & Speed

**Part 2 of 3 — Distractor Autopsy and Faster Routes**

The longest hard items set two models side by side. The arithmetic is routine. The wrong answers are the numbers you compute on the way.

### Archetype 5: Two Models, One Question

Write both models, evaluate both at the same time, label each result, then reread the last sentence. It asks for a value, a difference, an amount earned or lost, or a time. The other three are among the choices.

### Comparison Example 1: Fixed Amount Against Fixed Percent

**Two salaries start at $50{,}000$ dollars. Offer A adds $2{,}500$ dollars each year. Offer B adds $4\\%$ each year. After $10$ years, how much greater is A's salary?**

A: $50{,}000 + 10(2{,}500) = 75{,}000$. B: $50{,}000(1.04)^{10} \\approx 74{,}012$. Difference: about $988$ dollars.

**Planted choices:** $74{,}012$ and $75{,}000$ are the two salaries. $5{,}000$ uses simple growth for B ($50{,}000 \\times 1.40 = 70{,}000$). Do not assume the percent model is ahead: over a short span the fixed amount often is.

### Comparison Example 2: When Does One Pass the Other?

**Club A has $900$ members and adds $50$ each year. Club B has $400$ and grows $20\\%$ each year. Counting now as year $0$, in which year does B first exceed A?**

| Year | $5$ | $6$ | $7$ |
|------|-----|-----|-----|
| A: $900 + 50n$ | $1{,}150$ | $1{,}200$ | $1{,}250$ |
| B: $400(1.2)^{n}$ | $995.3$ | $1{,}194.4$ | $1{,}433.3$ |

In year $6$, B is still $5.6$ behind. The answer is year $7$.

**Planted choices:** $6$ is the near miss, chosen by anyone who rounds $1{,}194.4$ up to "about $1{,}200$." $8$ starts the count at year $1$. Carry one decimal place and compare exact values.

### Comparison Example 3: Two Exponentials

**Lake P has $5{,}000$ fish, falling $10\\%$ a year. Lake Q has $3{,}000$, rising $10\\%$ a year. After $4$ years, about how many more fish does Q have?**

P: $5{,}000(0.9)^{4} = 3{,}280.5$. Q: $3{,}000(1.1)^{4} = 4{,}392.3$. Difference: about $1{,}112$.

**Planted choices:** $1{,}200$ uses simple change ($3{,}000$ and $4{,}200$). $2{,}000$ is today's gap. Each model gets its own factor and its own power; a percent is never applied to the difference.

### Comparison Example 4: Earned, Not Ending

**$2{,}000$ dollars is deposited for $3$ years. Account X multiplies the balance by $1.06$ each year. Account Y multiplies it by $1.015$ each quarter. To the nearest dollar, how much more interest does Y earn?**

X: $2{,}000(1.06)^{3} \\approx 2{,}382$. Y has $12$ quarters: $2{,}000(1.015)^{12} \\approx 2{,}391$. Interest is balance minus deposit, $382$ and $391$, so Y earns about $9$ dollars more.

**Planted choices:** $382$ and $391$ are each account's interest. $2{,}391$ is an ending balance. The exponent counts compounding periods, not years.`
    },
    {
      id: 'ea2-q1',
      type: 'quiz' as const,
      question: 'Orchard A yields $800$ crates of fruit this year, and its yield increases by a constant $40$ crates each year. Orchard B yields $600$ crates this year, and its yield increases by $10$ percent each year. To the nearest crate, how much greater is Orchard B\'s yield than Orchard A\'s yield $6$ years from now?',
      options: [
        '$23$',
        '$80$',
        '$1{,}040$',
        '$1{,}063$'
      ],
      correctAnswer: 0,
      explanation: 'Orchard A: $800 + 6(40) = 1{,}040$ crates. Orchard B: $600(1.1)^{6} \\approx 600(1.7716) \\approx 1{,}063$ crates, so B is ahead by about $23$. $1{,}063$ and $1{,}040$ are the two yields themselves, the values computed on the way. $80$ comes from simple growth for B, $600(1.6) = 960$, which is $80$ crates away from A and on the wrong side of it.'
    },
    {
      id: 'ea2-q2',
      type: 'quiz' as const,
      question: 'Library A has $1{,}500$ e-books and adds $200$ e-books each year. Library B has $800$ e-books, and its collection grows by $20$ percent each year. Counting this year as year $0$, in which year does Library B\'s collection first exceed Library A\'s?',
      options: [
        '$3$',
        '$7$',
        '$9$',
        '$8$'
      ],
      correctAnswer: 3,
      explanation: 'In year $7$, A has $1{,}500 + 7(200) = 2{,}900$ and B has $800(1.2)^{7} \\approx 2{,}866.5$, still behind. In year $8$, A has $3{,}100$ and B has about $3{,}439.9$, so year $8$ is the first. $7$ is the near miss, where B trails by about $33$ e-books. $3$ is the first year in which B adds more than $200$ e-books, which compares growth rather than totals, and $9$ starts the count at year $1$.'
    },
    {
      id: 'ea2-speed',
      type: 'text' as const,
      content: `### Archetype 6: One Period's Change, and Totals

A model gives the VALUE at time $t$. Some items ask instead for the change during one named period, or for a total over several periods.

**Worked example.** A fund of $20{,}000$ dollars grows $10\\%$ each year. How much does it gain during the FOURTH year?

The fourth year runs from $t = 3$ to $t = 4$. $V(3) = 20{,}000(1.1)^{3} = 26{,}620$ and $V(4) = 29{,}282$, so the gain is $2{,}662$ dollars. Shortcut: one year's change is the rate times the value at the START of that year, $0.10 \\times 26{,}620$.

**Planted choices:** $2{,}000$ is the first year's gain. $29{,}282$ is the value at $t = 4$. $9{,}282$ is the total gain over all four years.

### Totals Example: Add the Terms

**An exhibit draws $2{,}000$ visitors in its first week, and each week after that draws $10\\%$ fewer than the week before. How many visitors in the first three weeks in total?**

The first week is the term with exponent $0$: $2{,}000 + 1{,}800 + 1{,}620 = 5{,}420$. With three or four terms, list them and add.

**Planted choices:** $1{,}620$ is the third week alone. $3{,}800$ stops after two terms. $4{,}878$ starts at $1{,}800$, as if the first week had already shrunk. $6{,}000$ ignores the decline.

### The Standard Distractors

1. **The complement.** The share remaining where the decrease was asked.
2. **The linear figure.** A percent multiplied or divided by the number of periods. It overstates a compound loss and understates a compound gain.
3. **The conversion run backward.** A power where a root was needed, or $3m$ where $\\frac{m}{3}$ was needed.
4. **Off by one period.** The last period before the crossing, or the one after it.
5. **The intermediate.** A count of periods, one model's value, the starting amount.

### Speed Techniques

- **Cancel first.** Ratios and "how many times" questions never need the starting value.
- **Count the gap.** Step from the known measurement straight to the asked time, without going through time $0$.
- **Estimate the direction.** Place the answer above or below the linear figure before computing. That usually removes two choices.
- **Graph thresholds.** Graph both sides, read the crossing, then test the whole number on each side.`
    },
    {
      id: 'ea2-q3',
      type: 'quiz' as const,
      question: 'A camera drone bought for $1{,}600$ dollars loses $25$ percent of its value each year, so its value after $t$ years is $V(t) = 1{,}600(0.75)^{t}$ dollars. How many dollars of value does the drone lose during its second year of use?',
      options: [
        '$300$',
        '$400$',
        '$700$',
        '$900$'
      ],
      correctAnswer: 0,
      explanation: 'The second year runs from $t = 1$ to $t = 2$: $V(1) = 1{,}200$ and $V(2) = 1{,}200(0.75) = 900$, so the loss is $300$ dollars, which is $25$ percent of the value at the start of that year. $400$ is $25$ percent of the original price, the loss during the first year. $900$ is the value at $t = 2$, and $700$ is the total loss over both years.'
    },
    {
      id: 'ea2-q4',
      type: 'quiz' as const,
      question: 'A streamer gains $400$ new followers in the first month of a channel. In each month after that, the streamer gains $50$ percent more new followers than in the month before. How many new followers does the streamer gain in total over the first four months?',
      options: [
        '$1{,}350$',
        '$1{,}900$',
        '$4{,}875$',
        '$3{,}250$'
      ],
      correctAnswer: 3,
      explanation: 'The monthly gains are $400$, $600$, $900$ and $1{,}350$, and their total is $3{,}250$. $1{,}350$ is the fourth month alone, and $1{,}900$ is the total after only three months. $4{,}875$ is $600 + 900 + 1{,}350 + 2{,}025$, which applies the increase to the first month as well and so shifts every term by one.'
    }
  ]
};
