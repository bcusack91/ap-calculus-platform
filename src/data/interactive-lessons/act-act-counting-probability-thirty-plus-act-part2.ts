export const lessonData = {
  topicSlug: 'act-counting-probability-thirty-plus-act',
  sections: [
    {
      id: 'cprt2-overlap',
      type: 'text' as const,
      content: `# Counting & Probability: 30+

**Part 2 of 3 — Overlaps, Cases, and Complements**

Reminder: $P(A \\text{ or } B) = P(A) + P(B) - P(A \\text{ and } B)$.

### Multiples: the overlap uses the LCM

"A multiple of 4 or a multiple of 6" overlaps on the common multiples, and those are the multiples of the **least common multiple**, not of the product.

**Worked example.** An integer from 1 to 100 is chosen at random. What is the probability that it is a multiple of 4 or a multiple of 6?

- Multiples of 4: 25. Multiples of 6: 16.
- Both: multiples of 12, which number 8.
- $P = \\frac{25 + 16 - 8}{100} = \\frac{33}{100}$.

**Traps.** Using multiples of 24 (only 4 of them) gives $\\frac{37}{100}$. Skipping the overlap gives $\\frac{41}{100}$.

### Venn diagrams run backward

Hard Venn items give the two totals and the "neither" count and ask about the overlap or "exactly one." Find the overlap first:

both = (first total + second total) $-$ (everyone $-$ neither)

**Worked example.** Of 50 students, 30 take French, 26 take chemistry, and 6 take neither. One student is chosen at random. What is the probability that the student takes exactly one of the two?

- At least one: $50 - 6 = 44$.
- Both: $30 + 26 - 44 = 12$.
- Exactly one: $44 - 12 = 32$, so $P = \\frac{32}{50} = \\frac{16}{25}$.

**Trap.** $\\frac{44}{50}$ answers "at least one," which still includes the 12 who take both. Check: French only (18) plus chemistry only (14) is 32.`,
    },
    {
      id: 'cprt2-q1',
      type: 'quiz' as const,
      question: `An integer from 1 to 90, inclusive, is chosen at random. What is the probability that it is a multiple of 6 or a multiple of 9?`,
      options: [`$\\frac{1}{18}$`, `$\\frac{2}{9}$`, `$\\frac{4}{15}$`, `$\\frac{5}{18}$`],
      correctAnswer: 1,
      explanation: `There are 15 multiples of 6 and 10 multiples of 9, and the overlap is the 5 multiples of 18, so $\\frac{15 + 10 - 5}{90} = \\frac{20}{90} = \\frac{2}{9}$. Skipping the overlap gives $\\frac{25}{90} = \\frac{5}{18}$. Using multiples of 54 as the overlap removes only 1 number and gives $\\frac{24}{90} = \\frac{4}{15}$, and $\\frac{1}{18}$ counts only the numbers in both groups.`,
    },
    {
      id: 'cprt2-q2',
      type: 'quiz' as const,
      question: `Of the 120 members of a gym, 70 take a yoga class, 55 take a spin class, and 15 take neither. If one member is chosen at random, what is the probability that the member takes exactly one of the two classes?`,
      options: [`$\\frac{1}{6}$`, `$\\frac{5}{12}$`, `$\\frac{17}{24}$`, `$\\frac{7}{8}$`],
      correctAnswer: 2,
      explanation: `At least one class: $120 - 15 = 105$, so both: $70 + 55 - 105 = 20$, and exactly one: $105 - 20 = 85$, giving $\\frac{85}{120} = \\frac{17}{24}$. The value $\\frac{7}{8} = \\frac{105}{120}$ is "at least one," which still includes the 20 who take both. The value $\\frac{1}{6}$ is the chance of both classes, and $\\frac{5}{12}$ counts yoga only.`,
    },
    {
      id: 'cprt2-cases',
      type: 'text' as const,
      content: `### "Exactly one": add every case

List each way the event can happen, find each probability, and add.

**Worked example.** Two independent events have $P(A) = 0.8$ and $P(B) = 0.3$. What is the probability that exactly one happens?

A only: $0.8 \\times 0.7 = 0.56$. B only: $0.2 \\times 0.3 = 0.06$. Total: 0.62.

**Traps.** Stopping at 0.56, or giving $0.8 + 0.3 - 0.24 = 0.86$, which is "at least one" and still includes both.

### "At least one": complement

$P(\\text{at least one}) = 1 - P(\\text{none})$. A shooter hits 30% of shots, independently. In 3 shots, $P(\\text{at least one hit}) = 1 - 0.7^3 = 1 - 0.343 = 0.657$. Adding $0.3$ three times gives 0.9, which counts overlapping outcomes more than once.

### Choosing several at once: use combinations

"Three are chosen at random" is a draw without replacement. Count groups:

$P = \\frac{\\text{(ways to pick the wanted kinds)}}{\\text{(ways to pick any group)}}$

**Worked example.** From 5 boys and 4 girls, 3 students are chosen at random. What is the probability that exactly 2 are girls?

Girls: $\\frac{4 \\times 3}{2} = 6$ pairs. Boys: 5. All groups: $\\frac{9 \\times 8 \\times 7}{6} = 84$. $P = \\frac{6 \\times 5}{84} = \\frac{5}{14}$.

**Trap.** One ordered chain, $\\frac{4}{9} \\times \\frac{3}{8} \\times \\frac{5}{7} = \\frac{5}{42}$, covers only girl, girl, boy. The boy could come first, second, or third, so the chain must be tripled. Combinations avoid that.

"Same color" and "different colors" work the same way: add every color case or order.`,
    },
    {
      id: 'cprt2-q3',
      type: 'quiz' as const,
      question: `A jar holds 7 green marbles and 5 yellow marbles. Three marbles are taken from the jar at random, without replacement. What is the probability that exactly 1 of the 3 marbles is green?`,
      options: [`$\\frac{1}{22}$`, `$\\frac{7}{66}$`, `$\\frac{7}{22}$`, `$\\frac{7}{12}$`],
      correctAnswer: 2,
      explanation: `All groups: $\\frac{12 \\times 11 \\times 10}{6} = 220$. Favorable groups: 7 ways to pick the green marble times $\\frac{5 \\times 4}{2} = 10$ pairs of yellow, or 70, so $P = \\frac{70}{220} = \\frac{7}{22}$. The value $\\frac{7}{66}$ multiplies one order (green, yellow, yellow) and misses the other two orders. $\\frac{1}{22}$ is the chance of no green, and $\\frac{7}{12}$ is the chance for a single marble.`,
    },
    {
      id: 'cprt2-q4',
      type: 'quiz' as const,
      question: `A box holds 6 red cards and 4 white cards. Two cards are drawn at random without replacement. What is the probability that the two cards are different colors?`,
      options: [`$\\frac{8}{15}$`, `$\\frac{12}{25}$`, `$\\frac{7}{15}$`, `$\\frac{4}{15}$`],
      correctAnswer: 0,
      explanation: `Red then white: $\\frac{6}{10} \\times \\frac{4}{9} = \\frac{24}{90}$. White then red: $\\frac{4}{10} \\times \\frac{6}{9} = \\frac{24}{90}$. Add: $\\frac{48}{90} = \\frac{8}{15}$. The value $\\frac{4}{15}$ counts only one order, $\\frac{12}{25}$ puts the first card back, and $\\frac{7}{15}$ is the chance that the colors match.`,
    },
  ],
}
