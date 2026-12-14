export const lessonData = {
  topicSlug: 'act-science-math-units-foundations-act',
  sections: [
    {
      id: 'smuf1-teach',
      type: 'text' as const,
      content: `# Science Math & Units: Foundations

**Part 1 of 2 — Units, Powers of Ten and Easy Estimates**

ACT Science is an optional section: 40 questions in 40 minutes, with no calculator. The math is always small. Most mistakes come from units, not from adding or dividing.

### What a unit is

A **unit** names what a number measures: g (grams) for mass, m (meters) for length, s (seconds) for time. In a table, the unit sits in brackets in the column header, such as "Mass (kg)". Check that the question uses the same unit as the table. If it does not, you must **convert**.

### Metric prefixes

A **prefix** is the front part of a unit name. It tells the unit's size.
- **kilo** (k) means 1,000. So 1 kg = 1,000 g.
- **centi** (c) means one hundredth. So 100 cm = 1 m.
- **milli** (m) means one thousandth. So 1,000 mL = 1 L.

Time is different: 60 s = 1 min and 60 min = 1 h.

### The one rule for converting

- Big unit to small unit: **multiply**.
- Small unit to big unit: **divide**.

**Worked example 1.** A bottle holds 2.5 L. How many milliliters is that?
- Step 1. A liter is the big unit. A milliliter is the small unit. So multiply.
- Step 2. 1 L = 1,000 mL, so multiply by 1,000.
- Step 3. 2.5 × 1,000 = **2,500 mL**.

Check: the small unit gives the bigger number. 2,500 is bigger than 2.5, so it makes sense.

**Worked example 2.** A table is in minutes, and the question asks about 2 hours. 2 × 60 = **120 min**, so read the 120 min row.

### Scientific notation

Very big and very small numbers are written like $5 \\times 10^{3}$. The **exponent** (the small raised number) tells how many places the decimal point moves.
- $5 \\times 10^{3}$ = 5,000 (3 places right).
- $5 \\times 10^{-3}$ = 0.005 (3 places left).

To compare two values, **look at the exponents first**. The bigger exponent wins. Compare the front numbers only when the exponents match. So $2 \\times 10^{5}$ is bigger than $9 \\times 10^{4}$.

### Estimating

When the answer choices are far apart, round each number to an easy one first.

**Worked example 3.** Four plants have masses of 31 g, 29 g, 30.4 g and 29.8 g. About what is their total?
- Step 1. Each mass is about 30 g.
- Step 2. 4 × 30 = **120 g**.

### Average

The **average** (or mean) is the sum of the values divided by how many values there are. Three trials of 12 s, 15 s and 18 s add to 45, and 45 ÷ 3 = **15 s**.

### The beginner's trap

Converting the wrong way. Dividing when you should multiply turns 2.5 L into 0.0025 mL. Before you move the decimal point, ask: should my number get bigger or smaller?`,
    },
    {
      id: 'smuf1-q1',
      type: 'quiz' as const,
      question: `A student measured the height of four bean plants.

| Plant | Height (m) |
|---|---|
| W | 0.18 |
| X | 0.32 |
| Y | 0.45 |
| Z | 0.27 |

According to the table, what is the height of Plant Y, in centimeters?`,
      options: [`0.0045 cm`, `4.5 cm`, `45 cm`, `450 cm`],
      correctAnswer: 2,
      explanation: `A meter is the big unit and a centimeter is the small one, so multiply: 1 m = 100 cm, and 0.45 × 100 = 45 cm. The value 0.0045 cm divides by 100, which converts in the wrong direction. The value 4.5 cm multiplies by only 10, and 450 cm multiplies by 1,000 as if centi meant one thousandth.`,
    },
    {
      id: 'smuf1-q2',
      type: 'quiz' as const,
      question: `Astronomers estimated the number of stars in four star clusters.

| Cluster | Number of stars |
|---|---|
| A | $8 \\times 10^{4}$ |
| B | $3 \\times 10^{5}$ |
| C | $9 \\times 10^{5}$ |
| D | $1 \\times 10^{6}$ |

According to the table, which cluster has the most stars?`,
      options: [`Cluster A`, `Cluster B`, `Cluster C`, `Cluster D`],
      correctAnswer: 3,
      explanation: `Look at the exponents first: Cluster D has the largest exponent, 6, so it has the most stars (1,000,000). Cluster C has the largest front number, 9, but its exponent is only 5, so it has 900,000 stars. Cluster A also has a large front number, 8, but the smallest exponent, so it actually has the fewest stars.`,
    },
    {
      id: 'smuf1-q3',
      type: 'quiz' as const,
      question: `A student counted the seeds in five pea pods.

| Pod | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Number of seeds | 5 | 10 | 6 | 9 | 10 |

What is the average number of seeds per pod?`,
      options: [`8`, `9`, `10`, `40`],
      correctAnswer: 0,
      explanation: `Add all five counts: 5 + 10 + 6 + 9 + 10 = 40. Divide by the number of pods, 5, to get 40 ÷ 5 = 8 seeds. The value 40 is the sum with no division, and 10 divides by 4 after miscounting the pods (it is also the most common count). The value 9 is the middle count when the pods are put in order, not the mean.`,
    },
    {
      id: 'smuf1-q4',
      type: 'quiz' as const,
      question: `In a stream study, a pump moved water at a steady 49.6 L per minute for 20.3 minutes. The total volume equals the rate multiplied by the time.

The total volume of water the pump moved is closest to which of the following?`,
      options: [`10,000 L`, `1,000 L`, `70 L`, `2.5 L`],
      correctAnswer: 1,
      explanation: `Round to easy numbers: 49.6 is about 50 and 20.3 is about 20, so the total is about 50 × 20 = 1,000 L. The value 70 L adds the two numbers when the rule says to multiply, and 2.5 L divides 50 by 20. The value 10,000 L puts one zero too many in the product.`,
    },
  ],
}
