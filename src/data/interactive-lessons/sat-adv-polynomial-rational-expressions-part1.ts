export const lessonData = {
  topicSlug: 'sat-polynomial-rational-expressions-advanced',
  sections: [
    {
      id: 'prex1-patterns',
      type: 'text' as const,
      content: `# Polynomial & Rational Expressions: The 700-800 Patterns

**Part 1 of 3 — The Archetypes Hard-Tier Items Are Built From**

Every hard rational item begins with the same instruction, whether or not it is written down: **factor everything first.** Almost nothing at this level survives factoring intact.

### Archetype 1: Holes vs. Vertical Asymptotes

A rational function is undefined wherever the denominator is zero — but *why* it is undefined depends on whether the factor cancels.

- The factor **cancels** $\\rightarrow$ **hole** (removable discontinuity).
- The factor **survives** in the denominator $\\rightarrow$ **vertical asymptote**.

**The 700-800 twist:** the question never asks "where is the hole." It asks for the **sum of the coordinates** of the hole, or the sum of the hole's $x$-value and the asymptote's $x$-value. That phrasing exists so that the $x$-coordinate alone, the $y$-coordinate alone, and the asymptote alone can all be answer choices.

### Graph Example 1: The Coordinates of a Hole

**The graph of $f(x) = \\frac{x^{2} - x - 20}{x^{2} - 16}$ has one hole. What is the sum of the hole's coordinates?**

| Step | Work |
|------|------|
| Factor | $\\frac{(x - 5)(x + 4)}{(x - 4)(x + 4)}$ |
| Cancels | $(x + 4)$ → hole at $x = -4$ |
| Simplified rule | $\\frac{x - 5}{x - 4}$ |
| Height of the hole | $\\frac{-4 - 5}{-4 - 4} = \\frac{9}{8}$ |
| Sum of the coordinates | $-4 + \\frac{9}{8} = -\\frac{23}{8}$ |

**Planted choices:** $-4$ (the $x$-coordinate), $\\frac{9}{8}$ (the $y$-coordinate) and $4$ (the vertical asymptote, the factor that did not cancel).

### Graph Example 2: Hole Plus Asymptote in a Cubic

**The graph of $h(x) = \\frac{x^{3} - 9x}{x^{2} - 2x - 15}$ has one hole and one vertical asymptote. What is the sum of their $x$-values?**

| Step | Work |
|------|------|
| Factor | $\\frac{x(x - 3)(x + 3)}{(x - 5)(x + 3)}$ |
| Cancels → hole | $x = -3$ |
| Stays → vertical asymptote | $x = 5$ |
| Sum | $-3 + 5 = 2$ |

**Planted choices:** $8$ (the difference), and each value alone.

### Graph Example 3: A Line With a Point Removed

**The graph of $f(x) = \\frac{3x^{2} + x - 10}{x + 2}$ is a line with one point removed. What is the $y$-intercept of that line?**

| Step | Work |
|------|------|
| Factor | $\\frac{(3x - 5)(x + 2)}{x + 2}$ |
| Simplify | $3x - 5$, for $x \\neq -2$ |
| $y$-intercept | $-5$ |

**Planted choices:** $-11$ is the height of the hole, the number most students compute and then report. $-2$ is where the hole is. $-10$ is the constant of the original numerator.

### Graph Example 4: Every Feature at Once

For $f(x) = \\frac{2x^{2} - 18}{x^{2} + 2x - 3} = \\frac{2(x - 3)(x + 3)}{(x + 3)(x - 1)}$:

| Feature | Value |
|---------|-------|
| Hole | $x = -3$, height $\\frac{2(-6)}{-4} = 3$ |
| Vertical asymptote | $x = 1$ |
| Horizontal asymptote | $y = 2$ (ratio of the leading coefficients) |
| $x$-intercept | $x = 3$ (the numerator is $0$ there; the denominator is not) |
| $y$-intercept | $f(0) = \\frac{-18}{-3} = 6$ |

Whichever one the question names, the others are the wrong choices. **Label each number as you compute it.** When the ask is a SUM and one value is negative, subtracting by mistake gives a clean-looking option too: for $\\frac{x - 6}{x + 4}$, the $x$-intercept $6$ plus the $y$-intercept $-\\frac{3}{2}$ is $\\frac{9}{2}$, and $\\frac{15}{2}$ will be on the list.`
    },
    {
      id: 'prex1-q1',
      type: 'quiz' as const,
      question: 'The graph of $f(x) = \\frac{x^{2} + 2x - 35}{x^{2} - 25}$ has exactly one hole (removable discontinuity). What is the sum of the coordinates of that hole?',
      options: [
        '$-5$',
        '$\\frac{6}{5}$',
        '$5$',
        '$\\frac{31}{5}$'
      ],
      correctAnswer: 3,
      explanation: 'Factor both parts: $\\frac{(x+7)(x-5)}{(x-5)(x+5)}$. The common factor $x - 5$ cancels, so there is a hole at $x = 5$ and the simplified rule is $\\frac{x+7}{x+5}$. The hole\'s height is $\\frac{5+7}{5+5} = \\frac{12}{10} = \\frac{6}{5}$, so the hole is at $\\left(5, \\frac{6}{5}\\right)$ and the sum is $5 + \\frac{6}{5} = \\frac{31}{5}$. The traps: $\\frac{6}{5}$ is the $y$-coordinate alone, the natural end of the computation. $5$ is the $x$-coordinate alone. $-5$ is the VERTICAL ASYMPTOTE — the excluded value whose factor did not cancel, which is a different feature of the same graph.'
    },
    {
      id: 'prex1-q1b',
      type: 'quiz' as const,
      question: 'The graph of $f(x) = \\frac{3x^{2} - 12x - 15}{x^{2} - 3x - 10}$ has exactly one $x$-intercept and one $y$-intercept. What is the sum of the $x$-coordinate of the $x$-intercept and the $y$-coordinate of the $y$-intercept?',
      options: [
        '$-\\frac{5}{2}$',
        '$\\frac{1}{2}$',
        '$\\frac{5}{2}$',
        '$\\frac{13}{2}$'
      ],
      correctAnswer: 1,
      explanation: 'Factor: $\\frac{3(x-5)(x+1)}{(x-5)(x+2)}$. The factor $x - 5$ cancels, so $x = 5$ is a hole, not an intercept, and the only $x$-intercept is $x = -1$. The $y$-intercept is $f(0) = \\frac{-15}{-10} = \\frac{3}{2}$, so the sum is $-1 + \\frac{3}{2} = \\frac{1}{2}$. Using the hole at $x = 5$ as the $x$-intercept gives $\\frac{13}{2}$, subtracting instead of adding gives $\\frac{5}{2}$, and losing the sign of $f(0)$ gives $-\\frac{5}{2}$.'
    },
    {
      id: 'prex1-equations',
      type: 'text' as const,
      content: `### Archetype 2: Extraneous Solutions

Clearing denominators can manufacture roots that the original equation forbids. **Write the excluded values before you solve**, not after.

This archetype has exactly three planted outcomes: keeping the extraneous root, keeping *both* a valid root and an extraneous one, and over-discarding (declaring "no solution" when a perfectly legal root like $x = 0$ survives). Zero is almost never excluded — a denominator of $x - 1$ or $x + 2$ is fine at zero — yet students discard it by reflex.

### Equation Example 1: No Solution

**Solve $\\frac{5x}{x - 2} = 3 + \\frac{10}{x - 2}$.**

| Step | Work |
|------|------|
| Excluded value | $x \\neq 2$ |
| Multiply EVERY term by $x - 2$ | $5x = 3(x - 2) + 10$ |
| Solve | $2x = 4$ → $x = 2$ |
| Check | Excluded, so there is no solution |

**Planted choices:** $x = 2$ (the extraneous root kept), $x = -2$ (a sign slip), and the value you get by not multiplying the lone $3$ by $x - 2$.

### Equation Example 2: One Valid, One Extraneous

**Solve $\\frac{x}{x - 2} - \\frac{3}{x + 2} = \\frac{8}{x^{2} - 4}$.**

| Step | Work |
|------|------|
| Excluded values | $x \\neq 2$, $x \\neq -2$ |
| Multiply by $(x - 2)(x + 2)$ | $x(x + 2) - 3(x - 2) = 8$ |
| Simplify | $x^{2} - x - 2 = 0$ → $(x - 2)(x + 1) = 0$ |
| Check | $x = 2$ is extraneous. The solution is $x = -1$ |

**Planted choices:** "$x = -1$ and $x = 2$," "$x = 2$" and "no solution."

### Equation Example 3: A Valid Root You Must Not Doubt

**Solve $\\frac{4}{x^{2} - 9} + \\frac{1}{x - 3} = \\frac{2}{x + 3}$.**

| Step | Work |
|------|------|
| Multiply by $(x - 3)(x + 3)$ | $4 + (x + 3) = 2(x - 3)$ |
| Solve | $x + 7 = 2x - 6$ → $x = 13$ |
| Check | Not excluded ✓ |

**Planted choices:** $x = 9$ (the $4$ was dropped when clearing), $x = 10$ (expanding $2(x - 3)$ as $2x - 3$), and $x = 3$ (an excluded value).

### Equation Example 4: Only $x^{2}$ Survives

**Solve $\\frac{4}{x - 2} - \\frac{4}{x + 2} = 1$. What is the product of the solutions?**

| Step | Work |
|------|------|
| Multiply by $x^{2} - 4$ | $4(x + 2) - 4(x - 2) = x^{2} - 4$ |
| Simplify | $16 = x^{2} - 4$ → $x^{2} = 20$ |
| Solutions | $\\sqrt{20}$ and $-\\sqrt{20}$ (both allowed) |
| Product | $-20$ |

**Planted choices:** $20$ (that is $x^{2}$, and the product with the sign dropped) and $16$ (the left side before the $4$ is moved).

### Equation Example 5: A Difference That Collapses

**For a positive integer $x$, $\\frac{1}{x} - \\frac{1}{x + 1} = \\frac{1}{72}$. What is $x + 1$?**

| Step | Work |
|------|------|
| Combine the left side | $\\frac{(x + 1) - x}{x(x + 1)} = \\frac{1}{x(x + 1)}$ |
| Match | $x(x + 1) = 72$ |
| Consecutive integers | $8 \\times 9$, so $x = 8$ |
| Answer the ask | $x + 1 = 9$ |

### Equation Example 6: Where Is a Function Zero?

**Let $g(x) = \\frac{2}{x - 1} - \\frac{5}{x + 3}$. For what value of $x$ is $g(x) = 0$?**

| Step | Work |
|------|------|
| One fraction | $\\frac{2(x + 3) - 5(x - 1)}{(x - 1)(x + 3)} = \\frac{-3x + 11}{(x - 1)(x + 3)}$ |
| Only the numerator matters | $-3x + 11 = 0$ → $x = \\frac{11}{3}$ |

**Planted choices:** $\\frac{1}{3}$ (distributing $-5$ as $-5x - 5$), and $1$ (an excluded value).`
    },
    {
      id: 'prex1-q2',
      type: 'quiz' as const,
      question: 'Solve $\\frac{3x}{x-4} = 2 + \\frac{12}{x-4}$.',
      options: [
        '$x = 4$',
        '$x = -4$',
        'There is no solution.',
        '$x = \\frac{14}{3}$'
      ],
      correctAnswer: 2,
      explanation: 'The domain requires $x \\ne 4$. Multiplying every term by $x - 4$ gives $3x = 2(x - 4) + 12$, so $3x = 2x + 4$ and $x = 4$. That single candidate is exactly the excluded value, so it is extraneous and must be discarded; no candidates remain, and the equation has NO solution. The traps: $x = 4$ is the extraneous root itself, kept by anyone who never wrote down the domain restriction. $x = -4$ is a sign slip on that same root. $x = \\frac{14}{3}$ comes from multiplying only the fraction on the right by $x - 4$ and leaving the $2$ untouched, giving $3x = 2 + 12$.'
    },
    {
      id: 'prex1-q2b',
      type: 'quiz' as const,
      question: 'Solve $\\frac{x + 1}{x - 3} = \\frac{12}{x^{2} - 3x}$.',
      options: [
        '$x = -4$',
        '$x = 3$',
        '$x = -4$ and $x = 3$',
        'There is no solution.'
      ],
      correctAnswer: 0,
      explanation: 'Since $x^{2} - 3x = x(x - 3)$, the excluded values are $x = 0$ and $x = 3$. Multiplying both sides by $x(x - 3)$ gives $x(x + 1) = 12$, so $x^{2} + x - 12 = 0$ and $(x + 4)(x - 3) = 0$. The candidate $x = 3$ is excluded, and $x = -4$ checks: both sides equal $\\frac{3}{7}$. Keeping $x = 3$ gives the answer with two values, and discarding $x = -4$ as well gives "no solution."'
    },
    {
      id: 'prex1-context',
      type: 'text' as const,
      content: `### Archetype 3: Context Models Built on a Rational Expression

A few families cover nearly all of them, and each has a signature "answer one step past the algebra" ask.

### Model 1: Average Cost and Average Time

$A(x) = \\frac{F + vx}{x}$, where $F$ is fixed and $v$ is per-unit. Setting $A(x) = k$ and clearing gives a *linear* equation.

**Average cost is $A(x) = \\frac{3600 + 8x}{x}$ dollars. It is $28$ dollars now. How many ADDITIONAL units bring it to $20$ dollars?**

| Step | Work |
|------|------|
| Now | $3600 + 8x = 28x$ → $x = 180$ |
| Target | $3600 + 8x = 20x$ → $x = 300$ |
| Additional | $300 - 180 = 120$ |

**Planted choices:** $180$, $300$ and their sum. The same two-solve pattern answers "how many weeks AFTER the rate reaches one level does it reach another": solve twice, subtract.

**"At most" version:** $\\frac{60 + 5p}{p} \\leq 5.4$ with $p > 0$ gives $60 \\leq 0.4p$, so the least $p$ is $150$. Multiplying by $p$ is safe only because $p$ is positive.

### Model 2: Work and Rate

**Crew A does a job in $x$ hours and crew B in $x + 5$ hours. Together they take $6$ hours. How long does crew B take alone?**

| Step | Work |
|------|------|
| Rates add | $\\frac{1}{x} + \\frac{1}{x + 5} = \\frac{1}{6}$ |
| Clear denominators | $6(x + 5) + 6x = x(x + 5)$ → $x^{2} - 7x - 30 = 0$ |
| Factor | $(x - 10)(x + 3) = 0$ → $x = 10$ |
| Answer the ask | Crew B: $x + 5 = 15$ hours |

**Planted choices:** $10$ (crew A), $-3$ (the rejected root) and $6$ (the time given in the stem).

### Model 3: Round Trips and Average Speed

**A cyclist rides $24$ miles at $r$ mph and back at $r + 4$ mph. The round trip takes $5$ hours. What is the average speed for the whole trip?**

| Step | Work |
|------|------|
| Total time | $\\frac{24}{r} + \\frac{24}{r + 4} = 5$ |
| Clear denominators | $5r^{2} - 28r - 96 = 0$ → $r = 8$ |
| Speeds | $8$ mph and $12$ mph |
| Average speed | $\\frac{48 \\text{ miles}}{5 \\text{ hours}} = 9.6$ mph |

**Planted choices:** $10$, the mean of the two speeds, is the item's whole reason for existing. $8$ and $12$ are the leg speeds.

### Model 4: A Fixed Cost Shared

**A group splits a $480$ dollar fee evenly. If $4$ more people join, each pays $6$ dollars less. What does each person pay after they join?**

| Step | Work |
|------|------|
| Equation | $\\frac{480}{n} - \\frac{480}{n + 4} = 6$ |
| Clear denominators | $1920 = 6n(n + 4)$ → $n^{2} + 4n - 320 = 0$ |
| Factor | $(n + 20)(n - 16) = 0$ → $n = 16$ |
| Answer the ask | $\\frac{480}{20} = 24$ dollars |

**Planted choices:** $30$ (the ORIGINAL cost per person), $16$ and $20$ (headcounts, not dollars).

### Model 5: Mixture and Concentration

$C(x) = \\frac{a + x}{b + x}$ — pure substance added to both numerator and denominator.

**$30$ liters of solution is $20$ percent acid. Pure acid is added until it is $50$ percent acid. What is the TOTAL volume then?**

| Step | Work |
|------|------|
| Acid at the start | $0.20(30) = 6$ liters |
| Equation | $\\frac{6 + x}{30 + x} = 0.5$ |
| Solve | $6 + x = 15 + 0.5x$ → $x = 18$ |
| Answer the ask | $30 + 18 = 48$ liters |

**Planted choices:** $18$ (the amount added), $24$ (the final amount of acid) and $30$ (the original volume).

### Model 6: The Greatest Value of $\\frac{at}{t^{2} + c}$

**A concentration is $C(t) = \\frac{120t}{t^{2} + 16}$. It rises to a single maximum, then falls. What is the maximum?**

| Step | Work |
|------|------|
| Which values $k$ can $C$ take? | $\\frac{120t}{t^{2} + 16} = k$ → $kt^{2} - 120t + 16k = 0$ |
| A real $t$ needs discriminant $\\geq 0$ | $14400 - 64k^{2} \\geq 0$ → $k \\leq 15$ |
| Maximum | $15$, reached at $t = 4$ |

**Planted choices:** $4$ (the TIME of the maximum) and $30$ (from dropping the $t^{2}$ in the denominator). In Desmos: graph it and click the peak.

### Model 7: Scaling a Ratio

If a ratio's top rises $10$ percent and its bottom rises $25$ percent, the ratio is multiplied by $\\frac{1.10}{1.25} = 0.88$: a $12$ percent **decrease**. The planted errors are the reciprocal ratio, the subtracted percents ($15$), and the wrong direction.`
    },
    {
      id: 'prex1-q3',
      type: 'quiz' as const,
      question: 'A pottery studio has fixed monthly costs of $\\$7{,}200$ plus $\\$15$ per class in materials, so the average cost per class for $x$ classes is $A(x) = \\frac{7{,}200 + 15x}{x}$. This month the studio ran enough classes for the average cost to be exactly $\\$45$ per class. How many ADDITIONAL classes must it run for the average cost to fall to $\\$33$ per class?',
      options: [
        '$160$',
        '$240$',
        '$400$',
        '$640$'
      ],
      correctAnswer: 0,
      explanation: 'Current level: $\\frac{7200 + 15x}{x} = 45$ gives $7200 + 15x = 45x$, so $30x = 7200$ and $x = 240$ classes. Target level: $\\frac{7200 + 15x}{x} = 33$ gives $7200 + 15x = 33x$, so $18x = 7200$ and $x = 400$ classes. The increase is $400 - 240 = 160$ additional classes. The traps: $400$ is the new production level — the natural end of the second computation, and the answer to a question that was not asked. $240$ is the current level. $640$ adds the two levels instead of subtracting them.'
    },
    {
      id: 'prex1-q3b',
      type: 'quiz' as const,
      question: 'The members of a robotics club split a $\\$900$ entry fee evenly. If $5$ more members join, each member pays $\\$9$ less. How much does each member pay, in dollars, after the $5$ new members join?',
      options: [
        '$20$',
        '$25$',
        '$36$',
        '$45$'
      ],
      correctAnswer: 2,
      explanation: 'With $n$ members at the start, $\\frac{900}{n} - \\frac{900}{n + 5} = 9$. Clearing denominators gives $4{,}500 = 9n(n + 5)$, so $n^{2} + 5n - 500 = 0$, which factors as $(n + 25)(n - 20) = 0$, and $n = 20$. After the new members join there are $25$ members, and each pays $\\frac{900}{25} = 36$ dollars. The value $45$ is the cost per member BEFORE they join, and $20$ and $25$ are numbers of members, not dollars.'
    },
    {
      id: 'prex1-manipulation',
      type: 'text' as const,
      content: `### Archetype 4: Algebraic Manipulation Under Time Pressure

- **Combining into one fraction.** $\\frac{3}{x+2} + \\frac{4}{x-2} = \\frac{3(x-2) + 4(x+2)}{x^{2}-4} = \\frac{7x+2}{x^{2}-4}$, then the ask is $a + b = 9$. Pairing each numerator with the wrong factor gives $\\frac{7x-2}{x^{2}-4}$ and a beautifully wrong $a + b = 5$.
- **Complex fractions.** $\\frac{\\frac{1}{x} - \\frac{1}{4}}{x-4}$: combine the top into $\\frac{4-x}{4x}$, then use $4 - x = -(x-4)$ to cancel, leaving $-\\frac{1}{4x}$. **That sign flip is the entire item.**
- **Negative exponents.** Rewrite first: $\\frac{x^{-1} - y^{-1}}{x^{-2} - y^{-2}} = \\frac{\\frac{y - x}{xy}}{\\frac{(y - x)(y + x)}{x^{2}y^{2}}} = \\frac{xy}{x + y}$. At $x = 3$, $y = 6$ that is $2$.
- **Factor theorem.** "$\\frac{x^{2}+kx-12}{x-4}$ has no remainder" means the numerator is $0$ at $x = 4$: $16 + 4k - 12 = 0$, so $k = -1$ and the quotient is $x + 3$. Then answer whatever is actually asked about the quotient — $k$ itself is a choice.
- **Counting after canceling.** $\\frac{n^{2} - 64}{n - 8} = n + 8$ for $n \\neq 8$. For $1 \\leq n \\leq 20$, the values with $n + 8 \\leq 20$ are $n = 1$ through $12$, minus the excluded $n = 8$: $11$ values, not $12$.`
    },
    {
      id: 'prex1-manipulation-q1',
      type: 'quiz' as const,
      question: 'For $x \\ne -2$, the expression $\\frac{3x^{2} + kx - 8}{x + 2}$ is equivalent to $3x + b$, where $k$ and $b$ are constants. What is the value of $k + b$?',
      options: [
        '$-4$',
        '$-2$',
        '$2$',
        '$6$'
      ],
      correctAnswer: 1,
      explanation: 'Dividing with no remainder means the numerator is $0$ at $x = -2$: $12 - 2k - 8 = 0$, so $k = 2$. Then $3x^{2} + 2x - 8 = (x + 2)(3x - 4)$, so $b = -4$ and $k + b = -2$. The values $2$ and $-4$ are $k$ alone and $b$ alone, and $6$ comes from writing the quotient as $3x + 4$.'
    },
    {
      id: 'prex1-manipulation-q2',
      type: 'quiz' as const,
      question: 'For nonzero numbers $x$ and $y$ with $x^{2} \\ne y^{2}$, which expression is equivalent to $\\frac{x^{-1} + y^{-1}}{x^{-2} - y^{-2}}$?',
      options: [
        '$\\frac{xy}{x + y}$',
        '$\\frac{xy}{x - y}$',
        '$\\frac{y - x}{xy}$',
        '$\\frac{xy}{y - x}$'
      ],
      correctAnswer: 3,
      explanation: 'Rewrite with positive exponents: the top is $\\frac{y + x}{xy}$ and the bottom is $\\frac{y^{2} - x^{2}}{x^{2}y^{2}} = \\frac{(y - x)(y + x)}{x^{2}y^{2}}$. Dividing, the factor $y + x$ cancels and leaves $\\frac{xy}{y - x}$. Check with $x = 2$, $y = 6$: $\\frac{2/3}{2/9} = 3$ and $\\frac{12}{4} = 3$. Writing the bottom as $x^{2} - y^{2}$ over $x^{2}y^{2}$ flips the sign and gives $\\frac{xy}{x - y}$, and cancelling $y - x$ instead of $y + x$ gives $\\frac{xy}{x + y}$.'
    }
  ]
};
