export const physics2RcCircuitsPart6Data = {
  topicSlug: 'rc-circuits',
  sections: [
    {
      id: 'rc6-intro',
      type: 'text' as const,
      content: `
# Effect of R and C

**Part 6 of 7: What Sets the Timing, and What Sets the Final State**

Three things can change in a charging circuit: the resistance, the capacitance, and the emf. Each one affects some features of the graphs and not others. Keep these separate:

- **Timing** is set by $\\tau = RC$ only.
- **Final charge** is set by $Q_{\\max} = C\\varepsilon$ only. $R$ plays no part.
- **Starting current** is set by $I_0 = \\varepsilon/R$ only. $C$ plays no part.

| Change | $\\tau$ | $Q_{\\max}$ | $I_0$ |
|---|---|---|---|
| Increase $R$ | larger (slower) | same | smaller |
| Increase $C$ | larger (slower) | larger | same |
| Increase $\\varepsilon$ | same | larger | larger |

The figure compares charging through $R$ and through $2R$ with everything else the same. Both curves head for the same $Q_{\\max}$, but the $2R$ curve takes twice as long to get anywhere: at every point it needs double the time to reach the same charge.

**Doubling $C$ instead** would also double $\\tau$, but that curve would level off at **twice** the final charge. That is how you tell the two changes apart on a graph.

**Changing the emf** stretches the graph vertically: the curve reaches the same fraction of its final value at the same times, so $\\tau$ is unchanged.
      `,
      figure: {
        svg: '<svg viewBox="0 0 300 210" xmlns="http://www.w3.org/2000/svg"><defs><marker id="rc6a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><g stroke="currentColor" stroke-width="1.5" fill="none"><line x1="40" y1="170" x2="292" y2="170" marker-end="url(#rc6a)"/><line x1="40" y1="170" x2="40" y2="12" marker-end="url(#rc6a)"/></g><g stroke="currentColor" stroke-width="1"><line x1="88" y1="167" x2="88" y2="173"/><line x1="136" y1="167" x2="136" y2="173"/><line x1="184" y1="167" x2="184" y2="173"/><line x1="232" y1="167" x2="232" y2="173"/><line x1="280" y1="167" x2="280" y2="173"/></g><g fill="currentColor" font-size="12"><text x="84" y="187">τ</text><text x="128" y="187">2τ</text><text x="176" y="187">3τ</text><text x="224" y="187">4τ</text><text x="272" y="187">5τ</text></g><g fill="currentColor" font-size="13"><text x="282" y="202">t</text><text x="46" y="16">q</text><text x="34" y="187">0</text></g><g class="fig-muted" stroke="currentColor" stroke-width="1" stroke-dasharray="3 4" fill="none"><line x1="40" y1="30" x2="285" y2="30"/></g><g class="fig-accent"><polyline points="40.0,170.0 46.0,153.5 52.0,139.0 58.0,126.2 64.0,114.9 70.0,104.9 76.0,96.1 82.0,88.4 88.0,81.5 94.0,75.5 100.0,70.1 106.0,65.4 112.0,61.2 118.0,57.6 124.0,54.3 130.0,51.5 136.0,48.9 142.0,46.7 148.0,44.8 154.0,43.0 160.0,41.5 166.0,40.1 172.0,38.9 178.0,37.9 184.0,37.0 190.0,36.2 196.0,35.4 202.0,34.8 208.0,34.2 214.0,33.7 220.0,33.3 226.0,32.9 232.0,32.6 238.0,32.3 244.0,32.0 250.0,31.8 256.0,31.6 262.0,31.4 268.0,31.2 274.0,31.1 280.0,30.9" stroke="currentColor" stroke-width="3" fill="none"/><text x="70" y="62" font-size="12" fill="currentColor">R</text></g><g class="fig-accent-2"><polyline points="40.0,170.0 46.0,161.5 52.0,153.5 58.0,146.1 64.0,139.0 70.0,132.4 76.0,126.2 82.0,120.4 88.0,114.9 94.0,109.8 100.0,104.9 106.0,100.4 112.0,96.1 118.0,92.1 124.0,88.4 130.0,84.8 136.0,81.5 142.0,78.4 148.0,75.5 154.0,72.7 160.0,70.1 166.0,67.7 172.0,65.4 178.0,63.3 184.0,61.2 190.0,59.3 196.0,57.6 202.0,55.9 208.0,54.3 214.0,52.9 220.0,51.5 226.0,50.2 232.0,48.9 238.0,47.8 244.0,46.7 250.0,45.7 256.0,44.8 262.0,43.9 268.0,43.0 274.0,42.2 280.0,41.5" stroke="currentColor" stroke-width="3" fill="none" stroke-dasharray="7 4"/><text x="150" y="98" font-size="12" fill="currentColor">2R</text></g><g fill="currentColor" font-size="12"><text x="4" y="34">Qmax</text></g></svg>',
        alt: 'Graph of capacitor charge q against time t, with tick marks at τ through 5τ, where τ = RC. Two charging curves rise from zero toward the same dashed line labeled Qmax. The solid curve, labeled R, rises faster. The dashed curve, labeled 2R, rises more slowly and is still visibly below Qmax at 5τ.',
        caption: 'Figure 1. Charging through $R$ (solid) and through $2R$ (dashed). Same final charge, twice the time constant.',
        size: 'md'
      }
    },
    {
      id: 'rc6-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: Which Change Did It?**
      `,
      exercise: {
        questions: [
          {
            question: `A charging curve is redrawn after one change to the circuit. The new curve takes longer to rise and levels off at twice the old final charge. Which change was made?`,
            options: [`The capacitance was doubled`, `The resistance was doubled`, `The emf was doubled`, `The resistance was halved`],
            correctAnswer: 0,
            explanation: `Only $C$ changes both $\\tau = RC$ and $Q_{\\max} = C\\varepsilon$, and doubling it doubles both. Doubling $R$ slows the curve but keeps the same final charge, and doubling the emf doubles the final charge without changing the timing.`
          },
          {
            question: `The emf of the battery in a charging RC circuit is doubled. What happens to the time constant?`,
            options: [`It stays the same`, `It doubles`, `It halves`, `It quadruples`],
            correctAnswer: 0,
            explanation: `$\\tau = RC$ does not contain the emf. A larger emf gives a larger final charge and a larger starting current, but each reaches the same fraction of its final value at the same time.`
          }
        ]
      }
    },
    {
      id: 'rc6-equiv',
      type: 'text' as const,
      content: `
## Several Resistors or Capacitors

When there is more than one resistor or capacitor along the charging or discharging path, use equivalents:

$$\\tau = R_{\\text{eq}} C_{\\text{eq}}$$

- Two capacitors **in parallel**, charged through one resistor: $C_{\\text{eq}} = C_1 + C_2$, so $\\tau$ is longer.
- Two capacitors **in series**: $C_{\\text{eq}}$ is smaller, so $\\tau$ is shorter.
- A capacitor discharging through two resistors **in parallel**: $R_{\\text{eq}}$ is smaller, so it discharges faster.

## Different Paths for Charging and Discharging

Many circuits use a two-position switch: in one position the capacitor charges through one resistor, and in the other it discharges through a different one. Each process has **its own** time constant, set by the resistance in **its own** path. A camera flash uses this idea: it charges slowly through a large resistance (to protect the battery) and then dumps its energy in a fraction of a second through the very small resistance of the flash tube.
      `
    },
    {
      id: 'rc6-worked',
      type: 'text' as const,
      content: `
## Worked Example: Try It First

A $50\\,\\mu\\text{F}$ capacitor charges from a $10\\,\\text{V}$ battery through $R_1 = 20\\,\\text{k}\\Omega$. After it is fully charged, the switch moves so the capacitor discharges through $R_2 = 10\\,\\text{k}\\Omega$ alone.

**(a)** Find the time constants for charging and for discharging.

**(b)** Find the largest current in each process.

<details>
<summary><b>Solution (a)</b></summary>

Charging: $\\tau_1 = R_1 C = (20\\,000)(50 \\times 10^{-6}) = 1.0\\,\\text{s}$. Discharging: $\\tau_2 = R_2 C = 0.50\\,\\text{s}$.
</details>

<details>
<summary><b>Solution (b)</b></summary>

Charging starts at $\\varepsilon/R_1 = 10/20\\,000 = 0.50\\,\\text{mA}$. Discharging starts with $\\Delta V_C = 10\\,\\text{V}$ across $R_2$: $10/10\\,000 = 1.0\\,\\text{mA}$, in the opposite direction through the capacitor.
</details>
      `
    },
    {
      id: 'rc6-input',
      type: 'input-boxes' as const,
      content: `
**Your Turn**

Each part uses $10\\,\\mu\\text{F}$ capacitors and $100\\,\\text{k}\\Omega$ resistors.

1) Two capacitors in parallel are charged through one resistor. Time constant, in seconds:

2) Two capacitors in series are charged through one resistor. Time constant, in seconds:

3) In question 1, the battery is $6.0\\,\\text{V}$. Total final charge on the pair, in $\\mu\\text{C}$:

4) The charged pair from question 1 discharges through two resistors in parallel. Time constant, in seconds:
      `,
      exercise: {
        boxes: 4,
        correctAnswers: ['2', '0.5', '120', '1'],
        hint1: `Parallel capacitors: $C_{\\text{eq}} = 20\\,\\mu\\text{F}$. Series: $C_{\\text{eq}} = 5.0\\,\\mu\\text{F}$.`,
        hint2: `$\\tau = R_{\\text{eq}} C_{\\text{eq}}$, with $100\\,\\text{k}\\Omega = 10^5\\,\\Omega$.`,
        hint3: `Two equal resistors in parallel: $R_{\\text{eq}} = 50\\,\\text{k}\\Omega$.`,
        explanation: `1) $(10^5)(20 \\times 10^{-6}) = 2.0\\,\\text{s}$. 2) $(10^5)(5.0 \\times 10^{-6}) = 0.50\\,\\text{s}$. 3) $(20\\,\\mu\\text{F})(6.0\\,\\text{V}) = 120\\,\\mu\\text{C}$. 4) $(5.0 \\times 10^{4})(20 \\times 10^{-6}) = 1.0\\,\\text{s}$.`
      }
    },
    {
      id: 'rc6-exit',
      type: 'multiple-choice' as const,
      content: `
**Part 6 Exit Check**
      `,
      exercise: {
        questions: [
          {
            question: `Increasing the resistance in a charging RC circuit, with nothing else changed, has which effect?`,
            options: [
              `Charging is slower, and the final charge is unchanged`,
              `Charging is slower, and the final charge is smaller`,
              `Charging is faster, and the final charge is unchanged`,
              `Charging is unchanged, and the final charge is smaller`
            ],
            correctAnswer: 0,
            explanation: `$\\tau = RC$ grows, so charging slows, but $Q_{\\max} = C\\varepsilon$ does not involve $R$. A larger resistance does not cap the final charge; it only delays reaching it.`
          },
          {
            question: `An RC circuit has $R = 2.0\\,\\text{k}\\Omega$ and $C = 5.0\\,\\mu\\text{F}$. What is the time constant?`,
            options: [`$0.010\\,\\text{s}$`, `$10\\,\\text{s}$`, `$0.40\\,\\text{s}$`, `$1.0 \\times 10^{-5}\\,\\text{s}$`],
            correctAnswer: 0,
            explanation: `$\\tau = (2.0 \\times 10^{3})(5.0 \\times 10^{-6}) = 1.0 \\times 10^{-2}\\,\\text{s}$, or $10\\,\\text{ms}$. The value $10\\,\\text{s}$ drops both prefixes, $0.40\\,\\text{s}$ divides $R$ by $C$ with the prefixes dropped, and $1.0 \\times 10^{-5}\\,\\text{s}$ drops only the kilo prefix on the resistance.`
          }
        ]
      }
    },
    {
      id: 'rc6-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- $\\tau = R_{\\text{eq}}C_{\\text{eq}}$ sets the timing. $Q_{\\max} = C\\varepsilon$ sets the final charge. $I_0 = \\varepsilon/R$ sets the starting current.
- Larger $R$: slower, same final charge. Larger $C$: slower and more final charge. Larger $\\varepsilon$: same timing, larger values.
- Charging and discharging paths can have different resistances, and so different time constants.
      `
    }
  ]
}
