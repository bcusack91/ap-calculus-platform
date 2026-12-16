export const lessonData = {
  topicSlug: 'act-linear-equations-inequalities-foundations-act',
  sections: [
    {
      id: 'leif2-intro',
      type: 'text' as const,
      content: `# Linear Equations & Inequalities: Foundations

**Part 2 of 2 — Flipping the Sign, Number Lines and Absolute Value**

Part 1 solved inequalities by dividing by a **positive** number. This part adds the one rule that is different for inequalities, then shows how to draw answers and how to handle absolute value.

### The flip rule

When you multiply or divide both sides by a **negative** number, **flip** the inequality sign: $<$ becomes $>$, and $\\le$ becomes $\\ge$.

Why? We know $2 < 5$. Multiply both sides by $-1$ and you get $-2$ and $-5$. On the number line $-2$ is to the right of $-5$, so now $-2 > -5$. The order turned around.

Adding, subtracting, or dividing by a positive number never flips the sign.

### Worked example 1

Solve $10 - 2x \\ge 4$.

- **Step 1.** Subtract 10 from both sides: $-2x \\ge -6$.
- **Step 2.** Divide both sides by $-2$ and **flip**: $x \\le 3$.
- **Check.** Try $x = 0$, which is less than 3. Then $10 - 0 = 10$, and $10 \\ge 4$ is true.

### Drawing it on a number line

- **Open circle** for $<$ or $>$: the endpoint is not included.
- **Closed (filled) circle** for $\\le$ or $\\ge$: the endpoint is included.
- Shade to the **right** for greater than, to the **left** for less than.

So $x \\le 3$ is a closed circle at 3 with shading to the left.

### Compound inequalities

$-2 < x - 4 < 5$ says $x - 4$ is **between** $-2$ and 5. Do the same step to **all three parts**. Add 4 to each part: $2 < x < 9$. On the number line, draw open circles at 2 and 9 and shade the segment between them. If the middle were $3x$, you would divide all three parts by 3.

### Absolute value

The **absolute value** $|a|$ is the distance from $a$ to 0 on the number line. Distance is never negative, so $|5| = 5$ and $|-5| = 5$.

### Worked example 2

What are all solutions of $|x - 3| = 5$?

Two numbers are 5 units from 0: 5 and $-5$. So there are two cases.

- **Case 1.** $x - 3 = 5$. Add 3: $x = 8$.
- **Case 2.** $x - 3 = -5$. Add 3: $x = -2$.
- **Check.** $|8 - 3| = 5$ and $|-2 - 3| = |-5| = 5$. Both work.

### Absolute value inequalities

$|x| < 4$ means $x$ is **less than** 4 units from 0, so $-4 < x < 4$. That is one segment **between** $-4$ and 4.

$|x| > 4$ means **more than** 4 units from 0, so $x < -4$ or $x > 4$. That is two pieces **outside**, one going left and one going right.

### The beginner trap: forgetting to flip

After dividing by a negative, many students keep the old sign. Always test a number from your answer in the original inequality.`
    },
    {
      id: 'leif2-q1',
      type: 'quiz' as const,
      question: `On a number line, how is the solution set of $9 - 4x \\le 1$ graphed?`,
      options: [
        `Closed circle at $-2$, shaded to the right`,
        `Open circle at $2$, shaded to the right`,
        `Closed circle at $2$, shaded to the left`,
        `Closed circle at $2$, shaded to the right`,
      ],
      correctAnswer: 3,
      explanation: `Subtract 9 to get $-4x \\le -8$, then divide by $-4$ and flip: $x \\ge 2$. The $\\ge$ sign takes a closed circle, and "greater than" shades to the right (test $x = 3$: $9 - 12 = -3 \\le 1$ is true). Shading to the left means the sign was never flipped, an open circle would mean $>$, and a circle at $-2$ drops a negative sign in $-8 \\div (-4)$.`
    },
    {
      id: 'leif2-q2',
      type: 'quiz' as const,
      question: `Which describes all values of $x$ that satisfy $-6 \\le 2x < 10$?`,
      options: [`$-3 \\le x < 5$`, `$-3 < x \\le 5$`, `$-3 \\le x < 10$`, `$-12 \\le x < 20$`],
      correctAnswer: 0,
      explanation: `Divide all three parts by 2, keeping each symbol where it was: $-3 \\le x < 5$. Dividing only the left part leaves $-3 \\le x < 10$, and multiplying by 2 instead of dividing gives $-12 \\le x < 20$. The choice $-3 < x \\le 5$ has the right numbers but swaps the open and closed ends.`
    },
    {
      id: 'leif2-q3',
      type: 'quiz' as const,
      question: `What are all solutions of $|x + 4| = 9$?`,
      options: [`$x = 5$ only`, `$x = -5$ or $x = 13$`, `$x = -13$ or $x = 5$`, `$x = -9$ or $x = 9$`],
      correctAnswer: 2,
      explanation: `Split into two cases: $x + 4 = 9$ gives $x = 5$, and $x + 4 = -9$ gives $x = -13$. Stopping after the first case gives 5 only. Adding 4 where you should subtract gives $-5$ and 13, which solve $|x - 4| = 9$, and $-9$ or 9 ignores the $+4$ completely.`
    },
    {
      id: 'leif2-q4',
      type: 'quiz' as const,
      question: `On a number line, how is the solution set of $|x| > 3$ graphed?`,
      options: [
        `Shaded between $-3$ and $3$, open circles at both`,
        `Shaded outside $-3$ and $3$, open circles at both`,
        `Shaded outside $-3$ and $3$, closed circles at both`,
        `Shaded to the right of $3$ only, open circle at $3$`,
      ],
      correctAnswer: 1,
      explanation: `$|x| > 3$ means more than 3 units from 0, so $x < -3$ or $x > 3$: two pieces outside, with open circles because 3 and $-3$ are not included. Shading between is the graph of $|x| < 3$, and closed circles would mean $\\ge$. Shading only to the right of 3 forgets the case on the negative side, such as $x = -5$, where $|-5| = 5$.`
    },
    {
      id: 'leif2-q5',
      type: 'quiz' as const,
      question: `When 5 is added to a number $x$, the result is greater than 1 and less than 9. Which describes all possible values of $x$?`,
      options: [`$-4 < x < 4$`, `$6 < x < 14$`, `$-4 < x < 9$`, `$1 < x < 4$`],
      correctAnswer: 0,
      explanation: `Subtract 5 from all three parts: $1 - 5 < x < 9 - 5$, so $-4 < x < 4$. Adding 5 gives $6 < x < 14$. Subtracting from only one end gives $-4 < x < 9$ or $1 < x < 4$.`,
    },
    {
      id: 'leif2-q6',
      type: 'quiz' as const,
      question: `The equation $|3x - 2| = 10$ has two solutions. One of them is 4. What is the other?`,
      options: [`$-4$`, `$-\\frac{8}{3}$`, `$\\frac{8}{3}$`, `$12$`],
      correctAnswer: 1,
      explanation: `The inside can be 10 or $-10$. If $3x - 2 = 10$, then $x = 4$; if $3x - 2 = -10$, then $3x = -8$ and $x = -\\frac{8}{3}$. Changing the sign of 4 to get the other solution gives $-4$, which does not work here, and $\\frac{8}{3}$ loses the negative sign. The value 12 stops at $3x = 12$.`,
    },
  ],
}
