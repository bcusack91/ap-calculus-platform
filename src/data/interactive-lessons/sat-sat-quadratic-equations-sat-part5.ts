export const satQuadraticsPart5Data = {
  topicSlug: 'sat-quadratic-equations-sat',
  sections: [
    {
      id: 'qe5-intro',
      type: 'text' as const,
      content: `# Quadratic Equations

**Part 5 of 7 — Quadratic Word Problems**

### Projectile Motion

The SAT's classic quadratic word problem:

$$h(t) = -16t^2 + v_0 t + h_0$$

- $h_0$ = initial height (y-intercept)
- $v_0$ = initial velocity
- $-16$ accounts for gravity (in feet; use $-4.9$ for meters)

**"When does it hit the ground?"** → Set $h(t) = 0$
**"What is the maximum height?"** → Find the vertex

**No starting height?** Factor instead: $h(t) = 80t - 16t^2 = 16t(5 - t)$, so the ball lands at $t = 5$ and peaks halfway, at $t = 2.5$.

---

### Worked Example 1

**A ball is thrown upward from a 4-foot platform at 48 ft/s. Its height is $h(t) = -16t^2 + 48t + 4$.**

| Question | Method | Answer |
|----------|--------|--------|
| Initial height? | $h(0) = 4$ | $4$ feet |
| Max height? | Vertex: $t = -48/(2(-16)) = 1.5$ | $h(1.5) = -16(2.25) + 72 + 4 = 40$ ft |
| When hits ground? | $-16t^2 + 48t + 4 = 0$ → quadratic formula | $t \\approx 3.08$ seconds |

### Area Problems

"The length of a rectangle is 3 more than its width. The area is 40. Find the dimensions."

Let width $= w$. Then $w(w + 3) = 40$ → $w^2 + 3w - 40 = 0$ → $(w + 8)(w - 5) = 0$

Width $= 5$ (reject $-8$), length $= 8$.`
    },
    {
      id: 'qe5-quiz1',
      type: 'multiple-choice' as const,
      content: '**Projectile & Area Problems** 🎯',
      exercise: {
        questions: [
          {
            question: 'A ball is launched upward with $h(t) = -16t^2 + 64t + 5$. What is the maximum height?',
            options: ['$69$ feet', '$64$ feet', '$5$ feet', '$80$ feet'],
            correctAnswer: 0,
            explanation: 'Vertex at $t = -64/(2 \\cdot (-16)) = 2$. $h(2) = -16(4) + 64(2) + 5 = -64 + 128 + 5 = 69$ feet.'
          },
          {
            question: 'A square garden has side length $x$. Adding 3 feet to the length and 2 feet to the width gives area 56 sq ft. What is $x$?',
            options: ['$5$', '$6$', '$4$', '$7$'],
            correctAnswer: 0,
            explanation: '$(x + 3)(x + 2) = 56$ → $x^2 + 5x + 6 = 56$ → $x^2 + 5x - 50 = 0$ → $(x + 10)(x - 5) = 0$ → $x = 5$.'
          },
          {
            question: 'When does the ball from $h(t) = -16t^2 + 48t$ hit the ground (after launch)?',
            options: ['$t = 3$ seconds', '$t = 4$ seconds', '$t = 1.5$ seconds', '$t = 6$ seconds'],
            correctAnswer: 0,
            explanation: '$-16t^2 + 48t = 0$ → $t(-16t + 48) = 0$ → $t = 0$ (launch) or $t = 3$ (landing). The answer is $3$ seconds.'
          }
        ]
      }
    },
    {
      id: 'qe5-text2',
      type: 'text' as const,
      content: `### Revenue/Profit Optimization

This is a common SAT word problem pattern that combines quadratics with real-world thinking.

### Worked Example 2

**A theater sells tickets at \\$20 each and sells 200 tickets. For each \\$2 price increase, 10 fewer tickets sell. What price maximizes revenue?**

| Step | Work |
|------|------|
| Let $x$ = number of \\$2 increases | Price: $20 + 2x$, Tickets: $200 - 10x$ |
| Revenue | $R = (20 + 2x)(200 - 10x)$ |
| Expand | $R = 4000 - 200x + 400x - 20x^2 = -20x^2 + 200x + 4000$ |
| Vertex | $x = -200/(2(-20)) = 5$ |
| Optimal price | $20 + 2(5) = 30$, i.e. \\$30 |
| Max revenue | $R = -20(25) + 200(5) + 4000 = 4500$, i.e. \\$4500 |

### Worked Example 3

**The sum of two numbers is 20. What is the maximum product?**

| Step | Work |
|------|------|
| Let one number be $x$ | Other number: $20 - x$ |
| Product | $P = x(20 - x) = -x^2 + 20x$ |
| Vertex | $x = -20/(2(-1)) = 10$ |
| Maximum product | $P = 10(10) = 100$ |

> **SAT Tip:** Optimization problems always lead to finding the vertex. Set up the quadratic, then use $x = -b/(2a)$.

### Worked Example 4 — Maximum Area for a Fixed Perimeter

**A rectangle has perimeter $40$. What is the greatest possible area?**

| Step | Work |
|------|------|
| Half the perimeter | The sides are $x$ and $20 - x$ |
| Area | $A = x(20 - x) = -x^2 + 20x$ |
| Vertex | $x = -20/(2(-1)) = 10$ |
| Greatest area | $10 \\times 10 = 100$ (a square) |

### Worked Example 5 — Whole-Number Inputs

**After $n$ price increases, revenue in dollars is $R(n) = -3n^2 + 20n + 500$, and $n$ must be a whole number. What is the greatest possible revenue?**

| Step | Work |
|------|------|
| Vertex | $n = \\frac{20}{6} \\approx 3.33$, not a whole number |
| Test both neighbors | $R(3) = -27 + 60 + 500 = 533$ and $R(4) = -48 + 80 + 500 = 532$ |
| Greatest revenue | $533$ dollars, at $n = 3$ |

> **SAT Tip:** The exact vertex value, about $533.33$, cannot happen and will be one of the choices. Test the whole number on each side of the vertex.

### Worked Example 6 — Working Backward From the Maximum Height

**A ball's height in feet is $h = -16t^2 + vt + 5$. Its maximum height is $69$ feet. When does it land?**

| Step | Work |
|------|------|
| Time of the peak | $t = \\frac{v}{32}$ |
| Height at the peak | $5 + \\frac{v^2}{64} = 69$ |
| Solve for $v$ | $v^2 = 4096$ → $v = 64$ |
| Landing | $-16t^2 + 64t + 5 = 0$ |
| Quadratic formula | $t = \\frac{64 + \\sqrt{4416}}{32} \\approx 4.08$ seconds |

> **SAT Tip:** Doubling the peak time gives $4.00$, which is only right for a ball that starts at ground level. This one starts $5$ feet up, so it falls a little longer.`
    },
    {
      id: 'qe5-quiz2',
      type: 'multiple-choice' as const,
      content: '**Optimization & Applications** 🎯',
      exercise: {
        questions: [
          {
            question: 'The sum of two positive numbers is 16. What is the maximum possible product?',
            options: ['$64$', '$60$', '$48$', '$128$'],
            correctAnswer: 0,
            explanation: '$P = x(16 - x) = -x^2 + 16x$. Max at $x = 8$: $P = 8(8) = 64$. Equal numbers give the maximum product.'
          },
          {
            question: 'A farmer has 100 feet of fencing to enclose a rectangular area against a barn (one side needs no fencing). What is the maximum area?',
            options: ['$1250$ sq ft', '$2500$ sq ft', '$625$ sq ft', '$1000$ sq ft'],
            correctAnswer: 0,
            explanation: 'Perimeter: $x + 2y = 100$ → $x = 100 - 2y$. Area $= xy = (100-2y)y = -2y^2 + 100y$. Max at $y = 25$: $A = 25(50) = 1250$.'
          },
          {
            question: 'A ball\'s height is $h(t) = -4.9t^2 + 19.6t + 2$. At what time does it reach max height?',
            options: ['$2$ seconds', '$4$ seconds', '$1$ second', '$3$ seconds'],
            correctAnswer: 0,
            explanation: '$t = -19.6/(2(-4.9)) = -19.6/(-9.8) = 2$ seconds.'
          }
        ]
      }
    },
    {
      id: 'qe5-dropdown',
      type: 'dropdown-select' as const,
      content: '**Identify the Approach** 🔍\n\nFor each word problem, select the key equation setup.',
      exercise: {
        dropdowns: [
          { label: '"When does a ball hit the ground?"', options: ['Set $h(t) = 0$', 'Find the vertex', 'Compute $h(0)$', 'Find the discriminant'] },
          { label: '"What is the maximum height?"', options: ['Set $h(t) = 0$', 'Find the vertex', 'Compute $h(0)$', 'Find the discriminant'] },
          { label: '"What is the initial height?"', options: ['Compute $h(0)$', 'Find the vertex', 'Set $h(t) = 0$', 'Find the discriminant'] },
          { label: '"What price maximizes revenue?"', options: ['Find the zeros of $R$', 'Find the vertex of $R$', 'Compute $R(0)$', 'Find the discriminant'] }
        ],
        correctAnswers: ['Set $h(t) = 0$', 'Find the vertex', 'Compute $h(0)$', 'Find the vertex of $R$'],
        hint1: '"Hits the ground" = height is 0.',
        hint2: '"Maximum" always means vertex for a downward parabola.',
        hint3: '"Initial" means time = 0.',
        explanation: 'Ground: set $h(t) = 0$ and solve for $t$. Max height: the vertex ($t = -b/(2a)$, then evaluate $h$). Initial height: $h(0)$. Max revenue: vertex of the revenue quadratic.'
      }
    },
    {
      id: 'qe5-text3',
      type: 'text' as const,
      content: `### Geometry Set-Ups

Name one unknown, write an area equation or the Pythagorean theorem, solve the quadratic, then turn the solution into what the question asks for.

### Worked Example 7 — Fencing Against a Wall

**A garden uses $80$ feet of fencing for three sides. A wall is the fourth side. The area is $750$ square feet. Find the possible dimensions.**

| Step | Work |
|------|------|
| Let $w$ = each side that meets the wall | Side along the wall: $80 - 2w$ |
| Area equation | $w(80 - 2w) = 750$ |
| Standard form | $2w^2 - 80w + 750 = 0$ → $w^2 - 40w + 375 = 0$ |
| Factor | $(w - 15)(w - 25) = 0$ |
| Two gardens | $w = 15$: $15$ by $50$. $w = 25$: $25$ by $30$ |

> **SAT Tip:** Both solutions are real gardens. Read which one the question wants, and which side of it.

### Worked Example 8 — A Border of Uniform Width

**A $6$-inch by $9$-inch photo has a frame of uniform width $x$ on all four sides. Photo and frame together cover $130$ square inches. Find the perimeter of the outer edge.**

| Step | Work |
|------|------|
| Outer dimensions | $(6 + 2x)$ by $(9 + 2x)$: the frame adds $x$ on BOTH ends |
| Area equation | $(6 + 2x)(9 + 2x) = 130$ |
| Standard form | $4x^2 + 30x + 54 = 130$ → $2x^2 + 15x - 38 = 0$ |
| Factor | $(2x + 19)(x - 2) = 0$ → $x = 2$ (reject $-9.5$) |
| Outer rectangle | $10$ by $13$ |
| Perimeter | $2(10 + 13) = 46$ inches |

### Worked Example 9 — Perimeter and Area Together

**A rectangle has perimeter $34$ and area $60$. How long is the longer side?**

| Step | Work |
|------|------|
| Half the perimeter | $\\ell + w = 17$, so $w = 17 - \\ell$ |
| Area | $\\ell(17 - \\ell) = 60$ |
| Standard form | $\\ell^2 - 17\\ell + 60 = 0$ |
| Factor | $(\\ell - 5)(\\ell - 12) = 0$ |
| Longer side | $12$ (the other side is $5$) |

### Worked Example 10 — A Right Triangle

**The hypotenuse of a right triangle is $1$ cm longer than the longer leg. The shorter leg is $9$ cm. Find the perimeter.**

| Step | Work |
|------|------|
| Name the sides | Longer leg $a$, hypotenuse $a + 1$ |
| Pythagorean theorem | $9^2 + a^2 = (a + 1)^2$ |
| Expand | $81 + a^2 = a^2 + 2a + 1$ |
| The $a^2$ terms cancel | $80 = 2a$ → $a = 40$ |
| Perimeter | $9 + 40 + 41 = 90$ cm |

> **SAT Tip:** $(a + 1)^2 = a^2 + 2a + 1$, never $a^2 + 1$. The longer leg ($40$) and the hypotenuse ($41$) will both be among the choices.

### The Last Step the Question Hides

| Your work gives you | The question may want |
|---------------------|-----------------------|
| The time of the peak | The height at the peak |
| The number of price increases | The new price, or the revenue |
| $x$ in hundreds of units | The number of units: multiply by $100$ |
| The lowest cost per mile | The cost of the whole trip: multiply by the miles |

**Example:** Profit is $P(x) = -3(x - 2)(x - 10)$, where $x$ is in hundreds of units. The vertex is midway between the zeros, at $x = 6$, so profit is greatest at $600$ units.`
    },
    {
      id: 'qe5-quiz3',
      type: 'multiple-choice' as const,
      content: '**Geometry Set-Ups** 🎯',
      exercise: {
        questions: [
          {
            question: 'A rectangular pen uses 40 feet of fencing for three sides, with a wall as the fourth side. Its area is 150 square feet. Which gives the possible lengths, in feet, of each side that meets the wall?',
            options: ['$5$ or $15$', '$10$ only', '$5$ only', '$7.5$ or $20$'],
            correctAnswer: 0,
            explanation: 'With $w$ for each side meeting the wall, $w(40 - 2w) = 150$, so $w^2 - 20w + 75 = 0$ and $(w - 5)(w - 15) = 0$. Both $5$ and $15$ give a real pen ($5$ by $30$, or $15$ by $10$).'
          },
          {
            question: 'A 4-inch by 6-inch picture has a frame of uniform width $x$ on all four sides. The picture and frame together cover 80 square inches. What is $x$, in inches?',
            options: ['$2$', '$7$', '$4$', '$1$'],
            correctAnswer: 0,
            explanation: '$(4 + 2x)(6 + 2x) = 80$ gives $4x^2 + 20x + 24 = 80$, so $x^2 + 5x - 14 = 0$ and $(x + 7)(x - 2) = 0$. The width is $2$; $-7$ is rejected.'
          },
          {
            question: 'Profit is $P(x) = -2(x - 1)(x - 9)$, where $x$ is the number of units made, in hundreds. How many units give the greatest profit?',
            options: ['$500$', '$5$', '$32$', '$900$'],
            correctAnswer: 0,
            explanation: 'The vertex is midway between the zeros $1$ and $9$, at $x = 5$. Since $x$ is in hundreds, that is $500$ units. $5$ forgets the units, and $32$ is the greatest profit $P(5)$.'
          }
        ]
      }
    },
    {
      id: 'qe5-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 5

| Problem Type | Setup | Key Step |
|-------------|-------|----------|
| Projectile | $h = -16t^2 + v_0t + h_0$ | Vertex for max, $h = 0$ for landing |
| Area | Length × Width = Area | Set up quadratic, reject negatives |
| Revenue | Price × Quantity | Both depend on same variable; vertex = max |
| Max product | $P = x(S - x)$ where $S$ = sum | Vertex gives equal values |
| Fence, border, right triangle | Name one unknown; area or Pythagorean equation | Keep both solutions until the wording picks one |
| Whole-number inputs | Find the vertex | Test the whole number on each side |

- Always re-read the question: "When?" ≠ "What height?"
- Reject negative solutions for time, length, width
- "Maximize" or "optimize" = find the vertex`
    }
  ]
};
