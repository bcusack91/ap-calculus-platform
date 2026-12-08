export const lessonData = {
  topicSlug: 'sat-polynomial-rational-expressions-advanced',
  sections: [
    {
      id: 'prex2-traps',
      type: 'text' as const,
      content: `# Polynomial & Rational Expressions: Traps & Speed

**Part 2 of 3 — Distractor Species and Fast Routes**

### Species 1: The Other Coordinate, The Other Feature

Rational-graph items generate a small family of numbers — hole $x$, hole $y$, vertical asymptote, horizontal asymptote, $y$-intercept, $x$-intercept — and then ask for a *combination* of two of them. The options are simply the family members plus the wrong combination.

For $f(x) = \\frac{4x^{2}-4}{x^{2}+3x-4} = \\frac{4(x-1)(x+1)}{(x+4)(x-1)}$: the hole is at $x = 1$ with height $\\frac{4(2)}{5} = \\frac{8}{5}$, the vertical asymptote is $x = -4$, and the horizontal asymptote is $y = 4$. A question asking for the hole's $y$-coordinate has $1$, $-4$, and $4$ waiting for you. **Label every feature you compute** — "hole $x$," "VA" — so you can match the label to the ask.

The combination trap is its own species: when the ask is a **sum** and one value is negative, subtracting instead of adding produces a clean-looking option.

### Species 2: The Extraneous Root Kept (or the Valid Root Thrown Away)

Both directions are planted on every equation item. The fix is mechanical: **the first thing you write is the excluded values.** $x \\ne 1$, $x \\ne -1$. Then solve, then cross-check the candidate list against it. Zero is legal unless a bare $x$ sits in a denominator.

### Species 3: The Intermediate Root

Work-rate and per-person-cost items are two-stage: solve a quadratic for $x$, then convert $x$ into the requested quantity. Both stages produce numbers, and the stage-one number is always a choice.

- Two workers: you solve for the faster one's time; the question wants the slower one's.
- A shared fee: you solve for the original headcount $n$; the question wants the **new cost per person**.
- A falling rate: you solve for two times; the question wants the **elapsed time between them**.

The rejected negative root is also planted, as is the value handed to you in the stem (the combined time, the flat fee).

### Species 4: Averaging What Cannot Be Averaged

Two equal-distance legs at $20$ and $30$ mph do **not** average $25$ mph. Over $60$ miles each way the legs take $3$ and $2$ hours, so the average speed is $\\frac{120}{5} = 24$. Similarly, when a ratio's top rises $10\\%$ and its bottom rises $25\\%$, the ratio scales by $\\frac{1.10}{1.25} = 0.88$ — a $12\\%$ **decrease**, not $15\\%$.

### Species 5: The Sign Flip in a Difference

$4 - x = -(x - 4)$, $y^{2} - x^{2} = -(x^{2} - y^{2})$. In a complex fraction, that single negative is usually the only thing separating the right answer from the top distractor. Whenever a numerator and a denominator contain the same two terms in opposite order, **write the negative sign out explicitly** rather than cancelling in your head.`
    },
    {
      id: 'prex2-traps-q1',
      type: 'quiz' as const,
      question: 'The graph of $f(x) = \\frac{2x^{2} + 2x - 24}{x^{2} - x - 6}$ has a hole at the point $(a, b)$ and a vertical asymptote at $x = c$. What is the value of $b + c$?',
      options: [
        '$\\frac{4}{5}$',
        '$1$',
        '$\\frac{14}{5}$',
        '$\\frac{24}{5}$'
      ],
      correctAnswer: 0,
      explanation: 'Factor: $\\frac{2(x + 4)(x - 3)}{(x - 3)(x + 2)}$. The factor $x - 3$ cancels, so the hole is at $a = 3$ with height $b = \\frac{2(7)}{5} = \\frac{14}{5}$, and the factor that stays gives the vertical asymptote $c = -2$. So $b + c = \\frac{14}{5} - 2 = \\frac{4}{5}$. The value $1$ is $a + c$ (the wrong coordinate of the hole), $\\frac{14}{5}$ is $b$ alone, and $\\frac{24}{5}$ comes from using $c = 2$.'
    },
    {
      id: 'prex2-traps-q2',
      type: 'quiz' as const,
      question: 'Printer A can finish a print order alone in $x$ hours, and printer B can finish the same order alone in $x + 6$ hours. Running together, the two printers finish the order in $4$ hours. How many hours does printer B take to finish the order alone?',
      options: [
        '$4$',
        '$6$',
        '$8$',
        '$12$'
      ],
      correctAnswer: 3,
      explanation: 'Rates add: $\\frac{1}{x} + \\frac{1}{x + 6} = \\frac{1}{4}$. Clearing denominators gives $4(x + 6) + 4x = x(x + 6)$, so $x^{2} - 2x - 24 = 0$ and $(x - 6)(x + 4) = 0$, which means $x = 6$. Printer B takes $x + 6 = 12$ hours (check: $\\frac{1}{6} + \\frac{1}{12} = \\frac{1}{4}$). The value $6$ is printer A, the first number the algebra gives, $4$ is the combined time from the question, and $8$ comes from doubling the combined time.'
    },
    {
      id: 'prex2-speed',
      type: 'text' as const,
      content: `### Speed Techniques

**1. Factor before you read the question again.** With the expression factored, holes, asymptotes, intercepts, and cancellations are all visible at once, and you can answer whichever of them is asked in five seconds.

**2. Clear denominators in one multiplication.** Identify the LCD (usually the difference of squares already sitting in the problem: $x^{2} - 1 = (x-1)(x+1)$, $x^{2} - 4 = (x-2)(x+2)$) and multiply **every term**, including the lone constant on the right. Skipping the constant is the single most common clearing error and always has a dedicated wrong answer.

**3. When a fraction equals zero, only the numerator matters.** $\\frac{-3x+11}{(x-1)(x+3)} = 0$ needs $-3x + 11 = 0$, so $x = \\frac{11}{3}$ — after confirming it is not an excluded value. Do not solve the denominator.

**4. Inequalities with a guaranteed-positive denominator are safe.** In context, $p > 0$ or $x \\ge 1$, so you may multiply through by $p$ without flipping the sign. $\\frac{60 + 5p}{p} \\le 5.4$ becomes $60 \\le 0.4p$, so $p \\ge 150$. Outside of context, do not multiply by a variable of unknown sign.

**5. Counting integer solutions: simplify, solve, count inclusively, then remove excluded values.** From $\\frac{n^{2}-64}{n-8} = n + 8$, the condition $n + 8 \\le 20$ with $1 \\le n \\le 20$ gives $n = 1$ through $12$: that is $12$ values, minus the excluded $n = 8$, so $11$. Two errors are planted: dropping the $+1$ in an inclusive count, and forgetting to remove the excluded value when it falls inside the range.

**6. Verify a messy root by substitution, not by re-deriving.** Plugging a candidate back into the original equation on your calculator takes fifteen seconds and catches every distribution error at once.

**Pacing:** a factor-and-read item (hole, asymptote, intercept) should take $45$ seconds. An equation with extraneous-root checking, about $75$. A two-stage context model — quadratic, then convert — is a full $2$ minutes, and it is worth it, because that is precisely where the intermediate-value trap lives.`
    },
    {
      id: 'prex2-q1',
      type: 'quiz' as const,
      question: 'A runner covers a $12$-mile course at a constant rate of $r$ miles per hour and then returns over the same $12$ miles at $r + 2$ miles per hour. The round trip takes $5$ hours. What is the runner\'s average speed, in miles per hour, for the entire round trip?',
      options: [
        '$4$',
        '$4.8$',
        '$5$',
        '$6$'
      ],
      correctAnswer: 1,
      explanation: 'Total time: $\\frac{12}{r} + \\frac{12}{r+2} = 5$. Multiply by $r(r+2)$: $12(r+2) + 12r = 5r(r+2)$, so $24r + 24 = 5r^{2} + 10r$ and $5r^{2} - 14r - 24 = 0$. Factoring, $(5r + 6)(r - 4) = 0$, and the positive root is $r = 4$, so the return leg is $6$ mph. Average speed is total distance over total time: $\\frac{24}{5} = 4.8$ mph. The traps: $5$ is the ARITHMETIC MEAN of $4$ and $6$, which is never the average speed over equal distances — more time is spent at the slower rate, so the true average always falls below the mean. $4$ and $6$ are the two individual leg speeds, the intermediate values.'
    },
    {
      id: 'prex2-q2',
      type: 'quiz' as const,
      question: 'For $x \\ne 0$ and $x \\ne 5$, the complex fraction $\\dfrac{\\frac{1}{x} - \\frac{1}{5}}{x - 5}$ simplifies to a single rational expression. What is its value at $x = 4$?',
      options: [
        '$\\frac{1}{20}$',
        '$-\\frac{1}{5}$',
        '$-\\frac{1}{20}$',
        '$-\\frac{1}{80}$'
      ],
      correctAnswer: 2,
      explanation: 'Combine the numerator: $\\frac{1}{x} - \\frac{1}{5} = \\frac{5 - x}{5x}$. Dividing by $x - 5$ gives $\\frac{5-x}{5x(x-5)}$, and since $5 - x = -(x - 5)$, this is $-\\frac{1}{5x}$. At $x = 4$: $-\\frac{1}{20}$. The traps: $\\frac{1}{20}$ misses the sign flip from $5 - x = -(x-5)$, which is the entire point of the item. $-\\frac{1}{5}$ cancels the $x$ along with the $x - 5$, reducing the expression to the constant $-\\frac{1}{5}$. $-\\frac{1}{80}$ comes from cancelling incorrectly into $-\\frac{1}{5x^{2}}$.'
    },
    {
      id: 'prex2-q3',
      type: 'quiz' as const,
      question: 'A city measures per-capita water use as $w = \\frac{U}{P}$, where $U$ is total water used and $P$ is population. Over the next year the city\'s total water use is projected to rise by $30$ percent while its population rises by $20$ percent. How will per-capita water use change?',
      options: [
        'It will increase by about $8.3$ percent.',
        'It will decrease by about $7.7$ percent.',
        'It will increase by $10$ percent.',
        'It will decrease by $10$ percent.'
      ],
      correctAnswer: 0,
      explanation: 'The new per-capita figure is $\\frac{1.30U}{1.20P} = \\frac{1.30}{1.20} \\cdot \\frac{U}{P} \\approx 1.083w$, an INCREASE of about $8.3$ percent. The traps: "decrease by about $7.7$ percent" comes from computing the reciprocal $\\frac{1.20}{1.30} \\approx 0.923$, which flips the direction; sanity-check with the sizes: the numerator grew faster than the denominator, so the quotient must grow. "Increase by $10$ percent" subtracts the percent changes, $30 - 20$, which is not how a ratio of scale factors behaves. "Decrease by $10$ percent" makes both errors at once.'
    }
  ]
};
