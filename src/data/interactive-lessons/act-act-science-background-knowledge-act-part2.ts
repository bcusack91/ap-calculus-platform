export const actSciKnowledgePart2Data = {
  topicSlug: 'act-science-background-knowledge-act',
  sections: [
    {
      id: 'sbk2-atoms',
      type: 'text' as const,
      content: `# Science Background Knowledge

**Part 2 of 3 — Chemistry**

### Atoms

| Particle | Charge | Where |
|---|---|---|
| **Proton** | +1 | in the nucleus |
| **Neutron** | 0 | in the nucleus |
| **Electron** | −1 | around the nucleus |

- **Atomic number** = number of protons. It decides which element the atom is.
- **Mass number** = protons + neutrons.
- A neutral atom has equal numbers of electrons and protons. An **ion** has gained electrons (negative charge) or lost them (positive charge). Charge = protons − electrons.
- **Isotopes** are atoms of the same element with different numbers of neutrons.

### The pH scale

The scale runs from 0 to 14. Below 7 is an **acid** (lemon juice, vinegar). Exactly 7 is **neutral** (pure water). Above 7 is a **base** (baking soda, ammonia).

- The **lower** the pH, the more acidic the solution.
- Each step of 1 is a factor of **10**: pH 3 is 10 times as acidic as pH 4 and 100 times as acidic as pH 5.
- Adding a base to an acid **neutralizes** it and moves the pH toward 7.

### Worked example

| Particle | Protons | Neutrons | Electrons |
|---|---|---|---|
| X | 17 | 18 | 18 |
| Y | 17 | 20 | 17 |

*Which statement about X and Y is correct?*

1. **Same element?** Both have 17 protons, so yes.
2. **Charge**: X has 17 − 18 = −1, so X is a negative ion. Y has 17 − 17 = 0, so Y is neutral.
3. **Mass number**: X is 17 + 18 = 35. Y is 17 + 20 = 37.
4. **Answer**: the same element, different masses, and only X is charged.

### The trap

Two things run backwards. A **low** pH means **strongly** acidic, and gaining electrons makes an ion **negative**. Also, the mass number is not the number of neutrons.`,
    },
    {
      id: 'sbk2-q1',
      type: 'quiz' as const,
      question: `A chemistry reference table lists the particles in four atoms or ions.

| Particle | Protons | Neutrons | Electrons |
|---|---|---|---|
| W | 11 | 12 | 10 |
| X | 12 | 12 | 12 |
| Y | 9 | 10 | 10 |
| Z | 10 | 10 | 10 |

According to the table, the charge on particle W is:`,
      options: [`−1`, `0`, `+1`, `+11`],
      correctAnswer: 2,
      explanation: `Charge is protons minus electrons: 11 − 10 = +1, since W has one more positive proton than negative electrons. Choosing −1 treats the missing electron as a negative charge on the particle, the reverse of what losing an electron does. A charge of 0 would need 11 electrons, and +11 counts the protons and ignores the electrons.`,
    },
    {
      id: 'sbk2-q2',
      type: 'quiz' as const,
      question: `Rainwater was collected at three sites and its pH was measured.

| Site | pH of rainwater |
|---|---|
| 1 | 5.6 |
| 2 | 4.6 |
| 3 | 6.6 |

Compared with the rainwater at Site 1, the rainwater at Site 2 is:`,
      options: [`one-tenth as acidic`, `10 times as acidic`, `twice as acidic`, `half as acidic`],
      correctAnswer: 1,
      explanation: `Site 2 has the lower pH, so it is more acidic, and a difference of exactly 1 pH unit is a factor of 10. "One-tenth as acidic" uses the right factor in the wrong direction, as if a lower pH meant less acid. "Twice" and "half" treat one pH unit as a small step when each unit is a tenfold change.`,
    },
    {
      id: 'sbk2-matter',
      type: 'text' as const,
      content: `### States of matter and phase changes

Particles are packed and vibrating in place in a **solid**, close but sliding past each other in a **liquid**, and far apart and fast in a **gas**.

- **Melting** (solid to liquid) and **vaporization** (liquid to gas) take in heat. **Freezing** and **condensation** (gas to liquid) give off heat.
- **During a phase change the temperature stays constant**, so a heating graph has a flat stretch at the melting point and another at the boiling point. Water: 0°C and 100°C.

### Density

**density = mass ÷ volume**. Water is 1.0 g/mL. An object sinks in a liquid if it is denser than the liquid and floats if it is less dense. Density belongs to the material: a small piece has the same density as a large one.

### Reactions and conservation of mass

A **chemical change** makes new substances. A **physical change** such as melting or dissolving does not.

**Conservation of mass**: a reaction only rearranges atoms, so the total mass of the reactants equals the total mass of the products. If the mass on a balance changed, a gas entered or left.

Reactions and dissolving go faster with higher temperature, higher concentration or more surface area (smaller pieces).

### Worked example

A solid is heated at a steady rate. Its temperature rises from 20°C to 60°C in the first 4 minutes, stays at 60°C from minute 4 to minute 9, then rises again. *What is happening between minutes 4 and 9?*

1. **Data**: heat is still going in, but the temperature is flat.
2. **Fact**: temperature stays constant during a phase change.
3. **Answer**: the solid is melting, and 60°C is its melting point.

### The trap

A flat stretch does not mean the heating stopped, and a mass that "changed" in an open container does not break conservation of mass.`,
    },
    {
      id: 'sbk2-q3',
      type: 'quiz' as const,
      question: `A student measured the mass and volume of four solid plastic blocks and then placed each block in a tank of pure water.

| Block | Mass (g) | Volume (cm³) |
|---|---|---|
| A | 30 | 40 |
| B | 60 | 50 |
| C | 45 | 50 |
| D | 80 | 100 |

Which of the blocks sank?`,
      options: [`D only`, `B and D only`, `A and C only`, `B only`],
      correctAnswer: 3,
      explanation: `A block sinks if its density is greater than that of water, 1.0 g/cm³, which means its mass in grams is greater than its volume in cubic centimeters. Only B (60 ÷ 50 = 1.2 g/cm³) qualifies. D has the greatest mass but a density of only 0.8 g/cm³, so choosing D judges by mass alone. A and C are the two least massive blocks, and both float.`,
    },
    {
      id: 'sbk2-q4',
      type: 'quiz' as const,
      question: `A student placed 12 g of magnesium ribbon in a crucible and heated it in air until all of it had reacted with oxygen. The white powder left in the crucible, magnesium oxide, had a mass of 20 g. No solid was lost from the crucible.

What mass of oxygen combined with the magnesium?`,
      options: [`8 g`, `12 g`, `20 g`, `32 g`],
      correctAnswer: 0,
      explanation: `Mass is conserved, so magnesium plus oxygen equals magnesium oxide: 12 g + oxygen = 20 g, giving 8 g of oxygen. An answer of 32 g adds the two given masses instead of subtracting. 12 g and 20 g simply repeat the masses of the magnesium and of the product.`,
    },
  ],
}
