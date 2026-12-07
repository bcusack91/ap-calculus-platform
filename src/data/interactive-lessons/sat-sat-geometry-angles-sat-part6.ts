export const satGeometryPart6Data = {
  topicSlug: 'sat-geometry-angles-sat',
  sections: [
    {
      id: 'geo6-intro',
      type: 'text' as const,
      content: `# Coordinate Geometry

**Part 6 of 7 — Distance, Midpoint, and Equations of Lines/Circles**

### Distance Formula

$$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$$

This is just the Pythagorean theorem applied to the coordinate plane.

### Midpoint Formula

$$M = \\left(\\frac{x_1 + x_2}{2},\\, \\frac{y_1 + y_2}{2}\\right)$$

**Working backward:** if $M$ is the midpoint of $\\overline{AB}$, then $B = 2M - A$. With $M = (4, 1)$ and $A = (1, 5)$: $B = (8 - 1,\\, 2 - 5) = (7, -3)$.

Slope between two points is $\\frac{y_2 - y_1}{x_2 - x_1}$; the equations of lines, and parallel and perpendicular slopes, are taught in Lines: Slope, Equations & Parallel/Perpendicular.

### Equation of a Circle

Standard form: $(x - h)^2 + (y - k)^2 = r^2$

- Center: $(h, k)$
- Radius: $r$

**Example:** $(x - 3)^2 + (y + 2)^2 = 25$
- Center: $(3, -2)$ ← note: $y + 2$ means $k = -2$
- Radius: $\\sqrt{25} = 5$

### Converting General Form to Standard Form (Completing the Square)

$x^2 + y^2 - 6x + 4y - 12 = 0$

Group and complete the square:
$(x^2 - 6x + 9) + (y^2 + 4y + 4) = 12 + 9 + 4$
$(x - 3)^2 + (y + 2)^2 = 25$

### SAT Trap ⚠️

When reading circle equations, remember: $(x - h)^2$ means the center's x-coordinate is $+h$, and $(y + k)^2$ means the center's y-coordinate is $-k$. The signs flip!`
    },
    {
      id: 'geo6-quiz',
      type: 'multiple-choice' as const,
      content: '**Coordinate Geometry Practice** 🎯',
      exercise: {
        questions: [
          {
            question: 'What is the distance between $(1, 4)$ and $(7, 12)$?',
            options: ['$10$', '$8$', '$6\\sqrt{2}$', '$14$'],
            correctAnswer: 0,
            explanation: '$d = \\sqrt{(7-1)^2 + (12-4)^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10$.'
          },
          {
            question: 'What is the midpoint of the segment with endpoints $(-3, 8)$ and $(7, 2)$?',
            options: ['$(2, 5)$', '$(5, 3)$', '$(4, 10)$', '$(2, 3)$'],
            correctAnswer: 0,
            explanation: 'Average the coordinates: $\\left(\\frac{-3 + 7}{2}, \\frac{8 + 2}{2}\\right) = (2, 5)$. $(5, 3)$ halves the differences instead of the sums.'
          },
          {
            question: 'The equation $x^2 + y^2 + 8x - 6y = 0$ represents a circle. What is its center?',
            options: ['$(-4, 3)$', '$(4, -3)$', '$(8, -6)$', '$(-8, 6)$'],
            correctAnswer: 0,
            explanation: 'Complete the square: $(x^2 + 8x + 16) + (y^2 - 6y + 9) = 0 + 16 + 9$ → $(x+4)^2 + (y-3)^2 = 25$. Center: $(-4, 3)$.'
          }
        ]
      }
    },
    {
      id: 'geo6-text2',
      type: 'text' as const,
      content: `## Deep Dive: Coordinate Geometry Problem Solving

### Worked Example 1: Finding a Missing Vertex

| Step | Work |
|---|---|
| **Problem** | A rectangle has three vertices at $A(1, 1)$, $B(7, 1)$, $C(7, 5)$. Find vertex $D$. |
| **Strategy** | Opposite sides of a rectangle are equal and parallel. |
| **Reasoning** | $D$ has the same $x$ as $A$ and same $y$ as $C$: $D(1, 5)$. |
| **Verify** | $AB = 6$, $CD = 6$ ✓. $BC = 4$, $AD = 4$ ✓. |

### Worked Example 2: Is It a Right Triangle?

| Step | Work |
|---|---|
| **Problem** | Triangle with vertices $P(0, 0)$, $Q(4, 0)$, $R(0, 3)$. Is it a right triangle? |
| **Slopes** | $PQ$: slope $= 0$ (horizontal). $PR$: slope undefined (vertical). |
| **Check** | Horizontal ⊥ vertical → YES, right angle at $P$. |
| **Confirm with lengths** | $PQ = 4$, $PR = 3$, $QR = \\sqrt{16 + 9} = 5$. Since $3^2 + 4^2 = 5^2$, it's a 3-4-5 right triangle ✓ |

### Worked Example 3: An Unknown Coordinate

| Step | Work |
|---|---|
| **Problem** | $A$ is $(1, 2)$ and $B$ is $(k, 10)$ with $k > 1$. If $AB = 10$, find $k$. |
| **Distance formula** | $(k - 1)^2 + (10 - 2)^2 = 10^2$ |
| **Solve** | $(k - 1)^2 = 36$ → $k - 1 = \\pm 6$ |
| **Use the condition** | $k > 1$, so $k = 7$ |

**Equidistant points** work the same way: set the two distances equal. The point $(x, 0)$ equidistant from $(0, 4)$ and $(6, 2)$ satisfies $x^2 + 16 = (x - 6)^2 + 4$, so $x = 2$.

**A given distance along a line:** a slope of $\\frac{3}{4}$ means every $4$ units right and $3$ units up covers $5$ units of length. To go $15$ units from $(1, 2)$ along that line, move $12$ right and $9$ up: $(13, 11)$.

### Perpendicular Bisector Strategy

To find the perpendicular bisector of segment $\\overline{AB}$:
1. Find the **midpoint** of $AB$
2. Find the **slope** of $AB$
3. Take the **negative reciprocal** for the perpendicular slope
4. Write the line through the midpoint with that slope

**Example:** For $A(-1, 2)$ and $B(5, 6)$: midpoint $(2, 4)$, slope of $AB$ is $\\frac{2}{3}$, so the bisector has slope $-\\frac{3}{2}$: $y - 4 = -\\frac{3}{2}(x - 2)$. It crosses the $x$-axis where $y = 0$, at $x = \\frac{14}{3}$.`
    },
    {
      id: 'geo6-quiz2',
      type: 'multiple-choice' as const,
      content: '**Advanced Coordinate Geometry** 🎯',
      exercise: {
        questions: [
          {
            question: 'The midpoint of segment $\\overline{AB}$ is $(5, 3)$. If $A = (2, 7)$, what are the coordinates of $B$?',
            options: ['$(8, -1)$', '$(3.5, 5)$', '$(7, 10)$', '$(3, -1)$'],
            correctAnswer: 0,
            explanation: 'Midpoint: $\\left(\\frac{2 + x}{2}, \\frac{7 + y}{2}\\right) = (5, 3)$. So $\\frac{2+x}{2} = 5$ → $x = 8$; $\\frac{7+y}{2} = 3$ → $y = -1$. $B = (8, -1)$.'
          },
          {
            question: 'In the $xy$-plane, $A$ is the point $(2, 1)$ and $B$ is the point $(k, 13)$, where $k > 2$. If $AB = 13$, what is the value of $k$?',
            options: ['$7$', '$-3$', '$5$', '$15$'],
            correctAnswer: 0,
            explanation: '$(k - 2)^2 + (13 - 1)^2 = 13^2$ gives $(k - 2)^2 = 25$, so $k - 2 = \\pm 5$. Since $k > 2$, $k = 7$. $-3$ is the other root, and $5$ is $k - 2$.'
          },
          {
            question: 'The circle $(x + 1)^2 + (y - 4)^2 = 36$ passes through which of these points?',
            options: ['$(5, 4)$', '$(0, 0)$', '$(3, 3)$', '$(1, 4)$'],
            correctAnswer: 0,
            explanation: 'Center $(-1, 4)$, radius $= 6$. Check $(5, 4)$: $(5+1)^2 + (4-4)^2 = 36 + 0 = 36$ ✓. This point is exactly on the circle.'
          }
        ]
      }
    },
    {
      id: 'geo6-text3',
      type: 'text' as const,
      content: `## Circles in the Coordinate Plane: Hard Set-Ups

### Before You Complete the Square

If $x^2$ and $y^2$ have a coefficient, divide it out first: $3x^2 + 3y^2 - 18x + 12y - 9 = 0$ becomes $x^2 + y^2 - 6x + 4y - 3 = 0$, then $(x - 3)^2 + (y + 2)^2 = 16$. Center $(3, -2)$, radius $4$.

If the endpoints of a diameter are given, the center is their midpoint and the radius is half the distance between them.

### Inside, On or Outside?

Compare a point's distance $d$ from the center with $r$.

| Point | $d$ vs. $r$ | Shortest distance to the circle |
|---|---|---|
| Inside | $d < r$ | $r - d$ |
| On | $d = r$ | $0$ |
| Outside | $d > r$ | $d - r$ |

### Worked Example 4: Where a Circle Meets a Line

| Step | Work |
|---|---|
| **Problem** | How long is the chord that the circle $(x - 2)^2 + (y - 3)^2 = 25$ cuts on the $x$-axis? |
| **Set $y = 0$** | $(x - 2)^2 + 9 = 25$ → $(x - 2)^2 = 16$ |
| **Solve** | $x = -2$ or $x = 6$ |
| **Chord** | $6 - (-2) = 8$ |

For a horizontal line $y = c$, substitute $c$ for $y$ the same way. A horizontal line TOUCHES the circle (one point) only at $y = k + r$ or $y = k - r$.

### Worked Example 5: Tangent Lines

A tangent is perpendicular to the radius at the point where it touches.

| Step | Work |
|---|---|
| **Problem** | A circle has center $(1, 1)$ and passes through $(4, 5)$. Where does the tangent at $(4, 5)$ cross the $y$-axis? |
| **Slope of the radius** | $\\frac{5 - 1}{4 - 1} = \\frac{4}{3}$ |
| **Slope of the tangent** | $-\\frac{3}{4}$ |
| **Tangent line** | $y - 5 = -\\frac{3}{4}(x - 4)$ → $y = -\\frac{3}{4}x + 8$, so it crosses at $y = 8$ |

### Distance From a Point to a Line

The distance from $(x_0, y_0)$ to the line $Ax + By + C = 0$ is

$$\\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}$$

**Example:** From $(5, 6)$ to $3x + 4y - 12 = 0$: $\\frac{|15 + 24 - 12|}{5} = 5.4$. This is the length of an altitude of a triangle, the shortest path from a point to a road, and the test for tangency: a line is tangent to a circle exactly when its distance from the center equals $r$. The closest point itself is where the perpendicular through the point meets the line.

### Two Circles That Touch

Circles tangent to each other touch on the line joining their centers. For centers $(0, 0)$ with $r = 2$ and $(9, 12)$ with $r = 13$, the centers are $15$ apart, and the contact point is $\\frac{2}{15}$ of the way from the first center: $(1.2, 1.6)$.`
    },
    {
      id: 'geo6-quiz3',
      type: 'multiple-choice' as const,
      content: '**Circles: Hard Set-Ups** 🎯',
      exercise: {
        questions: [
          {
            question: 'In the $xy$-plane, the circle $(x - 1)^2 + (y + 2)^2 = 13$ crosses the $x$-axis at two points. What is the distance between those two points?',
            options: ['$6$', '$3$', '$9$', '$2\\sqrt{13}$'],
            correctAnswer: 0,
            explanation: 'Set $y = 0$: $(x - 1)^2 + 4 = 13$, so $(x - 1)^2 = 9$ and $x = -2$ or $x = 4$. The distance is $6$. $2\\sqrt{13}$ is the diameter.'
          },
          {
            question: 'A circle has center $(2, 3)$ and passes through the point $(5, 7)$. What is the slope of the line tangent to the circle at $(5, 7)$?',
            options: ['$-\\frac{3}{4}$', '$\\frac{4}{3}$', '$\\frac{3}{4}$', '$-\\frac{4}{3}$'],
            correctAnswer: 0,
            explanation: 'The radius to $(5, 7)$ has slope $\\frac{7 - 3}{5 - 2} = \\frac{4}{3}$. The tangent is perpendicular to it: $-\\frac{3}{4}$.'
          },
          {
            question: 'What is the distance from the point $(4, 3)$ to the line $3x - 4y = 25$?',
            options: ['$5$', '$25$', '$1$', '$7$'],
            correctAnswer: 0,
            explanation: 'Write the line as $3x - 4y - 25 = 0$: $\\frac{|3(4) - 4(3) - 25|}{\\sqrt{9 + 16}} = \\frac{25}{5} = 5$. $25$ forgets to divide by $\\sqrt{A^2 + B^2}$.'
          }
        ]
      }
    },
    {
      id: 'geo6-dropdown',
      type: 'dropdown-select' as const,
      content: '**Coordinate Geometry Quick Checks** — Select the correct answer.',
      exercise: {
        dropdowns: [
          'Midpoint of (0, 0) and (8, 6) → [(4, 3)|(4, 6)|(8, 3)|(3, 4)]',
          'Slope of line perpendicular to slope 4 → [-1/4|1/4|-4|4]',
          'Circle $(x - 2)^{2}$ + $(y + 5)^{2}$ = 49, center = [(2, -5)|(-2, 5)|(2, 5)|(-2, -5)]',
          'Distance from (0, 0) to (5, 12) = [13|17|7|$\\sqrt{17}$]'
        ],
        correctAnswers: ['(4, 3)', '-1/4', '(2, -5)', '13'],
        hint1: 'Midpoint: average the x\'s and average the y\'s.',
        hint2: 'Perpendicular slope = negative reciprocal.',
        hint3: 'In $(x - h)^{2}$, the center coordinate is +h. In $(y + 5)^{2}$, think $(y - (-5))^{2}$.',
        explanation: 'Midpoint: ((0+8)/2, (0+6)/2) = (4,3). Perpendicular to 4: -1/4. Circle center: (2, -5) since (y+5) = (y-(-5)). Distance: $\\sqrt{25+144}$ = $\\sqrt{169}$ = 13 (5-12-13 triple).'
      }
    },
    {
      id: 'geo6-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Coordinate Geometry

| Tool | Formula | Key Fact |
|---|---|---|
| Distance | $\\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}$ | Same as Pythagorean theorem |
| Midpoint | $\\left(\\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2}\\right)$ | Average the coordinates |
| Slope | $\\frac{y_2-y_1}{x_2-x_1}$ | Rise over run |
| Circle (standard) | $(x-h)^2 + (y-k)^2 = r^2$ | Signs flip for center |
| Tangent line | Slope $= -\\frac{1}{\\text{slope of radius}}$ | Perpendicular to the radius |
| Point to line | $\\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}$ | Equals $r$ for a tangent line |

**SAT Strategy**
- **Know your Pythagorean triples** — saves time on distance problems.
- **Completing the square** converts general form circles to standard form.
- Watch the **sign flip** in circle equations: $(x + 3)^2$ means center $x = -3$.`
    }
  ]
};