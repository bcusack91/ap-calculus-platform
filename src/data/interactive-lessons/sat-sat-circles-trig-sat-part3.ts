export const satCirclesTrigPart3Data = {
  topicSlug: 'sat-circles-trig-sat',
  sections: [
    {
      id: 'sat-ct3-intro',
      type: 'text' as const,
      content: `
# 📏 Right Triangle Trigonometry

**Part 3 of 7 — SOH-CAH-TOA, Finding Sides & Angles, Special Triangles**

For a right triangle with an acute angle $\\theta$:

| Ratio | Formula | Mnemonic |
|-------|---------|----------|
| $\\sin \\theta$ | $\\frac{\\text{opposite}}{\\text{hypotenuse}}$ | **S**OH |
| $\\cos \\theta$ | $\\frac{\\text{adjacent}}{\\text{hypotenuse}}$ | **C**AH |
| $\\tan \\theta$ | $\\frac{\\text{opposite}}{\\text{adjacent}}$ | **T**OA |

Also: $\\tan \\theta = \\frac{\\sin \\theta}{\\cos \\theta}$

**SAT Tip:** The SAT provides the reference formulas for special triangles on the formula sheet, but memorizing them saves precious time.
      `
    },
    {
      id: 'sat-ct3-special',
      type: 'text' as const,
      content: `## Sine, Cosine and Tangent of 30°, 45° and 60°

These come straight from the two special right triangles (taught in Lines, Angles & Triangles): sides $1 : 1 : \\sqrt{2}$ for 45-45-90 and $1 : \\sqrt{3} : 2$ for 30-60-90.

| Angle | $\\sin$ | $\\cos$ | $\\tan$ |
|-------|---------|---------|---------|
| $30°$ | $\\frac{1}{2}$ | $\\frac{\\sqrt{3}}{2}$ | $\\frac{1}{\\sqrt{3}}$ |
| $45°$ | $\\frac{\\sqrt{2}}{2}$ | $\\frac{\\sqrt{2}}{2}$ | $1$ |
| $60°$ | $\\frac{\\sqrt{3}}{2}$ | $\\frac{1}{2}$ | $\\sqrt{3}$ |

**Using a value to find a side:** a right triangle has a $30°$ angle and hypotenuse $14$. The side opposite $30°$ is $14 \\sin 30° = 7$, and the side next to it is $14 \\cos 30° = 7\\sqrt{3}$.`
    },
    {
      id: 'sat-ct3-examples',
      type: 'text' as const,
      content: `## Worked Examples

**Example 1:** In a right triangle, $\\sin A = \\frac{5}{13}$. Find $\\cos A$.

1. Opposite $= 5$, hypotenuse $= 13$.
2. Adjacent $= \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12$.
3. $\\cos A = \\frac{12}{13}$.

**Example 2:** A ladder leans against a wall, making a $60°$ angle with the ground. If the foot of the ladder is $4$ meters from the wall, how long is the ladder?

1. The side adjacent to $60°$ is $4$ m, and we want the hypotenuse.
2. $\\cos 60° = \\frac{4}{\\text{hyp}} \\Rightarrow \\frac{1}{2} = \\frac{4}{\\text{hyp}} \\Rightarrow \\text{hyp} = 8$ m.

**Example 3 — From a ratio to the sides:** In right triangle $ABC$ with the right angle at $B$, $\\tan A = \\frac{5}{12}$ and the hypotenuse is $39$.

1. A ratio of $5 : 12$ for the legs means the sides are $5k$, $12k$, $13k$.
2. $13k = 39$, so $k = 3$: the sides are $15$, $36$ and $39$.
3. Perimeter $= 90$; area $= \\frac{1}{2}(15)(36) = 270$.

**SAT Tip:** A trig ratio gives the SHAPE of the triangle, not its size. Find the scale factor $k$ before you answer.`
    },
    {
      id: 'sat-ct3-mcq1',
      type: 'multiple-choice' as const,
      content: `
**Practice — Right Triangle Trig** 🔍
      `,
      exercise: {
        questions: [
          {
            question: 'In right triangle $ABC$ with right angle at $C$, $BC = 8$ and $AC = 15$. What is $\\tan A$?',
            options: ['$\\frac{8}{15}$', '$\\frac{15}{8}$', '$\\frac{8}{17}$', '$\\frac{15}{17}$'],
            correctAnswer: 0,
            explanation: 'Angle $A$ sees opposite side $BC = 8$ and adjacent side $AC = 15$. $\\tan A = \\frac{\\text{opp}}{\\text{adj}} = \\frac{8}{15}$.'
          },
          {
            question: 'An equilateral triangle has side length $10$. What is the height?',
            options: ['$5$', '$5\\sqrt{2}$', '$5\\sqrt{3}$', '$10\\sqrt{3}$'],
            correctAnswer: 2,
            explanation: 'Splitting the equilateral triangle creates a $30\\text{-}60\\text{-}90$ triangle with short leg $5$. The height (long leg) is $5\\sqrt{3}$.'
          }
        ]
      }
    },
    {
      id: 'sat-ct3-input',
      type: 'input-boxes' as const,
      content: `
**Compute each value.** 🧮

1) In a right triangle, the legs are $9$ and $12$. What is the hypotenuse?

2) $\\sin 30° + \\cos 60° = ?$ (enter a decimal or fraction)

3) A $45\\text{-}45\\text{-}90$ triangle has hypotenuse $10$. What is the length of each leg? Round to the nearest hundredth.
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['15', '1', '7.07'],
        hint1: '$\\sqrt{9^2 + 12^2} = \\sqrt{81+144} = \\sqrt{225} = 15$.',
        hint2: '$\\sin 30° = \\frac{1}{2}$ and $\\cos 60° = \\frac{1}{2}$. Sum $= 1$.',
        hint3: 'Leg $= \\frac{10}{\\sqrt{2}} = \\frac{10\\sqrt{2}}{2} = 5\\sqrt{2} \\approx 7.07$.',
        explanation: '1) Classic $3\\text{-}4\\text{-}5$ triple, scaled by $3$: $9\\text{-}12\\text{-}15$. 2) Both equal $\\frac{1}{2}$; sum is $1$. 3) $5\\sqrt{2} \\approx 7.07$.'
      }
    },
    {
      id: 'sat-ct3-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Match each trig expression to its value.** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: '$\\sin 45°$',
            options: ['$\\frac{1}{2}$', '$\\frac{\\sqrt{2}}{2}$', '$\\frac{\\sqrt{3}}{2}$', '$1$']
          },
          {
            label: '$\\cos 30°$',
            options: ['$\\frac{1}{2}$', '$\\frac{\\sqrt{2}}{2}$', '$\\frac{\\sqrt{3}}{2}$', '$0$']
          },
          {
            label: '$\\tan 60°$',
            options: ['$1$', '$\\frac{\\sqrt{3}}{3}$', '$\\sqrt{3}$', '$\\frac{1}{2}$']
          }
        ],
        correctAnswers: ['$\\frac{\\sqrt{2}}{2}$', '$\\frac{\\sqrt{3}}{2}$', '$\\sqrt{3}$'],
        hint1: '$\\sin 45°$ from the $1:1:\\sqrt{2}$ triangle gives $\\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$.',
        hint2: '$\\cos 30°$ from the $1:\\sqrt{3}:2$ triangle: adjacent is $\\sqrt{3}$, hypotenuse is $2$.',
        hint3: '$\\tan 60° = \\frac{\\sqrt{3}}{1} = \\sqrt{3}$.',
        explanation: 'These values come directly from the special right triangle side ratios.'
      }
    },
    {
      id: 'sat-ct3-sat-style',
      type: 'multiple-choice' as const,
      content: `
**SAT-Style Questions** 📋
      `,
      exercise: {
        questions: [
          {
            question: 'In a right triangle, $\\cos B = \\frac{3}{5}$. What is $\\sin B$?',
            options: ['$\\frac{3}{5}$', '$\\frac{4}{5}$', '$\\frac{5}{4}$', '$\\frac{4}{3}$'],
            correctAnswer: 1,
            explanation: 'Adjacent $= 3$, hypotenuse $= 5$, opposite $= \\sqrt{25 - 9} = 4$. $\\sin B = \\frac{4}{5}$. This is a $3\\text{-}4\\text{-}5$ triangle.'
          },
          {
            question: 'A ramp rises $6$ feet over a horizontal distance of $6\\sqrt{3}$ feet. What angle does the ramp make with the ground?',
            options: ['$30°$', '$45°$', '$60°$', '$90°$'],
            correctAnswer: 0,
            explanation: '$\\tan \\theta = \\frac{6}{6\\sqrt{3}} = \\frac{1}{\\sqrt{3}}$. Since $\\tan 30° = \\frac{1}{\\sqrt{3}}$, the angle is $30°$.'
          }
        ]
      }
    },
    {
      id: 'sat-ct3-apps',
      type: 'text' as const,
      content: `## Angles of Elevation and Depression

Both are measured from the HORIZONTAL: elevation looks up, depression looks down. The angle of depression from a cliff top to a boat equals the angle of elevation from the boat to the cliff top.

### Worked Example 4: One Triangle

| Step | Work |
|---|---|
| **Problem** | From a point $30$ m from the base of a tower, the angle of elevation of the top is $60°$. How tall is the tower? |
| **Which ratio?** | Height is opposite, $30$ is adjacent: tangent |
| **Solve** | $\\tan 60° = \\frac{h}{30}$ → $h = 30\\sqrt{3} \\approx 52$ m |

### Worked Example 5: A Given Sine, an Unknown Side

| Step | Work |
|---|---|
| **Problem** | A ramp rises at an angle $x$ with $\\sin x = 0.6$. Its horizontal run is $12$ feet. How high does it rise? |
| **Find the missing ratio** | $\\cos x = \\sqrt{1 - 0.36} = 0.8$, so $\\tan x = \\frac{0.6}{0.8} = 0.75$ |
| **Solve** | Rise $= 12 \\tan x = 9$ feet |

### Worked Example 6: Two Sightings

| Step | Work |
|---|---|
| **Problem** | From point $A$ the angle of elevation of a balloon is $45°$. From point $B$, which is $20$ m closer and on the same side, it is $60°$. How high is the balloon? |
| **Two triangles, one height** | From $A$: $h = d$. From $B$: $h = (d - 20)\\sqrt{3}$ |
| **Solve** | $d = (d - 20)\\sqrt{3}$ → $d = \\frac{20\\sqrt{3}}{\\sqrt{3} - 1} \\approx 47.3$ m |

When the angles are not special, the question gives the tangent values or lets you use the calculator. The set-up is the same: one tangent equation per sighting, then equate or subtract. Two legs of a climb at different angles simply add: total rise $= d_1 \\sin a + d_2 \\sin b$.`
    },
    {
      id: 'sat-ct3-apps-quiz',
      type: 'multiple-choice' as const,
      content: '**Trig in Context** 🎯',
      exercise: {
        questions: [
          {
            question: 'From the top of a cliff $40$ m high, the angle of depression to a boat is $30°$. How far, in meters, is the boat from the base of the cliff?',
            options: ['$40\\sqrt{3}$', '$\\frac{40\\sqrt{3}}{3}$', '$20$', '$80$'],
            correctAnswer: 0,
            explanation: 'The angle of elevation from the boat is also $30°$: $\\tan 30° = \\frac{40}{d}$, so $d = \\frac{40}{1/\\sqrt{3}} = 40\\sqrt{3}$. $80$ is the straight-line distance from the boat to the cliff top.'
          },
          {
            question: 'For an acute angle $A$, $\\sin A = \\frac{5}{13}$. The side across from angle $A$ in a right triangle has length $15$. What is the length of the side next to angle $A$ (not the hypotenuse)?',
            options: ['$36$', '$12$', '$39$', '$24$'],
            correctAnswer: 0,
            explanation: 'Opposite and hypotenuse are in ratio $5 : 13$, so the sides are $5k$, $12k$, $13k$ with $5k = 15$: $k = 3$. The adjacent side is $12k = 36$. $39$ is the hypotenuse, and $12$ forgets to scale.'
          },
          {
            question: 'A kite string is pulled straight and is $50$ m long. It makes an angle $x$ with the level ground, where $\\cos x = 0.8$. How many meters above the ground is the kite?',
            options: ['$30$', '$40$', '$37.5$', '$62.5$'],
            correctAnswer: 0,
            explanation: '$\\sin x = \\sqrt{1 - 0.64} = 0.6$, and the height is opposite the angle: $50(0.6) = 30$. $40$ uses the cosine, which gives the distance along the ground.'
          }
        ]
      }
    }
  ]
}
