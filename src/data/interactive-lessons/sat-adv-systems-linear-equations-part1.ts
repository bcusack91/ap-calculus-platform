export const lessonData = {
  topicSlug: 'sat-systems-linear-equations-advanced',
  sections: [
    {
      id: 'advsys1-patterns',
      type: 'text' as const,
      content: `# The 700-800 Patterns: Systems of Linear Equations

**Part 1 of 3 — The Four Structures Behind Hard Systems Items**

Hard systems items test whether you see the proportion between two equations, the combination that answers in one move, and the quantity the last sentence actually asks for.

### Archetype 1: A Constant That Makes "No Solution"

Two lines have no common point when they are parallel and distinct. For $Ax + By = C$ and $Dx + Ey = F$, that means the left sides are proportional and the constants are not: one factor turns $A$ into $D$ and $B$ into $E$, and that same factor does **not** turn $C$ into $F$.

Three moves: find the factor from the pair of coefficients you know, apply it to the other coefficient, check the constants.

### No Solution, Example 1: Standard Form

**The system $4x - 6y = 11$ and $ax + 15y = 2$ has no solution. What is the value of $a$?**

| Step | Work |
|------|------|
| Factor from the $y$-coefficients | $15 \\div (-6) = -\\frac{5}{2}$ |
| Apply it to the $x$-coefficient | $a = 4\\left(-\\frac{5}{2}\\right) = -10$ |
| Check the constants | $11\\left(-\\frac{5}{2}\\right) = -27.5 \\ne 2$ |

**Planted choices:** $10$ (the sign of the factor dropped), $-\\frac{5}{2}$ (the factor itself), and $60$ (the product $4 \\cdot 15$).

### No Solution, Example 2: Fraction Coefficients

**The system $\\frac{2}{3}x + \\frac{1}{6}y = 5$ and $8x + ky = 13$ has no solution. What is the value of $k$?**

| Step | Work |
|------|------|
| Factor from the $x$-coefficients | $8 \\div \\frac{2}{3} = 12$ |
| Apply it to the $y$-coefficient | $k = 12 \\cdot \\frac{1}{6} = 2$ |
| Check the constants | $5 \\cdot 12 = 60 \\ne 13$ |

Or clear the fractions first: multiplying the first equation by $6$ gives $4x + y = 30$, and the factor from $4$ to $8$ is $2$, so $k = 2$.

**Planted choices:** $12$ (the factor), $\\frac{1}{6}$ (the coefficient copied without scaling), and $\\frac{4}{3}$ (from $8 \\cdot \\frac{1}{6}$, scaling by the wrong number).

### No Solution, Example 3: Slope Form and a Scaled Ask

**The system $y = -\\frac{2}{5}x + 3$ and $y = mx - 8$ has no solution. What is the value of $15m$?**

In slope-intercept form, no solution means equal slopes and different intercepts. So $m = -\\frac{2}{5}$ and $15m = -6$. The intercepts $3$ and $-8$ differ, so the lines are distinct.

**Planted choices:** $-\\frac{2}{5}$ (the slope, when the question asks for $15m$) and $6$ (the sign lost).

### No Solution, Example 4: Mixed Forms

**The system $6x + 4y = 9$ and $y = mx + 1$ has no solution. What is the value of $m$?**

A line in standard form has slope $-\\frac{A}{B}$, so the first line has slope $-\\frac{6}{4} = -\\frac{3}{2}$, and $m = -\\frac{3}{2}$. Its $y$-intercept is $\\frac{9}{4}$, not $1$, so the lines are distinct.

**Planted choices:** $\\frac{3}{2}$ (the negative in $-\\frac{A}{B}$ forgotten) and $-\\frac{2}{3}$ (the ratio upside down).`
    },
    {
      id: 'advsys1-q1',
      type: 'quiz' as const,
      question: 'In the system $2x + 7y = 12$ and $6x + ky = 5$, $k$ is a constant. If the system has no solution, what is the value of $k$?',
      options: ['$-21$', '$3$', '$14$', '$21$'],
      correctAnswer: 3,
      explanation: 'The $x$-coefficients give the factor $6 \\div 2 = 3$, so the left sides are proportional when $k = 7 \\cdot 3 = 21$. The constants break the proportion, since $12 \\cdot 3 = 36 \\ne 5$, so the lines are parallel and distinct. $3$ is the factor itself, $14$ is the product $2 \\cdot 7$ of the wrong pair, and $-21$ adds a negative sign that nothing in the system supports.'
    },
    {
      id: 'advsys1-q1b',
      type: 'quiz' as const,
      question: 'In the system $\\frac{3}{4}x - \\frac{1}{2}y = 5$ and $9x + ky = 20$, $k$ is a constant. If the system has no solution, what is the value of $k$?',
      options: ['$-6$', '$-\\frac{9}{2}$', '$6$', '$12$'],
      correctAnswer: 0,
      explanation: 'The factor from the $x$-coefficients is $9 \\div \\frac{3}{4} = 12$, so $k = 12 \\cdot \\left(-\\frac{1}{2}\\right) = -6$. The constants do not match, since $5 \\cdot 12 = 60 \\ne 20$, so there is no solution. $12$ is the factor rather than $k$, $6$ loses the negative on the $y$-coefficient, and $-\\frac{9}{2}$ multiplies $-\\frac{1}{2}$ by $9$ instead of by the factor.'
    },
    {
      id: 'advsys1-infinite',
      type: 'text' as const,
      content: `### Archetype 2: Constants That Make "Infinitely Many Solutions"

Infinitely many solutions means the two equations describe the same line: the whole second equation, constant included, is one multiple of the first. One factor therefore fixes two unknown constants, and the question asks for something built from both.

### Infinitely Many, Example 1: A Sum

**The system $12x - 8y = 20$ and $9x + cy = d$ has infinitely many solutions. What is the value of $c + d$?**

| Step | Work |
|------|------|
| Factor from the $x$-coefficients | $9 \\div 12 = \\frac{3}{4}$ |
| Scale the $y$-coefficient | $c = -8 \\cdot \\frac{3}{4} = -6$ |
| Scale the constant | $d = 20 \\cdot \\frac{3}{4} = 15$ |
| Answer the question | $c + d = 9$ |

**Planted choices:** $-6$ and $15$ (each constant alone) and $21$ (from taking $c = 6$).

### Infinitely Many, Example 2: The Factor Runs One Way

**The system $ax - 9y = 30$ and $2x - 6y = c$ has infinitely many solutions. What is the value of $\\frac{a}{c}$?**

The known pair is the $y$-coefficients, and the unknowns sit in different equations, so write the direction down first: **second equation times $\\frac{3}{2}$ equals first equation**, because $-6 \\cdot \\frac{3}{2} = -9$.

| Step | Work |
|------|------|
| $x$-coefficients | $a = 2 \\cdot \\frac{3}{2} = 3$ |
| Constants | $c \\cdot \\frac{3}{2} = 30$, so $c = 20$ |
| Answer the question | $\\frac{a}{c} = \\frac{3}{20}$ |

**Planted choices:** $\\frac{20}{3}$ (the ratio upside down) and $\\frac{1}{15}$ (from $c = 45$, multiplying $30$ by $\\frac{3}{2}$ when the factor runs the other way).

### Infinitely Many, Example 3: Negative Factor, Shifted Ask

**The system $5x - 2y = 6$ and $-20x + 8y = k$ has infinitely many solutions. What is the value of $k + 10$?**

Both coefficient pairs give the factor $-4$: $5(-4) = -20$ and $-2(-4) = 8$. So $k = 6(-4) = -24$, and $k + 10 = -14$.

**Planted choices:** $-24$ (the constant itself, when the question asks for $k + 10$), $34$ (from $k = 24$, the sign dropped), and $14$.

### No Solution and Infinitely Many Are One Test

In that last system, any value of $k$ other than $-24$ gives no solution. The coefficients decide whether the lines are parallel. The constant decides whether parallel means the same line or lines that never meet. If the coefficients are not proportional at all, the system has exactly one solution, whatever the constants are.`
    },
    {
      id: 'advsys1-q2',
      type: 'quiz' as const,
      question: 'The system $10x - 4y = 6$ and $cx + 6y = d$ has infinitely many solutions, where $c$ and $d$ are constants. What is the value of $c + d$?',
      options: ['$-24$', '$-15$', '$-9$', '$24$'],
      correctAnswer: 0,
      explanation: 'The $y$-coefficients set the factor: $6 \\div (-4) = -\\frac{3}{2}$. Then $c = 10 \\cdot \\left(-\\frac{3}{2}\\right) = -15$ and $d = 6 \\cdot \\left(-\\frac{3}{2}\\right) = -9$, so $c + d = -24$. $-15$ is $c$ alone and $-9$ is $d$ alone, and $24$ comes from dropping the negative on the factor.'
    },
    {
      id: 'advsys1-q2b',
      type: 'quiz' as const,
      question: 'The system $ax - 8y = 28$ and $9x + 12y = c$ has infinitely many solutions, where $a$ and $c$ are constants. What is the value of $a - c$?',
      options: ['$-48$', '$-36$', '$36$', '$48$'],
      correctAnswer: 2,
      explanation: 'The first equation times $-\\frac{3}{2}$ gives the second, because $-8 \\cdot \\left(-\\frac{3}{2}\\right) = 12$. So $a \\cdot \\left(-\\frac{3}{2}\\right) = 9$ gives $a = -6$, and $c = 28 \\cdot \\left(-\\frac{3}{2}\\right) = -42$. Then $a - c = -6 + 42 = 36$. $-48$ is $a + c$, $-36$ is $c - a$, and $48$ comes from taking $a = 6$ with the sign of the factor lost.'
    },
    {
      id: 'advsys1-combine',
      type: 'text' as const,
      content: `### Archetype 3: Asked for a Combination, Get It in One Move

When the question asks for $x + y$, $x - y$, or the cost of one of each, do not solve for the variables first. Add the two equations, subtract them, and see which result is a multiple of what is asked.

### Combination Example 1: Mirrored Coefficients

**If $4x + 9y = 70$ and $9x + 4y = 60$, what is the value of $\\frac{x + y}{5}$?**

| Step | Work |
|------|------|
| Add the equations | $13x + 13y = 130$ |
| Divide by $13$ | $x + y = 10$ |
| Answer the question | $\\frac{x + y}{5} = 2$ |

**Planted choices:** $10$ (one step short of the ask) and $130$ (the sum before dividing).

### The Same Pair Gives the Difference

Subtracting the first equation from the second gives $5x - 5y = -10$, so $x - y = -2$. Swapped coefficients always hand you both the sum and the difference, and the one you were not asked for is planted.

For $x - y$, fix the order of subtraction before you start. Second minus first gave $x - y$ here. First minus second gives $5y - 5x = 10$, which is $y - x = 2$: the right size with the wrong sign, and it will be among the choices.

### Combination Example 2: Not Mirrored

**At a nursery, $5$ ferns and $2$ pots cost $41$ dollars, and $8$ ferns and $5$ pots cost $71$ dollars. What is the total cost of $1$ fern and $1$ pot?**

| Step | Work |
|------|------|
| Subtract the first purchase from the second | $3f + 3p = 30$ |
| Divide by $3$ | $f + p = 10$ dollars |

The signal is that the difference (or the sum) of the two equations has **equal coefficients**. Here $8 - 5 = 3$ and $5 - 2 = 3$. Check for that before you isolate anything.

**Planted choices:** $7$ and $3$ (the price of a fern and of a pot, which you never needed) and $30$ (three of each).

### Combination Example 3: The Ask Is a Multiple

**If $6x - y = 20$ and $2x + 5y = 12$, what is the value of $4x + 2y$?**

Adding gives $8x + 4y = 32$, which is twice the ask, so $4x + 2y = 16$. The solution itself is $x = 3.5$ and $y = 1$. Awkward individual values are a sign that the item wants a combination.

**Planted choices:** $32$ (the sum, not halved) and $8$ (halved twice, the value of $2x + y$).

### Combination Example 4: No Shortcut, Then Build the Answer

**If $2x + y = 13$ and $x - 3y = -4$, what is the value of $x^{2} + y^{2}$?**

Neither the sum $3x - 2y = 9$ nor the difference $x + 4y = 17$ helps, so solve.

| Step | Work |
|------|------|
| From the first equation | $y = 13 - 2x$ |
| Substitute | $x - 3(13 - 2x) = -4$, so $7x = 35$ and $x = 5$ |
| Back-substitute | $y = 13 - 10 = 3$ |
| Answer the question | $25 + 9 = 34$ |

**Planted choices:** $64$ (the square of the sum, $(x + y)^{2}$), $8$ (the sum $x + y$), and $16$ (the difference of the squares). When the ask is an expression, write the expression down before you solve and evaluate it last.`
    },
    {
      id: 'advsys1-q3',
      type: 'quiz' as const,
      question: 'If $3x + 8y = 71$ and $8x + 3y = 61$, what is the value of $x + y$?',
      options: ['$2$', '$5$', '$12$', '$132$'],
      correctAnswer: 2,
      explanation: 'Adding the equations gives $11x + 11y = 132$, so $x + y = 12$. $132$ is the sum before dividing by $11$. $5$ is $x$ alone and $2$ is $y - x$, since the full solution is $x = 5$ and $y = 7$.'
    },
    {
      id: 'advsys1-q3b',
      type: 'quiz' as const,
      question: 'At a market stall, $9$ melons and $5$ pineapples cost $\\$54.00$, and $5$ melons and $1$ pineapple cost $\\$22.00$. What is the total cost of $3$ melons and $3$ pineapples?',
      options: ['$\\$8.00$', '$\\$19.00$', '$\\$24.00$', '$\\$32.00$'],
      correctAnswer: 2,
      explanation: 'Subtracting the second purchase from the first gives $4m + 4p = 32$, so one melon and one pineapple cost $\\$8.00$ and three of each cost $\\$24.00$. $\\$8.00$ is one of each, a step short, and $\\$32.00$ is four of each, the difference before dividing. $\\$19.00$ comes from adding the purchases to get $76$ and dividing by $4$, although the sum $14m + 6p$ does not have equal coefficients.'
    },
    {
      id: 'advsys1-categories',
      type: 'text' as const,
      content: `### Archetype 4: Two Categories, a Count and a Weighted Total

Tickets at two prices, boxes of two sizes, vehicles of two capacities. One equation counts the items and the other weights them. The system is routine. The last sentence is not: it asks for the money from one category, the gap between the two counts, or the people in one kind of vehicle.

**Fast route.** Pretend every item is the smaller kind. The shortfall against the real total, divided by the gap between the two sizes, is the number of the larger kind.

### Categories Example 1: Money From One Category

**A cinema sold matinee tickets for $9$ dollars each and evening tickets for $14$ dollars each. It sold $85$ tickets for $990$ dollars in all. How many dollars came from matinee tickets?**

| Step | Work |
|------|------|
| All $85$ at the matinee price | $85 \\cdot 9 = 765$ |
| Shortfall | $990 - 765 = 225$ |
| Evening tickets | $225 \\div 5 = 45$ |
| Matinee tickets | $85 - 45 = 40$ |
| Answer the question | $40 \\cdot 9 = 360$ dollars |

**Planted choices:** $40$ (a count, not dollars), $630$ (the evening money, the other category), and $560$ (the evening price times the matinee count).

### Categories Example 2: "How Many More"

**A studio ships mugs in boxes of $6$ and boxes of $10$. One order of $38$ boxes held $276$ mugs. How many more boxes of $6$ than boxes of $10$ were in the order?**

| Step | Work |
|------|------|
| Equations | $s + t = 38$ and $6s + 10t = 276$ |
| Substitute $s = 38 - t$ | $228 + 4t = 276$, so $t = 12$ |
| Other count | $s = 26$ |
| Answer the question | $26 - 12 = 14$ |

**Planted choices:** $12$ and $26$, the two counts. Had the question asked how many mugs travelled in boxes of $6$, the answer would be $26 \\cdot 6 = 156$, and $26$ would still be planted.

### Categories Example 3: A Relationship Instead of a Count

**At a café, each sandwich costs $4$ times as much as each cookie. An order of $3$ sandwiches and $6$ cookies costs $22.50$ dollars. What do $2$ sandwiches and $1$ cookie cost?**

| Step | Work |
|------|------|
| Relationship | $s = 4c$ |
| Substitute | $3(4c) + 6c = 22.50$, so $18c = 22.50$ and $c = 1.25$ |
| Sandwich | $s = 5.00$ |
| Answer the question | $2(5.00) + 1.25 = 11.25$ dollars |

**Planted choices:** $1.25$ and $5.00$ (the two prices) and $6.25$ (one of each). Direction is the trap: the larger quantity stands alone, so "$3$ times as many child tickets as adult tickets" is $c = 3a$.`
    },
    {
      id: 'advsys1-q4',
      type: 'quiz' as const,
      question: 'A bakery sells rolls for $\\$2.50$ each and loaves for $\\$6.00$ each. One morning it sold $96$ of these items for a total of $\\$359$. How much of that total came from loaves?',
      options: ['$\\$34$', '$\\$155$', '$\\$204$', '$\\$372$'],
      correctAnswer: 2,
      explanation: 'With $r + l = 96$ and $2.5r + 6l = 359$, substituting $r = 96 - l$ gives $240 + 3.5l = 359$, so $l = 34$ and $r = 62$. The loaves brought in $6 \\cdot 34 = 204$ dollars. $\\$34$ is the number of loaves, $\\$155$ is the money from rolls ($2.5 \\cdot 62$), and $\\$372$ is the loaf price times the roll count.'
    },
    {
      id: 'advsys1-q4b',
      type: 'quiz' as const,
      question: 'A school hall has tables that seat $4$ students and tables that seat $10$ students. Its $27$ tables seat exactly $174$ students when every seat is filled. How many more students sit at the tables for $10$ than at the tables for $4$?',
      options: ['$5$', '$46$', '$64$', '$110$'],
      correctAnswer: 1,
      explanation: 'If all $27$ tables seated $4$, there would be $108$ seats. The shortfall of $66$ divided by $6$ gives $11$ tables for $10$, so there are $16$ tables for $4$. The seats are $110$ and $64$, a difference of $46$. $5$ is the difference between the numbers of tables, and $64$ and $110$ are the two seat totals rather than their difference.'
    }
  ]
};
