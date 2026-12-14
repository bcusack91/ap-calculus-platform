export const physics1AngularMomentumPart7Data = {
  topicSlug: 'angular-momentum',
  sections: [
    {
      id: 'am7-intro',
      type: 'text' as const,
      content: `
# 🎓 Synthesis & AP Review

**Part 7 of 7 — Angular Momentum**

Let's synthesize everything about angular momentum and tackle AP-level questions.
      `
    },
    {
      id: 'am7-summary',
      type: 'text' as const,
      content: `
## Complete Summary

### Angular Momentum
$$L = I\\omega \\quad \\text{(rigid body)} \\qquad L = mvr \\quad \\text{(point mass)}$$

### Newton's Second Law (Rotational)
$$\\tau_{\\text{net}} = I\\alpha = \\frac{\\Delta L}{\\Delta t}$$

### Rotational Kinetic Energy
$$KE_{\\text{rot}} = \\frac{1}{2}I\\omega^2$$

### Conservation of Angular Momentum
$$\\text{If } \\tau_{\\text{net, ext}} = 0: \\quad I_i\\omega_i = I_f\\omega_f$$

### Key Relationships
- $L$ conserved ↔ no external torque
- When $I$ decreases → $\\omega$ increases → $KE$ increases (internal work done)
- Rotational "collisions": $I_1\\omega_1 + I_2\\omega_2 = (I_1 + I_2)\\omega_f$
      `
    },
    {
      id: 'am7-ap-quiz1',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Questions — Set 1** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A disk spins freely on a frictionless axle. A second disk, initially not rotating, is dropped onto it along the same axis, and friction between them soon makes the two spin together. Compared with just before the drop, the two-disk system has:',
            options: [
              'Angular momentum and kinetic energy both unchanged',
              'The same angular momentum but a smaller kinetic energy',
              'Less angular momentum and unchanged kinetic energy',
              'Less of both, because friction acts between disks'
            ],
            correctAnswer: 1,
            explanation: 'The friction torques between the disks are internal to the two-disk system and the axle exerts no torque, so the total angular momentum is conserved. Like a perfectly inelastic collision, the disks end up turning together, so kinetic energy decreases: friction converts part of it to thermal energy.'
          },
          {
            question: 'A point mass $m$ moves in a straight line with velocity $v$ at a perpendicular distance $d$ from a point P. Its angular momentum about P is:',
            options: [
              'Zero, since it moves in a straight line',
              '$mvd$',
              '$mv/d$',
              '$md^2v$'
            ],
            correctAnswer: 1,
            explanation: 'Even for linear motion, the angular momentum about any point is $L = mvr_{\\perp} = mvd$, where $d$ is the perpendicular distance from the path to the point.'
          },
          {
            question: 'A top spinning upright on a table gradually slows down. Its angular momentum decreases because:',
            options: [
              'Angular momentum is never conserved for spinning objects',
              'Gravity on its center of mass exerts a torque about its axis',
              'Friction at the tip exerts a torque that opposes the spin',
              'Its rotational inertia grows as its spin slows'
            ],
            correctAnswer: 2,
            explanation: 'Friction at the tip exerts a torque opposite the spin, and that angular impulse reduces $L$. Gravity on an upright top acts along the spin axis, so it exerts no torque about that axis, and the top\'s rotational inertia does not change as it slows.'
          }
        ]
      }
    },
    {
      id: 'am7-calculation',
      type: 'input-boxes' as const,
      content: `
**AP Calculation Practice** 🧮

1) A solid cylinder ($M = 10$ kg, $R = 0.2$ m) starts from rest and a constant torque of 4 N·m is applied. What is its angular momentum after 5 seconds? $(in kg\\cdot m^{2}/s)$

2) A hoop (mass 2 kg, radius 0.5 m) rolls without slipping at 3 m/s. What is its total kinetic energy? (in J)

3) A child ($m = 30$ kg) runs at 4 m/s tangent to the edge of a stationary merry-go-round (uniform disk, $M = 100$ kg, $R = 2$ m) and jumps on. What is the final angular velocity? (in rad/s, round to 3 significant figures)
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['20', '18', '0.750'],
        hint1: '$\\tau = \\Delta L/\\Delta t \\Rightarrow \\Delta L = \\tau \\cdot t = 4(5)$',
        hint2: 'For a hoop rolling: $KE = mv^2$ (translational + rotational both equal $\\frac{1}{2}mv^2$)',
        hint3: '$L_i = mvR = 30(4)(2) = 240$. $I_f = \\frac{1}{2}(100)(4) + 30(4) = 200 + 120 = 320$. $\\omega_f = L/I_f$.',
        explanation: '1) $\\Delta L = \\tau t = 4(5) = 20$ $\\text{kg·m}^{2}/\\text{s}$. 2) Hoop: $KE = \\frac{1}{2}mv^2 + \\frac{1}{2}(mR^2)(v/R)^2 = \\frac{1}{2}mv^2 + \\frac{1}{2}mv^2 = mv^2 = 2(9) = 18$ J. 3) $L_i = 240$ $\\text{kg·m}^{2}/\\text{s}$. $I_f = 200 + 120 = 320$ $\\text{kg·m}^{2}$. $\\omega_f = 240/320 = 0.750$ rad/s.'
      }
    },
    {
      id: 'am7-dropdown-review',
      type: 'dropdown-select' as const,
      content: `
**Comprehensive Review** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: 'The expression for angular momentum L is:',
            options: ['$I\\omega$', '$I\\alpha$', '$\\tau\\theta$', '$\\tfrac{1}{2} I\\omega^{2}$'],
            correctIndex: 0,
            explanation: 'Angular momentum is $L = I\\omega$.'
          },
          {
            label: 'Angular momentum is conserved when there is:',
            options: ['no net external force on the system', 'zero net external torque', 'zero angular velocity about the axis', 'constant rotational inertia'],
            correctIndex: 1,
            explanation: 'Conservation of angular momentum requires zero net external torque.'
          },
          {
            label: 'When rotational inertia decreases and angular momentum is conserved, kinetic energy:',
            options: ['increases', 'decreases, since the inward pull does negative work', 'stays the same', 'depends on the details'],
            correctIndex: 0,
            explanation: 'When $I$ decreases and $L$ is conserved, $KE = L^2/(2I)$ increases.'
          },
          {
            label: 'Is kinetic energy conserved in rotational collisions?',
            options: ['yes, always', 'no, never', 'only in elastic collisions', 'only when L is conserved'],
            correctIndex: 2,
            explanation: 'Kinetic energy is conserved only in elastic collisions. In inelastic rotational collisions (e.g., objects sticking together), KE decreases.'
          }
        ]
      }
    },
    {
      id: 'am7-exit-quiz',
      type: 'multiple-choice' as const,
      content: `
**Final AP Review** ✅
      `,
      exercise: {
        questions: [
          {
            question: 'A disk ($I = 4$ $\\text{kg·m}^{2}$) rotates at 5 rad/s. A torque of 8 N·m acts for 3 seconds in the direction of rotation. The final angular velocity is:',
            options: [
              '7 rad/s',
              '11 rad/s',
              '13 rad/s',
              '17 rad/s'
            ],
            correctAnswer: 1,
            explanation: '$\\alpha = \\tau/I = 8/4 = 2$ $\\text{rad/s}^{2}$. $\\omega_f = \\omega_i + \\alpha t = 5 + 2(3) = 11$ rad/s.'
          },
          {
            question: 'Planet A has twice the mass and half the orbital radius of Planet B. Both are in circular orbits around the same star. The ratio $L_A/L_B$ is:',
            options: [
              '$\\sqrt{2}$',
              '$1$',
              '$2$',
              '$1/\\sqrt{2}$'
            ],
            correctAnswer: 0,
            explanation: 'For circular orbits: $L = mvr$. Orbital velocity: $v = \\sqrt{GM_{\\text{star}}/r}$. $L = m\\sqrt{GM_{\\text{star}}/r} \\cdot r = m\\sqrt{GM_{\\text{star}} r}$. $L_A/L_B = (2m)(\\sqrt{r/2})/(m\\sqrt{r}) = 2/\\sqrt{2} = \\sqrt{2}$.'
          }
        ]
      }
    }
  ]
}
