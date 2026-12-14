export const physics2KineticTheoryPart1Data = {
  topicSlug: 'kinetic-theory',
  sections: [
    {
      id: 'kt1-intro',
      type: 'text' as const,
      content: `
# Ideal Gas Model

**Part 1 of 7: Explaining a Gas With Moving Particles**

A gas can be described two ways. **Macroscopic** quantities are what you measure with instruments: pressure $P$, volume $V$, and temperature $T$. **Microscopic** quantities describe the particles: their number $N$, mass $m$, and speeds. **Kinetic theory** connects the two. It explains pressure and temperature as the averaged effects of a huge number of particles in motion.

## The Ideal Gas Model

Kinetic theory starts from a simplified model. An **ideal gas** obeys these assumptions:

1. The gas contains a **very large number** of particles (atoms or molecules) in constant, **random** motion, in all directions and with a range of speeds.
2. The particles are **tiny** compared with the average distance between them, so their own volume can be ignored.
3. Particles exert **no forces** on each other or on the walls **except during collisions**. Between collisions they move in straight lines at constant speed.
4. Collisions with each other and with the walls are **elastic**: kinetic energy is conserved.
5. Newton's laws describe each particle's motion.

## When the Model Works

Real gases behave almost ideally at **low pressure** and **high temperature**, where particles are far apart and moving fast, so their attractions barely matter. The model breaks down at high pressure (particles crowded together, their size matters) and low temperature (attractions matter, and the gas may condense into a liquid). Air at room conditions is close enough to ideal for every AP problem.
      `,
      figure: {
        svg: '<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg"><defs><marker id="kt1ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><rect x="40" y="20" width="240" height="180" fill="none" stroke="currentColor" stroke-width="3"/><g class="fig-accent" fill="currentColor"><circle cx="70" cy="60" r="6"/><circle cx="130" cy="45" r="6"/><circle cx="190" cy="70" r="6"/><circle cx="240" cy="50" r="6"/><circle cx="85" cy="120" r="6"/><circle cx="150" cy="110" r="6"/><circle cx="215" cy="130" r="6"/><circle cx="110" cy="165" r="6"/><circle cx="180" cy="170" r="6"/><circle cx="250" cy="160" r="6"/></g><g stroke="currentColor" stroke-width="1.6" marker-end="url(#kt1ar)"><line x1="76" y1="60" x2="98" y2="50"/><line x1="124" y1="45" x2="112" y2="61"/><line x1="190" y1="76" x2="200" y2="94"/><line x1="234" y1="50" x2="214" y2="44"/><line x1="85" y1="126" x2="105" y2="142"/><line x1="144" y1="110" x2="120" y2="106"/><line x1="215" y1="124" x2="229" y2="106"/><line x1="116" y1="165" x2="136" y2="157"/><line x1="180" y1="164" x2="172" y2="144"/><line x1="244" y1="160" x2="230" y2="170"/></g></svg>',
        alt: 'A rectangular container holding ten small particles spread far apart. Each particle has an arrow showing its velocity; the arrows point in many different directions and have different lengths.',
        caption: 'Figure 1. The ideal gas model: many tiny particles, far apart, moving randomly in all directions with a range of speeds.',
        size: 'sm'
      }
    },
    {
      id: 'kt1-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: The Model's Assumptions**
      `,
      exercise: {
        questions: [
          {
            question: `Which of the following is an assumption of the ideal gas model?`,
            options: [
              `Particles exert forces only during collisions`,
              `Particles attract each other weakly at all times`,
              `Particles all move at the same speed`,
              `Particles lose kinetic energy in collisions`
            ],
            correctAnswer: 0,
            explanation: `Ideal gas particles exert no forces except during collisions, and those collisions are elastic. The model allows a range of speeds, not one speed, and it ignores attractions entirely; attractions are one reason real gases depart from the model.`
          },
          {
            question: `Under which conditions does a real gas behave most like an ideal gas?`,
            options: [
              `Low pressure and high temperature`,
              `High pressure and low temperature`,
              `High pressure and high temperature`,
              `Low pressure and low temperature`
            ],
            correctAnswer: 0,
            explanation: `At low pressure the particles are far apart, so their size is negligible, and at high temperature they move fast enough that attractions barely affect them. High pressure crowds the particles and low temperature lets attractions matter, so either one pushes a gas away from ideal behavior.`
          }
        ]
      }
    },
    {
      id: 'kt1-law',
      type: 'text' as const,
      content: `
## The Ideal Gas Law

An ideal gas obeys

$$PV = nRT = Nk_BT$$

| Symbol | Meaning | SI unit |
|---|---|---|
| $P$ | pressure | $\\text{Pa} = \\text{N/m}^2$ |
| $V$ | volume | $\\text{m}^3$ ($1\\,\\text{L} = 10^{-3}\\,\\text{m}^3$) |
| $T$ | **absolute** temperature | $\\text{K}$ |
| $n$ | number of moles | $\\text{mol}$ |
| $N$ | number of particles | none |
| $R$ | gas constant, $8.31\\,\\text{J/(mol}\\cdot\\text{K)}$ | |
| $k_B$ | Boltzmann's constant, $1.38 \\times 10^{-23}\\,\\text{J/K}$ | |

The two forms are the same law. One mole holds Avogadro's number of particles, $N_A = 6.02 \\times 10^{23}$, so $N = nN_A$ and $R = N_A k_B$. Use $nR$ when you count moles and $Nk_B$ when you count particles.

**Temperature must be in kelvins:** $T(\\text{K}) = T(^\\circ\\text{C}) + 273$. The law says $P \\propto T$ at fixed $V$ and $n$, and that proportion only works on a scale that starts at absolute zero.

**Ratio trick:** for a fixed amount of gas, $\\dfrac{P_1V_1}{T_1} = \\dfrac{P_2V_2}{T_2}$. Cancel whatever stays constant.
      `
    },
    {
      id: 'kt1-worked',
      type: 'text' as const,
      content: `
## Worked Example: Try It First

A sealed, rigid $1.0\\,\\text{L}$ container holds air at $1.01 \\times 10^{5}\\,\\text{Pa}$ and $27^\\circ\\text{C}$.

**(a)** How many molecules are in the container?

**(b)** The container is heated to $177^\\circ\\text{C}$. Find the new pressure.

<details>
<summary><b>Solution (a)</b></summary>

Convert: $V = 1.0 \\times 10^{-3}\\,\\text{m}^3$ and $T = 27 + 273 = 300\\,\\text{K}$.

$N = \\dfrac{PV}{k_BT} = \\dfrac{(1.01 \\times 10^{5})(1.0 \\times 10^{-3})}{(1.38 \\times 10^{-23})(300)} \\approx 2.4 \\times 10^{22}$ molecules.
</details>

<details>
<summary><b>Solution (b)</b></summary>

Rigid and sealed, so $V$ and $N$ are fixed and $P \\propto T$. $T_2 = 177 + 273 = 450\\,\\text{K}$, so $P_2 = (1.01 \\times 10^{5})\\dfrac{450}{300} \\approx 1.5 \\times 10^{5}\\,\\text{Pa}$.

Using Celsius would give a factor of $177/27 \\approx 6.6$, a wildly wrong answer.
</details>
      `
    },
    {
      id: 'kt1-input',
      type: 'input-boxes' as const,
      content: `
**Your Turn**

1) A $2.0\\,\\text{L}$ container holds gas at $2.0 \\times 10^{5}\\,\\text{Pa}$ and $400\\,\\text{K}$. Using $N = PV/(k_BT)$, how many molecules does it hold? Give the answer in units of $10^{22}$ molecules, to three significant figures.

2) A fixed amount of gas at $100\\,\\text{kPa}$ is compressed at constant temperature from $4.0\\,\\text{L}$ to $1.0\\,\\text{L}$. New pressure, in kPa:

3) Container A has twice the volume of container B and holds half as many moles of the same gas at the same temperature. What is $P_A/P_B$? (Decimal or fraction.)
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['7.25', '400', '1/4'],
        hint1: `$V = 2.0 \\times 10^{-3}\\,\\text{m}^3$, so $PV = 400\\,\\text{J}$; divide by $k_BT = (1.38 \\times 10^{-23})(400)$.`,
        hint2: `At constant $T$, $P_1V_1 = P_2V_2$.`,
        hint3: `$P = nRT/V$: half the moles and twice the volume each halve the pressure.`,
        explanation: `1) $N = 400/(5.52 \\times 10^{-21}) = 7.25 \\times 10^{22}$. 2) $P_2 = (100)(4.0/1.0) = 400\\,\\text{kPa}$. 3) $P_A/P_B = (n_A/n_B)(V_B/V_A) = (\\tfrac{1}{2})(\\tfrac{1}{2}) = \\tfrac{1}{4}$.`
      }
    },
    {
      id: 'kt1-exit',
      type: 'multiple-choice' as const,
      content: `
**Part 1 Exit Check**
      `,
      exercise: {
        questions: [
          {
            question: `Which equation is a correct form of the ideal gas law?`,
            options: [`$PV = Nk_BT$`, `$PV = mRT$`, `$PV = nR/T$`, `$P = nRTV$`],
            correctAnswer: 0,
            explanation: `$PV = nRT = Nk_BT$, with $N$ the number of particles. The law counts particles or moles, not mass, and pressure rises with $T$ and falls with $V$, which rules out the other two forms.`
          },
          {
            question: `A rigid container of gas is warmed from $20^\\circ\\text{C}$ to $40^\\circ\\text{C}$. By about what factor does the pressure change?`,
            options: [`$1.07$`, `$2.0$`, `$1.5$`, `$1.0$`],
            correctAnswer: 0,
            explanation: `In kelvins, $T$ goes from $293\\,\\text{K}$ to $313\\,\\text{K}$, so $P$ rises by $313/293 \\approx 1.07$. Doubling comes from using Celsius temperatures, and the pressure must change because $P \\propto T$ at fixed volume.`
          }
        ]
      }
    },
    {
      id: 'kt1-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- Kinetic theory explains macroscopic $P$, $V$, $T$ with microscopic particle motion.
- Ideal gas assumptions: many tiny particles, random motion, no forces except in elastic collisions, Newton's laws apply.
- Real gases are nearly ideal at low pressure and high temperature.
- $PV = nRT = Nk_BT$, with $T$ in kelvins; $R = N_Ak_B$.
      `
    }
  ]
}
