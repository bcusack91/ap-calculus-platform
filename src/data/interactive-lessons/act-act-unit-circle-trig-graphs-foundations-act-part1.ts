export const lessonData = {
  topicSlug: 'act-unit-circle-trig-graphs-foundations-act',
  sections: [
    {
      id: 'uctf1-intro',
      type: 'text' as const,
      content: `# Unit Circle, Trig Graphs & Identities: Foundations

**Part 1 of 2 — Angles, Radians and the Unit Circle**

### Two ways to measure an angle

You already know **degrees**. One full turn is 360°. A second unit, the **radian**, measures the same turns using the number π (about 3.14). One full turn is $2\\pi$ radians, so half a turn gives the one fact you need:

$$180^\\circ = \\pi \\text{ radians}$$

### Degrees to radians

Multiply by $\\frac{\\pi}{180}$, then simplify the fraction.

**Worked example.** Write 120° in radians.

**Step 1.** Multiply: $120 \\cdot \\frac{\\pi}{180} = \\frac{120\\pi}{180}$.

**Step 2.** Divide the top and bottom by 60: $\\frac{2\\pi}{3}$.

So $120^\\circ = \\frac{2\\pi}{3}$ radians.

### Radians to degrees

Since π stands for 180°, write 180° in place of π.

**Worked example.** Write $\\frac{3\\pi}{4}$ in degrees.

**Step 1.** Replace π: $\\frac{3(180^\\circ)}{4}$.

**Step 2.** Divide first: $180 \\div 4 = 45$. Then multiply: $3 \\cdot 45^\\circ = 135^\\circ$.

### The unit circle

The **unit circle** has radius 1 and its center at the origin $(0, 0)$. To draw an angle θ (the Greek letter theta) in **standard position**, start on the positive x-axis and turn counterclockwise. The ray where you stop is the **terminal side**. It meets the circle at one point $(x, y)$, and that point holds two trig values:

- $\\cos\\theta = x$, the first coordinate
- $\\sin\\theta = y$, the second coordinate

Memory hook: c comes before s in the alphabet, and x comes before y.

**Worked example.** The terminal side of θ meets the unit circle at $(0.8, -0.6)$. What is $\\sin\\theta$?

**Step 1.** Sine is the y-coordinate.

**Step 2.** The y-coordinate is −0.6, so $\\sin\\theta = -0.6$. Keep the negative sign.

### Reference angles

The two axes split the plane into four **quadrants**, numbered I to IV counterclockwise from the upper right. The **reference angle** is the small angle (under 90°) between the terminal side and the **x-axis**.

| Angle ends in | Reference angle |
|---|---|
| Quadrant II (90° to 180°) | $180^\\circ - \\theta$ |
| Quadrant III (180° to 270°) | $\\theta - 180^\\circ$ |
| Quadrant IV (270° to 360°) | $360^\\circ - \\theta$ |

Example: 300° ends in Quadrant IV, so its reference angle is $360^\\circ - 300^\\circ = 60^\\circ$.

### The beginner's trap

Swapping the coordinates. Cosine is x and sine is y, never the other way around. And a reference angle is always measured to the x-axis, never to the y-axis.`,
    },
    {
      id: 'uctf1-q1',
      type: 'quiz' as const,
      question: `What is 210° expressed in radians?`,
      options: [`$\\frac{7\\pi}{12}$`, `$\\frac{6\\pi}{7}$`, `$\\frac{7\\pi}{6}$`, `$\\frac{7\\pi}{3}$`],
      correctAnswer: 2,
      explanation: `Multiply by $\\frac{\\pi}{180}$: $\\frac{210\\pi}{180} = \\frac{7\\pi}{6}$ after dividing the top and bottom by 30. $\\frac{6\\pi}{7}$ turns the simplified fraction upside down. $\\frac{7\\pi}{12}$ divides by 360 instead of 180, and $\\frac{7\\pi}{3}$ divides by 90.`,
    },
    {
      id: 'uctf1-q2',
      type: 'quiz' as const,
      question: `What is $\\frac{4\\pi}{5}$ radians expressed in degrees?`,
      options: [`72°`, `144°`, `225°`, `288°`],
      correctAnswer: 1,
      explanation: `Replace π with 180°: $\\frac{4(180^\\circ)}{5} = 4(36^\\circ) = 144^\\circ$. 288° replaces π with 360°, and 72° replaces it with 90°. 225° flips the fraction and computes $\\frac{5(180^\\circ)}{4}$.`,
    },
    {
      id: 'uctf1-q3',
      type: 'quiz' as const,
      question: `The terminal side of angle θ, drawn in standard position, meets the unit circle at the point $(-0.28, 0.96)$. What is $\\sin\\theta$?`,
      options: [`$-0.96$`, `$-0.28$`, `$0.28$`, `$0.96$`],
      correctAnswer: 3,
      explanation: `On the unit circle the point is $(\\cos\\theta, \\sin\\theta)$, so the sine is the y-coordinate, 0.96. −0.28 is the x-coordinate, which is the cosine. 0.28 is the cosine with its sign dropped, and −0.96 moves the negative sign from x onto y.`,
    },
    {
      id: 'uctf1-q4',
      type: 'quiz' as const,
      question: `What is the reference angle for an angle of 130°?`,
      options: [`−50°`, `40°`, `50°`, `230°`],
      correctAnswer: 2,
      explanation: `130° ends in Quadrant II, so the reference angle is $180^\\circ - 130^\\circ = 50^\\circ$. 40° measures to the y-axis at 90° instead of the x-axis. −50° uses the Quadrant III rule, $\\theta - 180^\\circ$, and 230° uses the Quadrant IV rule, $360^\\circ - \\theta$; a reference angle is always between 0° and 90°.`,
    },
  ],
}
