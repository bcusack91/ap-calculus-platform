export const lessonData = {
  topicSlug: 'act-circles-area-volume-foundations-act',
  sections: [
    {
      id: 'cavf1-intro',
      type: 'text' as const,
      content: `# Circles, Area & Volume: Foundations

**Part 1 of 2 — Perimeter and Area of Flat Shapes**

**Perimeter** is the distance around a shape. Add up the lengths of all its sides. It is a length, so its units are plain units such as feet or meters. **Area** is the amount of flat space inside a shape. Its units are **square units**, such as square feet.

### Rectangles and squares

A rectangle has a **length** $l$ and a **width** $w$.

- Perimeter: $P = 2l + 2w$.
- Area: $A = l \\times w$.

A **square** has four equal sides of length $s$, so $P = 4s$ and $A = s^2$. A square with perimeter 20 has sides of 5 and area 25.

### Worked example 1

A rectangular rug has a perimeter of 30 feet and a width of 6 feet. What is its area?

- **Step 1.** The two widths use $2 \\times 6 = 12$ feet of the perimeter.
- **Step 2.** The two lengths share the rest: $30 - 12 = 18$, so one length is $18 \\div 2 = 9$ feet.
- **Step 3.** Area $= 9 \\times 6 = 54$ square feet.

### Triangles

Area of a triangle: $A = \\frac{1}{2}bh$. The **base** $b$ is a side. The **height** $h$ is the straight-up distance to that base, meeting it at a right angle (90°). A slanted side is not a height, even when its length is given. A triangle with a base of 10 and a height of 7 has area $\\frac{1}{2}(10)(7) = 35$. Without the $\\frac{1}{2}$ you get 70, the area of a whole rectangle.

### Trapezoids

A **trapezoid** has two parallel sides, called the bases $b_1$ and $b_2$. Add the bases, multiply by the height, then take half: $A = \\frac{1}{2}(b_1 + b_2)h$.

### Circles

The **radius** $r$ goes from the center to the edge. The **diameter** $d$ goes all the way across through the center, so $d = 2r$.

- **Circumference** (the distance around a circle): $C = 2\\pi r = \\pi d$.
- Area: $A = \\pi r^2$.

ACT answers often keep $\\pi$ in them, like $25\\pi$.

### Worked example 2

A circular rug has a circumference of $16\\pi$ feet. What is its area?

- **Step 1.** Set $2\\pi r = 16\\pi$. Divide both sides by $2\\pi$: $r = 8$.
- **Step 2.** Area $= \\pi r^2 = \\pi(8)^2 = 64\\pi$ square feet.

A wheel that turns once rolls forward one circumference. A wheel with a diameter of 20 inches rolls $\\pi(20) = 20\\pi$ inches each turn.

### The beginner trap

Using the diameter where the radius belongs. A circle with a diameter of 10 has a radius of 5, so its area is $\\pi(5)^2 = 25\\pi$, not $100\\pi$. Before you use any circle formula, ask "radius or diameter?"`
    },
    {
      id: 'cavf1-q1',
      type: 'quiz' as const,
      question: `A rectangular poster has a perimeter of 40 inches and a length of 12 inches. What is the area of the poster, in square inches?`,
      options: [`20`, `96`, `120`, `336`],
      correctAnswer: 1,
      explanation: `The two lengths use 24 inches, so the two widths share $40 - 24 = 16$, the width is 8, and the area is $12 \\times 8 = 96$. Forgetting to halve the 28 left after subtracting one length gives a width of 28 and an area of 336. The value 20 is half the perimeter (one length plus one width), and 120 uses $40 \\div 4 = 10$ as the width, as if the poster were a square.`
    },
    {
      id: 'cavf1-q2',
      type: 'quiz' as const,
      question: `A triangular pennant has a base of 12 inches and two slanted sides that are each 10 inches long. Its height, measured straight from the base to the opposite corner, is 8 inches. What is the area of the pennant, in square inches?`,
      options: [`96`, `60`, `48`, `40`],
      correctAnswer: 2,
      explanation: `Area is half the base times the perpendicular height: $\\frac{1}{2}(12)(8) = 48$. Leaving out the $\\frac{1}{2}$ gives 96. Using a 10-inch slanted side as the height gives $\\frac{1}{2}(12)(10) = 60$, and using it as the base gives $\\frac{1}{2}(10)(8) = 40$.`
    },
    {
      id: 'cavf1-q3',
      type: 'quiz' as const,
      question: `A wooden deck is shaped like a trapezoid. Its two parallel edges are 9 feet and 15 feet long, and the distance between them, measured at a right angle, is 6 feet. What is the area of the deck, in square feet?`,
      options: [`72`, `90`, `144`, `810`],
      correctAnswer: 0,
      explanation: `Add the parallel sides, multiply by the height and take half: $\\frac{1}{2}(9 + 15)(6) = 72$. Leaving out the $\\frac{1}{2}$ gives 144. Using only the longer edge as if the deck were a rectangle gives $15 \\times 6 = 90$, and multiplying all three numbers gives 810.`
    },
    {
      id: 'cavf1-q4',
      type: 'quiz' as const,
      question: `The face of a round wall clock has a diameter of 10 inches. What is the area of the clock face, in square inches?`,
      options: [`$100\\pi$`, `$25\\pi$`, `$20\\pi$`, `$10\\pi$`],
      correctAnswer: 1,
      explanation: `The radius is half the diameter, 5, so the area is $\\pi(5)^2 = 25\\pi$. Squaring the diameter instead of the radius gives $100\\pi$. The value $10\\pi$ is the circumference, and $20\\pi$ puts the diameter into $2\\pi r$ as if it were the radius.`
    },
    {
      id: 'cavf1-q5',
      type: 'quiz' as const,
      question: `A square tile has a perimeter of 28 centimeters. What is the area of the tile, in square centimeters?`,
      options: [`$7$`, `$28$`, `$49$`, `$196$`],
      correctAnswer: 2,
      explanation: `A square has 4 equal sides, so each side is $28 \\div 4 = 7$ centimeters, and the area is $7 \\times 7 = 49$. Stopping at the side gives 7. Dividing 28 by 2 gives a side of 14 and an area of 196, and 28 is the perimeter itself.`,
    },
    {
      id: 'cavf1-q6',
      type: 'quiz' as const,
      question: `A circular pond has a circumference of $18\\pi$ meters. What is the area of the pond, in square meters?`,
      options: [`$9\\pi$`, `$36\\pi$`, `$81\\pi$`, `$324\\pi$`],
      correctAnswer: 2,
      explanation: `Find the radius first: $2\\pi r = 18\\pi$, so $r = 9$. Then the area is $\\pi(9)^2 = 81\\pi$. Using 18 as the radius gives $324\\pi$. Forgetting to square gives $9\\pi$, and doubling the circumference gives $36\\pi$.`,
    },
    {
      id: 'cavf1-q7',
      type: 'quiz' as const,
      question: `A paint roller has a diameter of 30 millimeters. In one full turn it paints a strip of what length, in millimeters?`,
      options: [`$15\\pi$`, `$30\\pi$`, `$60\\pi$`, `$225\\pi$`],
      correctAnswer: 1,
      explanation: `In one turn the roller covers a length equal to its circumference, $\\pi d = 30\\pi$ millimeters. Using $2\\pi$ times the diameter gives $60\\pi$, and using $\\pi$ times the radius gives $15\\pi$. The value $225\\pi$ is the area of the round end, not the distance around it.`,
    },
  ]
}
