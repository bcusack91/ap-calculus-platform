export const lessonData = {
  topicSlug: 'act-lines-coordinate-plane-foundations-act',
  sections: [
    {
      id: 'lcpf2-intro',
      type: 'text' as const,
      content: `# Lines & the Coordinate Plane: Foundations

**Part 2 of 2 — Equations, Intercepts, Inequalities and Meaning**

### Slope-intercept form

Many lines are written $y = mx + b$. The number $m$ in front of $x$ is the **slope**. The number $b$ standing alone is the **y-intercept**: the line crosses the y-axis at $(0, b)$. In $y = 4x - 3$, the slope is 4 and the line crosses the y-axis at $(0, -3)$.

### Horizontal and vertical lines

- If two points share the same **y**, the line through them is **horizontal**. Its equation is $y = $ that number, and its slope is 0.
- If two points share the same **x**, the line is **vertical**. Its equation is $x = $ that number, and its slope is undefined.

The points $(-2, 5)$ and $(-2, -1)$ both have $x = -2$, so the line through them is $x = -2$.

### Parallel lines

**Parallel** lines never meet, so they rise at the same rate. They have the **same slope** and different y-intercepts.

**Worked example 1.** Which line is parallel to $y = -2x + 3$: $y = \\frac{1}{2}x + 3$ or $y = -2x - 5$?

- **Step 1.** The given slope is the number in front of $x$: $-2$.
- **Step 2.** Look for $-2$ in front of $x$. Only $y = -2x - 5$ has it.

Sharing the number 3 does not matter. Only the slope decides.

### Intercepts

The **x-intercept** is where a line crosses the x-axis. Every point on that axis has $y = 0$, so set $y = 0$ and solve.

**Worked example 2.** Find both intercepts of $3x + 5y = 30$.

- **Step 1.** Set $y = 0$: $3x = 30$, so $x = 10$. The x-intercept is $(10, 0)$.
- **Step 2.** Set $x = 0$: $5y = 30$, so $y = 6$. The y-intercept is $(0, 6)$.

### Graphing an inequality

An inequality such as $y > x + 1$ is a whole **region**, not just a line.

- **Boundary line:** dashed for $<$ or $>$ (the line itself is not included), solid for $\\le$ or $\\ge$ (included).
- **Shading:** $y >$ or $y \\ge$ means shade **above** the line; $y <$ or $y \\le$ means shade **below** it.

So $y \\le 2x - 1$ has a solid line with the region below it shaded.

### Slope and intercept in a story

In a real-world model, the slope is a **rate**: how much the total changes for each 1 more unit. The intercept is the **starting value**, when the input is 0.

**Worked example 3.** A taxi ride costs $T = 2m + 4$ dollars for $m$ miles.

- The 2 multiplies $m$, so the cost rises 2 dollars for each mile.
- The 4 is the cost when $m = 0$: a charge before any miles.

### The beginner trap

Mixing up the two numbers. The number multiplying the variable is the rate (the slope). The number standing alone is the start (the intercept).`,
    },
    {
      id: 'lcpf2-q1',
      type: 'quiz' as const,
      question: `Which of the following lines is parallel to the line $y = 5x - 1$ in the standard $(x, y)$ coordinate plane?`,
      options: [`$y = -5x - 1$`, `$y = \\frac{1}{5}x + 2$`, `$y = 5x + 3$`, `$y = -\\frac{1}{5}x - 1$`],
      correctAnswer: 2,
      explanation: `Parallel lines have the same slope, and only $y = 5x + 3$ has 5 in front of $x$. The line $y = -\\frac{1}{5}x - 1$ is perpendicular, and sharing the intercept $-1$ does not make it parallel. The line $y = -5x - 1$ changes only the sign, and $y = \\frac{1}{5}x + 2$ only flips the fraction.`,
    },
    {
      id: 'lcpf2-q2',
      type: 'quiz' as const,
      question: `What is the x-intercept of the line $2x + 7y = 14$ in the standard $(x, y)$ coordinate plane?`,
      options: [`$(0, 2)$`, `$(2, 0)$`, `$(-7, 0)$`, `$(7, 0)$`],
      correctAnswer: 3,
      explanation: `Set $y = 0$: $2x = 14$, so $x = 7$ and the x-intercept is $(7, 0)$. Setting $x = 0$ instead gives the y-intercept $(0, 2)$, and $(2, 0)$ puts that y-intercept value on the x-axis. The point $(-7, 0)$ comes from a sign error when solving $2x = 14$.`,
    },
    {
      id: 'lcpf2-q3',
      type: 'quiz' as const,
      question: `Which description matches the graph of the inequality $y \\ge 3x - 2$ in the standard $(x, y)$ coordinate plane?`,
      options: [
        `Dashed boundary line, shaded above it`,
        `Solid boundary line, shaded above it`,
        `Solid boundary line, shaded below it`,
        `Dashed boundary line, shaded below it`,
      ],
      correctAnswer: 1,
      explanation: `The symbol $\\ge$ includes the boundary, so the line is solid, and $y$ greater than the line's value means the region above it. A dashed line would need $>$ or $<$. Shading below would match $y \\le 3x - 2$; the test point $(0, 0)$ gives $0 \\ge -2$, which is true, and the origin is above this line.`,
    },
    {
      id: 'lcpf2-q4',
      type: 'quiz' as const,
      question: `The height $H$, in centimeters, of a plant $w$ weeks after it is planted is modeled by $H = 1.5w + 4$. According to the model, by how many centimeters does the plant grow each week?`,
      options: [`$1.5$`, `$4$`, `$5.5$`, `$6$`],
      correctAnswer: 0,
      explanation: `The growth each week is the slope, the number multiplying $w$, which is 1.5. The 4 is the height when $w = 0$, the starting height, not a weekly amount. The value 5.5 is the height after one week, and 6 multiplies the two numbers in the model.`,
    },
    {
      id: 'lcpf2-q5',
      type: 'quiz' as const,
      question: `On a grid map, a straight road passes through $(-2, 5)$ and $(-2, 1)$. What is the equation of the road?`,
      options: [`$y = -2$`, `$y = 5$`, `$x = -2$`, `$x = 5$`],
      correctAnswer: 2,
      explanation: `Both points have $x = -2$, so the road goes straight up and down, and every point on it has $x = -2$. The equation $y = -2$ is a flat line, which mixes up the two kinds. The 5 belongs to only one of the points.`,
    },
    {
      id: 'lcpf2-q6',
      type: 'quiz' as const,
      question: `The amount of water $W$, in liters, in a tank after $m$ minutes of draining is modeled by $W = -6m + 180$. What does the number $180$ represent?`,
      options: [`The liters that drain each minute`, `The liters in the tank at the start`, `The minutes it takes to empty the tank`, `The liters left after 6 minutes`],
      correctAnswer: 1,
      explanation: `Put in $m = 0$, the start: $W = 180$, so the tank holds 180 liters before any water drains. The liters that drain each minute are 6, the number multiplied by $m$. The tank is empty after $180 \\div 6 = 30$ minutes, and after 6 minutes it holds 144 liters.`,
    },
  ],
}
