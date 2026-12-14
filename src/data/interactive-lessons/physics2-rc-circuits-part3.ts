export const physics2RcCircuitsPart3Data = {
  topicSlug: 'rc-circuits',
  sections: [
    {
      id: 'rc3-intro',
      type: 'text' as const,
      content: `
# Discharging a Capacitor

**Part 3 of 7: The Capacitor Becomes the Source**

Take a capacitor charged to potential difference $V_0$ (charge $Q_0 = CV_0$), disconnect the battery, and connect the capacitor across a resistor $R$. Now there is no battery in the loop. The capacitor itself pushes the current.

## The Loop Rule During Discharge

With the capacitor as the only source,

$$\\frac{q}{C} - IR = 0 \\quad\\Rightarrow\\quad I = \\frac{\\Delta V_C}{R}$$

- **Just after connecting:** $\\Delta V_C = V_0$, so the current is at its maximum, $I_0 = V_0/R$.
- **During discharge:** charge leaves the plates, so $\\Delta V_C$ falls, so the current falls, so charge leaves more slowly. The same feedback as charging, run in reverse.
- **Long after:** $q = 0$, $\\Delta V_C = 0$, and $I = 0$.

The charge, the potential difference, and the current all **decay** the same way: steeply at first, then more and more gradually toward zero.

$$q(t) = Q_0\\, e^{-t/RC}$$

## Which Way Does the Current Go?

During discharge, current leaves the capacitor's **positive** plate and flows through the resistor to the negative plate. In the capacitor's branch, that is **opposite** to the direction the current flowed while it was charging. An ammeter in that branch would read the reverse sign.
      `
    },
    {
      id: 'rc3-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: Discharge Basics**
      `,
      exercise: {
        questions: [
          {
            question: `A capacitor charged to $12\\,\\text{V}$ is connected across a $4.0\\,\\text{k}\\Omega$ resistor. What is the current just after the connection is made?`,
            options: [`$3.0\\,\\text{mA}$`, `$0\\,\\text{mA}$`, `$48\\,\\text{mA}$`, `$0.33\\,\\text{mA}$`],
            correctAnswer: 0,
            explanation: `At the first instant the capacitor still has its full $12\\,\\text{V}$, so $I_0 = V_0/R = 12/4000 = 3.0\\,\\text{mA}$. Zero is the final current, $48$ multiplies instead of dividing, and $0.33\\,\\text{mA}$ inverts the ratio.`
          },
          {
            question: `During discharge, why does the current decrease over time?`,
            options: [
              `The capacitor's potential difference falls as it loses charge`,
              `The resistor heats up and its resistance increases sharply`,
              `The capacitance of the capacitor decreases as it discharges`,
              `Charge piles up in the resistor and blocks the flow`
            ],
            correctAnswer: 0,
            explanation: `$I = \\Delta V_C/R$, and $\\Delta V_C = q/C$ drops as charge leaves the plates. Capacitance is fixed by geometry, an ideal resistor's resistance does not change, and charge does not accumulate inside a resistor.`
          }
        ]
      }
    },
    {
      id: 'rc3-tau',
      type: 'text' as const,
      content: `
## The Time Constant During Discharge

The same $\\tau = RC$ controls discharging. In each time constant, the charge drops to about **37%** of whatever it was at the start of that time constant.

| Time | Fraction of $Q_0$, $V_0$, or $I_0$ left |
|---|---|
| $1\\tau$ | $0.37$ |
| $2\\tau$ | $0.14$ |
| $3\\tau$ | $0.05$ |
| $5\\tau$ | $0.007$ (under 1%) |

**Halving time:** the charge falls to half in about $0.7\\tau$ (more precisely $0.69\\tau$), and it halves again every $0.7\\tau$ after that. This is a quick way to estimate how long a camera flash or a sensor's backup capacitor lasts.

**Energy:** the stored energy $\\tfrac{1}{2}CV_0^2$ is all converted to thermal energy in the resistor by the end. Because $U \\propto (\\Delta V_C)^2$, the energy falls faster than the charge: after $1\\tau$, only $0.37^2 \\approx 0.14$ of the energy is left.

## Charging and Discharging Side by Side

| | Charging | Discharging |
|---|---|---|
| $\\Delta V_C$ starts at | $0$ | $V_0$ |
| $\\Delta V_C$ ends at | $\\varepsilon$ | $0$ |
| Current starts at | $\\varepsilon/R$ (maximum) | $V_0/R$ (maximum) |
| Current ends at | $0$ | $0$ |
| After $1\\tau$ | $q$ is 63% of final | $q$ is 37% of initial |
      `,
      figure: {
        svg: '<svg viewBox="0 0 300 210" xmlns="http://www.w3.org/2000/svg"><defs><marker id="rc3a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><g stroke="currentColor" stroke-width="1.5" fill="none"><line x1="40" y1="170" x2="292" y2="170" marker-end="url(#rc3a)"/><line x1="40" y1="170" x2="40" y2="12" marker-end="url(#rc3a)"/></g><g stroke="currentColor" stroke-width="1"><line x1="88" y1="167" x2="88" y2="173"/><line x1="136" y1="167" x2="136" y2="173"/><line x1="184" y1="167" x2="184" y2="173"/><line x1="232" y1="167" x2="232" y2="173"/><line x1="280" y1="167" x2="280" y2="173"/></g><g fill="currentColor" font-size="12"><text x="84" y="187">τ</text><text x="128" y="187">2τ</text><text x="176" y="187">3τ</text><text x="224" y="187">4τ</text><text x="272" y="187">5τ</text></g><g fill="currentColor" font-size="13"><text x="282" y="202">t</text><text x="46" y="16">ΔV<tspan font-size="9" dy="3">C</tspan></text><text x="34" y="187">0</text></g><g class="fig-muted" stroke="currentColor" stroke-width="1" stroke-dasharray="3 4" fill="none"><polyline points="40,118.5 88,118.5 88,170"/><polyline points="40,151.1 136,151.1 136,170"/></g><g class="fig-accent"><polyline points="40.0,30.0 46.0,46.5 52.0,61.0 58.0,73.8 64.0,85.1 70.0,95.1 76.0,103.9 82.0,111.6 88.0,118.5 94.0,124.5 100.0,129.9 106.0,134.6 112.0,138.8 118.0,142.4 124.0,145.7 130.0,148.5 136.0,151.1 142.0,153.3 148.0,155.2 154.0,157.0 160.0,158.5 166.0,159.9 172.0,161.1 178.0,162.1 184.0,163.0 190.0,163.8 196.0,164.6 202.0,165.2 208.0,165.8 214.0,166.3 220.0,166.7 226.0,167.1 232.0,167.4 238.0,167.7 244.0,168.0 250.0,168.2 256.0,168.4 262.0,168.6 268.0,168.8 274.0,168.9 280.0,169.1" stroke="currentColor" stroke-width="3" fill="none"/></g><g fill="currentColor" font-size="12"><text x="12" y="34">V₀</text><text x="2" y="122.5">0.37</text><text x="2" y="155.1">0.14</text></g></svg>',
        alt: 'Graph of capacitor potential difference ΔVC against time t, with tick marks at τ, 2τ, 3τ, 4τ, and 5τ. The curve starts at V0 and falls steeply, then more and more gradually toward zero. Dashed guide lines show the value 0.37 of V0 at t = τ and 0.14 of V0 at t = 2τ.',
        caption: 'Figure 1. A discharging capacitor. Each time constant leaves about 37% of the value at the start of that interval.',
        size: 'md'
      }
    },
    {
      id: 'rc3-worked',
      type: 'text' as const,
      content: `
## Worked Example: Try It First

A $200\\,\\mu\\text{F}$ capacitor charged to $10\\,\\text{V}$ is connected across a $5.0\\,\\text{k}\\Omega$ resistor at $t = 0$.

**(a)** Find the time constant and the initial current.

**(b)** Estimate the charge and potential difference at $t = 2.0\\,\\text{s}$.

**(c)** About when has the potential difference fallen to $5.0\\,\\text{V}$?

<details>
<summary><b>Solution (a)</b></summary>

$\\tau = RC = (5000)(200 \\times 10^{-6}) = 1.0\\,\\text{s}$. $I_0 = V_0/R = 10/5000 = 2.0\\,\\text{mA}$.
</details>

<details>
<summary><b>Solution (b)</b></summary>

$2.0\\,\\text{s} = 2\\tau$, so $0.14$ remains. $Q_0 = (200)(10) = 2000\\,\\mu\\text{C}$, so $q \\approx 270\\,\\mu\\text{C}$ (using $0.135$), and $\\Delta V_C \\approx 1.4\\,\\text{V}$.
</details>

<details>
<summary><b>Solution (c)</b></summary>

$5.0\\,\\text{V}$ is half of $V_0$, and halving takes about $0.69\\tau \\approx 0.7\\,\\text{s}$.
</details>
      `
    },
    {
      id: 'rc3-input',
      type: 'input-boxes' as const,
      content: `
**Your Turn**

A $50\\,\\mu\\text{F}$ capacitor charged to $12\\,\\text{V}$ discharges through a $40\\,\\text{k}\\Omega$ resistor.

1) Time constant, in seconds:

2) Initial current, in mA:

3) Potential difference after $2.0\\,\\text{s}$, in volts (use $0.37$; two significant figures):

4) Charge remaining after $6.0\\,\\text{s}$, in $\\mu\\text{C}$ (use $0.05$):
      `,
      exercise: {
        boxes: 4,
        correctAnswers: ['2', '0.3', '4.4', '30'],
        hint1: `$\\tau = RC = (40\\,000)(50 \\times 10^{-6})$.`,
        hint2: `$I_0 = V_0/R$.`,
        hint3: `Count how many time constants have passed. $Q_0 = CV_0$.`,
        explanation: `1) $\\tau = 2.0\\,\\text{s}$. 2) $12/40\\,000 = 3.0 \\times 10^{-4}\\,\\text{A} = 0.30\\,\\text{mA}$. 3) $2.0\\,\\text{s} = 1\\tau$: $0.37 \\times 12 \\approx 4.4\\,\\text{V}$. 4) $6.0\\,\\text{s} = 3\\tau$, and $Q_0 = (50)(12) = 600\\,\\mu\\text{C}$, so about $0.05 \\times 600 = 30\\,\\mu\\text{C}$ remain.`
      }
    },
    {
      id: 'rc3-exit',
      type: 'multiple-choice' as const,
      content: `
**Part 3 Exit Check**
      `,
      exercise: {
        questions: [
          {
            question: `After five time constants of discharging, about what fraction of the original charge remains?`,
            options: [`$0.7\\%$`, `$5\\%$`, `$37\\%$`, `$0\\%$`],
            correctAnswer: 0,
            explanation: `$0.37^5 \\approx 0.007$, or about 0.7%. The value 5% is what remains after $3\\tau$, 37% after $1\\tau$, and an exponential decay never quite reaches exactly zero, even though 0.7% is small enough to ignore in most problems.`
          },
          {
            question: `A capacitor discharges through a resistor. Compared with the charging current earlier, how does the current in the capacitor's branch behave during discharge?`,
            options: [
              `It flows the opposite way and decays from its maximum`,
              `It flows the same way and decays from its maximum`,
              `It flows the opposite way and grows from zero`,
              `It flows the same way and stays constant`
            ],
            correctAnswer: 0,
            explanation: `While charging, current flows toward the positive plate; while discharging, it flows out of the positive plate, so the branch current reverses. In both cases it starts at its maximum and decays toward zero, so it neither grows from zero nor stays constant.`
          },
          {
            question: `After one time constant of discharging, about what fraction of its initial stored energy does a capacitor still hold?`,
            options: [`$0.14$`, `$0.37$`, `$0.63$`, `$0.50$`],
            correctAnswer: 0,
            explanation: `$\\Delta V_C$ falls to $0.37V_0$, and $U = \\tfrac{1}{2}C(\\Delta V_C)^2$, so $U$ falls to $0.37^2 \\approx 0.14$ of its initial value. The value $0.37$ is the fraction of charge, not energy, and $0.63$ is the charging fraction.`
          }
        ]
      }
    },
    {
      id: 'rc3-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- Discharging through $R$: the capacitor is the source, and $I = \\Delta V_C/R$.
- $q$, $\\Delta V_C$, and $I$ all start at their maximum and decay toward zero with time constant $\\tau = RC$.
- After $1\\tau$: 37% left. $2\\tau$: 14%. $3\\tau$: 5%. $5\\tau$: under 1%. Halving takes about $0.7\\tau$.
- The branch current reverses compared with charging. All the stored energy ends up as thermal energy in the resistor.
      `
    }
  ]
}
