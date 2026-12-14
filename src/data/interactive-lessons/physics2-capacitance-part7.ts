export const physics2CapacitancePart7Data = {
  topicSlug: 'capacitance',
  sections: [
    {
      id: 'cap7-intro',
      type: 'text' as const,
      content: `
# Synthesis & AP Review

**Part 7 of 7: Putting Capacitance Together**

## Everything on One Page

| Idea | Relation | Remember |
|---|---|---|
| Definition | $C = Q/\\Delta V$ | Set by geometry and material, not by $Q$ |
| Parallel plates | $C = \\kappa\\varepsilon_0 A/d$ | More area, smaller gap, larger $\\kappa$: more $C$ |
| Uniform field | $E = \\Delta V/d$ | For fixed $Q$: $E = Q/(\\varepsilon_0 A)$, independent of $d$ |
| Energy | $U = \\tfrac{1}{2}Q\\Delta V = \\tfrac{1}{2}C(\\Delta V)^2 = Q^2/(2C)$ | Area under $\\Delta V$ versus $Q$ |
| Series | $1/C_{\\text{eq}} = \\sum 1/C_i$ | Same $Q$ on each |
| Parallel | $C_{\\text{eq}} = \\sum C_i$ | Same $\\Delta V$ on each |

**The first question to ask in any change:** is the capacitor connected (fixed $\\Delta V$) or isolated (fixed $Q$)?

**One more conservation law.** When capacitors are disconnected from a battery and then joined to each other, the battery is gone, so the **total charge is conserved** on each isolated set of joined plates. Charge flows until the joined capacitors have the same potential difference. Some energy is always dissipated in the connecting wires during that flow.
      `
    },
    {
      id: 'cap7-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: Mixed Review**
      `,
      exercise: {
        questions: [
          {
            question: `A student says: "If I double the gap of a capacitor that stays connected to a battery, its stored energy doubles, because $U = Q^2/(2C)$ and $C$ halves." What is wrong with the claim?`,
            options: [
              `$Q$ also halves, so $U$ halves`,
              `$U$ does not depend on the gap`,
              `$C$ doubles when the gap doubles`,
              `$U$ does double, as claimed`
            ],
            correctAnswer: 0,
            explanation: `Connected means $\\Delta V$ is fixed, so $Q = C\\Delta V$ halves along with $C$. Then $U = \\tfrac{1}{2}C(\\Delta V)^2$ halves. The student used a form whose numerator was not actually fixed. $C \\propto 1/d$ does halve, and $U$ certainly depends on the gap through $C$.`
          },
          {
            question: `Three identical capacitors are connected to a battery, first all in series and then all in parallel. What is the ratio of the total energy stored in parallel to the total stored in series?`,
            options: [`$9$`, `$3$`, `$1$`, `$\\tfrac{1}{9}$`],
            correctAnswer: 0,
            explanation: `In series $C_{\\text{eq}} = C/3$; in parallel $C_{\\text{eq}} = 3C$. With the same battery, $U = \\tfrac{1}{2}C_{\\text{eq}}(\\Delta V)^2$, so the ratio is $3C/(C/3) = 9$. A ratio of $3$ compares one arrangement to a single capacitor, and $\\tfrac{1}{9}$ inverts the comparison.`
          }
        ]
      }
    },
    {
      id: 'cap7-lab',
      type: 'text' as const,
      content: `
## Lab-Style Example: Try It First

A student builds an air capacitor from two plates, each of area $0.040\\,\\text{m}^2$, and measures its capacitance at several gaps.

| Gap $d$ (mm) | 1.0 | 2.0 | 4.0 | 5.0 |
|---|---|---|---|---|
| $C$ (pF) | 354 | 177 | 89 | 71 |

**(a)** What should the student plot to get a straight line?

**(b)** What does the slope of that line represent?

**(c)** Use the data to find $\\varepsilon_0$.

<details>
<summary><b>Solution (a)</b></summary>

$C = \\varepsilon_0 A \\cdot \\dfrac{1}{d}$, so plot $C$ on the vertical axis against $1/d$ on the horizontal axis. The theory predicts a straight line through the origin. (Plotting $C$ against $d$ gives a curve, which is hard to test by eye.)
</details>

<details>
<summary><b>Solution (b)</b></summary>

Comparing $C = (\\varepsilon_0 A)(1/d)$ with $y = mx$, the slope is $\\varepsilon_0 A$, with units of $\\text{F}\\cdot\\text{m}$.
</details>

<details>
<summary><b>Solution (c)</b></summary>

Using the first and last points: at $1/d = 1000\\,\\text{m}^{-1}$, $C = 354 \\times 10^{-12}\\,\\text{F}$; at $1/d = 200\\,\\text{m}^{-1}$, $C = 71 \\times 10^{-12}\\,\\text{F}$. Slope $= \\dfrac{(354 - 71) \\times 10^{-12}}{1000 - 200} = 3.54 \\times 10^{-13}\\,\\text{F}\\cdot\\text{m}$.

$\\varepsilon_0 = \\dfrac{\\text{slope}}{A} = \\dfrac{3.54 \\times 10^{-13}}{0.040} = 8.85 \\times 10^{-12}\\,\\text{F/m}$.
</details>
      `
    },
    {
      id: 'cap7-sharing',
      type: 'text' as const,
      content: `
## Charge Sharing: Try It First

A $6.0\\,\\mu\\text{F}$ capacitor is charged to $12\\,\\text{V}$ and disconnected. It is then connected, positive plate to positive plate, across an uncharged $3.0\\,\\mu\\text{F}$ capacitor. Predict the final potential difference before you open the solution.

<details>
<summary><b>Solution</b></summary>

Initial charge: $Q = (6.0)(12) = 72\\,\\mu\\text{C}$. No battery, so $72\\,\\mu\\text{C}$ is the total afterward.

Joined capacitors end with the same potential difference, so they act like $6.0 + 3.0 = 9.0\\,\\mu\\text{F}$ in parallel: $\\Delta V = 72/9.0 = 8.0\\,\\text{V}$.

Energy before: $\\tfrac{1}{2}(6.0)(12)^2 = 432\\,\\mu\\text{J}$. Energy after: $\\tfrac{1}{2}(9.0)(8.0)^2 = 288\\,\\mu\\text{J}$. The missing $144\\,\\mu\\text{J}$ was dissipated in the wires while charge flowed.
</details>
      `
    },
    {
      id: 'cap7-input',
      type: 'input-boxes' as const,
      content: `
**Your Turn: Charge Sharing**

A $2.0\\,\\mu\\text{F}$ capacitor is charged to $30\\,\\text{V}$ and disconnected. It is then connected, positive plate to positive plate, across an uncharged $4.0\\,\\mu\\text{F}$ capacitor.

1) Total charge after they are connected, in $\\mu\\text{C}$:

2) Final potential difference, in volts:

3) Final charge on the $4.0\\,\\mu\\text{F}$ capacitor, in $\\mu\\text{C}$:

4) Energy dissipated during the transfer, in microjoules:
      `,
      exercise: {
        boxes: 4,
        correctAnswers: ['60', '10', '40', '600'],
        hint1: `Total charge is conserved: $Q = (2.0)(30)$.`,
        hint2: `Same final $\\Delta V$ on both: $\\Delta V = Q_{\\text{total}}/(C_1 + C_2)$.`,
        hint3: `Energy before is $\\tfrac{1}{2}(2.0)(30)^2$; after is $\\tfrac{1}{2}(6.0)(\\Delta V)^2$.`,
        explanation: `1) $60\\,\\mu\\text{C}$. 2) $60/6.0 = 10\\,\\text{V}$. 3) $(4.0)(10) = 40\\,\\mu\\text{C}$ (the $2.0\\,\\mu\\text{F}$ keeps $20\\,\\mu\\text{C}$). 4) Before: $\\tfrac{1}{2}(2.0)(900) = 900\\,\\mu\\text{J}$. After: $\\tfrac{1}{2}(6.0)(100) = 300\\,\\mu\\text{J}$. Dissipated: $600\\,\\mu\\text{J}$.`
      }
    },
    {
      id: 'cap7-exit',
      type: 'multiple-choice' as const,
      content: `
**AP Review Set**
      `,
      exercise: {
        questions: [
          {
            question: `An air capacitor is connected to a battery. With the battery still connected, its gap is halved and a dielectric with $\\kappa = 2$ fills the new gap. By what factor does its charge change?`,
            options: [`$4$`, `$2$`, `$1$`, `$\\tfrac{1}{4}$`],
            correctAnswer: 0,
            explanation: `$C = \\kappa\\varepsilon_0 A/d$ rises by $2$ from the dielectric and by $2$ from the smaller gap, so $C$ is $4$ times larger. Connected means $\\Delta V$ is fixed, so $Q = C\\Delta V$ is also $4$ times larger. A factor of $2$ counts only one change, and $\\tfrac{1}{4}$ inverts the effect.`
          },
          {
            question: `Capacitors $C$ and $2C$ are connected in series to a battery of emf $\\varepsilon$. What is the potential difference across the capacitor $C$?`,
            options: [`$\\tfrac{2}{3}\\varepsilon$`, `$\\tfrac{1}{3}\\varepsilon$`, `$\\tfrac{1}{2}\\varepsilon$`, `$\\varepsilon$`],
            correctAnswer: 0,
            explanation: `$C_{\\text{eq}} = \\tfrac{2}{3}C$, so $Q = \\tfrac{2}{3}C\\varepsilon$ on each. Then $\\Delta V_C = Q/C = \\tfrac{2}{3}\\varepsilon$; the smaller capacitor takes the larger share. The value $\\tfrac{1}{3}\\varepsilon$ belongs to the $2C$ capacitor, an even split ignores the different capacitances, and the full emf would apply only in parallel.`
          },
          {
            question: `The plates of an isolated, charged capacitor are pulled farther apart. Which quantity stays the same?`,
            options: [
              `The electric field between the plates`,
              `The potential difference across the plates`,
              `The stored energy`,
              `The capacitance`
            ],
            correctAnswer: 0,
            explanation: `With $Q$ fixed, $E = Q/(\\varepsilon_0 A)$ does not depend on $d$. Capacitance falls, so $\\Delta V = Q/C$ and $U = Q^2/(2C)$ both rise; the extra energy is the work done pulling the attracting plates apart.`
          },
          {
            question: `Which change would increase the energy stored in a capacitor that is isolated (charge fixed)?`,
            options: [
              `Widening the gap between the plates`,
              `Inserting a dielectric into the gap`,
              `Increasing the area of the plates`,
              `Connecting a second, uncharged capacitor across it`
            ],
            correctAnswer: 0,
            explanation: `With $Q$ fixed, $U = Q^2/(2C)$ rises only if $C$ falls, and widening the gap lowers $C$. A dielectric and a larger plate area both raise $C$ and lower the energy. Connecting an uncharged capacitor shares the charge over a larger total capacitance and dissipates energy in the wires, so the energy falls.`
          }
        ]
      }
    },
    {
      id: 'cap7-summary',
      type: 'text' as const,
      content: `
## You Are Ready When You Can

- State whether $Q$ or $\\Delta V$ is fixed, then predict how $C$, $Q$, $\\Delta V$, $E$, and $U$ change for any change in gap, area, or dielectric.
- Collapse and expand capacitor networks, remembering that the rules are the reverse of the resistor rules.
- Find energy with the form that contains the fixed quantity.
- Linearize lab data: $C$ against $1/d$ has slope $\\kappa\\varepsilon_0 A$.
- Use charge conservation when charged capacitors are joined without a battery.

Next, the **RC Circuits** lesson shows what happens in the time it takes a capacitor to charge or discharge through a resistor.
      `
    }
  ]
}
