export const lessonData = {
  topicSlug: 'act-linear-equations-inequalities-foundations-act',
  sections: [
    {
      id: 'leif1-intro',
      type: 'text' as const,
      content: `# Linear Equations & Inequalities: Foundations

**Part 1 of 2 — Equations, Formulas and Inequality Words**

An **equation** says two things are equal. A **variable**, such as $x$, is a letter that stands for an unknown number. To **solve** means to find the number that makes both sides equal.

### The balance rule

Think of a balance scale. Whatever you do to one side, do to the other side, and the scale stays level.

To get $x$ alone, **undo** what was done to it. Subtracting undoes adding. Dividing undoes multiplying. Undo the adding or subtracting first, then the multiplying.

### Worked example 1: two steps

If $5x + 7 = 42$, what is $x$?

- **Step 1.** Undo the $+7$. Subtract 7 from both sides: $5x = 35$.
- **Step 2.** $5x$ means 5 times $x$. Divide both sides by 5: $x = 7$.
- **Check.** $5(7) + 7 = 35 + 7 = 42$. It works.

### Parentheses

The number in front of parentheses multiplies **everything** inside. If $4(x - 2) = 20$, divide both sides by 4 first: $x - 2 = 5$. Then add 2: $x = 7$.

### A fraction in front of x

$\\frac{3x}{5}$ means 3 times $x$, divided by 5. If $\\frac{3x}{5} = 12$, multiply both sides by 5 to get $3x = 60$. Then divide by 3: $x = 20$.

### Worked example 2: x on both sides

If $6x - 4 = 2x - 24$, what is $x$?

- **Step 1.** Get all the $x$ terms on one side. Subtract $2x$ from both sides: $4x - 4 = -24$.
- **Step 2.** Add 4 to both sides: $4x = -20$.
- **Step 3.** Divide both sides by 4: $x = -5$.
- **Check.** $6(-5) - 4 = -34$ and $2(-5) - 24 = -34$. It works.

A negative answer is normal. Keep the sign.

### Formulas

A **formula** is an equation with several letters. The volume of a pyramid is $V = \\frac{1}{3}Bh$. To solve for $h$, treat the other letters like numbers. Multiply both sides by 3: $3V = Bh$. Divide both sides by $B$: $h = \\frac{3V}{B}$.

### Inequality symbols

An **inequality** compares two amounts that may not be equal.

| Symbol | Read as | Words on the ACT |
|------|------|------|
| $<$ | less than | fewer than, below |
| $\\le$ | less than or equal to | at most, no more than |
| $>$ | greater than | more than, above |
| $\\ge$ | greater than or equal to | at least, no less than |

"A boat can hold at most 6 people" means $p \\le 6$. Exactly 6 is allowed, so the sign has the line under it.

Solve an inequality with the same moves. For $2x + 3 < 11$, subtract 3 to get $2x < 8$, then divide by 2: $x < 4$.

### The beginner trap: stopping one step early

In worked example 1, $5x = 35$ is not the answer. The question asks for $x$, so finish the division. Wrong choices on the ACT are often the number you get one step too soon.`
    },
    {
      id: 'leif1-q1',
      type: 'quiz' as const,
      question: `If $\\frac{2x}{3} = 10$, what is the value of $x$?`,
      options: [`$5$`, `$\\frac{20}{3}$`, `$15$`, `$30$`],
      correctAnswer: 2,
      explanation: `Multiply both sides by 3 to get $2x = 30$, then divide by 2: $x = 15$. Check: $\\frac{2(15)}{3} = \\frac{30}{3} = 10$. The choice 30 stops one step early, before dividing by 2, and $\\frac{20}{3}$ multiplies 10 by $\\frac{2}{3}$ when the fraction should be undone. The choice 5 divides 10 by 2 and forgets the 3.`
    },
    {
      id: 'leif1-q2',
      type: 'quiz' as const,
      question: `If $3(x - 5) = 24$, what is the value of $x$?`,
      options: [`$3$`, `$8$`, `$\\frac{29}{3}$`, `$13$`],
      correctAnswer: 3,
      explanation: `Divide both sides by 3 to get $x - 5 = 8$, then add 5: $x = 13$. The choice 8 stops at $x - 5$, and 3 subtracts 5 when it should add it. Multiplying only the $x$ by 3 gives $3x - 5 = 24$ and $\\frac{29}{3}$, but the 3 multiplies both terms inside the parentheses.`
    },
    {
      id: 'leif1-q3',
      type: 'quiz' as const,
      question: `What value of $x$ makes the equation $8x - 3 = 5x - 21$ true?`,
      options: [`$-8$`, `$-6$`, `$-\\frac{18}{13}$`, `$6$`],
      correctAnswer: 1,
      explanation: `Subtract $5x$ from both sides to get $3x - 3 = -21$, add 3 to get $3x = -18$, and divide by 3: $x = -6$. Subtracting 3 where you should add it gives $3x = -24$ and $-8$. Adding $5x$ to the left instead of subtracting it gives $13x = -18$, and 6 drops the negative sign.`
    },
    {
      id: 'leif1-q4',
      type: 'quiz' as const,
      question: `The formula $d = rt$ gives the distance $d$ traveled at a steady rate $r$ for a time $t$. Which expression gives $t$ in terms of $d$ and $r$?`,
      options: [`$\\frac{d}{r}$`, `$\\frac{r}{d}$`, `$dr$`, `$d - r$`],
      correctAnswer: 0,
      explanation: `In $d = rt$, the $t$ is multiplied by $r$, so divide both sides by $r$: $t = \\frac{d}{r}$. Check: 60 miles per hour for 2 hours is 120 miles, and $\\frac{120}{60} = 2$. The choice $dr$ multiplies where it should divide, $\\frac{r}{d}$ is the right answer turned upside down, and $d - r$ subtracts, which only undoes adding.`
    },
    {
      id: 'leif1-q5',
      type: 'quiz' as const,
      question: `A school bus can carry at most 48 passengers. Which inequality describes the number of passengers $p$ that the bus can carry?`,
      options: [`$p < 48$`, `$p > 48$`, `$p \\ge 48$`, `$p \\le 48$`],
      correctAnswer: 3,
      explanation: `"At most 48" means 48 or fewer, and exactly 48 is allowed, so $p \\le 48$. The sign $<$ would leave out a full bus of 48. The signs $>$ and $\\ge$ describe more than 48 passengers, which is what the rule forbids.`,
    },
  ],
}
