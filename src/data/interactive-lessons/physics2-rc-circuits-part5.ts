export const physics2RcCircuitsPart5Data = {
  topicSlug: 'rc-circuits',
  sections: [
    {
      id: 'rc5-intro',
      type: 'text' as const,
      content: `
# Energy in RC Circuits

**Part 5 of 7: Half Stored, Half Dissipated**

## The Energy Budget for Charging

When a battery charges an uncharged capacitor through a resistor:

- **The battery** moves the full charge $Q_{\\max} = C\\varepsilon$ through its emf, so it does work $W_{\\text{batt}} = Q_{\\max}\\varepsilon = C\\varepsilon^2$.
- **The capacitor** ends up storing $U_C = \\tfrac{1}{2}Q_{\\max}\\varepsilon = \\tfrac{1}{2}C\\varepsilon^2$.
- **The resistor** dissipates the rest as thermal energy: $C\\varepsilon^2 - \\tfrac{1}{2}C\\varepsilon^2 = \\tfrac{1}{2}C\\varepsilon^2$.

So the resistor dissipates **exactly as much energy as the capacitor stores**, and this is true for **any** value of $R$.

## Why the Resistance Does Not Matter

A larger resistance makes the current smaller, which reduces the dissipation rate $I^2R$ at each instant. But the same larger resistance makes charging take longer ($\\tau = RC$), so the resistor dissipates energy for more time. The two effects cancel exactly. Changing $R$ changes **how fast** the energy moves, not **how much** ends up in each place.

## The Energy Budget for Discharging

With no battery, the only energy available is what the capacitor stored. Over the whole discharge, all of it, $\\tfrac{1}{2}CV_0^2$, becomes thermal energy in the resistor.
      `
    },
    {
      id: 'rc5-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: The Energy Budget**
      `,
      exercise: {
        questions: [
          {
            question: `A battery fully charges an initially uncharged capacitor through a resistor. The capacitor ends with $U$ stored. How much energy did the resistor dissipate?`,
            options: [`$U$`, `$2U$`, `$\\tfrac{1}{2}U$`, `$0$`],
            correctAnswer: 0,
            explanation: `The battery supplied $2U$ (that is, $Q\\varepsilon$), the capacitor kept $U$, so the resistor dissipated the other $U$. A total of $2U$ is the battery's work, not the resistor's share, and the resistor cannot dissipate nothing while current flows through it.`
          },
          {
            question: `The resistor in a charging circuit is replaced by one with ten times the resistance. How does the energy dissipated by the resistor during a full charge change?`,
            options: [
              `It stays the same, but takes ten times as long`,
              `It becomes ten times larger over the same time`,
              `It becomes ten times smaller over the same time`,
              `It stays the same and takes the same time`
            ],
            correctAnswer: 0,
            explanation: `The dissipated energy is always $\\tfrac{1}{2}C\\varepsilon^2$, independent of $R$. The time constant $RC$ is ten times longer, so the energy is delivered over ten times as long. The charging time cannot stay the same, because $\\tau$ depends on $R$.`
          }
        ]
      }
    },
    {
      id: 'rc5-power',
      type: 'text' as const,
      content: `
## Power at Each Instant

Energy budgets describe the totals. Power describes the **rates** at a given instant. Multiply the loop rule $\\varepsilon = IR + \\Delta V_C$ by the current $I$:

$$\\varepsilon I = I^2 R + I\\,\\Delta V_C$$

| Term | Meaning |
|---|---|
| $\\varepsilon I$ | rate at which the battery supplies energy |
| $I^2 R$ | rate at which the resistor dissipates energy |
| $I\\,\\Delta V_C$ | rate at which energy is stored in the capacitor |

- **At $t = 0^+$:** $\\Delta V_C = 0$, so all of the battery's power, $\\varepsilon^2/R$, goes into the resistor. The capacitor is gaining charge fastest, but it gains energy slowly at first because its potential difference is still near zero.
- **Long after:** $I = 0$, so every power term is zero.
- **In between:** the capacitor's storage rate rises from zero to a peak and falls back to zero. The peak comes when $\\Delta V_C = \\tfrac{1}{2}\\varepsilon$, so that $\\Delta V_R = \\Delta V_C$.
      `
    },
    {
      id: 'rc5-worked',
      type: 'text' as const,
      content: `
## Worked Example: Try It First

A $9.0\\,\\text{V}$ battery charges an uncharged $100\\,\\mu\\text{F}$ capacitor. Compare two cases: through $R = 100\\,\\Omega$ and through $R = 10\\,\\text{k}\\Omega$.

**(a)** In each case, find the work done by the battery, the energy stored, and the energy dissipated.

**(b)** In each case, find the time constant and the resistor's power just after the switch closes.

<details>
<summary><b>Solution (a)</b></summary>

The same in both cases: $Q_{\\max} = (100\\,\\mu\\text{F})(9.0\\,\\text{V}) = 900\\,\\mu\\text{C}$, so $W_{\\text{batt}} = (900 \\times 10^{-6})(9.0) = 8.1\\,\\text{mJ}$. Stored: $\\tfrac{1}{2}(8.1) = 4.05\\,\\text{mJ}$. Dissipated: $4.05\\,\\text{mJ}$.
</details>

<details>
<summary><b>Solution (b)</b></summary>

$R = 100\\,\\Omega$: $\\tau = (100)(100 \\times 10^{-6}) = 0.010\\,\\text{s}$, and $P_0 = \\varepsilon^2/R = 81/100 = 0.81\\,\\text{W}$.

$R = 10\\,\\text{k}\\Omega$: $\\tau = 1.0\\,\\text{s}$, and $P_0 = 81/10\\,000 = 8.1\\,\\text{mW}$.

The small resistor dissipates the same $4.05\\,\\text{mJ}$ in a brief, intense burst; the large one spreads it out over about a hundred times as long.
</details>
      `
    },
    {
      id: 'rc5-input',
      type: 'input-boxes' as const,
      content: `
**Your Turn**

A $12\\,\\text{V}$ battery charges an uncharged $50\\,\\mu\\text{F}$ capacitor through a $2.0\\,\\text{k}\\Omega$ resistor.

1) Total work done by the battery, in mJ:

2) Energy dissipated in the resistor over the full charge, in mJ:

3) Power dissipated in the resistor just after the switch closes, in mW:

4) Rate at which energy is being stored in the capacitor at the instant $\\Delta V_C = 6.0\\,\\text{V}$, in mW:
      `,
      exercise: {
        boxes: 4,
        correctAnswers: ['7.2', '3.6', '72', '18'],
        hint1: `$W = Q_{\\max}\\varepsilon$ with $Q_{\\max} = C\\varepsilon$.`,
        hint2: `The resistor dissipates the same amount the capacitor stores. At $t = 0^+$, $P = \\varepsilon^2/R$.`,
        hint3: `At $\\Delta V_C = 6.0\\,\\text{V}$, $I = (12 - 6.0)/2000$. The storage rate is $I\\,\\Delta V_C$.`,
        explanation: `1) $Q_{\\max} = 600\\,\\mu\\text{C}$, so $W = (600 \\times 10^{-6})(12) = 7.2\\,\\text{mJ}$. 2) Half: $3.6\\,\\text{mJ}$. 3) $144/2000 = 0.072\\,\\text{W} = 72\\,\\text{mW}$. 4) $I = 3.0\\,\\text{mA}$, so $I\\,\\Delta V_C = (0.0030)(6.0) = 0.018\\,\\text{W} = 18\\,\\text{mW}$. (The resistor dissipates $I^2R = 18\\,\\text{mW}$ at the same instant; together they equal $\\varepsilon I = 36\\,\\text{mW}$.)`
      }
    },
    {
      id: 'rc5-exit',
      type: 'multiple-choice' as const,
      content: `
**Part 5 Exit Check**
      `,
      exercise: {
        questions: [
          {
            question: `A capacitor charged to $V_0$ discharges completely through a resistor. Where does its stored energy go?`,
            options: [
              `All of it becomes thermal energy in the resistor`,
              `Half becomes thermal energy and half returns to the battery`,
              `It stays in the capacitor's electric field`,
              `Half becomes thermal energy and half is lost as light`
            ],
            correctAnswer: 0,
            explanation: `In a discharge there is no battery, and the capacitor ends with no charge and no field, so all $\\tfrac{1}{2}CV_0^2$ is dissipated in the resistor. The half-and-half split describes charging from a battery, not discharging.`
          },
          {
            question: `Just after the switch closes in a charging RC circuit, at what rate is energy being stored in the capacitor?`,
            options: [`$0$`, `$\\varepsilon^2/R$`, `$\\tfrac{1}{2}\\varepsilon^2/R$`, `$\\varepsilon I_0$`],
            correctAnswer: 0,
            explanation: `The storage rate is $I\\,\\Delta V_C$, and $\\Delta V_C = 0$ at the first instant, so it is zero even though the current is at its maximum. At that moment all the battery's power, $\\varepsilon I_0 = \\varepsilon^2/R$, goes into the resistor. Splitting that power in half between the resistor and the capacitor would need $\\Delta V_C = \\Delta V_R$, which happens only later, when $\\Delta V_C = \\tfrac{1}{2}\\varepsilon$.`
          }
        ]
      }
    },
    {
      id: 'rc5-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- Charging from a battery: battery supplies $C\\varepsilon^2$; capacitor stores $\\tfrac{1}{2}C\\varepsilon^2$; resistor dissipates $\\tfrac{1}{2}C\\varepsilon^2$, for any $R$.
- $R$ controls how fast the energy moves ($\\tau = RC$), not how it is split.
- Discharging: all of $\\tfrac{1}{2}CV_0^2$ becomes thermal energy in the resistor.
- Instantaneous powers: $\\varepsilon I = I^2R + I\\,\\Delta V_C$. At $t = 0^+$ the resistor takes all of it.
      `
    }
  ]
}
