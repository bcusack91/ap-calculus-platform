export const physics2RcCircuitsPart7Data = {
  topicSlug: 'rc-circuits',
  sections: [
    {
      id: 'rc7-intro',
      type: 'text' as const,
      content: `
# Synthesis & AP Review

**Part 7 of 7: Putting RC Circuits Together**

## Everything on One Page

| Situation | Capacitor acts like | Current | $\\Delta V_C$ |
|---|---|---|---|
| Uncharged, just after closing | a wire | maximum, $\\varepsilon/R$ | $0$ |
| Charging | | decays toward $0$ | rises toward $\\varepsilon$ |
| Long after (steady state) | a break | $0$ in its branch | equals its parallel partner |
| Discharging | the source | decays from $V_0/R$, reversed | decays from $V_0$ |

- **Time constant:** $\\tau = R_{\\text{eq}}C_{\\text{eq}}$. After $1\\tau$: 63% charged, or 37% left when discharging. After about $5\\tau$: done.
- **Energy:** charging from a battery stores $\\tfrac{1}{2}C\\varepsilon^2$ and dissipates the same amount; discharging dissipates all of the stored energy.
- **What sets what:** $R$ and $C$ set the timing; $C$ and $\\varepsilon$ set the final charge; $\\varepsilon$ and $R$ set the starting current.

## How AP Questions Test This

- **Snapshots:** "What does the ammeter read just after the switch closes? A long time later?"
- **Sketches:** "Sketch the current in $R_2$ as a function of time." Mark the start and end values and use the right curvature.
- **Claims:** "A student says a bigger resistor makes the capacitor store less energy. Evaluate the claim." Answer with the physics: the final charge $C\\varepsilon$ does not involve $R$.
- **Lab data:** find $\\tau$ from a graph or a table, then a missing $R$ or $C$.
      `
    },
    {
      id: 'rc7-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: Mixed Review**
      `,
      exercise: {
        questions: [
          {
            question: `A student claims: "Charging the same capacitor with the same battery through a larger resistor wastes more energy as heat, because there is more resistance." How should the claim be evaluated?`,
            options: [
              `Incorrect: the dissipated energy does not depend on the resistance`,
              `Correct: the dissipated energy is proportional to the resistance`,
              `Incorrect: a larger resistance dissipates less energy in total`,
              `Correct: the capacitor stores less energy with more resistance`
            ],
            correctAnswer: 0,
            explanation: `The battery always supplies $C\\varepsilon^2$ and the capacitor always ends with $\\tfrac{1}{2}C\\varepsilon^2$, so the resistor dissipates $\\tfrac{1}{2}C\\varepsilon^2$ no matter its value. A larger $R$ lowers the dissipation rate but stretches it over a longer time. The final stored energy depends only on $C$ and $\\varepsilon$.`
          },
          {
            question: `A capacitor that already holds charge, with $\\Delta V_C = 4.0\\,\\text{V}$, is connected in series with a $12\\,\\text{V}$ battery and a $2.0\\,\\text{k}\\Omega$ resistor so that the battery charges it further. What is the current just after the connection?`,
            options: [`$4.0\\,\\text{mA}$`, `$6.0\\,\\text{mA}$`, `$8.0\\,\\text{mA}$`, `$2.0\\,\\text{mA}$`],
            correctAnswer: 0,
            explanation: `A charged capacitor does not act like a wire; it keeps its $4.0\\,\\text{V}$ at the first instant. The loop rule gives $IR = 12 - 4.0 = 8.0\\,\\text{V}$, so $I = 8.0/2000 = 4.0\\,\\text{mA}$. The value $6.0\\,\\text{mA}$ treats the capacitor as uncharged, $8.0\\,\\text{mA}$ adds the two potential differences, and $2.0\\,\\text{mA}$ uses only the capacitor's $4.0\\,\\text{V}$.`
          }
        ]
      }
    },
    {
      id: 'rc7-lab',
      type: 'text' as const,
      content: `
## Lab-Style Example: Try It First

To find an unknown capacitance, a student charges a capacitor to $6.0\\,\\text{V}$ and lets it discharge through a $10\\,\\text{k}\\Omega$ resistor, recording $\\Delta V_C$ every second.

| $t$ (s) | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| $\\Delta V_C$ (V) | 6.0 | 4.0 | 2.7 | 1.8 | 1.2 | 0.79 |

**(a)** Estimate the time constant from the table.

**(b)** Find the capacitance.

**(c)** The student wants a straight-line graph whose slope gives $\\tau$. What should be plotted, and what is the slope?

<details>
<summary><b>Solution (a)</b></summary>

37% of $6.0\\,\\text{V}$ is $2.2\\,\\text{V}$, which falls between $t = 2\\,\\text{s}$ ($2.7\\,\\text{V}$) and $t = 3\\,\\text{s}$ ($1.8\\,\\text{V}$), a little past halfway. So $\\tau \\approx 2.5\\,\\text{s}$. (Another clue: every second the potential difference is multiplied by the same factor, about $2/3$, the signature of an exponential.)
</details>

<details>
<summary><b>Solution (b)</b></summary>

$C = \\tau/R = 2.5\\,\\text{s} / 10\\,000\\,\\Omega = 2.5 \\times 10^{-4}\\,\\text{F} = 250\\,\\mu\\text{F}$.
</details>

<details>
<summary><b>Solution (c)</b></summary>

Taking the natural log of $\\Delta V_C = V_0 e^{-t/\\tau}$ gives $\\ln \\Delta V_C = \\ln V_0 - \\dfrac{t}{\\tau}$. Plot $\\ln \\Delta V_C$ against $t$: a straight line with slope $-1/\\tau$. From the first and last points, slope $= \\dfrac{\\ln 0.79 - \\ln 6.0}{5} = \\dfrac{-0.24 - 1.79}{5} \\approx -0.41\\,\\text{s}^{-1}$, so $\\tau \\approx 2.5\\,\\text{s}$, matching (a).
</details>
      `
    },
    {
      id: 'rc7-input',
      type: 'input-boxes' as const,
      content: `
**Your Turn: Reading a Discharge**

A charged capacitor discharges through a $15\\,\\text{k}\\Omega$ resistor. An ammeter shows the current falling from $4.0\\,\\text{mA}$ to $1.48\\,\\text{mA}$ in the first $3.0\\,\\text{s}$.

1) Time constant, in seconds:

2) Capacitance, in $\\mu\\text{F}$:

3) Capacitor's potential difference at the start of the discharge, in volts:

4) Energy stored at the start of the discharge, in joules:
      `,
      exercise: {
        boxes: 4,
        correctAnswers: ['3', '200', '60', '0.36'],
        hint1: `$1.48/4.0 = 0.37$. What fraction remains after one time constant?`,
        hint2: `$C = \\tau/R$.`,
        hint3: `At the start, $\\Delta V_C = I_0 R$. Then $U = \\tfrac{1}{2}C(\\Delta V_C)^2$.`,
        explanation: `1) The current fell to 37% in $3.0\\,\\text{s}$, so $\\tau = 3.0\\,\\text{s}$. 2) $C = 3.0/15\\,000 = 2.0 \\times 10^{-4}\\,\\text{F} = 200\\,\\mu\\text{F}$. 3) $\\Delta V_C = (0.0040)(15\\,000) = 60\\,\\text{V}$. 4) $U = \\tfrac{1}{2}(2.0 \\times 10^{-4})(60)^2 = 0.36\\,\\text{J}$.`
      }
    },
    {
      id: 'rc7-exit',
      type: 'multiple-choice' as const,
      content: `
**AP Review Set**
      `,
      exercise: {
        questions: [
          {
            question: `A fully charged capacitor in a DC circuit, a long time after any switch has moved, is equivalent to which circuit element?`,
            options: [`An open circuit`, `A short circuit`, `An ideal battery`, `A small resistor`],
            correctAnswer: 0,
            explanation: `Once fully charged, the capacitor carries no current, exactly like a break in the wire. A short circuit (wire) describes an uncharged capacitor at the first instant.`
          },
          {
            question: `Two identical capacitors are each charged through the same resistor by the same battery, one alone and one with a second identical capacitor connected in parallel with it. How does the charging time constant of the pair compare with that of the single capacitor?`,
            options: [`Twice as long`, `Half as long`, `The same`, `Four times as long`],
            correctAnswer: 0,
            explanation: `Parallel capacitors add, so $C_{\\text{eq}} = 2C$ and $\\tau = R(2C)$ doubles. Half as long would follow from a series connection, and four times would square the factor.`
          },
          {
            question: `A capacitor is charging through a resistor. At the instant the capacitor's potential difference equals the resistor's potential difference, what fraction of the final charge does it hold?`,
            options: [`One half`, `About 63%`, `About 37%`, `About 86%`],
            correctAnswer: 0,
            explanation: `The two potential differences always add to $\\varepsilon$, so equal shares means $\\Delta V_C = \\tfrac{1}{2}\\varepsilon$ and $q = \\tfrac{1}{2}Q_{\\max}$. That happens at about $0.7\\tau$, before one time constant. The 63% and 86% figures are the charge after $1\\tau$ and $2\\tau$.`
          },
          {
            question: `A capacitor discharges through resistor $R$. In a second trial, it is charged to the same potential difference and discharges through two resistors $R$ connected in series. What changes?`,
            options: [
              `The discharge takes twice as long, and the starting current is halved`,
              `The discharge takes twice as long, and the starting current is the same`,
              `The discharge takes half as long, and the starting current is doubled`,
              `The discharge takes the same time, and the starting current is halved`
            ],
            correctAnswer: 0,
            explanation: `Series resistors give $2R$, so $\\tau = 2RC$ doubles and $I_0 = V_0/(2R)$ halves. The total energy dissipated is the same $\\tfrac{1}{2}CV_0^2$ either way, just spread over a longer time.`
          }
        ]
      }
    },
    {
      id: 'rc7-summary',
      type: 'text' as const,
      content: `
## You Are Ready When You Can

- Use the wire and break snapshots to find every current at $t = 0^+$ and in steady state, including branch currents.
- Sketch $q$, $\\Delta V_C$, and $I$ against time for charging and discharging, with $\\tau$ marked.
- Explain the energy budget: half stored and half dissipated when charging from a battery, for any $R$.
- Predict how $R$, $C$, and $\\varepsilon$ change the timing, the final charge, and the starting current.
- Pull $\\tau$, and then $R$ or $C$, out of a graph or data table.
      `
    }
  ]
}
