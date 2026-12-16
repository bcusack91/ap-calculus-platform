export const physics2KineticTheoryPart4Data = {
  topicSlug: 'kinetic-theory',
  sections: [
    {
      id: 'kt4-intro',
      type: 'text' as const,
      content: `
# Pressure from Molecular Collisions

**Part 4 of 7: Building Pressure One Impulse at a Time**

A gas pushes on its container because its particles keep hitting the walls. Each hit is tiny, but there are so many that the wall feels a steady average force. Pressure is that average force per unit area, $P = F/A$.

## One Molecule, One Wall

Take a cube of side $L$ and one molecule of mass $m$ whose velocity has a component $v_x$ toward the right wall. In an elastic collision with the wall, $v_x$ reverses and the other components are unchanged.

- The molecule's momentum changes by $\\Delta p_x = (-mv_x) - (mv_x) = -2mv_x$.
- By Newton's third law, the molecule gives the wall an impulse of $+2mv_x$.
- After bouncing, it crosses the box and back, a distance $2L$, before hitting the same wall again. That takes $\\Delta t = 2L/v_x$.

So the **average force** this molecule exerts on the wall is

$$F_1 = \\frac{\\text{impulse}}{\\text{time between hits}} = \\frac{2mv_x}{2L/v_x} = \\frac{mv_x^2}{L}$$

Notice that $v_x$ appears **twice**: a faster molecule hits **harder** (bigger impulse) and **more often** (shorter time between hits). That is why the force depends on $v_x^2$.
      `,
      figure: {
        svg: '<svg viewBox="0 0 340 200" xmlns="http://www.w3.org/2000/svg"><defs><marker id="kt4ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><g class="fig-muted" stroke="currentColor" stroke-width="1.2"><line x1="290" y1="40" x2="306" y2="26"/><line x1="290" y1="54" x2="306" y2="40"/><line x1="290" y1="68" x2="306" y2="54"/><line x1="290" y1="82" x2="306" y2="68"/><line x1="290" y1="96" x2="306" y2="82"/><line x1="290" y1="110" x2="306" y2="96"/><line x1="290" y1="124" x2="306" y2="110"/><line x1="290" y1="138" x2="306" y2="124"/><line x1="290" y1="152" x2="306" y2="138"/><line x1="290" y1="166" x2="306" y2="152"/><line x1="290" y1="180" x2="306" y2="166"/></g><line x1="290" y1="25" x2="290" y2="185" stroke="currentColor" stroke-width="4"/><text x="296" y="18" font-size="12" fill="currentColor">wall</text><g class="fig-accent"><circle cx="120" cy="60" r="9" fill="currentColor"/><line x1="132" y1="60" x2="210" y2="60" stroke="currentColor" stroke-width="2.5" marker-end="url(#kt4ar)"/><text x="150" y="48" font-size="13" fill="currentColor">before: +vx</text></g><g class="fig-accent-2"><circle cx="210" cy="130" r="9" fill="currentColor"/><line x1="198" y1="130" x2="120" y2="130" stroke="currentColor" stroke-width="2.5" marker-end="url(#kt4ar)"/><text x="122" y="118" font-size="13" fill="currentColor">after: −vx</text></g><line x1="286" y1="100" x2="244" y2="100" stroke="currentColor" stroke-width="2.5" marker-end="url(#kt4ar)"/><text x="196" y="170" font-size="12" fill="currentColor">force of wall</text><text x="196" y="184" font-size="12" fill="currentColor">on molecule</text><line x1="250" y1="160" x2="262" y2="106" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3"/><g fill="currentColor" font-size="12"><text x="20" y="64">mass m</text></g></svg>',
        alt: 'A molecule of mass m moves to the right toward a wall with velocity +vx, shown as a blue arrow. After the collision it moves to the left with velocity −vx, shown as a red arrow. A black arrow at the wall points left, labeled force of wall on molecule.',
        caption: 'Figure 1. In an elastic collision the molecule\'s $x$-velocity reverses. The wall pushes the molecule left, so the molecule pushes the wall right with an impulse of $2mv_x$.',
        size: 'md'
      }
    },
    {
      id: 'kt4-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: One Collision**
      `,
      exercise: {
        questions: [
          {
            question: `A molecule of mass $m$ hits a wall head-on at speed $v$ and bounces straight back elastically. What is the magnitude of the impulse it delivers to the wall?`,
            options: [`$2mv$`, `$mv$`, `$\\tfrac{1}{2}mv$`, `$0$`],
            correctAnswer: 0,
            explanation: `Its momentum goes from $+mv$ to $-mv$, a change of magnitude $2mv$, and the wall receives an equal and opposite impulse. The value $mv$ would apply if the molecule stuck to the wall, and zero confuses the unchanged speed with an unchanged momentum.`
          },
          {
            question: `If every molecule in a gas moved twice as fast, by what factor would the average force on a wall change?`,
            options: [`$4$`, `$2$`, `$\\sqrt{2}$`, `$8$`],
            correctAnswer: 0,
            explanation: `Each hit delivers twice the impulse, and hits happen twice as often, so the average force rises by $2 \\times 2 = 4$. This is the $v^2$ in $F_1 = mv_x^2/L$. A factor of 2 counts only one of the two effects.`
          }
        ]
      }
    },
    {
      id: 'kt4-derive',
      type: 'text' as const,
      content: `
## From One Molecule to Pressure

Add up all $N$ molecules. The total force on the wall is $F = \\dfrac{m}{L}\\left(v_{x1}^2 + v_{x2}^2 + \\cdots\\right) = \\dfrac{Nm\\,\\overline{v_x^2}}{L}$, where $\\overline{v_x^2}$ is the mean of the squared $x$-components.

Motion is random, so no direction is special: $\\overline{v_x^2} = \\overline{v_y^2} = \\overline{v_z^2}$. Since $v^2 = v_x^2 + v_y^2 + v_z^2$, each component carries one third: $\\overline{v_x^2} = \\tfrac{1}{3}v_{\\text{rms}}^2$.

Divide the force by the wall's area $L^2$, and use $V = L^3$:

$$P = \\frac{F}{L^2} = \\frac{1}{3}\\frac{N}{V}m v_{\\text{rms}}^2 = \\frac{1}{3}\\rho v_{\\text{rms}}^2$$

where $\\rho = Nm/V$ is the gas's density.

## Connecting to Temperature

Rewrite with $K_{\\text{avg}} = \\tfrac{1}{2}mv_{\\text{rms}}^2$:

$$P = \\frac{2}{3}\\frac{N}{V}K_{\\text{avg}} \\quad\\Rightarrow\\quad PV = \\frac{2}{3}N K_{\\text{avg}}$$

Compare with the measured ideal gas law, $PV = Nk_BT$. They agree only if $\\tfrac{2}{3}K_{\\text{avg}} = k_BT$, which is exactly $K_{\\text{avg}} = \\tfrac{3}{2}k_BT$. This is where the result in Part 2 comes from: the particle model **explains** the ideal gas law and gives temperature its meaning.
      `
    },
    {
      id: 'kt4-worked',
      type: 'text' as const,
      content: `
## Worked Example: Try It First

**(a)** A nitrogen molecule ($m = 4.65 \\times 10^{-26}\\,\\text{kg}$) moving at $500\\,\\text{m/s}$ hits a wall head-on and rebounds elastically. Find the impulse on the wall.

**(b)** Air at sea level has density $1.2\\,\\text{kg/m}^3$ and pressure $1.0 \\times 10^{5}\\,\\text{Pa}$. Find the rms speed of its molecules.

**(c)** A rigid container of gas is heated from $300\\,\\text{K}$ to $600\\,\\text{K}$. Explain the change in pressure in terms of collisions.

<details>
<summary><b>Solution (a)</b></summary>

$J = 2mv = 2(4.65 \\times 10^{-26})(500) = 4.65 \\times 10^{-23}\\,\\text{N}\\cdot\\text{s}$.
</details>

<details>
<summary><b>Solution (b)</b></summary>

$P = \\tfrac{1}{3}\\rho v_{\\text{rms}}^2$, so $v_{\\text{rms}} = \\sqrt{3P/\\rho} = \\sqrt{3(1.0 \\times 10^{5})/1.2} = \\sqrt{2.5 \\times 10^{5}} = 500\\,\\text{m/s}$.
</details>

<details>
<summary><b>Solution (c)</b></summary>

Doubling $T$ doubles $v_{\\text{rms}}^2$, so $v_{\\text{rms}}$ rises by $\\sqrt{2}$. Each collision delivers $\\sqrt{2}$ times the impulse, and collisions happen $\\sqrt{2}$ times as often. The pressure doubles: $\\sqrt{2} \\times \\sqrt{2} = 2$, matching $P \\propto T$ at constant volume.
</details>
      `
    },
    {
      id: 'kt4-input',
      type: 'input-boxes' as const,
      content: `
**Your Turn**

1) An oxygen molecule ($m = 5.3 \\times 10^{-26}\\,\\text{kg}$) with $v_x = 400\\,\\text{m/s}$ bounces elastically off a wall. Impulse on the wall, in units of $10^{-23}\\,\\text{N}\\cdot\\text{s}$ (three significant figures):

2) Helium with density $0.18\\,\\text{kg/m}^3$ has $v_{\\text{rms}} = 1360\\,\\text{m/s}$. Its pressure, in kPa (three significant figures):

3) At fixed density, the rms speed of a gas is tripled. By what factor does its pressure change?
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['4.24', '111', '9'],
        hint1: `Impulse $= 2mv_x$.`,
        hint2: `$P = \\tfrac{1}{3}\\rho v_{\\text{rms}}^2$; divide by $1000$ for kPa.`,
        hint3: `$P \\propto v_{\\text{rms}}^2$ at fixed density.`,
        explanation: `1) $2(5.3 \\times 10^{-26})(400) = 4.24 \\times 10^{-23}\\,\\text{N}\\cdot\\text{s}$. 2) $\\tfrac{1}{3}(0.18)(1360)^2 = 1.11 \\times 10^{5}\\,\\text{Pa} = 111\\,\\text{kPa}$. 3) $3^2 = 9$.`
      }
    },
    {
      id: 'kt4-exit',
      type: 'multiple-choice' as const,
      content: `
**Part 4 Exit Check**
      `,
      exercise: {
        questions: [
          {
            question: `According to kinetic theory, which relation connects a gas's pressure to its molecular speeds?`,
            options: [`$P = \\tfrac{1}{3}\\rho v_{\\text{rms}}^2$`, `$P = \\rho v_{\\text{rms}}$`, `$P = \\tfrac{1}{2}\\rho v_{\\text{rms}}$`, `$P = 3\\rho v_{\\text{rms}}^2$`],
            correctAnswer: 0,
            explanation: `Summing $mv_x^2/L$ over all molecules and using $\\overline{v_x^2} = \\tfrac{1}{3}v_{\\text{rms}}^2$ gives $P = \\tfrac{1}{3}\\rho v_{\\text{rms}}^2$. Pressure depends on the square of the speed, because faster molecules hit both harder and more often, and the factor is one third, not three.`
          },
          {
            question: `A gas is compressed to half its volume at constant temperature, and its pressure doubles. Which molecular explanation is correct?`,
            options: [
              `Molecules hit the walls more often, at the same average speed`,
              `Molecules move faster, so each collision is harder`,
              `Molecules attract each other more strongly when closer`,
              `Molecules shrink, leaving more space between them`
            ],
            correctAnswer: 0,
            explanation: `Constant temperature means the same average kinetic energy and the same $v_{\\text{rms}}$, so each collision is just as hard. With twice as many molecules per unit volume, collisions with each unit of wall area happen twice as often. Ideal gas particles do not attract, and their size does not change.`
          }
        ]
      }
    },
    {
      id: 'kt4-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- Each elastic hit gives the wall an impulse $2mv_x$; hits repeat every $2L/v_x$, so one molecule's average force is $mv_x^2/L$.
- Averaging over random directions gives $P = \\tfrac{1}{3}\\frac{N}{V}mv_{\\text{rms}}^2 = \\tfrac{1}{3}\\rho v_{\\text{rms}}^2$.
- Comparing $PV = \\tfrac{2}{3}NK_{\\text{avg}}$ with $PV = Nk_BT$ gives $K_{\\text{avg}} = \\tfrac{3}{2}k_BT$.
- More pressure comes from more molecules per volume (more frequent hits) or higher temperature (harder and more frequent hits).
      `
    }
  ]
}
