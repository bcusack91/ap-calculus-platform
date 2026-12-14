export const lessonData = {
  topicSlug: 'act-circles-area-volume-thirty-plus-act',
  sections: [
    {
      id: 'cavt2-tangent',
      type: 'text' as const,
      content: `# Circles, Area & Volume: 30+

**Part 2 of 3 — Tangents, Segments and Circle Equations**

Reminder: a sector's area and an arc's length are the central angle's fraction of $\\pi r^2$ and $2\\pi r$.

### Tangent lines make right triangles

A radius drawn to the point of tangency is perpendicular to the tangent. So an outside point P, the point of tangency T and the center O form a right triangle with the right angle at T and hypotenuse PO. Two more facts finish most items:

- Two tangent segments from the same outside point are equal in length.
- Along line PO, the nearest point of the circle is $PO - r$ from P, and the farthest is $PO + r$.

**Worked example.** A circle has radius 5, and tangent segment PT = 12. How far is P from the nearest point of the circle?

- $PO = \\sqrt{5^2 + 12^2} = 13$.
- The nearest point is one radius closer than the center: $13 - 5 = 8$.

Trap: subtracting the radius from the tangent ($12 - 5 = 7$). The tangent does not point at the center.

### Segments: sector minus triangle

The region between a chord and its arc is a **segment**. Its area is the sector minus the triangle formed by the two radii and the chord.

- 90° central angle: the triangle is right with both legs $r$, area $\\frac{r^2}{2}$.
- 60° central angle: the triangle is equilateral with side $r$, area $\\frac{\\sqrt{3}}{4}r^2$.

**Worked example.** Radius 10, central angle 90°. The sector is $\\frac{1}{4}(100\\pi) = 25\\pi$, the triangle is $\\frac{1}{2}(10)(10) = 50$, and the segment is $25\\pi - 50$.

Trap: using the right-triangle formula for a 60° sector. Check the angle before choosing the triangle.`
    },
    {
      id: 'cavt2-q1',
      type: 'quiz' as const,
      question: `Point P lies outside a circle with center O and a radius of 9. Segment PT is tangent to the circle at point T, and PT = 40. What is the greatest distance from P to any point on the circle?`,
      options: [`32`, `41`, `49`, `50`],
      correctAnswer: 3,
      explanation: `Radius OT is perpendicular to PT, so $PO = \\sqrt{9^2 + 40^2} = 41$, and the farthest point lies on line PO one radius beyond O: $41 + 9 = 50$. The value 41 is the distance to the center, and 32 is the distance to the nearest point. Adding the radius to the tangent length gives 49, but the tangent does not point at the center.`
    },
    {
      id: 'cavt2-q2',
      type: 'quiz' as const,
      question: `A circle with center O has a radius of 6. Points A and B lie on the circle, and central angle AOB measures 60°. What is the area of the region bounded by chord AB and the shorter arc from A to B?`,
      options: [`$6\\pi - 9\\sqrt{3}$`, `$6\\pi - 18$`, `$6\\pi - 18\\sqrt{3}$`, `$36\\pi - 9\\sqrt{3}$`],
      correctAnswer: 0,
      explanation: `The sector is $\\frac{60}{360}(36\\pi) = 6\\pi$, and triangle AOB is equilateral with side 6, area $\\frac{\\sqrt{3}}{4}(36) = 9\\sqrt{3}$, so the region is $6\\pi - 9\\sqrt{3}$. Subtracting 18 uses the right-triangle formula $\\frac{r^2}{2}$, which fits only a 90° angle. Subtracting $18\\sqrt{3}$ forgets the $\\frac{1}{2}$ in base times height, and starting from $36\\pi$ uses the whole circle.`
    },
    {
      id: 'cavt2-equations',
      type: 'text' as const,
      content: `### Completing the square, the hard versions

Reminder: for $x^2 + bx$, add $\\left(\\frac{b}{2}\\right)^2$ to both sides. Three twists appear on the hardest items.

1. **A leading coefficient.** If $x^2$ and $y^2$ both have coefficient 3, divide every term by 3 first.
2. **An unknown constant.** Complete the square with the constant left as a letter, then set the right side equal to $r^2$.
3. **A different target.** The question asks for the diameter, area or circumference, so finish the chain.

**Worked example 1.** The circle $x^2 + y^2 - 10x + 2y + c = 0$ has a diameter of 12. What is $c$?

- Move $c$: $x^2 - 10x + y^2 + 2y = -c$.
- Add 25 and 1 to both sides: $(x - 5)^2 + (y + 1)^2 = 26 - c$.
- The radius is 6, so $26 - c = 36$ and $c = -10$.

Trap: setting $26 - c$ equal to 12 (the diameter) or 6 (the radius). The right side is always $r^2$.

**Worked example 2.** What is the circumference of $3x^2 + 3y^2 + 18x - 12y - 9 = 0$?

- Divide by 3: $x^2 + y^2 + 6x - 4y - 3 = 0$.
- Complete both squares: $(x + 3)^2 + (y - 2)^2 = 3 + 9 + 4 = 16$.
- $r = 4$, so the circumference is $8\\pi$.

Trap: skipping the division. Then $\\left(\\frac{18}{2}\\right)^2 = 81$ and $\\left(\\frac{12}{2}\\right)^2 = 36$ get added, and the radius comes out far too large.

Sanity check: the right side must be positive. If completing the square leaves 0, the graph is a single point; if it leaves a negative number, there is no graph at all, so a choice that makes $r^2$ negative is wrong.`
    },
    {
      id: 'cavt2-q3',
      type: 'quiz' as const,
      question: `What is the area of the circle $2x^2 + 2y^2 - 8x + 12y - 24 = 0$ in the standard $(x, y)$ coordinate plane?`,
      options: [`$10\\pi$`, `$12\\pi$`, `$25\\pi$`, `$76\\pi$`],
      correctAnswer: 2,
      explanation: `Dividing by 2 gives $x^2 + y^2 - 4x + 6y - 12 = 0$, and completing the squares gives $(x - 2)^2 + (y + 3)^2 = 12 + 4 + 9 = 25$, so the area is $25\\pi$. Completing the square without dividing by 2 first gives $24 + 16 + 36 = 76$. Reading 12 as $r^2$ skips completing the square, and $10\\pi$ is the circumference.`
    },
    {
      id: 'cavt2-q4',
      type: 'quiz' as const,
      question: `In the standard $(x, y)$ coordinate plane, the graph of $x^2 + y^2 + 8x - 6y = k$ is a circle with a diameter of 14. What is the value of $k$?`,
      options: [`$-11$`, `$24$`, `$74$`, `$171$`],
      correctAnswer: 1,
      explanation: `Adding 16 and 9 to both sides gives $(x + 4)^2 + (y - 3)^2 = k + 25$, and the radius is 7, so $k + 25 = 49$ and $k = 24$. Setting $k + 25$ equal to the diameter gives $-11$, and squaring the diameter gives $196 - 25 = 171$. Adding 25 to 49 instead of subtracting gives 74.`
    }
  ]
}
