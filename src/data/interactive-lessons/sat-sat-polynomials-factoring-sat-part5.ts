export const satPolynomialsPart5Data = {
  topicSlug: 'sat-polynomials-factoring-sat',
  sections: [
    {
      id: 'pf5-intro',
      type: 'text' as const,
      content: `# Polynomials & Factoring

**Part 5 of 7 — Rational Expressions**

### Simplifying Rational Expressions

A rational expression is a fraction with polynomials:

$$\\frac{x^2 - 9}{x^2 + 5x + 6} = \\frac{(x+3)(x-3)}{(x+2)(x+3)} = \\frac{x - 3}{x + 2} \\quad (x \\neq -3)$$

**Steps:** Factor numerator and denominator, then cancel common factors.

### Multiplying & Dividing

**Multiply:** Factor, cancel, then multiply what remains.

$$\\frac{x^2 - 4}{x + 1} \\cdot \\frac{x + 1}{x - 2} = \\frac{(x+2)(x-2)}{x+1} \\cdot \\frac{x+1}{x-2} = x + 2$$

**Divide:** Flip the second fraction and multiply.

### Adding & Subtracting

Find a common denominator:

$$\\frac{4}{x+3} + \\frac{1}{x-3} = \\frac{4(x-3) + (x+3)}{(x+3)(x-3)} = \\frac{5x - 9}{x^2 - 9}$$

### Undefined Values (Domain Restrictions)

A rational expression is undefined when the denominator equals zero. The SAT asks: "What value of $x$ makes the expression undefined?"

---

### Worked Example 1 — Multi-step Simplification

**Simplify $\\frac{2x^2 - 8}{x^2 - x - 2}$.**

| Step | Work |
|------|------|
| Factor numerator | $2(x^2 - 4) = 2(x+2)(x-2)$ |
| Factor denominator | $(x-2)(x+1)$ |
| Cancel $(x-2)$ | $\\frac{2(x+2)}{x+1}$, $x \\neq 2$ |

### Worked Example 2 — Subtracting with LCD

**$\\frac{x}{x+3} - \\frac{2}{x-1}$**

| Step | Work |
|------|------|
| LCD | $(x+3)(x-1)$ |
| Rewrite | $\\frac{x(x-1) - 2(x+3)}{(x+3)(x-1)}$ |
| Expand | $\\frac{x^2 - x - 2x - 6}{(x+3)(x-1)} = \\frac{x^2 - 3x - 6}{(x+3)(x-1)}$ |`
    },
    {
      id: 'pf5-quiz1',
      type: 'multiple-choice' as const,
      content: '**Rational Expressions** 🎯',
      exercise: {
        questions: [
          {
            question: 'Simplify: $\\frac{x^2 + 4x + 3}{x^2 - 1}$',
            options: ['$\\frac{x + 3}{x - 1}$', '$\\frac{x + 1}{x - 1}$', '$\\frac{x + 3}{x + 1}$', '$\\frac{4x + 3}{-1}$'],
            correctAnswer: 0,
            explanation: 'Factor: $\\frac{(x+1)(x+3)}{(x+1)(x-1)} = \\frac{x+3}{x-1}$ (cancel $(x+1)$, $x \\neq -1$).'
          },
          {
            question: 'For what values of $x$ is $\\frac{5}{x^2 - 4}$ undefined?',
            options: ['$x = 2$ and $x = -2$', '$x = 4$ only', '$x = 2$ only', '$x = 0$ only'],
            correctAnswer: 0,
            explanation: 'Denominator $= 0$: $x^2 - 4 = 0$ → $(x-2)(x+2) = 0$ → $x = 2$ or $x = -2$.'
          },
          {
            question: '$\\frac{1}{x} + \\frac{1}{x+2} = $',
            options: ['$\\frac{2x + 2}{x(x+2)}$', '$\\frac{2x + 2}{x^2 + 2}$', '$\\frac{1}{x^2 + 2x}$', '$\\frac{2}{x(x+2)}$'],
            correctAnswer: 0,
            explanation: 'Common denominator is $x(x+2)$: $\\frac{x+2}{x(x+2)} + \\frac{x}{x(x+2)} = \\frac{2x+2}{x(x+2)}$.'
          }
        ]
      }
    },
    {
      id: 'pf5-text2',
      type: 'text' as const,
      content: `### Complex Fractions

A complex fraction has a fraction in the numerator, denominator, or both:

$$\\frac{\\frac{1}{x} + \\frac{1}{y}}{\\frac{1}{x} - \\frac{1}{y}}$$

**Strategy:** Multiply the top and bottom by the LCD of all the little fractions.

### Worked Example 3 — Simplifying a Complex Fraction

**Simplify $\\frac{\\frac{1}{x} - \\frac{1}{3}}{\\frac{1}{x} + \\frac{1}{3}}$.**

| Step | Work |
|------|------|
| LCD of inner fractions | $3x$ |
| Multiply top and bottom by $3x$ | $\\frac{3x \\cdot \\frac{1}{x} - 3x \\cdot \\frac{1}{3}}{3x \\cdot \\frac{1}{x} + 3x \\cdot \\frac{1}{3}}$ |
| Simplify | $\\frac{3 - x}{3 + x}$ |

### Common SAT Trap — Canceling Terms vs. Factors

| Expression | Can you cancel? | Why? |
|-----------|----------------|------|
| $\\frac{(x+2)(x-3)}{(x+2)}$ | ✅ Yes | $(x+2)$ is a **factor** of both |
| $\\frac{x + 2}{x + 5}$ | ❌ No | $x$ is a **term**, not a factor |
| $\\frac{x^2 + x}{x}$ | ✅ Yes | Factor first: $\\frac{x(x+1)}{x} = x + 1$ |

**Rule:** You can only cancel common **factors** — never individual terms.`
    },
    {
      id: 'pf5-quiz2',
      type: 'multiple-choice' as const,
      content: '**Advanced Rational Expressions** 🎯',
      exercise: {
        questions: [
          {
            question: 'Simplify: $\\frac{x^2 - 5x + 6}{x^2 - 4} \\cdot \\frac{x + 2}{x - 3}$',
            options: ['$1$', '$\\frac{x-2}{x+2}$', '$\\frac{x+2}{x-2}$', '$\\frac{(x-2)(x-3)}{(x-2)(x+2)}$'],
            correctAnswer: 0,
            explanation: '$\\frac{(x-2)(x-3)}{(x-2)(x+2)} \\cdot \\frac{(x+2)}{(x-3)}$. Cancel $(x-2)$, $(x+2)$, and $(x-3)$. Result: $1$.'
          },
          {
            question: 'Which is equivalent to $\\frac{x^2 + x}{x^2 - 1}$?',
            options: ['$\\frac{x}{x - 1}$', '$\\frac{x}{x + 1}$', '$\\frac{x + 1}{x - 1}$', '$\\frac{1}{x - 1}$'],
            correctAnswer: 0,
            explanation: 'Factor: $\\frac{x(x+1)}{(x+1)(x-1)} = \\frac{x}{x-1}$ after canceling $(x+1)$.'
          },
          {
            question: 'If $\\frac{A}{x-1} + \\frac{B}{x+2} = \\frac{5x+1}{(x-1)(x+2)}$, what is $A$?',
            options: ['$2$', '$3$', '$5$', '$1$'],
            correctAnswer: 0,
            explanation: '$A(x+2) + B(x-1) = 5x+1$. Set $x = 1$: $A(3) = 6$, so $A = 2$. (Check: $x = -2$ gives $B(-3) = -9$, $B = 3$. $2(x+2)+3(x-1) = 5x+1$ ✓.)'
          }
        ]
      }
    },
    {
      id: 'pf5-dropdown',
      type: 'dropdown-select' as const,
      content: '**Simplification Check** 🔍\n\nIs each simplification valid?',
      exercise: {
        dropdowns: [
          { label: '$\\frac{x^2 - 9}{x - 3} = x + 3$', options: ['Valid (factor and cancel)', 'Invalid (can\'t cancel terms)', 'Valid only if x = 3', 'Invalid (sign error)'] },
          { label: '$\\frac{x + 5}{x + 7} = \\frac{5}{7}$', options: ['Invalid (can\'t cancel x)', 'Valid (cancel the x)', 'Valid only if x > 0', 'Valid (subtract x from both)'] },
          { label: '$\\frac{3x}{6x^2} = \\frac{1}{2x}$', options: ['Valid (cancel 3x)', 'Invalid (can\'t cancel)', 'Valid only if x > 0', 'Invalid (should be 1/2)'] },
          { label: '$\\frac{x^2 + 4}{x + 2} = x + 2$', options: ['Invalid ($x^{2}$ + 4 doesn\'t factor)', 'Valid (divide)', 'Valid (cancel x + 2)', 'Invalid (need to FOIL)'] }
        ],
        correctAnswers: ['Valid (factor and cancel)', 'Invalid (can\'t cancel x)', 'Valid (cancel 3x)', 'Invalid ($x^{2}$ + 4 doesn\'t factor)'],
        hint1: 'For the first one, factor the numerator as a difference of squares.',
        hint2: 'Remember: you can only cancel common FACTORS, not individual terms.',
        hint3: '$x^2 + 4$ is a sum of squares — it does NOT factor over the reals.',
        explanation: '$x^2 - 9 = (x+3)(x-3)$ so canceling is valid. $\\frac{x+5}{x+7}$: x is a term, not a factor — invalid. $\\frac{3x}{6x^2} = \\frac{1}{2x}$ by canceling factor $3x$ — valid. $x^2+4$ doesn\'t factor, so $\\frac{x^2+4}{x+2} \\neq x+2$ — invalid.'
      }
    },
    {
      id: 'pf5-text3',
      type: 'text' as const,
      content: `### Opposite Factors: $a - b = -(b - a)$

$\\frac{7 - x}{x - 7} = \\frac{-(x - 7)}{x - 7} = -1$. The two factors are opposites, so they cancel to $-1$, not $1$.

**Example:** $\\frac{\\frac{1}{x} - \\frac{1}{2}}{x - 2} = \\frac{2 - x}{2x(x - 2)} = -\\frac{1}{2x}$. The minus sign is the whole question.

### Zero or Undefined?

| The fraction is… | When… |
|------------------|-------|
| Zero | The numerator is $0$ and the denominator is not |
| Undefined | The denominator is $0$ |

**Example:** $f(x) = \\frac{x - 4}{x + 6}$ has its $x$-intercept at $x = 4$, is undefined at $x = -6$, and has $y$-intercept $f(0) = -\\frac{2}{3}$.

### Holes and Vertical Asymptotes

Factor first. Each zero of the denominator is one of two things:

- The factor **cancels** → a **hole** in the graph at that $x$.
- The factor **stays** in the denominator → a **vertical asymptote** at that $x$.

Either way, that $x$ is left out of the domain. A value that gives $\\frac{0}{0}$ is a hole.

### Worked Example 4 — Finding a Hole

**Describe the graph of $f(x) = \\frac{x^2 - 3x - 10}{x^2 - 25}$.**

| Step | Work |
|------|------|
| Factor | $\\frac{(x - 5)(x + 2)}{(x - 5)(x + 5)}$ |
| Cancels | $(x - 5)$ → hole at $x = 5$ |
| Stays | $(x + 5)$ → vertical asymptote $x = -5$ |
| Simplified rule | $\\frac{x + 2}{x + 5}$ |
| Height of the hole | $\\frac{5 + 2}{5 + 5} = \\frac{7}{10}$, so the hole is at $\\left(5, \\frac{7}{10}\\right)$ |

### Worked Example 5 — A Line With a Point Removed

**The graph of $f(x) = \\frac{2x^2 + 3x - 2}{x + 2}$ is a line with one point missing. Find the missing point and the line's $y$-intercept.**

| Step | Work |
|------|------|
| Factor | $\\frac{(2x - 1)(x + 2)}{x + 2}$ |
| Simplify | $f(x) = 2x - 1$ for $x \\neq -2$ |
| Missing point | $x = -2$: $y = 2(-2) - 1 = -5$, so $(-2, -5)$ |
| $y$-intercept | $f(0) = -1$ |

> **SAT Tip:** After canceling, an excluded value stays excluded. For $1 \\leq n \\leq 15$, $\\frac{n^2 - 49}{n - 7} = n + 7$ is at most $16$ for $n = 1$ through $9$, but $n = 7$ is undefined: that is $8$ values, not $9$.

### Horizontal Asymptotes

The $y$-value the graph approaches as $x$ gets very large in either direction. Compare the degrees of the top and the bottom.

| Degrees | Horizontal asymptote | Example |
|---------|----------------------|---------|
| Top lower than bottom | $y = 0$ | $\\frac{5}{x^2 + 2}$ |
| Equal | $y = $ ratio of the leading coefficients | $\\frac{3x^2 - 1}{4x^2 + 7}$ → $y = \\frac{3}{4}$ |
| Top higher than bottom | None | $\\frac{x^2 + 3}{x - 2}$ |`
    },
    {
      id: 'pf5-quiz3',
      type: 'multiple-choice' as const,
      content: '**Opposite Factors, Holes & Asymptotes** 🎯',
      exercise: {
        questions: [
          {
            question: 'For $x \\neq 7$, what is $\\frac{x - 7}{7 - x}$ equal to?',
            options: ['$-1$', '$1$', '$0$', '$x - 7$'],
            correctAnswer: 0,
            explanation: '$7 - x = -(x - 7)$, so the fraction is $\\frac{x - 7}{-(x - 7)} = -1$. Opposite factors cancel to $-1$, not $1$.'
          },
          {
            question: 'The function $y = \\frac{(x - 2)(x + 3)}{(x - 2)(x - 5)}$ has which features?',
            options: ['A hole at $x = 2$ and a vertical asymptote at $x = 5$', 'A hole at $x = 5$ and a vertical asymptote at $x = 2$', 'A hole at $x = -3$ and a vertical asymptote at $x = 5$', 'Vertical asymptotes at $x = 2$ and $x = 5$'],
            correctAnswer: 0,
            explanation: 'The factor $(x - 2)$ cancels, so $x = 2$ is a hole. The factor $(x - 5)$ stays in the denominator, so $x = 5$ is a vertical asymptote. $x = -3$ is a zero.'
          },
          {
            question: 'What is the horizontal asymptote of $y = \\frac{6x + 1}{2x - 5}$?',
            options: ['$y = 3$', '$y = 6$', '$y = \\frac{5}{2}$', '$y = 0$'],
            correctAnswer: 0,
            explanation: 'The degrees match, so divide the leading coefficients: $\\frac{6}{2} = 3$. $x = \\frac{5}{2}$ is the VERTICAL asymptote.'
          }
        ]
      }
    },
    {
      id: 'pf5-text4',
      type: 'text' as const,
      content: `### Solving Rational Equations

1. Write the excluded values (anything that makes a denominator $0$).
2. Multiply EVERY term by the LCD, including a lone number like $1$.
3. Solve what is left.
4. Throw out any answer that is an excluded value. It is **extraneous**.

### Worked Example 6 — One Real Solution, One Extraneous

**Solve $\\frac{x}{x - 3} - \\frac{2}{x + 3} = \\frac{18}{x^2 - 9}$.**

| Step | Work |
|------|------|
| Excluded values | $x \\neq 3$ and $x \\neq -3$ |
| Multiply by $(x - 3)(x + 3)$ | $x(x + 3) - 2(x - 3) = 18$ |
| Simplify | $x^2 + x - 12 = 0$ |
| Factor | $(x + 4)(x - 3) = 0$ → $x = -4$ or $x = 3$ |
| Check against the excluded values | $x = 3$ is extraneous. The solution is $x = -4$ |

> **SAT Tip:** Sometimes every candidate is excluded. $\\frac{4x}{x - 5} = 3 + \\frac{20}{x - 5}$ gives $4x = 3(x - 5) + 20$, so $x = 5$, which is excluded: **no solution**. But $x = 0$ is a perfectly good solution unless a bare $x$ sits in a denominator.

### Worked Example 7 — When Is a Difference Zero?

**For what value of $x$ does $g(x) = \\frac{3}{x - 2} - \\frac{1}{x + 4}$ equal $0$?**

| Step | Work |
|------|------|
| One fraction | $\\frac{3(x + 4) - (x - 2)}{(x - 2)(x + 4)} = \\frac{2x + 14}{(x - 2)(x + 4)}$ |
| Zero when the numerator is zero | $2x + 14 = 0$ → $x = -7$ |
| Check | $-7$ is not excluded ✓ |

> **SAT Tip:** Distribute the minus sign to both terms. Some equations leave only $x^2$: $\\frac{3}{x - 1} - \\frac{3}{x + 1} = 1$ becomes $6 = x^2 - 1$, so $x = \\pm\\sqrt{7}$ and the product of the solutions is $-7$.`
    },
    {
      id: 'pf5-quiz4',
      type: 'multiple-choice' as const,
      content: '**Rational Equations** 🎯',
      exercise: {
        questions: [
          {
            question: 'What is the solution of $\\frac{x}{x - 3} = \\frac{3}{x - 3} + 2$?',
            options: ['There is no solution', '$x = 3$', '$x = -3$', '$x = 6$'],
            correctAnswer: 0,
            explanation: 'Multiply every term by $(x - 3)$: $x = 3 + 2(x - 3)$, so $x = 2x - 3$ and $x = 3$. But $x = 3$ makes the denominators zero, so it is extraneous and there is no solution.'
          },
          {
            question: 'What are the solutions of $\\frac{6}{x} = x - 1$?',
            options: ['$x = 3$ and $x = -2$', '$x = -3$ and $x = 2$', '$x = 3$ only', '$x = 6$ and $x = 1$'],
            correctAnswer: 0,
            explanation: 'Multiply by $x$: $6 = x^2 - x$, so $x^2 - x - 6 = 0$ and $(x - 3)(x + 2) = 0$. Neither value makes a denominator zero, so both $x = 3$ and $x = -2$ are solutions.'
          }
        ]
      }
    },
    {
      id: 'pf5-text5',
      type: 'text' as const,
      content: `### Rational Expressions in Word Problems

- **Time** $= \\frac{\\text{distance}}{\\text{rate}}$: $90$ miles at $x$ mph takes $\\frac{90}{x}$ hours.
- **Work:** a job that takes $t$ hours is done at a rate of $\\frac{1}{t}$ of the job per hour, and rates add. Alone in $4$ and $12$ hours: $\\frac{1}{4} + \\frac{1}{12} = \\frac{1}{t}$, so together $t = 3$ hours.

### Worked Example 8 — Working Together

**Pump A fills a tank in $x$ hours and pump B in $x + 6$ hours. Together they take $4$ hours. How long does pump B take alone?**

| Step | Work |
|------|------|
| Rates add | $\\frac{1}{x} + \\frac{1}{x + 6} = \\frac{1}{4}$ |
| Multiply by $4x(x + 6)$ | $4(x + 6) + 4x = x(x + 6)$ |
| Standard form | $x^2 - 2x - 24 = 0$ → $(x - 6)(x + 4) = 0$ |
| Reject the negative time | $x = 6$ |
| Pump B | $x + 6 = 12$ hours |

### Worked Example 9 — Round Trip and Average Speed

**A driver goes $60$ miles at $r$ mph and returns at $r + 10$ mph. The round trip takes $5$ hours. What is the average speed for the whole trip?**

| Step | Work |
|------|------|
| Total time | $\\frac{60}{r} + \\frac{60}{r + 10} = 5$ |
| Clear denominators | $r^2 - 14r - 120 = 0$ → $(r - 20)(r + 6) = 0$ |
| Speeds | $20$ mph out, $30$ mph back |
| Average speed | $\\frac{\\text{total distance}}{\\text{total time}} = \\frac{120}{5} = 24$ mph |

> **SAT Tip:** Average speed is never the average of the two speeds. $25$ will be one of the choices.

### Worked Example 10 — Average Cost

**Average cost per unit is $A(x) = \\frac{2400 + 6x}{x}$ dollars. It is $18$ dollars now. How many ADDITIONAL units bring it down to $14$ dollars?**

| Step | Work |
|------|------|
| Now | $2400 + 6x = 18x$ → $x = 200$ |
| Target | $2400 + 6x = 14x$ → $x = 300$ |
| Additional units | $300 - 200 = 100$ |

### Worked Example 11 — Sharing a Fixed Cost

**A club splits a $360$ dollar bus fee evenly. If $3$ more members come, each person pays $6$ dollars less. What does each person pay then?**

| Step | Work |
|------|------|
| Equation | $\\frac{360}{n} - \\frac{360}{n + 3} = 6$ |
| Clear denominators | $1080 = 6n(n + 3)$ → $n^2 + 3n - 180 = 0$ |
| Factor | $(n + 15)(n - 12) = 0$ → $n = 12$ |
| New cost per person | $\\frac{360}{15} = 24$ dollars |

### Worked Example 12 — Adding to a Mixture

**A tank holds $20$ liters of a solution that is $30$ percent acid. How much pure acid must be added to make it $44$ percent acid, and what is the total volume then?**

| Step | Work |
|------|------|
| Acid at the start | $0.30(20) = 6$ liters |
| Add $x$ liters of pure acid | $\\frac{6 + x}{20 + x} = 0.44$ |
| Solve | $6 + x = 8.8 + 0.44x$ → $x = 5$ liters |
| Total volume | $20 + 5 = 25$ liters |

### Two More Fraction Shapes

- **A fraction inside a denominator:** $\\frac{1}{2 + \\frac{1}{x}} = \\frac{1}{\\frac{2x + 1}{x}} = \\frac{x}{2x + 1}$.
- **Negative exponents are fractions:** $x^{-1} + y^{-1} = \\frac{1}{x} + \\frac{1}{y} = \\frac{x + y}{xy}$.
- **Scaling a ratio:** if distance rises $50$ percent and fuel rises $25$ percent, miles per gallon is multiplied by $\\frac{1.50}{1.25} = 1.2$: a $20$ percent increase, not $25$.

### Worked Example 13 — The Greatest Value of a Rational Model

**A drug's concentration is $C(t) = \\frac{60t}{t^2 + 9}$. What is its greatest value?**

| Step | Work |
|------|------|
| Ask which values $k$ are possible | $\\frac{60t}{t^2 + 9} = k$ → $kt^2 - 60t + 9k = 0$ |
| A real $t$ needs a discriminant $\\geq 0$ | $3600 - 36k^2 \\geq 0$ → $k \\leq 10$ |
| Greatest value | $10$ (it happens at $t = 3$) |

> **SAT Tip:** In Desmos, graph the model and click the peak. Report the height ($10$), not the time ($3$).`
    },
    {
      id: 'pf5-quiz5',
      type: 'multiple-choice' as const,
      content: '**Rates, Averages & Work** 🎯',
      exercise: {
        questions: [
          {
            question: 'One pipe fills a tank in 3 hours and another fills it in 6 hours. Working together, how many hours do they take?',
            options: ['$2$', '$4.5$', '$9$', '$3$'],
            correctAnswer: 0,
            explanation: 'Add the rates: $\\frac{1}{3} + \\frac{1}{6} = \\frac{1}{2}$ of the tank per hour, so the tank takes $2$ hours. $4.5$ averages the two times; $9$ adds them.'
          },
          {
            question: 'A driver travels 60 miles at 30 miles per hour and returns the same 60 miles at 60 miles per hour. What is the average speed for the whole trip, in miles per hour?',
            options: ['$40$', '$45$', '$50$', '$36$'],
            correctAnswer: 0,
            explanation: 'Total distance is $120$ miles and total time is $2 + 1 = 3$ hours, so the average speed is $\\frac{120}{3} = 40$. $45$ averages the two speeds, which is wrong because more time is spent at the slower speed.'
          },
          {
            question: 'Making $x$ shirts costs $200 + 5x$ dollars in total. What is the average cost per shirt, in dollars, when 50 shirts are made?',
            options: ['$9$', '$5$', '$4$', '$450$'],
            correctAnswer: 0,
            explanation: 'Average cost is $\\frac{200 + 5(50)}{50} = \\frac{450}{50} = 9$. $450$ is the total cost; $5$ ignores the fixed 200 dollars.'
          }
        ]
      }
    },
    {
      id: 'pf5-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 5

| Operation | Procedure |
|-----------|-----------|
| Simplify | Factor top & bottom → cancel common factors |
| Multiply | Factor all → cancel across → multiply |
| Divide | Flip 2nd fraction → multiply |
| Add/Subtract | Find LCD → combine numerators |
| Complex fraction | Multiply top & bottom by LCD of inner fractions |

| Common Trap | Fix |
|------------|-----|
| Canceling terms ($\\frac{x+2}{x+5}$) | Only cancel **factors** |
| Forgetting restrictions | State $x \\neq$ (zeros of original denominator) |
| Sign errors in subtraction | Distribute the minus to ALL terms || Keeping an extraneous solution | Write the excluded values BEFORE solving |
| Hole or asymptote? | Factor cancels → hole; factor stays → vertical asymptote |
| Averaging two speeds | Average speed = total distance ÷ total time |

- **Matching numerators:** when two rational expressions are equal, set the numerators equal and plug in convenient $x$-values to find unknown constants`
    }
  ]
};
