export const actRatioRatePart3Data = {
  topicSlug: 'act-ratios-rates-proportions-act',
  sections: [
    {
      id: 'rrp3-work',
      type: 'text' as const,
      content: `# Ratios, Rates & Proportions

**Part 3 of 3 — Work Rates and Variation**

### Work rates

Turn every time into a **rate**: a worker who finishes a job in 5 hours does $\\frac{1}{5}$ of the job per hour. Then **work done = rate × time**, so in 2 hours that worker does $\\frac{2}{5}$ of the job.

**Rates add. Times do not.**

**Worked example.** Pipe A fills a tank in 12 hours and pipe B fills it in 4 hours. How long do they take together?

1. Add the rates: $\\frac{1}{12} + \\frac{1}{4} = \\frac{4}{12} = \\frac{1}{3}$ tank per hour.
2. Flip: 3 hours.

**Check:** together must be faster than the faster one alone, so the answer is under 4. Adding (16) or averaging (8) fails at once.

- **Finding one worker.** Two workers together take 4 hours and one alone takes 6. Subtract the rates: $\\frac{1}{4} - \\frac{1}{6} = \\frac{1}{12}$, so the other takes 12 hours alone.
- **Work in stages.** The fractions of the job add to 1. If pipe A runs alone for 3 hours, it fills $\\frac{3}{12} = \\frac{1}{4}$. The remaining $\\frac{3}{4}$ at $\\frac{1}{3}$ per hour takes $\\frac{3}{4} \\div \\frac{1}{3} = 2.25$ hours.

### Identical workers or machines

Count the work in **machine-hours** (or worker-days).

**Worked example.** 4 machines make 300 parts in 5 hours. How many parts do 6 machines make in 8 hours?

1. 300 parts took $4 \\times 5 = 20$ machine-hours: 15 parts per machine-hour.
2. $6 \\times 8 = 48$ machine-hours make $48 \\times 15 = 720$ parts.

For a fixed job, the total stays the same: 6 painters taking 10 days is 60 painter-days, so 4 painters take $60 \\div 4 = 15$ days.

> **Trap:** more workers means less time. If your answer goes the wrong way, you multiplied where you should have divided.`
    },
    {
      id: 'rrp3-q1',
      type: 'quiz' as const,
      question: `Ana can frost a large cake order in 6 hours working alone, and Ben can frost the same order in 12 hours working alone. Working together at these rates, how many hours do they take to frost the order?`,
      options: [`4`, `6`, `9`, `18`],
      correctAnswer: 0,
      explanation: `Add the rates: $\\frac{1}{6} + \\frac{1}{12} = \\frac{3}{12} = \\frac{1}{4}$ of the order per hour, so together they take 4 hours. 18 adds the times and 9 averages them, and both are slower than Ana alone, which cannot be right. 6 subtracts the times.`
    },
    {
      id: 'rrp3-q2',
      type: 'quiz' as const,
      question: `Working at the same constant rate, 5 identical machines fill 400 bottles in 8 minutes. How many bottles do 8 of these machines fill in 15 minutes?`,
      options: [`250`, `640`, `750`, `1,200`],
      correctAnswer: 3,
      explanation: `400 bottles took $5 \\times 8 = 40$ machine-minutes, which is 10 bottles per machine-minute. Then $8 \\times 15 = 120$ machine-minutes fill 1,200 bottles. 640 scales for the extra machines but not the extra time, and 750 scales for the time but not the machines. 250 multiplies by $\\frac{5}{8}$, as if more machines filled fewer bottles.`
    },
    {
      id: 'rrp3-variation',
      type: 'text' as const,
      content: `### Direct variation

"$y$ varies directly with $x$" (or "is proportional to $x$") means $y = kx$. The ratio $\\frac{y}{x}$ is always the same number $k$, and doubling $x$ doubles $y$.

**Worked example.** $y$ varies directly with $x$, and $y = 18$ when $x = 4$. What is $y$ when $x = 10$?

1. Find $k$: $18 = 4k$, so $k = 4.5$.
2. Use it: $y = 4.5 \\times 10 = 45$.

### Inverse variation

"$y$ varies inversely with $x$" means $y = \\frac{k}{x}$. The **product** $xy$ is always $k$, and doubling $x$ halves $y$.

**Worked example.** The time for a trip varies inversely with speed. At 50 miles per hour it takes 6 hours. How long does it take at 75 miles per hour?

1. Find $k$: $50 \\times 6 = 300$.
2. Use it: $300 \\div 75 = 4$ hours.

**From a table:** if $\\frac{y}{x}$ is the same in every row, the variation is direct. If $xy$ is the same in every row, it is inverse.

### Squares and two variables

Write exactly what the words say, find $k$, then substitute.

| Words | Equation |
|---|---|
| directly with the square of $x$ | $y = kx^2$ |
| inversely with the square of $x$ | $y = \\frac{k}{x^2}$ |
| directly with $x$ and inversely with $w$ | $y = \\frac{kx}{w}$ |

**Worked example.** $y$ varies directly with the square of $x$, and $y = 12$ when $x = 2$. Then $12 = 4k$, so $k = 3$, and when $x = 5$, $y = 3 \\times 25 = 75$.

With a square, a change in $x$ is squared too: tripling $x$ multiplies $kx^2$ by 9 and divides $\\frac{k}{x^2}$ by 9.

> **Trap:** "varies directly" never means "add the same amount". Going from $x = 4$ to $x = 10$ does not add 6 to $y$.`
    },
    {
      id: 'rrp3-q3',
      type: 'quiz' as const,
      question: `The distance a spring stretches varies directly with the weight hung from it. A 9-pound weight stretches the spring 6 centimeters. How many centimeters does a 24-pound weight stretch it?`,
      options: [`2.25`, `16`, `21`, `36`],
      correctAnswer: 1,
      explanation: `Stretch $= k \\times$ weight, so $6 = 9k$ and $k = \\frac{2}{3}$. Then the stretch is $\\frac{2}{3} \\times 24 = 16$ centimeters. 36 uses $k$ upside down ($\\frac{9}{6} \\times 24$). 21 adds 15 because the weight went up by 15, and 2.25 treats the variation as inverse ($54 \\div 24$).`
    },
    {
      id: 'rrp3-q4',
      type: 'quiz' as const,
      question: `The number of hours needed to fill an order varies inversely with the number of workers assigned to it. With 6 workers the order takes 20 hours. How many hours does it take with 15 workers?`,
      options: [`8`, `11`, `29`, `50`],
      correctAnswer: 0,
      explanation: `For inverse variation the product stays the same: $6 \\times 20 = 120$ worker-hours, so 15 workers take $120 \\div 15 = 8$ hours. 50 sets up a direct proportion, which would mean more workers take longer. 11 subtracts the 9 extra workers from 20, and 29 adds them.`
    }
  ]
}
