export const actSciMathPart1Data = {
  topicSlug: 'act-science-math-units-act',
  sections: [
    {
      id: 'smu1-units',
      type: 'text' as const,
      content: `# Science Math & Units

**Part 1 of 3 — Units, Prefixes and Scientific Notation**

ACT Science (the optional section of the Enhanced ACT: 40 questions in 40 minutes) allows **no calculator**, so every number is built for mental math. Most wrong answers come from units, not from arithmetic.

### Read the unit first

Every column header and axis label carries a unit in parentheses. Before you answer, compare the unit in the **question** with the unit in the **figure**. If they differ, convert.

### Metric prefixes

| Prefix | Meaning | Example |
|---|---|---|
| kilo (k) | 1,000 | 1 km = 1,000 m |
| centi (c) | one hundredth | 100 cm = 1 m |
| milli (m) | one thousandth | 1,000 mg = 1 g |
| micro (μ) | one millionth | 1,000 μm = 1 mm |

Time: 60 s = 1 min and 60 min = 1 h.

**Big unit to small unit: multiply. Small unit to big unit: divide.** Sense check: a length in centimeters always has a bigger number than the same length in meters.

### Worked example

| Wire | Length (cm) | Mass (g) |
|---|---|---|
| A | 40 | 0.9 |
| B | 120 | 2.5 |
| C | 250 | 5.2 |
| D | 400 | 8.4 |

Which wire is longer than 2 m and has a mass of less than 6,000 mg?

1. Convert the question's numbers into the table's units. 2 m × 100 = **200 cm**. 6,000 mg ÷ 1,000 = **6 g**.
2. Longer than 200 cm: Wires C and D.
3. Mass under 6 g: of those two, only Wire C (5.2 g).

The answer is **Wire C**.

### The trap

Converting the wrong way gives 2 m = 0.02 cm, and then every wire looks long enough. Ask whether the number should get bigger or smaller before you move the decimal point. Differences work the same way: subtract first in the table's unit, then convert the result once.`,
    },
    {
      id: 'smu1-q1',
      type: 'quiz' as const,
      question: `The table gives the body length of four insects collected in a field.

| Insect | Body length (mm) |
|---|---|
| Ant | 4 |
| Beetle | 18 |
| Moth | 32 |
| Dragonfly | 75 |

Based on the table, the dragonfly's body was how much longer than the beetle's body?`,
      options: [`5.7 cm`, `9.3 cm`, `57 cm`, `570 cm`],
      correctAnswer: 0,
      explanation: `Subtract in the table's unit: 75 - 18 = 57 mm. A centimeter is the bigger unit, so divide by 10 to get 5.7 cm. Answering 57 cm changes the unit name without converting, and 570 cm multiplies by 10 when it should divide. The value 9.3 cm adds the two lengths.`,
    },
    {
      id: 'smu1-q2',
      type: 'quiz' as const,
      question: `A student measured the thickness of four fibers under a microscope.

| Fiber | Thickness (μm) |
|---|---|
| P | 140 |
| Q | 95 |
| R | 12 |
| S | 20 |

Which fiber has a thickness closest to 0.1 mm?`,
      options: [`Fiber P`, `Fiber Q`, `Fiber R`, `Fiber S`],
      correctAnswer: 1,
      explanation: `There are 1,000 μm in 1 mm, so 0.1 mm = 100 μm, and Fiber Q at 95 μm is closest. Fiber R comes from treating 1 mm as 100 μm, which makes 0.1 mm look like 10 μm. Fiber P comes from picking the largest value after converting with too many zeros.`,
    },
    {
      id: 'smu1-scinot',
      type: 'text' as const,
      content: `### Scientific notation in data

Very large and very small measurements are written as a number times a power of ten.

- $3 \\times 10^{4}$ = 30,000 (decimal point moves 4 places right)
- $3 \\times 10^{-4}$ = 0.0003 (decimal point moves 4 places left)

**To compare, read the exponent first.** The larger exponent is the larger value, whatever the front numbers are. Compare front numbers only when the exponents match. With negative exponents, $10^{-3}$ is larger than $10^{-6}$.

**To find "how many times as large,"** divide the front numbers and subtract the exponents.

### Worked example

| Object | Diameter (m) |
|---|---|
| Bacterium | $2 \\times 10^{-6}$ |
| Red blood cell | $8 \\times 10^{-6}$ |
| Egg cell | $1 \\times 10^{-4}$ |
| Virus | $1 \\times 10^{-7}$ |

The diameter of the egg cell is how many times the diameter of the bacterium?

1. Front numbers: 1 ÷ 2 = 0.5.
2. Exponents: -4 - (-6) = 2, so $10^{2}$ = 100.
3. 0.5 × 100 = **50 times**.

Which object is smallest? The virus: -7 is the lowest exponent. A student who looks only at front numbers cannot separate the virus from the egg cell, which is 1,000 times wider.

### Estimating and rounding

When the answer choices are far apart, round before you calculate.

- 19.6 × 5.1 is about 20 × 5 = 100.
- 412 ÷ 7.9 is about 400 ÷ 8 = 50.

Round to numbers that multiply or divide cleanly, then pick the closest choice. Stems that say "closest to" or "approximately" are asking for exactly this.

### The trap

Rounding one number so far that the answer shifts to a different choice. Rounding 2.9 down to 2 changes a product by a third. Round to the **nearest** easy number.`,
    },
    {
      id: 'smu1-q3',
      type: 'quiz' as const,
      question: `Water samples from four sites were tested for bacteria.

| Site | Bacteria per mL |
|---|---|
| Pond | $4 \\times 10^{5}$ |
| River | $9 \\times 10^{3}$ |
| Lake | $2 \\times 10^{4}$ |
| Well | $6 \\times 10^{2}$ |

According to the table, the number of bacteria per mL in the pond sample was how many times the number in the lake sample?`,
      options: [`2`, `10`, `20`, `200`],
      correctAnswer: 2,
      explanation: `Divide the front numbers, 4 ÷ 2 = 2, and subtract the exponents, 5 - 4 = 1, so the ratio is 2 × 10 = 20. Answering 2 uses the front numbers and ignores the powers of ten. Answering 10 uses the powers of ten and ignores the front numbers.`,
    },
    {
      id: 'smu1-q4',
      type: 'quiz' as const,
      question: `In an echo experiment, a sound pulse traveled through air at 343 m/s for 2.9 s before it reached a detector. Distance equals speed multiplied by time. The distance the pulse traveled is closest to which of the following?`,
      options: [`120 m`, `350 m`, `690 m`, `1,000 m`],
      correctAnswer: 3,
      explanation: `Round to easy numbers: about 340 × 3 = 1,020 m, so 1,000 m is closest. The value 690 m comes from rounding 2.9 s down to 2 s, which is not the nearest easy number. The value 120 m divides the speed by the time, and 350 m adds the two numbers.`,
    },
  ],
}
