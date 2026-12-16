export const lessonData = {
  topicSlug: 'act-counting-probability-foundations-act',
  sections: [
    {
      id: 'cprf1-fraction',
      type: 'text' as const,
      content: `# Counting & Probability: Foundations

**Part 1 of 2 — Probability Is a Fraction**

### What probability means

**Probability** tells how likely something is. It is a number from 0 to 1. A probability of 0 means it cannot happen, and 1 means it is certain. An **outcome** is one possible result. When every outcome is equally likely:

$P = \\frac{\\text{outcomes you want}}{\\text{all outcomes}}$

**Worked example.** A fair six-sided die is rolled. What is the probability of rolling a number less than 3?

- **Step 1.** All outcomes: 1, 2, 3, 4, 5, 6. That is 6.
- **Step 2.** Outcomes we want: 1 and 2. That is 2. The 3 is not less than 3.
- **Step 3.** $P = \\frac{2}{6} = \\frac{1}{3}$.

### "Not": use everything else

The chance that something does **not** happen is 1 minus the chance that it does.

**Worked example.** A box holds 7 red pens, 4 blue pens, and 9 black pens. One pen is picked at random. What is the probability that it is not blue?

- **Step 1.** Total: $7 + 4 + 9 = 20$ pens.
- **Step 2.** Not blue: $7 + 9 = 16$ pens.
- **Step 3.** $P = \\frac{16}{20} = \\frac{4}{5}$. Check: $1 - \\frac{4}{20} = \\frac{16}{20}$.

**Trap.** The bottom number is always the **whole** group. Writing $\\frac{4}{16}$ compares blue pens to the other pens.

### "One of the ..." shrinks the group

Sometimes the pick comes from only part of the group: "one of the seniors is chosen." Then the bottom number is the size of that smaller group. In a table, use that group's total. If no group is named, use the grand total.

**Worked example.** A team has 30 players. Of them, 12 are seniors, and 3 of the seniors are goalies. One senior is chosen. The chance of a goalie is $\\frac{3}{12} = \\frac{1}{4}$, not $\\frac{3}{30}$.

### Expected counts

To predict how many times something will happen, multiply the number of tries by the probability.

**Worked example.** A spinner has 5 equal parts, and 2 are green. In 60 spins, how many greens are expected? $60 \\times \\frac{2}{5} = 24$.

### Probability with areas

If a point lands at a random spot on a shape, compare **areas**: the target's area over the whole area. A rectangle's area is length times width.

**Worked example.** A board is 6 feet by 5 feet, so its area is 30. A 2-by-3 patch has area 6. The chance of landing in the patch is $\\frac{6}{30} = \\frac{1}{5}$.`,
    },
    {
      id: 'cprf1-q1',
      type: 'quiz' as const,
      question: `A spinner has 12 equal sections numbered 1 through 12. It is spun once. What is the probability that it does NOT land on a multiple of 4?`,
      options: [`$\\frac{1}{4}$`, `$\\frac{1}{3}$`, `$\\frac{3}{4}$`, `$\\frac{5}{6}$`],
      correctAnswer: 2,
      explanation: `The multiples of 4 are 4, 8, and 12, so 9 of the 12 sections are not multiples of 4, and $\\frac{9}{12} = \\frac{3}{4}$. The value $\\frac{1}{4}$ is the chance of landing on a multiple of 4, the opposite event. $\\frac{1}{3}$ puts the 9 other sections on the bottom instead of all 12, and $\\frac{5}{6}$ forgets that 12 is a multiple of 4.`,
    },
    {
      id: 'cprf1-q2',
      type: 'quiz' as const,
      question: `A school orchestra has 45 members. Of them, 24 play string instruments, and 9 of the string players are seniors. One of the string players is chosen at random. What is the probability that this player is a senior?`,
      options: [`$\\frac{1}{5}$`, `$\\frac{3}{8}$`, `$\\frac{3}{5}$`, `$\\frac{5}{8}$`],
      correctAnswer: 1,
      explanation: `The pick is made from the 24 string players only, and 9 of them are seniors: $\\frac{9}{24} = \\frac{3}{8}$. $\\frac{1}{5} = \\frac{9}{45}$ uses the whole orchestra as the bottom number. $\\frac{5}{8}$ is the chance that the string player is not a senior, and $\\frac{3}{5} = \\frac{9}{15}$ compares seniors to non-seniors.`,
    },
    {
      id: 'cprf1-q3',
      type: 'quiz' as const,
      question: `A factory finds that 4% of its light bulbs are faulty. In a shipment of 250 bulbs, how many bulbs are expected to be faulty?`,
      options: [`240`, `62.5`, `10`, `4`],
      correctAnswer: 2,
      explanation: `Multiply the number of bulbs by the probability: $250 \\times 0.04 = 10$. The value 4 is the percent, not a count of bulbs, and 62.5 divides 250 by 4 instead of multiplying by 0.04. The value 240 is the number of bulbs expected to work.`,
    },
    {
      id: 'cprf1-q4',
      type: 'quiz' as const,
      question: `A rectangular field is 20 meters long and 15 meters wide. A square sandbox with sides of 5 meters sits inside the field. A ball lands at a random spot in the field. What is the probability that it lands in the sandbox?`,
      options: [`$\\frac{1}{12}$`, `$\\frac{1}{4}$`, `$\\frac{2}{7}$`, `$\\frac{1}{3}$`],
      correctAnswer: 0,
      explanation: `Compare areas: the sandbox is $5 \\times 5 = 25$ square meters and the field is $20 \\times 15 = 300$, so the probability is $\\frac{25}{300} = \\frac{1}{12}$. $\\frac{1}{4}$ and $\\frac{1}{3}$ compare a side of the sandbox to a side of the field. $\\frac{2}{7}$ compares perimeters, 20 meters to 70 meters.`,
    },
    {
      id: 'cprf1-q5',
      type: 'quiz' as const,
      question: `The table shows how 120 visitors traveled to a museum.

| | Bus | Car | Walk | Total |
|---|---|---|---|---|
| Adults | 14 | 36 | 10 | 60 |
| Children | 22 | 30 | 8 | 60 |

One of the children is chosen at random. What is the probability that the child came by car?`,
      options: [`$\\frac{1}{4}$`, `$\\frac{5}{11}$`, `$\\frac{1}{2}$`, `$\\frac{11}{20}$`],
      correctAnswer: 2,
      explanation: `The pick comes only from the children, so the bottom number is 60. Of them, 30 came by car: $\\frac{30}{60} = \\frac{1}{2}$. Dividing by all 120 visitors gives $\\frac{1}{4}$, and dividing by the 66 people who came by car gives $\\frac{5}{11}$. Counting everyone who came by car, $\\frac{66}{120}$, gives $\\frac{11}{20}$.`,
    },
  ],
}
