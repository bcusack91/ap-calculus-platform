export const physics1AngularMomentumPart4Data = {
  topicSlug: 'angular-momentum',
  sections: [
    {
      id: 'am4-intro',
      type: 'text' as const,
      content: `
# 🔒 Conservation of Angular Momentum

**Part 4 of 7 — No External Torque → $L$ is Conserved**

Just as linear momentum is conserved when there is no external force, angular momentum is conserved when there is **no external torque**.
      `
    },
    {
      id: 'am4-conservation',
      type: 'text' as const,
      content: `
## The Conservation Law

If $\\tau_{\\text{net, ext}} = 0$, then:

$$L_i = L_f$$
$$I_i \\omega_i = I_f \\omega_f$$

### What Counts as "No External Torque"?

External torque is zero when:
- No external forces act on the system
- External forces act at the axis of rotation ($r = 0$)
- External forces are parallel to the axis

### Key Consequence

If $I$ **decreases** → $\\omega$ must **increase** (and vice versa) to keep $L$ constant.

$$\\omega_f = \\frac{I_i}{I_f} \\omega_i$$

### Important Distinction

Angular momentum is conserved, but rotational kinetic energy is generally **NOT** conserved when $I$ changes:

$$KE_f = \\frac{1}{2}I_f\\omega_f^2 = \\frac{I_i}{I_f} \\times \\frac{1}{2}I_i\\omega_i^2 = \\frac{I_i}{I_f} KE_i$$

If $I$ decreases, $KE$ **increases** — the energy comes from internal work (muscles, etc.).
      `
    },
    {
      id: 'am4-collisions',
      type: 'text' as const,
      content: `
## Rotational Collisions

When two rotating objects interact (e.g., a disk drops onto a turntable), angular momentum is conserved:

$$I_1\\omega_1 + I_2\\omega_2 = (I_1 + I_2)\\omega_f$$

### Example

A disk ($I_1 = 2$ $\\text{kg·m}^{2}$, $\\omega_1 = 10$ rad/s) has a ring ($I_2 = 3$ $\\text{kg·m}^{2}$, initially at rest) dropped on top:

$$2(10) + 3(0) = (2 + 3)\\omega_f$$
$$\\omega_f = 20/5 = 4 \\text{ rad/s}$$

Note: KE is NOT conserved (this is an inelastic rotational "collision").
      `
    },
    {
      id: 'am4-concept-quiz',
      type: 'multiple-choice' as const,
      content: `
**Conservation Quiz** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Angular momentum is conserved when:',
            options: [
              'No forces act on the system',
              'No external torques act on the system',
              'The system has constant angular velocity',
              'The rotational kinetic energy is constant'
            ],
            correctAnswer: 1,
            explanation: 'Conservation of angular momentum requires zero net external torque. Forces can still act — they just must not produce a net torque about the chosen axis.'
          },
          {
            question: 'A rotating platform has $I = 10$ $\\text{kg·m}^{2}$ and $\\omega = 5$ rad/s. A person on the platform pulls weights inward, reducing $I$ to 6 $\\text{kg·m}^{2}$. The new $\\omega$ is:',
            options: [
              '3 rad/s',
              '5 rad/s',
              '8.3 rad/s',
              '6.5 rad/s'
            ],
            correctAnswer: 2,
            explanation: '$I_i\\omega_i = I_f\\omega_f$: $(10)(5) = (6)\\omega_f$, so $\\omega_f = 50/6 = 8.33$ rad/s. Assuming kinetic energy is conserved instead gives $5\\sqrt{10/6} \\approx 6.5$ rad/s, and inverting the ratio gives 3 rad/s.'
          },
          {
            question: 'When a figure skater pulls in her arms and spins faster, her kinetic energy:',
            options: [
              'Decreases, since her muscles absorb energy',
              'Stays the same',
              'Increases',
              'Is converted into angular momentum'
            ],
            correctAnswer: 2,
            explanation: '$KE_f = \\frac{I_i}{I_f} KE_i$. Since $I_f < I_i$, $KE_f > KE_i$. The extra KE comes from the work done by her muscles pulling her arms in.'
          }
        ]
      }
    },
    {
      id: 'am4-calculation-drill',
      type: 'input-boxes' as const,
      content: `
**Conservation Calculations** 🧮

1) A turntable ($I = 0.5$ $\\text{kg·m}^{2}$) spins at 8 rad/s. A 2 kg block of clay ($I = mr^2$, $r = 0.3$ m) is dropped on it. What is the final $\\omega$? (in rad/s, round to 3 significant figures)

2) A skater with $I = 4$ $\\text{kg·m}^{2}$ and $\\omega = 6$ rad/s pulls in her arms to $I = 1.5$ $\\text{kg·m}^{2}$. What is her new $\\omega$? (in rad/s)

3) In problem 2, by what factor does her KE increase? (round to 3 significant figures)
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['5.88', '16', '2.67'],
        hint1: '$I_{\\text{clay}} = mr^2 = 2(0.09) = 0.18$ $\\text{kg·m}^{2}$. $(0.5)(8) = (0.5 + 0.18)\\omega_f$',
        hint2: '$(4)(6) = (1.5)\\omega_f$',
        hint3: '$KE_f/KE_i = I_i/I_f = 4/1.5$',
        explanation: '1) $I_{\\text{clay}} = mr^2 = 2(0.3)^2 = 0.18$ $\\text{kg·m}^{2}$, so $I_f = 0.5 + 0.18 = 0.68$ $\\text{kg·m}^{2}$. $(0.5)(8) = (0.68)\\omega_f$, so $\\omega_f = 4.0/0.68 = 5.88$ rad/s. 2) $\\omega_f = 24/1.5 = 16$ rad/s. 3) $KE_f/KE_i = I_i/I_f = 4/1.5 = 2.67$.'
      }
    },
    {
      id: 'am4-dropdown-review',
      type: 'dropdown-select' as const,
      content: `
**Conservation Concepts** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: 'When a spinning skater pulls their arms in, angular velocity:',
            options: ['increases', 'decreases', 'stays the same', 'reverses direction'],
            correctIndex: 0,
            explanation: 'When $I$ decreases (arms pulled in), $\\omega$ must increase to keep $L = I\\omega$ constant.'
          },
          {
            label: 'When angular momentum is conserved but rotational inertia changes, kinetic energy:',
            options: ['is also conserved along with $L$', 'always increases whenever $I$ changes', 'always decreases whenever $I$ changes', 'may increase or decrease'],
            correctIndex: 3,
            explanation: 'KE is not necessarily conserved when $I$ changes. It increases when $I$ decreases and vice versa.'
          },
          {
            label: 'Conservation of angular momentum requires:',
            options: ['no net external force on the system', 'zero net external torque', 'constant velocity', 'constant angular velocity'],
            correctIndex: 1,
            explanation: 'Conservation of angular momentum requires zero net external torque, not zero force.'
          }
        ]
      }
    },
    {
      id: 'am4-exit-quiz',
      type: 'multiple-choice' as const,
      content: `
**Part Check: Conservation of Angular Momentum** ✅
      `,
      exercise: {
        questions: [
          {
            question: 'Two disks ($I_1 = 3$ $\\text{kg·m}^{2}$, $\\omega_1 = 8$ rad/s and $I_2 = 5$ $\\text{kg·m}^{2}$, $\\omega_2 = -2$ rad/s) are pressed together. Their final common $\\omega$ is:',
            options: [
              '1.75 rad/s',
              '4.25 rad/s',
              '4.67 rad/s',
              '3.0 rad/s'
            ],
            correctAnswer: 0,
            explanation: '$L_i = (3)(8) + (5)(-2) = 24 - 10 = 14$ $\\text{kg·m}^{2}/\\text{s}$. $L_f = (3 + 5)\\omega_f = 8\\omega_f$, so $\\omega_f = 14/8 = 1.75$ rad/s. Dropping the minus sign on disk 2 gives $34/8 = 4.25$ rad/s; dividing by $I_1$ alone gives $14/3 = 4.67$ rad/s; averaging the two angular velocities gives 3.0 rad/s.'
          },
          {
            question: 'A child stands at the edge of a spinning merry-go-round and walks to the center. The merry-go-round:',
            options: [
              'Slows down, since its rotational inertia decreases',
              'Speeds up',
              'Maintains the same angular velocity',
              'Speeds up briefly, then returns to its original rate'
            ],
            correctAnswer: 1,
            explanation: 'Walking to the center reduces $I$ (less mass at large $r$). By conservation of $L$, $\\omega$ increases.'
          }
        ]
      }
    }
  ]
}
