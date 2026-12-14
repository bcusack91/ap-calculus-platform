export const actLinesCoordPart3Data = {
  topicSlug: 'act-lines-coordinate-plane-act',
  sections: [
    {
      id: 'lcp3-regions',
      type: 'text' as const,
      content: `# Lines & the Coordinate Plane

**Part 3 of 3 — Intercepts, Inequalities & Lines in Context**

### Intercepts

- **x-intercept:** where the line crosses the x-axis. Set $y = 0$.
- **y-intercept:** where the line crosses the y-axis. Set $x = 0$.

**Worked example.** What are the intercepts of $5x - 2y = 20$?

Set $y = 0$: $5x = 20$, so the x-intercept is $(4, 0)$. Set $x = 0$: $-2y = 20$, so the y-intercept is $(0, -10)$.

The line and the two axes form a right triangle whose legs are the intercept distances, 4 and 10. Its area is $\\frac{1}{2}(4)(10) = 20$.

**Trap.** Wrong choices swap the two intercepts. To test whether a point is on a line, substitute it into the equation.

### Graphs of linear inequalities

Solve for $y$ first.

| Symbol | Boundary | Shaded side |
|---|---|---|
| $<$ or $>$ | dashed (not included) | below for $<$, above for $>$ |
| $\\le$ or $\\ge$ | solid (included) | below for $\\le$, above for $\\ge$ |

**Worked example.** Describe the graph of $3x - y \\ge 6$.

1. Solve for $y$: $-y \\ge -3x + 6$, so $y \\le 3x - 6$. Dividing by a negative **reverses** the symbol.
2. The boundary $y = 3x - 6$ is solid because of $\\le$.
3. Shade below the line.

Check: $(0, 0)$ gives $0 \\ge 6$, false, so the origin's side is not shaded.

**Worked example, backward.** A graph shows a dashed line through $(0, 2)$ and $(4, 0)$, shaded on the origin's side. The line is $y = -\\frac{1}{2}x + 2$. The origin is below it and the line is dashed: $y < -\\frac{1}{2}x + 2$.

### Which point is in the region?

Substitute each choice into every inequality.

**Worked example.** Which of $(4, 1)$, $(3, 2)$ and $(2, 3)$ satisfies both $y > x - 1$ and $y \\le -x + 5$?

- $(4, 1)$: $1 > 3$ is false. No.
- $(3, 2)$: $2 > 2$ is false. No. A point on a **dashed** boundary is not a solution.
- $(2, 3)$: $3 > 1$ is true and $3 \\le 3$ is true. Yes, because $\\le$ includes its boundary.
`,
    },
    {
      id: 'lcp3-q1',
      type: 'quiz' as const,
      question: `A graph in the standard $(x, y)$ coordinate plane shows a solid line through $(0, 3)$ and $(2, -1)$. The region on the side of the line that contains the origin is shaded. Which inequality does the graph represent?`,
      options: [
        `$y \\ge -2x + 3$`,
        `$y < -2x + 3$`,
        `$y \\le -\\frac{1}{2}x + 3$`,
        `$y \\le -2x + 3$`,
      ],
      correctAnswer: 3,
      explanation: `The slope is $\\frac{-1 - 3}{2 - 0} = -2$ and the y-intercept is 3, so the boundary is $y = -2x + 3$. The origin gives $0 \\le 3$, which is true, and a solid line means the boundary is included, so the inequality is $y \\le -2x + 3$. The $\\ge$ version shades the side away from the origin, the $<$ version needs a dashed line, and the slope $-\\frac{1}{2}$ puts run over rise.`,
    },
    {
      id: 'lcp3-q2',
      type: 'quiz' as const,
      question: `In the standard $(x, y)$ coordinate plane, the line $3x + 4y = 24$ and the two axes form a triangle. What is the area of the triangle, in square units?`,
      options: [`$10$`, `$14$`, `$24$`, `$48$`],
      correctAnswer: 2,
      explanation: `The x-intercept is 8 (set $y = 0$) and the y-intercept is 6 (set $x = 0$), so the legs are 8 and 6 and the area is $\\frac{1}{2}(8)(6) = 24$. Leaving out the $\\frac{1}{2}$ gives 48. Adding the legs gives 14, and 10 is the length of the hypotenuse, not an area.`,
    },
    {
      id: 'lcp3-context',
      type: 'text' as const,
      content: `### Slope and intercept in a word problem

- The **slope** is a **rate**: how much $y$ changes for each 1 unit of $x$.
- The **y-intercept** is the **starting value**: the value of $y$ when $x = 0$.

**Worked example.** A plumber's bill is modeled by $C = 65h + 40$, where $C$ is the cost in dollars and $h$ is the number of hours worked. What does 65 represent?

65 multiplies $h$, so it is the slope: the cost rises 65 dollars for each additional hour. The 40 is the cost when $h = 0$, a flat fee.

**Trap.** Wrong choices swap the two meanings, or call the slope a total instead of a per-unit rate.

### Building the model from two data points

**Worked example.** A candle is 20 cm tall after burning for 2 hours and 11 cm tall after 5 hours. Its height falls at a constant rate. How tall was it before it was lit?

1. Slope: $\\frac{11 - 20}{5 - 2} = \\frac{-9}{3} = -3$ cm per hour. A negative slope means the quantity is decreasing.
2. Back up to hour 0: two hours earlier the candle was $2 \\times 3 = 6$ cm taller, so it started at $20 + 6 = 26$ cm.
3. Model: $h = -3t + 26$.

### What the x-intercept means

The x-intercept is where $y$ reaches 0. For the candle, $0 = -3t + 26$ gives $t = 8\\frac{2}{3}$ hours, the time when the candle is gone. Use the **starting** height, not a later data point.

### Standard form in context

**Worked example.** Student tickets cost 6 dollars and adult tickets cost 10 dollars. Sales must total 300 dollars, so $6s + 10a = 300$. What do the intercepts mean?

Each intercept is an all-one-kind case. Set $a = 0$: $s = 50$ student tickets alone reach the total. Set $s = 0$: $a = 30$ adult tickets alone.
`,
    },
    {
      id: 'lcp3-q3',
      type: 'quiz' as const,
      question: `The total cost $C$, in dollars, of a gym membership after $m$ months is modeled by $C = 25m + 60$. What does the number 60 represent in this model?`,
      options: [
        `The cost of each month of membership`,
        `The one-time fee paid when joining`,
        `The total cost after the first month`,
        `The number of months in a membership`,
      ],
      correctAnswer: 1,
      explanation: `60 is the value of $C$ when $m = 0$, so it is a starting amount: a one-time fee paid before any months are counted. The cost of each month is the slope, 25. The total after the first month is $25 + 60 = 85$ dollars, and 60 is measured in dollars, not months.`,
    },
    {
      id: 'lcp3-q4',
      type: 'quiz' as const,
      question: `A tank drains at a constant rate. It holds 420 gallons 4 minutes after the drain is opened and 300 gallons 10 minutes after the drain is opened. How many minutes after the drain is opened will the tank be empty?`,
      options: [`$15$`, `$21$`, `$25$`, `$31$`],
      correctAnswer: 2,
      explanation: `The rate is $\\frac{300 - 420}{10 - 4} = -20$ gallons per minute, so the tank started with $420 + 4(20) = 500$ gallons and is empty after $\\frac{500}{20} = 25$ minutes. Dividing 420 by 20 gives 21, which forgets the 4 minutes that had already passed, and dividing 300 by 20 gives 15 for the same reason. The value 31 adds 10 minutes to 21 instead of 4.`,
    },
  ],
}
