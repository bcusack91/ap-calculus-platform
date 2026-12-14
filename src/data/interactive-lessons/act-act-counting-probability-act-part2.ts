export const actCountProbPart2Data = {
  topicSlug: 'act-counting-probability-act',
  sections: [
    {
      id: 'cpr2-or',
      type: 'text' as const,
      content: `# Counting & Probability

**Part 2 of 3 — Probability: Not, Or, and And**

### Basic probability

When every outcome is equally likely,

$P(\\text{event}) = \\frac{\\text{favorable outcomes}}{\\text{total outcomes}}$

**Worked example.** A jar holds 6 red, 9 blue, and 5 yellow chips. One chip is drawn at random. What is the probability that it is not blue?

Total: 20. Not blue: $6 + 5 = 11$. Answer: $\\frac{11}{20}$. The **complement rule** gives the same result: $P(\\text{not } A) = 1 - P(A) = 1 - \\frac{9}{20}$.

**Two dice.** Two dice give $6 \\times 6 = 36$ equally likely outcomes. A sum of 5 comes from (1,4), (2,3), (3,2), and (4,1), so $P(\\text{sum of 5}) = \\frac{4}{36} = \\frac{1}{9}$. Note that (1,4) and (4,1) are different outcomes.

### "Or": add, then subtract the overlap

$P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$

**Worked example.** An integer from 1 to 20 is chosen at random. What is the probability that it is a multiple of 2 or a multiple of 5?

Multiples of 2: 10. Multiples of 5: 4. In both (10 and 20): 2. So $\\frac{10 + 4 - 2}{20} = \\frac{12}{20} = \\frac{3}{5}$. The trap, $\\frac{14}{20}$, skips the subtraction.

### Venn diagrams

A Venn diagram is two overlapping circles in a box. Fill it from the **inside out**: the overlap, then each "only" region, then the outside.

**Worked example.** Of 40 campers, 22 swim, 15 hike, and 7 do both. What is the probability that a camper chosen at random does neither?

| Region | Count |
|---|---|
| Both | 7 |
| Swim only | $22 - 7 = 15$ |
| Hike only | $15 - 7 = 8$ |
| Neither | $40 - (15 + 7 + 8) = 10$ |

$P(\\text{neither}) = \\frac{10}{40} = \\frac{1}{4}$. Also, $P(\\text{exactly one activity}) = \\frac{15 + 8}{40} = \\frac{23}{40}$.

**Trap.** $40 - (22 + 15)$ counts the 7 "both" campers twice.`,
    },
    {
      id: 'cpr2-q1',
      type: 'quiz' as const,
      question: `A spinner has 4 equal sections numbered 1, 2, 3, and 4. It is spun twice. What is the probability that the sum of the two numbers is 6?`,
      options: ['$\\frac{3}{8}$', '$\\frac{1}{4}$', '$\\frac{3}{16}$', '$\\frac{1}{8}$'],
      correctAnswer: 2,
      explanation: `Two spins give $4 \\times 4 = 16$ equally likely outcomes. A sum of 6 comes from (2,4), (3,3), and (4,2), so the probability is $\\frac{3}{16}$. $\\frac{1}{8}$ counts (2,4) and (4,2) as one outcome, and $\\frac{3}{8}$ puts the 3 outcomes over 8 instead of 16.`,
    },
    {
      id: 'cpr2-q2',
      type: 'quiz' as const,
      question: `In a survey of 60 shoppers, 30 bought fruit, 24 bought bread, and 10 bought both. If one of the shoppers is chosen at random, what is the probability that the shopper bought neither fruit nor bread?`,
      options: ['$\\frac{11}{15}$', '$\\frac{4}{15}$', '$\\frac{1}{6}$', '$\\frac{1}{10}$'],
      correctAnswer: 1,
      explanation: `Fruit or bread: $30 + 24 - 10 = 44$ shoppers, so $60 - 44 = 16$ bought neither, and $\\frac{16}{60} = \\frac{4}{15}$. $\\frac{1}{10}$ skips the subtraction of the overlap ($60 - 54 = 6$), and $\\frac{11}{15}$ is the probability of buying at least one of the two.`,
    },
    {
      id: 'cpr2-and',
      type: 'text' as const,
      content: `### "And": multiply

Events are **independent** when one does not change the chance of the other: separate spins, separate dice, or draws **with replacement** (the item goes back). Multiply their probabilities.

**Worked example.** A bag holds 3 green and 7 white tiles. A tile is drawn, put back, and a tile is drawn again. What is the probability that both are green?

$\\frac{3}{10} \\times \\frac{3}{10} = \\frac{9}{100}$

### Without replacement

If the first item stays out, the events are **dependent**. Multiply, but update both counts for the second draw.

**Worked example.** Same bag, but the first tile is not put back. What is the probability that both are green?

$\\frac{3}{10} \\times \\frac{2}{9} = \\frac{6}{90} = \\frac{1}{15}$ (2 green tiles remain among 9).

**Trap.** $\\frac{9}{100}$ answers the with-replacement question. Look for "without replacement" or "two are chosen".

### More than one way: add the cases

**Worked example.** Two tiles are drawn from that bag without replacement. What is the probability that exactly one is green?

Green then white: $\\frac{3}{10} \\times \\frac{7}{9} = \\frac{21}{90}$. White then green: $\\frac{7}{10} \\times \\frac{3}{9} = \\frac{21}{90}$. Add: $\\frac{42}{90} = \\frac{7}{15}$.

**Trap.** Stopping at $\\frac{21}{90}$ counts only one order.

### "At least one"

$P(\\text{at least one}) = 1 - P(\\text{none})$

**Worked example.** A player makes 80% of their free throws, and the shots are independent. What is the probability that the player makes at least one of 3 shots?

Miss all three: $0.2 \\times 0.2 \\times 0.2 = 0.008$. At least one: $1 - 0.008 = 0.992$.

**Trap.** Adding $0.8 + 0.8 + 0.8 = 2.4$ gives a "probability" above 1.`,
    },
    {
      id: 'cpr2-q3',
      type: 'quiz' as const,
      question: `A drawer holds 5 black pens and 3 blue pens. Two pens are taken at random, one after the other, without replacement. What is the probability that both pens are black?`,
      options: ['$\\frac{5}{8}$', '$\\frac{4}{7}$', '$\\frac{25}{64}$', '$\\frac{5}{14}$'],
      correctAnswer: 3,
      explanation: `First pen black: $\\frac{5}{8}$. Then 4 black pens remain among 7: $\\frac{4}{7}$. Multiply: $\\frac{20}{56} = \\frac{5}{14}$. $\\frac{25}{64}$ treats the first pen as put back, and $\\frac{5}{8}$ and $\\frac{4}{7}$ are each the probability of only one of the two draws.`,
    },
    {
      id: 'cpr2-q4',
      type: 'quiz' as const,
      question: `On any weekday, the probability that a certain train is late is 0.1, and each day is independent of the others. What is the probability that the train is late on at least one of the next 2 weekdays?`,
      options: ['0.01', '0.19', '0.20', '0.81'],
      correctAnswer: 1,
      explanation: `On time both days: $0.9 \\times 0.9 = 0.81$. Late at least once: $1 - 0.81 = 0.19$. 0.81 stops at the probability of no late days, 0.01 is the probability of being late on both days, and 0.20 adds the two days, which counts the both-late case twice.`,
    },
  ],
}
