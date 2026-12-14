export const actCircAreaPart2Data = {
  topicSlug: 'act-circles-area-volume-act',
  sections: [
    {
      id: 'cav2-measure',
      type: 'text' as const,
      content: `# Circles, Area & Volume

**Part 2 of 3 — Circles: Arcs, Sectors, Chords & Tangents**

### Circumference and area

$$C = 2\\pi r = \\pi d \\qquad A = \\pi r^2$$

Whatever you are given, **find the radius first**. Square the radius, never the diameter.

**Worked example.** A circular rug has a circumference of $14\\pi$ feet. What is its area?

1. $2\\pi r = 14\\pi$, so $r = 7$.
2. $A = \\pi(7)^2 = 49\\pi$ square feet.

**Trap:** squaring 14 gives $196\\pi$.

### Arcs and sectors: a fraction of the circle

A **central angle** has its vertex at the center. An **arc** is the piece of the circle it cuts off, and a **sector** is the pie slice. An angle of $\\theta$ degrees takes $\\frac{\\theta}{360}$ of the circle.

$$\\text{arc length} = \\frac{\\theta}{360} \\cdot 2\\pi r \\qquad \\text{sector area} = \\frac{\\theta}{360} \\cdot \\pi r^2$$

**Worked example.** A circle has radius 9 and a central angle of 80°. The fraction is $\\frac{80}{360} = \\frac{2}{9}$. Arc length: $\\frac{2}{9}(18\\pi) = 4\\pi$. Sector area: $\\frac{2}{9}(81\\pi) = 18\\pi$.

**Working backward.** An arc of length $5\\pi$ in a circle of radius 10 (circumference $20\\pi$) is $\\frac{1}{4}$ of the circle, so its central angle is 90°.

**Trap:** mixing the two up. An arc is a length (use the circumference). A sector is a region (use the area).

### Circles with squares and triangles

- Circle **inside** a square, touching all four sides: diameter = side of the square.
- Square **inside** a circle, corners on the circle: the diagonal of the square, $s\\sqrt{2}$, is the diameter.

**Example.** The region between a chord and its arc is a sector minus a triangle. With radius 4 and a 90° central angle: $\\frac{1}{4}(16\\pi) - \\frac{1}{2}(4)(4) = 4\\pi - 8$.`,
    },
    {
      id: 'cav2-q1',
      type: 'quiz' as const,
      question: 'The surface of a circular pond has an area of $81\\pi$ square meters. A fence is built along the edge of the pond. What is the length of the fence, in meters?',
      options: ['$162\\pi$', '$81\\pi$', '$18\\pi$', '$9\\pi$'],
      correctAnswer: 2,
      explanation: 'From $\\pi r^2 = 81\\pi$, the radius is 9, so the circumference is $2\\pi(9) = 18\\pi$. $9\\pi$ leaves out the 2 in $2\\pi r$. $162\\pi$ uses 81 as the radius, skipping the square root, and $81\\pi$ repeats the area.',
    },
    {
      id: 'cav2-q2',
      type: 'quiz' as const,
      question: 'A round pie with a diameter of 12 inches is cut from the center into equal slices, each with a central angle of 40°. What is the area of the top of one slice, in square inches?',
      options: ['$4\\pi$', '$8\\pi$', '$16\\pi$', '$36\\pi$'],
      correctAnswer: 0,
      explanation: 'The radius is 6, so the whole pie is $36\\pi$, and one slice is $\\frac{40}{360} = \\frac{1}{9}$ of it: $4\\pi$. $16\\pi$ uses the diameter 12 as the radius. $8\\pi$ applies the fraction to $2\\pi r^2$, a mix of the two circle formulas, and $36\\pi$ is the whole pie.',
    },
    {
      id: 'cav2-angles',
      type: 'text' as const,
      content: `### Central and inscribed angles

An arc has the same degree measure as its central angle. An **inscribed angle** has its vertex **on** the circle, and it is **half** the arc it cuts off (half the central angle on the same arc). An inscribed angle of 35° cuts off a 70° arc.

**Diameter rule.** An inscribed angle that cuts off a semicircle is 90°. So a triangle with all three corners on the circle and one side a diameter is a **right triangle**, with the diameter as hypotenuse.

**Worked example.** A triangle has its corners on a circle of radius 13. One side is a diameter and another side is 10. The diameter is 26, so the third side is $\\sqrt{26^2 - 10^2} = 24$.

### Chords

A **chord** joins two points of the circle. A line from the center perpendicular to a chord cuts the chord **in half**. Draw a radius to one end of the chord to make a right triangle:

$$(\\text{half chord})^2 + (\\text{distance from center})^2 = r^2$$

**Worked example.** A circle has radius 17 and a chord of length 30. How far is the chord from the center?

1. Half the chord is 15.
2. $\\sqrt{17^2 - 15^2} = \\sqrt{64} = 8$.

### Tangents

A **tangent** touches the circle at one point and is **perpendicular to the radius** at that point. That gives a right triangle: the legs are the radius and the tangent segment, and the hypotenuse runs from the outside point to the center.

**Worked example.** From point P, a tangent segment of length 12 touches a circle of radius 5 at T. How far is P from the nearest point of the circle?

1. $PO = \\sqrt{12^2 + 5^2} = 13$.
2. The nearest point is on segment PO, one radius from O: $13 - 5 = 8$.`,
    },
    {
      id: 'cav2-q3',
      type: 'quiz' as const,
      question: 'Points P, Q and R lie on a circle with center O, and R lies on the larger arc from P to Q. Inscribed angle PRQ measures 48°. What is the measure of central angle POQ?',
      options: ['24°', '48°', '96°', '132°'],
      correctAnswer: 2,
      explanation: 'An inscribed angle is half the central angle on the same arc, so the central angle is $2 \\times 48 = 96°$. 24° halves when it should double, and 48° treats the two angles as equal. 132° is $180 - 48$, a supplement that has no role here.',
    },
    {
      id: 'cav2-q4',
      type: 'quiz' as const,
      question: 'A circular tabletop has a radius of 25 inches. A carpenter makes one straight cut across it, and the cut passes 7 inches from the center at its closest point. What is the length of the cut, in inches?',
      options: ['14', '24', '36', '48'],
      correctAnswer: 3,
      explanation: 'The cut is a chord. Half of it is a leg of a right triangle with hypotenuse 25 and other leg 7: $\\sqrt{25^2 - 7^2} = 24$, so the whole cut is 48. 24 stops at half the chord. 36 is $2(25 - 7)$, which subtracts lengths without the Pythagorean theorem, and 14 doubles the 7.',
    },
  ],
}
