export const physics2CapacitancePart1Data = {
  topicSlug: 'capacitance',
  sections: [
    {
      id: 'cap1-intro',
      type: 'text' as const,
      content: `
# What Is a Capacitor?

**Part 1 of 7: Two Plates, Equal and Opposite Charge**

A **capacitor** is two conductors separated by an insulator (air, plastic, glass, or even vacuum). Its job is to store separated charge, and with it, energy in the electric field between the conductors. A camera flash, a defibrillator, and the memory cells in a computer all use capacitors.

## Charging a Capacitor

Connect the two plates of an uncharged capacitor to a battery. The battery pulls electrons off one plate and pushes the same number onto the other plate. No charge crosses the insulating gap.

- One plate ends up with charge $+Q$ and the other with $-Q$.
- The capacitor as a whole stays **neutral**. When a problem says "the charge on the capacitor is $Q$," it means the magnitude on either plate.
- The separated charges create an electric field between the plates, and a **potential difference** $\\Delta V$ between them.

Charging stops on its own. Each electron the battery moves makes the next one harder to move, because the plates' potential difference opposes the battery. When $\\Delta V$ across the plates equals the battery's emf, charge stops flowing.
      `
    },
    {
      id: 'cap1-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: The Charging Picture**
      `,
      exercise: {
        questions: [
          {
            question: `A battery charges a capacitor so that one plate holds $+60\\,\\mu\\text{C}$. What is the net charge of the whole capacitor?`,
            options: [`$0\\,\\mu\\text{C}$`, `$+60\\,\\mu\\text{C}$`, `$+120\\,\\mu\\text{C}$`, `$-60\\,\\mu\\text{C}$`],
            correctAnswer: 0,
            explanation: `The battery only moves electrons from one plate to the other, so the plates hold $+60\\,\\mu\\text{C}$ and $-60\\,\\mu\\text{C}$ and the total is zero. The value $+60\\,\\mu\\text{C}$ is what "the charge on the capacitor" means, but it is the charge on one plate, not the net charge. Adding the magnitudes to get $120\\,\\mu\\text{C}$ ignores the signs.`
          },
          {
            question: `Why does current stop flowing once a capacitor connected to a battery is fully charged?`,
            options: [
              `The battery has used up all of its stored chemical energy`,
              `Charge has leaked across the gap and filled the insulator`,
              `The plates' potential difference now equals the battery's emf`,
              `The plates have run out of electrons that are free to move`
            ],
            correctAnswer: 2,
            explanation: `As charge builds, the potential difference across the plates grows and opposes the battery. When the two are equal, there is no net push around the loop, so current stops. The battery is not empty (disconnect and reconnect it to a bigger capacitor and it pushes again), no charge crosses the insulating gap, and a metal plate has far more free electrons than a typical charging moves.`
          }
        ]
      }
    },
    {
      id: 'cap1-definition',
      type: 'text' as const,
      content: `
## Capacitance: Charge per Volt

Experiments show that the charge on a capacitor is **proportional** to the potential difference across it. Double $\\Delta V$ and you double $Q$. The constant of proportionality is the **capacitance**:

$$C = \\frac{Q}{\\Delta V}$$

- The SI unit is the **farad**: $1\\,\\text{F} = 1\\,\\text{C/V}$. A farad is huge, so real capacitors are measured in microfarads ($1\\,\\mu\\text{F} = 10^{-6}\\,\\text{F}$), nanofarads ($10^{-9}\\,\\text{F}$), and picofarads ($10^{-12}\\,\\text{F}$).
- Capacitance depends only on the **geometry** of the conductors and the **material** between them. It does not depend on $Q$ or $\\Delta V$. Charging a capacitor more does not change $C$; it changes $Q$ and $\\Delta V$ together.

**An analogy:** a capacitor is like a water tank with straight walls. The tank's width (capacitance) tells you how much water (charge) you get per meter of depth (potential difference). Pouring in more water raises the depth, but the width stays the same.

## Reading the Graph

A graph of $Q$ against $\\Delta V$ for one capacitor is a **straight line through the origin**, and its **slope is $C$**. The steeper line in the figure belongs to the capacitor with the larger capacitance: at any potential difference it holds more charge.
      `,
      figure: {
        svg: '<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg"><defs><marker id="cap1ax" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><g stroke="currentColor" stroke-width="1.5" fill="none"><line x1="50" y1="185" x2="295" y2="185" marker-end="url(#cap1ax)"/><line x1="50" y1="185" x2="50" y2="15" marker-end="url(#cap1ax)"/></g><g class="fig-muted"><g stroke="currentColor" stroke-width="1" stroke-dasharray="3 4"><line x1="50" y1="105" x2="250" y2="105"/><line x1="50" y1="145" x2="250" y2="145"/><line x1="250" y1="185" x2="250" y2="105"/></g></g><g class="fig-accent"><line x1="50" y1="185" x2="270" y2="97" stroke="currentColor" stroke-width="3"/><text x="215" y="85" font-size="13" fill="currentColor">C₁ (larger)</text></g><g class="fig-accent-2"><line x1="50" y1="185" x2="280" y2="139" stroke="currentColor" stroke-width="3"/><text x="168" y="178" font-size="13" fill="currentColor">C₂ (smaller)</text></g><g fill="currentColor" font-size="13"><text x="270" y="205">ΔV</text><text x="14" y="22">Q</text><text x="244" y="202">V₀</text><text x="24" y="109">Q₁</text><text x="24" y="149">Q₂</text><text x="44" y="202">0</text></g></svg>',
        alt: 'Graph of charge Q on the vertical axis against potential difference ΔV on the horizontal axis. Two straight lines start at the origin. The steeper line is labeled C1 (larger) and the shallower line is labeled C2 (smaller). At the same potential difference V0, the steeper line reaches a larger charge Q1 than the shallower line, which reaches Q2.',
        caption: 'Figure 1. $Q$ versus $\\Delta V$ for two capacitors. Each line is straight, and its slope is the capacitance.',
        size: 'md'
      }
    },
    {
      id: 'cap1-check2',
      type: 'multiple-choice' as const,
      content: `
**Check: Using $C = Q/\\Delta V$**
      `,
      exercise: {
        questions: [
          {
            question: `A capacitor holds $30\\,\\mu\\text{C}$ when the potential difference across it is $6.0\\,\\text{V}$. The potential difference is raised to $12\\,\\text{V}$. Which statement is correct?`,
            options: [
              `$C$ doubles and $Q$ stays at $30\\,\\mu\\text{C}$`,
              `$C$ stays $5.0\\,\\mu\\text{F}$ and $Q$ becomes $60\\,\\mu\\text{C}$`,
              `$C$ halves and $Q$ stays at $30\\,\\mu\\text{C}$`,
              `$C$ stays $5.0\\,\\mu\\text{F}$ and $Q$ becomes $15\\,\\mu\\text{C}$`
            ],
            correctAnswer: 1,
            explanation: `$C = 30\\,\\mu\\text{C} / 6.0\\,\\text{V} = 5.0\\,\\mu\\text{F}$, and capacitance is set by geometry, so it does not change. Then $Q = C\\Delta V = (5.0\\,\\mu\\text{F})(12\\,\\text{V}) = 60\\,\\mu\\text{C}$. Charge rises with potential difference, it does not fall, and $C$ would change only if the plates or the material between them changed.`
          },
          {
            question: `On a graph of $Q$ (vertical) against $\\Delta V$ (horizontal), what does the slope of the line for a capacitor represent?`,
            options: [`Its capacitance`, `Its stored energy`, `Its plate separation`, `Its electric field`],
            correctAnswer: 0,
            explanation: `Slope is rise over run, $Q/\\Delta V$, which is the definition of $C$. The stored energy is the area under a $\\Delta V$ versus $Q$ graph (Part 3), not a slope, and the plate separation and field are not read directly from this graph.`
          }
        ]
      }
    },
    {
      id: 'cap1-worked',
      type: 'text' as const,
      content: `
## Worked Example: Try It First

A $47\\,\\mu\\text{F}$ capacitor is connected to a $9.0\\,\\text{V}$ battery and allowed to charge fully.

**(a)** What charge is on the capacitor?

**(b)** The $9.0\\,\\text{V}$ battery is replaced by an $18\\,\\text{V}$ battery. What are the new capacitance and charge?

**(c)** How many electrons did the $9.0\\,\\text{V}$ battery move from one plate to the other? ($e = 1.60 \\times 10^{-19}\\,\\text{C}$)

Work each part on paper, then open the solutions one at a time.

<details>
<summary><b>Solution (a)</b></summary>

Fully charged means $\\Delta V$ equals the battery's emf. $Q = C\\Delta V = (47 \\times 10^{-6}\\,\\text{F})(9.0\\,\\text{V}) = 4.2 \\times 10^{-4}\\,\\text{C}$, or $423\\,\\mu\\text{C}$.
</details>

<details>
<summary><b>Solution (b)</b></summary>

The capacitor itself is unchanged, so $C = 47\\,\\mu\\text{F}$ still. Charge is proportional to potential difference, so doubling $\\Delta V$ doubles $Q$: $Q = (47\\,\\mu\\text{F})(18\\,\\text{V}) = 846\\,\\mu\\text{C}$.
</details>

<details>
<summary><b>Solution (c)</b></summary>

$N = \\dfrac{Q}{e} = \\dfrac{4.23 \\times 10^{-4}\\,\\text{C}}{1.60 \\times 10^{-19}\\,\\text{C}} \\approx 2.6 \\times 10^{15}$ electrons. Each one left the positive plate and arrived on the negative plate.
</details>
      `
    },
    {
      id: 'cap1-input',
      type: 'input-boxes' as const,
      content: `
**Your Turn**

A capacitor is connected to a $12\\,\\text{V}$ battery and charges until it holds $36\\,\\mu\\text{C}$.

1) What is its capacitance, in $\\mu\\text{F}$?

2) The same capacitor is moved to a $5.0\\,\\text{V}$ battery. What charge does it hold when fully charged, in $\\mu\\text{C}$?

3) A different capacitor, $220\\,\\text{pF}$, holds $1.1\\,\\text{nC}$. What is the potential difference across it, in volts?
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['3', '15', '5'],
        hint1: `$C = Q/\\Delta V = 36\\,\\mu\\text{C} / 12\\,\\text{V}$.`,
        hint2: `$C$ does not change. Use $Q = C\\Delta V$ with the new potential difference.`,
        hint3: `$\\Delta V = Q/C = (1.1 \\times 10^{-9}\\,\\text{C})/(220 \\times 10^{-12}\\,\\text{F})$.`,
        explanation: `1) $C = 36/12 = 3.0\\,\\mu\\text{F}$. 2) $Q = (3.0\\,\\mu\\text{F})(5.0\\,\\text{V}) = 15\\,\\mu\\text{C}$. 3) $\\Delta V = (1.1 \\times 10^{-9})/(2.2 \\times 10^{-10}) = 5.0\\,\\text{V}$.`
      }
    },
    {
      id: 'cap1-rules',
      type: 'text' as const,
      content: `
## Two Situations You Must Tell Apart

Almost every capacitor question on the AP exam starts with one of two setups. Decide which one you have **before** you calculate.

| Setup | What stays fixed | Why |
|---|---|---|
| Capacitor **stays connected** to a battery | $\\Delta V$ (equal to the emf) | The battery moves charge on or off until $\\Delta V$ matches it |
| Capacitor is charged, then **disconnected** (isolated) | $Q$ | The charge has no path to leave the plates |

If something about the capacitor changes (plates move, a material slides in), $C$ changes. Then use $C = Q/\\Delta V$ with the fixed quantity held constant:

- **Connected:** $Q = C\\Delta V$ changes in step with $C$.
- **Isolated:** $\\Delta V = Q/C$ changes opposite to $C$.

Parts 2 and 6 use this rule constantly.
      `
    },
    {
      id: 'cap1-exit',
      type: 'multiple-choice' as const,
      content: `
**Part 1 Exit Check**
      `,
      exercise: {
        questions: [
          {
            question: `A charged capacitor is disconnected from its battery and set on an insulating table. Something then halves its capacitance. What happens to the potential difference across it?`,
            options: [`It doubles`, `It halves`, `It stays the same`, `It drops to zero`],
            correctAnswer: 0,
            explanation: `An isolated capacitor keeps its charge $Q$. With $\\Delta V = Q/C$, halving $C$ doubles $\\Delta V$. Staying the same would be true of a capacitor still connected to a battery, and halving would make $\\Delta V$ follow $C$, which is how the charge behaves on a connected capacitor, not the potential difference on an isolated one. The charge has nowhere to go, so the potential difference cannot drop to zero.`
          },
          {
            question: `A capacitor stays connected to a $6.0\\,\\text{V}$ battery while its capacitance is tripled. What happens to its charge?`,
            options: [`It triples`, `It is cut to one third`, `It stays the same`, `It increases by a factor of nine`],
            correctAnswer: 0,
            explanation: `The battery holds $\\Delta V$ at $6.0\\,\\text{V}$, so $Q = C\\Delta V$ triples along with $C$. One third would come from treating $Q$ as fixed and dividing, staying the same describes an isolated capacitor's charge, and nine times would square the factor.`
          }
        ]
      }
    },
    {
      id: 'cap1-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- A capacitor is two conductors separated by an insulator. Charging moves charge from one plate to the other, leaving $+Q$ and $-Q$; the net charge is zero.
- $C = Q/\\Delta V$, measured in farads. $C$ depends only on geometry and the material between the plates.
- A $Q$ versus $\\Delta V$ graph is a straight line through the origin with slope $C$.
- **Connected to a battery:** $\\Delta V$ is fixed. **Isolated:** $Q$ is fixed.
      `
    }
  ]
}
