export const lessonData = {
  topicSlug: 'act-science-math-units-thirty-plus-act',
  sections: [
    {
      id: 'smut1-ratios',
      type: 'text' as const,
      content: `# Science Math & Units: 30+

**Part 1 of 3 — Powers of Ten and Chained Conversions**

Reminder: compare exponents first; front numbers only break ties.

### Ratios in scientific notation

"How many times as large" is a division: divide the front numbers, then subtract the exponents (top minus bottom). Two twists catch strong students.
- **Front ratio below 1.** 2 ÷ 5 = 0.4, so $0.4 \\times 10^{3}$ is 400, not 4,000.
- **Negative exponents.** -5 - (-8) = +3. Subtracting a negative adds.

### Prefixes as powers of ten

| Prefix | Power of ten |
|---|---|
| kilo (k) | $10^{3}$ |
| centi (c) | $10^{-2}$ |
| milli (m) | $10^{-3}$ |
| micro (μ) | $10^{-6}$ |
| nano (n) | $10^{-9}$ |

To write 480 nm in meters, replace the "n" with $10^{-9}$: $480 \\times 10^{-9}$ m. Then tidy the front number: 480 = $4.8 \\times 10^{2}$, so the length is $4.8 \\times 10^{-7}$ m.

### Worked example

| Object | Width (m) |
|---|---|
| Pollen grain | $2.5 \\times 10^{-5}$ |
| Bacterium | $1 \\times 10^{-6}$ |

*A particle is 40 nm wide. The pollen grain is how many times as wide as the particle?*

1. Convert: 40 nm = $40 \\times 10^{-9}$ m = $4 \\times 10^{-8}$ m.
2. Front numbers: 2.5 ÷ 4 = 0.625.
3. Exponents: -5 - (-8) = 3, so $10^{3}$.
4. 0.625 × 1,000 = **625 times**.

### The trap

Writing 40 nm as $4 \\times 10^{-9}$ m drops a factor of ten and gives 6,250. Dividing the particle by the pollen grain gives 0.0016, the answer to the opposite question. Estimate the size before choosing: $10^{-5}$ against $10^{-8}$ is about a thousand, and the front ratio is a bit under 1, so the answer must be in the hundreds.`,
    },
    {
      id: 'smut1-q1',
      type: 'quiz' as const,
      question: `A biology class listed the typical widths of three objects.

| Object | Width (m) |
|---|---|
| Fine wool fiber | $2 \\times 10^{-5}$ |
| Red blood cell | $8 \\times 10^{-6}$ |
| Virus | $5 \\times 10^{-8}$ |

Based on the table, the wool fiber is how many times as wide as the virus?`,
      options: [`0.0025`, `0.4`, `400`, `2,500`],
      correctAnswer: 2,
      explanation: `Divide the front numbers, 2 ÷ 5 = 0.4, and subtract the exponents, -5 - (-8) = 3, so the ratio is 0.4 × 1,000 = 400. The value 2,500 divides the front numbers upside down (5 ÷ 2) while keeping 10³. The value 0.0025 divides the virus by the fiber, and 0.4 ignores the powers of ten.`,
    },
    {
      id: 'smut1-q2',
      type: 'quiz' as const,
      question: `A lab filter has pores 0.2 μm wide (1 μm = $10^{-6}$ m). A particle passes through the filter only if its diameter is smaller than the pore width.

| Particle | Diameter (m) |
|---|---|
| A | $5 \\times 10^{-6}$ |
| B | $8 \\times 10^{-8}$ |
| C | $3 \\times 10^{-7}$ |
| D | $1 \\times 10^{-8}$ |

Based on the table, which particles would pass through the filter?`,
      options: [`Particles B and D only`, `Particle D only`, `Particles B, C and D only`, `All four particles`],
      correctAnswer: 0,
      explanation: `Convert the pore width: 0.2 μm = 0.2 × 10⁻⁶ m = 2 × 10⁻⁷ m. Particle B (8 × 10⁻⁸ m, which is 0.8 × 10⁻⁷ m) and Particle D are smaller, while Particles A and C are larger. Choosing D only comes from writing the pore width as 2 × 10⁻⁸ m, moving the decimal point the wrong way, and choosing B, C and D comes from writing it as 2 × 10⁻⁶ m. All four would pass only if 0.2 μm were read as 0.2 m.`,
    },
    {
      id: 'smut1-chains',
      type: 'text' as const,
      content: `### Chained conversions

A rate such as mL/s has two units. Convert each one separately, top and bottom, and decide the direction of each. Write the value as a fraction and multiply by factors equal to 1, arranged so the unwanted units cancel:

1.5 mL/s × 3,600 s/h × (1 L ÷ 1,000 mL) = 5.4 L/h.

Facts worth knowing cold:
- 1 h = 3,600 s, and 1 day = 1,440 min.
- 1 cm³ = 1 mL.
- km/h to m/s: divide by 3.6.
- Squared and cubed units: since 1 m = 100 cm, 1 m² = 10,000 cm² and 1 m³ = 1,000,000 cm³.

### Worked example

*A leaf takes in carbon dioxide at a steady 0.4 mg per minute. How many grams does it take in during one full day?*

1. Time: 1 day = 24 × 60 = 1,440 min.
2. Amount: 0.4 × 1,440 = 576 mg (1,440 × 4 = 5,760, then divide by 10).
3. Mass unit: milligrams to grams is small to big, so divide by 1,000: **0.576 g**.

### Rates used backward

*How long does a tube take to collect 2 L at 40 mL/min?* Make the units match before dividing: 2 L = 2,000 mL, and 2,000 ÷ 40 = 50 min. Then convert the answer if the choices are in hours.

### The trap

Converting only one of the two units. In the leaf example, 0.4 × 60 = 24 mg is one hour, not one day, and 576 with no mass conversion labels milligrams as grams. For squared or cubed units, square or cube the factor too: 1 g/cm³ becomes 1,000 kg/m³, because the mass divides by 1,000 while the volume unit is 1,000,000 times larger.`,
    },
    {
      id: 'smut1-q3',
      type: 'quiz' as const,
      question: `In a hydroponics experiment, a pump adds nutrient solution to a tank at a steady 250 mL per minute. The tank needs 30 L of solution.

How long will the pump take to add the 30 L?`,
      options: [`0.12 h`, `0.2 h`, `2 h`, `120 h`],
      correctAnswer: 2,
      explanation: `Match the units first: 30 L = 30,000 mL, and 30,000 ÷ 250 = 120 min, which is 120 ÷ 60 = 2 h. The value 120 h stops at minutes and relabels them as hours. The value 0.12 h divides 30 by 250 without converting liters to milliliters, and 0.2 h uses 100 mL per liter instead of 1,000.`,
    },
    {
      id: 'smut1-q4',
      type: 'quiz' as const,
      question: `A passage reports that a sample of seawater has a density of 1.03 g/cm³. There are 1,000 g in 1 kg, and 1 m = 100 cm.

What is the density of the seawater in kg/m³?`,
      options: [`1,030,000 kg/m³`, `1,030 kg/m³`, `103 kg/m³`, `0.00103 kg/m³`],
      correctAnswer: 1,
      explanation: `One cubic meter is 100 × 100 × 100 = 1,000,000 cm³, so the mass in 1 m³ is 1.03 × 1,000,000 = 1,030,000 g, which is 1,030,000 ÷ 1,000 = 1,030 kg. The value 1,030,000 converts the volume but leaves the mass in grams, and 0.00103 converts the grams but not the volume. The value 103 multiplies by 100 as if the unit were not cubed and skips the mass conversion.`,
    },
  ],
}
