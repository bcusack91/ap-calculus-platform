export const physics2RcCircuitsPart4Data = {
  topicSlug: 'rc-circuits',
  sections: [
    {
      id: 'rc4-intro',
      type: 'text' as const,
      content: `
# Current in RC Circuits

**Part 4 of 7: Branch Currents Before and After**

AP problems rarely stop at a single loop. A capacitor often sits in one branch of a larger circuit, and you are asked what each ammeter reads just after a switch closes and long after. The two snapshots from Part 1 still do all the work.

## The Snapshot Method

1. **Just after the switch closes (uncharged capacitor):** redraw the circuit with the capacitor replaced by a **wire**. Solve it as an ordinary resistor circuit.
2. **Long after (steady state):** redraw it with the capacitor replaced by a **break**. Its branch carries no current. Solve the rest of the circuit.
3. **Capacitor's final potential difference:** with no current in its branch, the resistors in series with it drop nothing. So the capacitor's potential difference equals the potential difference across whatever its branch is **in parallel with**.

Between the two snapshots, every current changes smoothly with the same time constant.

## A Common Special Case

If a capacitor is connected **directly** across a resistor (no resistor in the capacitor's own branch), then at $t = 0^+$ the uncharged capacitor acts like a wire across that resistor and **shorts it out**: that resistor carries no current at first. As the capacitor charges, current gradually shifts back into the resistor.

> Warning: "the capacitor acts like a wire" is true only when it is uncharged. A capacitor that already holds charge $Q$ acts at $t = 0^+$ like a small battery of potential difference $Q/C$.
      `
    },
    {
      id: 'rc4-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: Choosing the Snapshot**
      `,
      exercise: {
        questions: [
          {
            question: `A long time after a switch closes in a DC circuit containing a capacitor, what is the current in the branch that contains the capacitor?`,
            options: [`Zero`, `The same as the battery current`, `Its maximum value`, `Half the battery current`],
            correctAnswer: 0,
            explanation: `In steady state the capacitor is fully charged and acts like a break, so no current flows in its branch. The other options describe the branch just after the switch closes, when the capacitor acts like a wire.`
          },
          {
            question: `An uncharged capacitor is connected directly across resistor $R_2$ in a circuit. Just after the switch closes, what is the current through $R_2$?`,
            options: [
              `Zero, because the capacitor shorts it out`,
              `Its steady-state value, right away`,
              `Its maximum value, larger than in steady state`,
              `Twice its steady-state value`
            ],
            correctAnswer: 0,
            explanation: `The uncharged capacitor acts like a wire in parallel with $R_2$, so the potential difference across $R_2$ is zero and so is its current. As the capacitor charges, the current through $R_2$ rises toward its steady-state value.`
          }
        ]
      }
    },
    {
      id: 'rc4-worked',
      type: 'text' as const,
      content: `
## Worked Example: Try It First

In the figure, a $24\\,\\text{V}$ battery is in series with $R_1 = 4.0\\,\\Omega$. The current then splits between $R_2 = 12\\,\\Omega$ and a branch with $R_3 = 6.0\\,\\Omega$ in series with an uncharged $10\\,\\mu\\text{F}$ capacitor. Switch S closes at $t = 0$.

**(a)** Find the battery current and the current in each branch just after S closes.

**(b)** Find the battery current a long time later.

**(c)** Find the capacitor's final potential difference and charge.

<details>
<summary><b>Solution (a)</b></summary>

Capacitor as a wire: the branches are $12\\,\\Omega$ and $6.0\\,\\Omega$ in parallel, $\\dfrac{(12)(6.0)}{18} = 4.0\\,\\Omega$. Total $R = 4.0 + 4.0 = 8.0\\,\\Omega$, so $I_1 = 24/8.0 = 3.0\\,\\text{A}$.

The parallel part has $24 - (3.0)(4.0) = 12\\,\\text{V}$ across it: $I_2 = 12/12 = 1.0\\,\\text{A}$ and $I_3 = 12/6.0 = 2.0\\,\\text{A}$.
</details>

<details>
<summary><b>Solution (b)</b></summary>

Capacitor as a break: only $R_1$ and $R_2$ carry current. $I = 24/(4.0 + 12) = 1.5\\,\\text{A}$, through both.
</details>

<details>
<summary><b>Solution (c)</b></summary>

No current in $R_3$, so it drops nothing. The capacitor's branch is in parallel with $R_2$: $\\Delta V_C = (1.5)(12) = 18\\,\\text{V}$. $Q = (10\\,\\mu\\text{F})(18\\,\\text{V}) = 180\\,\\mu\\text{C}$.

Notice the battery current **fell** from $3.0\\,\\text{A}$ to $1.5\\,\\text{A}$ while the current in $R_2$ **rose** from $1.0\\,\\text{A}$ to $1.5\\,\\text{A}$.
</details>
      `,
      figure: {
        svg: '<svg viewBox="0 0 400 210" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" stroke-width="2" fill="none"><polyline points="40,95 40,40 80,40"/><line x1="140" y1="40" x2="300" y2="40"/><polyline points="200,40 200,75"/><polyline points="200,125 200,175"/><polyline points="300,40 300,60"/><polyline points="300,105 300,132"/><polyline points="300,142 300,175 160,175"/><polyline points="120,175 40,175 40,111"/><line x1="120" y1="175" x2="156" y2="158"/></g><g fill="currentColor"><circle cx="200" cy="40" r="3.5"/><circle cx="200" cy="175" r="3.5"/><circle cx="120" cy="175" r="3"/><circle cx="160" cy="175" r="3"/></g><g class="fig-accent-2" stroke="currentColor" stroke-width="2.2" fill="none"><polyline points="80,40 86,30 98,50 110,30 122,50 134,30 140,40"/><polyline points="200,75 210,80 190,90 210,100 190,110 210,120 200,125"/><polyline points="300,60 310,65 290,74 310,83 290,92 310,101 300,105"/></g><g stroke="currentColor" stroke-width="3"><line x1="22" y1="95" x2="58" y2="95"/><line x1="31" y1="111" x2="49" y2="111"/></g><g class="fig-accent" stroke="currentColor" stroke-width="3.5"><line x1="282" y1="132" x2="318" y2="132"/><line x1="282" y1="142" x2="318" y2="142"/></g><g fill="currentColor" font-size="13"><text x="72" y="20">R₁ = 4.0 Ω</text><text x="122" y="104">R₂ = 12 Ω</text><text x="318" y="87">R₃ = 6.0 Ω</text><text x="326" y="142">C = 10 μF</text><text x="60" y="107">24 V</text><text x="26" y="89" font-size="12">+</text><text x="134" y="198">S</text></g></svg>',
        alt: 'Circuit diagram: a 24 V battery on the left, positive terminal on top. The top wire passes through R1 = 4.0 Ω and reaches a junction. From there one branch runs down through R2 = 12 Ω, and a second branch on the far right runs down through R3 = 6.0 Ω and then a capacitor C = 10 μF. Both branches meet the bottom wire, which passes through an open switch S on its way back to the battery.',
        caption: 'Figure 1. $R_2$ is in parallel with a branch containing $R_3$ and the capacitor.',
        size: 'lg'
      }
    },
    {
      id: 'rc4-input',
      type: 'input-boxes' as const,
      content: `
**Your Turn**

An $18\\,\\text{V}$ battery is in series with $R_1 = 3.0\\,\\Omega$. The current then splits between $R_2 = 6.0\\,\\Omega$ and a branch with $R_3 = 3.0\\,\\Omega$ in series with an uncharged $20\\,\\mu\\text{F}$ capacitor. The switch closes at $t = 0$.

1) Battery current just after the switch closes, in amperes:

2) Current through $R_2$ just after the switch closes, in amperes:

3) Battery current a long time later, in amperes:

4) Final charge on the capacitor, in $\\mu\\text{C}$:
      `,
      exercise: {
        boxes: 4,
        correctAnswers: ['3.6', '1.2', '2', '240'],
        hint1: `Capacitor as a wire: $6.0\\,\\Omega \\parallel 3.0\\,\\Omega = 2.0\\,\\Omega$, plus $R_1$.`,
        hint2: `The parallel part's potential difference is $18 - I_1 R_1$; divide by $R_2$.`,
        hint3: `Capacitor as a break: $I = 18/(3.0 + 6.0)$, and $\\Delta V_C = I R_2$.`,
        explanation: `1) $R = 3.0 + 2.0 = 5.0\\,\\Omega$, so $I_1 = 18/5.0 = 3.6\\,\\text{A}$. 2) Parallel potential difference: $18 - (3.6)(3.0) = 7.2\\,\\text{V}$, so $I_2 = 7.2/6.0 = 1.2\\,\\text{A}$ (and $2.4\\,\\text{A}$ in the capacitor branch). 3) $18/9.0 = 2.0\\,\\text{A}$. 4) $\\Delta V_C = (2.0)(6.0) = 12\\,\\text{V}$, so $Q = (20)(12) = 240\\,\\mu\\text{C}$.`
      }
    },
    {
      id: 'rc4-graphs',
      type: 'text' as const,
      content: `
## Sketching Branch Currents

Every current in the circuit moves smoothly from its $t = 0^+$ value to its steady-state value, steeply at first and then gradually, with the same time constant. To sketch any of them:

1. Find the starting value from the wire snapshot.
2. Find the final value from the break snapshot.
3. Connect them with a curve that changes quickly at first and then levels off.

From the worked example:

| Current | Start | End | Shape |
|---|---|---|---|
| Battery, $I_1$ | $3.0\\,\\text{A}$ | $1.5\\,\\text{A}$ | decays to a nonzero value |
| $R_2$ branch | $1.0\\,\\text{A}$ | $1.5\\,\\text{A}$ | **rises** and levels off |
| Capacitor branch | $2.0\\,\\text{A}$ | $0$ | decays to zero |

At every instant the junction rule holds: $I_1 = I_2 + I_3$. Check: $3.0 = 1.0 + 2.0$ at the start and $1.5 = 1.5 + 0$ at the end.

The time constant here is not simply $R_3 C$, because the rest of the circuit also feeds the capacitor. On the AP exam you will usually be asked for the snapshots and the shapes, not for $\\tau$ in a multi-branch circuit.
      `
    },
    {
      id: 'rc4-exit',
      type: 'multiple-choice' as const,
      content: `
**Part 4 Exit Check**
      `,
      exercise: {
        questions: [
          {
            question: `In the worked example, how does the current through $R_2$ change after the switch closes?`,
            options: [
              `It rises from $1.0\\,\\text{A}$ and levels off at $1.5\\,\\text{A}$`,
              `It falls from $1.5\\,\\text{A}$ and levels off at $1.0\\,\\text{A}$`,
              `It stays at $1.0\\,\\text{A}$ the whole time`,
              `It rises from $0\\,\\text{A}$ and levels off at $1.5\\,\\text{A}$`
            ],
            correctAnswer: 0,
            explanation: `At first the capacitor branch takes $2.0\\,\\text{A}$ and $R_2$ gets $1.0\\,\\text{A}$. As the capacitor charges, its branch current dies away and more of the current goes through $R_2$, which ends at $1.5\\,\\text{A}$. Starting at zero would be true only if the capacitor were directly across $R_2$ with no $R_3$.`
          },
          {
            question: `A capacitor in one branch of a circuit has reached steady state. Its branch also contains a resistor. What is the potential difference across that resistor?`,
            options: [
              `Zero, because the branch carries no current`,
              `The same as the capacitor's potential difference`,
              `The full emf of the battery`,
              `Half the potential difference across the capacitor`
            ],
            correctAnswer: 0,
            explanation: `In steady state the capacitor acts like a break, so the branch current is zero and $\\Delta V = IR = 0$ for the resistor in series with it. That is why the capacitor alone takes the full potential difference of whatever its branch is in parallel with.`
          }
        ]
      }
    },
    {
      id: 'rc4-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- **Start:** uncharged capacitor = wire. **End:** charged capacitor = break.
- A capacitor's final potential difference equals that of whatever its branch is in parallel with; resistors in its own branch drop nothing in steady state.
- A capacitor directly across a resistor shorts that resistor at $t = 0^+$.
- Each current moves smoothly from its start value to its end value; the junction rule holds at every instant.
      `
    }
  ]
}
