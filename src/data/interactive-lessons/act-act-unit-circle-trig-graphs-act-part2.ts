export const actUnitCirclePart2Data = {
  topicSlug: 'act-unit-circle-trig-graphs-act',
  sections: [
    {
      id: 'uct2-values',
      type: 'text' as const,
      content: `
# Unit Circle, Trig Graphs & Identities

**Part 2 of 3 — One Trig Value from Another & Identities**

### From one value to the others

1. **Draw a reference triangle** from the given ratio, ignoring the sign.
2. **Find the third side** with the Pythagorean theorem. Watch for 3-4-5, 5-12-13, 8-15-17 and 7-24-25.
3. **Write the ratio you need**, then attach the sign for the quadrant.

### Worked example

Angle θ is in Quadrant III and $\\sin\\theta = -\\frac{8}{17}$. What is $\\tan\\theta$?

1. Opposite 8, hypotenuse 17.
2. Adjacent: $\\sqrt{17^2 - 8^2} = \\sqrt{225} = 15$.
3. The size of the tangent is $\\frac{8}{15}$, and tangent is positive in Quadrant III, so $\\tan\\theta = \\frac{8}{15}$.

When the question does not name the quadrant, the signs do. "$\\cos\\theta < 0$ and $\\tan\\theta > 0$" can only mean Quadrant III.

### A point on the terminal side

If the terminal side of θ passes through $(x, y)$, let $r = \\sqrt{x^2 + y^2}$, the distance from the origin. Then

$$\\sin\\theta = \\frac{y}{r}, \\qquad \\cos\\theta = \\frac{x}{r}, \\qquad \\tan\\theta = \\frac{y}{x}$$

Through $(-3, 4)$: $r = 5$, so $\\sin\\theta = \\frac{4}{5}$, $\\cos\\theta = -\\frac{3}{5}$ and $\\tan\\theta = -\\frac{4}{3}$. The signs of x and y carry the quadrant for you, and $r$ is always positive.

### A value given as a letter

If $\\sin x = k$ for an acute angle $x$, draw a triangle with opposite side $k$ and hypotenuse 1. The adjacent side is $\\sqrt{1 - k^2}$, so $\\cos x = \\sqrt{1 - k^2}$ and $\\tan x = \\frac{k}{\\sqrt{1 - k^2}}$.

**Trap:** forgetting the sign. A positive value and its negative twin usually both appear in the choices, and only the quadrant tells them apart.
`,
    },
    {
      id: 'uct2-q1',
      type: 'quiz' as const,
      question: 'Angle θ is in Quadrant IV and $\\cos\\theta = \\frac{12}{13}$. What is $\\tan\\theta$?',
      options: ['$-\\frac{12}{5}$', '$-\\frac{5}{12}$', '$-\\frac{5}{13}$', '$\\frac{5}{12}$'],
      correctAnswer: 1,
      explanation:
        'The reference triangle has adjacent 12 and hypotenuse 13, so the opposite side is 5 and the tangent has size $\\frac{5}{12}$. Tangent is negative in Quadrant IV, giving $-\\frac{5}{12}$. $\\frac{5}{12}$ leaves off the sign, $-\\frac{12}{5}$ turns the ratio upside down, and $-\\frac{5}{13}$ is $\\sin\\theta$.',
    },
    {
      id: 'uct2-q2',
      type: 'quiz' as const,
      question:
        'The terminal side of angle θ, drawn in standard position, passes through the point $(-15, 8)$. What is $\\sin\\theta$?',
      options: ['$-\\frac{15}{17}$', '$-\\frac{8}{15}$', '$\\frac{8}{17}$', '$\\frac{15}{17}$'],
      correctAnswer: 2,
      explanation:
        '$r = \\sqrt{225 + 64} = 17$, and $\\sin\\theta = \\frac{y}{r} = \\frac{8}{17}$. $-\\frac{15}{17}$ is $\\frac{x}{r}$, the cosine, and $\\frac{15}{17}$ is that cosine with its sign dropped. $-\\frac{8}{15}$ is $\\frac{y}{x}$, the tangent.',
    },
    {
      id: 'uct2-identities',
      type: 'text' as const,
      content: `
### Reciprocal and quotient identities

| Function | Equals |
|---|---|
| $\\csc\\theta$ (cosecant) | $\\frac{1}{\\sin\\theta}$ |
| $\\sec\\theta$ (secant) | $\\frac{1}{\\cos\\theta}$ |
| $\\cot\\theta$ (cotangent) | $\\frac{1}{\\tan\\theta} = \\frac{\\cos\\theta}{\\sin\\theta}$ |
| $\\tan\\theta$ | $\\frac{\\sin\\theta}{\\cos\\theta}$ |

Secant goes with **cosine** and cosecant goes with **sine**. A reciprocal keeps the sign: if $\\cos\\theta = -\\frac{2}{7}$, then $\\sec\\theta = -\\frac{7}{2}$.

### The Pythagorean identity

$$\\sin^2\\theta + \\cos^2\\theta = 1$$

Here $\\sin^2\\theta$ means $(\\sin\\theta)^2$. The identity holds for every angle, so $\\sin^2 23^\\circ + \\cos^2 23^\\circ = 1$ with no calculator. Learn the rearranged forms too: $1 - \\sin^2\\theta = \\cos^2\\theta$ and $1 - \\cos^2\\theta = \\sin^2\\theta$. Dividing every term by $\\cos^2\\theta$ gives $\\tan^2\\theta + 1 = \\sec^2\\theta$.

### Simplifying an expression

1. Rewrite everything in sines and cosines.
2. Cancel common factors.
3. Look for a Pythagorean pattern.

### Worked example

Which expression is equivalent to $\\cot\\theta\\,(1 - \\cos^2\\theta)$?

1. Pattern: $1 - \\cos^2\\theta = \\sin^2\\theta$.
2. Sines and cosines: $\\frac{\\cos\\theta}{\\sin\\theta} \\cdot \\sin^2\\theta$.
3. Cancel one $\\sin\\theta$: the result is $\\sin\\theta\\cos\\theta$.

**Backup method:** on a calculator, put θ = 20° into the original expression and into each choice. The original gives about 0.321, and so does $\\sin 20^\\circ\\cos 20^\\circ$. Avoid 45°, where sine and cosine are equal.

**Trap:** the Pythagorean identity is about squares. $1 - \\sin\\theta$ is not $\\cos\\theta$.
`,
    },
    {
      id: 'uct2-q3',
      type: 'quiz' as const,
      question:
        'For all θ where the expression is defined, $\\dfrac{\\sec\\theta}{\\csc\\theta}$ is equivalent to which expression?',
      options: ['$\\cot\\theta$', '$\\dfrac{1}{\\sin\\theta\\cos\\theta}$', '$\\sin\\theta\\cos\\theta$', '$\\tan\\theta$'],
      correctAnswer: 3,
      explanation:
        'Rewrite: $\\frac{1}{\\cos\\theta} \\div \\frac{1}{\\sin\\theta} = \\frac{1}{\\cos\\theta} \\cdot \\sin\\theta = \\tan\\theta$. $\\cot\\theta$ pairs secant with sine and cosecant with cosine. $\\frac{1}{\\sin\\theta\\cos\\theta}$ multiplies the two reciprocals instead of dividing them, and $\\sin\\theta\\cos\\theta$ forgets that secant and cosecant are reciprocals at all.',
    },
    {
      id: 'uct2-q4',
      type: 'quiz' as const,
      question: 'If $\\sin\\theta = \\frac{2}{3}$, what is the value of $\\cos^2\\theta$?',
      options: ['$\\frac{1}{3}$', '$\\frac{4}{9}$', '$\\frac{5}{9}$', '$\\frac{\\sqrt{5}}{3}$'],
      correctAnswer: 2,
      explanation:
        '$\\cos^2\\theta = 1 - \\sin^2\\theta = 1 - \\frac{4}{9} = \\frac{5}{9}$. $\\frac{1}{3}$ subtracts $\\frac{2}{3}$ without squaring it, and $\\frac{4}{9}$ is $\\sin^2\\theta$ itself. $\\frac{\\sqrt{5}}{3}$ takes a square root that was not asked for: it is the size of $\\cos\\theta$, not $\\cos^2\\theta$.',
    },
  ],
}
