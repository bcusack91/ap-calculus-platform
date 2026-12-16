export const lessonData = {
  topicSlug: 'act-unit-circle-trig-graphs-foundations-act',
  sections: [
    {
      id: 'uctf2-intro',
      type: 'text' as const,
      content: `# Unit Circle, Trig Graphs & Identities: Foundations

**Part 2 of 2 — Trig Values, Identities and Wave Graphs**

### Trig values from a right triangle

When θ is **acute** (between 0° and 90°), picture a right triangle with θ at one corner. SOH CAH TOA names the ratios:

- $\\sin\\theta = \\frac{\\text{opposite}}{\\text{hypotenuse}}$, $\\cos\\theta = \\frac{\\text{adjacent}}{\\text{hypotenuse}}$, $\\tan\\theta = \\frac{\\text{opposite}}{\\text{adjacent}}$

**Worked example.** θ is acute and $\\sin\\theta = \\frac{5}{13}$. What is $\\tan\\theta$?

**Step 1.** Read the sides: opposite = 5, hypotenuse = 13.

**Step 2.** Find the missing side: $\\sqrt{13^2 - 5^2} = \\sqrt{144} = 12$. So adjacent = 12.

**Step 3.** $\\tan\\theta = \\frac{5}{12}$.

### The three reciprocals

Three more functions are each 1 over one of the first three:

- $\\csc\\theta = \\frac{1}{\\sin\\theta}$, $\\sec\\theta = \\frac{1}{\\cos\\theta}$, $\\cot\\theta = \\frac{1}{\\tan\\theta}$

To find a reciprocal, flip the fraction. If $\\cos\\theta = \\frac{2}{7}$, then $\\sec\\theta = \\frac{7}{2}$. Each pair mixes letters: **sec goes with cos**, and **csc goes with sin**.

### The Pythagorean identity

An **identity** is an equation that is true for every angle. The main one is

$$\\sin^2\\theta + \\cos^2\\theta = 1$$

Here $\\sin^2\\theta$ means $(\\sin\\theta)^2$. Subtract a term from both sides to get two more forms: $1 - \\cos^2\\theta = \\sin^2\\theta$ and $1 - \\sin^2\\theta = \\cos^2\\theta$.

### Reading a wave graph

The graph of $y = A\\sin(Bx) + D$ or $y = A\\cos(Bx) + D$ is a wave. Each letter controls one feature:

| Letter | Feature | Meaning |
|---|---|---|
| D | **midline** $y = D$ | the center line |
| $\\lvert A\\rvert$ | **amplitude** | center line to top |
| B | **period** $\\frac{2\\pi}{B}$ | length of one full wave |

The **maximum** is $D + \\lvert A\\rvert$, the **minimum** is $D - \\lvert A\\rvert$, and the **range** is every y-value from the minimum to the maximum.

**Worked example.** For $y = 5\\cos(2x) + 1$, find the period and the range.

**Step 1.** $B = 2$, so the period is $\\frac{2\\pi}{2} = \\pi$.

**Step 2.** $D = 1$ and the amplitude is 5. Maximum: $1 + 5 = 6$. Minimum: $1 - 5 = -4$.

**Step 3.** The range is $-4 \\le y \\le 6$.

In a word problem with time t, the period is the time for one full cycle. Use the same formula.

### The beginner's trap

The period is 2π divided by B, not B itself and not 2π times B. And the amplitude is never negative: in $y = -3\\sin x + 4$ the amplitude is 3, so the minimum is $4 - 3 = 1$.`,
    },
    {
      id: 'uctf2-q1',
      type: 'quiz' as const,
      question: `Angle θ is acute and $\\cos\\theta = \\frac{8}{17}$. What is $\\tan\\theta$?`,
      options: [`$\\frac{15}{8}$`, `$\\frac{8}{15}$`, `$\\frac{15}{17}$`, `$\\frac{17}{8}$`],
      correctAnswer: 0,
      explanation: `The adjacent side is 8 and the hypotenuse is 17, so the opposite side is $\\sqrt{289 - 64} = \\sqrt{225} = 15$ and $\\tan\\theta = \\frac{15}{8}$. $\\frac{8}{15}$ puts adjacent over opposite, which is the cotangent. $\\frac{15}{17}$ is the sine, and $\\frac{17}{8}$ is the secant, the cosine flipped.`,
    },
    {
      id: 'uctf2-q2',
      type: 'quiz' as const,
      question: `For every angle θ, what is the value of $4\\sin^2\\theta + 4\\cos^2\\theta$?`,
      options: [`$1$`, `$4$`, `$8$`, `$16$`],
      correctAnswer: 1,
      explanation: `Factor out the 4: $4(\\sin^2\\theta + \\cos^2\\theta) = 4(1) = 4$. 1 uses the identity but forgets the factor of 4. 8 treats each squared term as if it equaled 1 on its own, and 16 squares the 4.`,
    },
    {
      id: 'uctf2-q3',
      type: 'quiz' as const,
      question: `The height, in meters, of a carousel horse above the floor as it rides up and down is modeled by $h(t) = 0.25\\sin\\left(\\frac{\\pi}{3}t\\right) + 1.5$, where t is the time in seconds. How many seconds does one complete up-and-down cycle take?`,
      options: [`$1.5$`, `$1.75$`, `$3$`, `$6$`],
      correctAnswer: 3,
      explanation: `One cycle is one period: $2\\pi \\div \\frac{\\pi}{3} = 2\\pi \\cdot \\frac{3}{\\pi} = 6$ seconds. 3 just reads the denominator of B. 1.5 is the midline height and 1.75 is the maximum height, and both are in meters, not seconds.`,
    },
    {
      id: 'uctf2-q4',
      type: 'quiz' as const,
      question: `What is the range of $y = 4\\cos x - 1$?`,
      options: [`$-5 \\le y \\le 3$`, `$-4 \\le y \\le 4$`, `$-3 \\le y \\le 5$`, `$-1 \\le y \\le 4$`],
      correctAnswer: 0,
      explanation: `The midline is $y = -1$ and the amplitude is 4, so the graph runs from $-1 - 4 = -5$ up to $-1 + 4 = 3$. $-4 \\le y \\le 4$ ignores the shift down by 1. $-3 \\le y \\le 5$ shifts up instead of down, and $-1 \\le y \\le 4$ just uses the two numbers in the equation as the ends.`,
    },
    {
      id: 'uctf2-q5',
      type: 'quiz' as const,
      question: `An angle θ has a cosine of $\\frac{2}{7}$. What is the value of its secant?`,
      options: [`$\\frac{2}{7}$`, `$\\frac{5}{7}$`, `$\\frac{7}{2}$`, `$-\\frac{2}{7}$`],
      correctAnswer: 2,
      explanation: `Secant is 1 over cosine, so turn the fraction over: $\\sec\\theta = \\frac{7}{2}$. Keeping $\\frac{2}{7}$ or only changing its sign does not take 1 over it, and $\\frac{5}{7}$ is 1 minus the cosine.`,
    },
    {
      id: 'uctf2-q6',
      type: 'quiz' as const,
      question: `What is the period of $y = 2\\sin(4x) + 1$?`,
      options: [`$\\frac{\\pi}{2}$`, `$\\frac{\\pi}{4}$`, `$4$`, `$8\\pi$`],
      correctAnswer: 0,
      explanation: `The period is $\\frac{2\\pi}{B}$, and $B$ is the number multiplied by $x$: $\\frac{2\\pi}{4} = \\frac{\\pi}{2}$. Multiplying $2\\pi$ by 4 gives $8\\pi$, and 4 is $B$ itself. Using $\\pi$ in place of $2\\pi$ gives $\\frac{\\pi}{4}$.`,
    },
    {
      id: 'uctf2-q7',
      type: 'quiz' as const,
      question: `What is the minimum value of $y = 6\\cos x + 10$?`,
      options: [`$-6$`, `$4$`, `$10$`, `$16$`],
      correctAnswer: 1,
      explanation: `The midline is 10 and the amplitude is 6, so the lowest value is $10 - 6 = 4$. The highest value is $10 + 6 = 16$. The value 10 is the middle of the wave, and $-6$ leaves out the 10.`,
    },
  ],
}
