import { inclineAtwoodFig } from './physics1-figures'

export const physics1InclinedPlanesPart4Data = {
  topicSlug: 'inclined-planes',
  sections: [
    {
      id: 'ip4-intro',
      type: 'text' as const,
      content: `
# 🔗 Connected Systems on Inclines

**Part 4 of 7 — Inclined Planes**

Many AP Physics problems involve objects connected by strings over pulleys, with one or both on inclines. These are classic **Atwood-on-incline** problems. The key: all connected objects share the same magnitude of acceleration.
      `
    },
    {
      id: 'ip4-setup',
      type: 'text' as const,
      figure: inclineAtwoodFig,
      content: `
## The Classic Setup

### Object on Incline + Hanging Mass

A block of mass $m_1$ sits on an incline of angle $\\theta$, connected by a string over a frictionless pulley to a hanging mass $m_2$.

**For $m_1$ (on the incline, taking up-the-slope as positive):**
$$T - m_1 g\\sin\\theta = m_1 a$$

**For $m_2$ (hanging, taking downward as positive):**
$$m_2 g - T = m_2 a$$

### Solving for Acceleration

Add the equations to eliminate $T$:
$$m_2 g - m_1 g\\sin\\theta = (m_1 + m_2)a$$

$$\\boxed{a = \\frac{m_2 g - m_1 g\\sin\\theta}{m_1 + m_2}}$$

### Solving for Tension

Substitute $a$ back into either equation:
$$T = m_2(g - a) = \\frac{m_1 m_2 g(1 + \\sin\\theta)}{m_1 + m_2}$$

### Direction Check
- If $m_2 g > m_1 g\\sin\\theta$: the hanging mass falls and $m_1$ goes up the incline
- If $m_2 g < m_1 g\\sin\\theta$: $m_1$ slides down and $m_2$ rises
      `
    },
    {
      id: 'ip4-example',
      type: 'text' as const,
      content: `
## Worked Example

$m_1 = 4$ kg on a frictionless 30° incline, connected to $m_2 = 3$ kg hanging ($g = 10$ $\\text{m/s}^{2}$).

**Driving force:** $m_2 g - m_1 g\\sin 30° = 30 - 20 = 10$ N

**Total mass:** $m_1 + m_2 = 7$ kg

**Acceleration:** $a = 10/7 \\approx 1.43$ $\\text{m/s}^{2}$

**Tension:** $T = m_2(g - a) = 3(10 - 1.43) = 25.7$ N

**Check:** For $m_1$: $T - m_1 g\\sin 30° = 25.7 - 20 = 5.7$ N. $m_1 a = 4 \\times 1.43 = 5.7$ N. ✅

## With Friction

If the incline has friction ($\\mu_k$), add friction to $m_1$\'s equation:

**$m_1$ sliding up:** $T - m_1 g\\sin\\theta - \\mu_k m_1 g\\cos\\theta = m_1 a$

$$a = \\frac{m_2 g - m_1 g\\sin\\theta - \\mu_k m_1 g\\cos\\theta}{m_1 + m_2}$$
      `
    },
    {
      id: 'ip4-mc',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🧠
      `,
      exercise: {
        questions: [
          {
            question: 'In a pulley system with $m_1$ on a frictionless incline and $m_2$ hanging, the system is in equilibrium when:',
            options: [
              '$m_1 = m_2$',
              '$m_2 = m_1 \\sin\\theta$',
              '$m_2 = m_1 \\cos\\theta$',
              '$m_2 = m_1 \\tan\\theta$'
            ],
            correctAnswer: 1,
            explanation: 'Equilibrium: $m_2 g = m_1 g\\sin\\theta$, so $m_2 = m_1 \\sin\\theta$.'
          },
          {
            question: '$m_1 = 5$ kg on a frictionless 37° incline, $m_2 = 2$ kg hanging ($\\sin 37° = 0.60$). Which way does the system accelerate?',
            options: [
              '$m_2$ falls (pulling $m_1$ up)',
              '$m_1$ slides down (pulling $m_2$ up)',
              'System is in equilibrium',
              'Cannot be determined'
            ],
            correctAnswer: 1,
            explanation: '$m_1 g\\sin 37° = 30$ N vs $m_2 g = 20$ N. Since $30 > 20$, $m_1$ slides down the incline.'
          },
          {
            question: 'Adding friction to the incline (where $m_1$ is sliding down):',
            options: [
              'Increases the acceleration of both masses',
              'Decreases the acceleration',
              'Has no effect since friction is perpendicular to the string',
              'Reverses the direction of motion'
            ],
            correctAnswer: 1,
            explanation: 'When $m_1$ slides down, friction acts up the slope, opposing motion and reducing the net driving force. This decreases the acceleration.'
          }
        ]
      }
    },
    {
      id: 'ip4-calculations',
      type: 'input-boxes' as const,
      content: `
**Connected System Calculations** 🧮

$m_1 = 6$ kg on a frictionless 30° incline, connected over a pulley to $m_2 = 5$ kg hanging freely ($g = 10$ $\\text{m/s}^{2}$, $\\sin 30° = 0.50$).

1) What is the net driving force of the system (in N)?

2) What is the acceleration (in $\\text{m/s}^{2}$)?

3) What is the tension in the string (in N)?

*Round all answers to 3 significant figures.*
      `,
      exercise: {
        questions: [{ question: '1)', answer: '20', acceptableAnswers: ['20', '20.0'] }, { question: '2)', answer: '1.82', acceptableAnswers: ['1.82', '1.8', '1.818'] }, { question: '3)', answer: '40.9', acceptableAnswers: ['40.9', '41', '41.0', '40.91'] }],
        hint1: 'Net force = $m_2 g - m_1 g\\sin 30° = 50 - 30$.',
        hint2: '$a = 20/(6 + 5) = 20/11$.',
        hint3: '$T = m_2(g - a) = 5(10 - 1.818)$. Or $T = m_1 g\\sin 30° + m_1 a = 30 + 6(1.818) = 30 + 10.9 = 40.9$.',
        explanation: '1) $50 - 30 = 20$ N. 2) $a = 20/11 \\approx 1.82$ $\\text{m/s}^{2}$. 3) $T = 5(10 - 1.818) = 40.9$ N.'
      }
    },
    {
      id: 'ip4-dropdown',
      type: 'dropdown-select' as const,
      content: `
**System Analysis** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: 'In a connected incline-pulley system, if you increase the incline angle (all else equal), the tension in the string:',
            options: ['Increases', 'Decreases if $m_2$ is the heavier mass', 'Stays the same, since $m_2$ is unchanged', 'Could go either way, depending on which mass wins'],
            correctIndex: 0,
            explanation: 'Solving the two Newton\'s second law equations gives $T = \\frac{m_1 m_2 g(1 + \\sin\\theta)}{m_1 + m_2}$, and the same result holds whichever way the system accelerates. Since $\\sin\\theta$ grows with $\\theta$, the tension increases.'
          },
          {
            label: 'The string in a connected system has the same tension on both sides because:',
            options: ['Newton\'s Third Law pairs the two string forces', 'Both masses have the same acceleration', 'The string is massless and the pulley frictionless', 'The pulley turns at constant speed'],
            correctIndex: 2,
            explanation: 'A massless string transmits force without "using up" any net force to accelerate itself. A frictionless pulley redirects the string without changing the tension.'
          },
          {
            label: 'Both objects in a connected system have the same magnitude of acceleration because:',
            options: ['They have the same mass', 'The string is inextensible', 'Gravity is constant', 'The pulley is frictionless'],
            correctIndex: 1,
            explanation: 'An inextensible (non-stretchy) string means both objects move the same distance in the same time, so they have the same acceleration magnitude.'
          }
        ]
      }
    },
    {
      id: 'ip4-exit-quiz',
      type: 'multiple-choice' as const,
      content: `
**Part Check** ✅
      `,
      exercise: {
        questions: [
          {
            question: 'A 3 kg block on a frictionless 53° incline is connected to a 4 kg hanging mass ($g = 10$ $\\text{m/s}^{2}$, $\\sin 53° = 0.80$). What is the acceleration?',
            options: [
              '3.1 $\\text{m/s}^{2}$',
              '2.3 $\\text{m/s}^{2}$',
              '4.0 $\\text{m/s}^{2}$',
              '5.7 $\\text{m/s}^{2}$'
            ],
            correctAnswer: 1,
            explanation: 'Net force = $m_2 g - m_1 g\\sin 53° = 40 - 24 = 16$ N. $a = 16/7 \\approx 2.3$ $\\text{m/s}^{2}$. Dividing by the hanging mass alone gives 4.0, ignoring the incline block\'s weight component gives 5.7, and using $\\cos 53°$ gives 3.1.'
          },
          {
            question: 'For the system above, the tension in the string is approximately:',
            options: [
              '24 N',
              '30.9 N',
              '40 N',
              '49.1 N'
            ],
            correctAnswer: 1,
            explanation: '$T = m_2(g - a) = 4(10 - 2.29) \\approx 30.9$ N. Check: $T = m_1 g\\sin 53° + m_1 a = 24 + 3(2.29) \\approx 30.9$ N. The 24 N and 40 N values are the two weight terms, and 49.1 N comes from $m_2(g + a)$, a sign slip.'
          }
        ]
      }
    }
  ]
}
