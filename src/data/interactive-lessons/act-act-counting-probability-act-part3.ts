export const actCountProbPart3Data = {
  topicSlug: 'act-counting-probability-act',
  sections: [
    {
      id: 'cpr3-tables',
      type: 'text' as const,
      content: `# Counting & Probability

**Part 3 of 3 — Two-Way Tables, Expected Value & Geometric Probability**

### Reading a two-way table

| | Bus | Car | Total |
|---|---|---|---|
| Grade 9 | 30 | 20 | 50 |
| Grade 10 | 18 | 32 | 50 |
| Total | 48 | 52 | 100 |

The **denominator is the group you are choosing from**.

| Question | Fraction |
|---|---|
| A student is chosen. P(Grade 9 and car) | $\\frac{20}{100}$ |
| A **Grade 9 student** is chosen. P(car) | $\\frac{20}{50}$ |
| A student is chosen. P(Grade 9 or car) | $\\frac{50 + 52 - 20}{100}$ |

### Conditional probability

The third row is **conditional probability**: the condition shrinks the group. Phrases such as "given that" and "of the students who ride the bus" name the new denominator.

**Worked example.** A student who rides the bus is chosen at random. What is the probability that the student is in Grade 10?

Only the 48 bus riders count. Of them, 18 are in Grade 10: $\\frac{18}{48} = \\frac{3}{8}$.

**Trap.** $\\frac{18}{50}$ reverses the condition (the share of Grade 10 students who ride the bus).

To compare groups, compare **rates**, not counts: 60% of Grade 9 rides the bus ($\\frac{30}{50}$) against 36% of Grade 10.

Fill blank cells first: every row and column adds to its total.

### Percents of percents

With no table given, build one from 100 people.

**Worked example.** At a clinic, 40% of the patients are children. A flu shot was given to 50% of the children and 25% of the adults. A patient who got a flu shot is chosen at random. What is the probability that the patient is a child?

Of 100 patients: 40 children and 60 adults. Shots: $0.5 \\times 40 = 20$ children and $0.25 \\times 60 = 15$ adults, 35 in all. Answer: $\\frac{20}{35} = \\frac{4}{7}$.

**Trap.** 50% answers the reverse question.`,
    },
    {
      id: 'cpr3-q1',
      type: 'quiz' as const,
      question: `The table shows the pet and the type of home of 100 pet owners, each of whom owns one pet.

| | Cat | Dog | Total |
|---|---|---|---|
| Apartment | 24 | 16 | 40 |
| House | 21 | 39 | 60 |
| Total | 45 | 55 | 100 |

A cat owner from this group is chosen at random. What is the probability that the owner lives in an apartment?`,
      options: ['$\\frac{3}{5}$', '$\\frac{8}{15}$', '$\\frac{2}{5}$', '$\\frac{6}{25}$'],
      correctAnswer: 1,
      explanation: `The condition "a cat owner" makes the denominator 45. Of those, 24 live in an apartment: $\\frac{24}{45} = \\frac{8}{15}$. $\\frac{3}{5}$ is $\\frac{24}{40}$, the share of apartment owners who have a cat (the reversed condition), and $\\frac{6}{25}$ is $\\frac{24}{100}$, which divides by everyone.`,
    },
    {
      id: 'cpr3-q2',
      type: 'quiz' as const,
      question: `At a factory, machine A makes 60% of the bolts and machine B makes the rest. Of the bolts from machine A, 5% are defective. Of the bolts from machine B, 10% are defective. A defective bolt is chosen at random. What is the probability that it came from machine A?`,
      options: ['$\\frac{3}{100}$', '$\\frac{1}{20}$', '$\\frac{2}{5}$', '$\\frac{3}{7}$'],
      correctAnswer: 3,
      explanation: `Of 100 bolts, machine A makes 60, of which $0.05 \\times 60 = 3$ are defective, and machine B makes 40, of which $0.10 \\times 40 = 4$ are defective. Of the 7 defective bolts, 3 are from machine A: $\\frac{3}{7}$. $\\frac{1}{20}$ is machine A's defect rate, the reverse condition, and $\\frac{3}{100}$ divides by all the bolts instead of the defective ones.`,
    },
    {
      id: 'cpr3-expected',
      type: 'text' as const,
      content: `### Expected value

The **expected value** is the long-run average result. Multiply each value by its probability, then add.

**Worked example.** The table gives the probability of each number of goals a team scores in a game. What is the expected number of goals?

| Goals | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Probability | 0.2 | 0.4 | $p$ | 0.1 |

Probabilities add to 1, so $p = 1 - 0.7 = 0.3$. Then $0(0.2) + 1(0.4) + 2(0.3) + 3(0.1) = 1.3$.

**Trap.** 1.5 is the plain average of 0, 1, 2, and 3. If the expected value is given and a value is missing, write the same sum and solve.

### Games and expected counts

**Games.** Expected net gain = expected winnings minus cost. A game costs 2 dollars and pays 10 dollars with probability $\\frac{1}{8}$: $10 \\times \\frac{1}{8} - 2 = -0.75$ dollars.

**Expected counts.** For $n$ tries with success probability $p$, expect $n \\times p$ successes: a 5% defect rate in 300 parts gives $300 \\times 0.05 = 15$ defective parts.

### Geometric probability

When a point is chosen at random in a region,

$P = \\frac{\\text{area of the target}}{\\text{area of the whole region}}$

On a line segment, use lengths in place of areas.

**Worked example.** A circular target has a radius of 10 inches. Its bullseye is a circle of radius 2 inches with the same center. A dart lands at a random point on the target. What is the probability that it lands in the bullseye?

$\\frac{\\pi(2)^2}{\\pi(10)^2} = \\frac{4}{100} = \\frac{1}{25}$

**Trap.** $\\frac{2}{10} = \\frac{1}{5}$ compares radii. Area grows with the **square** of the radius.

For a ring, subtract the inner circle's area from the outer circle's area.`,
    },
    {
      id: 'cpr3-q3',
      type: 'quiz' as const,
      question: `A raffle sells 400 tickets for 5 dollars each. One ticket wins 800 dollars, four tickets win 100 dollars each, and the rest win nothing. What is the expected net gain for a person who buys one ticket?`,
      options: ['$-4.75$ dollars', '$-3$ dollars', '$-2$ dollars', '$3$ dollars'],
      correctAnswer: 2,
      explanation: `Expected winnings: $800 \\times \\frac{1}{400} + 100 \\times \\frac{4}{400} = 2 + 1 = 3$ dollars. Subtract the 5-dollar cost: $3 - 5 = -2$ dollars. $3$ dollars forgets the ticket price, and $-3$ dollars counts only the 800-dollar prize.`,
    },
    {
      id: 'cpr3-q4',
      type: 'quiz' as const,
      question: `A rectangular garden is 12 meters long and 10 meters wide. A square pond with sides of 4 meters lies entirely inside the garden. A seed falls at a random point in the garden. What is the probability that it falls in the pond?`,
      options: ['$\\frac{2}{15}$', '$\\frac{2}{11}$', '$\\frac{1}{3}$', '$\\frac{13}{15}$'],
      correctAnswer: 0,
      explanation: `Compare areas: the pond is $4 \\times 4 = 16$ square meters and the garden is $12 \\times 10 = 120$, so the probability is $\\frac{16}{120} = \\frac{2}{15}$. $\\frac{1}{3}$ compares the side lengths 4 and 12 instead of areas, and $\\frac{13}{15}$ is the probability of missing the pond.`,
    },
  ],
}
