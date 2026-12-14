export const actLinEqPart3Data = {
  topicSlug: 'act-linear-equations-inequalities-act',
  sections: [
    {
      id: 'lei3-abs-equations',
      type: 'text' as const,
      content: `# Linear Equations & Inequalities

**Part 3 of 3 — Absolute Value & Compound Inequalities**

The **absolute value** $|A|$ is the distance from $A$ to 0 on the number line, so it is never negative. Two numbers are 7 units from 0: 7 and $-7$. That is why an absolute value equation splits into two cases:

$|A| = k$ means $A = k$ or $A = -k$.

### Worked example

What are the solutions of $2|x - 3| - 4 = 10$?

1. **Isolate the absolute value first.** Add 4: $2|x - 3| = 14$. Divide by 2: $|x - 3| = 7$.
2. **Split:** $x - 3 = 7$ gives $x = 10$; $x - 3 = -7$ gives $x = -4$.

Both check: $2(7) - 4 = 10$. If the question asks for the **sum** of the solutions, it is $10 + (-4) = 6$.

### How many solutions

After isolating, look at the number on the other side.

| The absolute value equals | Solutions |
|------|------|
| a positive number | two |
| 0 | exactly one |
| a negative number | **none** |

$|x + 4| + 9 = 6$ becomes $|x + 4| = -3$: no solution, with no more work.

### A variable on the other side: check both answers

What is the solution set of $|x + 3| = 2x$?

- Case 1: $x + 3 = 2x$ gives $x = 3$. Check: $|6| = 6$ and $2(3) = 6$. It works.
- Case 2: $x + 3 = -2x$ gives $x = -1$. Check: $|2| = 2$ but $2(-1) = -2$. It fails.

The solution set is $\\{3\\}$. A case answer that fails the check is called **extraneous**, and the choice listing both values is the trap. Sometimes both cases fail and the answer is "no solution".

**Trap:** splitting before isolating. In the first example that would give $2(x - 3) - 4 = -10$, which is wrong.`
    },
    {
      id: 'lei3-q1',
      type: 'quiz' as const,
      question: `What is the sum of the solutions of $|2x - 5| = 9$?`,
      options: [`$0$`, `$5$`, `$7$`, `$9$`],
      correctAnswer: 1,
      explanation: `Split into two cases: $2x - 5 = 9$ gives $x = 7$, and $2x - 5 = -9$ gives $x = -2$. The sum is $7 + (-2) = 5$. The choice 7 uses only the first case, 9 adds 7 and 2 after dropping the negative sign, and 0 assumes the two solutions are always opposites.`
    },
    {
      id: 'lei3-q2',
      type: 'quiz' as const,
      question: `What is the solution set of $|x - 4| = 3x$?`,
      options: [`$\\{-2, 1\\}$`, `$\\{-2\\}$`, `$\\{1\\}$`, `$\\{-1, 1\\}$`],
      correctAnswer: 2,
      explanation: `Case 1, $x - 4 = 3x$, gives $x = -2$, but then $|-6| = 6$ while $3(-2) = -6$, so it is extraneous. Case 2, $x - 4 = -3x$, gives $x = 1$, and $|-3| = 3 = 3(1)$ checks. Keeping $-2$, alone or with 1, skips the check in the original equation, and $\\{-1, 1\\}$ assumes the solutions must be opposites.`
    },
    {
      id: 'lei3-abs-inequalities',
      type: 'text' as const,
      content: `### Compound inequalities

A **compound inequality** such as $-5 < 2x + 1 \\le 9$ says the middle is between two values. Do each step to **all three parts**:

- Subtract 1: $-6 < 2x \\le 8$
- Divide by 2: $-3 < x \\le 4$

On the number line: open circle at $-3$, closed circle at 4, shaded between. If you divide by a negative, **both** signs reverse: $-6 < -2x \\le 8$ gives $3 > x \\ge -4$, which is written $-4 \\le x < 3$.

### Absolute value inequalities

Isolate the absolute value, then read it as a distance.

| Form | Meaning | Graph |
|------|------|------|
| $\\lvert A \\rvert < k$ | $-k < A < k$ | one segment **between** |
| $\\lvert A \\rvert > k$ | $A < -k$ **or** $A > k$ | two rays **outside** |

**Worked example 1.** How many integers satisfy $|x - 4| \\le 3$? Write $-3 \\le x - 4 \\le 3$ and add 4: $1 \\le x \\le 7$. Count them: 1, 2, 3, 4, 5, 6, 7 is **7** integers (not $7 - 1 = 6$). With $<$ in place of $\\le$ the endpoints drop out and 5 remain.

**Worked example 2.** Solve $|2x + 1| > 5$. Two separate pieces: $2x + 1 > 5$ gives $x > 2$, and $2x + 1 < -5$ gives $x < -3$. Answer: $x < -3$ or $x > 2$.

### From a range to an absolute value

A scale accepts packages weighing from 12 to 20 ounces, inclusive. Which inequality describes the accepted weights $w$?

- **Center** = midpoint = $\\frac{12 + 20}{2} = 16$
- **Distance** = half the width = $\\frac{20 - 12}{2} = 4$

So $|w - 16| \\le 4$: every accepted weight is within 4 of 16. Check an endpoint: $|20 - 16| = 4$.

**Trap:** writing a "greater than" problem as one chain. $-5 > 2x + 1 > 5$ is impossible, because no number is below $-5$ and above 5.`
    },
    {
      id: 'lei3-q3',
      type: 'quiz' as const,
      question: `Which describes all solutions of $|3x + 3| \\ge 12$?`,
      options: [
        `$-5 \\le x \\le 3$`,
        `$x \\le -3$ or $x \\ge 5$`,
        `$x \\le -5$ or $x \\ge 3$`,
        `$x \\le -3$ or $x \\ge 3$`,
      ],
      correctAnswer: 2,
      explanation: `A "greater than" absolute value gives two outside pieces: $3x + 3 \\ge 12$ gives $x \\ge 3$, and $3x + 3 \\le -12$ gives $x \\le -5$. The interval $-5 \\le x \\le 3$ is the "between" form, which belongs to $|3x + 3| \\le 12$. The pair $-3$ and 5 solves $|3x - 3| \\ge 12$, and $-3$ and 3 just puts a negative sign on the first answer without solving the second case.`
    },
    {
      id: 'lei3-q4',
      type: 'quiz' as const,
      question: `A machine fills bottles with juice. A bottle passes inspection only if its volume $v$, in milliliters, is from 495 to 505, inclusive. Which inequality describes the volumes that pass?`,
      options: [
        `$|v - 5| \\le 500$`,
        `$|v + 500| \\le 5$`,
        `$|v - 500| \\ge 5$`,
        `$|v - 500| \\le 5$`,
      ],
      correctAnswer: 3,
      explanation: `The center of the range is the midpoint, 500, and the distance allowed is half the width, 5, so $|v - 500| \\le 5$. Swapping the two numbers gives $|v - 5| \\le 500$, which allows every volume up to 505. Using $\\ge$ describes the bottles that fail (apart from the endpoints), and $v + 500$ centers the range at $-500$.`
    },
  ],
}
