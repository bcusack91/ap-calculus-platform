export const lessonData = {
  topicSlug: 'act-unit-circle-trig-graphs-thirty-plus-act',
  sections: [
    {
      id: 'uctt1-solve',
      type: 'text' as const,
      content: `# Unit Circle, Trig Graphs & Identities: 30+

**Part 1 of 3 — Solving on an Interval and Quadrant Logic**

Reminder: the reference angle is measured to the x-axis, and the signs follow All Students Take Calculus (all in I, sine in II, tangent in III, cosine in IV).

### Every solution in an interval

Hard items ask for **all** solutions in an interval such as $0 \\le x < 2\\pi$. Three moves:

1. Isolate the trig function and note its sign.
2. Find the reference angle from the size of the value.
3. Place that reference angle in **every** quadrant where the sign matches.

**Worked example.** For $0 \\le x < 2\\pi$, solve $2\\cos x + \\sqrt{3} = 0$.

- $\\cos x = -\\frac{\\sqrt{3}}{2}$. The size $\\frac{\\sqrt{3}}{2}$ is $\\cos\\frac{\\pi}{6}$, so the reference angle is $\\frac{\\pi}{6}$.
- Cosine is negative in Quadrants II and III.
- $x = \\pi - \\frac{\\pi}{6} = \\frac{5\\pi}{6}$ and $x = \\pi + \\frac{\\pi}{6} = \\frac{7\\pi}{6}$.

**Traps.** Dropping the minus sign gives $\\frac{\\pi}{6}$ and $\\frac{11\\pi}{6}$. Using the quadrants where sine is negative gives $\\frac{7\\pi}{6}$ and $\\frac{11\\pi}{6}$. Matching $\\frac{\\sqrt{3}}{2}$ to 60° instead of 30° gives $\\frac{2\\pi}{3}$ and $\\frac{4\\pi}{3}$. Expect all three among the choices.

### Squares double the work

With $\\sin^2 x$ or $\\cos^2 x$, the square root has **two** signs. For $0^\\circ \\le x < 360^\\circ$, $4\\cos^2 x = 1$ gives $\\cos x = \\pm\\frac{1}{2}$: a 60° reference angle in all four quadrants, so 60°, 120°, 240° and 300°. Taking only the positive root finds half the answers.`,
    },
    {
      id: 'uctt1-q1',
      type: 'quiz' as const,
      question: `For $0 \\le x < 2\\pi$, what are all the solutions of $\\sqrt{2}\\cos x + 1 = 0$?`,
      options: [
        `$\\frac{\\pi}{4}$ and $\\frac{7\\pi}{4}$`,
        `$\\frac{3\\pi}{4}$ and $\\frac{5\\pi}{4}$`,
        `$\\frac{3\\pi}{4}$ and $\\frac{7\\pi}{4}$`,
        `$\\frac{5\\pi}{4}$ and $\\frac{7\\pi}{4}$`,
      ],
      correctAnswer: 1,
      explanation: `Solve for the cosine: $\\cos x = -\\frac{1}{\\sqrt{2}} = -\\frac{\\sqrt{2}}{2}$, so the reference angle is $\\frac{\\pi}{4}$, and cosine is negative in Quadrants II and III, giving $\\frac{3\\pi}{4}$ and $\\frac{5\\pi}{4}$. $\\frac{\\pi}{4}$ and $\\frac{7\\pi}{4}$ solve $\\cos x = +\\frac{\\sqrt{2}}{2}$, ignoring the sign. $\\frac{5\\pi}{4}$ and $\\frac{7\\pi}{4}$ use the quadrants where sine is negative, and $\\frac{3\\pi}{4}$ and $\\frac{7\\pi}{4}$ use the quadrants where tangent is negative.`,
    },
    {
      id: 'uctt1-q2',
      type: 'quiz' as const,
      question: `For $0^\\circ \\le x < 360^\\circ$, which list gives all the solutions of $4\\sin^2 x = 3$?`,
      options: [
        `60° and 120°`,
        `60° and 300°`,
        `60°, 120°, 240° and 300°`,
        `30°, 150°, 210° and 330°`,
      ],
      correctAnswer: 2,
      explanation: `$\\sin^2 x = \\frac{3}{4}$, so $\\sin x = \\pm\\frac{\\sqrt{3}}{2}$, a 60° reference angle in all four quadrants: 60°, 120°, 240° and 300°. 60° and 120° keep only the positive square root. 60° and 300° place the reference angle where cosine is positive, and the 30° list reads $\\frac{\\sqrt{3}}{2}$ as the sine of 30°, when it is the cosine of 30°.`,
    },
    {
      id: 'uctt1-quadrants',
      type: 'text' as const,
      content: `### Locating an angle with no π

An angle such as 4.5 radians has no π to cancel. Compare it with the quadrant borders as decimals:

| Border | $\\frac{\\pi}{2}$ | $\\pi$ | $\\frac{3\\pi}{2}$ | $2\\pi$ |
|---|---|---|---|---|
| Radians | 1.57 | 3.14 | 4.71 | 6.28 |

4.5 lies between 3.14 and 4.71, so it ends in Quadrant III. For 6.28 or more, subtract 6.28 first. **Trap:** reading 4.5 as 4.5°, or checking only that it is past 1.57.

### Signs of combinations

Replace each function by its sign, then combine.

- Products and quotients: an even number of negatives gives a positive.
- Same-sign values added keep that sign. A positive minus a negative is positive.
- A **difference of two same-sign values** has no fixed sign.
- Two conditions pin the quadrant: $\\sin\\theta\\cos\\theta > 0$ means I or III, and a second condition picks one.

**Worked example.** For $\\pi < \\theta < \\frac{3\\pi}{2}$, which must be negative: $\\sin\\theta\\tan\\theta$, $\\sin\\theta\\cos\\theta$, $\\cos\\theta - \\sin\\theta$, or $\\tan\\theta - \\sin\\theta$?

In Quadrant III, sine and cosine are negative and tangent is positive.

- $\\sin\\theta\\tan\\theta$: negative times positive, **negative**. This is the answer.
- $\\sin\\theta\\cos\\theta$: two negatives, positive.
- $\\tan\\theta - \\sin\\theta$: positive minus negative, positive.
- $\\cos\\theta - \\sin\\theta$: at 200° it is about $-0.94 - (-0.34) = -0.60$, but at 250° it is about $-0.34 - (-0.94) = 0.60$.

**Trap.** Choosing the difference because both parts are negative. "Must" means every angle in the interval, and the difference is negative for only some of them.`,
    },
    {
      id: 'uctt1-q3',
      type: 'quiz' as const,
      question: `An angle θ in standard position measures 5.5 radians. Which statement about θ is true?`,
      options: [
        `$\\sin\\theta < 0$ and $\\cos\\theta > 0$`,
        `$\\sin\\theta > 0$ and $\\cos\\theta > 0$`,
        `$\\sin\\theta > 0$ and $\\cos\\theta < 0$`,
        `$\\sin\\theta < 0$ and $\\cos\\theta < 0$`,
      ],
      correctAnswer: 0,
      explanation: `5.5 lies between $\\frac{3\\pi}{2} \\approx 4.71$ and $2\\pi \\approx 6.28$, so θ ends in Quadrant IV, where sine is negative and cosine is positive. Both positive reads the angle as 5.5°, in Quadrant I. Both negative checks only that 5.5 is past π and stops at Quadrant III, and the Quadrant II signs come from checking only that 5.5 is past $\\frac{\\pi}{2}$.`,
    },
    {
      id: 'uctt1-q4',
      type: 'quiz' as const,
      question: `For an angle θ, $\\sin\\theta\\cos\\theta > 0$ and $\\sin\\theta + \\cos\\theta < 0$. Which of the following could be the measure of θ?`,
      options: [`$\\frac{\\pi}{6}$`, `$\\frac{5\\pi}{6}$`, `$\\frac{4\\pi}{3}$`, `$\\frac{7\\pi}{4}$`],
      correctAnswer: 2,
      explanation: `A positive product means sine and cosine share a sign (Quadrant I or III), and a negative sum means that shared sign is negative, so θ is in Quadrant III, and $\\frac{4\\pi}{3}$ (240°) is there. $\\frac{\\pi}{6}$ satisfies the product but its sum is positive. $\\frac{5\\pi}{6}$ has a negative sum but a negative product, and $\\frac{7\\pi}{4}$ fails both, with a negative product and a sum of 0.`,
    },
  ],
}
