export const physics2CapacitancePart5Data = {
  topicSlug: 'capacitance',
  sections: [
    {
      id: 'cap5-intro',
      type: 'text' as const,
      content: `
# Capacitors in Parallel

**Part 5 of 7: Shared Potential Difference, Charges Add**

Capacitors are in **parallel** when each one is connected directly across the same two points, so each has its own path between those points.

## Same Potential Difference

Both plates on the left are joined by wire, and so are both plates on the right. A wire is an equipotential (in electrostatics no field exists along it), so every capacitor in parallel has the **same potential difference**, equal to whatever is across the group.

## Charges Add

Each capacitor takes its own charge $Q_i = C_i \\Delta V$. The charge the battery moves is the total:

$$Q = Q_1 + Q_2 = C_1\\Delta V + C_2\\Delta V = (C_1 + C_2)\\Delta V$$

So the equivalent capacitance is simply the sum:

$$C_{\\text{eq}} = C_1 + C_2 + \\cdots$$

## Features of the Parallel Rule

- $C_{\\text{eq}}$ is **larger than the largest** capacitor. Adding a capacitor in parallel always raises the total.
- The **larger** capacitor holds the **larger** charge and stores more energy, since $\\Delta V$ is the same for both.
- **Why it adds:** two parallel-plate capacitors side by side act like one capacitor with the plate areas combined. More area means more capacitance.

## The Flip, Side by Side

| | Series | Parallel |
|---|---|---|
| Same for each | $Q$ | $\\Delta V$ |
| Shared (adds up) | $\\Delta V$ | $Q$ |
| Capacitors | $1/C_{\\text{eq}} = \\sum 1/C_i$ | $C_{\\text{eq}} = \\sum C_i$ |
| Resistors | $R_{\\text{eq}} = \\sum R_i$ | $1/R_{\\text{eq}} = \\sum 1/R_i$ |
      `
    },
    {
      id: 'cap5-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: Parallel Basics**
      `,
      exercise: {
        questions: [
          {
            question: `A $4.0\\,\\mu\\text{F}$ and a $6.0\\,\\mu\\text{F}$ capacitor are in parallel. What is the equivalent capacitance?`,
            options: [`$10\\,\\mu\\text{F}$`, `$2.4\\,\\mu\\text{F}$`, `$5.0\\,\\mu\\text{F}$`, `$24\\,\\mu\\text{F}$`],
            correctAnswer: 0,
            explanation: `Parallel capacitances add: $4.0 + 6.0 = 10\\,\\mu\\text{F}$. Product over sum ($2.4\\,\\mu\\text{F}$) is the series rule, $5.0$ is the average, and $24$ is the product.`
          },
          {
            question: `The two capacitors from the last question are connected across a $3.0\\,\\text{V}$ battery. What charge does the $6.0\\,\\mu\\text{F}$ capacitor hold?`,
            options: [`$18\\,\\mu\\text{C}$`, `$12\\,\\mu\\text{C}$`, `$30\\,\\mu\\text{C}$`, `$7.2\\,\\mu\\text{C}$`],
            correctAnswer: 0,
            explanation: `In parallel each capacitor has the full $3.0\\,\\text{V}$, so $Q = (6.0)(3.0) = 18\\,\\mu\\text{C}$. The value $12\\,\\mu\\text{C}$ belongs to the $4.0\\,\\mu\\text{F}$ capacitor, $30\\,\\mu\\text{C}$ is the total for both, and $7.2\\,\\mu\\text{C}$ uses the series value of $2.4\\,\\mu\\text{F}$.`
          }
        ]
      }
    },
    {
      id: 'cap5-combo',
      type: 'text' as const,
      content: `
## Combination Networks

Real circuits mix the two. Use the same strategy you use for resistor networks:

1. **Collapse** the network from the inside out: combine any group that is clearly in parallel (same two endpoints) or clearly in series (one path, no junction between).
2. Find the **total charge** from $Q = C_{\\text{eq}}\\Delta V$.
3. **Expand** back out: a series group passes the same $Q$ to each part; a parallel group gives the same $\\Delta V$ to each part.

## Worked Example: Try It First

In the figure, $C_1 = 2.0\\,\\mu\\text{F}$ and $C_2 = 4.0\\,\\mu\\text{F}$ are in parallel, and that pair is in series with $C_3 = 3.0\\,\\mu\\text{F}$ across a $9.0\\,\\text{V}$ battery.

**(a)** Find the equivalent capacitance of the network.

**(b)** Find the charge on $C_3$ and the potential difference across it.

**(c)** Find the charge on $C_1$ and on $C_2$.

<details>
<summary><b>Solution (a)</b></summary>

Parallel pair: $C_{12} = 2.0 + 4.0 = 6.0\\,\\mu\\text{F}$. In series with $C_3$: $C_{\\text{eq}} = \\dfrac{(6.0)(3.0)}{6.0 + 3.0} = 2.0\\,\\mu\\text{F}$.
</details>

<details>
<summary><b>Solution (b)</b></summary>

$Q = C_{\\text{eq}}\\Delta V = (2.0)(9.0) = 18\\,\\mu\\text{C}$. $C_3$ is in series with the pair, so it carries all of it: $Q_3 = 18\\,\\mu\\text{C}$ and $\\Delta V_3 = 18/3.0 = 6.0\\,\\text{V}$.
</details>

<details>
<summary><b>Solution (c)</b></summary>

The pair has $9.0 - 6.0 = 3.0\\,\\text{V}$ across it (check: $18\\,\\mu\\text{C} / 6.0\\,\\mu\\text{F} = 3.0\\,\\text{V}$). Then $Q_1 = (2.0)(3.0) = 6.0\\,\\mu\\text{C}$ and $Q_2 = (4.0)(3.0) = 12\\,\\mu\\text{C}$, which add to $18\\,\\mu\\text{C}$.
</details>
      `,
      figure: {
        svg: '<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" stroke-width="2" fill="none"><polyline points="40,100 40,40 105,40"/><line x1="115" y1="40" x2="240" y2="40"/><polyline points="190,40 190,110 240,110"/><polyline points="250,110 300,110 300,40"/><line x1="250" y1="40" x2="300" y2="40"/><polyline points="300,40 330,40 330,180 40,180 40,116"/></g><g stroke="currentColor" stroke-width="3"><line x1="22" y1="100" x2="58" y2="100"/><line x1="31" y1="116" x2="49" y2="116"/></g><g class="fig-accent" stroke="currentColor" stroke-width="3.5"><line x1="105" y1="24" x2="105" y2="56"/><line x1="115" y1="24" x2="115" y2="56"/><line x1="240" y1="24" x2="240" y2="56"/><line x1="250" y1="24" x2="250" y2="56"/><line x1="240" y1="94" x2="240" y2="126"/><line x1="250" y1="94" x2="250" y2="126"/></g><g fill="currentColor"><circle cx="190" cy="40" r="3.5"/><circle cx="300" cy="40" r="3.5"/></g><g fill="currentColor" font-size="13"><text x="80" y="16">C₃ = 3.0 μF</text><text x="214" y="16">C₁ = 2.0 μF</text><text x="214" y="146">C₂ = 4.0 μF</text><text x="62" y="113">9.0 V</text><text x="26" y="94" font-size="12">+</text></g></svg>',
        alt: 'Circuit diagram: a 9.0 V battery on the left side of the loop, positive terminal on top. The top wire runs through capacitor C3 = 3.0 μF, then reaches a junction that splits into two branches: an upper branch through C1 = 2.0 μF and a lower branch through C2 = 4.0 μF. The branches rejoin at a second junction, and the wire returns down the right side and along the bottom to the battery.',
        caption: 'Figure 1. $C_1$ and $C_2$ in parallel, with the pair in series with $C_3$.',
        size: 'md'
      }
    },
    {
      id: 'cap5-input',
      type: 'input-boxes' as const,
      content: `
**Your Turn**

A $6.0\\,\\mu\\text{F}$ and a $3.0\\,\\mu\\text{F}$ capacitor are in series with each other. That series pair is connected in parallel with a $4.0\\,\\mu\\text{F}$ capacitor, and the whole network is across a $12\\,\\text{V}$ battery.

1) Equivalent capacitance of the network, in $\\mu\\text{F}$:

2) Charge on the $4.0\\,\\mu\\text{F}$ capacitor, in $\\mu\\text{C}$:

3) Charge on the $3.0\\,\\mu\\text{F}$ capacitor, in $\\mu\\text{C}$:

4) Potential difference across the $3.0\\,\\mu\\text{F}$ capacitor, in volts:
      `,
      exercise: {
        boxes: 4,
        correctAnswers: ['6', '48', '24', '8'],
        hint1: `Series pair first: $(6.0)(3.0)/(6.0 + 3.0) = 2.0\\,\\mu\\text{F}$. Then add the parallel $4.0\\,\\mu\\text{F}$.`,
        hint2: `Each parallel branch has the full $12\\,\\text{V}$ across it.`,
        hint3: `The series branch acts like $2.0\\,\\mu\\text{F}$ across $12\\,\\text{V}$, and both of its capacitors carry that branch's charge.`,
        explanation: `1) $2.0 + 4.0 = 6.0\\,\\mu\\text{F}$. 2) $(4.0)(12) = 48\\,\\mu\\text{C}$. 3) The series branch holds $(2.0)(12) = 24\\,\\mu\\text{C}$ on each of its capacitors. 4) $24/3.0 = 8.0\\,\\text{V}$ (and $24/6.0 = 4.0\\,\\text{V}$ on the other, adding to $12\\,\\text{V}$).`
      }
    },
    {
      id: 'cap5-exit',
      type: 'multiple-choice' as const,
      content: `
**Part 5 Exit Check**
      `,
      exercise: {
        questions: [
          {
            question: `A capacitor is connected across a battery. A second, identical capacitor is then connected in parallel with it. What happens to the total charge the battery has moved?`,
            options: [`It doubles`, `It halves`, `It stays the same`, `It quadruples`],
            correctAnswer: 0,
            explanation: `$C_{\\text{eq}}$ doubles, and with $\\Delta V$ fixed, $Q = C_{\\text{eq}}\\Delta V$ doubles: each capacitor holds the original charge. Halving would follow from a series connection, and quadrupling squares a factor that enters only once.`
          },
          {
            question: `Which arrangement of three identical capacitors, each of capacitance $C$, has the largest equivalent capacitance?`,
            options: [
              `All three in parallel`,
              `All three in series`,
              `Two in series, with the third in parallel to that pair`,
              `Two in parallel, with the third in series with that pair`
            ],
            correctAnswer: 0,
            explanation: `All parallel gives $3C$. Two in series, third in parallel, gives $C/2 + C = 1.5C$. Two in parallel, third in series, gives $(2C)(C)/(3C) = \\tfrac{2}{3}C$. All series gives $C/3$, the smallest.`
          }
        ]
      }
    },
    {
      id: 'cap5-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- Parallel capacitors share the **same potential difference**, and their charges add.
- $C_{\\text{eq}} = C_1 + C_2 + \\cdots$, larger than the largest capacitor.
- The capacitor rules are the reverse of the resistor rules.
- For a network: collapse, find the total charge, then expand (series parts share $Q$, parallel parts share $\\Delta V$).
      `
    }
  ]
}
