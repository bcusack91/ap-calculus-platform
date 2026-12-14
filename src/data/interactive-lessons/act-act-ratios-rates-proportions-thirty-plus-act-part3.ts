export const lessonData = {
  topicSlug: 'act-ratios-rates-proportions-thirty-plus-act',
  sections: [
    {
      id: 'rrpt3-work',
      type: 'text' as const,
      content: `# Ratios, Rates & Proportions: 30+

**Part 3 of 3 — Work and Variation Twists**

Reminder: a job done in $t$ hours is a rate of $\\frac{1}{t}$ job per hour, and rates add while times do not.

### Four work-rate twists

- **Working against.** A drain has a negative rate. An inlet that fills a tank in 3 hours and a drain that empties it in 5 give $\\frac{1}{3} - \\frac{1}{5} = \\frac{2}{15}$ tank per hour, so $7\\frac{1}{2}$ hours.
- **Speed comparisons.** "A works twice as fast as B" means A's rate is $2r$ and B's is $r$. If together they take 4 hours, $3r = \\frac{1}{4}$, so B alone takes 12 hours and A takes 6.
- **Stages.** Fractions of the job add to 1. Finish one stage, find what is left, divide by the new combined rate.
- **Crew changes.** For identical workers, count worker-days: the total stays fixed while the crew changes.

**Worked example.** Hose A fills a pool in 10 hours and hose B fills it in 15 hours. A runs alone for 4 hours, and then B is turned on too. How many more hours does it take to fill the pool?

1. A alone does $\\frac{4}{10} = \\frac{2}{5}$ of the pool, leaving $\\frac{3}{5}$.
2. Together: $\\frac{1}{10} + \\frac{1}{15} = \\frac{5}{30} = \\frac{1}{6}$ pool per hour.
3. Remaining time: $\\frac{3}{5} \\div \\frac{1}{6} = 3.6$ hours.

> **Traps:** answering 6 (the whole pool together, ignoring A's head start) and dividing the leftover fraction by one hose's rate.

**Sense check:** two machines together always beat the faster one alone; a drain or a leaving worker always makes the job slower.`
    },
    {
      id: 'rrpt3-q1',
      type: 'quiz' as const,
      question: `An inlet pipe can fill an empty tank in 4 hours. A drain can empty the full tank in 6 hours. If the tank starts empty and the inlet and the drain are both open, how many hours does it take to fill the tank?`,
      options: [`12`, `10`, `2.4`, `2`],
      correctAnswer: 0,
      explanation: `The drain works against the inlet, so the net rate is $\\frac{1}{4} - \\frac{1}{6} = \\frac{1}{12}$ tank per hour, and filling takes 12 hours. 2.4 adds the rates as if the drain also filled the tank. 10 adds the times and 2 subtracts them.`
    },
    {
      id: 'rrpt3-q2',
      type: 'quiz' as const,
      question: `A crew of 6 roofers, all working at the same constant rate, can finish a job in 10 days. After the crew has worked for 4 days, 2 of the roofers leave. How many more days do the remaining roofers take to finish the job?`,
      options: [`6`, `9`, `11`, `15`],
      correctAnswer: 1,
      explanation: `The job is $6 \\times 10 = 60$ roofer-days. After $6 \\times 4 = 24$ roofer-days, 36 remain, and 4 roofers finish them in $36 \\div 4 = 9$ days. 6 is the time left if all 6 roofers stayed, and 15 is the time 4 roofers need for the whole job. 11 subtracts the 4 days already worked from that 15.`
    },
    {
      id: 'rrpt3-variation',
      type: 'text' as const,
      content: `### Variation with powers and two variables

Translate the words exactly, find $k$ from the given values, then substitute.

| Words | Equation |
|---|---|
| inversely with the square of $d$ | $y = \\frac{k}{d^2}$ |
| directly with $x$ and inversely with the square of $w$ | $y = \\frac{kx}{w^2}$ |

**Worked example.** $y$ varies directly with $x$ and inversely with the square of $w$. When $x = 6$ and $w = 2$, $y = 9$. What is $y$ when $x = 10$ and $w = 3$?

1. $9 = \\frac{6k}{4}$, so $k = 6$.
2. $y = \\frac{6 \\times 10}{9} = \\frac{20}{3}$.

> **Trap:** dropping the square gives $k = 3$ and $y = 10$.

### The multiplier shortcut

When a question asks only how $y$ **changes**, skip $k$. Replace each variable by its multiplier and simplify. For $y = \\frac{kx}{w^2}$, multiplying $x$ by 5 and halving $w$ multiplies $y$ by $\\frac{5}{(1/2)^2} = 20$. With an inverse square alone, tripling $d$ multiplies $y$ by $\\frac{1}{9}$ and halving $d$ multiplies it by 4.

To test a table, compute the quantity the words say is constant: for $y = \\frac{k}{d^2}$, the product $\\text{yd}^{2}$ is the same in every row.

### Solving for a variable inside a square

If $I = \\frac{k}{d^2}$ and you need $d$, find $k$, solve for $d^2$, then take the **square root**. For example, if $I = 50$ when $d = 4$, then $k = 800$, and $I = 8$ gives $d^2 = 100$ and $d = 10$.

> **Traps:** stopping at $d^2$; treating "inversely with the square" as plain inverse; squaring a variable the words do not square.`
    },
    {
      id: 'rrpt3-q3',
      type: 'quiz' as const,
      question: `The intensity of a sound varies inversely with the square of the distance from its source. At a distance of 3 meters, the intensity is 80 units. At what distance, in meters, is the intensity 20 units?`,
      options: [`36`, `12`, `6`, `1.5`],
      correctAnswer: 2,
      explanation: `Write $I = \\frac{k}{d^2}$: $80 = \\frac{k}{9}$, so $k = 720$, and $20 = \\frac{720}{d^2}$ gives $d^2 = 36$ and $d = 6$ meters. 36 stops at $d^2$ without taking the square root. 12 leaves out the square and uses $I = \\frac{k}{d}$, and 1.5 treats the variation as direct with the square.`
    },
    {
      id: 'rrpt3-q4',
      type: 'quiz' as const,
      question: `The power $P$ of a device varies directly with the square of $v$ and inversely with $r$. If $v$ is doubled and $r$ is tripled, $P$ is multiplied by which of the following?`,
      options: [`$12$`, `$\\frac{4}{3}$`, `$\\frac{2}{3}$`, `$\\frac{4}{9}$`],
      correctAnswer: 1,
      explanation: `Write $P = \\frac{kv^2}{r}$. Doubling $v$ multiplies the top by $2^2 = 4$ and tripling $r$ divides by 3, so $P$ is multiplied by $\\frac{4}{3}$. $\\frac{2}{3}$ leaves out the square on $v$. 12 treats $r$ as a direct variation, and $\\frac{4}{9}$ squares $r$ as well.`
    }
  ]
}
