export const lessonData = {
  topicSlug: 'act-numbers-fractions-percents-thirty-plus-act',
  sections: [
    {
      id: 'nfpt2-chains',
      type: 'text' as const,
      content: `# Numbers, Fractions & Percents: 30+

**Part 2 of 3 — Fraction Chains and Repeating Decimals**

Reminder: "of" means multiply, and dividing by a fraction means multiplying by its reciprocal.

### Fractions of what is left

When each fraction is taken of the **remainder**, multiply the fractions that are left. Never add the fractions that were used.

### Worked hard example

A farmer sells $\\frac{3}{8}$ of a harvest on Monday and $\\frac{2}{5}$ of what remains on Tuesday. Then 450 pounds are left. How many pounds were harvested?

1. After Monday, $\\frac{5}{8}$ remains. Tuesday leaves $\\frac{3}{5}$ of that.
2. $\\frac{5}{8} \\times \\frac{3}{5} = \\frac{3}{8}$ of the harvest is left.
3. $450 \\div \\frac{3}{8} = 450 \\times \\frac{8}{3} = 1{,}200$ pounds.

> Trap: adding $\\frac{3}{8} + \\frac{2}{5} = \\frac{31}{40}$, which leaves $\\frac{9}{40}$ and gives 2,000.

If a fixed amount is spent in the middle of the chain, **work backward**: undo the last step first. Undo "spent $\\frac{3}{4}$ of the rest" by dividing by $\\frac{1}{4}$, and undo "spent 60 dollars" by adding 60.

### A change in fullness

If an amount moves a container from fraction $a$ full to fraction $b$ full, that amount is $|b - a|$ of the capacity.

### Worked hard example

A gas tank is $\\frac{3}{4}$ full. A trip uses 9 gallons, and the tank is then $\\frac{3}{10}$ full. What is its capacity?

1. The 9 gallons are $\\frac{3}{4} - \\frac{3}{10} = \\frac{15}{20} - \\frac{6}{20} = \\frac{9}{20}$ of the tank.
2. Capacity: $9 \\div \\frac{9}{20} = 20$ gallons.

> Trap: treating the 9 gallons as $\\frac{3}{4}$ or $\\frac{3}{10}$ of the tank. Read the last line too: if it asks how much more fits, subtract the current amount from the capacity.`,
    },
    {
      id: 'nfpt2-q1',
      type: 'quiz' as const,
      question: `A club spends $\\frac{1}{5}$ of its budget on a trip. It then spends 60 dollars on a banner, and then $\\frac{3}{4}$ of the money that remains on equipment. It has 150 dollars left. What was the club's budget, in dollars?`,
      options: [`$675$`, `$750$`, `$810$`, `$825$`],
      correctAnswer: 3,
      explanation: `Work backward. Before the equipment, $150 \\div \\frac{1}{4} = 600$ dollars; before the banner, $600 + 60 = 660$; and 660 is $\\frac{4}{5}$ of the budget, so the budget is $660 \\div \\frac{4}{5} = 825$ dollars. $750$ skips the banner entirely, and $675$ subtracts the 60 dollars instead of adding it back. $810$ adds the 60 dollars after undoing the trip, which is the wrong order.`,
    },
    {
      id: 'nfpt2-q2',
      type: 'quiz' as const,
      question: `A water jug is $\\frac{5}{6}$ full. After 4 liters are poured out, it is $\\frac{1}{2}$ full. How many liters must then be added to fill the jug completely?`,
      options: [`$12$`, `$6$`, `$4$`, `$2$`],
      correctAnswer: 1,
      explanation: `The 4 liters are $\\frac{5}{6} - \\frac{1}{2} = \\frac{1}{3}$ of the jug, so it holds 12 liters, and filling it from half full takes $12 - 6 = 6$ liters. $12$ stops at the capacity. $4$ treats the 4 liters as half the jug, and $2$ finds how much would fill it from $\\frac{5}{6}$ full.`,
    },
    {
      id: 'nfpt2-repeat',
      type: 'text' as const,
      content: `### The nth digit, with a digit before the block

Reminder: divide the position by the block length; the **remainder** picks the digit, and remainder 0 means the last digit of the block.

The twist: some decimals have digits **before** the repeating block starts. Subtract those digits from the position first.

### Worked hard example

$\\frac{7}{22} = 0.3181818\\ldots$, where only the block 18 repeats. What is the 40th digit after the decimal point?

1. The first digit, 3, never repeats. The 40th digit is the 39th digit of the repeating part.
2. $39 \\div 2 = 19$ with remainder 1, so it is the 1st digit of 18, which is **1**.

> Trap: $40 \\div 2$ leaves remainder 0, which points to 8. That count forgets the 3 in front.

### A fraction of one equals a fraction of another

If $\\frac{2}{3}$ of $a$ equals $\\frac{4}{5}$ of $b$, then $\\frac{2}{3}a = \\frac{4}{5}b$. Divide both sides by $\\frac{2}{3}$:

$a = \\frac{4}{5} \\times \\frac{3}{2} \\, b = \\frac{6}{5}b$

So $a$ is $\\frac{6}{5}$ of $b$. Check with numbers: if $b = 5$, then $\\frac{4}{5}b = 4$, so $\\frac{2}{3}a = 4$ and $a = 6$.

The same move works with percents. If $30\\%$ of $a$ equals $45\\%$ of $b$, then $a = \\frac{0.45}{0.30}b = 1.5b$, so $a$ is $150\\%$ of $b$.

### Worked hard example

If $\\frac{3}{5}$ of $x$ equals $\\frac{9}{10}$ of $y$, what is $\\frac{y}{x}$?

1. $\\frac{3}{5}x = \\frac{9}{10}y$, so $y = \\frac{3}{5} \\times \\frac{10}{9}x = \\frac{2}{3}x$.
2. $\\frac{y}{x} = \\frac{2}{3}$.

> Trap: flipping the ratio. The number with the **smaller** fraction attached is the **larger** number, so a quick check catches a flip.`,
    },
    {
      id: 'nfpt2-q3',
      type: 'quiz' as const,
      question: `The decimal form of $\\frac{1}{14}$ is $0.0714285714285\\ldots$, where the 0 right after the decimal point appears once and the block 714285 then repeats forever. What is the 60th digit after the decimal point?`,
      options: [`$8$`, `$7$`, `$5$`, `$2$`],
      correctAnswer: 0,
      explanation: `The 60th digit is the 59th digit of the repeating part, and $59 \\div 6 = 9$ with remainder 5, so it is the 5th digit of 714285, which is 8. $5$ divides 60 by 6, forgetting the leading 0, and lands on the last digit of the block. $7$ makes the same slip and then reads remainder 0 as the first digit, and $2$ is off by one in the other direction.`,
    },
    {
      id: 'nfpt2-q4',
      type: 'quiz' as const,
      question: `For positive numbers $m$ and $n$, $\\frac{3}{4}$ of $m$ is equal to $\\frac{5}{8}$ of $n$. The number $m$ is what fraction of $n$?`,
      options: [`$\\frac{6}{5}$`, `$\\frac{5}{6}$`, `$\\frac{15}{32}$`, `$\\frac{1}{8}$`],
      correctAnswer: 1,
      explanation: `From $\\frac{3}{4}m = \\frac{5}{8}n$, $m = \\frac{5}{8} \\times \\frac{4}{3}n = \\frac{5}{6}n$. $\\frac{6}{5}$ flips the ratio and gives $n$ as a fraction of $m$. $\\frac{15}{32}$ multiplies the two fractions, and $\\frac{1}{8}$ subtracts them.`,
    },
  ],
}
