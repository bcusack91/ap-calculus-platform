export const physics2KineticTheoryPart2Data = {
  topicSlug: 'kinetic-theory',
  sections: [
    {
      id: 'kt2-intro',
      type: 'text' as const,
      content: `
# Temperature & Kinetic Energy

**Part 2 of 7: What Temperature Measures**

Kinetic theory gives temperature a microscopic meaning. For an ideal gas, the **average translational kinetic energy** of the particles is proportional to the absolute temperature:

$$K_{\\text{avg}} = \\frac{3}{2}k_BT$$

"Translational" means the energy of moving from place to place, $\\tfrac{1}{2}mv^2$, as opposed to spinning or vibrating. Part 4 shows where this result comes from.

## What the Equation Says

- **Temperature measures average kinetic energy.** A hotter gas has faster-moving particles on average. Double the kelvin temperature and the average kinetic energy doubles.
- **Mass does not appear.** At the same temperature, the particles of **every** ideal gas have the same average kinetic energy. A helium atom and a much heavier xenon atom in the same room have, on average, the same $K$. The heavier atom simply moves more slowly.
- **It is an average.** At any instant some particles are nearly at rest and some are very fast (Part 5). The equation describes the mean, not each particle.
- **Absolute zero** ($0\\,\\text{K}$) is where this classical average would reach zero. You cannot get below it, which is why the kelvin scale starts there.

One kelvin and one Celsius degree are the same size, so a **change** in temperature is the same number on both scales. An actual temperature in an equation such as $K_{\\text{avg}} = \\tfrac{3}{2}k_BT$ must be in kelvins.
      `
    },
    {
      id: 'kt2-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: Reading $K_{\\text{avg}} = \\tfrac{3}{2}k_BT$**
      `,
      exercise: {
        questions: [
          {
            question: `The absolute temperature of an ideal gas is doubled. By what factor does the average kinetic energy of its molecules change?`,
            options: [`$2$`, `$4$`, `$\\sqrt{2}$`, `$1$`],
            correctAnswer: 0,
            explanation: `$K_{\\text{avg}} \\propto T$, so doubling $T$ doubles it. A factor of $\\sqrt{2}$ describes the typical speed (Part 3), not the energy, and quadrupling would require $K \\propto T^2$.`
          },
          {
            question: `A mixture of helium and nitrogen is in thermal equilibrium. How do the average translational kinetic energies of the two kinds of molecules compare?`,
            options: [
              `They are equal`,
              `Nitrogen's is larger because its molecules are heavier`,
              `Helium's is larger because its atoms move faster`,
              `It depends on how many molecules of each are present`
            ],
            correctAnswer: 0,
            explanation: `Same temperature means the same $K_{\\text{avg}} = \\tfrac{3}{2}k_BT$, regardless of mass. Helium atoms do move faster, but they are lighter, and the two effects balance exactly. The number of each kind of molecule does not affect the average per molecule.`
          }
        ]
      }
    },
    {
      id: 'kt2-equilibrium',
      type: 'text' as const,
      content: `
## Thermal Equilibrium at the Molecular Level

Put a hot gas in contact with a cold gas, for example through a thin wall. Particles on each side collide with the wall's particles, which pass energy along. In a typical collision between a fast particle and a slow one, the fast particle loses kinetic energy and the slow one gains it. Collisions happen in all directions, but **on average energy flows from the side with the larger average kinetic energy to the side with the smaller one**.

That net flow is **heat**. It continues until the two average kinetic energies are equal, which means equal temperatures: **thermal equilibrium**. After that, individual collisions still exchange energy back and forth, but the net transfer is zero.

So the macroscopic rule "heat flows from hot to cold until temperatures are equal" is the averaged result of countless molecular collisions.

## Total Energy Versus Average Energy

Temperature tracks the **average** kinetic energy per particle, not the **total**. A bathtub of warm water holds far more thermal energy than a cup of boiling water, because it has vastly more molecules. But heat still flows from the hotter cup into the cooler bathwater if you pour it in, because heat flow is decided by average energy (temperature), not total energy.
      `
    },
    {
      id: 'kt2-worked',
      type: 'text' as const,
      content: `
## Worked Example: Try It First

**(a)** Find the average translational kinetic energy of an oxygen molecule at $27^\\circ\\text{C}$.

**(b)** At what Celsius temperature is the average kinetic energy twice as large?

**(c)** A student says doubling the Celsius temperature from $27^\\circ\\text{C}$ to $54^\\circ\\text{C}$ doubles the average kinetic energy. By what factor does it actually change?

<details>
<summary><b>Solution (a)</b></summary>

$T = 300\\,\\text{K}$. $K_{\\text{avg}} = \\tfrac{3}{2}(1.38 \\times 10^{-23})(300) = 6.21 \\times 10^{-21}\\,\\text{J}$. The answer does not depend on the fact that the gas is oxygen.
</details>

<details>
<summary><b>Solution (b)</b></summary>

Twice the energy needs twice the kelvin temperature: $600\\,\\text{K}$, which is $600 - 273 = 327^\\circ\\text{C}$.
</details>

<details>
<summary><b>Solution (c)</b></summary>

$54^\\circ\\text{C} = 327\\,\\text{K}$, so the factor is $327/300 = 1.09$, an increase of only about 9%.
</details>
      `
    },
    {
      id: 'kt2-input',
      type: 'input-boxes' as const,
      content: `
**Your Turn** (use $k_B = 1.38 \\times 10^{-23}\\,\\text{J/K}$)

1) Average translational kinetic energy of a gas molecule at $400\\,\\text{K}$, in units of $10^{-21}\\,\\text{J}$:

2) Temperature, in kelvins, at which the average kinetic energy is $1.0 \\times 10^{-20}\\,\\text{J}$ (three significant figures):

3) A gas starts at $0^\\circ\\text{C}$. At what Celsius temperature, to the nearest degree, is its average kinetic energy three times as large?
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['8.28', '483', '546'],
        hint1: `$K_{\\text{avg}} = \\tfrac{3}{2}k_BT$.`,
        hint2: `Solve for $T$: $T = \\dfrac{2K_{\\text{avg}}}{3k_B}$.`,
        hint3: `$0^\\circ\\text{C} = 273\\,\\text{K}$. Triple the kelvin temperature, then convert back.`,
        explanation: `1) $1.5(1.38 \\times 10^{-23})(400) = 8.28 \\times 10^{-21}\\,\\text{J}$. 2) $T = 2(1.0 \\times 10^{-20})/(3 \\times 1.38 \\times 10^{-23}) = 483\\,\\text{K}$. 3) $3 \\times 273 = 819\\,\\text{K}$, which is $819 - 273 = 546^\\circ\\text{C}$.`
      }
    },
    {
      id: 'kt2-exit',
      type: 'multiple-choice' as const,
      content: `
**Part 2 Exit Check**
      `,
      exercise: {
        questions: [
          {
            question: `What does the temperature of an ideal gas measure?`,
            options: [
              `The average translational kinetic energy of its particles`,
              `The total kinetic energy of all its particles combined`,
              `The potential energy stored between its particles`,
              `The pressure its particles exert on the container`
            ],
            correctAnswer: 0,
            explanation: `$K_{\\text{avg}} = \\tfrac{3}{2}k_BT$ ties temperature to the average kinetic energy per particle. The total depends on how many particles there are, ideal gas particles have no potential energy between them, and pressure also depends on how densely the particles are packed.`
          },
          {
            question: `Two gases at different temperatures are separated by a thin metal wall. Which statement describes the energy transfer?`,
            options: [
              `Net energy flows toward the gas with the lower average kinetic energy`,
              `Net energy flows toward the gas with the fewer total molecules`,
              `Net energy flows toward the gas with the heavier molecules`,
              `No energy flows, because the wall blocks every molecule`
            ],
            correctAnswer: 0,
            explanation: `Collisions with the wall pass energy along, and on average fast particles lose energy to slow ones, so net energy flows from the higher average kinetic energy (higher temperature) to the lower. The number and mass of molecules do not set the direction, and the wall transfers energy even though molecules cannot cross it.`
          }
        ]
      }
    },
    {
      id: 'kt2-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- $K_{\\text{avg}} = \\tfrac{3}{2}k_BT$: temperature measures average translational kinetic energy per particle.
- At the same temperature, all ideal gases have the same average kinetic energy, whatever their mass.
- Heat is the net energy transfer by collisions from higher to lower average kinetic energy; it stops at thermal equilibrium.
- Always use kelvins in $K_{\\text{avg}} = \\tfrac{3}{2}k_BT$.
      `
    }
  ]
}
