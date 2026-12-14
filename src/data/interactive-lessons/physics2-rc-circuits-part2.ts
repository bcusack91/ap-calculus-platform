export const physics2RcCircuitsPart2Data = {
  topicSlug: 'rc-circuits',
  sections: [
    {
      id: 'rc2-intro',
      type: 'text' as const,
      content: `
# Charging a Capacitor

**Part 2 of 7: The Shape of the Change and the Time Constant**

Part 1 gave you the start and the end of charging. Now for the middle.

## Why Charging Slows Down

Current is the rate at which charge arrives on the capacitor. Follow the chain:

1. At first, the capacitor is empty, so the full emf drives current through $R$. Charge arrives quickly.
2. As charge builds, $\\Delta V_C = q/C$ grows, which leaves less potential difference for the resistor, so the current shrinks.
3. Smaller current means charge arrives more slowly, so $\\Delta V_C$ grows more slowly, so the current shrinks more slowly.

The result is a curve that rises **steeply at first and then levels off**, approaching $Q_{\\max} = C\\varepsilon$ without a sharp finish. The current does the mirror image: it starts at $I_0 = \\varepsilon/R$ and falls **steeply at first and then gradually** toward zero. Neither graph is a straight line, because the rate of change keeps changing.

This kind of curve is called **exponential**. For reference, the functions are

$$q(t) = Q_{\\max}\\left(1 - e^{-t/RC}\\right), \\qquad I(t) = I_0\\, e^{-t/RC}$$

On the AP exam you mainly need the **shapes** and the **time constant**, which tells you how fast the curves change.
      `,
      figure: [
        {
          svg: '<svg viewBox="0 0 300 210" xmlns="http://www.w3.org/2000/svg"><defs><marker id="rc2a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><g stroke="currentColor" stroke-width="1.5" fill="none"><line x1="40" y1="170" x2="292" y2="170" marker-end="url(#rc2a)"/><line x1="40" y1="170" x2="40" y2="12" marker-end="url(#rc2a)"/></g><g stroke="currentColor" stroke-width="1"><line x1="88" y1="167" x2="88" y2="173"/><line x1="136" y1="167" x2="136" y2="173"/><line x1="184" y1="167" x2="184" y2="173"/><line x1="232" y1="167" x2="232" y2="173"/><line x1="280" y1="167" x2="280" y2="173"/></g><g fill="currentColor" font-size="12"><text x="84" y="187">τ</text><text x="128" y="187">2τ</text><text x="176" y="187">3τ</text><text x="224" y="187">4τ</text><text x="272" y="187">5τ</text></g><g fill="currentColor" font-size="13"><text x="282" y="202">t</text><text x="46" y="16">q</text><text x="34" y="187">0</text></g><g class="fig-muted" stroke="currentColor" stroke-width="1" stroke-dasharray="3 4" fill="none"><line x1="40" y1="30" x2="285" y2="30"/><polyline points="40,81.5 88,81.5 88,170"/></g><g class="fig-accent"><polyline points="40.0,170.0 46.0,153.5 52.0,139.0 58.0,126.2 64.0,114.9 70.0,104.9 76.0,96.1 82.0,88.4 88.0,81.5 94.0,75.5 100.0,70.1 106.0,65.4 112.0,61.2 118.0,57.6 124.0,54.3 130.0,51.5 136.0,48.9 142.0,46.7 148.0,44.8 154.0,43.0 160.0,41.5 166.0,40.1 172.0,38.9 178.0,37.9 184.0,37.0 190.0,36.2 196.0,35.4 202.0,34.8 208.0,34.2 214.0,33.7 220.0,33.3 226.0,32.9 232.0,32.6 238.0,32.3 244.0,32.0 250.0,31.8 256.0,31.6 262.0,31.4 268.0,31.2 274.0,31.1 280.0,30.9" stroke="currentColor" stroke-width="3" fill="none"/></g><g fill="currentColor" font-size="12"><text x="4" y="34">Qmax</text><text x="2" y="85.5">0.63</text></g></svg>',
          alt: 'Graph of capacitor charge q against time t, with tick marks at τ, 2τ, 3τ, 4τ, and 5τ. The curve starts at zero, rises steeply, then levels off toward a dashed horizontal line labeled Qmax. Dashed guide lines show that at t = τ the charge is 0.63 of Qmax.',
          caption: 'Charge on the capacitor while charging.',
          size: 'sm'
        },
        {
          svg: '<svg viewBox="0 0 300 210" xmlns="http://www.w3.org/2000/svg"><defs><marker id="rc2b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><g stroke="currentColor" stroke-width="1.5" fill="none"><line x1="40" y1="170" x2="292" y2="170" marker-end="url(#rc2b)"/><line x1="40" y1="170" x2="40" y2="12" marker-end="url(#rc2b)"/></g><g stroke="currentColor" stroke-width="1"><line x1="88" y1="167" x2="88" y2="173"/><line x1="136" y1="167" x2="136" y2="173"/><line x1="184" y1="167" x2="184" y2="173"/><line x1="232" y1="167" x2="232" y2="173"/><line x1="280" y1="167" x2="280" y2="173"/></g><g fill="currentColor" font-size="12"><text x="84" y="187">τ</text><text x="128" y="187">2τ</text><text x="176" y="187">3τ</text><text x="224" y="187">4τ</text><text x="272" y="187">5τ</text></g><g fill="currentColor" font-size="13"><text x="282" y="202">t</text><text x="46" y="16">I</text><text x="34" y="187">0</text></g><g class="fig-muted" stroke="currentColor" stroke-width="1" stroke-dasharray="3 4" fill="none"><polyline points="40,118.5 88,118.5 88,170"/></g><g class="fig-accent-2"><polyline points="40.0,30.0 46.0,46.5 52.0,61.0 58.0,73.8 64.0,85.1 70.0,95.1 76.0,103.9 82.0,111.6 88.0,118.5 94.0,124.5 100.0,129.9 106.0,134.6 112.0,138.8 118.0,142.4 124.0,145.7 130.0,148.5 136.0,151.1 142.0,153.3 148.0,155.2 154.0,157.0 160.0,158.5 166.0,159.9 172.0,161.1 178.0,162.1 184.0,163.0 190.0,163.8 196.0,164.6 202.0,165.2 208.0,165.8 214.0,166.3 220.0,166.7 226.0,167.1 232.0,167.4 238.0,167.7 244.0,168.0 250.0,168.2 256.0,168.4 262.0,168.6 268.0,168.8 274.0,168.9 280.0,169.1" stroke="currentColor" stroke-width="3" fill="none"/></g><g fill="currentColor" font-size="12"><text x="14" y="34">I₀</text><text x="2" y="122.5">0.37</text></g></svg>',
          alt: 'Graph of current I against time t, with tick marks at τ through 5τ. The curve starts at I0, falls steeply, then levels off toward zero. Dashed guide lines show that at t = τ the current is 0.37 of I0.',
          caption: 'Current in the circuit while charging.',
          size: 'sm'
        }
      ]
    },
    {
      id: 'rc2-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: Reading the Charging Graphs**
      `,
      exercise: {
        questions: [
          {
            question: `While a capacitor charges through a resistor, how does the rate at which its charge increases change over time?`,
            options: [
              `It is greatest at the start and decreases`,
              `It is zero at the start and increases`,
              `It stays constant until the capacitor is full`,
              `It is greatest when the capacitor is half full`
            ],
            correctAnswer: 0,
            explanation: `The rate of charge increase is the current, which is largest at $t = 0$ ($\\varepsilon/R$) and shrinks as $\\Delta V_C$ grows. That is why the $q$ graph is steepest at the start. A constant rate would give a straight line, which would need a constant current.`
          },
          {
            question: `Which pair of graphs correctly describes a charging RC circuit?`,
            options: [
              `$q$ rises and levels off; $I$ starts high and decays toward zero`,
              `$q$ rises in a straight line; $I$ stays constant until the capacitor is full`,
              `$q$ rises and levels off; $I$ starts at zero and rises to a maximum`,
              `$q$ starts high and decays toward zero; $I$ rises and levels off`
            ],
            correctAnswer: 0,
            explanation: `Charge builds quickly then slowly toward $C\\varepsilon$, while the current, largest when the capacitor is empty, decays toward zero. A straight-line rise would need a constant current. A current that starts at zero describes the wrong first instant, and a decaying charge describes discharging.`
          }
        ]
      }
    },
    {
      id: 'rc2-tau',
      type: 'text' as const,
      content: `
## The Time Constant $\\tau = RC$

The product $RC$ has units of time ($\\Omega \\cdot \\text{F} = \\frac{\\text{V}}{\\text{A}} \\cdot \\frac{\\text{C}}{\\text{V}} = \\frac{\\text{C}}{\\text{C/s}} = \\text{s}$). It is called the **time constant**:

$$\\tau = RC$$

In each time constant, the charge closes the **same fraction (about 63%) of the gap** that remains between where it is and $Q_{\\max}$. That gives this table:

| Time | $q$ as a fraction of $Q_{\\max}$ | $I$ as a fraction of $I_0$ |
|---|---|---|
| $1\\tau$ | $0.63$ | $0.37$ |
| $2\\tau$ | $0.86$ | $0.14$ |
| $3\\tau$ | $0.95$ | $0.05$ |
| $5\\tau$ | $0.993$ | $0.007$ |

Notice that the two columns add to 1 in every row. That is the loop rule again: $\\Delta V_C/\\varepsilon + \\Delta V_R/\\varepsilon = 1$.

**Rule of thumb:** after about $5\\tau$, treat the capacitor as fully charged and use the long-time snapshot.

**Finding $\\tau$ from a graph:** read the time at which the charge (or $\\Delta V_C$) reaches 63% of its final value, or the time at which the current falls to 37% of its starting value.
      `
    },
    {
      id: 'rc2-worked',
      type: 'text' as const,
      content: `
## Worked Example: Try It First

A $10\\,\\text{V}$ battery charges an initially uncharged $200\\,\\mu\\text{F}$ capacitor through a $25\\,\\text{k}\\Omega$ resistor.

**(a)** Find the time constant.

**(b)** Find the capacitor's charge and potential difference at $t = 10\\,\\text{s}$.

**(c)** Find the current at $t = 10\\,\\text{s}$.

<details>
<summary><b>Solution (a)</b></summary>

$\\tau = RC = (25 \\times 10^{3}\\,\\Omega)(200 \\times 10^{-6}\\,\\text{F}) = 5.0\\,\\text{s}$.
</details>

<details>
<summary><b>Solution (b)</b></summary>

$10\\,\\text{s} = 2\\tau$, so $q = 0.86\\,Q_{\\max}$. $Q_{\\max} = C\\varepsilon = (200)(10) = 2000\\,\\mu\\text{C}$, so $q \\approx 1700\\,\\mu\\text{C}$ and $\\Delta V_C \\approx 0.86(10) = 8.6\\,\\text{V}$.
</details>

<details>
<summary><b>Solution (c)</b></summary>

$I_0 = \\varepsilon/R = 10/25\\,000 = 0.40\\,\\text{mA}$. At $2\\tau$, $I = 0.14\\,I_0 \\approx 0.054\\,\\text{mA}$. Check with the loop rule: $\\Delta V_R = 10 - 8.6 = 1.4\\,\\text{V}$, and $1.4/25\\,000 = 0.056\\,\\text{mA}$, the same to rounding.
</details>
      `
    },
    {
      id: 'rc2-input',
      type: 'input-boxes' as const,
      content: `
**Your Turn**

A $20\\,\\text{V}$ battery charges an uncharged $100\\,\\mu\\text{F}$ capacitor through a $50\\,\\text{k}\\Omega$ resistor.

1) Time constant, in seconds:

2) Capacitor potential difference after one time constant, in volts (use $0.63$; three significant figures):

3) Current just after the switch closes, in mA:

4) About how long, in seconds, until the capacitor can be treated as fully charged (use $5\\tau$)?
      `,
      exercise: {
        boxes: 4,
        correctAnswers: ['5', '12.6', '0.4', '25'],
        hint1: `$\\tau = RC = (50\\,000)(100 \\times 10^{-6})$.`,
        hint2: `After $1\\tau$, $\\Delta V_C = 0.63\\,\\varepsilon$.`,
        hint3: `$I_0 = \\varepsilon/R$; then $5\\tau$ for the last box.`,
        explanation: `1) $\\tau = 5.0\\,\\text{s}$. 2) $0.63 \\times 20 = 12.6\\,\\text{V}$. 3) $20/50\\,000 = 4.0 \\times 10^{-4}\\,\\text{A} = 0.40\\,\\text{mA}$. 4) $5 \\times 5.0 = 25\\,\\text{s}$.`
      }
    },
    {
      id: 'rc2-exit',
      type: 'multiple-choice' as const,
      content: `
**Part 2 Exit Check**
      `,
      exercise: {
        questions: [
          {
            question: `After one time constant of charging, the capacitor's charge is about what fraction of its final value?`,
            options: [`$63\\%$`, `$37\\%$`, `$50\\%$`, `$86\\%$`],
            correctAnswer: 0,
            explanation: `In one time constant the charge closes about 63% of the gap from zero. The value 37% is what remains of the current (or of a discharging charge), 50% is reached a little earlier (about $0.7\\tau$), and 86% is the value after $2\\tau$.`
          },
          {
            question: `A graph of $\\Delta V_C$ against time for a charging capacitor levels off at $10\\,\\text{V}$ and passes $6.3\\,\\text{V}$ at $t = 3.0\\,\\text{s}$. What is the best estimate of the time constant?`,
            options: [`$3.0\\,\\text{s}$`, `$1.9\\,\\text{s}$`, `$4.8\\,\\text{s}$`, `$15\\,\\text{s}$`],
            correctAnswer: 0,
            explanation: `63% of $10\\,\\text{V}$ is $6.3\\,\\text{V}$, so the curve reaches 63% at $3.0\\,\\text{s}$, which is $\\tau$. The values $4.8\\,\\text{s}$ and $1.9\\,\\text{s}$ divide and multiply $3.0\\,\\text{s}$ by 0.63, but the 63% applies to the potential difference, not to the time. The value $15\\,\\text{s}$ is $5\\tau$, when charging is essentially complete.`
          }
        ]
      }
    },
    {
      id: 'rc2-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- While charging, $q$ and $\\Delta V_C$ rise steeply, then level off toward $C\\varepsilon$; $I$ and $\\Delta V_R$ fall steeply, then level off toward zero.
- $\\tau = RC$ (in seconds). After $1\\tau$: 63% charged, current at 37%. After about $5\\tau$: effectively fully charged.
- Read $\\tau$ from a graph as the time to reach 63% of the final charge, or for the current to fall to 37%.
      `
    }
  ]
}
