export const actUnitCirclePart1Data = {
  topicSlug: 'act-unit-circle-trig-graphs-act',
  sections: [
    {
      id: 'uct1-radians',
      type: 'text' as const,
      content: `
# Unit Circle, Trig Graphs & Identities

**Part 1 of 3 — Radians, the Unit Circle & Reference Angles**

### Radians and degrees

A full turn is 360° or $2\\pi$ radians, so **180° = π radians**.

- **Degrees to radians:** multiply by $\\frac{\\pi}{180}$. $150^\\circ = \\frac{150\\pi}{180} = \\frac{5\\pi}{6}$.
- **Radians to degrees:** multiply by $\\frac{180}{\\pi}$, which just replaces π with 180°. $\\frac{4\\pi}{3} = \\frac{4(180^\\circ)}{3} = 240^\\circ$. With no π in sight, 2 radians is $\\frac{2(180^\\circ)}{\\pi} \\approx 115^\\circ$.

Angles that differ by a full turn (360° or $2\\pi$) are **coterminal**: they end in the same place and have the same trig values. A negative angle turns clockwise, so −90° ends where 270° ends.

### The unit circle

The **unit circle** has radius 1 and its center at the origin. Measure an angle θ counterclockwise from the positive x-axis. The point where the angle meets the circle is

$$(x, y) = (\\cos\\theta, \\sin\\theta), \\qquad \\tan\\theta = \\frac{y}{x}$$

**x is cosine, y is sine.** Memorize the first-quadrant values:

| θ | 0° | 30° or $\\frac{\\pi}{6}$ | 45° or $\\frac{\\pi}{4}$ | 60° or $\\frac{\\pi}{3}$ | 90° or $\\frac{\\pi}{2}$ |
|---|---|---|---|---|---|
| $\\cos\\theta$ | 1 | $\\frac{\\sqrt{3}}{2}$ | $\\frac{\\sqrt{2}}{2}$ | $\\frac{1}{2}$ | 0 |
| $\\sin\\theta$ | 0 | $\\frac{1}{2}$ | $\\frac{\\sqrt{2}}{2}$ | $\\frac{\\sqrt{3}}{2}$ | 1 |

### Worked example

What is $\\sin\\frac{5\\pi}{2}$?

1. Subtract a full turn: $\\frac{5\\pi}{2} - 2\\pi = \\frac{\\pi}{2}$, which is 90°.
2. At 90° the point is $(0, 1)$, and sine is the y-coordinate, so the answer is 1.

**Trap:** reading the point backward. At 180° the point is $(-1, 0)$, so $\\cos 180^\\circ = -1$ and $\\sin 180^\\circ = 0$, not the other way around.
`,
    },
    {
      id: 'uct1-q1',
      type: 'quiz' as const,
      question: 'What is $\\frac{11\\pi}{12}$ radians expressed in degrees?',
      options: ['15°', '150°', '165°', '330°'],
      correctAnswer: 2,
      explanation:
        'Replace π with 180°: $\\frac{11(180^\\circ)}{12} = 11(15^\\circ) = 165^\\circ$. 15° is $\\frac{\\pi}{12}$ alone, leaving out the 11. 330° divides by 6 instead of 12, which is $\\frac{11\\pi}{6}$, and 150° is $\\frac{5\\pi}{6}$.',
    },
    {
      id: 'uct1-q2',
      type: 'quiz' as const,
      question:
        'An angle of −270° is drawn in standard position (starting from the positive x-axis). At which point does its terminal side meet the unit circle?',
      options: ['$(1, 0)$', '$(0, -1)$', '$(-1, 0)$', '$(0, 1)$'],
      correctAnswer: 3,
      explanation:
        'A negative angle turns clockwise, and −270° ends where $-270^\\circ + 360^\\circ = 90^\\circ$ ends, at the top of the circle: $(0, 1)$. $(0, -1)$ turns counterclockwise to 270° instead. $(1, 0)$ and $(-1, 0)$ are the points for 0° and 180°, which come from stopping a quarter turn early or late.',
    },
    {
      id: 'uct1-reference',
      type: 'text' as const,
      content: `
### Signs by quadrant

| Quadrant | Angles | cos (x) | sin (y) | tan |
|---|---|---|---|---|
| I | 0° to 90° | + | + | + |
| II | 90° to 180° | − | + | − |
| III | 180° to 270° | − | − | + |
| IV | 270° to 360° | + | − | − |

Memory aid: **All Students Take Calculus** (All in I, Sine in II, Tangent in III, Cosine in IV).

### Reference angles

The **reference angle** is the acute angle between the terminal side and the **x-axis**.

- Quadrant II: $180^\\circ - \\theta$
- Quadrant III: $\\theta - 180^\\circ$
- Quadrant IV: $360^\\circ - \\theta$

### Any angle in three steps

1. **Quadrant:** where does the angle end?
2. **Reference angle:** look up its value in the first-quadrant table.
3. **Sign:** attach + or − for that quadrant.

### Worked example

What is $\\cos\\frac{7\\pi}{6}$?

1. $\\frac{7\\pi}{6} = 210^\\circ$, which ends in Quadrant III.
2. Reference angle: $210^\\circ - 180^\\circ = 30^\\circ$, and $\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$.
3. Cosine is negative in Quadrant III, so $\\cos\\frac{7\\pi}{6} = -\\frac{\\sqrt{3}}{2}$.

### Working backward

Which other angle between 0° and 360° has the same sine as 40°? Sine is positive in Quadrants I and II, so put a 40° reference angle in Quadrant II: $180^\\circ - 40^\\circ = 140^\\circ$. In the same way, the angles with $\\cos\\theta = -\\frac{1}{2}$ have a 60° reference angle in the two quadrants where cosine is negative: 120° and 240°.

**Trap:** measuring to the y-axis. The reference angle of 300° is 60° (up to the x-axis at 360°), not 30°.
`,
    },
    {
      id: 'uct1-q3',
      type: 'quiz' as const,
      question: 'What is the value of $\\sin\\frac{4\\pi}{3}$?',
      options: ['$-\\frac{\\sqrt{3}}{2}$', '$-\\frac{1}{2}$', '$\\frac{1}{2}$', '$\\frac{\\sqrt{3}}{2}$'],
      correctAnswer: 0,
      explanation:
        '$\\frac{4\\pi}{3}$ is 240°, in Quadrant III, with reference angle $240^\\circ - 180^\\circ = 60^\\circ$. Sine is negative there, so the value is $-\\sin 60^\\circ = -\\frac{\\sqrt{3}}{2}$. $\\frac{\\sqrt{3}}{2}$ forgets the sign, and $-\\frac{1}{2}$ is the cosine of 240°, the x-coordinate instead of the y-coordinate.',
    },
    {
      id: 'uct1-q4',
      type: 'quiz' as const,
      question: 'Which of the following angles has the same tangent as 25°?',
      options: ['155°', '205°', '245°', '335°'],
      correctAnswer: 1,
      explanation:
        'Tangent is positive in Quadrants I and III, so the match is the Quadrant III angle with a 25° reference angle: $180^\\circ + 25^\\circ = 205^\\circ$. 155° and 335° also have a 25° reference angle, but they are in Quadrants II and IV, where tangent is negative. 245° is 25° from the y-axis, so its reference angle is 65°.',
    },
  ],
}
