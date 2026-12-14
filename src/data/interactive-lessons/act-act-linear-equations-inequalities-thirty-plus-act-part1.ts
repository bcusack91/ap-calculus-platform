export const lessonData = {
  topicSlug: 'act-linear-equations-inequalities-thirty-plus-act',
  sections: [
    {
      id: 'leit1-parameters',
      type: 'text' as const,
      content: `# Linear Equations & Inequalities: 30+

**Part 1 of 3 — Parameters and Fraction Equations**

Reminder: after simplifying, $ax + b = cx + d$ has one solution if $a \\neq c$, no solution if $a = c$ and $b \\neq d$, and infinitely many if $a = c$ and $b = d$. The hard items hide that structure under letters and leftover terms.

### Simplify everything before you compare

Distribute, then combine **every** $x$ term on each side. A stray $+x$ or $-3x$ changes the coefficient you set equal.

**Worked example.** The equation $3(kx - 2) + x = 13x + m$ has infinitely many solutions. What is $k + m$?

- Distribute and combine: $(3k + 1)x - 6 = 13x + m$.
- Coefficients match: $3k + 1 = 13$, so $k = 4$.
- Constants match: $m = -6$.
- So $k + m = -2$.

**Traps:** ignoring the lone $+x$ gives $3k = 13$, and reading $-6$ as 6 gives $k + m = 10$.

### Two conditions versus one

"Infinitely many" pins down **both** the coefficient and the constant. "No solution" pins down only the coefficient; the constant just has to be **different**. So a question asking what must be true for no solution has an answer of the form "this equals that **and** this does not equal that".

### The no-value twist

For what $a$ does $a(x + 2) = 5x + 10$ have no solution? Matching coefficients forces $a = 5$, but then both sides are $5x + 10$ and there are infinitely many solutions. No value of $a$ works. Always plug your parameter back in and look at the constants.

### Given a solution, find the parameter

If $x = 3$ is a solution, substitute 3 for $x$ first; what remains is an ordinary equation in the parameter.`
    },
    {
      id: 'leit1-q1',
      type: 'quiz' as const,
      question: `The equation $2(ax + 5) - 3x = 9x + c$ has infinitely many solutions, where $a$ and $c$ are constants. What is the value of $a + c$?`,
      options: [`$11$`, `$13$`, `$14.5$`, `$16$`],
      correctAnswer: 3,
      explanation: `Simplify the left side: $(2a - 3)x + 10 = 9x + c$. Infinitely many solutions needs $2a - 3 = 9$, so $a = 6$, and $c = 10$, giving $a + c = 16$. Ignoring the $-3x$ gives $2a = 9$ and 14.5, while treating it as $+3x$ gives $a = 3$ and 13. Forgetting to multiply the 5 by 2 makes $c = 5$ and the sum 11.`
    },
    {
      id: 'leit1-q2',
      type: 'quiz' as const,
      question: `The equation $k(x - 2) = 3x + c$, where $k$ and $c$ are constants, has no solution. Which of the following must be true?`,
      options: [
        `$k = 3$ and $c \\neq -6$`,
        `$k = 3$ and $c = -6$`,
        `$k \\neq 3$ and $c = -6$`,
        `$k = 3$ and $c \\neq 6$`,
      ],
      correctAnswer: 0,
      explanation: `Distribute: $kx - 2k = 3x + c$. No solution needs equal coefficients, $k = 3$, and different constants, so $-6 \\neq c$. If $c = -6$ as well, the two sides are identical, which gives infinitely many solutions, and any $k \\neq 3$ gives exactly one solution. The condition $c \\neq 6$ drops the negative sign of $-2k$ and would still allow $c = -6$.`
    },
    {
      id: 'leit1-fractions',
      type: 'text' as const,
      content: `### Binomial numerators: the minus sign reaches every term

Multiply every term by the LCD, and wrap each numerator in parentheses before distributing. A minus sign in front of a fraction multiplies the **whole** numerator, and a term with no fraction is multiplied by the LCD too.

**Worked example.** If $\\frac{x + 4}{3} - \\frac{x - 2}{4} = 3$, what is $x$?

- Multiply by 12: $4(x + 4) - 3(x - 2) = 36$.
- Distribute: $4x + 16 - 3x + 6 = 36$, so $x + 22 = 36$ and $x = 14$.
- Check: $\\frac{18}{3} - \\frac{12}{4} = 6 - 3 = 3$.

**Traps:** writing $-3x - 6$ gives $x + 10 = 36$ and 26; leaving the 3 unmultiplied gives $x + 22 = 3$ and $-19$. The ACT lists both.

### Cross-multiplying binomial denominators

When one fraction equals one fraction, cross-multiply and keep each binomial in parentheses. Pair each numerator with the **other** side's denominator.

**Worked example.** If $\\frac{5}{2x - 1} = \\frac{3}{x + 2}$, then $5(x + 2) = 3(2x - 1)$, so $5x + 10 = 6x - 3$ and $x = 13$. Check: $\\frac{5}{25} = \\frac{3}{15} = \\frac{1}{5}$.

**Trap:** pairing each numerator with its own denominator, $5(2x - 1) = 3(x + 2)$, gives $x = \\frac{11}{7}$.

### Reread the last line

Hard items often ask for $x + 4$ or $2x - 1$, not $x$, and offer $x$ itself as a choice. Sometimes you never need $x$ at all: if $3x - 7 = 11$, then $6x - 14$ is just $2(11) = 22$. With four choices and a calculator, backsolving each choice in the original equation is a reliable check.`
    },
    {
      id: 'leit1-q3',
      type: 'quiz' as const,
      question: `If $\\frac{x}{2} - \\frac{x - 4}{5} = \\frac{x + 1}{4}$, what is the value of $x$?`,
      options: [`$-15$`, `$-11$`, `$17$`, `$21$`],
      correctAnswer: 1,
      explanation: `Multiply every term by 20: $10x - 4(x - 4) = 5(x + 1)$, so $10x - 4x + 16 = 5x + 5$, $6x + 16 = 5x + 5$ and $x = -11$. Writing $-4x - 16$, so the negative never reaches the $-4$, gives 21. Writing $5x + 1$ on the right, without distributing the 5, gives $-15$, and making both errors gives 17.`
    },
    {
      id: 'leit1-q4',
      type: 'quiz' as const,
      question: `If $\\frac{3}{x + 4} = \\frac{5}{2x - 1}$, what is the value of $x + 4$?`,
      options: [`$27$`, `$23$`, `$21$`, `$9$`],
      correctAnswer: 0,
      explanation: `Cross-multiply: $3(2x - 1) = 5(x + 4)$, so $6x - 3 = 5x + 20$, $x = 23$ and $x + 4 = 27$ (check: $\\frac{3}{27} = \\frac{5}{45}$). The choice 23 is $x$, not the expression asked for. Subtracting 3 from 20 gives $x = 17$ and 21, and not distributing gives $6x - 1 = 5x + 4$, $x = 5$ and 9.`
    },
  ],
}
