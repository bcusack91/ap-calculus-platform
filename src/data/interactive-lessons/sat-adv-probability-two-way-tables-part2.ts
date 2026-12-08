export const lessonData = {
  topicSlug: 'sat-probability-two-way-tables-advanced',
  sections: [
    {
      id: 'prob-adv-p2-traps',
      type: 'text' as const,
      content: `# Probability & Two-Way Tables: Traps & Speed

**Part 2 of 3 — Two-Step Selections, Missing Entries, and Pace**

### Archetype 5: Choose a Container, Then Draw

The table shows the fruit in three crates.

| | Apples | Pears | Plums | Total |
|---|---|---|---|---|
| Crate 1 | 8 | 2 | 6 | 16 |
| Crate 2 | 10 | 20 | 10 | 40 |
| Crate 3 | 9 | 3 | 12 | 24 |
| Total | 27 | 25 | 28 | 80 |

**One of the three crates is selected at random, and then one piece of fruit is selected at random from that crate. What is the probability that it is an apple?**

Each crate has probability $\\frac{1}{3}$, whatever its size, so average the three within-crate rates:

$\\frac{1}{3}\\left(\\frac{8}{16} + \\frac{10}{40} + \\frac{9}{24}\\right) = \\frac{1}{3}(0.500 + 0.250 + 0.375) = 0.375$

### The Trap: Pooling the Table

$\\frac{27}{80} \\approx 0.338$ treats all $80$ pieces as equally likely. That is right only when one piece is drawn from the whole table. Here a piece in Crate 1 has a $\\frac{1}{3} \\cdot \\frac{1}{16}$ chance of being drawn and a piece in Crate 2 only $\\frac{1}{3} \\cdot \\frac{1}{40}$, so the small crate, half apples, counts as much as the large one.

Also planted: $0.333$, the chance of picking one particular crate, and $0.500$, the rate in a single crate. The pooled value and the correct value agree only when the three row totals are equal.

### Same Table, Opposite Miss

**With the same two-step selection, what is the probability that the fruit is a pear?**

$\\frac{1}{3}\\left(\\frac{2}{16} + \\frac{20}{40} + \\frac{3}{24}\\right) = \\frac{1}{3}(0.125 + 0.500 + 0.125) = 0.250$

The pooled value is $\\frac{25}{80} \\approx 0.313$, too **high** this time, because most pears sit in the large crate, which is chosen no more often than the others. Do not guess the direction of the error. Compute the three rates.

### Worked Example: Two Draws Without Replacement

**A piece of fruit is selected at random from Crate 3, and then a second piece is selected at random from the remaining fruit in Crate 3. What is the probability that both are plums?**

| Step | Work |
|---|---|
| First draw | $\\frac{12}{24}$ |
| Second draw, one plum gone | $\\frac{11}{23}$ |
| Both | $\\frac{12}{24} \\cdot \\frac{11}{23} = \\frac{132}{552} \\approx 0.239$ |

### The Trap: Putting It Back

$\\left(\\frac{12}{24}\\right)^{2} = 0.250$ returns the first plum to the crate. "From the remaining" lowers the numerator **and** the denominator by one.

$\\frac{12}{24} = 0.500$ answers for one draw. $\\frac{28}{80} \\cdot \\frac{27}{79} \\approx 0.120$ draws from the whole table instead of from Crate 3. Read where the draws are made before reading what is drawn.

### Telling the Set-Ups Apart

- "One piece is selected from all $80$": one pool, one fraction.
- "A crate is selected, and then a piece from that crate": average the within-crate rates.
- "A piece, and then a second from the remaining": multiply, with both parts of the second fraction reduced by one.`
    },
    {
      id: 'prob-adv-p2-q1',
      type: 'quiz' as const,
      question: `The table shows the tiles in three trays.

| | White | Gray | Black | Total |
|---|---|---|---|---|
| Tray 1 | 3 | 5 | 2 | 10 |
| Tray 2 | 12 | 6 | 12 | 30 |
| Tray 3 | 9 | 5 | 6 | 20 |
| Total | 24 | 16 | 20 | 60 |

One of the three trays is selected at random, and then one tile is selected at random from that tray. What is the probability that the selected tile is gray, to the nearest thousandth?`,
      options: ['$0.267$', '$0.333$', '$0.950$', '$0.317$'],
      correctAnswer: 3,
      explanation: `Each tray is equally likely, so average the three within-tray rates: $\\frac{1}{3}\\left(\\frac{5}{10} + \\frac{6}{30} + \\frac{5}{20}\\right) = \\frac{1}{3}(0.50 + 0.20 + 0.25) \\approx 0.317$. The value $0.267$ is $\\frac{16}{60}$, which treats all $60$ tiles as equally likely and so gives the large tray too much weight. $0.950$ adds the three rates without multiplying by $\\frac{1}{3}$, and $0.333$ is only the probability of choosing a particular tray.`
    },
    {
      id: 'prob-adv-p2-q2',
      type: 'quiz' as const,
      question: `The table shows the tiles in three trays.

| | White | Gray | Black | Total |
|---|---|---|---|---|
| Tray 1 | 3 | 5 | 2 | 10 |
| Tray 2 | 12 | 6 | 12 | 30 |
| Tray 3 | 9 | 5 | 6 | 20 |
| Total | 24 | 16 | 20 | 60 |

A tile is selected at random from Tray 2, and then a second tile is selected at random from the remaining tiles in Tray 2. What is the probability that both selected tiles are black, to the nearest thousandth?`,
      options: ['$0.160$', '$0.152$', '$0.107$', '$0.400$'],
      correctAnswer: 1,
      explanation: `Tray 2 holds $30$ tiles, $12$ of them black, and after one black tile is removed $11$ black tiles remain among $29$: $\\frac{12}{30} \\cdot \\frac{11}{29} = \\frac{132}{870} \\approx 0.152$. The value $0.160$ is $\\left(\\frac{12}{30}\\right)^{2}$, which puts the first tile back. $0.107$ draws from all $60$ tiles, $\\frac{20}{60} \\cdot \\frac{19}{59}$, and $0.400$ is the probability for the first tile alone.`
    },
    {
      id: 'prob-adv-p2-missing',
      type: 'text' as const,
      content: `### Archetype 6: The Missing Entry

The table shows $400$ theater tickets by section and day. One entry is missing.

| | Friday | Saturday | Sunday | Total |
|---|---|---|---|---|
| Orchestra | 45 | 60 | 35 | 140 |
| Mezzanine | 50 | ? | 40 | 160 |
| Balcony | 30 | 50 | 20 | 100 |
| Total | 125 | 180 | 95 | 400 |

**One of the Saturday tickets is selected at random. What is the probability that it is a mezzanine ticket?**

| Step | Work |
|---|---|
| Missing entry, from its row | $160 - 50 - 40 = 70$ |
| Check with its column | $60 + 70 + 50 = 180$ |
| Probability | $\\frac{70}{180} \\approx 0.39$ |

**The trap.** $\\frac{70}{160} \\approx 0.44$ divides by the row you just used to find the entry. The row total found the cell, but the Saturday column is still the pool.

**Shortcut.** If the question asks for "not an orchestra ticket," skip the missing entry: $1 - \\frac{60}{180} = \\frac{120}{180} \\approx 0.67$.

### Speed: A Fixed Routine

1. **Pool first.** Write "out of ___" before touching a cell: one row, one column, a built group, or everyone. Two selections need two pools.
2. **Suspect the grand total.** If the question had any restriction, a value over the grand total is the planted one.
3. **Estimate, then compute.** $\\frac{70}{180}$ is a little under $0.40$, which removes two choices at once.
4. **Round once, at the end.** For "how many times" and for averages of three rates, carry three or four decimal places.
5. **Reread the last sentence.** "Not", "how many more" and "how many times" are where correct work turns into a wrong answer.`
    },
    {
      id: 'prob-adv-p2-q3',
      type: 'quiz' as const,
      question: `The table shows the $300$ volunteers at a festival by group and job. One entry is missing.

| | Setup | Registration | Cleanup | Total |
|---|---|---|---|---|
| Students | 34 | 46 | 40 | 120 |
| Parents | ? | 44 | 38 | 110 |
| Staff | 30 | 22 | 18 | 70 |
| Total | 92 | 112 | 96 | 300 |

One of the setup volunteers is selected at random. What is the probability that the selected volunteer is a parent, to the nearest hundredth?`,
      options: ['$0.09$', '$0.25$', '$0.30$', '$0.70$'],
      correctAnswer: 2,
      explanation: `The missing entry is $110 - 44 - 38 = 28$, which checks against the Setup column: $34 + 28 + 30 = 92$. The pool is the $92$ setup volunteers, so the probability is $\\frac{28}{92} \\approx 0.30$. The value $0.25$ is $\\frac{28}{110}$, which divides by the Parents row total, and $0.09$ divides by all $300$ volunteers. $0.70$ is the probability that the volunteer is not a parent.`
    },
    {
      id: 'prob-adv-p2-q4',
      type: 'quiz' as const,
      question: `The table shows the $300$ volunteers at a festival by group and job. One entry is missing.

| | Setup | Registration | Cleanup | Total |
|---|---|---|---|---|
| Students | 34 | 46 | 40 | 120 |
| Parents | ? | 44 | 38 | 110 |
| Staff | 30 | 22 | 18 | 70 |
| Total | 92 | 112 | 96 | 300 |

One of the volunteers who did not work on cleanup is selected at random. What is the probability that the selected volunteer is a parent, to the nearest hundredth?`,
      options: ['$0.65$', '$0.24$', '$0.22$', '$0.35$'],
      correctAnswer: 3,
      explanation: `The pool is $300 - 96 = 204$ volunteers, and the parents in it number $110 - 38 = 72$ (no need to find the missing entry first), so the probability is $\\frac{72}{204} \\approx 0.35$. The value $0.65$ is $\\frac{72}{110}$, which divides by the Parents row total. $0.24$ divides by all $300$ volunteers, and $0.22$ is $\\frac{44}{204}$, which counts only the parents printed in the table and leaves out the missing entry.`
    }
  ]
}
