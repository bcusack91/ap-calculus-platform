export const physics1UniformCircularMotionPart2Data = {
  topicSlug: 'uniform-circular-motion',
  sections: [
    {
      id: 'uc2-intro',
      type: 'text' as const,
      content: `
# 🎯 Centripetal Acceleration

**Part 2 of 7 — Uniform Circular Motion**

Even though an object in uniform circular motion moves at constant speed, it is **always accelerating**. This acceleration — called **centripetal acceleration** — points toward the center of the circle and changes the direction of velocity.

**In this lesson you will learn:**
- Why constant speed still requires acceleration
- The formula $a_c = v^2/r$
- Equivalent forms using period and frequency
- How to calculate centripetal acceleration in real scenarios
      `
    },
    {
      id: 'uc2-derivation',
      type: 'text' as const,
      content: `
## Why Is There Acceleration?

**Acceleration** = rate of change of **velocity** (a vector).

Even if speed (magnitude) is constant, the **direction** of velocity is continuously changing as the object moves around the circle. A change in velocity — in any way — requires acceleration.

## The Centripetal Acceleration Formula

$$a_c = \\frac{v^2}{r}$$

### Equivalent Forms

Since $v = 2\\pi r/T$:

$$a_c = \\frac{v^2}{r} = \\frac{(2\\pi r/T)^2}{r} = \\frac{4\\pi^2 r}{T^2}$$

Since $f = 1/T$:

$$a_c = 4\\pi^2 r f^2$$

| Formula | When to Use |
|---------|-------------|
| $a_c = v^2/r$ | When speed and radius are known |
| $a_c = 4\\pi^2 r/T^2$ | When period and radius are known |
| $a_c = 4\\pi^2 rf^2$ | When frequency and radius are known |

### Key Relationships
- $a_c \\propto v^2$: doubling speed → **4×** the acceleration
- $a_c \\propto 1/r$: at constant speed, larger radius → **less** acceleration
- $a_c \\propto r$ (at constant $T$): at constant period, larger radius → **more** acceleration
      `
    },
    {
      id: 'uc2-concept-quiz',
      type: 'multiple-choice' as const,
      content: `
**Centripetal Acceleration Concepts** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A car rounds a curve at 20 m/s. If it rounds the same curve at 40 m/s, the centripetal acceleration:',
            options: [
              'Doubles',
              'Triples',
              'Quadruples',
              'Halves'
            ],
            correctAnswer: 2,
            explanation: '$a_c = v^2/r$. Doubling $v$ gives $a_c = (2v)^2/r = 4v^2/r$. Acceleration quadruples.'
          },
          {
            question: 'Two objects move in circles at the same speed. Object A has radius $r$ and Object B has radius $2r$. Which has greater centripetal acceleration?',
            options: [
              'Object A',
              'Object B',
              'They are equal',
              'Cannot determine'
            ],
            correctAnswer: 0,
            explanation: '$a_c = v^2/r$. Same speed, but A has smaller $r$, so A has greater acceleration. $a_A/a_B = r_B/r_A = 2$.'
          },
          {
            question: 'An object moves in a circle of radius 2 m with period 4 s. Its centripetal acceleration is closest to:',
            options: [
              '$2.5$ $\\text{m/s}^{2}$',
              '$5$ $\\text{m/s}^{2}$',
              '$10$ $\\text{m/s}^{2}$',
              '$20$ $\\text{m/s}^{2}$'
            ],
            correctAnswer: 1,
            explanation: '$a_c = 4\\pi^2 r/T^2 = 4(9.87)(2)/16 = 78.96/16 \\approx 4.9$ $\\text{m/s}^{2}$ $\\approx 5$ $\\text{m/s}^{2}$. Forgetting to square $T$ gives about 20, using $2T$ instead of $T^2$ gives about 10, and putting $2r$ in the denominator of $v^2/r$ gives about 2.5.'
          }
        ]
      }
    },
    {
      id: 'uc2-calculations',
      type: 'input-boxes' as const,
      content: `
**Centripetal Acceleration Calculations** 🧮

1) A car rounds a curve of radius 50 m at 20 m/s. What is the centripetal acceleration $(in m/s^{2})$?

2) A record player rotates at 45 RPM. A coin is placed 10 cm from the center. What is the centripetal acceleration of the coin (in $\\text{m/s}^{2}$, round to 3 significant figures)?

3) A ball on a string moves in a circle at $v = 6$ m/s with $a_c = 18$ $\\text{m/s}^{2}$. What is the radius of the circle (in m)?
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['8', '2.22', '2'],
        hint1: '$a_c = v^2/r = 400/50$.',
        hint2: 'Convert 45 RPM to Hz: $f = 45/60 = 0.75$ Hz. Then $a_c = 4\\pi^2 rf^2$.',
        hint3: '$r = v^2/a_c$.',
        explanation: '1) $a_c = 20^2/50 = 400/50 = 8$ $\\text{m/s}^{2}$. 2) $f = 45/60 = 0.75$ Hz and $r = 0.10$ m. $a_c = 4\\pi^2 rf^2 = 39.48(0.10)(0.5625) \\approx 2.22$ $\\text{m/s}^{2}$. Check: $v = 2\\pi(0.10)(0.75) = 0.471$ m/s and $v^2/r = 0.222/0.10 = 2.22$ $\\text{m/s}^{2}$. 3) $r = v^2/a_c = 36/18 = 2$ m.'
      }
    },
    {
      id: 'uc2-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Proportional Reasoning** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: 'Tripling the speed while keeping the radius constant changes centripetal acceleration by a factor of:',
            options: ['3', '6', '9', '1/3'],
            correctIndex: 2,
            explanation: '$a_c = v^2/r$. Tripling $v$: $a_c \\propto (3v)^2 = 9v^2$. Factor of 9.'
          },
          {
            label: 'Halving the radius while keeping the speed constant changes centripetal acceleration by a factor of:',
            options: ['1/2', '2', '4', '1/4'],
            correctIndex: 1,
            explanation: '$a_c = v^2/r$. Halving $r$: $a_c \\propto 1/(r/2) = 2/r$. Factor of 2.'
          },
          {
            label: 'Doubling both the speed and radius changes centripetal acceleration by a factor of:',
            options: ['1 (no change)', '2', '4', '1/2'],
            correctIndex: 1,
            explanation: '$a_c = v^2/r$. Double both: $a_c = (2v)^2/(2r) = 4v^2/(2r) = 2v^2/r$. Factor of 2.'
          }
        ]
      }
    },
    {
      id: 'uc2-exit-quiz',
      type: 'multiple-choice' as const,
      content: `
**Part Check: Centripetal Acceleration** ✅
      `,
      exercise: {
        questions: [
          {
            question: 'The Moon orbits Earth at $v \\approx 1000$ m/s with orbital radius $r \\approx 3.8 \\times 10^8$ m. Its centripetal acceleration is approximately:',
            options: [
              '$0.003$ $\\text{m/s}^{2}$',
              '$0.03$ $\\text{m/s}^{2}$',
              '$0.3$ $\\text{m/s}^{2}$',
              '$3$ $\\text{m/s}^{2}$'
            ],
            correctAnswer: 0,
            explanation: '$a_c = v^2/r = (1000)^2/(3.8 \\times 10^8) = 10^6/3.8 \\times 10^8 = 2.6 \\times 10^{-3} \\approx 0.003$ $\\text{m/s}^{2}$.'
          },
          {
            question: 'A centrifuge spins a sample at 3000 RPM in a circle of radius 0.15 m. The centripetal acceleration (in terms of $g = 10$ $\\text{m/s}^{2}$) is approximately:',
            options: [
              '30$g$',
              '240$g$',
              '1500$g$',
              '14,800$g$'
            ],
            correctAnswer: 2,
            explanation: '$f = 3000/60 = 50$ Hz. $a_c = 4\\pi^2(0.15)(50)^2 = 4(9.87)(0.15)(2500) = 14{,}805$ $\\text{m/s}^{2}$ $\\approx 1480g \\approx 1500g$. Forgetting to square $f$ gives about $30g$, using $2\\pi$ instead of $4\\pi^2$ gives about $240g$, and 14,800 is the answer in $\\text{m/s}^{2}$ before dividing by $g$.'
          }
        ]
      }
    }
  ]
}
