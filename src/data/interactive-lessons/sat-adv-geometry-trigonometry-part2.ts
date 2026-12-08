export const lessonData = {
  topicSlug: 'sat-geometry-trigonometry-advanced',
  sections: [
    {
      id: 'geot-adv-p2-areas',
      type: 'text' as const,
      content: `# Geometry & Trigonometry: Traps & Speed

**Part 2 of 3 — Areas From Coordinates, and the Wrong Answers Waiting for You**

Hard coordinate items rarely end at the area. They end at a cost, a count or an altitude, and the area is planted among the options. The fastest route to the area depends on whether the figure has a horizontal or vertical side.

### Speed: Box It, Then Subtract

No horizontal or vertical side? Draw the smallest upright rectangle around the figure and subtract the right triangles in its corners. Their legs are differences of coordinates.

**A stage floor has corners $(0, 3)$, $(5, 0)$, $(9, 4)$, $(2, 7)$, in order, in meters. Varnish costs $4$ dollars per square meter. Find the cost.**

| Step | Work |
|------|------|
| Box | $x$ from $0$ to $9$, $y$ from $0$ to $7$: area $63$ |
| Four corner triangles | $\\frac{1}{2}(5)(3) + \\frac{1}{2}(4)(4) + \\frac{1}{2}(7)(3) + \\frac{1}{2}(2)(4) = 30$ |
| Floor | $63 - 30 = 33$ square meters |
| Cost | $33 \\times 4 = 132$ dollars |

**Planted:** $33$ (the area, one step early), $252$ (the whole box), and $12$ (corner triangles not halved).

### Speed: An Altitude From Coordinates

**A triangle has vertices $A(1, 2)$, $B(13, 7)$, and $C(5, 10)$. Find the altitude from $C$ to $\\overline{AB}$.**

Do not write the equation of line $AB$. Get the area from the box, then use $\\overline{AB}$ as the base.

| Step | Work |
|------|------|
| Box | $12$ by $8$: area $96$ |
| Corner triangles | $\\frac{1}{2}(12)(5) + \\frac{1}{2}(8)(3) + \\frac{1}{2}(4)(8) = 58$ |
| Triangle | $96 - 58 = 38$ |
| Base | $AB = \\sqrt{12^{2} + 5^{2}} = 13$ |
| Altitude | $38 = \\frac{1}{2}(13)h$, so $h = \\frac{76}{13} \\approx 5.85$ |

**Planted:** $2.92$ (area over base, not doubled), $38$ (the area), and $13$ (the base).

### Speed: Parallelograms

**With a horizontal side.** Corners $(2, 1)$, $(10, 1)$, $(13, 6)$, $(5, 6)$: the base is $8$ and the height is the gap between $y = 1$ and $y = 6$, so the area is $8 \\times 5 = 40$. The slanted side, $\\sqrt{34}$, is not the height.

**With no such side.** $E(0, 1)$, $F(5, 3)$, $G(7, 8)$ are three vertices, in order, of parallelogram $EFGH$. Opposite sides match, so $H = E + (G - F) = (2, 6)$. The sides from $E$ move $(5, 2)$ and $(2, 5)$. A parallelogram on moves $(a, b)$ and $(c, d)$ has area $|ad - bc|$: here $|5 \\cdot 5 - 2 \\cdot 2| = 21$.

**Planted:** $10.5$ (the triangle on the same three points), $29$ (the product of the two side lengths, right only for a rectangle), and $49$ (the box).

### Speed: Trapezoids, Then Count

**A lot has corners $(0, 0)$, $(10, 0)$, $(10, 4)$, and $(0, 9)$, in meters.** Two sides are vertical, so it is a trapezoid lying on its side: parallel sides $9$ and $4$, distance between them $10$. Area $= \\frac{9 + 4}{2}(10) = 65$ square meters.

The last step is a count, and the wording sets the rounding.

- **How many whole $12$-square-meter panels fit, by area?** $65 \\div 12 \\approx 5.4$, so $5$. Round down.
- **How many $12$-square-meter rolls are needed to cover it?** $6$. Round up.
- **How many square tiles $0.5$ m on a side cover it exactly?** Each tile is $0.25$ square meters, so $65 \\div 0.25 = 260$. Planted: $130$, from dividing by the side length, and $65$.`
    },
    {
      id: 'geot-adv-p2-q1',
      type: 'quiz' as const,
      question: `A garden bed is the quadrilateral with corners $(0, 0)$, $(12, 0)$, $(12, 5)$, and $(0, 11)$, where each unit is $1$ foot. One bag of mulch covers $15$ square feet. What is the least number of whole bags needed to cover the entire bed?`,
      options: ['$6$', '$7$', '$9$', '$96$'],
      correctAnswer: 1,
      explanation: `The bed is a trapezoid with parallel vertical sides $11$ and $5$ that are $12$ apart, so its area is $\\frac{11 + 5}{2}(12) = 96$ square feet. Then $96 \\div 15 = 6.4$, and covering the whole bed takes $7$ bags. $6$ rounds down, which leaves part of the bed bare, and $96$ is the area. $9$ comes from the full $12$ by $11$ rectangle, $132 \\div 15 = 8.8$.`
    },
    {
      id: 'geot-adv-p2-q2',
      type: 'quiz' as const,
      question: `A triangle has vertices $A(-2, -1)$, $B(6, 5)$, and $C(1, 7)$. What is the length of the altitude drawn from $C$ to side $\\overline{AB}$?`,
      options: ['$4.60$', '$5.75$', '$10.00$', '$23.00$'],
      correctAnswer: 0,
      explanation: `Box the triangle: $x$ from $-2$ to $6$ and $y$ from $-1$ to $7$, an $8$ by $8$ square of area $64$. The corner triangles have areas $\\frac{1}{2}(8)(6) = 24$, $\\frac{1}{2}(5)(2) = 5$, and $\\frac{1}{2}(3)(8) = 12$, so the triangle's area is $64 - 41 = 23$. With base $AB = \\sqrt{8^{2} + 6^{2}} = 10$, $23 = \\frac{1}{2}(10)h$ gives $h = 4.6$. $23.00$ is the area and $10.00$ is the base. $5.75$ is the vertical distance from $C$ down to line $AB$, which is not perpendicular to it.`
    },
    {
      id: 'geot-adv-p2-traps',
      type: 'text' as const,
      content: `### Trap: The Triangle Lines Make With an Axis

**The lines $y = 3x - 1$ and $y = -x + 7$ meet at $P$ and cross the $y$-axis at $A$ and $B$. Find the area of triangle $ABP$.**

$3x - 1 = -x + 7$ gives $P = (2, 5)$. The intercepts are $A(0, -1)$ and $B(0, 7)$, so the base lies on the $y$-axis and has length $8$. The height is the distance from $P$ to that axis, its $x$-coordinate: $2$. Area $= \\frac{1}{2}(8)(2) = 8$.

**Planted:** $20$ (using the $y$-coordinate $5$ as the height) and $16$ (no half).

**One line and both axes.** The line through $(3, 0)$ parallel to $y = 2x - 7$ is $y = 2x - 6$. Its intercepts are $3$ and $-6$, so the triangle has legs $3$ and $6$ and area $9$.

### Trap: Which Corner Is the Right Angle?

**Three vertices of a rectangle are $(1, 1)$, $(5, 3)$, and $(4, 5)$. Find its perimeter.**

Two of the three segments are sides and one is a diagonal. Slopes decide: from $(5, 3)$ the slope to $(1, 1)$ is $\\frac{1}{2}$ and the slope to $(4, 5)$ is $-2$. Negative reciprocals, so the right angle is at $(5, 3)$. The sides are $\\sqrt{4^{2} + 2^{2}} = \\sqrt{20}$ and $\\sqrt{1^{2} + 2^{2}} = \\sqrt{5}$, and the perimeter is $2(\\sqrt{20} + \\sqrt{5}) \\approx 13.4$.

**Planted:** $11.7$ (the perimeter of the triangle formed by the three points, which includes the diagonal $5$), $6.7$ (two sides, not four), and $10$ (the area).

### Trap: A Price per Meter, and a Number You Do Not Need

**A pen has corners $(0, 0)$, $(9, 0)$, $(9, 4)$, $(6, 8)$, $(0, 8)$, in order, in meters. Fencing costs $20$ dollars per meter. Find the cost.** "Per meter" means perimeter. The sides are $9$, $4$, $\\sqrt{3^{2} + 4^{2}} = 5$, $6$, $8$: $32$ m, so $640$ dollars. Planted: $32$, and $1320$, the area $66$ priced.

**Triangle $ABC$ has vertices $A(0, 0)$, $B(5, 0)$, $C(k, 12)$, with $k < 0$ and $AC = 13$. Find its area.** The base is on the $x$-axis, so the height is $12$ wherever $C$ sits: area $\\frac{1}{2}(5)(12) = 30$. $AC = 13$ fixes $k = -5$ and the area never uses it. Planted: $32.5$, with $13$ as the height.`
    },
    {
      id: 'geot-adv-p2-q3',
      type: 'quiz' as const,
      question: `In the $xy$-plane, the lines $y = x + 2$ and $y = -2x + 8$ intersect at point $P$ and cross the $x$-axis at points $A$ and $B$, respectively. What is the area of triangle $ABP$?`,
      options: ['$4$', '$6$', '$12$', '$24$'],
      correctAnswer: 2,
      explanation: `$x + 2 = -2x + 8$ gives $x = 2$ and $y = 4$, so $P = (2, 4)$. The $x$-intercepts are $A(-2, 0)$ and $B(4, 0)$, so the base is $6$ and the height is the $y$-coordinate of $P$, which is $4$. The area is $\\frac{1}{2}(6)(4) = 12$. $24$ leaves out the half. $6$ is the triangle the lines make with the $y$-axis (base $8 - 2$, height $2$), and $4$ takes the base as $4 - 2$, losing the sign of $-2$.`
    },
    {
      id: 'geot-adv-p2-q4',
      type: 'quiz' as const,
      question: `In the $xy$-plane, three vertices of a rectangle are $(1, 2)$, $(7, 5)$, and $(9, 1)$. What is the area of the rectangle?`,
      options: ['$11.2$', '$15$', '$22.4$', '$30$'],
      correctAnswer: 3,
      explanation: `From $(7, 5)$, the slope to $(1, 2)$ is $\\frac{1}{2}$ and the slope to $(9, 1)$ is $-2$, so the right angle is at $(7, 5)$. The sides are $\\sqrt{6^{2} + 3^{2}} = \\sqrt{45}$ and $\\sqrt{2^{2} + 4^{2}} = \\sqrt{20}$, and the area is $\\sqrt{45 \\cdot 20} = \\sqrt{900} = 30$. $15$ is the area of the triangle formed by the three given points, half the rectangle. $22.4$ is the perimeter and $11.2$ is the sum of two adjacent sides.`
    }
  ]
}
