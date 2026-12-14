export const lessonData = {
  topicSlug: 'act-circles-area-volume-thirty-plus-act',
  sections: [
    {
      id: 'cavt1-composite',
      type: 'text' as const,
      content: `# Circles, Area & Volume: 30+

**Part 1 of 3 — Composite Figures and Polygons in Circles**

Reminder: perimeter adds boundary edges; a composite area is the whole minus the cut-out pieces. The hard items hide which edges are on the boundary and which pieces sit in the corners.

### Notches and the perimeter shortcut

When every corner is a right angle, slide each edge outward. A notch cut from a **corner** (an L shape) or a staircase slides back onto the outer rectangle exactly, so the perimeter equals the full rectangle's, whatever the notch size. A slot cut from the **middle** of a side is different: its bottom replaces the removed edge, but its two depth edges are extra.

**Worked example.** A 30-by-18 rectangle has a slot 4 wide and 6 deep cut from the middle of a 30 side. The full rectangle's perimeter is $2(30 + 18) = 96$. Add the two depth edges: $96 + 2(6) = 108$.

Trap: answering "cannot be determined" for a corner notch, or adding only one depth edge for a middle slot.

### Borders of unknown width

A uniform border of width $x$ adds $x$ to **both ends** of each dimension, so an $a$-by-$b$ rectangle becomes $(a + 2x)$ by $(b + 2x)$.

**Worked example.** A 10-by-6 garden is surrounded by a path of equal width, and garden plus path covers 140 square feet. Then $(10 + 2x)(6 + 2x) = 140$, which simplifies to $x^2 + 8x - 20 = 0$, or $(x + 10)(x - 2) = 0$. The width is 2 feet. Backsolving is faster: $x = 2$ gives $14 \\times 10 = 140$.

Trap: dividing the path's area, 80, by the garden's perimeter, 32. That ignores the four corner squares and gives 2.5, slightly too high. A sign slip in the factoring can also turn the negative root into a positive answer; a length must pass the check.`
    },
    {
      id: 'cavt1-q1',
      type: 'quiz' as const,
      question: `A rectangular sheet of metal measures 20 centimeters by 12 centimeters. A rectangular slot 3 centimeters wide and 5 centimeters deep is cut into the middle of one of the 20-centimeter edges. What is the perimeter of the remaining sheet, in centimeters?`,
      options: [`64`, `67`, `69`, `74`],
      correctAnswer: 3,
      explanation: `The slot's bottom edge replaces the 3 centimeters cut away, and its two 5-centimeter sides are new boundary, so the perimeter is $2(20 + 12) + 2(5) = 74$. The value 64 applies the corner-notch shortcut to a slot in the middle of an edge. Adding one depth edge gives 69, and adding the slot's 3-centimeter bottom as new length gives 67.`
    },
    {
      id: 'cavt1-q2',
      type: 'quiz' as const,
      question: `A 12-inch by 8-inch painting is surrounded by a frame of the same width on all four sides. The area of the frame alone equals the area of the painting. What is the width of the frame, in inches?`,
      options: [`2`, `2.4`, `4`, `12`],
      correctAnswer: 0,
      explanation: `Painting plus frame covers $2 \\times 96 = 192$, so $(12 + 2x)(8 + 2x) = 192$, which simplifies to $x^2 + 10x - 24 = 0$ and $(x + 12)(x - 2) = 0$, giving $x = 2$ (check: $16 \\times 12 = 192$). Adding the width only once to each dimension, $(12 + x)(8 + x) = 192$, gives 4. Dividing the frame's 96 square inches by the painting's perimeter, 40, gives 2.4 and misses the corners, and 12 comes from a sign slip in the factoring.`
    },
    {
      id: 'cavt1-inscribed',
      type: 'text' as const,
      content: `### Polygons inside circles

Two facts power these items.

- **A diameter makes a right angle.** If a triangle's vertices are on a circle and one side is a diameter, the angle opposite that side is 90°, and the diameter is the hypotenuse.
- **An inscribed square's diagonal is a diameter.** A square of side $s$ has diagonal $s\\sqrt{2}$. Shortcut: the square's area is $\\frac{d^2}{2}$, where $d$ is the diagonal (the circle's diameter).

A circle inscribed in a square is the reverse case: the circle touches all four sides, so its diameter equals the side. With both drawn, the outer square's area is exactly twice the inner square's.

**Worked example 1.** Triangle ABC has all three vertices on a circle of radius 6.5, and side AC passes through the center. If AB = 5, what is the area of triangle ABC?

- AC is a diameter, 13, so angle B is 90° and AC is the hypotenuse.
- $BC = \\sqrt{13^2 - 5^2} = 12$.
- The legs are the base and height: $\\frac{1}{2}(5)(12) = 30$.

Trap: using the diameter as a height. It is the hypotenuse, not perpendicular to either leg.

**Worked example 2.** A circle has a circumference of $20\\pi$. What is the area of the square inscribed in it?

- $d = 20$, so the area is $\\frac{20^2}{2} = 200$.
- Check: the side is $\\frac{20}{\\sqrt{2}} = 10\\sqrt{2}$, and $(10\\sqrt{2})^2 = 200$.

Trap: taking the diameter as the side gives 400. That is the square drawn around the circle, not inside it.`
    },
    {
      id: 'cavt1-q3',
      type: 'quiz' as const,
      question: `Points D, E, and F lie on a circle with a radius of 13, and segment DF passes through the center of the circle. If DE = 10, what is the area of triangle DEF?`,
      options: [`65`, `120`, `130`, `240`],
      correctAnswer: 1,
      explanation: `DF is a diameter, 26, so angle E is 90° and $EF = \\sqrt{26^2 - 10^2} = 24$; the area is $\\frac{1}{2}(10)(24) = 120$. Leaving out the $\\frac{1}{2}$ gives 240. Using the diameter as a height gives $\\frac{1}{2}(10)(26) = 130$, and using the radius as a height gives 65.`
    },
    {
      id: 'cavt1-q4',
      type: 'quiz' as const,
      question: `A circle has an area of $72\\pi$ square units. A square is inscribed in the circle, with all four of its vertices on the circle. What is the area of the square, in square units?`,
      options: [`576`, `288`, `144`, `72`],
      correctAnswer: 2,
      explanation: `From $\\pi r^2 = 72\\pi$, $r^2 = 72$, so $d^2 = 4(72) = 288$ and the square's area is $\\frac{288}{2} = 144$. Using the diameter as the side gives 288, the square around the circle. Using the radius as the side gives 72, and multiplying the diameter by $\\sqrt{2}$ to get the side gives 576.`
    }
  ]
}
