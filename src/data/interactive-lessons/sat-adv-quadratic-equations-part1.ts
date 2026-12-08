export const lessonData = {
  topicSlug: 'sat-quadratic-equations-advanced',
  sections: [
    {
      id: 'qa1-patterns',
      type: 'text' as const,
      content: `# Quadratic Equations: The 700-800 Patterns

**Part 1 of 3 — The Archetypes Hard-Tier Items Are Built From**

At the 700-800 level, quadratics questions stop asking you to solve equations and start asking you to reason **about** them. Five archetypes cover almost every hard item.

### Archetype 1: Discriminant With a Parameter

A line and a parabola "intersect at exactly one point," or an equation "has no real solutions," and a constant ($k$, $m$, $b$, $c$) is unknown. The move is always the same:

1. Set the two expressions equal and move everything to one side.
2. Write the discriminant $b^{2} - 4ac$ **in terms of the parameter**.
3. Set it $= 0$ (tangent / one solution), $> 0$ (two), or $< 0$ (none).

**Worked example.** The line $y = 6x + b$ is tangent to $y = 2x^{2} - 10x + 21$. Setting equal: $2x^{2} - 16x + (21 - b) = 0$. Tangency means discriminant zero: $256 - 8(21 - b) = 0$, so $256 - 168 + 8b = 0$, that is, $88 + 8b = 0$, and $b = -11$.

**The 700-800 twist:** the question rarely asks for the parameter itself. It asks for the $x$- or $y$-coordinate of the tangent point, or a value built from it. Read the last sentence twice — every intermediate value ($m$, then $x$, then $y$) appears among the choices.

### Discriminant Example 2: "No Real Solutions" and the Boundary

**The equation $5x^{2} - 20x + c = 0$ has no real solutions. What is the least integer value of $c$?**

| Step | Work |
|------|------|
| Need a negative discriminant | $(-20)^{2} - 4(5)(c) < 0$ |
| Simplify | $400 - 20c < 0$ |
| Solve | $c > 20$ |
| Least integer | $c = 21$ |

**Planted choices:** $20$ is the boundary, where the discriminant is zero and there IS one real solution. $100$ and $101$ come from dropping the $a$ in $4ac$.

### Discriminant Example 3: Rearrange, Then Report the Solution

**The equation $2x^{2} + 3x + c = 11x - 3$ has exactly one real solution. What is that solution?**

| Step | Work |
|------|------|
| Standard form | $2x^{2} - 8x + (c + 3) = 0$ |
| Discriminant zero | $64 - 8(c + 3) = 0$ → $c = 5$ |
| Substitute back | $2x^{2} - 8x + 8 = 0$ → $2(x - 2)^{2} = 0$ |
| Solution | $x = 2$ |

**Faster:** a repeated solution always sits at $x = -\\frac{b}{2a} = \\frac{8}{4} = 2$. You never needed $c$. The value $c = 5$ is planted among the choices.

### Discriminant Example 4: A Horizontal Line That Touches Once

**A ball is kicked from ground level, and its height in meters is $h = -5t^{2} + 40t$. A cable is strung at a constant height of $k$ meters, and the ball's path meets it at exactly one point. How many seconds after launch does that happen?**

| Step | Work |
|------|------|
| One common point with a horizontal line | The line touches the parabola at its vertex |
| Vertex time | $t = -\\frac{40}{2(-5)} = 4$ seconds |

No discriminant needed. $k = h(4) = 80$ is the value the discriminant route produces first, and it is planted. So is $8$, the time the ball lands.`
    },
    {
      id: 'qa1-q1',
      type: 'quiz' as const,
      question: 'In the $xy$-plane, the graph of $y = x^{2} + 4x + k$ and the line $y = 2x - 5$ intersect at exactly one point. What is the value of $k$?',
      options: [
        '$-6$',
        '$-5$',
        '$-4$',
        '$-1$'
      ],
      correctAnswer: 2,
      explanation: 'Set equal: $x^{2} + 4x + k = 2x - 5$ gives $x^{2} + 2x + (k + 5) = 0$. One intersection means discriminant zero: $4 - 4(k + 5) = 0$, so $k + 5 = 1$ and $k = -4$. The trap choices: $-1$ is the $x$-coordinate of the tangent point (from $x^{2} + 2x + 1 = 0$), $-6$ comes from the sign slip $4 + 4(k+5) = 0$, and $-5$ comes from setting the constant term $k + 5$ equal to $0$ instead of the discriminant.'
    },
    {
      id: 'qa1-q1b',
      type: 'quiz' as const,
      question: 'In the $xy$-plane, the line $y = kx - 7$, where $k$ is a negative constant, is tangent to the parabola $y = 3x^{2} - 2x + 5$. What is the $y$-coordinate of the point of tangency?',
      options: [
        '$-14$',
        '$-2$',
        '$13$',
        '$21$'
      ],
      correctAnswer: 3,
      explanation: 'Set equal: $3x^{2} - (k + 2)x + 12 = 0$. Tangency means discriminant zero: $(k + 2)^{2} - 144 = 0$, so $k = 10$ or $k = -14$, and the negative value is $k = -14$. The repeated solution is $x = \\frac{k + 2}{6} = -2$, and the line gives $y = -14(-2) - 7 = 21$ (the parabola agrees: $12 + 4 + 5 = 21$). $-14$ is the slope and $-2$ is the $x$-coordinate, both steps on the way, and $13$ is the $y$-coordinate you get from the positive slope $k = 10$.'
    },
    {
      id: 'qa1-optimize',
      type: 'text' as const,
      content: `### Archetype 2: Vertex Optimization With a Hidden Step

Max height, max revenue, min cost. Vertex at $t = -\\frac{b}{2a}$, then substitute back. Hard-tier versions bury one extra step:

- **Units:** "$x$ hundred units" — a vertex at $x = 5$ means the answer is $500$.
- **Build the model yourself:** "each price increase loses some customers" means revenue is (price)(quantity), both written in terms of the number of increases $n$ — expand, then vertex.
- **Whole-number restriction:** if the vertex lands at $n = 6.4$ but $n$ must be a whole number, test $n = 6$ AND $n = 7$. The vertex value itself is unattainable and will be a choice.
- **Scale at the end:** a minimum cost per mile still has to be multiplied by the miles.

### Optimization Example 1: Build the Model

**A bakery sells $180$ loaves a day at $6$ dollars each. Each $0.25$ dollar increase in price loses $5$ loaves a day. What price gives the greatest daily revenue?**

| Step | Work |
|------|------|
| Let $n$ = number of increases | Price $6 + 0.25n$, loaves $180 - 5n$ |
| Revenue | $R = (6 + 0.25n)(180 - 5n) = 1080 + 15n - 1.25n^{2}$ |
| Vertex | $n = \\frac{15}{2(1.25)} = 6$ |
| Price | $6 + 0.25(6) = 7.50$ dollars |

**Planted choices:** $6$ (the number of increases), $150$ (the loaves sold), $1125$ (the revenue). Each answers a different last sentence.

### Optimization Example 2: Whole Numbers Only

**A crop weighs $200$ pounds and gains $30$ pounds each week. Its price starts at $3$ dollars per pound and drops $0.20$ dollars each week. It can be sold only at the end of a whole week. What is the greatest possible revenue?**

| Step | Work |
|------|------|
| Revenue after $w$ weeks | $(200 + 30w)(3 - 0.2w) = 600 + 50w - 6w^{2}$ |
| Vertex | $w = \\frac{50}{12} \\approx 4.17$, not a whole number |
| Test both neighbors | $R(4) = 600 + 200 - 96 = 704$ and $R(5) = 600 + 250 - 150 = 700$ |
| Greatest revenue | $704$ dollars |

**Planted choices:** $704.17$ is the true vertex value, which no whole week reaches. $700$ comes from rounding up without testing.

### Optimization Example 3: Work Backward From the Maximum

**A ball's height in feet is $h = -16t^{2} + vt + 4$. It just reaches a maximum height of $104$ feet. To the nearest hundredth of a second, when does it hit the ground?**

| Step | Work |
|------|------|
| Peak time | $t = \\frac{v}{32}$ |
| Peak height | $4 + \\frac{v^{2}}{64} = 104$ → $v^{2} = 6400$ → $v = 80$ |
| Landing | $-16t^{2} + 80t + 4 = 0$ → $4t^{2} - 20t - 1 = 0$ |
| Quadratic formula | $t = \\frac{20 + \\sqrt{416}}{8} \\approx 5.05$ seconds |

**Planted choices:** $80$ (the speed), $2.5$ (the peak time), and $5.00$ (twice the peak time, right only for a launch from ground level).

### Optimization Example 4: Minimum, Then Scale

**A press's cost per poster, in dollars, when it runs at $s$ posters per minute is $c(s) = 0.005s^{2} - 0.4s + 9.5$. What is the least possible cost of printing $2{,}000$ posters at one steady speed?**

| Step | Work |
|------|------|
| Vertex | $s = \\frac{0.4}{2(0.005)} = 40$ posters per minute |
| Least cost per poster | $c(40) = 8 - 16 + 9.5 = 1.50$ dollars |
| Whole job | $2{,}000 \\times 1.50 = 3{,}000$ dollars |

**Planted choices:** $40$ and $1.50$ are both steps on the way.`
    },
    {
      id: 'qa1-q2',
      type: 'quiz' as const,
      question: 'A drone\'s height in meters, $t$ seconds after launch, is $h(t) = -5t^{2} + 30t + 2$. What is the maximum height, in meters, the drone reaches?',
      options: [
        '$3$',
        '$45$',
        '$47$',
        '$92$'
      ],
      correctAnswer: 2,
      explanation: 'Vertex at $t = -\\frac{30}{2(-5)} = 3$ seconds. Then $h(3) = -5(9) + 30(3) + 2 = -45 + 90 + 2 = 47$ meters. The classic trap: $3$ is the TIME of the maximum, not the height — always the most-picked wrong answer. $45$ is the size of the squared term $-5(9)$ alone, and $92$ is $90 + 2$ with the $-45$ dropped.'
    },
    {
      id: 'qa1-q2b',
      type: 'quiz' as const,
      question: 'A kayak outfitter charges $\\$100$ per person for a group of $18$. For each additional person beyond $18$, the price per person drops by $\\$3$ for everyone in the group. What is the greatest possible revenue, in dollars, from one group?',
      options: [
        '$1975$',
        '$1976$',
        '$1976.33$',
        '$2600$'
      ],
      correctAnswer: 1,
      explanation: 'With $n$ additional people, revenue is $(18 + n)(100 - 3n) = 1800 + 46n - 3n^{2}$, whose vertex is at $n = \\frac{46}{6} \\approx 7.67$. People come in whole numbers, so test both neighbors: $n = 7$ gives $25 \\times 79 = 1975$ and $n = 8$ gives $26 \\times 76 = 1976$, so the greatest revenue is $1976$ dollars. $1976.33$ is the value at the vertex itself, which no whole group reaches, and $2600$ is $26 \\times 100$, which forgets to lower the price.'
    },
    {
      id: 'qa1-vieta',
      type: 'text' as const,
      content: `### Archetype 3: Vieta's Shortcuts (Sum and Product of Roots)

For $ax^{2} + bx + c = 0$ with roots $r$ and $s$:

- $r + s = -\\frac{b}{a}$
- $rs = \\frac{c}{a}$

Hard items ask for expressions **built from** the roots so that you never need the roots themselves:

- $\\frac{1}{r} + \\frac{1}{s} = \\frac{r + s}{rs} = -\\frac{b}{c}$
- $r^{2} + s^{2} = (r + s)^{2} - 2rs$
- $(r - s)^{2} = (r + s)^{2} - 4rs$

**Worked example.** For $2x^{2} + 5x - 12 = 0$: $r + s = -\\frac{5}{2}$ and $rs = -6$, so $\\frac{1}{r} + \\frac{1}{s} = \\frac{-5/2}{-6} = \\frac{5}{12}$. Ten seconds, no quadratic formula, no radicals.

**Sign discipline** is the whole game: two of the four answer choices will differ from the answer only by a dropped negative.

### Vieta Example 2: Two Times, One Height

**A ball's height in meters is $h = -4.9t^{2} + 29.4t + 2$. It is exactly $30$ meters high at two times. What is the sum of those two times?**

| Step | Work |
|------|------|
| Set equal and rearrange | $-4.9t^{2} + 29.4t - 28 = 0$ |
| Sum of the roots | $-\\frac{b}{a} = \\frac{29.4}{4.9} = 6$ seconds |

**Planted choices:** $3$ is the peak time, the AVERAGE of the two times. $\\frac{28}{4.9} \\approx 5.71$ is their product. Information you do not need is common: when an item gives the product of the roots and asks for the sum, the sum is still just $-\\frac{b}{a}$.

### Vieta Example 3: The Difference of the Roots

**The solutions of $4x^{2} - 4x - 15 = 0$ are $p$ and $q$, with $p > q$. What is $p - q$?**

| Step | Work |
|------|------|
| Sum and product | $p + q = 1$ and $pq = -\\frac{15}{4}$ |
| Identity | $(p - q)^{2} = (p + q)^{2} - 4pq = 1 + 15 = 16$ |
| Difference | $p - q = 4$ |

Same thing in one line: $p - q = \\frac{\\sqrt{b^{2} - 4ac}}{a} = \\frac{16}{4}$. **Planted choices:** the sum ($1$), and $\\frac{\\sqrt{b^{2} - 4ac}}{2a} = 2$, which is only half the gap.

### Vieta Example 4: Integer Roots From Factor Pairs

**The equation $x^{2} - bx + 36 = 0$ has two DISTINCT positive integer solutions. How many values of $b$ are possible?**

| Step | Work |
|------|------|
| Vieta | The roots multiply to $36$ and add to $b$ |
| Pairs | $(1, 36)$, $(2, 18)$, $(3, 12)$, $(4, 9)$, $(6, 6)$ |
| "Distinct" removes | $(6, 6)$ |
| Values of $b$ | $37$, $20$, $15$, $13$: four values |

When the item asks for the greatest or least $b$, list every pair first, then check the sign of $b$.

### Vieta Example 5: Roots as Side Lengths

**The two solutions of $x^{2} - 12x + 30 = 0$ are the lengths of the legs of a right triangle. To the nearest tenth, how long is the hypotenuse?**

| Step | Work |
|------|------|
| Vieta | $r + s = 12$ and $rs = 30$ |
| Pythagorean theorem | $c^{2} = r^{2} + s^{2} = (r + s)^{2} - 2rs$ |
| Substitute | $c^{2} = 144 - 60 = 84$ |
| Hypotenuse | $c = \\sqrt{84} \\approx 9.2$ |

**Planted choices:** $84$ (that is $c^{2}$) and $12$ (the sum of the legs).`
    },
    {
      id: 'qa1-q3',
      type: 'quiz' as const,
      question: 'The solutions of $2x^{2} - 9x + 4 = 0$ are $r$ and $s$. What is the value of $r^{2} + s^{2}$?',
      options: [
        '$\\frac{65}{4}$',
        '$\\frac{73}{4}$',
        '$\\frac{81}{4}$',
        '$\\frac{97}{4}$'
      ],
      correctAnswer: 0,
      explanation: 'Vieta: $r + s = \\frac{9}{2}$ and $rs = 2$. Then $r^{2} + s^{2} = (r+s)^{2} - 2rs = \\frac{81}{4} - 4 = \\frac{65}{4}$. (Check: the roots are $\\frac{1}{2}$ and $4$, and $\\frac{1}{4} + 16 = \\frac{65}{4}$.) $\\frac{81}{4}$ forgets to subtract $2rs$ entirely; $\\frac{73}{4}$ subtracts $rs$ only once; $\\frac{97}{4}$ ADDS $2rs$ instead of subtracting.'
    },
    {
      id: 'qa1-q3b',
      type: 'quiz' as const,
      question: 'The solutions of $3x^{2} - 6x - 2 = 0$ are $r$ and $s$. What is the value of $\\frac{r}{s} + \\frac{s}{r}$?',
      options: [
        '$-8$',
        '$-6$',
        '$-4$',
        '$8$'
      ],
      correctAnswer: 0,
      explanation: 'Combine the fractions: $\\frac{r}{s} + \\frac{s}{r} = \\frac{r^{2} + s^{2}}{rs}$. Vieta gives $r + s = 2$ and $rs = -\\frac{2}{3}$, so $r^{2} + s^{2} = (r + s)^{2} - 2rs = 4 + \\frac{4}{3} = \\frac{16}{3}$, and $\\frac{16/3}{-2/3} = -8$. $-6$ uses $(r + s)^{2} = 4$ as the numerator and forgets the $-2rs$; $-4$ comes from the sign slip $4 - \\frac{4}{3}$; $8$ drops the negative in $rs$.'
    },
    {
      id: 'qa1-geometry',
      type: 'text' as const,
      content: `### Archetype 4: Geometry That Hides a Quadratic

A fence, a frame, a right triangle. Name ONE unknown, write an area equation or the Pythagorean theorem, solve, then convert the solution into the length the last sentence asks for. Keep both solutions until the wording picks one.

### Geometry Example 1: Fencing Against a Wall

**$100$ feet of fencing encloses three sides of a rectangular pen. A wall is the fourth side. The area is $1{,}200$ square feet. In the pen whose sides meeting the wall are LONGER, how long is the side along the wall?**

| Step | Work |
|------|------|
| Let $w$ = each side meeting the wall | Side along the wall: $100 - 2w$ |
| Area | $w(100 - 2w) = 1200$ → $w^{2} - 50w + 600 = 0$ |
| Factor | $(w - 20)(w - 30) = 0$ |
| Longer choice | $w = 30$ |
| Side along the wall | $100 - 60 = 40$ feet |

**Planted choices:** $30$ (that is $w$), $60$ (the other pen's wall side), $20$ (the other root).

### Geometry Example 2: A Border of Uniform Width

**A $12$-foot by $16$-foot pool has a deck of uniform width on all four sides. Pool and deck together cover $320$ square feet. What is the perimeter of the deck's outer edge?**

| Step | Work |
|------|------|
| Outer dimensions | $(12 + 2x)$ by $(16 + 2x)$ |
| Area | $(12 + 2x)(16 + 2x) = 320$ → $x^{2} + 14x - 32 = 0$ |
| Factor | $(x + 16)(x - 2) = 0$ → $x = 2$ |
| Outer rectangle | $16$ by $20$ |
| Perimeter | $72$ feet |

**Planted choices:** $2$ (the width), $64$ (adding $x$ once per dimension instead of twice), $56$ (the pool's own perimeter).

### Geometry Example 3: A Right Triangle

**The hypotenuse of a right triangle is $4$ cm longer than the longer leg. The shorter leg is $12$ cm. What is the perimeter?**

| Step | Work |
|------|------|
| Sides | Longer leg $a$, hypotenuse $a + 4$ |
| Pythagorean theorem | $12^{2} + a^{2} = (a + 4)^{2}$ |
| Expand; $a^{2}$ cancels | $144 = 8a + 16$ → $a = 16$ |
| Perimeter | $12 + 16 + 20 = 48$ cm |

**Planted choices:** $16$ and $20$, the two sides you find on the way.

### Geometry Example 4: Perimeter and Area Together

**A rectangle has perimeter $58$ and area $180$. How long is its SHORTER side?**

| Step | Work |
|------|------|
| Sum and product | $\\ell + w = 29$ and $\\ell w = 180$ |
| So the sides are the roots of | $x^{2} - 29x + 180 = 0$ |
| Quadratic formula | $x = \\frac{29 \\pm \\sqrt{841 - 720}}{2} = \\frac{29 \\pm 11}{2}$ |
| Sides | $20$ and $9$; the shorter is $9$ |

**Planted choices:** $20$, $29$ (the half-perimeter) and $11$ (the square-root term).`
    },
    {
      id: 'qa1-geometry-q1',
      type: 'quiz' as const,
      question: 'A rectangular lot measures $20$ feet by $30$ feet. A gravel path of uniform width runs along the inside of all four edges, and the rectangle left in the middle for planting has an area of $336$ square feet. What is the perimeter, in feet, of the planting rectangle?',
      options: [
        '$38$',
        '$76$',
        '$88$',
        '$100$'
      ],
      correctAnswer: 1,
      explanation: 'With path width $x$, the planting rectangle is $(20 - 2x)$ by $(30 - 2x)$, so $(20 - 2x)(30 - 2x) = 336$, which simplifies to $x^{2} - 25x + 66 = 0$, or $(x - 3)(x - 22) = 0$. A width of $22$ feet does not fit inside the lot, so $x = 3$, the planting rectangle is $14$ by $24$ (area $336$), and its perimeter is $2(14 + 24) = 76$ feet. $88$ comes from subtracting $x$ once per dimension instead of twice ($17$ by $27$), $100$ is the perimeter of the whole lot, and $38$ is $14 + 24$ without doubling.'
    },
    {
      id: 'qa1-geometry-q2',
      type: 'quiz' as const,
      question: 'In a right triangle, the longer leg is $7$ centimeters longer than the shorter leg, and the hypotenuse is $1$ centimeter longer than twice the shorter leg. What is the area, in square centimeters, of the triangle?',
      options: [
        '$40$',
        '$60$',
        '$68$',
        '$120$'
      ],
      correctAnswer: 1,
      explanation: 'Let the shorter leg be $x$, so the sides are $x$, $x + 7$ and $2x + 1$. The Pythagorean theorem gives $x^{2} + (x + 7)^{2} = (2x + 1)^{2}$, which simplifies to $x^{2} - 5x - 24 = 0$, or $(x - 8)(x + 3) = 0$, so $x = 8$ and the sides are $8$, $15$ and $17$. The area is $\\frac{1}{2}(8)(15) = 60$. $120$ forgets the $\\frac{1}{2}$, $40$ is the perimeter, and $68$ uses the hypotenuse $17$ as the height.'
    },
    {
      id: 'qa1-inequalities',
      type: 'text' as const,
      content: `### Archetype 5: "For How Many Whole Numbers…"

A profit model and a threshold: at least some amount, or operating at a loss. The method:

1. Move everything to one side.
2. Find the zeros.
3. Use the direction of the parabola to decide between the zeros or outside them.
4. Count. The whole numbers from $m$ to $n$ number $n - m + 1$.

### Counting Example 1: Strictly Between the Zeros

**Monthly profit, in thousands of dollars, is $P(m) = m^{2} - 26m + 133$, where $m$ is the number of months since launch. For how many whole numbers of months is the company at a loss?**

| Step | Work |
|------|------|
| Factor | $(m - 7)(m - 19)$ |
| Opens up | $P < 0$ strictly between: $7 < m < 19$ |
| Whole numbers | $8$ through $18$ |
| Count | $18 - 8 + 1 = 11$ |

**Planted choices:** $12$ is $19 - 7$, the length of the interval. $13$ counts the two break-even months, where profit is zero, not negative.

### Counting Example 2: "At Least," With Endpoints That Are Not Whole

**Daily profit in dollars from selling $x$ items is $P(x) = -x^{2} + 50x - 400$. For how many whole numbers $x$ is the profit at least $150$ dollars?**

| Step | Work |
|------|------|
| One side | $-x^{2} + 50x - 550 \\geq 0$ → $x^{2} - 50x + 550 \\leq 0$ |
| Zeros | $x = 25 \\pm \\sqrt{75} \\approx 16.34$ and $33.66$ |
| Whole numbers between | $17$ through $33$ |
| Count | $33 - 17 + 1 = 17$ |

**Planted choices:** $16$ forgets the $+1$. $18$ rounds an endpoint outward. Multiplying by $-1$ flips the inequality: forget that and you count the wrong region.`
    },
    {
      id: 'qa1-inequalities-q1',
      type: 'quiz' as const,
      question: 'A concert hall models its nightly profit, in dollars, as $P(x) = -2x^{2} + 180x - 2800$, where $x$ is the ticket price in dollars. For how many whole-dollar ticket prices is the nightly profit at least $\\$800$?',
      options: [
        '$29$',
        '$30$',
        '$31$',
        '$51$'
      ],
      correctAnswer: 2,
      explanation: 'Require $-2x^{2} + 180x - 2800 \\geq 800$, so $-2x^{2} + 180x - 3600 \\geq 0$, and dividing by $-2$ flips it to $x^{2} - 90x + 1800 \\leq 0$, or $(x - 30)(x - 60) \\leq 0$. That holds for $30 \\leq x \\leq 60$, and both endpoints count because the profit there is exactly $800$: $60 - 30 + 1 = 31$ prices. $30$ forgets the $+1$, $29$ leaves out both endpoints, and $51$ counts the prices from $20$ to $70$, where the profit is at least $0$ instead of at least $800$.'
    },
    {
      id: 'qa1-inequalities-q2',
      type: 'quiz' as const,
      question: 'When a machine shop runs $x$ machines, its cost per part, in dollars, is $C(x) = x^{2} - 28x + 190$. For how many whole numbers $x$ is the cost per part less than $\\$40$?',
      options: [
        '$5$',
        '$12$',
        '$13$',
        '$14$'
      ],
      correctAnswer: 2,
      explanation: 'Require $x^{2} - 28x + 190 < 40$, so $x^{2} - 28x + 150 < 0$. The zeros are $x = 14 \\pm \\sqrt{46} \\approx 7.22$ and $20.78$, and the parabola opens up, so the inequality holds between them: the whole numbers $8$ through $20$, which is $20 - 8 + 1 = 13$ values. $12$ forgets the $+1$, $14$ rounds an endpoint outward to include $7$ (where the cost is $43$), and $5$ comes from finding where $C(x) < 0$ without moving the $40$ over.'
    }
  ]
};
