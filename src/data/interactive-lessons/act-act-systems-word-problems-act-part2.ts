export const actSysWordPart2Data = {
  topicSlug: 'act-systems-word-problems-act',
  sections: [
    {
      id: 'swp2-methods',
      type: 'text' as const,
      content: `
# Systems & Linear Word Problems

**Part 2 of 3 — Solving Systems of Two Equations**

### What a system asks

A **system** is two equations with the same two unknowns. Its solution is the pair $(x, y)$ that makes **both** equations true. If a question gives you the solution, substitute it into both equations.

### Substitution

Use it when one variable is already alone.

*If $y = 3x - 2$ and $2x + y = 13$, what is $y$?*

Replace $y$ in the second equation: $2x + (3x - 2) = 13$, so $5x = 15$ and $x = 3$. Then $y = 3(3) - 2 = 7$.

**Trap:** keep the parentheses. In $2x - (3x - 2)$ the minus sign reaches both terms. The question wants $y$: 3 is $x$, and the answer is 7.

### Elimination

Use it when both equations look like $ax + by = c$. Add or subtract the equations so one variable disappears.

*If $5x + 2y = 26$ and $3x - 2y = 6$, what is $x$?*

The $y$-terms are opposites, so add: $8x = 32$ and $x = 4$.

If nothing cancels, multiply one equation first.

*If $3x + 4y = 10$ and $2x - y = 14$, what is $y$?*

Multiply the second equation by 4: $8x - 4y = 56$. Add it to the first: $11x = 66$, so $x = 6$. Then $2(6) - y = 14$ gives $y = -2$.

Check in the other equation: $3(6) + 4(-2) = 10$.

**Trap:** multiply every term, including the number on the right side. If the matching terms have the **same** sign, subtract the equations instead of adding.

### Backsolving

When the choices are ordered pairs, test each pair in **both** equations. A pair that works in only one equation is a planted wrong answer.
      `,
    },
    {
      id: 'swp2-q1',
      type: 'quiz' as const,
      question: 'If $x = 2y + 1$ and $3x - 4y = 11$, what is the value of $y$?',
      options: ['$4$', '$5$', '$7$', '$9$'],
      correctAnswer: 0,
      explanation: 'Substitute for $x$: $3(2y + 1) - 4y = 11$, so $6y + 3 - 4y = 11$, $2y = 8$ and $y = 4$. 9 is the value of $x$, since $2(4) + 1 = 9$. 5 comes from not distributing the 3 to the 1, which gives $2y + 1 = 11$, and 7 comes from adding 3 to 11 instead of subtracting it.',
    },
    {
      id: 'swp2-q2',
      type: 'quiz' as const,
      question: 'If $2x + 3y = 4$ and $5x - 6y = 37$, what is the value of $x$?',
      options: ['$-2$', '$\\frac{41}{9}$', '$5$', '$29$'],
      correctAnswer: 2,
      explanation: 'Multiply the first equation by 2 to get $4x + 6y = 8$, then add the second: $9x = 45$, so $x = 5$. $-2$ is the value of $y$. $\\frac{41}{9}$ comes from doubling the left side but leaving the 4 on the right unchanged, and 29 comes from subtracting the scaled equations, which does not remove $y$.',
    },
    {
      id: 'swp2-special',
      type: 'text' as const,
      content: `
### Solve for what is asked

When a question asks for a combination such as $x + y$ or $x - y$, try adding or subtracting the whole equations before solving for anything.

*If $3x + 2y = 19$ and $2x + 3y = 16$, what is $x + y$?*

Add: $5x + 5y = 35$. Divide by 5: $x + y = 7$.

For the same system, subtracting gives $x - y = 3$.

### How many solutions?

A system of two linear equations has one solution, no solution, or infinitely many. Make the $x$- and $y$-terms match, then compare.

| After matching the left sides | Number of solutions |
|---|---|
| The left sides cannot be made to match | exactly one |
| Same left sides, different right sides | none |
| Same left sides, same right sides | infinitely many |

*How many solutions does the system $2x - 3y = 5$ and $6x - 9y = 20$ have?*

Multiply the first equation by 3: $6x - 9y = 15$. The left sides now match the second equation, but $15 \\neq 20$. Nothing can equal both 15 and 20, so there is **no solution**.

*For what value of $k$ does the system $4x + ky = 6$ and $2x + 5y = 3$ have infinitely many solutions?*

Multiply the second equation by 2: $4x + 10y = 6$. The equations are identical when $k = 10$.

For **no solution**, match the left sides the same way and confirm the right sides differ.

When both equations are written as $y = mx + b$: the same $m$ with a different $b$ means no solution, and the same $m$ with the same $b$ means infinitely many.

**Trap:** if solving a system makes every variable cancel, read what is left. A true statement such as $0 = 0$ means infinitely many solutions. A false statement such as $0 = 5$ means no solution. Neither one means the answer is 0.
      `,
    },
    {
      id: 'swp2-q3',
      type: 'quiz' as const,
      question: 'If $7x + 3y = 33$ and $3x + 7y = 17$, what is the value of $x - y$?',
      options: ['$16$', '$8$', '$5$', '$4$'],
      correctAnswer: 3,
      explanation: 'Subtract the second equation from the first: $4x - 4y = 16$, so $x - y = 4$. 16 is the value of $4x - 4y$ before dividing by 4, and 8 divides by 2 instead of 4. 5 is $x + y$, which comes from adding the equations to get $10x + 10y = 50$.',
    },
    {
      id: 'swp2-q4',
      type: 'quiz' as const,
      question: 'For what value of $k$ does the system $3x - 2y = 8$ and $9x + ky = 10$ have no solution?',
      options: ['$-18$', '$-6$', '$-2$', '$6$'],
      correctAnswer: 1,
      explanation: 'Multiply the first equation by 3: $9x - 6y = 24$. The left sides match when $k = -6$, and then $24 \\neq 10$, so no pair works. 6 drops the negative sign, and $-2$ copies the coefficient without multiplying by 3. $-18$ multiplies by 9 instead of by the factor 3 that turns $3x$ into $9x$.',
    },
  ],
}
