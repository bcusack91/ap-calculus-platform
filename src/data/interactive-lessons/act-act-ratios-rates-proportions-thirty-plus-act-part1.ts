export const lessonData = {
  topicSlug: 'act-ratios-rates-proportions-thirty-plus-act',
  sections: [
    {
      id: 'rrpt1-changing',
      type: 'text' as const,
      content: `# Ratios, Rates & Proportions: 30+

**Part 1 of 3 — Ratio Twists**

Reminder: $a : b$ means amounts $ak$ and $bk$ for one multiplier $k$, with whole $(a + b)k$.

### Ratios that change

The hard items give an old ratio, a change to one group, and a new ratio. Two reliable methods:

1. **Algebra.** Write the old amounts as $ak$ and $bk$, apply the change to the one group that changed, set the new fraction equal to the new ratio, and cross-multiply.
2. **Anchor the group that stays.** Rescale both ratios so the unchanged group has the same number in each. The change in the other group is then a whole number of parts.

**Anchor example.** Old ratio $5 : 6$, new ratio $3 : 2$, and the second group never changes. Rescale the new ratio to $9 : 6$. The first group went from 5 parts to 9 parts, so the change equals 4 parts.

**Worked example.** A tank holds 50 liters of vinegar and water in the ratio $2 : 3$. How many liters of vinegar must be added so the ratio becomes $4 : 3$?

1. Whole: $5k = 50$, so $k = 10$: 20 liters of vinegar and 30 of water.
2. Water is the anchor. A ratio of $4 : 3$ with 30 liters of water needs 40 liters of vinegar.
3. Add $40 - 20 = 20$ liters. Algebra agrees: $\\frac{20 + x}{30} = \\frac{4}{3}$ gives $x = 20$.

> **Traps:** reporting the new amount (40) instead of the amount added; holding the old **total** fixed when the change makes it grow or shrink; applying the change to both groups.

When the choices are counts, backsolving is fast: build the old groups from a choice, apply the change, and test the new ratio.`
    },
    {
      id: 'rrpt1-q1',
      type: 'quiz' as const,
      question: `In an orchestra, the ratio of string players to wind players is $5 : 3$. After 4 wind players leave and no one joins, the ratio of string players to wind players is $2 : 1$. How many wind players were in the orchestra before the 4 left?`,
      options: [`64`, `40`, `24`, `20`],
      correctAnswer: 2,
      explanation: `Write the groups as $5k$ and $3k$. Then $\\frac{5k}{3k - 4} = \\frac{2}{1}$ gives $5k = 6k - 8$, so $k = 8$ and there were $3 \\times 8 = 24$ wind players (check: $\\frac{40}{20} = 2$). 20 is the number of wind players after the 4 left, and 40 is the number of string players. 64 is the whole orchestra before anyone left.`
    },
    {
      id: 'rrpt1-q2',
      type: 'quiz' as const,
      question: `A 24-cup batch of syrup is sugar and water in the ratio $1 : 3$. The syrup is boiled, and only water boils off. How many cups of water must boil off for the ratio of sugar to water to become $1 : 2$?`,
      options: [`2`, `6`, `12`, `18`],
      correctAnswer: 1,
      explanation: `The whole is $4k = 24$, so there are 6 cups of sugar and 18 cups of water. Sugar is the anchor, so a $1 : 2$ ratio needs 12 cups of water, and $18 - 12 = 6$ cups must boil off. 12 is the new amount of water and 18 is the old amount. 2 holds the total at 24 and splits it $1 : 2$, but the total shrinks as water boils off.`
    },
    {
      id: 'rrpt1-linked',
      type: 'text' as const,
      content: `### Linking two ratios

Given $a : b$ and $b : c$, the two $b$ numbers stand for different-sized parts until you make them match. Scale both ratios so $b$ becomes the least common multiple of its two values, then read $a : b : c$.

**Worked example.** In a bag, red to blue marbles is $3 : 4$ and blue to green is $6 : 5$. The bag holds 93 marbles. How many are green?

1. Make blue match: the least common multiple of 4 and 6 is 12. So red : blue $= 9 : 12$ and blue : green $= 12 : 10$.
2. Combined: red : blue : green $= 9 : 12 : 10$, a whole of $31k$.
3. $31k = 93$, so $k = 3$ and green is $10k = 30$.

> **Trap:** stringing the ratios together as $3 : 4 : 5$. That treats a part of size "4" and a part of size "6" as the same, and here it would make green $\\frac{5}{12}$ of 93, not even a whole number.

### Scale for area and volume

A scale multiplies every **length** by the same factor $s$. An area has two lengths, so it is multiplied by $s^2$. A volume has three, so it is multiplied by $s^3$.

**Worked example.** A floor plan uses 1 inch to represent 8 feet. A room covers 18 square inches on the plan. What is the actual area of the room?

1. One square inch on the plan is 8 feet by 8 feet: 64 square feet.
2. The room is $18 \\times 64 = 1{,}152$ square feet.

Check with a shape: a 3-inch by 6-inch room on the plan is 24 feet by 48 feet, which is 1,152 square feet.

> **Traps:** multiplying by $s$ once (144); multiplying by $2s$ for area or $3s$ for volume instead of squaring or cubing. A model at 1 inch to 5 feet turns each cubic inch into $5^3 = 125$ cubic feet, not 15.`
    },
    {
      id: 'rrpt1-q3',
      type: 'quiz' as const,
      question: `In a parking garage, the ratio of sedans to SUVs is $4 : 3$, and the ratio of SUVs to trucks is $2 : 5$. There are 21 more trucks than sedans in the garage. How many SUVs are in the garage?`,
      options: [`18`, `24`, `45`, `63`],
      correctAnswer: 0,
      explanation: `Make the SUVs match at 6: sedans : SUVs $= 8 : 6$ and SUVs : trucks $= 6 : 15$, so the three groups are $8k$, $6k$ and $15k$. Then $15k - 8k = 7k = 21$, so $k = 3$ and there are 18 SUVs. 24 is the number of sedans and 45 the number of trucks. 63 strings the ratios together as $4 : 3 : 5$ without matching the SUVs, which makes $k = 21$.`
    },
    {
      id: 'rrpt1-q4',
      type: 'quiz' as const,
      question: `A scale model of a storage tank is built so that 1 inch on the model represents 6 feet on the real tank. The model holds 5 cubic inches of water. How many cubic feet of water does the real tank hold?`,
      options: [`30`, `90`, `180`, `1,080`],
      correctAnswer: 3,
      explanation: `Each cubic inch of the model is 6 feet by 6 feet by 6 feet, or 216 cubic feet, so the tank holds $5 \\times 216 = 1{,}080$ cubic feet. 30 multiplies by 6 only once, and 180 multiplies by $6^2 = 36$, the area factor. 90 multiplies by $3 \\times 6$ instead of cubing 6.`
    }
  ]
}
