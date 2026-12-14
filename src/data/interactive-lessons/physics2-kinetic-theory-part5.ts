export const physics2KineticTheoryPart5Data = {
  topicSlug: 'kinetic-theory',
  sections: [
    {
      id: 'kt5-intro',
      type: 'text' as const,
      content: `
# Maxwell-Boltzmann Distribution

**Part 5 of 7: Not Every Molecule Moves at the Same Speed**

Collisions constantly trade energy between particles, so at any instant a gas contains particles with a wide range of speeds. The **Maxwell-Boltzmann distribution** describes how many particles have each speed. On the AP exam you need its **shape** and how the shape **changes**, not its formula.

## Reading the Graph

The figure plots the number of molecules (per unit speed interval) against molecular speed.

- The curve starts at **zero** at $v = 0$: almost no molecules are at rest.
- It rises to a **peak** at the **most probable speed** $v_p$: more molecules have speeds near $v_p$ than near any other value.
- It has a **long tail** to the right: a small fraction of molecules move several times faster than $v_p$. The curve is not symmetric.
- The **area under the curve** equals the total number of molecules. The area between two speeds is the number of molecules with speeds in that range.

Because of the long tail, the three "typical" speeds are not equal. In order:

$$v_p < v_{\\text{avg}} < v_{\\text{rms}}$$

The fast molecules in the tail pull the average above the peak, and squaring them (for the rms) pulls the rms speed higher still.
      `,
      figure: {
        svg: '<svg viewBox="0 0 300 210" xmlns="http://www.w3.org/2000/svg"><defs><marker id="kt5ax" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><g stroke="currentColor" stroke-width="1.5" fill="none"><line x1="40" y1="170" x2="292" y2="170" marker-end="url(#kt5ax)"/><line x1="40" y1="170" x2="40" y2="12" marker-end="url(#kt5ax)"/></g><g class="fig-accent"><polyline points="40.0,170.0 43.0,169.1 46.0,166.3 49.0,161.8 52.0,155.7 55.0,148.1 58.0,139.4 61.0,129.6 64.0,119.2 67.0,108.4 70.0,97.5 73.0,86.8 76.0,76.5 79.0,66.9 82.0,58.2 85.0,50.7 88.0,44.3 91.0,39.4 94.0,35.8 97.0,33.7 100.0,33.0 103.0,33.7 106.0,35.6 109.0,38.8 112.0,43.0 115.0,48.0 118.0,53.9 121.0,60.3 124.0,67.2 127.0,74.4 130.0,81.7 133.0,89.0 136.0,96.3 139.0,103.4 142.0,110.2 145.0,116.7 148.0,122.8 151.0,128.4 154.0,133.6 157.0,138.4 160.0,142.7 163.0,146.6 166.0,150.0 169.0,153.1 172.0,155.7 175.0,158.1 178.0,160.1 181.0,161.8 184.0,163.2 187.0,164.5 190.0,165.5 193.0,166.4 196.0,167.1 199.0,167.7 202.0,168.1 205.0,168.5 208.0,168.9 211.0,169.1 214.0,169.3 217.0,169.5 220.0,169.6 223.0,169.7 226.0,169.8 229.0,169.8 232.0,169.9 235.0,169.9 238.0,169.9 241.0,169.9 244.0,170.0 247.0,170.0 250.0,170.0 253.0,170.0 256.0,170.0 259.0,170.0 262.0,170.0 265.0,170.0 268.0,170.0 271.0,170.0 274.0,170.0 277.0,170.0 280.0,170.0" stroke="currentColor" stroke-width="3" fill="none"/><text x="112" y="25" font-size="13" fill="currentColor">T₁ (cooler)</text></g><g class="fig-accent-2"><polyline points="40.0,170.0 43.0,169.8 46.0,169.2 49.0,168.3 52.0,167.0 55.0,165.4 58.0,163.4 61.0,161.1 64.0,158.5 67.0,155.7 70.0,152.6 73.0,149.4 76.0,145.9 79.0,142.3 82.0,138.7 85.0,134.9 88.0,131.1 91.0,127.4 94.0,123.6 97.0,119.9 100.0,116.4 103.0,112.9 106.0,109.7 109.0,106.6 112.0,103.7 115.0,101.0 118.0,98.6 121.0,96.5 124.0,94.6 127.0,93.0 130.0,91.7 133.0,90.7 136.0,90.0 139.0,89.6 142.0,89.4 145.0,89.6 148.0,90.0 151.0,90.6 154.0,91.5 157.0,92.7 160.0,94.0 163.0,95.6 166.0,97.3 169.0,99.2 172.0,101.3 175.0,103.4 178.0,105.7 181.0,108.1 184.0,110.5 187.0,113.0 190.0,115.5 193.0,118.1 196.0,120.6 199.0,123.1 202.0,125.7 205.0,128.1 208.0,130.6 211.0,133.0 214.0,135.3 217.0,137.5 220.0,139.7 223.0,141.8 226.0,143.8 229.0,145.7 232.0,147.6 235.0,149.3 238.0,150.9 241.0,152.5 244.0,154.0 247.0,155.3 250.0,156.6 253.0,157.8 256.0,158.9 259.0,159.9 262.0,160.9 265.0,161.8 268.0,162.6 271.0,163.3 274.0,164.0 277.0,164.7 280.0,165.2" stroke="currentColor" stroke-width="3" fill="none" stroke-dasharray="7 4"/><text x="148" y="81" font-size="13" fill="currentColor">T₂ (hotter)</text></g><g class="fig-muted" stroke="currentColor" stroke-width="1" stroke-dasharray="3 4"><line x1="100" y1="170" x2="100" y2="33.0"/></g><g fill="currentColor" font-size="12"><text x="94" y="186">vp</text><text x="190" y="202">molecular speed v</text><text x="24" y="150" transform="rotate(-90 24 150)">number of molecules</text><text x="34" y="186">0</text></g></svg>',
        alt: 'Graph of number of molecules against molecular speed v for the same gas at two temperatures. The solid curve, labeled T1 (cooler), starts at zero, rises to a tall, narrow peak at the most probable speed vp, then falls with a tail to the right. The dashed curve, labeled T2 (hotter), also starts at zero but has a lower, broader peak at a higher speed and a longer tail extending to higher speeds.',
        caption: 'Figure 1. Speed distributions for the same gas at a cooler temperature $T_1$ (solid) and a hotter temperature $T_2$ (dashed). Both curves enclose the same area.',
        size: 'md'
      }
    },
    {
      id: 'kt5-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: Reading the Distribution**
      `,
      exercise: {
        questions: [
          {
            question: `What does the area under a Maxwell-Boltzmann curve between two speeds represent?`,
            options: [
              `The number of molecules with speeds in that range`,
              `The average kinetic energy of the molecules in that range`,
              `The pressure exerted by the molecules in that range`,
              `The temperature of the molecules in that range`
            ],
            correctAnswer: 0,
            explanation: `The vertical axis is number of molecules per unit speed, so area (height times speed interval) counts molecules. The whole area is the total number of molecules. Temperature and pressure describe the whole gas, not a slice of the distribution.`
          },
          {
            question: `For one Maxwell-Boltzmann distribution, which ordering of speeds is correct?`,
            options: [
              `$v_p < v_{\\text{avg}} < v_{\\text{rms}}$`,
              `$v_{\\text{rms}} < v_{\\text{avg}} < v_p$`,
              `$v_p = v_{\\text{avg}} = v_{\\text{rms}}$`,
              `$v_{\\text{avg}} < v_p < v_{\\text{rms}}$`
            ],
            correctAnswer: 0,
            explanation: `The peak is the most probable speed. The long high-speed tail pulls the average above the peak, and squaring gives fast molecules even more weight, so the rms speed is highest. The speeds would be equal only for a symmetric, single-speed distribution.`
          }
        ]
      }
    },
    {
      id: 'kt5-temperature',
      type: 'text' as const,
      content: `
## How Temperature Changes the Curve

Heat the gas from $T_1$ to $T_2$ (the dashed curve):

- The **peak shifts to a higher speed**: molecules are faster on average.
- The curve **spreads out** toward high speeds, and the tail gets longer.
- The **peak gets lower**. The total area is the number of molecules, which did not change, so a wider curve must be shorter.

Cooling does the reverse: a taller, narrower peak at a lower speed.

## How Mass Changes the Curve

At the **same temperature**, a gas of **lighter** molecules has a curve that looks like the hotter one: shifted to higher speeds, broader, and lower, because $v \\propto \\sqrt{T/m}$. Its average **kinetic energy** is still the same as the heavier gas's.

## Why the Tail Matters

Many processes depend on the few **fastest** molecules, not the average.

- **Evaporation:** only molecules in the fast tail can escape a liquid's surface. Losing them lowers the average energy of what is left, which is why evaporation cools.
- **Reaction rates:** a reaction may need molecules with more than some minimum energy. Heating stretches the tail, so the number of molecules above that threshold can rise many times over, even when the average speed rises only a little.
      `
    },
    {
      id: 'kt5-worked',
      type: 'text' as const,
      content: `
## Worked Example: Try It First

A container holds a mixture of helium ($4\\,\\text{g/mol}$) and argon ($40\\,\\text{g/mol}$) in thermal equilibrium. A student plots the speed distribution of each gas separately.

**(a)** Which gas has the curve with the higher, narrower peak?

**(b)** Compare the average kinetic energies of a helium atom and an argon atom.

**(c)** The mixture is heated. Describe what happens to the fraction of argon atoms faster than $1000\\,\\text{m/s}$.

<details>
<summary><b>Solution (a)</b></summary>

Argon. Heavier atoms move more slowly at the same temperature, so argon's distribution sits at lower speeds, and a curve squeezed into a narrower range of speeds must be taller to hold its area.
</details>

<details>
<summary><b>Solution (b)</b></summary>

Equal. Both gases are at the same temperature, and $K_{\\text{avg}} = \\tfrac{3}{2}k_BT$ does not depend on mass.
</details>

<details>
<summary><b>Solution (c)</b></summary>

It increases. Heating shifts argon's curve to higher speeds and stretches its tail, so a larger share of the area lies above $1000\\,\\text{m/s}$.
</details>
      `
    },
    {
      id: 'kt5-exit',
      type: 'multiple-choice' as const,
      content: `
**Part 5 Exit Check**
      `,
      exercise: {
        questions: [
          {
            question: `As the temperature of a gas increases, how does its Maxwell-Boltzmann curve change?`,
            options: [
              `The peak moves to a higher speed and becomes lower and broader`,
              `The peak moves to a higher speed and becomes taller and narrower`,
              `The peak stays at the same speed but becomes taller`,
              `The whole curve shifts right without changing its shape`
            ],
            correctAnswer: 0,
            explanation: `Faster molecules move the peak right, and the speeds spread out over a wider range. Since the area (the number of molecules) is fixed, the broader curve must have a lower peak. A taller, narrower peak describes cooling.`
          },
          {
            question: `What does the Maxwell-Boltzmann distribution describe?`,
            options: [
              `How many gas molecules have each possible speed`,
              `How a gas's pressure varies with its volume`,
              `How the temperature of a gas varies with time`,
              `How molecules are spread across a container's volume`
            ],
            correctAnswer: 0,
            explanation: `It is a distribution of speeds: how the molecules are spread over the possible speeds at one temperature. Pressure and volume are related by the gas laws, and in equilibrium an ideal gas spreads evenly through its container.`
          },
          {
            question: `A liquid is left in an open dish, and some of it evaporates. Why does the remaining liquid cool?`,
            options: [
              `The fastest molecules escape, lowering the average energy left behind`,
              `The slowest molecules escape, lowering the total mass left behind`,
              `Escaping molecules absorb energy from the air above the dish`,
              `The liquid's molecules all slow down by the same amount`
            ],
            correctAnswer: 0,
            explanation: `Only molecules in the high-speed tail have enough energy to break free. Removing them takes away more than the average share of energy, so the average kinetic energy, and the temperature, of the remaining liquid drops.`
          }
        ]
      }
    },
    {
      id: 'kt5-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- Gas molecules have a spread of speeds: zero at $v = 0$, a peak at $v_p$, a long high-speed tail; $v_p < v_{\\text{avg}} < v_{\\text{rms}}$.
- Area under the curve = number of molecules, so it stays the same when the temperature changes.
- Hotter (or lighter molecules): peak shifts to higher speed, lower and broader curve, longer tail.
- The fast tail drives evaporation and reaction rates.
      `
    }
  ]
}
