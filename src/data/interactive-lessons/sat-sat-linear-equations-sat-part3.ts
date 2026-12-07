export const satLinearEquationsPart3Data = {
  topicSlug: 'sat-linear-equations-sat',
  sections: [
    {
      id: 'le3-intro',
      type: 'text' as const,
      content: `# Linear Equations & Inequalities

**Part 3 of 7 — Linear Inequalities**

The SAT tests inequalities in both algebraic and graphical form.

### Solving Linear Inequalities

Same rules as equations EXCEPT: **flip the inequality sign when multiplying or dividing by a negative**.

**Example:**
$$-3x + 6 > 12$$
$$-3x > 6$$
$$x < -2 \\quad \\text{(flip!)}$$

### Compound Inequalities

$$-1 < 2x + 3 \\leq 9$$

Subtract 3 from all parts: $-4 < 2x \\leq 6$

Divide by 2: $-2 < x \\leq 3$

---

### Worked Example 1

**Solve $5 - 2x \\geq 13$ and graph the solution.**

| Step | Work |
|------|------|
| Subtract 5 | $-2x \\geq 8$ |
| Divide by $-2$ (FLIP!) | $x \\leq -4$ |
| Graph | Solid dot at $-4$, shade left |

### Worked Example 2

**Solve the compound inequality $-7 < 3x + 2 \\leq 14$.**

| Step | Work |
|------|------|
| Subtract 2 from all parts | $-9 < 3x \\leq 12$ |
| Divide all by 3 | $-3 < x \\leq 4$ |
| Meaning | $x$ is between $-3$ (exclusive) and $4$ (inclusive) |

### Graphing Inequalities

- $y > mx + b$: shade **above** the line, **dashed** boundary
- $y \\leq mx + b$: shade **below** the line, **solid** boundary
- The solution to a system of inequalities is the **overlap** region

### SAT Pattern ⚠️

The SAT loves: "Which point is in the solution set of $y > 2x - 1$ and $y < -x + 5$?" Plug each answer choice into BOTH inequalities and check.`
    },
    {
      id: 'le3-quiz1',
      type: 'multiple-choice' as const,
      content: '**Inequalities — Basics** 🎯',
      exercise: {
        questions: [
          {
            question: 'If $-2x + 5 > 11$, which represents all solutions?',
            options: ['$x < -3$', '$x > -3$', '$x < 3$', '$x > 3$'],
            correctAnswer: 0,
            explanation: '$-2x > 6$ → $x < -3$ (flip the sign when dividing by $-2$). This is the most common SAT inequality trap.'
          },
          {
            question: 'Which point is in the solution set of $y > x + 1$ and $y < -x + 5$?',
            options: ['$(1, 3)$', '$(0, 0)$', '$(3, 1)$', '$(4, 4)$'],
            correctAnswer: 0,
            explanation: 'Check $(1, 3)$: Is $3 > 1 + 1 = 2$? Yes. Is $3 < -1 + 5 = 4$? Yes. Both satisfied. The other points fail at least one inequality.'
          },
          {
            question: 'If $-5 \\leq 3x + 1 < 10$, what is the range of $x$?',
            options: ['$-2 \\leq x < 3$', '$-2 < x \\leq 3$', '$-1 \\leq x < 3$', '$-2 \\leq x < 4$'],
            correctAnswer: 0,
            explanation: 'Subtract 1: $-6 \\leq 3x < 9$. Divide by 3: $-2 \\leq x < 3$. The inequality types (≤ vs <) are preserved when dividing by a positive number.'
          }
        ]
      }
    },
    {
      id: 'le3-text2',
      type: 'text' as const,
      content: `### Systems of Inequalities on the SAT

When two inequalities define a region, the SAT typically asks:
- "Which point is in the solution region?"
- "Which inequality represents the shaded region?"

### Worked Example 3

**A student needs at least 60 hours of study across two subjects. They spend $x$ hours on math and $y$ hours on science, with at most 40 hours on math. Write the system.**

| Constraint | Inequality |
|-----------|-----------|
| Total at least 60 | $x + y \\geq 60$ |
| Math at most 40 | $x \\leq 40$ |
| Both non-negative | $x \\geq 0,\\; y \\geq 0$ |

### Worked Example 4

**From a graph: a dashed line through $(0, 4)$ with slope $-2$, shaded below. Write the inequality.**

| Step | Work |
|------|------|
| Equation of line | $y = -2x + 4$ |
| Dashed = strict | Use $<$ or $>$ (not $\\leq$ or $\\geq$) |
| Shaded below | $y < -2x + 4$ |

> **SAT Tip:** Solid line = $\\leq$ or $\\geq$. Dashed line = $<$ or $>$. Always check the line type before selecting!`
    },
    {
      id: 'le3-quiz2',
      type: 'multiple-choice' as const,
      content: '**Inequality Applications** 🎯',
      exercise: {
        questions: [
          {
            question: 'A bakery makes cakes ($c$) and pies ($p$). Each cake needs 3 cups of flour, each pie needs 2 cups. They have at most 24 cups. Which inequality models this?',
            options: ['$3c + 2p \\leq 24$', '$3c + 2p \\geq 24$', '$3c + 2p = 24$', '$2c + 3p \\leq 24$'],
            correctAnswer: 0,
            explanation: '"At most 24" means $\\leq 24$. 3 cups per cake and 2 cups per pie gives $3c + 2p \\leq 24$.'
          },
          {
            question: 'The graph shows a solid line $y = \\frac{1}{2}x + 3$ with shading above. Which inequality matches?',
            options: ['$y \\geq \\frac{1}{2}x + 3$', '$y > \\frac{1}{2}x + 3$', '$y \\leq \\frac{1}{2}x + 3$', '$y < \\frac{1}{2}x + 3$'],
            correctAnswer: 0,
            explanation: 'Solid line = includes boundary ($\\leq$ or $\\geq$). Shaded above = $y \\geq$. So $y \\geq \\frac{1}{2}x + 3$.'
          },
          {
            question: 'Which point is a solution of the system $y \\geq 2x - 1$ and $x + y < 6$?',
            options: ['$(1, 3)$', '$(3, 2)$', '$(2, 5)$', '$(0, -2)$'],
            correctAnswer: 0,
            explanation: 'At $(1, 3)$: $3 \\geq 1$ is true and $1 + 3 = 4 < 6$ is true. $(3, 2)$ fails the first inequality, $(2, 5)$ fails the second, and $(0, -2)$ fails the first.'
          }
        ]
      }
    },
    {
      id: 'le3-text3',
      type: 'text' as const,
      content: `### Which Side to Shade: Use a Test Point

Pick a point that is not on the boundary line; $(0, 0)$ is the easiest. If it makes the inequality true, shade its side. If not, shade the other side.

**Example:** for $2x - 3y < 6$, test $(0, 0)$: $0 < 6$ is true, so shade the side that contains the origin.

- $y > -5$: a dashed HORIZONTAL line at $y = -5$, shaded above.
- $x \\geq 2$: a solid VERTICAL line at $x = 2$, shaded to the right.

### On a Number Line

$-3 < x \\leq 5$: an OPEN circle at $-3$ (not included), a CLOSED circle at $5$ (included), shaded between.

### Worked Example 5 — The Greatest Whole Number

**A student has $60$ dollars. A calculator costs $22.50$ dollars and pens cost $3.25$ dollars each. After buying the calculator, what is the greatest number of pens the student can buy?**

| Step | Work |
|------|------|
| Inequality | $22.50 + 3.25p \\leq 60$ |
| Solve | $p \\leq 11.5\\ldots$ |
| Whole pens only | Round DOWN: $11$ |

### Worked Example 6 — The Least Whole Number

**A club has raised $140$ dollars and needs at least $520$. Each ticket it sells brings in $15$ dollars. What is the least number of tickets it must sell?**

| Step | Work |
|------|------|
| Inequality | $140 + 15t \\geq 520$ |
| Solve | $t \\geq 25.3\\ldots$ |
| Whole tickets only | Round UP: $26$ |

### Worked Example 7 — Counting Whole-Number Solutions

**Each box weighs $15$ pounds. A shipment of $n$ boxes must weigh at least $100$ pounds and less than $200$ pounds. How many values of $n$ are possible?**

| Step | Work |
|------|------|
| Lower bound | $15n \\geq 100$ → $n \\geq 6.67$, so $n \\geq 7$ |
| Upper bound | $15n < 200$ → $n < 13.33$, so $n \\leq 13$ |
| Count | $7$ through $13$: $13 - 7 + 1 = 7$ values |

> **SAT Tip:** "At most" problems round down and "at least" problems round up. Rounding to the nearest whole number is the planted mistake.`
    },
    {
      id: 'le3-quiz3',
      type: 'multiple-choice' as const,
      content: '**Graphs and Whole-Number Answers** 🎯',
      exercise: {
        questions: [
          {
            question: 'A van can carry at most $1{,}500$ pounds and already holds $420$ pounds. Boxes weigh $65$ pounds each. What is the greatest number of boxes that can be added?',
            options: ['$16$', '$17$', '$23$', '$6$'],
            correctAnswer: 0,
            explanation: '$420 + 65b \\leq 1500$ gives $b \\leq 16.6$, so the greatest whole number is $16$. Rounding up to $17$ goes over the limit, and $23$ ignores the $420$ pounds already loaded.'
          },
          {
            question: 'For how many integer values of $n$ is $8n$ at least $50$ and less than $100$?',
            options: ['$6$', '$5$', '$7$', '$12$'],
            correctAnswer: 0,
            explanation: '$8n \\geq 50$ gives $n \\geq 7$ and $8n < 100$ gives $n \\leq 12$. The integers $7$ through $12$ number $12 - 7 + 1 = 6$.'
          },
          {
            question: 'How is $x < -1$ graphed in the coordinate plane?',
            options: ['A dashed vertical line at $x = -1$, shaded to the left', 'A solid vertical line at $x = -1$, shaded to the left', 'A dashed horizontal line at $y = -1$, shaded below', 'A dashed vertical line at $x = -1$, shaded to the right'],
            correctAnswer: 0,
            explanation: '$x = -1$ is a vertical line. The inequality is strict, so the line is dashed, and $x$-values less than $-1$ are to the left.'
          }
        ]
      }
    },
    {
      id: 'le3-text4',
      type: 'text' as const,
      content: `### Inequality Word Problems With More Than One Condition

### Worked Example 8 — Comparing Two Plans

**Company A charges $80$ dollars plus $6$ dollars per shirt. Company B charges $10$ dollars per shirt with no fee. What is the least number of shirts for which Company A costs less?**

| Step | Work |
|------|------|
| Inequality | $80 + 6n < 10n$ |
| Solve | $80 < 4n$ → $n > 20$ |
| Least whole number | $21$ (at $20$ the costs are equal) |

### Worked Example 9 — Substitute What You Know

**Adult tickets cost $20$ dollars and student tickets cost $12$ dollars. The hall holds at most $250$ people, and at least $3{,}600$ dollars must be collected. If exactly $100$ adult tickets are sold, what is the least number of student tickets that must be sold?**

| Step | Work |
|------|------|
| Money | $20(100) + 12s \\geq 3600$ → $s \\geq 133.3$, so $s \\geq 134$ |
| Seats | $100 + s \\leq 250$ → $s \\leq 150$ |
| Answer the question | Least: $134$ (anything from $134$ to $150$ works) |

### Worked Example 10 — A Point in the Region

**The point $(4, b)$ is in the solution region of $y < -\\frac{1}{2}x + 9$ and $y \\geq x - 3$. What is the greatest possible integer value of $b$?**

| Step | Work |
|------|------|
| Substitute $x = 4$ in the first | $b < 7$ |
| Substitute $x = 4$ in the second | $b \\geq 1$ |
| Greatest integer | $6$ (not $7$: the inequality is strict) |

### Worked Example 11 — Check Every Constraint

**A shop makes $x$ chairs and $y$ tables. It can make at most $20$ pieces, and it has $70$ hours: a chair takes $2$ hours and a table takes $5$. If it makes $5$ chairs, what is the greatest number of tables it can make?**

| Step | Work |
|------|------|
| Pieces | $5 + y \\leq 20$ → $y \\leq 15$ |
| Hours | $2(5) + 5y \\leq 70$ → $y \\leq 12$ |
| Both must hold | $12$ tables: the tighter limit wins |

With two constraints, the greatest or least value is found at a corner of the shaded region, where the boundary lines meet.

### Worked Example 12 — Consecutive Integers and Averages

**The sum of three consecutive even integers is more than $60$ and less than $78$. What is the greatest possible value of the largest integer?** With $x$, $x + 2$, $x + 4$: $60 < 3x + 6 < 78$ gives $18 < x < 24$. The even choices are $20$ and $22$, so the largest integer can be at most $22 + 4 = 26$.

**A student's four test scores are $82$, $90$, $76$ and $88$. The final exam counts twice. What is the least final-exam score that gives an average of at least $85$?** $\\frac{336 + 2f}{6} \\geq 85$ gives $2f \\geq 174$, so $f \\geq 87$.`
    },
    {
      id: 'le3-quiz4',
      type: 'multiple-choice' as const,
      content: '**Inequalities in Context** 🎯',
      exercise: {
        questions: [
          {
            question: 'Plan A costs $50$ dollars plus $4$ dollars per visit. Plan B costs $9$ dollars per visit. What is the least number of visits for which Plan A costs less than Plan B?',
            options: ['$11$', '$10$', '$12$', '$5$'],
            correctAnswer: 0,
            explanation: '$50 + 4v < 9v$ gives $50 < 5v$, so $v > 10$. The least whole number is $11$; at $10$ visits the plans cost the same.'
          },
          {
            question: 'The point $(5, k)$ satisfies both $y > x - 2$ and $y \\leq -x + 12$. How many integer values of $k$ are possible?',
            options: ['$4$', '$5$', '$3$', '$7$'],
            correctAnswer: 0,
            explanation: '$k > 3$ and $k \\leq 7$, so $k$ can be $4$, $5$, $6$ or $7$: four values. Counting $3$ as well ignores that the first inequality is strict.'
          },
          {
            question: 'A student scored $80$, $86$ and $92$ on three tests. The final exam counts twice. What is the least final-exam score that gives an average of at least $88$?',
            options: ['$91$', '$94$', '$88$', '$182$'],
            correctAnswer: 0,
            explanation: 'There are five scores in the average: $\\frac{258 + 2f}{5} \\geq 88$ gives $2f \\geq 182$, so $f \\geq 91$. $94$ comes from counting the final only once.'
          }
        ]
      }
    },
    {
      id: 'le3-dropdown',
      type: 'dropdown-select' as const,
      content: '**Inequality Symbols** 🔍\n\nMatch each phrase to the correct inequality symbol.',
      exercise: {
        dropdowns: [
          { label: '"at most 50"', options: ['$\\leq 50$', '$\\geq 50$', '$< 50$', '$> 50$'] },
          { label: '"more than 10"', options: ['$\\leq 10$', '$\\geq 10$', '$< 10$', '$> 10$'] },
          { label: '"no fewer than 25"', options: ['$\\leq 25$', '$\\geq 25$', '$< 25$', '$> 25$'] },
          { label: '"less than 100"', options: ['$\\leq 100$', '$\\geq 100$', '$< 100$', '$> 100$'] }
        ],
        correctAnswers: ['$\\leq 50$', '$> 10$', '$\\geq 25$', '$< 100$'],
        hint1: '"At most" means the maximum allowed — includes equality.',
        hint2: '"More than" is strictly greater — does NOT include equality.',
        hint3: '"No fewer than" means at least — includes equality.',
        explanation: '"At most 50" = $\\leq 50$. "More than 10" = $> 10$. "No fewer than 25" = $\\geq 25$. "Less than 100" = $< 100$.'
      }
    },
    {
      id: 'le3-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 3

| Rule | Detail |
|------|--------|
| Flip when negative | Multiply/divide by a negative → reverse the inequality |
| Compound | Operate on all three parts simultaneously |
| Graphing: line type | Dashed = strict ($<$, $>$), Solid = inclusive ($\\leq$, $\\geq$) |
| Graphing: shading | Above = $>$ or $\\geq$, Below = $<$ or $\\leq$ |
| System overlap | Solution is where both shaded regions intersect |

- To check a point: plug into BOTH inequalities — both must be true
- "At most" = $\\leq$, "at least" = $\\geq$, "more than" = $>$, "fewer than" = $<$
- Compound inequalities preserve $\\leq$ vs $<$ when dividing by a positive`
    }
  ]
};
