export const lessonData = {
  topicSlug: 'act-lines-coordinate-plane-thirty-plus-act',
  sections: [
    {
      id: 'lcpt3-graphs',
      type: 'text' as const,
      content: `# Lines & the Coordinate Plane: 30+

**Part 3 of 3 — Built Lines, Inequality Graphs and Models from Data**

Reminder: for the x-intercept set $y = 0$; for the y-intercept set $x = 0$.

### Intercepts of a line you have to build

Hard items make you build the line first (parallel or perpendicular to a given line, through a given point), then ask for an intercept. In standard form, for a line through $(p, q)$:

- parallel to $Ax + By = C$: $Ax + By = Ap + Bq$
- perpendicular to $Ax + By = C$: $Bx - Ay = Bp - Aq$

**Worked example.** A line passes through $(-1, 2)$ and is parallel to $4x - 5y = 2$. What is its x-intercept?

Keep the left side and substitute the point on the right: $4x - 5y = 4(-1) - 5(2) = -14$. Set $y = 0$: $x = -\\frac{14}{4} = -\\frac{7}{2}$.

**Trap.** The given line's own x-intercept, $\\frac{1}{2}$, and the new line's y-intercept, $\\frac{14}{5}$, are both planted choices. Reread which line and which axis.

### Inequality from a described graph

1. Build the boundary from the two named points: slope, then y-intercept.
2. Dashed means $<$ or $>$; solid means $\\le$ or $\\ge$.
3. Put a point from the shaded side into $y \\ \\square \\ mx + b$ and choose the symbol that makes it true.

**Worked example.** A solid line passes through $(0, -3)$ and $(2, 1)$, and the shaded side does NOT contain the origin. The line is $y = 2x - 3$. At the origin, $0 > -3$, so the origin is above the line and the shading is below: $y \\le 2x - 3$.

**Twist.** If the boundary passes through the origin, the origin cannot be the test point. A dashed line through $(0, 0)$ and $(1, -3)$ with $(1, 0)$ shaded: the line is $y = -3x$, and $0 > -3$ at $x = 1$, so the graph is $y > -3x$.

**Trap.** "To the right of the line" does not mean $>$. Only the test point decides.`,
    },
    {
      id: 'lcpt3-q1',
      type: 'quiz' as const,
      question: `A line in the standard $(x, y)$ coordinate plane passes through $(2, 5)$ and is perpendicular to the line $2x - 3y = 4$. What is the x-intercept of this line?`,
      options: [`$-\\frac{11}{2}$`, `$2$`, `$\\frac{16}{3}$`, `$8$`],
      correctAnswer: 2,
      explanation: `The given slope is $\\frac{2}{3}$, so the new line has slope $-\\frac{3}{2}$: $y - 5 = -\\frac{3}{2}(x - 2)$, or $3x + 2y = 16$. Setting $y = 0$ gives $x = \\frac{16}{3}$. The value $8$ is the y-intercept and $2$ is the x-intercept of the given line. Using the parallel slope gives $2x - 3y = -11$ and an x-intercept of $-\\frac{11}{2}$.`,
    },
    {
      id: 'lcpt3-q2',
      type: 'quiz' as const,
      question: `A graph in the standard $(x, y)$ coordinate plane shows a dashed line through $(0, 0)$ and $(3, 2)$. The shaded region is the side of the line that contains the point $(3, 0)$. Which inequality does the graph represent?`,
      options: [
        `$y < \\frac{2}{3}x$`,
        `$y > \\frac{2}{3}x$`,
        `$y \\le \\frac{2}{3}x$`,
        `$y < \\frac{3}{2}x$`,
      ],
      correctAnswer: 0,
      explanation: `The boundary is $y = \\frac{2}{3}x$, and at $(3, 0)$ the line's value is 2, so $0 < 2$ and the shaded side satisfies $y < \\frac{2}{3}x$; dashed keeps it strict. The $>$ version comes from treating a point to the right of the line as "greater." The $\\le$ version needs a solid line, and slope $\\frac{3}{2}$ puts run over rise.`,
    },
    {
      id: 'lcpt3-models',
      type: 'text' as const,
      content: `### Models from two data points

A quantity that changes at a constant rate, given at two times, is a line through two points.

1. **Rate** = slope = change in quantity divided by change in time.
2. **Starting value** (the vertical intercept) = back up from a reading to time 0.
3. **When it reaches 0** (the horizontal intercept) = starting value divided by the rate.

**Worked example.** A truck's fuel tank holds 46 gallons after 2 hours of driving and 31 gallons after 5 hours. How many hours after the start will it be empty?

Rate: $\\frac{31 - 46}{5 - 2} = -5$ gallons per hour. Start: $46 + 2(5) = 56$ gallons. Empty: $\\frac{56}{5} = 11.2$ hours.

**Trap.** Dividing a later reading by the rate, $\\frac{31}{5} = 6.2$, gives the time left AFTER that reading, not the time from the start. Add the 5 hours and you get 11.2 again; the two routes must agree.

### Interpreting the intercept

**Worked example.** A caterer's total charge is a linear function of the number of guests. A party of 40 guests costs 680 dollars and a party of 100 guests costs 1,400 dollars. What does the y-intercept mean?

The slope is $\\frac{1400 - 680}{100 - 40} = 12$ dollars per guest. At 0 guests the charge is $680 - 40(12) = 200$ dollars: a fixed fee of 200 dollars charged however many guests come.

**Trap.** Three wrong choices are typical: a true statement about the slope (12 dollars per additional guest), the first data point used as a fee (680 dollars), and the average cost per guest, $680 \\div 40 = 17$ dollars, which is not the slope because the fixed fee is mixed into it.

Units help: a slope carries "per" (dollars per guest), while an intercept carries the output's units alone.`,
    },
    {
      id: 'lcpt3-q3',
      type: 'quiz' as const,
      question: `Once warm weather begins, the snow on a mountain trail melts at a constant rate. The snow is 60 inches deep 6 days after warm weather begins and 40 inches deep 11 days after warm weather begins. According to this model, how many days after warm weather begins will the snow be completely melted?`,
      options: [`$10$`, `$15$`, `$21$`, `$27$`],
      correctAnswer: 2,
      explanation: `The rate is $\\frac{40 - 60}{11 - 6} = -4$ inches per day, so the starting depth was $60 + 6(4) = 84$ inches, and it is gone after $\\frac{84}{4} = 21$ days. Dividing 60 by 4 gives 15, and dividing 40 by 4 gives 10; both ignore the days that had already passed. The value 27 adds the 6 days to 21 a second time.`,
    },
    {
      id: 'lcpt3-q4',
      type: 'quiz' as const,
      question: `The cost of renting a moving truck for one day is a linear function of the number of miles driven. Driving 50 miles costs 95 dollars, and driving 120 miles costs 151 dollars. Which statement best interprets the y-intercept of the graph of cost against miles driven?`,
      options: [
        `Each additional mile driven adds 80 cents to the total cost`,
        `There is a flat fee of 55 dollars before any miles are driven`,
        `Each additional mile driven adds 1.90 dollars to the total cost`,
        `There is a flat fee of 95 dollars before any miles are driven`,
      ],
      correctAnswer: 1,
      explanation: `The slope is $\\frac{151 - 95}{120 - 50} = 0.8$ dollars per mile, so the cost at 0 miles is $95 - 50(0.8) = 55$ dollars: a flat fee of 55 dollars. The 80 cents per mile is true but describes the slope, not the y-intercept. A fee of 95 dollars is the cost at 50 miles, and 1.90 dollars per mile is the average cost $95 \\div 50$, which has the fee mixed in.`,
    },
  ],
}
