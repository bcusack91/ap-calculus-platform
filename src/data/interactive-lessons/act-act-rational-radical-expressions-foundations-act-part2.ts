export const lessonData = {
  topicSlug: 'act-rational-radical-expressions-foundations-act',
  sections: [
    {
      id: 'rref2-equations',
      type: 'text' as const,
      content: `# Rational & Radical Expressions: Foundations

**Part 2 of 2 — Equations, Roots and Graphs**

### Solving an equation with a fraction

To get $x$ out of a denominator, multiply both sides by that denominator.

**Worked example.** If $\\frac{18}{x + 2} = 3$, what is $x$?

**Step 1.** Multiply both sides by $x + 2$: $18 = 3(x + 2)$.

**Step 2.** Divide both sides by 3: $6 = x + 2$.

**Step 3.** Subtract 2: $x = 4$.

Check: $\\frac{18}{4 + 2} = \\frac{18}{6} = 3$. It works.

### Values that can never be answers

Look at every denominator first. Any $x$ that makes one of them 0 can never be a solution. In $\\frac{5}{x - 1} + \\frac{2}{x} = 4$, the values $x = 1$ and $x = 0$ are not allowed. The tops, 5 and 2, put no limit on $x$.

### Square root equations

A **square root** undoes squaring: $\\sqrt{49} = 7$ because $7^2 = 49$. To solve an equation with a root, get the root alone, then **square both sides**.

**Worked example.** If $\\sqrt{x - 4} + 1 = 6$, what is $x$?

**Step 1.** Subtract 1 so the root is alone: $\\sqrt{x - 4} = 5$.

**Step 2.** Square both sides: $x - 4 = 25$.

**Step 3.** Add 4: $x = 29$.

Check: $\\sqrt{25} + 1 = 5 + 1 = 6$. It works.

The beginner's trap is squaring the root but not the other side. $\\sqrt{x - 4} = 5$ does not mean $x - 4 = 5$.

### No roots on the bottom

ACT answers do not leave a root in a denominator. To remove one, multiply the top and the bottom by that root. This is called **rationalizing**. Since $\\sqrt{3} \\cdot \\sqrt{3} = 3$, the root disappears:

$\\frac{15}{\\sqrt{3}} \\cdot \\frac{\\sqrt{3}}{\\sqrt{3}} = \\frac{15\\sqrt{3}}{3} = 5\\sqrt{3}$

Multiplying only the top would change the value.

### Asymptotes

An **asymptote** is a line that a graph gets closer and closer to.

- **Vertical asymptote:** the line $x = $ the value that makes the denominator 0. For $y = \\frac{4}{x - 6}$, it is $x = 6$.
- **Horizontal asymptote:** when the top and bottom have the same highest power of $x$, divide the numbers in front of $x$ (the **leading coefficients**). For $y = \\frac{6x + 1}{2x - 5}$, it is $y = \\frac{6}{2} = 3$.

The number that makes the **top** 0 is not an asymptote. For $y = \\frac{6x + 1}{2x - 5}$, the vertical asymptote is $x = \\frac{5}{2}$, because that makes $2x - 5 = 0$.

Vertical lines are written $x = $ a number. Horizontal lines are written $y = $ a number.`,
    },
    {
      id: 'rref2-q1',
      type: 'quiz' as const,
      question: `If $\\frac{20}{x - 3} = 4$, what is the value of $x$?`,
      options: [`$2$`, `$5$`, `$8$`, `$83$`],
      correctAnswer: 2,
      explanation: `Multiply both sides by $x - 3$: $20 = 4(x - 3)$, so $x - 3 = 5$ and $x = 8$. Stopping at $x - 3 = 5$ gives 5, and subtracting the 3 instead of adding it gives 2. Multiplying 20 by 4 instead of dividing gives $x - 3 = 80$ and 83.`,
    },
    {
      id: 'rref2-q2',
      type: 'quiz' as const,
      question: `If $\\sqrt{x + 3} = 5$, what is the value of $x$?`,
      options: [`$28$`, `$22$`, `$7$`, `$2$`],
      correctAnswer: 1,
      explanation: `Square both sides: $x + 3 = 25$, so $x = 22$. Forgetting to square the 5 gives $x + 3 = 5$ and 2, and doubling the 5 instead of squaring it gives $x + 3 = 10$ and 7. Adding the 3 to 25 instead of subtracting it gives 28.`,
    },
    {
      id: 'rref2-q3',
      type: 'quiz' as const,
      question: `Which expression is equivalent to $\\frac{14}{\\sqrt{7}}$?`,
      options: [`$\\frac{\\sqrt{7}}{2}$`, `$2$`, `$14\\sqrt{7}$`, `$2\\sqrt{7}$`],
      correctAnswer: 3,
      explanation: `Multiply the top and bottom by $\\sqrt{7}$: $\\frac{14\\sqrt{7}}{7} = 2\\sqrt{7}$. Multiplying only the top gives $14\\sqrt{7}$, and dividing 14 by 7 as if the root were not there gives 2. Turning the fraction upside down gives $\\frac{\\sqrt{7}}{2}$.`,
    },
    {
      id: 'rref2-q4',
      type: 'quiz' as const,
      question: `In the standard $(x, y)$ coordinate plane, which line is the horizontal asymptote of the graph of $y = \\frac{4x - 1}{2x + 6}$?`,
      options: [`$y = 2$`, `$y = 4$`, `$x = -3$`, `$y = -\\frac{1}{6}$`],
      correctAnswer: 0,
      explanation: `The top and bottom have the same highest power of $x$, so divide the leading coefficients: $y = \\frac{4}{2} = 2$. Using only the top coefficient gives $y = 4$, and dividing the constants gives $y = -\\frac{1}{6}$. The line $x = -3$ is the vertical asymptote, where the bottom is 0.`,
    },
    {
      id: 'rref2-q5',
      type: 'quiz' as const,
      question: `Which value of $x$ cannot be a solution of $\\frac{6}{x + 4} = \\frac{2}{3}$, because it makes a denominator equal to 0?`,
      options: [`$-4$`, `$0$`, `$4$`, `$5$`],
      correctAnswer: 0,
      explanation: `A denominator is 0 when $x + 4 = 0$, so $x = -4$ is never allowed. The value 4 changes the sign by mistake. The value 0 makes the bottom 4, which is fine, and 5 is the actual solution, since $\\frac{6}{9} = \\frac{2}{3}$.`,
    },
    {
      id: 'rref2-q6',
      type: 'quiz' as const,
      question: `The graph of $y = \\frac{5}{x - 2}$ gets closer and closer to one vertical line but never touches it. What is the equation of that line?`,
      options: [`$x = -2$`, `$x = 2$`, `$y = 2$`, `$x = 5$`],
      correctAnswer: 1,
      explanation: `The vertical asymptote is where the bottom is 0: $x - 2 = 0$ gives $x = 2$. Copying the sign in the bottom gives $x = -2$. A vertical line has an equation that starts with $x$, so $y = 2$ is a flat line, and 5 is only the number on top.`,
    },
  ],
}
