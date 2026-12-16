export const lessonData = {
  topicSlug: 'act-ratios-rates-proportions-foundations-act',
  sections: [
    {
      id: 'rrpf2-intro',
      type: 'text' as const,
      content: `# Ratios, Rates & Proportions: Foundations

**Part 2 of 2 — Speed, Units, Work and Variation**

### Distance, rate and time

When something moves at a steady speed, **distance = rate × time**, written $d = rt$. The **rate** is the speed, such as miles per hour. To find the time instead, divide: $t = d \\div r$.

### Worked example 1: minutes and hours

A runner moves at 6 miles per hour for 40 minutes. How far do they run?

- **Step 1.** The speed is per **hour**, so change 40 minutes to hours: $40 \\div 60 = \\frac{2}{3}$ hour.
- **Step 2.** Multiply: $d = 6 \\times \\frac{2}{3} = 4$ miles.

### Changing units

To change a big unit into a small unit, **multiply**. To change a small unit into a big unit, **divide**. Facts to know: 1 foot = 12 inches, 1 yard = 3 feet, 1 hour = 60 minutes. The ACT gives any other fact you need.

### Worked example 2: cutting a rope

A rope 5 feet long is cut into pieces 4 inches long. How many pieces are there?

- **Step 1.** Make the units match: 5 feet is $5 \\times 12 = 60$ inches.
- **Step 2.** Divide: $60 \\div 4 = 15$ pieces.

Dividing 5 by 4 without changing units gives 1.25 pieces, which makes no sense.

### Work rates

If a machine finishes a whole job in 6 hours, it does $\\frac{1}{6}$ of the job each hour. In 4 hours it does $4 \\times \\frac{1}{6} = \\frac{2}{3}$ of the job.

For identical workers, count **worker-hours**. If 2 painters take 9 hours, the job is $2 \\times 9 = 18$ painter-hours. One painter alone needs 18 hours, and 3 painters need $18 \\div 3 = 6$ hours. More workers means less time.

### Direct variation

"$y$ varies directly with $x$" means $y = kx$ for one fixed number $k$. When $x$ doubles, $y$ doubles.

### Worked example 3: finding k

The value of $y$ varies directly with $x$, and $y = 20$ when $x = 4$. What is $y$ when $x = 9$?

- **Step 1.** Put in the pair you know: $20 = k \\times 4$, so $k = 5$.
- **Step 2.** Use $k$: $y = 5 \\times 9 = 45$.

### Inverse variation

"$y$ varies inversely with $x$" means $y = \\frac{k}{x}$, with $x$ on the **bottom**. Now the product $xy$ stays the same, so when $x$ doubles, $y$ is cut in half. If $y = 10$ when $x = 3$, then $k = 3 \\times 10 = 30$, and when $x = 6$, $y = 30 \\div 6 = 5$.

To tell them apart: $y = 7x$ and $y = \\frac{x}{7}$ are direct, $y = \\frac{7}{x}$ is inverse, and $y = x + 7$ is neither.

### The beginner trap: units that do not match

40 minutes is not 40 hours, and 5 feet is not 5 inches. Before you multiply or divide, make the units match.`
    },
    {
      id: 'rrpf2-q1',
      type: 'quiz' as const,
      question: `A cyclist rides at a steady speed of 12 miles per hour for 90 minutes. How many miles does the cyclist ride?`,
      options: [`8`, `13.5`, `18`, `1,080`],
      correctAnswer: 2,
      explanation: `90 minutes is $90 \\div 60 = 1.5$ hours, so the distance is $12 \\times 1.5 = 18$ miles. 1,080 multiplies 12 by 90 without changing minutes to hours. 8 divides the speed by the time, and 13.5 adds 12 and 1.5.`
    },
    {
      id: 'rrpf2-q2',
      type: 'quiz' as const,
      question: `A water jug holds 3 gallons. How many 12-ounce glasses can be filled from a full jug? (1 gallon = 128 ounces)`,
      options: [`0.25`, `32`, `36`, `384`],
      correctAnswer: 1,
      explanation: `Match the units first: 3 gallons is $3 \\times 128 = 384$ ounces, and $384 \\div 12 = 32$ glasses. 384 is the amount of water in ounces, not the number of glasses. 0.25 divides 3 by 12 without changing gallons to ounces, and 36 multiplies 3 by 12.`
    },
    {
      id: 'rrpf2-q3',
      type: 'quiz' as const,
      question: `The weight of a stack of identical books varies directly with the number of books. A stack of 6 books weighs 15 pounds. How many pounds does a stack of 14 books weigh?`,
      options: [`$5.6$`, `$6\\frac{3}{7}$`, `$23$`, `$35$`],
      correctAnswer: 3,
      explanation: `Write weight $= k \\times$ books: $15 = 6k$, so $k = 2.5$ and 14 books weigh $2.5 \\times 14 = 35$ pounds. 23 adds 8 pounds because there are 8 more books. $6\\frac{3}{7}$ treats the variation as inverse ($90 \\div 14$), and 5.6 divides 14 by $k$ instead of multiplying.`
    },
    {
      id: 'rrpf2-q4',
      type: 'quiz' as const,
      question: `Working together at the same constant rate, 4 identical pumps empty a tank in 9 hours. How many hours would 6 of these pumps take to empty the tank?`,
      options: [`6`, `7`, `11`, `13.5`],
      correctAnswer: 0,
      explanation: `The job is $4 \\times 9 = 36$ pump-hours, so 6 pumps take $36 \\div 6 = 6$ hours. 13.5 sets up a direct proportion, which would mean more pumps take longer. 11 adds 2 hours for the 2 extra pumps, and 7 subtracts 2.`
    },
    {
      id: 'rrpf2-q5',
      type: 'quiz' as const,
      question: `A painter works at a constant rate and finishes a whole room in 7 hours. What fraction of the room does the painter finish in 3 hours?`,
      options: [`$\\frac{1}{7}$`, `$\\frac{3}{10}$`, `$\\frac{3}{7}$`, `$\\frac{7}{3}$`],
      correctAnswer: 2,
      explanation: `In 1 hour the painter finishes $\\frac{1}{7}$ of the room, so in 3 hours they finish $3 \\times \\frac{1}{7} = \\frac{3}{7}$. Stopping after one hour gives $\\frac{1}{7}$. Turning the fraction over gives $\\frac{7}{3}$, which is more than a whole room, and adding 7 and 3 for the bottom gives $\\frac{3}{10}$.`,
    },
    {
      id: 'rrpf2-q6',
      type: 'quiz' as const,
      question: `In which of the following equations does $y$ vary inversely with $x$?`,
      options: [`$y = 5x$`, `$y = \\frac{x}{5}$`, `$y = x - 5$`, `$y = \\frac{5}{x}$`],
      correctAnswer: 3,
      explanation: `Inverse variation has $x$ on the bottom, $y = \\frac{k}{x}$, so $y = \\frac{5}{x}$ is the one. Both $y = 5x$ and $y = \\frac{x}{5}$ are direct variation, because $y$ grows when $x$ grows. $y = x - 5$ only subtracts a number, so it is neither kind.`,
    },
  ]
}
