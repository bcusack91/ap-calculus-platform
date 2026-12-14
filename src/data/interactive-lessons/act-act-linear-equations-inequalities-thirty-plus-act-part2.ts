export const lessonData = {
  topicSlug: 'act-linear-equations-inequalities-thirty-plus-act',
  sections: [
    {
      id: 'leit2-formulas',
      type: 'text' as const,
      content: `# Linear Equations & Inequalities: 30+

**Part 2 of 3 — Hard Formulas and Inequality Reasoning**

Reminder: to solve a formula for one letter, treat every other letter as a number. The hard versions put the target letter in **two places**, often with one of them in a denominator.

### Collect, factor, divide

1. Clear any fraction by multiplying both sides by its denominator.
2. Move **every** term containing the target to one side and everything else to the other.
3. **Factor** the target out.
4. Divide by what is left in the parentheses.

Dividing before you collect never works: the target is still on both sides.

**Worked example.** If $T = \\frac{a + b}{a - b}$, which expression gives $a$ in terms of $T$ and $b$?

- Multiply by $a - b$: $Ta - Tb = a + b$.
- Collect the $a$ terms: $Ta - a = b + Tb$.
- Factor both sides: $a(T - 1) = b(T + 1)$.
- Divide: $a = \\frac{b(T + 1)}{T - 1}$.

**Trap:** moving $-Tb$ across without changing its sign gives $b - Tb$ on the right. Another trap is an answer that looks different but is equivalent: $\\frac{b(T + 1)}{T - 1}$ and $\\frac{-b(T + 1)}{1 - T}$ are the same expression, so do not reject the right choice because its signs are arranged differently.

### Check with numbers

Choose values, compute the other letter, and test each choice. Above, $a = 3$ and $b = 1$ give $T = 2$, and $\\frac{1(3)}{1} = 3$ returns $a$. Avoid 0 and 1, which can make wrong choices agree by accident.`
    },
    {
      id: 'leit2-q1',
      type: 'quiz' as const,
      question: `If $m = \\frac{n}{1 + nk}$, where $1 - mk \\neq 0$, which expression gives $n$ in terms of $m$ and $k$?`,
      options: [`$\\frac{m}{1 + mk}$`, `$\\frac{1}{1 - mk}$`, `$\\frac{m}{1 - mk}$`, `$\\frac{m}{mk - 1}$`],
      correctAnswer: 2,
      explanation: `Multiply by $1 + nk$: $m + mnk = n$. Collect the $n$ terms: $m = n - mnk = n(1 - mk)$, so $n = \\frac{m}{1 - mk}$ (check: $n = 2$, $k = 1$ gives $m = \\frac{2}{3}$, and $\\frac{2/3}{1/3} = 2$). Moving $mnk$ across without changing its sign gives $1 + mk$ underneath, and distributing $m$ only to the $nk$ term gives a 1 on top. Collecting on the other side and then dropping the negative sign gives $mk - 1$ underneath.`
    },
    {
      id: 'leit2-q2',
      type: 'quiz' as const,
      question: `If $y = \\frac{3x - 2}{x + 4}$, which expression gives $x$ in terms of $y$?`,
      options: [`$\\frac{4y + 2}{y - 3}$`, `$\\frac{4y + 2}{3 - y}$`, `$\\frac{6}{3 - y}$`, `$\\frac{4y - 2}{3 - y}$`],
      correctAnswer: 1,
      explanation: `Multiply by $x + 4$: $xy + 4y = 3x - 2$. Collect: $xy - 3x = -4y - 2$, so $x(y - 3) = -4y - 2$ and $x = \\frac{4y + 2}{3 - y}$ after multiplying top and bottom by $-1$ (check: $x = 2$ gives $y = \\frac{2}{3}$, and $\\frac{14/3}{7/3} = 2$). Dropping the negative on the top only gives $\\frac{4y + 2}{y - 3}$, and moving the $-2$ across without changing its sign gives $4y - 2$ on top. Multiplying only $x$ by $y$ gives $xy + 4 = 3x - 2$ and $\\frac{6}{3 - y}$.`
    },
    {
      id: 'leit2-inequalities',
      type: 'text' as const,
      content: `### Greatest or least integer: watch the boundary

Clear fractions with the LCD (a positive number, so no flip), solve, then read the boundary carefully.

- With $<$ or $>$, an integer boundary is **excluded**.
- With a negative decimal boundary, the next integer below it is **further from zero**: the greatest integer below $-6.4$ is $-7$, not $-6$.

**Worked example.** What is the greatest integer $x$ with $3(2 - x) > x + 21$?

- Distribute: $6 - 3x > x + 21$, so $-15 > 4x$ and $x < -3.75$.
- The integers below $-3.75$ are $-4, -5, \\ldots$, so the answer is $-4$.

**Trap:** chopping off the decimal gives $-3$, which fails: $3(2 + 3) = 15$ is not greater than $-3 + 21 = 18$.

### Which must be true

These items give an inequality between letters and ask which statement follows. Three moves decide almost all of them:

| Move | Effect on the sign |
|------|------|
| Add or subtract the same amount | keeps it |
| Multiply or divide by a negative | flips it |
| Subtract both from the same number | flips it |

**Worked example.** If $p < q$, compare $7 - 3p$ and $7 - 3q$. Multiplying by $-3$ flips: $-3p > -3q$. Adding 7 keeps: $7 - 3p > 7 - 3q$.

**Trap:** a statement that is true for one pair of numbers is not "must be true". Test a pair that includes negatives, such as $p = -2$ and $q = 1$, before you commit. Never multiply both sides by a letter whose sign you do not know: the sign may or may not flip, so no statement built that way must be true.`
    },
    {
      id: 'leit2-q3',
      type: 'quiz' as const,
      question: `What is the greatest integer $x$ that satisfies $\\frac{x}{2} + 1 \\ge \\frac{4x}{5} + 3$?`,
      options: [`$-1$`, `$-6$`, `$-7$`, `$-20$`],
      correctAnswer: 2,
      explanation: `Multiply every term by 10: $5x + 10 \\ge 8x + 30$, so $-20 \\ge 3x$ and $x \\le -6.\\overline{6}$, which makes the greatest integer $-7$. Chopping the decimal off to get $-6$ moves the wrong way, since $-6$ is greater than $-6.\\overline{6}$ (check: $-3 + 1 = -2$ is not at least $-4.8 + 3 = -1.8$). Leaving the 1 and the 3 unmultiplied gives $-2 \\ge 3x$ and $-1$, and stopping at $-20 \\ge 3x$ without dividing gives $-20$.`
    },
    {
      id: 'leit2-q4',
      type: 'quiz' as const,
      question: `If $p > q$ and $k < 0$, which of the following must be true?`,
      options: [`$kp > kq$`, `$k - p > k - q$`, `$p - k < q - k$`, `$kp < kq$`],
      correctAnswer: 3,
      explanation: `Multiplying both sides of $p > q$ by the negative number $k$ flips the sign, so $kp < kq$ (test $p = 3$, $q = 1$, $k = -2$: $-6 < -2$). Keeping the sign gives $kp > kq$, the most common error. Subtracting $p$ and $q$ from $k$ flips the order, so $k - p < k - q$, and subtracting $k$ from both keeps it, so $p - k > q - k$; both of the other choices have the sign backward.`
    },
  ],
}
