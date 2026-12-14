export const lessonData = {
  topicSlug: 'act-linear-equations-inequalities-thirty-plus-act',
  sections: [
    {
      id: 'leit3-abs-equations',
      type: 'text' as const,
      content: `# Linear Equations & Inequalities: 30+

**Part 3 of 3 — Absolute Value at the Hard End**

Reminder: isolate the absolute value, then split $|A| = k$ into $A = k$ or $A = -k$. After isolating, $k > 0$ gives two solutions, $k = 0$ one, and $k < 0$ none.

### Isolating through a negative coefficient

$9 - 2|x + 1| = 3$ becomes $-2|x + 1| = -6$, then $|x + 1| = 3$, so $x = 2$ or $x = -4$. In an equation nothing flips; the negative simply divides out. **Trap:** seeing $-2|x + 1| = -6$ and calling it "equal to a negative, no solution" before the division.

### A variable on the other side: filter, then check

If the right side contains $x$, it must be at least 0, so find the allowed values first. Then solve both cases and keep only the answers that survive.

**Worked example.** Solve $|x + 5| = 3x - 1$.

- Filter: $3x - 1 \\ge 0$, so $x \\ge \\frac{1}{3}$.
- Case 1: $x + 5 = 3x - 1$ gives $x = 3$. It passes: $|8| = 8$.
- Case 2: $x + 5 = -(3x - 1) = -3x + 1$ gives $x = -1$. It fails the filter: $3(-1) - 1 = -4$.
- Solution set: $\\{3\\}$.

**Traps:** negating only the first term in case 2 (writing $-3x - 1$), and assuming exactly one case is always extraneous. Both cases can survive, and both can fail.

### Parameters and the number of solutions

Isolate, then let the sign of what is left decide.

**Worked example.** For which values of $c$ does $|2x - 6| + 3 = c$ have exactly two solutions? Isolating gives $|2x - 6| = c - 3$, and two solutions need $c - 3 > 0$, so $c > 3$. At $c = 3$ there is exactly one solution, $x = 3$, and for $c < 3$ there are none.

**Trap:** when the absolute value carries a negative coefficient, the division by that negative reverses which side of the boundary gives no solution. Write the isolated form before reasoning.`
    },
    {
      id: 'leit3-q1',
      type: 'quiz' as const,
      question: `What is the sum of all solutions of $|2x - 3| = x + 1$?`,
      options: [`$3$`, `$4$`, `$\\frac{14}{3}$`, `$\\frac{16}{3}$`],
      correctAnswer: 2,
      explanation: `The filter is $x \\ge -1$. Case 1 gives $x = 4$ ($|5| = 5$), and case 2, $2x - 3 = -x - 1$, gives $x = \\frac{2}{3}$ ($|-\\frac{5}{3}| = \\frac{5}{3}$), so both survive and the sum is $\\frac{14}{3}$. Discarding the second case out of habit gives 4, and negating only the $x$ in case 2 ($-x + 1$) gives $\\frac{4}{3}$ and a sum of $\\frac{16}{3}$. The sum 3 treats $x + 1$ as a constant, as if the two solutions were mirror images around $\\frac{3}{2}$.`
    },
    {
      id: 'leit3-q2',
      type: 'quiz' as const,
      question: `For which values of the constant $k$ does the equation $-3|x + 2| + k = 7$ have no solution?`,
      options: [`$k > 7$`, `$k < 7$`, `$k = 7$`, `$k > -7$`],
      correctAnswer: 1,
      explanation: `Isolate: $-3|x + 2| = 7 - k$, so $|x + 2| = \\frac{k - 7}{3}$, and there is no solution when this is negative, which means $k < 7$ (check $k = 0$: $|x + 2| = -\\frac{7}{3}$). Dividing by $+3$ instead of $-3$ gives $\\frac{7 - k}{3}$ and the reversed answer $k > 7$. At $k = 7$ there is exactly one solution, and $k > -7$ comes from moving $k$ across without changing its sign.`
    },
    {
      id: 'leit3-abs-inequalities',
      type: 'text' as const,
      content: `### Compound inequality with a negative coefficient

Divide all three parts by the negative and flip **both** signs, then rewrite from smallest to largest. Each symbol travels with its own number.

**Worked example.** Solve $1 \\le 7 - 2x < 11$.

- Subtract 7: $-6 \\le -2x < 4$.
- Divide by $-2$ and flip: $3 \\ge x > -2$.
- Rewrite: $-2 < x \\le 3$.

Check the ends: $x = 3$ gives $7 - 6 = 1$, which is allowed; $x = -2$ gives 11, which is not. **Trap:** $-2 \\le x < 3$ has the right numbers with the symbols left on the old ends.

### A negative coefficient outside the absolute value

Isolating now flips the inequality, and the flip switches "between" and "outside".

**Worked example.** Solve $4 - 3|x - 1| \\ge -5$. Subtract 4: $-3|x - 1| \\ge -9$. Divide by $-3$ and flip: $|x - 1| \\le 3$. So $-3 \\le x - 1 \\le 3$ and $-2 \\le x \\le 4$. Test $x = 1$: $4 \\ge -5$ is true.

**Trap:** skipping the flip gives $|x - 1| \\ge 3$, two outside rays, which is exactly the wrong set.

### Impossible or always true

After isolating, $|x - 2| < -1$ has no solution, while $|x - 2| > -1$ is true for every real number.

### Range to absolute value: inside or outside

Center = midpoint; distance = half the width. Values inside an inclusive range satisfy $|v - \\text{center}| \\le \\text{distance}$; values outside satisfy $>$.

**Worked example.** A bolt is rejected if its length $\\ell$ is under 39.6 or over 40.4 millimeters. The center is 40 and the distance is 0.4, so rejected bolts satisfy $|\\ell - 40| > 0.4$. **Trap:** using the full width, 0.8.`
    },
    {
      id: 'leit3-q3',
      type: 'quiz' as const,
      question: `Which describes all solutions of $2 - 4|x + 3| < -10$?`,
      options: [`$-6 < x < 0$`, `$x < -3$ or $x > 3$`, `$x < 0$ or $x > 6$`, `$x < -6$ or $x > 0$`],
      correctAnswer: 3,
      explanation: `Subtract 2: $-4|x + 3| < -12$. Dividing by $-4$ flips the sign, so $|x + 3| > 3$, which splits into $x + 3 > 3$ or $x + 3 < -3$: $x > 0$ or $x < -6$ (test $x = 1$: $2 - 16 = -14 < -10$). Skipping the flip gives the between interval $-6 < x < 0$. Ignoring the $+3$ inside gives $x < -3$ or $x > 3$, and shifting the wrong way gives $x < 0$ or $x > 6$.`
    },
    {
      id: 'leit3-q4',
      type: 'quiz' as const,
      question: `The value of $8 - 3x$ is at least $-4$ and less than 14. Which describes all possible values of $x$?`,
      options: [`$-2 < x \\le 4$`, `$-2 \\le x < 4$`, `$-4 \\le x < 2$`, `$-\\frac{22}{3} < x \\le -\\frac{4}{3}$`],
      correctAnswer: 0,
      explanation: `Write $-4 \\le 8 - 3x < 14$ and subtract 8: $-12 \\le -3x < 6$. Divide by $-3$ and flip both signs: $4 \\ge x > -2$, which is $-2 < x \\le 4$ (check: $x = 4$ gives exactly $-4$, allowed, and $x = -2$ gives 14, not allowed). The interval $-2 \\le x < 4$ leaves the symbols on the old ends, and $-4 \\le x < 2$ divides by $+3$. Adding 8 instead of subtracting it gives the fractional endpoints.`
    },
  ],
}
