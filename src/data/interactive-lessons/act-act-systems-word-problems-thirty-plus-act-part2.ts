export const lessonData = {
  topicSlug: 'act-systems-word-problems-thirty-plus-act',
  sections: [
    {
      id: 'swpt2-target',
      type: 'text' as const,
      content: `# Systems & Linear Word Problems: 30+

**Part 2 of 3 — Shortcuts and Unknown Coefficients**

### Aim at the expression asked for

When a question asks for a combination such as $x + y$, $2x - y$ or $x + 2y$, look for a whole-equation move that produces it: add, subtract, or scale one equation and then subtract. This is faster than solving, and it works even when $x$ and $y$ are ugly fractions.

**Worked example.** *If $5x + 3y = 17$ and $2x + y = 6$, what is the value of $x + y$?*

Adding gives $7x + 4y$, and subtracting gives $3x + 2y$. Neither is $x + y$. Double the second equation, $4x + 2y = 12$, and subtract it from the first:

$(5x + 3y) - (4x + 2y) = 17 - 12$, so $x + y = 5$.

Check by solving: $x = 1$ and $y = 4$.

**Trap:** after adding or subtracting, divide by the common factor. $4x - 4y = 12$ means $x - y = 3$, not 12. And the values of $x$ and $y$ alone will be planted choices.

### Three equations in a cycle

When each equation leaves out a different variable, add all of them. Count how many times each variable appears in the total, then divide by that count.

**Worked example.** *If $a + b = 9$, $b + c = 13$ and $a + c = 12$, what is the value of $c$?*

Adding: $2a + 2b + 2c = 34$, so $a + b + c = 17$. Then $c = 17 - (a + b) = 17 - 9 = 8$.

**Trap:** dividing by 3 because there are three equations. Divide by the coefficient each variable has in the sum.`,
    },
    {
      id: 'swpt2-q1',
      type: 'quiz' as const,
      question: `If $7x + 2y = 25$ and $3x + 4y = 17$, what is the value of $2x - y$?`,
      options: [`$2$`, `$4$`, `$6$`, `$8$`],
      correctAnswer: 1,
      explanation: `Subtract the second equation from the first: $4x - 2y = 8$, and dividing by 2 gives $2x - y = 4$ (solving fully gives $x = 3$ and $y = 2$). 8 is $4x - 2y$ before dividing, and 2 divides by 4 instead of 2. 6 is the value of $2x$ alone, with the $y$ never subtracted.`,
    },
    {
      id: 'swpt2-q2',
      type: 'quiz' as const,
      question: `If $a + 2b = 11$, $b + 2c = 13$ and $c + 2a = 12$, what is the value of $a + b + c$?`,
      options: [`$4$`, `$12$`, `$18$`, `$36$`],
      correctAnswer: 1,
      explanation: `Add all three equations. Each variable appears with a total coefficient of $1 + 2 = 3$, so $3a + 3b + 3c = 36$ and $a + b + c = 12$. 36 is the total before dividing, and 18 divides by 2 as if each variable appeared twice. 4 divides by 9, the sum of every coefficient, instead of by 3.`,
    },
    {
      id: 'swpt2-params',
      type: 'text' as const,
      content: `### A given solution makes both equations true

If the solution is given, substitute it into both equations. Now the coefficients are the unknowns, and you may have a new system to solve.

**Worked example.** *The system $ax - 3y = 7$ and $2x + by = 16$ has the solution $(5, 1)$. What is $ab$?*

First equation: $5a - 3 = 7$, so $a = 2$. Second equation: $10 + b = 16$, so $b = 6$. Then $ab = 12$.

### Matching for no solution or infinitely many

Put both equations in the form $Ax + By = C$. Find the one multiplier that turns a known coefficient in the first equation into the matching known coefficient in the second, sign included.

**Worked example.** *For what values of $k$ and $m$ does the system $4x - 6y = 10$ and $-6x + ky = m$ have infinitely many solutions?*

The multiplier turns $4x$ into $-6x$, so it is $-\\frac{3}{2}$. Then $k = (-6)(-\\frac{3}{2}) = 9$ and $m = 10(-\\frac{3}{2}) = -15$.

- Same left sides, same right sides: infinitely many.
- Same left sides, different right sides: none.
- Left sides not proportional: exactly one. Here "exactly one solution" means $k \\neq 9$.

If an equation is given as $y = mx + b$, rewrite it in standard form first. Moving the $x$-term across the equals sign changes its sign.

**Trap:** dropping the negative in the multiplier, or scaling the left side and forgetting the right. A pair with matching left sides and different right sides is the no-solution answer, planted next to the correct one.`,
    },
    {
      id: 'swpt2-q3',
      type: 'quiz' as const,
      question: `The lines $ax + by = 7$ and $bx + ay = 8$ intersect at the point $(2, 1)$. What is the value of $a - b$?`,
      options: [`$-1$`, `$1$`, `$3$`, `$5$`],
      correctAnswer: 0,
      explanation: `Substituting $(2, 1)$ gives $2a + b = 7$ and $a + 2b = 8$, and subtracting the second from the first gives $a - b = -1$ directly (here $a = 2$ and $b = 3$). 5 is $a + b$ and 3 is $b$ alone. Swapping the coordinates, with $x = 1$ and $y = 2$, gives $a = 3$ and $b = 2$, which produces 1.`,
    },
    {
      id: 'swpt2-q4',
      type: 'quiz' as const,
      question: `For which values of $p$ and $q$ does the system $y = \\frac{3}{2}x - 5$ and $px + 4y = q$ have infinitely many solutions?`,
      options: [
        `$p = 6$ and $q = 20$`,
        `$p = -6$ and $q = -20$`,
        `$p = -6$ and $q = 20$`,
        `$p = 6$ and $q = -20$`,
      ],
      correctAnswer: 1,
      explanation: `Multiply the first equation by 4 to get $4y = 6x - 20$, which in standard form is $-6x + 4y = -20$. The two equations are identical when $p = -6$ and $q = -20$. $p = 6$ and $q = -20$ moves the $6x$ across without changing its sign. With $p = -6$ and $q = 20$ the left sides match but the right sides differ, so that system has no solution.`,
    },
  ],
}
