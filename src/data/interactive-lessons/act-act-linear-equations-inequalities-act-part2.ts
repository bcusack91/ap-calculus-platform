export const actLinEqPart2Data = {
  topicSlug: 'act-linear-equations-inequalities-act',
  sections: [
    {
      id: 'lei2-formulas',
      type: 'text' as const,
      content: `# Linear Equations & Inequalities

**Part 2 of 3 — Formulas & Linear Inequalities**

A **literal equation** is a formula with several letters. "Solve for $W$" or "express $W$ in terms of $P$ and $L$" means: get $W$ alone. Treat every other letter as if it were a number and use the same moves as in any linear equation.

### Worked example

The perimeter of a rectangle is $P = 2L + 2W$. Which expression gives $W$?

- Subtract $2L$: $P - 2L = 2W$
- Divide **the whole side** by 2: $W = \\frac{P - 2L}{2}$

**Trap:** dividing only one term, which gives $P - L$ or $\\frac{P}{2} - 2L$.

### Undo a fraction first

Solve $A = \\frac{1}{2}h(b + c)$ for $b$. Multiply by 2: $2A = h(b + c)$. Divide by $h$: $\\frac{2A}{h} = b + c$. Subtract $c$: $b = \\frac{2A}{h} - c$.

If the question gives numbers, substitute them first and then solve. With $C = \\frac{5}{9}(F - 32)$ and $C = 20$: multiply by $\\frac{9}{5}$ to get $36 = F - 32$, so $F = 68$.

### When the variable appears twice

If $ax + 3 = bx + 11$, what is $x$ in terms of $a$ and $b$?

- Collect the $x$-terms on one side: $ax - bx = 8$
- **Factor out $x$:** $x(a - b) = 8$
- Divide: $x = \\frac{8}{a - b}$

The same three steps work when the variable sits in a fraction. For $y = \\frac{x + 1}{x - 2}$, multiply by $x - 2$ to get $xy - 2y = x + 1$, collect to get $xy - x = 2y + 1$, factor to get $x(y - 1) = 2y + 1$, and divide: $x = \\frac{2y + 1}{y - 1}$.

### A check that always works

Pick easy numbers. In the rectangle formula let $L = 3$ and $W = 2$, so $P = 10$. The right choice must return 2: $\\frac{10 - 6}{2} = 2$.`
    },
    {
      id: 'lei2-q1',
      type: 'quiz' as const,
      question: `The sum $S$ of the interior angle measures of a polygon with $n$ sides is given by $S = 180(n - 2)$. Which expression gives $n$ in terms of $S$?`,
      options: [
        `$\\frac{S}{180} - 2$`,
        `$\\frac{S + 2}{180}$`,
        `$\\frac{S - 2}{180}$`,
        `$\\frac{S}{180} + 2$`,
      ],
      correctAnswer: 3,
      explanation: `Divide both sides by 180: $\\frac{S}{180} = n - 2$. Then add 2: $n = \\frac{S}{180} + 2$. Subtracting 2 moves it across without undoing it, and $\\frac{S + 2}{180}$ adds the 2 before dividing, which would be right only if the 2 sat outside the parentheses. Check with a triangle: $S = 180$ gives $1 + 2 = 3$ sides.`
    },
    {
      id: 'lei2-q2',
      type: 'quiz' as const,
      question: `If $ax - 5 = bx + 9$ and $a \\neq b$, which expression is equal to $x$?`,
      options: [
        `$\\frac{14}{a - b}$`,
        `$\\frac{14}{a + b}$`,
        `$\\frac{4}{a - b}$`,
        `$\\frac{14}{b - a}$`,
      ],
      correctAnswer: 0,
      explanation: `Collect the $x$-terms on the left and the numbers on the right: $ax - bx = 14$. Factor: $x(a - b) = 14$, so $x = \\frac{14}{a - b}$. Adding $bx$ where it should be subtracted gives $a + b$ underneath, and subtracting 5 from 9 where it should be added gives 4 on top. The denominator $b - a$ comes from collecting on the right but keeping $+14$, which reverses the sign of the answer.`
    },
    {
      id: 'lei2-inequalities',
      type: 'text' as const,
      content: `### Solving a linear inequality

Solve an inequality exactly like an equation, with one extra rule:

> When you **multiply or divide by a negative number, reverse the inequality sign.**

Adding or subtracting never reverses it.

### Worked example

Which describes all solutions of $5 - 3x \\le 17$?

- Subtract 5: $-3x \\le 12$
- Divide by $-3$ and reverse: $x \\ge -4$

**Check with a test value.** $x = 0$ should work: $5 - 0 \\le 17$ is true. If your answer had been $x \\le -4$, zero would be shut out, so you would know the sign is wrong.

With the variable on both sides, collect first: $2x + 9 > 5x - 6$ becomes $-3x > -15$, so $x < 5$.

### On the number line

| Symbol | Circle | Words that signal it |
|------|------|------|
| $<$ or $>$ | **Open** (endpoint not included) | fewer than, more than |
| $\\le$ or $\\ge$ | **Closed** (endpoint included) | at most, no more than; at least, no fewer than |

Shade to the **right** for "greater than" and to the **left** for "less than". So $x \\ge -4$ is a closed circle at $-4$ with shading to the right.

### Greatest or least whole number

A parking garage charges 6 dollars to enter plus 2.50 dollars per hour. Kai has 30 dollars. What is the greatest whole number of hours Kai can park?

$6 + 2.5h \\le 30$, so $2.5h \\le 24$ and $h \\le 9.6$. The greatest whole number is **9**. Rounding up to 10 would cost 31 dollars.

**Trap:** forgetting to reverse the sign is the most common error, and the choice with the unreversed sign is always offered. Run the test value every time.`
    },
    {
      id: 'lei2-q3',
      type: 'quiz' as const,
      question: `On a number line, how is the solution set of $4 - 5x < 3x + 20$ graphed?`,
      options: [
        `Open circle at $-2$, shaded to the right`,
        `Open circle at $-2$, shaded to the left`,
        `Closed circle at $-2$, shaded to the right`,
        `Open circle at $2$, shaded to the right`,
      ],
      correctAnswer: 0,
      explanation: `Collect: $-8x < 16$. Divide by $-8$ and reverse the sign: $x > -2$, which is an open circle at $-2$ shaded to the right (test $x = 0$: $4 < 20$ is true). Shading to the left keeps the sign unreversed, a closed circle would mean $\\ge$, and a circle at 2 loses the negative sign in $16 \\div (-8)$.`
    },
    {
      id: 'lei2-q4',
      type: 'quiz' as const,
      question: `A print shop charges a setup fee of 12 dollars plus 0.35 dollars for each flyer. Noor can spend at most 45 dollars. What is the greatest number of flyers Noor can order?`,
      options: [`$94$`, `$95$`, `$128$`, `$162$`],
      correctAnswer: 0,
      explanation: `Write $12 + 0.35f \\le 45$, so $0.35f \\le 33$ and $f \\le 94.3$. The greatest whole number is 94; ordering 95 would cost 45.25 dollars. Dividing 45 by 0.35 without subtracting the fee gives 128, and adding the fee to the budget before dividing gives 162.`
    },
  ],
}
