export const lessonData = {
  topicSlug: 'act-circles-area-volume-foundations-act',
  sections: [
    {
      id: 'cavf2-intro',
      type: 'text' as const,
      content: `# Circles, Area & Volume: Foundations

**Part 2 of 2 — Circle Angles, Circle Equations and Solids**

### Central and inscribed angles

An **arc** is a piece of a circle's edge. A **central angle** has its corner (its **vertex**) at the center of the circle. An **inscribed angle** has its vertex on the circle itself.

When the two angles open onto the same arc, the inscribed angle is **half** the central angle. A central angle of 80° and an inscribed angle on the same arc: the inscribed angle is $80 \\div 2 = 40°$. Going the other way, an inscribed angle of 35° means the central angle is $35 \\times 2 = 70°$.

### The equation of a circle

In the $(x, y)$ plane, a circle with center $(h, k)$ and radius $r$ has the equation

$(x - h)^2 + (y - k)^2 = r^2$

### Worked example 1

What are the center and radius of $(x - 3)^2 + (y + 5)^2 = 49$?

- **Step 1.** The form subtracts $h$, so $(x - 3)$ means $h = 3$.
- **Step 2.** $(y + 5)$ is the same as $(y - (-5))$, so $k = -5$. The sign inside the parentheses flips.
- **Step 3.** The right side is $r^2$, so $r = \\sqrt{49} = 7$.
- **Answer:** center $(3, -5)$, radius 7.

### Volume

**Volume** is the space inside a solid. Its units are **cubic units**, such as cubic feet.

- Box (a **rectangular prism**): $V = l \\times w \\times h$.
- **Cube** with edge $s$: $V = s^3$.
- **Cylinder** (a can shape): the base is a circle, so $V = \\pi r^2 h$. Find the base area, then multiply by the height.

### Worked example 2

A cylindrical tank has a radius of 2 meters and a height of 5 meters. What is its volume?

- **Step 1.** Base area: $\\pi r^2 = \\pi(2)^2 = 4\\pi$ square meters.
- **Step 2.** Multiply by the height: $4\\pi \\times 5 = 20\\pi$ cubic meters.

### Surface area

**Surface area** is the total area of all the outside faces. A box has 6 rectangular faces that come in 3 matching pairs. A box 5 by 3 by 2 has two faces of 15, two of 10 and two of 6, so its surface area is $30 + 20 + 12 = 62$ square units. A cube has 6 equal square faces, so its surface area is $6s^2$. A cube with an edge of 3 has surface area $6 \\times 9 = 54$ square units and volume $3^3 = 27$ cubic units.

### The beginner trap

Mixing up volume and surface area. Volume fills the inside: it multiplies three lengths and is in cubic units. Surface area covers the outside: it adds up the faces and is in square units. Read for "how much it holds" (volume) or "how much covers it" (surface area).`
    },
    {
      id: 'cavf2-q1',
      type: 'quiz' as const,
      question: `Points A and B lie on a circle with center O, and central angle AOB measures 140°. Point P also lies on the circle, on the larger arc from A to B. What is the measure of angle APB?`,
      options: [`70°`, `140°`, `220°`, `280°`],
      correctAnswer: 0,
      explanation: `Angle APB has its vertex on the circle and opens onto the same arc as the central angle, so it is half of it: $140 \\div 2 = 70°$. Making the two angles equal gives 140°, and doubling instead of halving gives 280°. The value 220° is the larger arc, $360 - 140$, which is not the arc the angle opens onto.`
    },
    {
      id: 'cavf2-q2',
      type: 'quiz' as const,
      question: `What are the center and radius of the circle $(x + 2)^2 + (y - 7)^2 = 36$?`,
      options: [
        `Center $(2, -7)$, radius $6$`,
        `Center $(-2, 7)$, radius $36$`,
        `Center $(-2, 7)$, radius $18$`,
        `Center $(-2, 7)$, radius $6$`,
      ],
      correctAnswer: 3,
      explanation: `$(x + 2)$ means $h = -2$ and $(y - 7)$ means $k = 7$, and the radius is $\\sqrt{36} = 6$. The center $(2, -7)$ copies the signs instead of flipping them. A radius of 36 treats $r^2$ as $r$, and 18 halves 36 instead of taking its square root.`
    },
    {
      id: 'cavf2-q3',
      type: 'quiz' as const,
      question: `A cylindrical rain barrel has a radius of 5 feet and a height of 4 feet. What is the volume of the barrel, in cubic feet?`,
      options: [`$20\\pi$`, `$40\\pi$`, `$80\\pi$`, `$100\\pi$`],
      correctAnswer: 3,
      explanation: `The base area is $\\pi(5)^2 = 25\\pi$, and multiplying by the height gives $25\\pi \\times 4 = 100\\pi$. Forgetting to square the radius gives $\\pi(5)(4) = 20\\pi$. The value $40\\pi$ is $2\\pi rh$, the area of the curved side, and $80\\pi$ squares the height instead of the radius.`
    },
    {
      id: 'cavf2-q4',
      type: 'quiz' as const,
      question: `A shipping box is 6 inches long, 4 inches wide, and 3 inches tall. How many cubic inches of space are inside the box?`,
      options: [`13`, `24`, `72`, `108`],
      correctAnswer: 2,
      explanation: `Volume multiplies all three dimensions: $6 \\times 4 \\times 3 = 72$ cubic inches. The value 24 is the area of the bottom, never multiplied by the height, and 13 adds the three dimensions. The value 108 is the surface area, $2(24) + 2(18) + 2(12)$, which covers the outside instead of filling the inside.`
    },
    {
      id: 'cavf2-q5',
      type: 'quiz' as const,
      question: `A gift box is a cube with edges of 5 inches. How many square inches of paper cover all of its faces exactly, with no overlap?`,
      options: [`$25$`, `$100$`, `$125$`, `$150$`],
      correctAnswer: 3,
      explanation: `Each face is a square with area $5 \\times 5 = 25$, and a cube has 6 faces, so the surface area is $6 \\times 25 = 150$. One face alone gives 25, and counting only the 4 sides gives 100. The value 125 is the volume, $5 \\times 5 \\times 5$.`,
    },
  ]
}
