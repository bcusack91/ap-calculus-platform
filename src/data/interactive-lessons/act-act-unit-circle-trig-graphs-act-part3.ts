export const actUnitCirclePart3Data = {
  topicSlug: 'act-unit-circle-trig-graphs-act',
  sections: [
    {
      id: 'uct3-graphs',
      type: 'text' as const,
      content: `
# Unit Circle, Trig Graphs & Identities

**Part 3 of 3 — Sine & Cosine Graphs and Models**

### Reading the equation

The graphs of $y = \\sin x$ and $y = \\cos x$ are waves that repeat every $2\\pi$ and stay between −1 and 1. Sine starts on its center line going up, and cosine starts at its top. For

$$y = A\\sin(Bx) + D \\qquad \\text{or} \\qquad y = A\\cos(Bx) + D$$

| Feature | Formula | Meaning |
|---|---|---|
| **Amplitude** | $\\lvert A\\rvert$ | height from the center line to a peak |
| **Period** | $\\frac{2\\pi}{B}$ | horizontal length of one full wave |
| **Midline** | $y = D$ | the center line |
| Maximum, minimum | $D \\pm \\lvert A\\rvert$ | top and bottom |

Take $y = -3\\cos(4x) + 5$. The amplitude is 3 (never negative), the period is $\\frac{2\\pi}{4} = \\frac{\\pi}{2}$, the midline is $y = 5$, the maximum is 8 and the minimum is 2. The negative A flips the wave, so this graph starts at its minimum.

### Phase shift

A **phase shift** slides the graph sideways. In $y = \\sin(x - h)$ the shift is $h$ units **right**, and $x + h$ means left. If x has a coefficient, factor it out first: $\\sin\\left(2x - \\frac{\\pi}{3}\\right) = \\sin\\left(2\\left(x - \\frac{\\pi}{6}\\right)\\right)$, a shift of $\\frac{\\pi}{6}$ right, not $\\frac{\\pi}{3}$.

### Worked example: equation from a graph

A graph of the form $y = A\\cos(Bx) + D$ has a maximum at $(0, 9)$ and its next minimum at $(4, 1)$. Find the equation.

1. Amplitude: $\\frac{9 - 1}{2} = 4$. Midline: $\\frac{9 + 1}{2} = 5$.
2. A maximum to the next minimum is **half** a wave, so the period is 8 and $B = \\frac{2\\pi}{8} = \\frac{\\pi}{4}$.
3. The equation is $y = 4\\cos\\left(\\frac{\\pi}{4}x\\right) + 5$.

**Trap:** the period is $\\frac{2\\pi}{B}$, not B. A bigger B means a shorter wave, and $y = \\sin(3x)$ fits 3 full waves between 0 and $2\\pi$.
`,
    },
    {
      id: 'uct3-q1',
      type: 'quiz' as const,
      question: 'What is the period of $y = 7\\sin\\left(\\frac{\\pi}{5}x\\right) - 2$?',
      options: ['$\\frac{\\pi}{5}$', '$5$', '$7$', '$10$'],
      correctAnswer: 3,
      explanation:
        'The period is $\\frac{2\\pi}{B} = 2\\pi \\div \\frac{\\pi}{5} = 2\\pi \\cdot \\frac{5}{\\pi} = 10$. $\\frac{\\pi}{5}$ is B itself, not the period, and 5 uses $\\frac{\\pi}{B}$, leaving out the 2. 7 is the amplitude.',
    },
    {
      id: 'uct3-q2',
      type: 'quiz' as const,
      question:
        'A graph of the form $y = A\\sin(Bx) + D$, with A > 0 and B > 0, has a maximum value of 11 and a minimum value of 3, and it completes exactly one full wave between x = 0 and x = 6π. Which equation matches this graph?',
      options: [
        '$y = 4\\sin\\left(\\frac{x}{3}\\right) + 7$',
        '$y = 4\\sin(3x) + 7$',
        '$y = 8\\sin\\left(\\frac{x}{3}\\right) + 7$',
        '$y = 4\\sin(6\\pi x) + 3$',
      ],
      correctAnswer: 0,
      explanation:
        'Amplitude: $\\frac{11 - 3}{2} = 4$. Midline: $\\frac{11 + 3}{2} = 7$. The period is $6\\pi$, so $B = \\frac{2\\pi}{6\\pi} = \\frac{1}{3}$. Using $B = 3$ turns that fraction upside down and gives a period of $\\frac{2\\pi}{3}$. An amplitude of 8 uses the whole distance from bottom to top, and $y = 4\\sin(6\\pi x) + 3$ puts the period in for B and the minimum in for the midline.',
    },
    {
      id: 'uct3-models',
      type: 'text' as const,
      content: `
### What the numbers mean in a model

A Ferris wheel rider, a tide, or anything else on a steady cycle can be modeled by $y = A\\cos(Bt) + D$ or $y = A\\sin(Bt) + D$.

- **Amplitude** $\\lvert A\\rvert$: half the distance from lowest to highest. On a wheel it is the **radius**.
- **Midline** D: the average value. On a wheel it is the height of the center, which is the lowest point plus the radius.
- **Period** $\\frac{2\\pi}{B}$: the time for one cycle, so $B = \\frac{2\\pi}{\\text{period}}$.

The starting value picks the form (with A > 0):

| At t = 0 the value is | Use |
|---|---|
| at its maximum | $A\\cos(Bt) + D$ |
| at its minimum | $-A\\cos(Bt) + D$ |
| at the average and rising | $A\\sin(Bt) + D$ |
| at the average and falling | $-A\\sin(Bt) + D$ |

### Worked example

The water depth at a pier varies between a low of 5 feet and a high of 13 feet, and one full cycle takes 12 hours. The depth is at its low at t = 0. Write the depth d(t), then find the depth at t = 4.

1. $A = \\frac{13 - 5}{2} = 4$, $D = \\frac{13 + 5}{2} = 9$, $B = \\frac{2\\pi}{12} = \\frac{\\pi}{6}$.
2. It starts at the minimum: $d(t) = -4\\cos\\left(\\frac{\\pi}{6}t\\right) + 9$.
3. At t = 4 the inside is $\\frac{4\\pi}{6} = \\frac{2\\pi}{3}$, and $\\cos\\frac{2\\pi}{3} = -\\frac{1}{2}$, so $d(4) = -4\\left(-\\frac{1}{2}\\right) + 9 = 11$ feet.

### Quarter-cycle landmarks

Each quarter of a period moves the value one step: minimum, average, maximum, average, minimum. Here the depth is 9 feet and rising at t = 3, 13 feet at t = 6, 9 feet and falling at t = 9, and back to 5 feet at t = 12.

**Trap:** using the diameter, or the full high-to-low distance, as the amplitude. Also, the time from a high to the next low is only **half** a period.
`,
    },
    {
      id: 'uct3-q3',
      type: 'quiz' as const,
      question:
        'The height, in meters, of a paddle on the rim of a water wheel above the stream is modeled by $h(t) = 2.5\\cos\\left(\\frac{\\pi}{10}t\\right) + 1.5$, where t is the time in seconds. What is the diameter of the wheel, and how long does one full turn take?',
      options: [
        '5 meters; 20 seconds',
        '2.5 meters; 20 seconds',
        '5 meters; 10 seconds',
        '2.5 meters; 10 seconds',
      ],
      correctAnswer: 0,
      explanation:
        'The amplitude 2.5 is the radius, so the diameter is 5 meters. The period is $2\\pi \\div \\frac{\\pi}{10} = 20$ seconds. A diameter of 2.5 meters reports the radius, and a turn of 10 seconds reads the 10 straight from the equation, which is $\\frac{\\pi}{B}$ and only half the period.',
    },
    {
      id: 'uct3-q4',
      type: 'quiz' as const,
      question:
        'The height of a piston above the base of an engine varies between 2 centimeters and 10 centimeters, and the piston completes one cycle every 0.5 second. At t = 0 the piston is at its highest point. Which function gives its height, in centimeters, after t seconds?',
      options: [
        '$-4\\cos(4\\pi t) + 6$',
        '$4\\cos(4\\pi t) + 6$',
        '$8\\cos(4\\pi t) + 2$',
        '$4\\cos(\\pi t) + 6$',
      ],
      correctAnswer: 1,
      explanation:
        '$A = \\frac{10 - 2}{2} = 4$, $D = \\frac{10 + 2}{2} = 6$, and $B = \\frac{2\\pi}{0.5} = 4\\pi$. Starting at the maximum means a positive cosine: $4\\cos(4\\pi t) + 6$. The negative cosine starts at the lowest point. $8\\cos(4\\pi t) + 2$ uses the full distance as the amplitude and the minimum as the midline, and $4\\cos(\\pi t) + 6$ multiplies $2\\pi$ by 0.5 instead of dividing, which gives a 2-second cycle.',
    },
  ],
}
