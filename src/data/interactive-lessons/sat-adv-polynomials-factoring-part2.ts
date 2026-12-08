export const lessonData = {
  topicSlug: 'sat-polynomials-factoring-advanced',
  sections: [
    {
      id: 'pa2-traps',
      type: 'text' as const,
      content: `# Polynomials & Factoring: Traps & Speed

**Part 2 of 3 — Distractor Autopsy and Faster Routes**

When the polynomial arrives already factored, the algebra is done and the item is about reading: the sign of each zero, which zeros are wanted, and what the graph does at each one.

### Trap 1: Reading Zeros Off Factors

The zero of $ax + b$ is $-\\frac{b}{a}$. The sign flips and the coefficient divides.

**$P(x) = (3x + 2)(x - 4)(2x - 1)$. What is the sum of the zeros of $P$?**

The zeros are $-\\frac{2}{3}$, $4$ and $\\frac{1}{2}$, and $-\\frac{4}{6} + \\frac{24}{6} + \\frac{3}{6} = \\frac{23}{6}$.

**Planted choices:** $\\frac{31}{6}$ reads the first zero as $+\\frac{2}{3}$. $-\\frac{23}{6}$ flips every sign. $3$ ignores the coefficients and adds $-2$, $4$ and $1$.

### Trap 2: A Quantity Built From the Other Zeros

**One zero of $x^{3} - 3x^{2} - 10x + 24$ is $x = 2$. What is the sum of the reciprocals of the other two zeros?**

Dividing by $x - 2$ leaves $x^{2} - x - 12 = (x - 4)(x + 3)$, so the other zeros are $4$ and $-3$, and $\\frac{1}{4} - \\frac{1}{3} = -\\frac{1}{12}$. Without the zeros: $\\frac{1}{r} + \\frac{1}{s} = \\frac{r + s}{rs} = \\frac{1}{-12}$.

**Planted choices:** $1$ is the sum of the two zeros themselves, one step short. $\\frac{1}{12}$ reads the factors as zeros $-4$ and $3$. $\\frac{1}{4}$ is one reciprocal alone.

### Touch or Cross: Multiplicity

At a zero of odd multiplicity the graph crosses the $x$-axis. At a zero of even multiplicity it touches the axis and turns back. A factor such as $x^{2} + 1$ has no real zero and adds no point at all.

**$f(x) = x^{2}(x - 3)^{3}(x + 1)^{2}(x^{2} + 1)$. At how many points does the graph of $y = f(x)$ touch the $x$-axis without crossing it?**

The exponents $2$, $3$, $2$ belong to the zeros $0$, $3$, $-1$. The graph touches at $x = 0$ and $x = -1$ and crosses only at $x = 3$: two points.

**Planted choices:** $3$ counts every real zero. $1$ is the number of crossings. $4$ counts a zero for $x^{2} + 1$.

### Building a Touch Point

**$P(x) = (x - 5)(x^{2} + 6x + k)$, where $k$ is a positive constant. The graph of $y = P(x)$ touches the $x$-axis without crossing it at exactly one point. What is $k$?**

A touch needs a repeated zero, so the quadratic must be a perfect square: $36 - 4k = 0$ and $k = 9$, with the double zero at $x = -3$.

**Planted choices:** $-3$ is the repeated zero, not $k$. $36$ drops the $4$ from the discriminant. Note the second way to get a repeated zero: the quadratic could share the zero $5$ with the other factor ($k = -55$). The word "positive" rules that out here, so check for it.`
    },
    {
      id: 'pa2-q2',
      type: 'quiz' as const,
      question: '$f(x) = x^{3}(x - 2)^{2}(x^{2} - 25)$. At how many points does the graph of $y = f(x)$ cross the $x$-axis?',
      options: [
        '$2$',
        '$3$',
        '$4$',
        '$7$'
      ],
      correctAnswer: 1,
      explanation: 'Since $x^{2} - 25 = (x - 5)(x + 5)$, the zeros are $0$ (multiplicity $3$), $2$ (multiplicity $2$), $5$ and $-5$. The graph crosses at the odd multiplicities, $x = 0$, $5$ and $-5$, and only touches at $x = 2$: three crossings. $4$ counts every distinct zero; $2$ counts only the zeros of multiplicity $1$, missing that an odd multiplicity of $3$ also crosses; $7$ is the degree.'
    },
    {
      id: 'pa2-q2b',
      type: 'quiz' as const,
      question: '$P(x) = (x + 2)(x^{2} - 10x + k)$, where $k$ is a positive constant. The graph of $y = P(x)$ touches the $x$-axis without crossing it at exactly one point. What is the value of $k$?',
      options: [
        '$5$',
        '$10$',
        '$25$',
        '$100$'
      ],
      correctAnswer: 2,
      explanation: 'A touch requires a repeated zero. Sharing the zero $-2$ would need $4 + 20 + k = 0$, which no positive $k$ satisfies, so the quadratic must be a perfect square: $100 - 4k = 0$ and $k = 25$, giving $(x + 2)(x - 5)^{2}$. $5$ is the repeated zero rather than $k$; $10$ is the sum of the two equal zeros; $100$ drops the $4$ from the discriminant.'
    },
    {
      id: 'pa2-speed',
      type: 'text' as const,
      content: `### Models: Zeros, Then Units

**A company's profit, in thousands of dollars, from selling $x$ thousand candles is $P(x) = -2x^{3} + 22x^{2} - 48x$. Besides $x = 0$, the profit is $0$ at two sales levels. What is the positive difference between those levels, in candles?**

| Step | Work |
|------|------|
| Factor | $-2x(x^{2} - 11x + 24) = -2x(x - 3)(x - 8)$ |
| Nonzero levels | $x = 3$ and $x = 8$, in thousands of candles |
| Difference | $5$ thousand, that is, $5{,}000$ candles |

**Planted choices:** $5$ is the difference left in thousands. $11{,}000$ is the sum, read straight off $-11x$. $8{,}000$ is one level, not a difference. The factoring is the easy half; the last sentence is the hard half.

### Models: "At Least" With a Factored Quadratic

**A theater's weekly profit, in hundreds of dollars, is $P(x) = -(x - 2)(x - 12)$, where $x$ is the ticket price in dollars. The theater needs a weekly profit of at least $20$ hundred dollars. What is the least integer price that meets this requirement?**

The vertex is midway between the zeros, at $x = 7$, where $P = (5)(5) = 25$. So $P(x) = 25 - (x - 7)^{2}$, and the requirement is $(x - 7)^{2} \\le 5$: prices from about $4.76$ to $9.24$. The least integer price is $5$. Check: $P(5) = 21$ and $P(4) = 16$.

**Planted choices:** $4$ rounds the boundary $4.76$ the wrong way. $7$ is the price that gives the greatest profit. $2$ is a zero of the model.

### Speed: Evaluate at 1

$P(1)$ is the sum of the coefficients of $P$. If $P(x) = D(x)Q(x)$, then $Q(1) = \\frac{P(1)}{D(1)}$.

**When $3x^{3} + 2x^{2} - 3x + 10$ is divided by $x + 2$, the quotient is $ax^{2} + bx + c$ and the remainder is $0$. What is $a + b + c$?**

$a + b + c = Q(1) = \\frac{3 + 2 - 3 + 10}{1 + 2} = \\frac{12}{3} = 4$. The division itself gives $3x^{2} - 4x + 5$, the same total. **Planted choice:** $12$ is $P(1)$, not divided by the divisor's value.

### Speed: Synthetic Division

To divide by $x - c$, write the coefficients, bring down the first, then repeat: multiply by $c$, add to the next. For $x^{3} - 3x^{2} - 10x + 24$ divided by $x - 2$:

| Coefficient | $1$ | $-3$ | $-10$ | $24$ |
|------|------|------|------|------|
| Add | | $2$ | $-2$ | $-24$ |
| Result | $1$ | $-1$ | $-12$ | $0$ |

The quotient is $x^{2} - x - 12$ and the last entry, $0$, is the remainder. Put a $0$ in the row for any missing power: $x^{3} - 5x + 2$ has coefficients $1$, $0$, $-5$, $2$.

### The Four Planted Answers

1. **The unknown coefficient.** The $k$ or $a$ found in step one is always a choice.
2. **The wrong group of zeros.** All three when two were asked for, or the reverse; a single zero when a sum was asked for.
3. **The neighboring quantity.** Sum for product, a zero for its reciprocal, where the minimum occurs for its value.
4. **The unconverted unit.** The number in hundreds or thousands sits beside the number in items.

### Speed: Four Habits

- **Remainder:** evaluate, never divide.
- **Sum or product of zeros:** read it from the coefficients first, then remove the known zero by subtracting or dividing.
- **Quotient:** fix its leading and constant terms by inspection. Only the middle coefficient needs an equation.
- **Calculator:** graph the polynomial and read the zeros. With an unknown coefficient, add a slider and move it until the graph passes through the required zero.

Then reread the last sentence: which zeros, which quantity, which unit.`
    },
    {
      id: 'pa2-q3',
      type: 'quiz' as const,
      question: 'A model gives a company\'s net cost as $C(x) = x(x - 2)(x - 9)$ thousand dollars, where $x$ is measured in hundreds of lamps. Besides $x = 0$, the cost is zero at two production levels. What is the positive difference between those levels, in lamps?',
      options: [
        '$7$',
        '$700$',
        '$900$',
        '$1100$'
      ],
      correctAnswer: 1,
      explanation: 'The nonzero levels are $x = 2$ and $x = 9$, that is, $2$ hundred and $9$ hundred lamps, a difference of $7$ hundred, or $700$ lamps. $7$ is the difference left unconverted, $900$ is the larger level in lamps (a value, not a difference), and $1100$ is the sum of the levels in lamps.'
    },
    {
      id: 'pa2-q4',
      type: 'quiz' as const,
      question: 'A food stand\'s daily profit, in dollars, is modeled by $P(x) = -2(x - 3)(x - 15)$, where $x$ is the price of a meal in dollars. For how many integer prices $x$ is the daily profit at least $60$ dollars?',
      options: [
        '$4$',
        '$5$',
        '$7$',
        '$9$'
      ],
      correctAnswer: 1,
      explanation: 'The vertex is at $x = 9$, where $P = -2(6)(-6) = 72$, so $P(x) = 72 - 2(x - 9)^{2}$ and the condition is $(x - 9)^{2} \\le 6$. That holds for $x = 7, 8, 9, 10, 11$: five prices (check $P(7) = 64$ but $P(6) = 54$). $4$ is $11 - 7$ without counting both ends; $7$ rounds both boundaries outward to $6$ and $12$; $9$ is the price at the vertex, not a count.'
    }
  ]
};
