export const actSciMathPart3Data = {
  topicSlug: 'act-science-math-units-act',
  sections: [
    {
      id: 'smu3-rates',
      type: 'text' as const,
      content: `# Science Math & Units

**Part 3 of 3 — Rates, Slope and Formulas**

### Rate and slope

A **rate** tells how fast something changes: **rate = change in the quantity ÷ change in time**. On a graph, the rate is the **slope** of the line.

1. Read two points on the line.
2. Subtract the y-values and subtract the x-values, in the same order.
3. Divide: change in y ÷ change in x.

The unit of a slope is the y-axis unit per x-axis unit, such as m/s or °C/min. A steeper line means a larger rate. A flat line means a rate of zero. A falling line has a negative slope.

Once you know a rate, you can use it: **amount = rate × time** and **time = amount ÷ rate**.

### Worked example

A graph shows the distance a cyclist has traveled (m, y-axis) against time (s, x-axis). The graph is a straight line from (0, 0) to (4, 20), then flat from 4 s to 6 s, then a straight line from (6, 20) to (10, 50).

**What was the cyclist's average speed from 6 s to 10 s?**

Change in distance: 50 - 20 = 30 m. Change in time: 10 - 6 = 4 s. Speed = 30 ÷ 4 = **7.5 m/s**.

**What was the average speed for the whole 10 s?**

Use the total change over the total time: 50 m ÷ 10 s = **5 m/s**.

### The trap

Using one point instead of a change. Dividing 50 by 10 answers the whole-trip question, not the question about 6 s to 10 s. Unless the line starts at (0, 0), you must subtract.

The second trap is averaging the rates of the pieces. The three segments have speeds of 5, 0 and 7.5 m/s, and their mean is about 4.2 m/s, but the true average speed is 5 m/s, because the segments last different lengths of time. Also, the biggest change is not always the biggest rate: divide each change by its own time.`,
    },
    {
      id: 'smu3-q1',
      type: 'quiz' as const,
      question: `A graph shows the volume of gas collected (mL, y-axis) against time (min, x-axis) during a reaction. Between 2 min and 4 min the graph is a straight line from the point (2, 30) to the point (4, 80).

Based on the graph, at what average rate was gas collected between 2 min and 4 min?`,
      options: [`15 mL/min`, `20 mL/min`, `25 mL/min`, `50 mL/min`],
      correctAnswer: 2,
      explanation: `Rate is change over change: (80 - 30) ÷ (4 - 2) = 50 ÷ 2 = 25 mL/min. The value 50 is the change in volume with no division by the 2 minutes. The values 15 and 20 each divide a single reading by its time (30 ÷ 2 and 80 ÷ 4) instead of using the change between the two points.`,
    },
    {
      id: 'smu3-q2',
      type: 'quiz' as const,
      question: `The height of a bean plant was measured on four days.

| Day | 0 | 2 | 8 | 12 |
|---|---|---|---|---|
| Height (cm) | 2 | 8 | 20 | 24 |

During which interval was the plant's average growth rate, in cm per day, the greatest?`,
      options: [
        `Day 0 to Day 2`,
        `Day 2 to Day 8`,
        `Day 8 to Day 12`,
        `The rate was the same in all three`,
      ],
      correctAnswer: 0,
      explanation: `The rates are 6 ÷ 2 = 3 cm per day, 12 ÷ 6 = 2 cm per day, and 4 ÷ 4 = 1 cm per day, so Day 0 to Day 2 is fastest. Day 2 to Day 8 has the largest change in height (12 cm) but takes 6 days to do it. The rates differ because the intervals are not equally long, so they cannot be called the same.`,
    },
    {
      id: 'smu3-formulas',
      type: 'text' as const,
      content: `### Using a formula from the passage

Some passages give a formula and expect you to use it. You never need to have seen it before. Every letter is defined in the passage.

1. Copy the formula.
2. Match each letter to a number from the table or the question, **with its unit**.
3. Convert any value whose unit differs from the unit the passage names.
4. Calculate. Handle exponents first.

### Worked example

A passage states that the kinetic energy of a moving object is $KE = \\frac{1}{2}mv^{2}$, where $m$ is the mass in kilograms, $v$ is the speed in m/s, and $KE$ is in joules (J).

**What is the kinetic energy of a 4 kg cart moving at 3 m/s?**

Square the speed first: $3^{2} = 9$. Then $\\frac{1}{2} \\times 4 \\times 9$ = **18 J**.

### Solving for a different letter

The same passage says that voltage is $V = IR$, with current $I$ in amperes (A) and resistance $R$ in ohms (Ω). A 12 V battery drives a current of 0.5 A. What is the resistance?

Put in what you know: 12 = 0.5 × R. Divide: R = 12 ÷ 0.5 = **24 Ω**. Dividing by 0.5 is the same as doubling.

### What happens if one value changes?

No numbers are needed. In $KE = \\frac{1}{2}mv^{2}$:

- Double the mass and the energy **doubles**.
- Double the speed and the energy is multiplied by $2^{2}$ = **4**, because the speed is squared.

A quantity on the bottom of a fraction works the opposite way: in $D = \\frac{m}{V}$, doubling the volume cuts the density in half.

### The trap

Three slips produce most wrong choices: skipping the exponent (4 × 3 ÷ 2 = 6), squaring the whole product instead of the one letter, and using a value in the wrong unit, such as a mass in grams when the formula calls for kilograms.`,
    },
    {
      id: 'smu3-q3',
      type: 'quiz' as const,
      question: `A passage states that the pressure a solid object exerts on the floor is $P = \\frac{F}{A}$, where $F$ is the object's weight in newtons (N), $A$ is the area of its base in m², and $P$ is in pascals (Pa).

A crate with a weight of 600 N rests on a base with an area of 0.5 m². What pressure does the crate exert on the floor?`,
      options: [`120 Pa`, `300 Pa`, `600 Pa`, `1,200 Pa`],
      correctAnswer: 3,
      explanation: `Substitute: P = 600 ÷ 0.5, and dividing by 0.5 doubles the number, giving 1,200 Pa. The value 300 Pa multiplies 600 by 0.5 when the formula says to divide. The value 600 Pa leaves the area out, and 120 Pa divides by 5 instead of by 0.5.`,
    },
    {
      id: 'smu3-q4',
      type: 'quiz' as const,
      question: `A passage states that the power used by a resistor is $P = I^{2}R$, where $I$ is the current in amperes (A), $R$ is the resistance in ohms (Ω), and $P$ is in watts (W).

In Trial 1, a current of 2 A passed through a 5 Ω resistor. In Trial 2, the current through the same resistor was tripled. What power did the resistor use in Trial 2?`,
      options: [`30 W`, `45 W`, `60 W`, `180 W`],
      correctAnswer: 3,
      explanation: `The new current is 3 × 2 = 6 A, so P = 6² × 5 = 36 × 5 = 180 W. Because the current is squared, tripling it multiplies the power by 9, not by 3; tripling the Trial 1 power of 20 W gives 60 W. The value 30 W skips the exponent (6 × 5), and 45 W uses 3 A as the new current.`,
    },
  ],
}
