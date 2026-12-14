export const lessonData = {
  topicSlug: 'act-science-background-knowledge-thirty-plus-act',
  sections: [
    {
      id: 'sbkt2-particles',
      type: 'text' as const,
      content: `# Science Background Knowledge: 30+

**Part 2 of 3 — Chemistry: Particles, Density and Hidden Mass**

Reminder: atomic number = protons; mass number = protons + neutrons; charge = protons − electrons.

### Same element, isotope or ion

Sort a particle table with three questions, in this order:
1. **Same number of protons?** Only then are two particles the same element. Electrons and mass numbers never decide the element.
2. **Same element, different neutrons?** Those are **isotopes**.
3. **Electrons different from protons?** That particle is an **ion**.

**Worked example.**

| Particle | Protons | Neutrons | Electrons |
|---|---|---|---|
| A | 20 | 20 | 18 |
| B | 20 | 22 | 20 |
| C | 18 | 22 | 18 |

*Which two are the same element, and which of them is an ion?* A and B share 20 protons. A has 18 electrons, a charge of +2, so A is the ion. The traps: C shares A's electron count and B's mass number (40), but it has 18 protons, so it is a different element.

### Density belongs to the material

Cutting, crushing or reshaping a solid changes its mass and volume **together**, so density stays the same. So:
- A piece of a material sinks or floats just like the whole object.
- Two samples are the same material only if mass ÷ volume matches. Equal masses or equal sizes prove nothing.

**Worked example.** A ring has a mass of 42 g. Dropped into a cylinder, it raises the water level from 20.0 mL to 24.0 mL. *What is its density?*

The volume is the **rise**, 4.0 mL, so the density is 42 ÷ 4 = **10.5 g/mL**. The trap divides by the final reading, 24.0 mL, and gets 1.75 g/mL.`,
    },
    {
      id: 'sbkt2-q1',
      type: 'quiz' as const,
      question: `A table lists the particles in five atoms or ions.

| Particle | Protons | Neutrons | Electrons |
|---|---|---|---|
| J | 12 | 12 | 12 |
| K | 12 | 12 | 10 |
| L | 11 | 12 | 10 |
| M | 12 | 14 | 12 |
| N | 13 | 11 | 12 |

Which particle is an ion of the same element as particle J?`,
      options: [`Particle K`, `Particle L`, `Particle M`, `Particle N`],
      correctAnswer: 0,
      explanation: `An ion of J's element must have J's 12 protons and a different number of electrons, which fits only K (12 protons, 10 electrons, charge +2). M has 12 protons but is neutral, so it is an isotope of J, not an ion. N shares J's electron count and mass number (24), and L is an ion, but both have a different number of protons, so they are other elements.`,
    },
    {
      id: 'sbkt2-q2',
      type: 'quiz' as const,
      question: `A student measured five solid metal samples.

| Sample | Mass (g) | Volume (cm³) |
|---|---|---|
| P | 36 | 12 |
| Q | 36 | 9 |
| R | 60 | 20 |
| S | 60 | 24 |
| T | 42 | 12 |

Based on the table, which two samples could be pieces of the same metal?`,
      options: [`P and Q`, `P and T`, `R and S`, `P and R`],
      correctAnswer: 3,
      explanation: `Pieces of one metal share a density, and only P (36 ÷ 12 = 3.0 g/cm³) and R (60 ÷ 20 = 3.0 g/cm³) match. P and Q, and R and S, are pairs with equal masses but densities of 3.0 and 4.0, and 3.0 and 2.5. P and T have equal volumes, but T's density is 3.5 g/cm³.`,
    },
    {
      id: 'sbkt2-mass',
      type: 'text' as const,
      content: `### Conservation of mass: what the balance can see

A reaction only rearranges atoms, so the total mass of everything involved never changes. A balance, though, weighs only what stays on it.
- **Sealed container**: the reading does not change, even if a gas forms.
- **Open container, gas given off**: the reading **falls** by the mass of gas that escapes.
- **Open container, gas from the air joins a solid** (rusting, burning metal): the reading **rises** by the mass of gas taken in.

**Worked example.** A student heats 6.4 g of copper in an open dish until it all turns black. The product has a mass of 8.0 g, and the student says mass was created. *Is the claim correct?*

No. Copper combined with **1.6 g of oxygen** from the air. The law covers copper plus oxygen, not the solid alone. The trap: a mass change in an open dish looks like a broken law.

### Phase changes hold the temperature

While a pure substance melts or boils, the heat added goes into the change, so the temperature stays flat.
- A **stronger heater**: the same flat temperature, a **shorter** flat stretch.
- **More substance**: the same flat temperature, a **longer** flat stretch.
- The flat temperature itself changes only with pressure or impurities. At high altitude, where pressure is lower, water boils below 100°C.

**Worked example.** Ice on a hot plate stays at 0°C for 8 minutes while it melts. *With the hot plate turned up, what changes?*

The ice still melts at **0°C**, but the flat stretch is **shorter** because heat arrives faster. The trap answer, "it melts at a higher temperature", assumes more heat must always mean a higher temperature.`,
    },
    {
      id: 'sbkt2-q3',
      type: 'quiz' as const,
      question: `In Trial 1, a student put water and an antacid tablet in an open beaker on a balance. The tablet fizzed as it released a gas, and the reading fell from 152.0 g to 150.8 g. In Trial 2, the student put the same amounts in a rigid plastic bottle, holding the tablet in a small cup above the water. The cap was screwed on tightly, and the bottle was tipped to drop the tablet in. Before tipping, the reading was 153.0 g.

After the fizzing stopped in Trial 2, the reading was most likely:`,
      options: [`150.8 g`, `151.8 g`, `153.0 g`, `154.2 g`],
      correctAnswer: 2,
      explanation: `The sealed bottle kept all the atoms, including the 1.2 g of gas that escaped in Trial 1, so the reading stayed at 153.0 g. 151.8 g subtracts the escaped gas again, as if it could leave a sealed bottle. 154.2 g adds the gas as if forming it created extra mass, and 150.8 g copies the final reading of Trial 1.`,
    },
    {
      id: 'sbkt2-q4',
      type: 'quiz' as const,
      question: `A beaker of 100 g of crushed ice at −10°C was heated on a hot plate at a steady rate. The temperature rose to 0°C, stayed at 0°C for 6 minutes, and then rose again. The experiment was repeated with 200 g of crushed ice at −10°C and the same hot plate setting.

Compared with the first trial, the flat part of the second trial's temperature graph would most likely:`,
      options: [
        `stay at 0°C and last longer than 6 minutes`,
        `stay at 0°C and last for about 6 minutes`,
        `occur above 0°C and last about 6 minutes`,
        `occur above 0°C and last longer than 6 minutes`,
      ],
      correctAnswer: 0,
      explanation: `Ice melts at 0°C however much of it there is, but twice the ice needs about twice the heat to melt, so at the same heating rate the flat part lasts longer. "About 6 minutes" ignores that more substance takes more heat. Both options above 0°C assume that a larger amount changes the melting point, which only pressure or impurities can do.`,
    },
  ],
}
