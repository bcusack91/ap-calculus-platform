export const physics2CapacitancePart6Data = {
  topicSlug: 'capacitance',
  sections: [
    {
      id: 'cap6-intro',
      type: 'text' as const,
      content: `
# Dielectrics

**Part 6 of 7: Filling the Gap With an Insulator**

A **dielectric** is an insulating material placed between a capacitor's plates. Most real capacitors have one (plastic film, ceramic, paper soaked in oil), and it raises the capacitance by a factor called the **dielectric constant** $\\kappa$:

$$C = \\kappa C_0 = \\frac{\\kappa\\varepsilon_0 A}{d}$$

where $C_0$ is the capacitance with vacuum (or air) in the gap. Every material has $\\kappa \\geq 1$.

| Material | Approximate $\\kappa$ |
|---|---|
| Vacuum | $1$ (exactly) |
| Air | $1.0006$ (use $1$) |
| Paper | $3.7$ |
| Glass | $5$ to $10$ |
| Water | $80$ |

## Why a Dielectric Raises the Capacitance

The molecules of an insulator cannot carry charge through the material, but the field between the plates **polarizes** them: each molecule's electrons shift slightly toward the positive plate, or molecules that are already polar rotate to line up. The result, shown in the figure, is a layer of negative charge on the face of the dielectric next to the positive plate and a layer of positive charge on the face next to the negative plate.

These induced charges make a field that **opposes** the plates' field. The net field inside the dielectric is weaker by a factor of $\\kappa$. A weaker field means a smaller potential difference for the same charge, and since $C = Q/\\Delta V$, the capacitance is larger.

A second benefit: a good dielectric can withstand a much stronger field than air before it breaks down and sparks, so the plates can sit closer together safely.
      `,
      figure: {
        svg: '<svg viewBox="0 0 340 225" xmlns="http://www.w3.org/2000/svg"><g class="fig-muted"><rect x="95" y="30" width="150" height="160" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-width="1.5"/></g><g class="fig-accent-2"><rect x="60" y="30" width="10" height="160" fill="currentColor"/><g fill="currentColor" font-size="15" font-weight="bold"><text x="44" y="55">+</text><text x="44" y="95">+</text><text x="44" y="135">+</text><text x="44" y="175">+</text></g><text x="52" y="22" font-size="13" fill="currentColor">+Q</text><g fill="currentColor" font-size="13" font-weight="bold"><text x="232" y="62">+</text><text x="232" y="112">+</text><text x="232" y="162">+</text></g></g><g class="fig-accent"><rect x="270" y="30" width="10" height="160" fill="currentColor"/><g fill="currentColor" font-size="15" font-weight="bold"><text x="286" y="55">−</text><text x="286" y="95">−</text><text x="286" y="135">−</text><text x="286" y="175">−</text></g><text x="264" y="22" font-size="13" fill="currentColor">−Q</text><g fill="currentColor" font-size="13" font-weight="bold"><text x="100" y="62">−</text><text x="100" y="112">−</text><text x="100" y="162">−</text></g></g><g stroke="currentColor" stroke-width="1.3" fill="none"><ellipse cx="145" cy="58" rx="17" ry="8"/><ellipse cx="195" cy="58" rx="17" ry="8"/><ellipse cx="145" cy="108" rx="17" ry="8"/><ellipse cx="195" cy="108" rx="17" ry="8"/><ellipse cx="145" cy="158" rx="17" ry="8"/><ellipse cx="195" cy="158" rx="17" ry="8"/></g><g fill="currentColor" font-size="11"><text x="132" y="62">−</text><text x="151" y="62">+</text><text x="182" y="62">−</text><text x="201" y="62">+</text><text x="132" y="112">−</text><text x="151" y="112">+</text><text x="182" y="112">−</text><text x="201" y="112">+</text><text x="132" y="162">−</text><text x="151" y="162">+</text><text x="182" y="162">−</text><text x="201" y="162">+</text></g><text x="118" y="212" font-size="13" fill="currentColor">dielectric, constant κ</text></svg>',
        alt: 'A parallel-plate capacitor with a positive plate on the left (+Q) and a negative plate on the right (−Q). A slab of dielectric fills most of the gap. Inside it, six oval molecules are each polarized with their negative end toward the positive plate and their positive end toward the negative plate. Minus signs line the face of the slab next to the positive plate, and plus signs line the face next to the negative plate.',
        caption: 'Figure 1. The plates\' field polarizes the dielectric. Its induced surface charges make a field that partly cancels the plates\' field inside the slab.',
        size: 'md'
      }
    },
    {
      id: 'cap6-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: How a Dielectric Works**
      `,
      exercise: {
        questions: [
          {
            question: `A dielectric with $\\kappa = 3$ is slid into the gap of a $5.0\\,\\mu\\text{F}$ air capacitor, filling it. What is the new capacitance?`,
            options: [`$15\\,\\mu\\text{F}$`, `$1.7\\,\\mu\\text{F}$`, `$5.0\\,\\mu\\text{F}$`, `$8.0\\,\\mu\\text{F}$`],
            correctAnswer: 0,
            explanation: `$C = \\kappa C_0 = 3(5.0) = 15\\,\\mu\\text{F}$. Dividing by $\\kappa$ gives $1.7\\,\\mu\\text{F}$, adding $\\kappa$ gives $8.0\\,\\mu\\text{F}$, and a dielectric always changes $C$ when it fills the gap.`
          },
          {
            question: `Which statement explains why the field inside a dielectric is weaker than the field the plates alone would make?`,
            options: [
              `Polarized molecules produce an opposing field`,
              `Charge flows through the dielectric to the plates`,
              `The dielectric absorbs some of the plate charge`,
              `The dielectric increases the gap between plates`
            ],
            correctAnswer: 0,
            explanation: `The induced surface charges on the dielectric create a field opposite to the plates' field, so the net field is reduced by $\\kappa$. A dielectric is an insulator, so no charge flows through it or onto the plates, and inserting it does not move the plates.`
          }
        ]
      }
    },
    {
      id: 'cap6-cases',
      type: 'text' as const,
      content: `
## Inserting a Dielectric: The Two Setups

Once again, decide what is fixed. Suppose a dielectric of constant $\\kappa$ fills the gap.

| Quantity | Isolated ($Q$ fixed) | Connected ($\\Delta V$ fixed) |
|---|---|---|
| $C$ | $\\times\\kappa$ | $\\times\\kappa$ |
| $Q$ | same | $\\times\\kappa$ (battery adds charge) |
| $\\Delta V$ | $\\div\\kappa$ | same |
| $E$ between plates | $\\div\\kappa$ | same ($E = \\Delta V/d$) |
| $U$ | $\\div\\kappa$, from $Q^2/(2C)$ | $\\times\\kappa$, from $\\tfrac{1}{2}C(\\Delta V)^2$ |

**Energy puzzles, explained:**

- **Isolated, energy falls.** The plates' field pulls the polarized dielectric into the gap, so the field does positive work on the slab. That work comes out of the stored energy. You would have to hold the slab back, or it would be drawn in.
- **Connected, energy rises.** The battery pushes extra charge onto the plates. It does work $\\Delta V\\,\\Delta Q$, and only part of that ends up as the extra stored energy.
      `
    },
    {
      id: 'cap6-worked',
      type: 'text' as const,
      content: `
## Worked Example: Try It First

A $5.0\\,\\mu\\text{F}$ air capacitor is charged to $20\\,\\text{V}$. A slab with $\\kappa = 4.0$ is then slid in to fill the gap.

**(a)** The capacitor was disconnected before the slab went in. Find the new charge, potential difference, and stored energy.

**(b)** Repeat for the case where the capacitor stays connected to the $20\\,\\text{V}$ battery.

<details>
<summary><b>Solution (a)</b></summary>

Before: $Q = (5.0)(20) = 100\\,\\mu\\text{C}$ and $U = \\tfrac{1}{2}(5.0 \\times 10^{-6})(20)^2 = 1.0\\,\\text{mJ}$.

After: $C = 4.0 \\times 5.0 = 20\\,\\mu\\text{F}$. Isolated, so $Q$ stays $100\\,\\mu\\text{C}$. $\\Delta V = 100/20 = 5.0\\,\\text{V}$, and $U = Q^2/(2C) = (100 \\times 10^{-6})^2/(2 \\times 20 \\times 10^{-6}) = 0.25\\,\\text{mJ}$, one quarter of the original.
</details>

<details>
<summary><b>Solution (b)</b></summary>

$C = 20\\,\\mu\\text{F}$ again, but now $\\Delta V$ stays $20\\,\\text{V}$. $Q = (20)(20) = 400\\,\\mu\\text{C}$, so the battery moved another $300\\,\\mu\\text{C}$. $U = \\tfrac{1}{2}(20 \\times 10^{-6})(20)^2 = 4.0\\,\\text{mJ}$, four times the original.
</details>
      `
    },
    {
      id: 'cap6-input',
      type: 'input-boxes' as const,
      content: `
**Your Turn**

An $8.0\\,\\mu\\text{F}$ air capacitor is charged by a $10\\,\\text{V}$ battery and disconnected. A slab with $\\kappa = 2.0$ then fills the gap.

1) New capacitance, in $\\mu\\text{F}$:

2) New potential difference, in volts:

3) New stored energy, in microjoules:

4) Instead, the same slab is inserted while the capacitor stays connected to the $10\\,\\text{V}$ battery. New charge, in $\\mu\\text{C}$:
      `,
      exercise: {
        boxes: 4,
        correctAnswers: ['16', '5', '200', '160'],
        hint1: `$C = \\kappa C_0$.`,
        hint2: `Isolated: $Q = (8.0)(10) = 80\\,\\mu\\text{C}$ stays fixed, so $\\Delta V = Q/C$.`,
        hint3: `Energy: $U = Q^2/(2C)$ or $\\tfrac{1}{2}Q\\Delta V$. Connected: $Q = C\\Delta V$ with $\\Delta V = 10\\,\\text{V}$.`,
        explanation: `1) $2.0 \\times 8.0 = 16\\,\\mu\\text{F}$. 2) $80/16 = 5.0\\,\\text{V}$. 3) $U = \\tfrac{1}{2}(80\\,\\mu\\text{C})(5.0\\,\\text{V}) = 200\\,\\mu\\text{J}$, down from $400\\,\\mu\\text{J}$. 4) $Q = (16)(10) = 160\\,\\mu\\text{C}$.`
      }
    },
    {
      id: 'cap6-exit',
      type: 'multiple-choice' as const,
      content: `
**Part 6 Exit Check**
      `,
      exercise: {
        questions: [
          {
            question: `A charged capacitor is disconnected from its battery, and then a dielectric is inserted. What happens to the potential difference across it?`,
            options: [`It decreases`, `It increases`, `It stays the same`, `It drops to zero`],
            correctAnswer: 0,
            explanation: `$Q$ is fixed and $C$ rises by $\\kappa$, so $\\Delta V = Q/C$ falls by $\\kappa$. Staying the same would describe a connected capacitor. It cannot drop to zero, because the plates still hold their charge.`
          },
          {
            question: `A capacitor remains connected to a battery while a dielectric is inserted. What happens to the charge on its plates?`,
            options: [`It increases`, `It decreases`, `It stays the same`, `It drops to zero`],
            correctAnswer: 0,
            explanation: `The battery keeps $\\Delta V$ fixed, and $C$ rises, so $Q = C\\Delta V$ rises: the battery pushes extra charge onto the plates. A fixed charge would describe an isolated capacitor.`
          },
          {
            question: `Two identical air capacitors are charged to the same potential difference. Capacitor 1 is then disconnected and capacitor 2 is left connected, and the same dielectric is inserted in each. Which now stores more energy?`,
            options: [
              `Capacitor 2, by a factor of $\\kappa^2$`,
              `Capacitor 1, by a factor of $\\kappa^2$`,
              `Capacitor 2, by a factor of $\\kappa$`,
              `Capacitor 1, by a factor of $\\kappa$`
            ],
            correctAnswer: 0,
            explanation: `Capacitor 1's energy falls to $U_0/\\kappa$ and capacitor 2's rises to $\\kappa U_0$, so capacitor 2 stores $\\kappa^2$ times as much. A factor of only $\\kappa$ counts just one of the two changes, and capacitor 1 cannot be ahead because its energy went down while capacitor 2's went up.`
          }
        ]
      }
    },
    {
      id: 'cap6-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- A dielectric multiplies capacitance by $\\kappa \\geq 1$: $C = \\kappa\\varepsilon_0 A/d$.
- It works by polarizing: induced surface charges create an opposing field, weakening the net field by $\\kappa$.
- **Isolated:** $Q$ same; $\\Delta V$, $E$, and $U$ all divide by $\\kappa$.
- **Connected:** $\\Delta V$ and $E$ same; $Q$ and $U$ multiply by $\\kappa$.
      `
    }
  ]
}
