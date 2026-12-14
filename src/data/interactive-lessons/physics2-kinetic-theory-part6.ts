export const physics2KineticTheoryPart6Data = {
  topicSlug: 'kinetic-theory',
  sections: [
    {
      id: 'kt6-intro',
      type: 'text' as const,
      content: `
# Internal Energy of an Ideal Gas

**Part 6 of 7: Adding Up the Kinetic Energy**

The **internal energy** $U$ of a system is the total energy of its particles' random motion and of their interactions with each other. For an ideal gas, the particles do not interact except in brief collisions, so there is no potential energy between them. For a **monatomic** ideal gas (single atoms such as helium, neon, or argon), each atom's energy is just its translational kinetic energy, so

$$U = N K_{\\text{avg}} = N\\cdot\\frac{3}{2}k_BT = \\frac{3}{2}Nk_BT = \\frac{3}{2}nRT$$

## Internal Energy Depends Only on Temperature

For a given amount of ideal gas, $U$ depends **only on $T$**. Pressure and volume matter only through $T$. Two consequences:

- **Any process** that takes a gas from $T_1$ to $T_2$ has the same $\\Delta U = \\tfrac{3}{2}nR\\,\\Delta T$, whatever path it follows on a $PV$ diagram.
- In an **isothermal** process (constant $T$), $\\Delta U = 0$, even though $P$ and $V$ change.

Using $PV = nRT$, there is also a handy form that uses only measurable quantities:

$$U = \\frac{3}{2}PV$$

## Molecules With More Than One Atom

Molecules such as $\\text{N}_2$ and $\\text{O}_2$ can also rotate, which stores extra energy, so their internal energy at a given temperature is larger than $\\tfrac{3}{2}nRT$. But their average **translational** kinetic energy is still $\\tfrac{3}{2}k_BT$, and $U$ still depends only on $T$. AP Physics 2 calculations use monatomic gases.
      `
    },
    {
      id: 'kt6-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: Internal Energy**
      `,
      exercise: {
        questions: [
          {
            question: `What is the total internal energy of $n$ moles of a monatomic ideal gas at temperature $T$?`,
            options: [`$\\tfrac{3}{2}nRT$`, `$nRT$`, `$\\tfrac{5}{2}nRT$`, `$\\tfrac{3}{2}k_BT$`],
            correctAnswer: 0,
            explanation: `$U = N \\cdot \\tfrac{3}{2}k_BT = \\tfrac{3}{2}nRT$. The value $nRT$ equals $PV$, not $U$; $\\tfrac{5}{2}nRT$ applies to diatomic gases that also rotate; and $\\tfrac{3}{2}k_BT$ is the energy of one atom, not the whole gas.`
          },
          {
            question: `The internal energy of a fixed amount of ideal gas depends on which quantity?`,
            options: [`Temperature only`, `Pressure only`, `Volume only`, `Pressure and volume separately`],
            correctAnswer: 0,
            explanation: `$U = \\tfrac{3}{2}nRT$ involves only $T$ for a fixed $n$. Pressure and volume affect $U$ only through their product, which equals $nRT$; changing them while keeping $PV$ fixed leaves $U$ unchanged.`
          }
        ]
      }
    },
    {
      id: 'kt6-firstlaw',
      type: 'text' as const,
      content: `
## Connecting to the First Law

The first law of thermodynamics, in the AP form, is

$$\\Delta U = Q + W$$

where $Q$ is heat added **to** the gas and $W$ is work done **on** the gas ($W = -P\\Delta V$ at constant pressure, negative when the gas expands).

Kinetic theory tells you $\\Delta U$ from the temperature change alone, which often unlocks the other two quantities:

| Process | What you know | Result |
|---|---|---|
| Constant volume | $W = 0$ | $Q = \\Delta U = \\tfrac{3}{2}nR\\,\\Delta T$ |
| Isothermal | $\\Delta U = 0$ | $Q = -W$ |
| Adiabatic | $Q = 0$ | $\\Delta U = W$: compressing warms the gas |

**Molecular picture of adiabatic compression:** a piston moving inward hits molecules like a bat hitting a ball, sending them back faster. Their average kinetic energy rises, so the temperature rises, with no heat added. Expansion against a retreating piston does the opposite and cools the gas.
      `
    },
    {
      id: 'kt6-worked',
      type: 'text' as const,
      content: `
## Worked Example: Try It First

A sample of $2.0\\,\\text{mol}$ of helium is warmed from $300\\,\\text{K}$ to $400\\,\\text{K}$.

**(a)** Find the change in internal energy.

**(b)** If the helium is held at constant volume, how much heat is added?

**(c)** Instead, the helium expands while warming between the same two temperatures, and $1000\\,\\text{J}$ of work is done **by** the gas. How much heat is added?

<details>
<summary><b>Solution (a)</b></summary>

$\\Delta U = \\tfrac{3}{2}nR\\,\\Delta T = 1.5(2.0)(8.31)(100) \\approx 2490\\,\\text{J}$.
</details>

<details>
<summary><b>Solution (b)</b></summary>

No volume change means $W = 0$, so $Q = \\Delta U \\approx 2490\\,\\text{J}$.
</details>

<details>
<summary><b>Solution (c)</b></summary>

Same temperatures, so the same $\\Delta U \\approx 2490\\,\\text{J}$. Work done by the gas means $W = -1000\\,\\text{J}$ on it. $Q = \\Delta U - W = 2490 - (-1000) = 3490\\,\\text{J}$. More heat is needed because some of the energy leaves as work.
</details>
      `
    },
    {
      id: 'kt6-input',
      type: 'input-boxes' as const,
      content: `
**Your Turn** (monatomic ideal gases; $R = 8.31\\,\\text{J/(mol}\\cdot\\text{K)}$)

1) A gas at $1.0 \\times 10^{5}\\,\\text{Pa}$ fills $0.020\\,\\text{m}^3$. Its internal energy, in joules:

2) $0.50\\,\\text{mol}$ of argon warms from $250\\,\\text{K}$ to $350\\,\\text{K}$. Change in internal energy, in joules (three significant figures):

3) A gas is compressed isothermally while $500\\,\\text{J}$ of work is done on it. Change in internal energy, in joules:

4) In question 3, how much heat flows **out of** the gas, in joules?
      `,
      exercise: {
        boxes: 4,
        correctAnswers: ['3000', '623', '0', '500'],
        hint1: `$U = \\tfrac{3}{2}PV$.`,
        hint2: `$\\Delta U = \\tfrac{3}{2}nR\\,\\Delta T$.`,
        hint3: `Isothermal means $\\Delta U = 0$, so $Q = -W$.`,
        explanation: `1) $1.5(1.0 \\times 10^{5})(0.020) = 3000\\,\\text{J}$. 2) $1.5(0.50)(8.31)(100) = 623\\,\\text{J}$. 3) Constant $T$, so $\\Delta U = 0$. 4) $Q = -W = -500\\,\\text{J}$: $500\\,\\text{J}$ of heat leaves the gas.`
      }
    },
    {
      id: 'kt6-exit',
      type: 'multiple-choice' as const,
      content: `
**Part 6 Exit Check**
      `,
      exercise: {
        questions: [
          {
            question: `An ideal gas is taken from state 1 to state 2 by two different paths on a $PV$ diagram. Both states have the same temperature. What is true of $\\Delta U$ along the two paths?`,
            options: [
              `It is zero along both paths`,
              `It is the same nonzero value along both paths`,
              `It is larger along the path with more work`,
              `It cannot be known without the heat flow`
            ],
            correctAnswer: 0,
            explanation: `$U$ depends only on $T$, and the start and end temperatures are equal, so $\\Delta U = 0$ along any path. Work and heat do depend on the path, but they always combine to give $\\Delta U = 0$ here.`
          },
          {
            question: `A monatomic ideal gas is compressed quickly in an insulated cylinder, so no heat flows. What happens to its temperature?`,
            options: [`It increases`, `It decreases`, `It stays the same`, `It drops to absolute zero`],
            correctAnswer: 0,
            explanation: `With $Q = 0$, $\\Delta U = W$, and compression does positive work on the gas, so $U$ and $T$ rise. In molecular terms, the moving piston sends molecules back faster than they arrived.`
          }
        ]
      }
    },
    {
      id: 'kt6-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- Monatomic ideal gas: $U = \\tfrac{3}{2}Nk_BT = \\tfrac{3}{2}nRT = \\tfrac{3}{2}PV$.
- $U$ depends only on temperature, so $\\Delta U = \\tfrac{3}{2}nR\\,\\Delta T$ for any path, and $\\Delta U = 0$ when $T$ is unchanged.
- With $\\Delta U = Q + W$: constant volume gives $Q = \\Delta U$; isothermal gives $Q = -W$; adiabatic gives $\\Delta U = W$.
      `
    }
  ]
}
