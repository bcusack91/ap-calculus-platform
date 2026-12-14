export const lessonData = {
  topicSlug: 'act-science-math-units-thirty-plus-act',
  sections: [
    {
      id: 'smut3-slopes',
      type: 'text' as const,
      content: `# Science Math & Units: 30+

**Part 3 of 3 — Slopes and Formulas Under Pressure**

Reminder: slope = change in y ÷ change in x, in y-axis units per x-axis unit.

### Average rate over several pieces

The average rate over a whole interval is **total change ÷ total time**. The mean of the pieces' rates is correct only when every piece lasts the same length of time.

### Worked example

A graph shows the distance a drone has flown (m, y-axis) against time (s, x-axis). It is made of three straight segments: from (0, 0) to (10, 60), from (10, 60) to (40, 120), and from (40, 120) to (50, 220).

*What was the drone's average speed for the full 50 s?*

1. Total distance: 220 m. Total time: 50 s.
2. 220 ÷ 50 = **4.4 m/s**.

The three segments have speeds of 6, 2 and 10 m/s. Their mean, 6 m/s, is wrong because the slow segment lasts 30 s, three times as long as either fast one.

### Comparing slopes

For a line through (0, 0), the slope is y ÷ x at any point on it. Steepness depends on that ratio, not on how large the coordinates are: a line through (50, 10) has slope 0.2 and is flatter than a line through (20, 8), with slope 0.4.

**Twist: swapped axes.** If a graph puts volume on the y-axis and mass on the x-axis, its slope is volume ÷ mass, which is 1 ÷ density. Then the **steeper** line belongs to the **less** dense material. Check which quantity sits on which axis before reading "steeper" as "more".

### The trap

Strong students lose these points in two ways: averaging the rates of pieces that last different times, and assuming that the line through the point with bigger numbers is the steeper line. Divide before you compare.`,
    },
    {
      id: 'smut3-q1',
      type: 'quiz' as const,
      question: `A graph shows the total rainfall collected in a gauge (mm, y-axis) against time (h, x-axis) during a storm. The graph is made of three straight segments: from (0, 0) to (2, 8), from (2, 8) to (6, 12), and from (6, 12) to (8, 20).

Based on the graph, what was the average rate of rainfall for the full 8 h?`,
      options: [`2.5 mm/h`, `3.0 mm/h`, `4.0 mm/h`, `9.0 mm/h`],
      correctAnswer: 0,
      explanation: `Use total change over total time: 20 mm ÷ 8 h = 2.5 mm/h. The segment rates are 4, 1 and 4 mm/h, and their mean, 3.0 mm/h, is wrong because the slow segment lasts 4 h, twice as long as each fast one. The value 4.0 mm/h is the rate of a fast segment alone, and 9.0 mm/h adds the three rates.`,
    },
    {
      id: 'smut3-q2',
      type: 'quiz' as const,
      question: `A graph shows volume (cm³, y-axis) against mass (g, x-axis) for samples of two metals. Both graphs are straight lines through (0, 0). The line for Metal P passes through (60, 6), and the line for Metal Q passes through (24, 8). Density equals mass divided by volume.

Which statement is supported by the graph?`,
      options: [
        `Metal P is denser, and P's line is steeper.`,
        `Metal P is denser, and Q's line is steeper.`,
        `Metal Q is denser, and Q's line is steeper.`,
        `Metal Q is denser, and P's line is steeper.`,
      ],
      correctAnswer: 1,
      explanation: `The densities are 60 ÷ 6 = 10 g/cm³ for P and 24 ÷ 8 = 3 g/cm³ for Q, so P is denser. The slopes are volume ÷ mass: 6 ÷ 60 = 0.1 for P and 8 ÷ 24, about 0.33, for Q, so Q's line is steeper. Saying P's line is steeper assumes that the denser metal must have the steeper line, and saying Q is denser reads the steeper line as the denser metal without noticing that volume is on the y-axis.`,
    },
    {
      id: 'smut3-formulas',
      type: 'text' as const,
      content: `### Scaling a formula

For "what happens if" questions, turn each change into a factor and multiply the factors.
- A letter to the first power: double it and the result doubles.
- A squared letter: double it and the result is multiplied by 4; triple it and the result is multiplied by 9.
- A letter in the denominator works in reverse: double it and the result is halved (or quartered if the letter is squared).

### Worked example

A passage states that the brightness of a lamp on a screen is $E = \\frac{I}{d^{2}}$, where $I$ is the lamp's intensity and $d$ is its distance from the screen. Lamp X has twice the intensity of Lamp Y and sits three times as far from the screen.

*How does the brightness from X compare with the brightness from Y?*

1. Intensity: × 2.
2. Distance: tripled, then squared, so ÷ 9.
3. Combined: $\\frac{2}{9}$, so X gives **two ninths** of Y's brightness.

Forgetting the square gives two thirds, and multiplying by the distance factor instead of dividing gives 18 times.

### Solving for another letter

Rearrange, convert, then use friendly division: dividing by 0.5 doubles, by 0.25 multiplies by 4, and by 0.2 multiplies by 5. A passage gives wave speed as $v = f\\lambda$. A sound travels at 340 m/s with a frequency of 0.5 kHz. Convert first: 0.5 kHz = 500 Hz. Then $\\lambda$ = 340 ÷ 500 = **0.68 m**. Skipping the kilo conversion gives 680 m.

### The trap

With a table of several rows, even strong students grab the row with the largest input. Work out every row's result before ranking: a small number on top of a fraction can still win if the number below it is smaller still.`,
    },
    {
      id: 'smut3-q3',
      type: 'quiz' as const,
      question: `A passage states that the force needed to keep a cart moving in a circle is $F = \\frac{mv^{2}}{r}$, where $m$ is the cart's mass, $v$ is its speed, and $r$ is the radius of the circle.

Cart B has twice the mass of Cart A, moves at twice the speed of Cart A, and travels in a circle with twice the radius of Cart A's circle. Compared with the force on Cart A, the force on Cart B is:`,
      options: [`16 times as great`, `8 times as great`, `4 times as great`, `2 times as great`],
      correctAnswer: 2,
      explanation: `Multiply the factors: mass × 2, speed squared × 4, and radius in the denominator ÷ 2, so 2 × 4 ÷ 2 = 4. The value 2 forgets to square the speed, and 8 ignores the larger radius. The value 16 multiplies by the radius factor when the radius is on the bottom of the fraction.`,
    },
    {
      id: 'smut3-q4',
      type: 'quiz' as const,
      question: `A passage states that $V = IR$, where $V$ is the voltage across a wire in volts (V), $I$ is the current in amperes (A), and $R$ is the wire's resistance in ohms (Ω).

| Wire | Voltage (V) | Current (A) |
|---|---|---|
| 1 | 6 | 0.5 |
| 2 | 9 | 1.5 |
| 3 | 4 | 0.2 |
| 4 | 12 | 0.8 |

Which of the following lists the wires in order from least to greatest resistance?`,
      options: [`3, 1, 2, 4`, `3, 1, 4, 2`, `3, 4, 1, 2`, `2, 1, 4, 3`],
      correctAnswer: 3,
      explanation: `Rearrange to R = V ÷ I: Wire 1 is 6 ÷ 0.5 = 12 Ω, Wire 2 is 9 ÷ 1.5 = 6 Ω, Wire 3 is 4 ÷ 0.2 = 20 Ω, and Wire 4 is 12 ÷ 0.8 = 15 Ω, so the order is 2, 1, 4, 3. The order 3, 1, 2, 4 ranks the wires by voltage alone, and 3, 1, 4, 2 ranks them by current alone (or by V × I). The order 3, 4, 1, 2 is the right ranking read from greatest to least.`,
    },
  ],
}
