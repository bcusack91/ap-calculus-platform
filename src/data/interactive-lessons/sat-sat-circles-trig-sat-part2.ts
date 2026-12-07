export const satCirclesTrigPart2Data = {
  topicSlug: 'sat-circles-trig-sat',
  sections: [
    {
      id: 'sat-ct2-intro',
      type: 'text' as const,
      content: `# 📐 Radian Measure

**Part 2 of 7 — Formulas, Degree ↔ Radian Conversion**

A **radian** measures an angle by the arc it cuts off. An angle of $\\theta$ radians at the center of a circle of radius $r$ cuts off an arc of length $r\\theta$, so $\\theta = \\frac{\\text{arc}}{\\text{radius}}$. One full turn cuts off the whole circumference, $2\\pi r$, so a full circle is $2\\pi$ radians.

### Converting Between Degrees and Radians

$$
\\text{radians} = \\text{degrees} \\times \\frac{\\pi}{180}
\\qquad
\\text{degrees} = \\text{radians} \\times \\frac{180}{\\pi}
$$

| Degrees | Radians |
|---------|---------|
| $30°$ | $\\frac{\\pi}{6}$ |
| $45°$ | $\\frac{\\pi}{4}$ |
| $60°$ | $\\frac{\\pi}{3}$ |
| $90°$ | $\\frac{\\pi}{2}$ |
| $180°$ | $\\pi$ |
| $360°$ | $2\\pi$ |

Arc length and sector area problems are in Circles & Coordinate Geometry. Here radians are the angle unit for the trig that follows.`
    },
    {
      id: 'sat-ct2-examples',
      type: 'text' as const,
      content: `## Worked Examples

| Question | Work | Answer |
|---|---|---|
| Convert $210°$ to radians | $210 \\times \\frac{\\pi}{180} = \\frac{7\\pi}{6}$ | $\\frac{7\\pi}{6}$ |
| Convert $\\frac{5\\pi}{3}$ radians to degrees | $\\frac{5\\pi}{3} \\times \\frac{180}{\\pi} = 300$ | $300°$ |
| An arc of length $15$ on a circle of radius $6$: the angle in radians | $\\theta = \\frac{15}{6}$ | $2.5$ radians |
| A minute hand in $20$ minutes | $\\frac{1}{3}$ of a turn: $\\frac{1}{3}(2\\pi)$ | $\\frac{2\\pi}{3}$ radians |

---

**SAT Tip:** An angle written with $\\pi$ and no degree sign is in radians. One radian is about $57°$, so $2$ radians is more than a right angle.`
    },
    {
      id: 'sat-ct2-mcq1',
      type: 'multiple-choice' as const,
      content: `
**Practice — Arc Length & Sector Area** 🔍
      `,
      exercise: {
        questions: [
          {
            question: 'Which of the following is equal to $240°$?',
            options: ['$\\frac{4\\pi}{3}$ radians', '$\\frac{3\\pi}{4}$ radians', '$\\frac{2\\pi}{3}$ radians', '$\\frac{5\\pi}{3}$ radians'],
            correctAnswer: 0,
            explanation: '$240 \\times \\frac{\\pi}{180} = \\frac{4\\pi}{3}$. $\\frac{2\\pi}{3}$ is $120°$ and $\\frac{5\\pi}{3}$ is $300°$.'
          },
          {
            question: 'An angle measures $\\frac{7\\pi}{4}$ radians. What is its measure in degrees?',
            options: ['$315°$', '$225°$', '$210°$', '$330°$'],
            correctAnswer: 0,
            explanation: '$\\frac{7\\pi}{4} \\times \\frac{180}{\\pi} = \\frac{7 \\times 180}{4} = 315°$.'
          }
        ]
      }
    },
    {
      id: 'sat-ct2-conversion',
      type: 'text' as const,
      content: `
## Conversion Practice — Degrees ↔ Radians

**Example:** Convert $150°$ to radians.

$$150 \\times \\frac{\\pi}{180} = \\frac{150\\pi}{180} = \\frac{5\\pi}{6}$$

**Example:** Convert $\\frac{3\\pi}{4}$ radians to degrees.

$$\\frac{3\\pi}{4} \\times \\frac{180}{\\pi} = \\frac{3 \\times 180}{4} = 135°$$

**Shortcut:** To convert degrees → radians, divide by 180 and multiply by $\\pi$. To go back, divide by $\\pi$ and multiply by 180.
      `
    },
    {
      id: 'sat-ct2-input',
      type: 'input-boxes' as const,
      content: `
**Compute each value (give exact answers as integers or simplified fractions).** 🧮

1) Convert $270°$ to radians. Enter the **numerator** when written as $\\frac{?\\pi}{2}$.

2) A circle has radius $4$ and arc length $6\\pi$. What is the central angle in degrees?

3) The area of a full circle with radius $10$ is $100\\pi$. What fraction of the area is a sector with central angle $72°$? Enter as a fraction (e.g. 1/5).
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['3', '270', '1/5'],
        hint1: '$270 \\times \\frac{\\pi}{180} = \\frac{270\\pi}{180} = \\frac{3\\pi}{2}$. Numerator is 3.',
        hint2: '$s = r\\theta \\Rightarrow 6\\pi = 4\\theta \\Rightarrow \\theta = \\frac{3\\pi}{2}$ rad $= 270°$.',
        hint3: '$\\frac{72}{360} = \\frac{1}{5}$ of the circle.',
        explanation: '1) $\\frac{3\\pi}{2}$. 2) $\\theta = \\frac{6\\pi}{4} = \\frac{3\\pi}{2}$ rad $= 270°$. 3) $\\frac{72}{360} = \\frac{1}{5}$.'
      }
    },
    {
      id: 'sat-ct2-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Match each degree measure to its radian equivalent.** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: '$120°$',
            options: ['$\\frac{\\pi}{3}$', '$\\frac{2\\pi}{3}$', '$\\frac{3\\pi}{4}$', '$\\frac{\\pi}{6}$']
          },
          {
            label: '$225°$',
            options: ['$\\frac{3\\pi}{4}$', '$\\frac{5\\pi}{4}$', '$\\frac{7\\pi}{6}$', '$\\frac{5\\pi}{6}$']
          },
          {
            label: '$330°$',
            options: ['$\\frac{11\\pi}{6}$', '$\\frac{7\\pi}{4}$', '$\\frac{5\\pi}{3}$', '$\\frac{11\\pi}{12}$']
          }
        ],
        correctAnswers: ['$\\frac{2\\pi}{3}$', '$\\frac{5\\pi}{4}$', '$\\frac{11\\pi}{6}$'],
        hint1: '$120 \\times \\frac{\\pi}{180} = \\frac{2\\pi}{3}$.',
        hint2: '$225 \\times \\frac{\\pi}{180} = \\frac{5\\pi}{4}$.',
        hint3: '$330 \\times \\frac{\\pi}{180} = \\frac{11\\pi}{6}$.',
        explanation: 'Divide the degree by 180 and simplify the fraction, then attach $\\pi$.'
      }
    },
    {
      id: 'sat-ct2-sat-style',
      type: 'multiple-choice' as const,
      content: `
**SAT-Style Questions** 📋
      `,
      exercise: {
        questions: [
          {
            question: 'An arc of length $18$ lies on a circle of radius $4$. What is the measure, in radians, of the central angle that cuts off the arc?',
            options: ['$4.5$', '$72$', '$\\frac{2}{9}$', '$4.5\\pi$'],
            correctAnswer: 0,
            explanation: '$\\theta = \\frac{\\text{arc}}{\\text{radius}} = \\frac{18}{4} = 4.5$ radians. $72$ multiplies instead of dividing, and $\\frac{2}{9}$ divides the wrong way.'
          },
          {
            question: 'Through how many radians does the minute hand of a clock turn in $45$ minutes?',
            options: ['$\\frac{3\\pi}{2}$', '$\\frac{3\\pi}{4}$', '$\\frac{\\pi}{2}$', '$270$'],
            correctAnswer: 0,
            explanation: '$45$ minutes is $\\frac{3}{4}$ of a full turn: $\\frac{3}{4}(2\\pi) = \\frac{3\\pi}{2}$. $270$ is the same angle in degrees, not radians.'
          }
        ]
      }
    }
  ]
}
