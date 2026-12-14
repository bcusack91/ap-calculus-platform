export const physics2CapacitancePart4Data = {
  topicSlug: 'capacitance',
  sections: [
    {
      id: 'cap4-intro',
      type: 'text' as const,
      content: `
# Capacitors in Series

**Part 4 of 7: One Path, Shared Charge**

Capacitors are in **series** when they sit one after another on a single path, with no junction between them. The figure shows two capacitors in series with a battery.

## Every Series Capacitor Holds the Same Charge

Follow the charge. The battery pulls $Q$ off the right plate of $C_2$ and pushes $Q$ onto the left plate of $C_1$. Now look at the section inside the dashed box: the right plate of $C_1$, the wire, and the left plate of $C_2$. It is **isolated**: no charge can reach it through the insulating gaps. Its net charge was zero and must stay zero.

The $+Q$ on the left plate of $C_1$ attracts $-Q$ onto the facing plate. That charge comes from the isolated section, which leaves $+Q$ on its other end, the left plate of $C_2$. So:

> **Capacitors in series all carry the same charge $Q$**, equal to the charge the battery moved.

## Potential Differences Add

Around the loop, the battery's emf is shared among the capacitors:

$$\\Delta V = \\Delta V_1 + \\Delta V_2 = \\frac{Q}{C_1} + \\frac{Q}{C_2}$$

Define the equivalent capacitance by $\\Delta V = Q/C_{\\text{eq}}$, and divide through by $Q$:

$$\\frac{1}{C_{\\text{eq}}} = \\frac{1}{C_1} + \\frac{1}{C_2} + \\cdots$$
      `,
      figure: {
        svg: '<svg viewBox="0 0 340 200" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" stroke-width="2" fill="none"><polyline points="40,92 40,40 115,40"/><line x1="125" y1="40" x2="215" y2="40"/><polyline points="225,40 300,40 300,160 40,160 40,108"/></g><g stroke="currentColor" stroke-width="3"><line x1="22" y1="92" x2="58" y2="92"/><line x1="31" y1="108" x2="49" y2="108"/></g><g class="fig-accent-2" stroke="currentColor" stroke-width="3.5"><line x1="115" y1="24" x2="115" y2="56"/><line x1="215" y1="24" x2="215" y2="56"/></g><g class="fig-accent" stroke="currentColor" stroke-width="3.5"><line x1="125" y1="24" x2="125" y2="56"/><line x1="225" y1="24" x2="225" y2="56"/></g><g class="fig-muted"><rect x="120" y="18" width="100" height="44" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 3"/><text x="124" y="98" font-size="11" fill="currentColor">isolated section:</text><text x="124" y="112" font-size="11" fill="currentColor">net charge stays 0</text></g><g fill="currentColor" font-size="13"><text x="106" y="13">C₁</text><text x="206" y="13">C₂</text><text x="62" y="104">ε</text><text x="26" y="86" font-size="12">+</text><text x="88" y="78" font-size="12">+Q</text><text x="128" y="78" font-size="12">−Q</text><text x="188" y="78" font-size="12">+Q</text><text x="228" y="78" font-size="12">−Q</text></g></svg>',
        alt: 'Circuit diagram: a battery of emf ε on the left side of a rectangular loop, positive terminal on top. Along the top wire are two capacitors in series, C1 then C2. The left plate of each capacitor is labeled +Q and the right plate −Q. A dashed box encloses the right plate of C1, the wire between the capacitors, and the left plate of C2, labeled isolated section: net charge stays 0.',
        caption: 'Figure 1. Two capacitors in series. The section in the dashed box is isolated, so the charge it gives to one plate it must take from the other.',
        size: 'md'
      }
    },
    {
      id: 'cap4-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: Series Basics**
      `,
      exercise: {
        questions: [
          {
            question: `Two $10\\,\\mu\\text{F}$ capacitors are connected in series. What is their equivalent capacitance?`,
            options: [`$5\\,\\mu\\text{F}$`, `$10\\,\\mu\\text{F}$`, `$20\\,\\mu\\text{F}$`, `$100\\,\\mu\\text{F}$`],
            correctAnswer: 0,
            explanation: `$1/C_{\\text{eq}} = 1/10 + 1/10 = 2/10$, so $C_{\\text{eq}} = 5\\,\\mu\\text{F}$. Adding directly ($20\\,\\mu\\text{F}$) is the parallel rule, and multiplying gives $100$, which has the wrong units.`
          },
          {
            question: `Capacitors of $2\\,\\mu\\text{F}$ and $8\\,\\mu\\text{F}$ are in series across a battery. Which statement about them is true?`,
            options: [
              `Both hold the same charge`,
              `The larger one holds more charge`,
              `Both have the same potential difference`,
              `The larger one has more potential difference`
            ],
            correctAnswer: 0,
            explanation: `In series, the isolated middle section forces equal and opposite charges, so both hold the same $Q$. Then $\\Delta V = Q/C$ gives the **smaller** capacitor the **larger** potential difference. Equal potential differences describe parallel capacitors.`
          }
        ]
      }
    },
    {
      id: 'cap4-features',
      type: 'text' as const,
      content: `
## Features of the Series Rule

- **$C_{\\text{eq}}$ is smaller than the smallest capacitor.** Adding a capacitor in series always lowers the total.
- **Two capacitors:** $C_{\\text{eq}} = \\dfrac{C_1 C_2}{C_1 + C_2}$ (product over sum).
- **$n$ identical capacitors:** $C_{\\text{eq}} = C/n$.
- **The smallest capacitor takes the largest share of the potential difference**, because $\\Delta V_i = Q/C_i$ with the same $Q$.

**Why series lowers capacitance:** two parallel-plate capacitors in series act like one capacitor with a wider gap. The charge per plate is the same as for one capacitor, but the battery has to push it across two gaps' worth of field. A wider gap means a smaller $C$.

**Compare with resistors.** The rules are flipped. Resistors in series **add** ($R_1 + R_2$), but capacitors in series combine by **reciprocals**. Part 5 shows that parallel capacitors add, the way series resistors do.

**Energy check.** The total stored energy equals $\\tfrac{1}{2}C_{\\text{eq}}(\\Delta V)^2$, and it also equals the sum of each capacitor's own $\\tfrac{1}{2}Q\\Delta V_i$. With the same $Q$ on each, the smaller capacitor (larger $\\Delta V_i$) stores more energy.
      `
    },
    {
      id: 'cap4-worked',
      type: 'text' as const,
      content: `
## Worked Example: Try It First

A $3.0\\,\\mu\\text{F}$ capacitor and a $6.0\\,\\mu\\text{F}$ capacitor are in series with a $12\\,\\text{V}$ battery and fully charged.

**(a)** Find the equivalent capacitance.

**(b)** Find the charge on each capacitor.

**(c)** Find the potential difference across each capacitor.

**(d)** Find the energy stored in each capacitor and check the total.

<details>
<summary><b>Solution (a)</b></summary>

$C_{\\text{eq}} = \\dfrac{(3.0)(6.0)}{3.0 + 6.0} = 2.0\\,\\mu\\text{F}$. It is smaller than $3.0\\,\\mu\\text{F}$, as it must be.
</details>

<details>
<summary><b>Solution (b)</b></summary>

$Q = C_{\\text{eq}}\\Delta V = (2.0\\,\\mu\\text{F})(12\\,\\text{V}) = 24\\,\\mu\\text{C}$ on **each** capacitor.
</details>

<details>
<summary><b>Solution (c)</b></summary>

$\\Delta V_1 = 24/3.0 = 8.0\\,\\text{V}$ and $\\Delta V_2 = 24/6.0 = 4.0\\,\\text{V}$. Check: $8.0 + 4.0 = 12\\,\\text{V}$.
</details>

<details>
<summary><b>Solution (d)</b></summary>

$U_1 = \\tfrac{1}{2}(24\\,\\mu\\text{C})(8.0\\,\\text{V}) = 96\\,\\mu\\text{J}$ and $U_2 = \\tfrac{1}{2}(24)(4.0) = 48\\,\\mu\\text{J}$. Total $144\\,\\mu\\text{J}$, and $\\tfrac{1}{2}(2.0\\,\\mu\\text{F})(12\\,\\text{V})^2 = 144\\,\\mu\\text{J}$ as well.
</details>
      `
    },
    {
      id: 'cap4-input',
      type: 'input-boxes' as const,
      content: `
**Your Turn**

A $4.0\\,\\mu\\text{F}$ capacitor and a $12\\,\\mu\\text{F}$ capacitor are in series with a $24\\,\\text{V}$ battery.

1) Equivalent capacitance, in $\\mu\\text{F}$:

2) Charge on the $12\\,\\mu\\text{F}$ capacitor, in $\\mu\\text{C}$:

3) Potential difference across the $4.0\\,\\mu\\text{F}$ capacitor, in volts:

4) Three identical $9.0\\,\\mu\\text{F}$ capacitors are in series. Their equivalent capacitance, in $\\mu\\text{F}$:
      `,
      exercise: {
        boxes: 4,
        correctAnswers: ['3', '72', '18', '3'],
        hint1: `Product over sum: $(4.0)(12)/(4.0 + 12)$.`,
        hint2: `Every series capacitor carries $Q = C_{\\text{eq}}\\Delta V$.`,
        hint3: `$\\Delta V_1 = Q/C_1$. For $n$ identical capacitors, $C_{\\text{eq}} = C/n$.`,
        explanation: `1) $48/16 = 3.0\\,\\mu\\text{F}$. 2) $Q = (3.0)(24) = 72\\,\\mu\\text{C}$, the same on both. 3) $72/4.0 = 18\\,\\text{V}$ (and $72/12 = 6.0\\,\\text{V}$ on the other, for a total of $24\\,\\text{V}$). 4) $9.0/3 = 3.0\\,\\mu\\text{F}$.`
      }
    },
    {
      id: 'cap4-exit',
      type: 'multiple-choice' as const,
      content: `
**Part 4 Exit Check**
      `,
      exercise: {
        questions: [
          {
            question: `A third capacitor is added in series with two capacitors already connected in series to a battery. What happens to the charge the battery moves?`,
            options: [`It decreases`, `It increases`, `It stays the same`, `It drops to zero`],
            correctAnswer: 0,
            explanation: `Adding a series capacitor lowers $C_{\\text{eq}}$, and $Q = C_{\\text{eq}}\\Delta V$ with $\\Delta V$ fixed by the battery, so $Q$ decreases. It cannot drop to zero, because $C_{\\text{eq}}$ is still positive. An increase would follow from adding capacitances as if they were in parallel.`
          },
          {
            question: `Capacitors $C_1 = 1.0\\,\\mu\\text{F}$ and $C_2 = 3.0\\,\\mu\\text{F}$ in series are charged by a battery. How do their stored energies $U_1$ and $U_2$ compare?`,
            options: [
              `$U_1 = 3U_2$`,
              `$U_2 = 3U_1$`,
              `$U_1 = 9U_2$`,
              `$U_1 = U_2$`
            ],
            correctAnswer: 0,
            explanation: `They share the same $Q$, so $U = Q^2/(2C)$ is larger for the smaller $C$, by the ratio of the capacitances: $U_1 = 3U_2$. The energy goes as $1/C$ here, not $1/C^2$, so the factor is not $9$. More energy in the larger capacitor would be true in parallel, where $\\Delta V$ is shared, and equal energies would need equal capacitances.`
          }
        ]
      }
    },
    {
      id: 'cap4-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- Series capacitors all carry the **same charge**, because the sections between them are isolated.
- Potential differences add: $\\Delta V = \\Delta V_1 + \\Delta V_2 + \\cdots$.
- $1/C_{\\text{eq}} = 1/C_1 + 1/C_2 + \\cdots$, and $C_{\\text{eq}}$ is smaller than the smallest capacitor.
- The smallest capacitor gets the largest potential difference and stores the most energy.
      `
    }
  ]
}
