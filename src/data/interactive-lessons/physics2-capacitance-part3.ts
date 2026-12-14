export const physics2CapacitancePart3Data = {
  topicSlug: 'capacitance',
  sections: [
    {
      id: 'cap3-intro',
      type: 'text' as const,
      content: `
# Energy Stored in a Capacitor

**Part 3 of 7: Where the Work Goes**

Charging a capacitor takes work. Each new bit of charge has to be carried from the negative plate to the positive plate against a potential difference that is already there. The first bit of charge costs almost nothing, because the plates start with $\\Delta V = 0$. The last bit costs the most, because by then the potential difference is at its final value.

## Finding the Energy From a Graph

Moving a small charge $\\Delta q$ across a potential difference $\\Delta V$ takes work $\\Delta V \\, \\Delta q$. On a graph of $\\Delta V$ against $Q$, that is the area of a thin strip under the line. Add up all the strips and the total work is the **area under the graph**.

Because $\\Delta V = Q/C$, the graph is a straight line from the origin, and the area is a triangle:

$$U_C = \\frac{1}{2}Q\\Delta V$$

Another way to see the $\\frac{1}{2}$: the charge was moved, on average, across **half** the final potential difference.

## Three Equivalent Forms

Substitute $Q = C\\Delta V$ or $\\Delta V = Q/C$:

$$U_C = \\frac{1}{2}Q\\Delta V = \\frac{1}{2}C(\\Delta V)^2 = \\frac{Q^2}{2C}$$

All three give the same number. Pick the one whose variables you know, or the one whose variables stay **fixed** in a change.
      `,
      figure: {
        svg: '<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg"><defs><marker id="cap3ax" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><g class="fig-accent"><polygon points="50,185 260,185 260,45" fill="currentColor" fill-opacity="0.22"/><line x1="50" y1="185" x2="260" y2="45" stroke="currentColor" stroke-width="3"/></g><g stroke="currentColor" stroke-width="1.5" fill="none"><line x1="50" y1="185" x2="295" y2="185" marker-end="url(#cap3ax)"/><line x1="50" y1="185" x2="50" y2="15" marker-end="url(#cap3ax)"/></g><g class="fig-muted"><line x1="50" y1="45" x2="260" y2="45" stroke="currentColor" stroke-dasharray="3 4"/></g><g fill="currentColor" font-size="13"><text x="285" y="205">Q</text><text x="14" y="22">ΔV</text><text x="252" y="203">Q₀</text><text x="18" y="50">ΔV₀</text><text x="44" y="203">0</text><text x="170" y="165" font-size="14">area = ½Q₀ΔV₀</text></g></svg>',
        alt: 'Graph of potential difference ΔV on the vertical axis against charge Q on the horizontal axis. A straight line rises from the origin to the point (Q0, ΔV0). The triangle under the line, between the origin, Q0 on the horizontal axis, and the end of the line, is shaded and labeled area = one half Q0 ΔV0.',
        caption: 'Figure 1. The work to charge a capacitor is the area under the $\\Delta V$ versus $Q$ line, a triangle of area $\\tfrac{1}{2}Q\\Delta V$.',
        size: 'md'
      }
    },
    {
      id: 'cap3-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: The Energy Formula**
      `,
      exercise: {
        questions: [
          {
            question: `A $10\\,\\mu\\text{F}$ capacitor is charged to $100\\,\\text{V}$. How much energy does it store?`,
            options: [`$0.050\\,\\text{J}$`, `$0.10\\,\\text{J}$`, `$5.0 \\times 10^{-4}\\,\\text{J}$`, `$1.0 \\times 10^{-3}\\,\\text{J}$`],
            correctAnswer: 0,
            explanation: `$U = \\tfrac{1}{2}C(\\Delta V)^2 = \\tfrac{1}{2}(10 \\times 10^{-6})(100)^2 = 0.050\\,\\text{J}$. Leaving out the $\\tfrac{1}{2}$ gives $0.10\\,\\text{J}$, forgetting to square the potential difference gives $5.0 \\times 10^{-4}\\,\\text{J}$, and $1.0 \\times 10^{-3}\\,\\text{J}$ is the charge in coulombs, not an energy.`
          },
          {
            question: `The potential difference across a capacitor is tripled. By what factor does its stored energy change?`,
            options: [`$9$`, `$3$`, `$\\sqrt{3}$`, `$6$`],
            correctAnswer: 0,
            explanation: `$C$ does not change, and $U = \\tfrac{1}{2}C(\\Delta V)^2$, so energy goes as the square of $\\Delta V$: $3^2 = 9$. A factor of $3$ forgets that $Q$ also triples, and $6$ doubles the factor instead of squaring it.`
          }
        ]
      }
    },
    {
      id: 'cap3-battery',
      type: 'text' as const,
      content: `
## Where the Energy Lives, and the Missing Half

The stored energy lives in the **electric field** between the plates. Wherever there is a field, there is energy, and a capacitor packs a strong field into a small space.

Now compare the battery's work with the capacitor's energy. A battery of emf $\\varepsilon$ moves the full charge $Q$ through its whole emf, so it does work $Q\\varepsilon$. The capacitor ends up with only $\\tfrac{1}{2}Q\\varepsilon$.

**The other half is dissipated** as thermal energy in the wires and resistors while the current flows (and a little as radiation). This is true no matter how large or small the resistance is. The RC Circuits lesson shows why.

## Choosing the Right Form in a Change

| Setup | Fixed quantity | Best form | If $C$ doubles |
|---|---|---|---|
| Connected to a battery | $\\Delta V$ | $U = \\tfrac{1}{2}C(\\Delta V)^2$ | $U$ doubles |
| Isolated | $Q$ | $U = Q^2/(2C)$ | $U$ halves |

The two answers point in opposite directions, so never guess. Write the form with the fixed quantity in it.
      `
    },
    {
      id: 'cap3-worked',
      type: 'text' as const,
      content: `
## Worked Example: Try It First

An air-filled capacitor of capacitance $C_0 = 4.0\\,\\mu\\text{F}$ is charged by a $50\\,\\text{V}$ battery and then disconnected. Someone then pulls the plates apart until the gap is twice as wide.

**(a)** Find the stored energy before the plates are moved.

**(b)** Find the stored energy after the plates are moved.

**(c)** The energy went up. Where did the extra energy come from?

<details>
<summary><b>Solution (a)</b></summary>

$U_0 = \\tfrac{1}{2}C_0(\\Delta V)^2 = \\tfrac{1}{2}(4.0 \\times 10^{-6})(50)^2 = 5.0 \\times 10^{-3}\\,\\text{J}$, or $5.0\\,\\text{mJ}$. The charge is $Q = C_0\\Delta V = 200\\,\\mu\\text{C}$.
</details>

<details>
<summary><b>Solution (b)</b></summary>

Isolated, so $Q = 200\\,\\mu\\text{C}$ is fixed. Doubling $d$ halves $C$ to $2.0\\,\\mu\\text{F}$.

$U = \\dfrac{Q^2}{2C} = \\dfrac{(200 \\times 10^{-6})^2}{2(2.0 \\times 10^{-6})} = 1.0 \\times 10^{-2}\\,\\text{J}$, or $10\\,\\text{mJ}$: double the original.
</details>

<details>
<summary><b>Solution (c)</b></summary>

The plates carry opposite charges, so they attract. Pulling them apart takes positive work by the person, and that work, $5.0\\,\\text{mJ}$, became the extra stored energy. With $Q$ and $E$ fixed, the field now fills twice the volume, so there is twice as much field energy.
</details>
      `
    },
    {
      id: 'cap3-input',
      type: 'input-boxes' as const,
      content: `
**Your Turn**

1) A $2.0\\,\\mu\\text{F}$ capacitor holds $60\\,\\mu\\text{C}$. Find its stored energy, in microjoules.

2) A defibrillator stores $200\\,\\text{J}$ in a $100\\,\\mu\\text{F}$ capacitor. What potential difference is needed, in volts?

3) A $5.0\\,\\mu\\text{F}$ capacitor is charged by a $12\\,\\text{V}$ battery. How much work, in microjoules, does the battery do in charging it?

4) In question 3, how much energy, in microjoules, is dissipated as thermal energy?
      `,
      exercise: {
        boxes: 4,
        correctAnswers: ['900', '2000', '720', '360'],
        hint1: `With $Q$ and $C$ given, use $U = Q^2/(2C)$.`,
        hint2: `Solve $U = \\tfrac{1}{2}C(\\Delta V)^2$ for $\\Delta V$: $\\Delta V = \\sqrt{2U/C}$.`,
        hint3: `The battery's work is $Q\\varepsilon$ with $Q = C\\varepsilon$. The capacitor keeps half of it.`,
        explanation: `1) $U = (60 \\times 10^{-6})^2 / (2 \\times 2.0 \\times 10^{-6}) = 9.0 \\times 10^{-4}\\,\\text{J} = 900\\,\\mu\\text{J}$. 2) $\\Delta V = \\sqrt{2(200)/(100 \\times 10^{-6})} = \\sqrt{4.0 \\times 10^{6}} = 2000\\,\\text{V}$. 3) $Q = (5.0)(12) = 60\\,\\mu\\text{C}$, and $W = Q\\varepsilon = (60 \\times 10^{-6})(12) = 720\\,\\mu\\text{J}$. 4) The capacitor stores $\\tfrac{1}{2}(720) = 360\\,\\mu\\text{J}$, so the other $360\\,\\mu\\text{J}$ is dissipated.`
      }
    },
    {
      id: 'cap3-exit',
      type: 'multiple-choice' as const,
      content: `
**Part 3 Exit Check**
      `,
      exercise: {
        questions: [
          {
            question: `A capacitor stays connected to a battery while its plates are moved closer, so its capacitance doubles. What happens to its stored energy?`,
            options: [`It doubles`, `It halves`, `It quadruples`, `It stays the same`],
            correctAnswer: 0,
            explanation: `Connected means $\\Delta V$ is fixed, so $U = \\tfrac{1}{2}C(\\Delta V)^2$ doubles with $C$. Halving is the isolated result from $U = Q^2/(2C)$, and quadrupling squares a factor that is not squared in this form.`
          },
          {
            question: `On a graph of $\\Delta V$ against $Q$ for a charging capacitor, what does the area under the line up to a given charge represent?`,
            options: [
              `The energy stored at that charge`,
              `The capacitance of the capacitor`,
              `The current that flows while charging`,
              `The power the battery delivers`
            ],
            correctAnswer: 0,
            explanation: `Each strip of area is $\\Delta V\\,\\Delta q$, the work to move that bit of charge, so the total area is the stored energy, $\\tfrac{1}{2}Q\\Delta V$. Capacitance is a slope ($Q/\\Delta V$ on the other graph, or the inverse slope here), and the graph has no time axis, so it cannot show current or power.`
          }
        ]
      }
    },
    {
      id: 'cap3-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- $U_C = \\tfrac{1}{2}Q\\Delta V = \\tfrac{1}{2}C(\\Delta V)^2 = Q^2/(2C)$: the area under a $\\Delta V$ versus $Q$ graph.
- The energy is stored in the electric field between the plates.
- A battery does work $Q\\varepsilon$ while charging a capacitor; the capacitor keeps half, and half is dissipated.
- In a change, use the form that contains the fixed quantity: $\\tfrac{1}{2}C(\\Delta V)^2$ if connected, $Q^2/(2C)$ if isolated.
      `
    }
  ]
}
