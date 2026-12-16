export const lessonData = {
  topicSlug: 'act-counting-probability-thirty-plus-act',
  sections: [
    {
      id: 'cprt3-reverse',
      type: 'text' as const,
      content: `# Counting & Probability: 30+

**Part 3 of 3 — Reversed Conditions, Expected Value Backward, Geometric Twists**

Reminder: in a conditional probability, the condition names the denominator.

### The reversed condition

The hardest table questions give no table. They give percents within groups, then ask about the reverse direction. Build a table from **1,000**.

**Worked example.** Of the parts a plant makes, 5% are defective. A scanner flags 90% of defective parts and 10% of good parts. A flagged part is chosen at random. What is the probability that it is defective?

- Of 1,000 parts: 50 defective, 950 good.
- Flagged: $0.9 \\times 50 = 45$ defective and $0.1 \\times 950 = 95$ good, 140 in all.
- $P(\\text{defective} \\mid \\text{flagged}) = \\frac{45}{140} = \\frac{9}{28}$, about 32%.

**Trap.** 90% is P(flagged given defective), the reverse. $\\frac{45}{1000}$ is P(defective and flagged), which divides by everyone.

### Expected value backward

When the expected value is given and a payout or probability is missing, write the full sum and solve. Find any missing probability first: the probabilities add to 1.

**Worked example.** A spinner pays 1, 4, or $x$ points with probabilities 0.5, 0.3, and the rest. The expected payout is 3.2 points. Find $x$.

- The last probability is $1 - 0.8 = 0.2$.
- $1(0.5) + 4(0.3) + 0.2x = 3.2$, so $1.7 + 0.2x = 3.2$ and $0.2x = 1.5$.
- $x = 7.5$.

**Traps.** Stopping at $0.2x = 1.5$ and answering 1.5. Setting the plain average $\\frac{1 + 4 + x}{3}$ equal to 3.2, which gives 4.6. Setting $0.2x = 3.2$, which ignores the other payouts.

For a game with a cost, net gain = expected winnings $-$ cost.`,
    },
    {
      id: 'cprt3-q1',
      type: 'quiz' as const,
      question: `At a high school, 60% of the students ride the bus. Of the bus riders, 25% were late at least once last month. Of the students who do not ride the bus, 10% were late at least once last month. A student who was late at least once last month is chosen at random. What is the probability that the student rides the bus?`,
      options: [`$\\frac{15}{19}$`, `$\\frac{3}{5}$`, `$\\frac{1}{4}$`, `$\\frac{3}{20}$`],
      correctAnswer: 0,
      explanation: `Of 1,000 students, 600 ride the bus and 150 of them were late; of the 400 others, 40 were late. So 190 were late and $\\frac{150}{190} = \\frac{15}{19}$. The value $\\frac{1}{4}$ is the reverse condition, P(late given bus rider), and $\\frac{3}{20} = \\frac{150}{1000}$ is P(bus rider and late). The value $\\frac{3}{5}$ is the bus share of all students, which ignores the condition.`,
    },
    {
      id: 'cprt3-q2',
      type: 'quiz' as const,
      question: `A card game pays 0, 5, 10, or $x$ points. The probabilities of the first three payouts are 0.5, 0.25, and 0.15, respectively, and $x$ points is paid the rest of the time. If the expected payout of one game is 4.5 points, what is the value of $x$?`,
      options: [`1.75`, `3`, `17.5`, `45`],
      correctAnswer: 2,
      explanation: `The last probability is $1 - 0.9 = 0.1$, so $0(0.5) + 5(0.25) + 10(0.15) + 0.1x = 4.5$, which gives $2.75 + 0.1x = 4.5$, $0.1x = 1.75$, and $x = 17.5$. The value 1.75 stops before dividing by 0.1. The value 3 makes the plain average of the four payouts equal 4.5, and 45 sets $0.1x = 4.5$, ignoring the other payouts.`,
    },
    {
      id: 'cprt3-geometry',
      type: 'text' as const,
      content: `### Rings

For a region between two circles with the same center, subtract the inner area from the outer area. Areas grow with the **square** of the radius, so widths mislead.

**Worked example.** A target is made of circles with radii 2, 4, and 5 inches that share a center. A dart lands at a random point on the target. What is the probability that it lands in the middle ring, between the 2-inch and 4-inch circles?

$\\frac{\\pi(4)^2 - \\pi(2)^2}{\\pi(5)^2} = \\frac{16 - 4}{25} = \\frac{12}{25}$

**Traps.** $\\frac{2}{5}$ compares the ring's width to the radius. $\\frac{16}{25}$ forgets to remove the center circle.

### Shapes inside shapes

The link between the two shapes is a shared length:

- Circle inside a square, touching all four sides: the diameter equals the side.
- Square or rectangle inside a circle, corners on the circle: the **diagonal** equals the diameter.

**Worked example.** A rectangle 8 cm by 6 cm has all four corners on a circle. A point inside the circle is chosen at random. What is the probability that it is inside the rectangle?

The diagonal is $\\sqrt{8^2 + 6^2} = 10$, so the radius is 5 and the circle's area is $25\\pi \\approx 78.5$. $P = \\frac{48}{78.5} \\approx 0.61$.

**Trap.** Taking 8, the longer side, as the diameter gives a circle that the rectangle does not fit inside. A square with diagonal $d$ has area $\\frac{d^2}{2}$.

### Segments with an edge

A point on a segment from 0 to 10 lands within 3 units of 1. The interval is from 0 to 4, not from $-2$ to 4, since the segment ends at 0. $P = \\frac{4}{10}$.`,
    },
    {
      id: 'cprt3-q3',
      type: 'quiz' as const,
      question: `A circular target is made of three circles that share a center, with radii of 3 inches, 6 inches, and 9 inches. An arrow hits the target at a random point. What is the probability that it hits the outer ring, between the 6-inch circle and the 9-inch circle?`,
      options: [`$\\frac{1}{9}$`, `$\\frac{1}{3}$`, `$\\frac{4}{9}$`, `$\\frac{5}{9}$`],
      correctAnswer: 3,
      explanation: `The outer ring's area is $\\pi(9)^2 - \\pi(6)^2 = 45\\pi$ and the target's is $81\\pi$, so $P = \\frac{45}{81} = \\frac{5}{9}$. The value $\\frac{1}{3}$ compares the ring's 3-inch width to the 9-inch radius, or treats the three regions as equally likely. The value $\\frac{4}{9}$ is the chance of landing inside the 6-inch circle, and $\\frac{1}{9}$ is the chance of the center circle.`,
    },
    {
      id: 'cprt3-q4',
      type: 'quiz' as const,
      question: `A square is drawn inside a circle of radius 4 centimeters so that all four corners of the square lie on the circle. A point inside the circle is chosen at random. Which of the following is closest to the probability that the point is outside the square?`,
      options: [`0.21`, `0.36`, `0.64`, `0.68`],
      correctAnswer: 1,
      explanation: `The square's diagonal is the diameter, 8, so its area is $\\frac{8^2}{2} = 32$. The circle's area is $16\\pi \\approx 50.3$, so $P \\approx \\frac{50.3 - 32}{50.3} \\approx 0.36$. The value 0.64 is the chance of landing inside the square, and 0.68 uses the radius 4 as the square's side. The value 0.21 is the answer for a circle drawn inside a square, the reverse setup.`,
    },
  ],
}
