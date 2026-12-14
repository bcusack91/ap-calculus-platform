export const physics2KineticTheoryPart7Data = {
  topicSlug: 'kinetic-theory',
  sections: [
    {
      id: 'kt7-intro',
      type: 'text' as const,
      content: `
# Synthesis & AP Review

**Part 7 of 7: Putting Kinetic Theory Together**

## Everything on One Page

| Idea | Relation | Remember |
|---|---|---|
| Ideal gas law | $PV = nRT = Nk_BT$ | $T$ in kelvins; $R = N_Ak_B$ |
| Temperature | $K_{\\text{avg}} = \\tfrac{3}{2}k_BT$ | Same for every gas at the same $T$ |
| Typical speed | $v_{\\text{rms}} = \\sqrt{3k_BT/m} = \\sqrt{3RT/M}$ | $v \\propto \\sqrt{T/m}$; $M$ in kg/mol |
| Pressure | $P = \\tfrac{1}{3}\\rho v_{\\text{rms}}^2$ | Harder and more frequent hits |
| Speeds | Maxwell-Boltzmann curve | Hotter: peak right, lower, broader |
| Internal energy | $U = \\tfrac{3}{2}nRT = \\tfrac{3}{2}PV$ | Monatomic; depends only on $T$ |

## How AP Questions Test This

- **Macroscopic to microscopic:** "Explain, in terms of molecules, why the pressure increases." Name the mechanism: collisions more frequent (more particles per volume, or faster particles) and harder (faster particles).
- **Ratios:** "By what factor does $v_{\\text{rms}}$ change?" Write the proportionality, then plug in the factors.
- **Graphs:** compare Maxwell-Boltzmann curves at two temperatures or for two masses; linearize $P$ against $T$ data.
- **Claims:** "A student says the heavier gas has more kinetic energy per molecule." Evaluate with $K_{\\text{avg}} = \\tfrac{3}{2}k_BT$.
      `
    },
    {
      id: 'kt7-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: Mixed Review**
      `,
      exercise: {
        questions: [
          {
            question: `A student claims: "In a mixture of hydrogen and oxygen at the same temperature, the oxygen molecules have more kinetic energy on average because they are 16 times as massive." How should the claim be evaluated?`,
            options: [
              `Incorrect: average kinetic energy depends only on temperature`,
              `Correct: kinetic energy is proportional to mass`,
              `Incorrect: hydrogen has 16 times more kinetic energy`,
              `Correct: oxygen molecules move faster than hydrogen`
            ],
            correctAnswer: 0,
            explanation: `At the same temperature both have $K_{\\text{avg}} = \\tfrac{3}{2}k_BT$. Oxygen is heavier but moves more slowly ($v_{\\text{rms}}$ is $4$ times smaller), and $\\tfrac{1}{2}mv^2$ comes out the same. Hydrogen is the faster gas, not oxygen.`
          },
          {
            question: `The number of molecules in a rigid container is doubled while the temperature is kept constant. What happens at the molecular level?`,
            options: [
              `Collisions with the walls become more frequent, but no harder`,
              `Collisions with the walls become harder, but no more frequent`,
              `Collisions become both harder and more frequent`,
              `Collisions do not change, so the pressure stays the same`
            ],
            correctAnswer: 0,
            explanation: `Constant temperature means the same speeds, so each hit delivers the same impulse. Twice as many molecules in the same volume means twice as many hits per second, so the pressure doubles. Harder hits would require a higher temperature.`
          }
        ]
      }
    },
    {
      id: 'kt7-lab',
      type: 'text' as const,
      content: `
## Lab-Style Example: Try It First

A student traps air in a rigid metal sphere connected to a pressure gauge and measures the pressure at several temperatures.

| $T$ ($^\\circ\\text{C}$) | 0 | 25 | 50 | 100 |
|---|---|---|---|---|
| $P$ (kPa) | 100.0 | 109.2 | 118.3 | 136.6 |

**(a)** Plotting $P$ against $T$ in $^\\circ\\text{C}$ gives a straight line. Find its slope.

**(b)** Extrapolate the line to $P = 0$. At what Celsius temperature does that happen?

**(c)** Explain the meaning of that temperature using kinetic theory.

<details>
<summary><b>Solution (a)</b></summary>

Using the end points: slope $= \\dfrac{136.6 - 100.0}{100 - 0} = 0.366\\,\\text{kPa}/^\\circ\\text{C}$.
</details>

<details>
<summary><b>Solution (b)</b></summary>

$0 = 100.0 + 0.366\\,T$, so $T = -100.0/0.366 \\approx -273^\\circ\\text{C}$.
</details>

<details>
<summary><b>Solution (c)</b></summary>

Pressure comes from molecular collisions with the walls, and $P \\propto K_{\\text{avg}} \\propto T$ at fixed volume. The pressure would reach zero only when the molecules' average kinetic energy reached zero: absolute zero, $0\\,\\text{K} = -273^\\circ\\text{C}$. (Real air would liquefy long before then, which is why the line must be extrapolated rather than measured.)
</details>
      `
    },
    {
      id: 'kt7-input',
      type: 'input-boxes' as const,
      content: `
**Your Turn: Mixed Review** (use $k_B = 1.38 \\times 10^{-23}\\,\\text{J/K}$ and $R = 8.31\\,\\text{J/(mol}\\cdot\\text{K)}$)

1) The kelvin temperature of a gas is multiplied by $9$. By what factor does its rms speed change?

2) The rms speed of a gas's molecules is $600\\,\\text{m/s}$ at $300\\,\\text{K}$. What is it at $75\\,\\text{K}$, in m/s?

3) $3.0\\,\\text{mol}$ of a monatomic ideal gas is at $200\\,\\text{K}$. Its internal energy, in joules (three significant figures):

4) A gas in a $0.010\\,\\text{m}^3$ container contains $2.0 \\times 10^{23}$ molecules at $290\\,\\text{K}$. Its pressure, in kPa (three significant figures):
      `,
      exercise: {
        boxes: 4,
        correctAnswers: ['3', '300', '7480', '80.0'],
        hint1: `$v_{\\text{rms}} \\propto \\sqrt{T}$.`,
        hint2: `The temperature is divided by $4$.`,
        hint3: `$U = \\tfrac{3}{2}nRT$; $P = Nk_BT/V$.`,
        explanation: `1) $\\sqrt{9} = 3$. 2) $T$ is divided by $4$, so $v_{\\text{rms}}$ is halved: $300\\,\\text{m/s}$. 3) $1.5(3.0)(8.31)(200) = 7479 \\approx 7480\\,\\text{J}$. 4) $P = (2.0 \\times 10^{23})(1.38 \\times 10^{-23})(290)/0.010 = 8.00 \\times 10^{4}\\,\\text{Pa} = 80.0\\,\\text{kPa}$.`
      }
    },
    {
      id: 'kt7-exit',
      type: 'multiple-choice' as const,
      content: `
**AP Review Set**
      `,
      exercise: {
        questions: [
          {
            question: `Container 1 holds neon and container 2 holds the same number of krypton atoms (about 4 times as massive), at the same volume and temperature. Which comparison is correct?`,
            options: [
              `Same pressure; neon atoms are faster`,
              `Same pressure; krypton atoms are faster`,
              `Krypton has higher pressure; neon atoms are faster`,
              `Neon has higher pressure; neon atoms are faster`
            ],
            correctAnswer: 0,
            explanation: `$P = Nk_BT/V$ does not depend on mass, so the pressures are equal. Lighter neon atoms move faster, by a factor of about $\\sqrt{4} = 2$. Each krypton hit is harder (more mass) but less frequent (slower), and the effects cancel.`
          },
          {
            question: `The temperature of an ideal gas rises from $T$ to $4T$ at constant volume. Which quantity increases by a factor of exactly $2$?`,
            options: [`The rms speed`, `The pressure`, `The internal energy`, `The average kinetic energy`],
            correctAnswer: 0,
            explanation: `$v_{\\text{rms}} \\propto \\sqrt{T}$ gives $\\sqrt{4} = 2$. Pressure, internal energy, and average kinetic energy are all proportional to $T$, so each increases by a factor of $4$.`
          },
          {
            question: `Two samples of the same gas have Maxwell-Boltzmann curves with equal areas. Curve 1 peaks at a lower speed and is taller than curve 2. Which statement is correct?`,
            options: [
              `Sample 1 is at a lower temperature`,
              `Sample 1 has more molecules`,
              `Sample 1 is at a higher temperature`,
              `Sample 1 has fewer molecules`
            ],
            correctAnswer: 0,
            explanation: `Equal areas mean equal numbers of molecules. A lower, taller peak is the signature of a cooler gas: slower molecules bunched into a narrower range of speeds.`
          }
        ]
      }
    },
    {
      id: 'kt7-summary',
      type: 'text' as const,
      content: `
## You Are Ready When You Can

- State the ideal gas assumptions and when real gases break them.
- Use $PV = nRT = Nk_BT$ with kelvin temperatures and SI units.
- Explain pressure as the result of molecular collisions, including why it depends on $v_{\\text{rms}}^2$.
- Use $K_{\\text{avg}} = \\tfrac{3}{2}k_BT$, $v_{\\text{rms}} = \\sqrt{3k_BT/m}$, and $U = \\tfrac{3}{2}nRT$, including ratio questions.
- Sketch and compare Maxwell-Boltzmann curves for different temperatures and masses.
      `
    }
  ]
}
