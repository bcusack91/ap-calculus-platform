export const physics2CapacitancePart2Data = {
  topicSlug: 'capacitance',
  sections: [
    {
      id: 'cap2-intro',
      type: 'text' as const,
      content: `
# Parallel-Plate Capacitor

**Part 2 of 7: How Geometry Sets the Capacitance**

The simplest capacitor is two flat metal plates, each of area $A$, facing each other a small distance $d$ apart. When the plates are close together compared with their size, the electric field between them is **uniform**: same strength and same direction everywhere between the plates, pointing from the positive plate to the negative plate. Outside the plates the field is nearly zero, and we ignore the slight bulging of field lines at the edges.

## The Formula

$$C = \\frac{\\kappa \\varepsilon_0 A}{d}$$

- $\\varepsilon_0 = 8.85 \\times 10^{-12}\\,\\text{C}^2/(\\text{N}\\cdot\\text{m}^2)$, the permittivity of free space. Its units are equivalent to $\\text{F/m}$.
- $\\kappa$ (kappa) is the **dielectric constant** of the material between the plates. For vacuum $\\kappa = 1$, and air is so close to 1 that we use $\\kappa = 1$ for it too. Part 6 covers other materials.
- $A$ is the area of **one** plate, and $d$ is the gap between them.

## Why Area and Gap Matter

- **Bigger area:** the same charge spreads out over more plate, so each bit of charge is pushed on less by its neighbors. The plates can hold more charge at the same potential difference, so $C \\propto A$.
- **Smaller gap:** for a given charge the field between the plates has a set strength, and the potential difference is that field times the distance, $\\Delta V = Ed$. A smaller $d$ means a smaller $\\Delta V$ for the same $Q$, so $C = Q/\\Delta V$ is larger. That gives $C \\propto 1/d$.
      `,
      figure: {
        svg: '<svg viewBox="0 0 340 230" xmlns="http://www.w3.org/2000/svg"><defs><marker id="cap2ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker><marker id="cap2dl" viewBox="0 0 10 10" refX="1" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M10,0 L0,5 L10,10 z" fill="currentColor"/></marker></defs><g class="fig-accent-2"><rect x="90" y="30" width="10" height="150" fill="currentColor"/><g fill="currentColor" font-size="16" font-weight="bold"><text x="74" y="50">+</text><text x="74" y="78">+</text><text x="74" y="106">+</text><text x="74" y="134">+</text><text x="74" y="162">+</text></g><text x="34" y="110" font-size="14" fill="currentColor">+Q</text></g><g class="fig-accent"><rect x="240" y="30" width="10" height="150" fill="currentColor"/><g fill="currentColor" font-size="16" font-weight="bold"><text x="256" y="50">−</text><text x="256" y="78">−</text><text x="256" y="106">−</text><text x="256" y="134">−</text><text x="256" y="162">−</text></g><text x="280" y="110" font-size="14" fill="currentColor">−Q</text></g><g stroke="currentColor" stroke-width="1.8" marker-end="url(#cap2ar)"><line x1="106" y1="46" x2="232" y2="46"/><line x1="106" y1="74" x2="232" y2="74"/><line x1="106" y1="102" x2="232" y2="102"/><line x1="106" y1="130" x2="232" y2="130"/><line x1="106" y1="158" x2="232" y2="158"/></g><text x="163" y="24" font-size="15" fill="currentColor" font-style="italic">E</text><g class="fig-muted"><line x1="95" y1="186" x2="95" y2="206" stroke="currentColor"/><line x1="245" y1="186" x2="245" y2="206" stroke="currentColor"/></g><line x1="99" y1="200" x2="241" y2="200" stroke="currentColor" stroke-width="1.5" marker-start="url(#cap2dl)" marker-end="url(#cap2ar)"/><text x="165" y="222" font-size="15" fill="currentColor" font-style="italic">d</text><text x="58" y="22" font-size="12" fill="currentColor">plate area A</text></svg>',
        alt: 'Two parallel vertical plates a distance d apart. The left plate is positive, marked +Q with plus signs; the right plate is negative, marked −Q with minus signs. Five evenly spaced, parallel arrows labeled E point straight across the gap from the positive plate to the negative plate, showing a uniform field. A double arrow below the plates marks the separation d, and the left plate is labeled plate area A.',
        caption: 'Figure 1. A parallel-plate capacitor. Between the plates the field is uniform and points from $+Q$ to $-Q$.',
        size: 'md'
      }
    },
    {
      id: 'cap2-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: Scaling the Formula**
      `,
      exercise: {
        questions: [
          {
            question: `A parallel-plate capacitor's plate area is doubled and its gap is tripled. By what factor does its capacitance change?`,
            options: [`$\\tfrac{2}{3}$`, `$\\tfrac{3}{2}$`, `$6$`, `$\\tfrac{1}{6}$`],
            correctAnswer: 0,
            explanation: `$C \\propto A/d$, so the factor is $2/3$. The value $3/2$ inverts the ratio, $6$ treats both changes as increases, and $1/6$ divides by both.`
          },
          {
            question: `Which change to an air-filled parallel-plate capacitor increases its capacitance?`,
            options: [
              `Raising the battery's emf`,
              `Moving the plates closer`,
              `Adding more charge to it`,
              `Shrinking both plates`
            ],
            correctAnswer: 1,
            explanation: `$C = \\kappa\\varepsilon_0 A/d$ depends only on $\\kappa$, $A$, and $d$, so a smaller $d$ raises $C$. A higher emf or more charge raises $Q$ and $\\Delta V$ together but leaves their ratio unchanged, and smaller plates lower $C$.`
          }
        ]
      }
    },
    {
      id: 'cap2-field',
      type: 'text' as const,
      content: `
## The Field Between the Plates

Because the field is uniform, the potential difference is just field times distance:

$$E = \\frac{\\Delta V}{d}$$

Combine $\\Delta V = Q/C$ with $C = \\varepsilon_0 A/d$ (air gap):

$$E = \\frac{\\Delta V}{d} = \\frac{Q}{Cd} = \\frac{Q}{\\varepsilon_0 A}$$

The last form holds a surprise: **for a fixed charge, the field does not depend on the gap.** The field is set by how densely the charge is packed on the plates, $Q/A$. Pull the plates of an isolated capacitor apart and the field stays the same, but you now cross that field over a longer distance, so $\\Delta V$ grows.

## Changing the Gap: The Two Setups

| Change: gap doubled | Isolated ($Q$ fixed) | Connected ($\\Delta V$ fixed) |
|---|---|---|
| $C$ | halves | halves |
| $Q$ | same | halves |
| $\\Delta V$ | doubles | same |
| $E$ | same | halves |

Read each row from the rules in Part 1: find what is fixed, find what $C$ does, then use $C = Q/\\Delta V$ and $E = \\Delta V/d$.
      `
    },
    {
      id: 'cap2-worked',
      type: 'text' as const,
      content: `
## Worked Example: Try It First

An air-filled capacitor has square plates $0.10\\,\\text{m}$ on a side, separated by $2.0\\,\\text{mm}$. It is connected to a $24\\,\\text{V}$ battery.

**(a)** Find its capacitance.

**(b)** Find the charge on each plate and the field between the plates.

**(c)** The battery is disconnected, and then the plates are pulled apart to $4.0\\,\\text{mm}$. Find the new potential difference and field.

<details>
<summary><b>Solution (a)</b></summary>

$A = (0.10\\,\\text{m})^2 = 0.010\\,\\text{m}^2$ and $d = 2.0 \\times 10^{-3}\\,\\text{m}$.

$C = \\dfrac{\\varepsilon_0 A}{d} = \\dfrac{(8.85 \\times 10^{-12})(0.010)}{2.0 \\times 10^{-3}} = 4.4 \\times 10^{-11}\\,\\text{F}$, about $44\\,\\text{pF}$.
</details>

<details>
<summary><b>Solution (b)</b></summary>

$Q = C\\Delta V = (4.43 \\times 10^{-11}\\,\\text{F})(24\\,\\text{V}) = 1.06 \\times 10^{-9}\\,\\text{C}$, about $1.1\\,\\text{nC}$.

$E = \\Delta V / d = 24\\,\\text{V} / 0.0020\\,\\text{m} = 1.2 \\times 10^{4}\\,\\text{V/m}$.
</details>

<details>
<summary><b>Solution (c)</b></summary>

Disconnected first, so $Q$ is fixed. Doubling $d$ halves $C$, so $\\Delta V = Q/C$ doubles to $48\\,\\text{V}$. The field is $E = Q/(\\varepsilon_0 A)$, which has not changed: still $1.2 \\times 10^{4}\\,\\text{V/m}$. Check: $48\\,\\text{V} / 0.0040\\,\\text{m} = 1.2 \\times 10^{4}\\,\\text{V/m}$.
</details>
      `
    },
    {
      id: 'cap2-input',
      type: 'input-boxes' as const,
      content: `
**Your Turn**

An air-filled parallel-plate capacitor has plates of area $0.020\\,\\text{m}^2$ separated by $1.0\\,\\text{mm}$, and it stays connected to a $12\\,\\text{V}$ battery. Use $\\varepsilon_0 = 8.85 \\times 10^{-12}\\,\\text{F/m}$.

1) Capacitance, in picofarads (three significant figures):

2) Charge on the positive plate, in nanocoulombs (three significant figures):

3) Field between the plates, in V/m:

4) With the battery still connected, the gap is widened to $3.0\\,\\text{mm}$. New field, in V/m:
      `,
      exercise: {
        boxes: 4,
        correctAnswers: ['177', '2.12', '12000', '4000'],
        hint1: `$C = \\varepsilon_0 A/d = (8.85 \\times 10^{-12})(0.020)/(1.0 \\times 10^{-3})$, then convert farads to picofarads.`,
        hint2: `$Q = C\\Delta V$; $1\\,\\text{nC} = 10^{-9}\\,\\text{C}$.`,
        hint3: `$E = \\Delta V/d$. Connected means $\\Delta V$ stays $12\\,\\text{V}$.`,
        explanation: `1) $C = 1.77 \\times 10^{-10}\\,\\text{F} = 177\\,\\text{pF}$. 2) $Q = (1.77 \\times 10^{-10})(12) = 2.12 \\times 10^{-9}\\,\\text{C} = 2.12\\,\\text{nC}$. 3) $E = 12/0.0010 = 12\\,000\\,\\text{V/m}$. 4) $\\Delta V$ is still $12\\,\\text{V}$, so $E = 12/0.0030 = 4000\\,\\text{V/m}$.`
      }
    },
    {
      id: 'cap2-exit',
      type: 'multiple-choice' as const,
      content: `
**Part 2 Exit Check**
      `,
      exercise: {
        questions: [
          {
            question: `An isolated, charged parallel-plate capacitor has its gap cut in half. What happens to the electric field between the plates?`,
            options: [`It stays the same`, `It doubles`, `It halves`, `It quadruples`],
            correctAnswer: 0,
            explanation: `With $Q$ fixed, $E = Q/(\\varepsilon_0 A)$ depends only on charge and area, so it is unchanged. Halving the gap halves $\\Delta V$ instead. Doubling the field would be right only if $\\Delta V$ were held fixed (a connected capacitor), and the other factors do not follow from $E = \\Delta V/d$ with either quantity fixed.`
          },
          {
            question: `A connected capacitor (fixed $\\Delta V$) has its plates moved closer together. Which describes the charge and the field?`,
            options: [
              `Charge rises and field rises`,
              `Charge rises and field stays the same`,
              `Charge stays the same and field rises`,
              `Charge falls and field falls`
            ],
            correctAnswer: 0,
            explanation: `Smaller $d$ means larger $C$, so $Q = C\\Delta V$ rises. With $\\Delta V$ fixed, $E = \\Delta V/d$ also rises. A constant field goes with a fixed charge on an isolated capacitor, which is not this setup.`
          },
          {
            question: `Two air-filled capacitors are charged to the same potential difference. Capacitor 1 has twice the plate area and twice the gap of capacitor 2. How do their charges compare?`,
            options: [`$Q_1 = Q_2$`, `$Q_1 = 2Q_2$`, `$Q_1 = 4Q_2$`, `$Q_1 = \\tfrac{1}{2}Q_2$`],
            correctAnswer: 0,
            explanation: `$C \\propto A/d$, and doubling both leaves $C$ unchanged, so equal potential differences give equal charges. Counting only the area gives $2Q_2$, multiplying the two factors gives $4Q_2$, and counting only the gap gives $\\tfrac{1}{2}Q_2$.`
          }
        ]
      }
    },
    {
      id: 'cap2-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- Parallel plates: $C = \\kappa\\varepsilon_0 A/d$. More area or a smaller gap gives more capacitance.
- The field between the plates is uniform: $E = \\Delta V/d$.
- For a fixed charge, $E = Q/(\\varepsilon_0 A)$ does not depend on the gap.
- When the gap changes, first ask what is fixed ($Q$ if isolated, $\\Delta V$ if connected), then follow $C$, $Q$, $\\Delta V$, and $E$ in that order.
      `
    }
  ]
}
