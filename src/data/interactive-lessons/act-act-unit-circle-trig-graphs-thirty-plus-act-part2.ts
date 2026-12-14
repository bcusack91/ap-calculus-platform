export const lessonData = {
  topicSlug: 'act-unit-circle-trig-graphs-thirty-plus-act',
  sections: [
    {
      id: 'uctt2-values',
      type: 'text' as const,
      content: `# Unit Circle, Trig Graphs & Identities: 30+

**Part 2 of 3 — One Value from Another, and Identity Algebra**

Reminder: build the reference triangle from the sizes, then give each value the sign of its quadrant.

### Two conditions fix the quadrant

Hard items hide the quadrant inside sign conditions. Find the quadrant first, and only then attach signs.

**Worked example.** $\\tan\\theta = \\frac{7}{24}$ and $\\cos\\theta < 0$. What is $\\csc\\theta$?

- Tangent positive: Quadrant I or III. Cosine negative: Quadrant II or III. Both: **Quadrant III**.
- Legs 7 and 24 give hypotenuse $\\sqrt{49 + 576} = 25$.
- Sine is negative in Quadrant III: $\\sin\\theta = -\\frac{7}{25}$, so $\\csc\\theta = -\\frac{25}{7}$.

**Traps.** $\\frac{25}{7}$ ignores the quadrant. $-\\frac{7}{25}$ stops at the sine. $-\\frac{25}{24}$ is the secant, from flipping the wrong function.

### A terminal side on a line

If the terminal side lies on $y = mx$, pick a point on the line **in the stated quadrant**, find $r = \\sqrt{x^2 + y^2}$, and use $\\sin\\theta = \\frac{y}{r}$, $\\cos\\theta = \\frac{x}{r}$, $\\tan\\theta = m$.

Example: on $y = 3x$ in Quadrant III, use $(-1, -3)$. Then $r = \\sqrt{10}$ and $\\cos\\theta = -\\frac{1}{\\sqrt{10}} = -\\frac{\\sqrt{10}}{10}$. **Trap:** $(1, 3)$ is on the same line but in Quadrant I, and it flips every sign.

### A value given as a letter

If x is acute and $\\sin x = a$, draw opposite side $a$ and hypotenuse 1. The adjacent side is $\\sqrt{1 - a^2}$, so $\\cos x = \\sqrt{1 - a^2}$ and $\\tan x = \\frac{a}{\\sqrt{1 - a^2}}$. **Trap:** forgetting the square root leaves $1 - a^2$, which is $\\cos^2 x$.`,
    },
    {
      id: 'uctt2-q1',
      type: 'quiz' as const,
      question: `If $\\cos\\theta = \\frac{5}{13}$ and $\\cot\\theta < 0$, what is $\\csc\\theta$?`,
      options: [`$-\\frac{13}{12}$`, `$-\\frac{12}{13}$`, `$\\frac{13}{12}$`, `$\\frac{13}{5}$`],
      correctAnswer: 0,
      explanation: `Cosine is positive in Quadrants I and IV, and a negative cotangent means a negative tangent (Quadrants II and IV), so θ is in Quadrant IV. The 5-12-13 triangle gives $\\sin\\theta = -\\frac{12}{13}$, so $\\csc\\theta = -\\frac{13}{12}$. $\\frac{13}{12}$ ignores the quadrant sign, $-\\frac{12}{13}$ stops at the sine, and $\\frac{13}{5}$ is the secant, the reciprocal of the cosine.`,
    },
    {
      id: 'uctt2-q2',
      type: 'quiz' as const,
      question: `The terminal side of angle θ, drawn in standard position, lies in Quadrant IV on the line $4x + 3y = 0$. What is $\\cos\\theta$?`,
      options: [`$-\\frac{4}{3}$`, `$-\\frac{4}{5}$`, `$-\\frac{3}{5}$`, `$\\frac{3}{5}$`],
      correctAnswer: 3,
      explanation: `The line is $y = -\\frac{4}{3}x$, and $(3, -4)$ is a point on it in Quadrant IV, so $r = \\sqrt{9 + 16} = 5$ and $\\cos\\theta = \\frac{x}{r} = \\frac{3}{5}$. $-\\frac{3}{5}$ uses the Quadrant II point $(-3, 4)$. $-\\frac{4}{5}$ is $\\frac{y}{r}$, the sine, and $-\\frac{4}{3}$ is the slope, which is the tangent.`,
    },
    {
      id: 'uctt2-identities',
      type: 'text' as const,
      content: `### Simplifying: four moves

1. Rewrite every function in sines and cosines.
2. Swap with a Pythagorean form: $1 - \\sin^2\\theta = \\cos^2\\theta$, $\\sec^2\\theta - 1 = \\tan^2\\theta$, $\\csc^2\\theta - 1 = \\cot^2\\theta$.
3. **Factor** a difference of squares: $1 - \\sin^2\\theta = (1 - \\sin\\theta)(1 + \\sin\\theta)$, and $\\sec^2\\theta - 1 = (\\sec\\theta - 1)(\\sec\\theta + 1)$.
4. Combine fractions over a common denominator, then cancel **factors**, never single terms.

**Worked example.** For all θ where it is defined, $\\sec\\theta - \\cos\\theta$ is equivalent to which expression?

- In cosines: $\\frac{1}{\\cos\\theta} - \\cos\\theta = \\frac{1 - \\cos^2\\theta}{\\cos\\theta}$.
- Pythagorean swap: $\\frac{\\sin^2\\theta}{\\cos\\theta}$.
- Split one sine off: $\\sin\\theta \\cdot \\frac{\\sin\\theta}{\\cos\\theta} = \\sin\\theta\\tan\\theta$.

**Traps.** Writing $\\frac{1}{\\cos\\theta} - \\cos\\theta$ as $\\frac{1 - \\cos\\theta}{\\cos\\theta}$, which forgets to multiply the second term by the denominator. Writing $\\tan^2\\theta = 1 - \\sec^2\\theta$, with the sign backward.

### Check by plugging in

When the choices look alike, test one angle. At θ = 60°: $\\sin\\theta \\approx 0.866$, $\\cos\\theta = 0.5$, $\\tan\\theta \\approx 1.732$, $\\sec\\theta = 2$. Above, $\\sec\\theta - \\cos\\theta = 1.5$ and $\\sin\\theta\\tan\\theta = 0.866 \\times 1.732 \\approx 1.5$, a match. Only the equivalent choice matches. Avoid 0°, 45° and 90°, where choices tie or are undefined.

**Trap.** Mixing the reciprocal pairs: secant goes with cosine, cosecant with sine.`,
    },
    {
      id: 'uctt2-q3',
      type: 'quiz' as const,
      question: `For all values of θ where the expression is defined, $\\dfrac{\\tan^{2}\\theta}{\\sec\\theta + 1}$ is equivalent to which expression?`,
      options: [`$\\sec\\theta + 1$`, `$1 - \\sec\\theta$`, `$\\sec\\theta - 1$`, `$\\cos\\theta - 1$`],
      correctAnswer: 2,
      explanation: `Replace $\\tan^2\\theta$ with $\\sec^2\\theta - 1 = (\\sec\\theta - 1)(\\sec\\theta + 1)$ and cancel the factor $\\sec\\theta + 1$, leaving $\\sec\\theta - 1$. Check at 60°: $3 \\div 3 = 1$ and $2 - 1 = 1$. $\\sec\\theta + 1$ keeps the factor that cancels, $1 - \\sec\\theta$ uses $\\tan^2\\theta = 1 - \\sec^2\\theta$ with the sign backward, and $\\cos\\theta - 1$ treats secant as if it were cosine.`,
    },
    {
      id: 'uctt2-q4',
      type: 'quiz' as const,
      question: `For all values of θ where the expression is defined, $\\dfrac{\\cos\\theta}{1 - \\sin\\theta} - \\tan\\theta$ is equivalent to which expression?`,
      options: [`$\\cos\\theta - \\tan\\theta$`, `$\\sec\\theta$`, `$\\cos\\theta$`, `$\\csc\\theta$`],
      correctAnswer: 1,
      explanation: `Over the common denominator $(1 - \\sin\\theta)\\cos\\theta$ the numerator is $\\cos^2\\theta - \\sin\\theta + \\sin^2\\theta = 1 - \\sin\\theta$, which cancels and leaves $\\frac{1}{\\cos\\theta} = \\sec\\theta$. $\\cos\\theta$ writes the final fraction upside down, and $\\csc\\theta$ mixes up the reciprocal of cosine with that of sine. $\\cos\\theta - \\tan\\theta$ drops the $\\sin\\theta$ from the first denominator.`,
    },
  ],
}
