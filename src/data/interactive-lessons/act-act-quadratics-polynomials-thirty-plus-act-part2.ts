export const lessonData = {
  topicSlug: 'act-quadratics-polynomials-thirty-plus-act',
  sections: [
    {
      id: 'qdpt2-twists',
      type: 'text' as const,
      content: `# Quadratics & Polynomials: 30+

**Part 2 of 3 — Solving Twists and Root Relationships**

Reminder: get zero on one side, factor, and set each factor to zero; the quadratic formula handles the rest.

### Never divide by an expression with $x$ in it

Dividing both sides by $x$ or by $(x - 2)$ throws away the solution that makes that expression zero. Move everything to one side and factor out the common piece.

**Worked example.** What is the sum of all solutions of $x(x + 5) = 3(x + 5)$?

- Wrong route: divide by $(x + 5)$ to get $x = 3$, so the sum looks like 3.
- Right route: $x(x + 5) - 3(x + 5) = 0$, so $(x + 5)(x - 3) = 0$.
- The solutions are $-5$ and $3$, and the sum is $-2$.

The same loss happens in $x^2 = 7x$: dividing by $x$ keeps 7 and loses 0.

### Expand before you judge

$(x - 4)^2 = x + 2$ is a quadratic in disguise. Expand: $x^2 - 8x + 16 = x + 2$, so $x^2 - 9x + 14 = 0$ and $(x - 2)(x - 7) = 0$. Writing $(x - 4)^2$ as $x^2 + 16$ drops the $-8x$ and gives wrong roots.

### Two-stage word problems

The quadratic gives a width or a time, but the question asks for something built from it: a length, a perimeter, the area of a border.

A square garden has a path 2 meters wide on every side, and the garden and path together cover 144 square meters. What is the area of the garden alone?

$(s + 4)^2 = 144$, so $s + 4 = 12$ and $s = 8$. The garden is $8^2 = 64$ square meters. The path adds 2 to **each** end of a side, so the side grows by 4.

**Trap:** answering with $s$, or using $s + 2$, which gives a side of 10 and an area of 100.`
    },
    {
      id: 'qdpt2-q1',
      type: 'quiz' as const,
      question: `What is the sum of all solutions of $2x(x - 4) = 5(x - 4)$?`,
      options: [`2.5`, `4`, `6.5`, `9`],
      correctAnswer: 2,
      explanation: `Move everything to one side: $(x - 4)(2x - 5) = 0$, so $x = 4$ or $x = 2.5$, and the sum is 6.5. Dividing both sides by $(x - 4)$ loses the solution 4 and leaves 2.5. Solving $2x - 5 = 0$ as $x = 5$ gives a sum of 9, and 4 keeps only the root from $(x - 4)$.`
    },
    {
      id: 'qdpt2-q2',
      type: 'quiz' as const,
      question: `An 8-inch by 10-inch photo is surrounded by a frame of the same width $x$ inches on every side. The photo and frame together cover 168 square inches. What is the outer perimeter of the frame, in inches?`,
      options: [`52`, `36`, `26`, `2`],
      correctAnswer: 0,
      explanation: `$(8 + 2x)(10 + 2x) = 168$ expands to $4x^2 + 36x - 88 = 0$, or $x^2 + 9x - 22 = 0$, so $(x + 11)(x - 2) = 0$ and $x = 2$. The outer edges are 12 and 14 inches, so the perimeter is $2(12 + 14) = 52$. The choice 2 is the frame width, 26 adds the two outer edges without doubling, and 36 is the perimeter of the photo alone.`
    },
    {
      id: 'qdpt2-roots',
      type: 'text' as const,
      content: `### Discriminant conditions with a parameter

Turn the wording into a condition on $b^2 - 4ac$:

| Wording | Condition |
|---|---|
| two real solutions; crosses the $x$-axis twice | $b^2 - 4ac > 0$ |
| exactly one solution; touches the $x$-axis once | $b^2 - 4ac = 0$ |
| no real solutions; never meets the $x$-axis | $b^2 - 4ac < 0$ |

**Worked example.** For which values of $k$ does $2x^2 + 8x + k = 0$ have no real solutions?

$64 - 4(2)k < 0$, so $64 < 8k$ and $k > 8$.

**Traps:** leaving out $a$ gives $64 - 4k < 0$ and $k > 16$. Flipping the inequality to $k < 8$ answers the two-solution question instead. Test one value: $k = 10$ gives $64 - 80 < 0$, so there are no real solutions.

### Root relationships

For $ax^2 + bx + c = 0$ with solutions $r$ and $s$:

- $r + s = -\\frac{b}{a}$
- $rs = \\frac{c}{a}$

These answer questions about the solutions without finding them, and they give a missing solution in one step.

**Worked example.** One solution of $3x^2 + bx + 10 = 0$ is $x = 2$. What is the other solution?

The product is $\\frac{10}{3}$, so the other solution is $\\frac{10}{3} \\div 2 = \\frac{5}{3}$. Then $b$ follows from the sum: $2 + \\frac{5}{3} = \\frac{11}{3} = -\\frac{b}{3}$, so $b = -11$.

**Traps:** using $c$ as the product without dividing by $a$, which gives 5, and mixing up which formula carries the minus sign. The sum does; the product does not. If the product involves the unknown constant, use the sum instead.`
    },
    {
      id: 'qdpt2-q3',
      type: 'quiz' as const,
      question: `The graph of $y = 3x^2 - 6x + c$, where $c$ is a constant, never intersects the $x$-axis. Which of the following describes all possible values of $c$?`,
      options: [`$c > 9$`, `$c < 3$`, `$c = 3$`, `$c > 3$`],
      correctAnswer: 3,
      explanation: `Never meeting the $x$-axis means no real zeros: $(-6)^2 - 4(3)c < 0$, so $36 < 12c$ and $c > 3$. Leaving out $a$ gives $36 - 4c < 0$ and $c > 9$. The value $c = 3$ makes the discriminant zero, so the graph touches the axis once, and $c < 3$ gives two crossings.`
    },
    {
      id: 'qdpt2-q4',
      type: 'quiz' as const,
      question: `One solution of $4x^2 - 9x + c = 0$, where $c$ is a constant, is $x = 3$. What is the other solution?`,
      options: [`$-9$`, `$-\\frac{3}{4}$`, `$\\frac{3}{4}$`, `$6$`],
      correctAnswer: 1,
      explanation: `The solutions add to $-\\frac{b}{a} = \\frac{9}{4}$, so the other solution is $\\frac{9}{4} - 3 = -\\frac{3}{4}$ (and then $c = -9$). Using a sum of 9 without dividing by $a$ gives $9 - 3 = 6$, and subtracting in the wrong order gives $\\frac{3}{4}$. The choice $-9$ is the value of $c$, not a solution.`
    },
  ]
}
