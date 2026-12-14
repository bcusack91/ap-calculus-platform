export const physics2RcCircuitsPart1Data = {
  topicSlug: 'rc-circuits',
  sections: [
    {
      id: 'rc1-intro',
      type: 'text' as const,
      content: `
# RC Circuit Basics

**Part 1 of 7: A Resistor, a Capacitor, and a Switch**

An **RC circuit** contains at least one resistor and at least one capacitor. Until now, every circuit you analyzed was in a **steady state**: currents did not change with time. A capacitor changes that. When a switch opens or closes, the capacitor's charge cannot jump instantly, so the circuit passes through a **transient**, a period of change, before it settles into a new steady state.

The figure shows the basic charging circuit: a battery of emf $\\varepsilon$, a switch S, a resistor $R$, and an initially uncharged capacitor $C$, all in series.

## The Loop Rule Still Works at Every Instant

Kirchhoff's loop rule holds at each moment during the transient. Going around the loop when the capacitor holds charge $q$ and the current is $I$:

$$\\varepsilon - IR - \\frac{q}{C} = 0$$

The battery's emf is always split between the resistor ($IR$) and the capacitor ($q/C$). As the capacitor's share grows, the resistor's share must shrink. That single sentence explains almost everything in this lesson.

> In this lesson, $q$ and $\\Delta V_C = q/C$ mean the capacitor's charge and potential difference at some instant; $Q_{\\max}$ is the final charge.
      `,
      figure: {
        svg: '<svg viewBox="0 0 340 200" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" stroke-width="2" fill="none"><polyline points="40,92 40,40 90,40"/><line x1="130" y1="40" x2="170" y2="40"/><polyline points="240,40 300,40 300,95"/><polyline points="300,105 300,160 40,160 40,108"/><line x1="90" y1="40" x2="126" y2="22"/></g><g fill="currentColor"><circle cx="90" cy="40" r="3"/><circle cx="130" cy="40" r="3"/></g><g class="fig-accent-2"><polyline points="170,40 176,30 188,50 200,30 212,50 224,30 236,50 240,40" stroke="currentColor" stroke-width="2.2" fill="none"/></g><g stroke="currentColor" stroke-width="3"><line x1="22" y1="92" x2="58" y2="92"/><line x1="31" y1="108" x2="49" y2="108"/></g><g class="fig-accent" stroke="currentColor" stroke-width="3.5"><line x1="282" y1="95" x2="318" y2="95"/><line x1="282" y1="105" x2="318" y2="105"/></g><g fill="currentColor" font-size="14"><text x="100" y="18">S</text><text x="199" y="20">R</text><text x="326" y="105">C</text><text x="62" y="104">ε</text><text x="26" y="86" font-size="12">+</text></g></svg>',
        alt: 'Circuit diagram of a single loop: a battery of emf ε on the left side with its positive terminal on top, an open switch S on the top wire, then a resistor R on the top wire, and a capacitor C on the right side of the loop. The bottom wire returns to the battery.',
        caption: 'Figure 1. The basic RC charging circuit. The capacitor starts uncharged, and the switch S is closed at $t = 0$.',
        size: 'md'
      }
    },
    {
      id: 'rc1-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: The Loop Rule in an RC Circuit**
      `,
      exercise: {
        questions: [
          {
            question: `In the circuit of Figure 1 with $\\varepsilon = 12\\,\\text{V}$, at some instant after the switch closes the capacitor's potential difference is $5.0\\,\\text{V}$. What is the potential difference across the resistor at that instant?`,
            options: [`$7.0\\,\\text{V}$`, `$12\\,\\text{V}$`, `$5.0\\,\\text{V}$`, `$17\\,\\text{V}$`],
            correctAnswer: 0,
            explanation: `The loop rule says $\\varepsilon = IR + \\Delta V_C$ at every instant, so $IR = 12 - 5.0 = 7.0\\,\\text{V}$. The full $12\\,\\text{V}$ is across the resistor only at the first instant, equal potential differences have no basis here, and $17\\,\\text{V}$ adds instead of subtracting.`
          },
          {
            question: `Why can't the charge on a capacitor jump instantly from zero to its final value when the switch closes?`,
            options: [
              `Charge arrives only as fast as the current through the resistor delivers it`,
              `The capacitor's plates repel any charge that arrives too quickly`,
              `A battery can supply charge only at one fixed rate`,
              `The capacitance grows slowly as the plates charge up`
            ],
            correctAnswer: 0,
            explanation: `Charge reaches the plates only by flowing through the circuit, and the resistor limits that current, so the charge builds up over time. Plates do not repel charge based on speed, a battery's current depends on the circuit rather than being fixed, and capacitance is set by geometry, not by how charged the capacitor is.`
          }
        ]
      }
    },
    {
      id: 'rc1-snapshots',
      type: 'text' as const,
      content: `
## Two Snapshots: Just After and Long After

Most AP questions ask about two moments. You can answer both with the loop rule, without any calculus.

**Just after the switch closes ($t = 0^+$).** The capacitor has had no time to collect charge: $q = 0$, so $\\Delta V_C = 0$. It behaves like a **plain wire**. The whole emf is across the resistor, so the current is at its **maximum**:

$$I_0 = \\frac{\\varepsilon}{R}$$

**Long after ($t \\to \\infty$).** The capacitor has charged until its potential difference equals the emf. The resistor then has no potential difference across it, so the current is **zero**. The capacitor behaves like an **open switch** (a break in the wire):

$$I = 0, \\qquad \\Delta V_C = \\varepsilon, \\qquad Q_{\\max} = C\\varepsilon$$

| | $t = 0^+$ | $t \\to \\infty$ |
|---|---|---|
| Capacitor acts like | a wire | a break |
| $\\Delta V_C$ | $0$ | $\\varepsilon$ |
| $\\Delta V_R$ | $\\varepsilon$ | $0$ |
| Current | $\\varepsilon/R$ (maximum) | $0$ |

The Kirchhoff's Laws lesson introduced these snapshots briefly. This lesson goes further: the shape of the change in between (Parts 2 and 3), branch currents (Part 4), energy (Part 5), and how $R$ and $C$ set the timing (Part 6).
      `
    },
    {
      id: 'rc1-worked',
      type: 'text' as const,
      content: `
## Worked Example: Try It First

In Figure 1, $\\varepsilon = 12\\,\\text{V}$, $R = 1000\\,\\Omega$, and $C = 50\\,\\mu\\text{F}$. The capacitor is uncharged when the switch closes.

**(a)** Find the current just after the switch closes.

**(b)** Find the charge on the capacitor a long time later.

**(c)** At the instant the capacitor's charge is $300\\,\\mu\\text{C}$, find the current.

<details>
<summary><b>Solution (a)</b></summary>

The uncharged capacitor acts like a wire: $I_0 = \\varepsilon/R = 12/1000 = 0.012\\,\\text{A} = 12\\,\\text{mA}$.
</details>

<details>
<summary><b>Solution (b)</b></summary>

Fully charged, $\\Delta V_C = \\varepsilon$: $Q_{\\max} = C\\varepsilon = (50\\,\\mu\\text{F})(12\\,\\text{V}) = 600\\,\\mu\\text{C}$.
</details>

<details>
<summary><b>Solution (c)</b></summary>

$\\Delta V_C = q/C = 300\\,\\mu\\text{C} / 50\\,\\mu\\text{F} = 6.0\\,\\text{V}$. Loop rule: $IR = 12 - 6.0 = 6.0\\,\\text{V}$, so $I = 6.0/1000 = 6.0\\,\\text{mA}$. Halfway to full charge, the current is half its starting value.
</details>
      `
    },
    {
      id: 'rc1-input',
      type: 'input-boxes' as const,
      content: `
**Your Turn**

A $9.0\\,\\text{V}$ battery, a $3000\\,\\Omega$ resistor, a switch, and an uncharged $20\\,\\mu\\text{F}$ capacitor are in series. The switch closes at $t = 0$.

1) Current just after the switch closes, in mA:

2) Final charge on the capacitor, in $\\mu\\text{C}$:

3) Current at the instant the capacitor's potential difference is $6.0\\,\\text{V}$, in mA:
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['3', '180', '1'],
        hint1: `At $t = 0^+$ the capacitor is a wire: $I_0 = \\varepsilon/R$.`,
        hint2: `$Q_{\\max} = C\\varepsilon$.`,
        hint3: `Loop rule: $IR = \\varepsilon - \\Delta V_C$.`,
        explanation: `1) $9.0/3000 = 0.0030\\,\\text{A} = 3.0\\,\\text{mA}$. 2) $(20)(9.0) = 180\\,\\mu\\text{C}$. 3) $IR = 9.0 - 6.0 = 3.0\\,\\text{V}$, so $I = 3.0/3000 = 1.0\\,\\text{mA}$.`
      }
    },
    {
      id: 'rc1-exit',
      type: 'multiple-choice' as const,
      content: `
**Part 1 Exit Check**
      `,
      exercise: {
        questions: [
          {
            question: `An uncharged capacitor is connected to a battery through a resistor. Immediately after the switch closes, the capacitor behaves like:`,
            options: [`A wire`, `An open switch`, `A second battery`, `A very large resistor`],
            correctAnswer: 0,
            explanation: `With no charge, $\\Delta V_C = 0$, so the capacitor drops no potential difference, exactly like a wire. It acts like an open switch only after a long time, when the current has stopped.`
          },
          {
            question: `A long time after the switch closes in a series RC charging circuit, which statement is true?`,
            options: [
              `$I = 0$ and $\\Delta V_C = \\varepsilon$`,
              `$I = \\varepsilon/R$ and $\\Delta V_C = 0$`,
              `$I = 0$ and $\\Delta V_C = 0$`,
              `$I = \\varepsilon/R$ and $\\Delta V_C = \\varepsilon$`
            ],
            correctAnswer: 0,
            explanation: `The capacitor charges until $\\Delta V_C = \\varepsilon$, leaving nothing across the resistor, so $I = 0$. A current of $\\varepsilon/R$ with zero capacitor potential difference describes the first instant, and the remaining combinations would violate the loop rule.`
          }
        ]
      }
    },
    {
      id: 'rc1-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- In an RC circuit, closing or opening a switch starts a **transient** before a new steady state.
- The loop rule holds at every instant: $\\varepsilon = IR + q/C$.
- **Just after closing:** an uncharged capacitor acts like a wire, and $I_0 = \\varepsilon/R$.
- **Long after:** the capacitor acts like a break, $I = 0$, $\\Delta V_C = \\varepsilon$, and $Q_{\\max} = C\\varepsilon$.
      `
    }
  ]
}
