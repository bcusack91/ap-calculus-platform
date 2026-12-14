export const actCircAreaPart1Data = {
  topicSlug: 'act-circles-area-volume-act',
  sections: [
    {
      id: 'cav1-area',
      type: 'text' as const,
      content: `# Circles, Area & Volume

**Part 1 of 3 — Perimeter, Area & Composite Figures**

The ACT gives no formula sheet. **Perimeter** is the distance around a figure (add the sides). **Area** is the space inside (square units).

### Area formulas to know

| Figure | Area |
|---|---|
| Rectangle | $lw$ |
| Parallelogram | $bh$ |
| Triangle | $\\frac{1}{2}bh$ |
| Trapezoid | $\\frac{1}{2}(b_1 + b_2)h$ |

**Height means perpendicular height**, never a slanted side. In a right triangle, the two legs are the base and the height.

**Example.** A trapezoid has parallel sides 9 and 15, slanted sides 5 and 5, and height 4. Area: $\\frac{1}{2}(9 + 15)(4) = 48$. The trap is using a slanted side, 5, as the height.

### Find the missing side first

Many questions give a perimeter or a diagonal and ask for the area.

**Worked example.** A rectangular garden has a perimeter of 70 feet and a length of 20 feet. What is its area?

1. $2(20) + 2w = 70$, so $2w = 30$ and $w = 15$.
2. Area $= 20 \\times 15 = 300$ square feet.

**Worked example.** A right triangle has hypotenuse 25 and one leg 7. What is its area? The other leg is $\\sqrt{25^2 - 7^2} = 24$, so the area is $\\frac{1}{2}(7)(24) = 84$. The hypotenuse is never the height.

### Units

Convert lengths **before** finding an area. One square foot is $12 \\times 12 = 144$ square inches, not 12.

**Example.** How many 6-inch square tiles cover a 9-foot by 12-foot floor? Each tile is 0.5 foot by 0.5 foot, or 0.25 square foot. The floor is 108 square feet, so it takes $108 \\div 0.25 = 432$ tiles.`,
    },
    {
      id: 'cav1-q1',
      type: 'quiz' as const,
      question: 'A parking space is shaped like a parallelogram. Two of its sides are 18 feet long, the other two are 10 feet long, and the perpendicular distance between the 18-foot sides is 8 feet. What is the area of the parking space, in square feet?',
      options: ['56', '72', '144', '180'],
      correctAnswer: 2,
      explanation: 'The area of a parallelogram is base times perpendicular height: $18 \\times 8 = 144$. Multiplying the two side lengths, $18 \\times 10 = 180$, uses a slanted side as the height. 72 halves the product as if the figure were a triangle, and 56 is the perimeter, $2(18 + 10)$.',
    },
    {
      id: 'cav1-q2',
      type: 'quiz' as const,
      question: 'A rectangular field has a diagonal of 50 meters and one side of 30 meters. What is the perimeter of the field, in meters?',
      options: ['70', '140', '160', '1,200'],
      correctAnswer: 1,
      explanation: 'The diagonal is the hypotenuse of a right triangle with the sides as legs, so the other side is $\\sqrt{50^2 - 30^2} = 40$. The perimeter is $2(30 + 40) = 140$. 70 adds one length and one width only, 160 uses the diagonal as a side, $2(30 + 50)$, and 1,200 is the area.',
    },
    {
      id: 'cav1-composite',
      type: 'text' as const,
      content: `### Composite figures: add or subtract

Break the shape into simple pieces. **Add** pieces that are joined and **subtract** holes. For a shaded region: shaded = whole − unshaded.

**Worked example.** A wall is a rectangle 16 feet wide and 9 feet tall, topped by a triangle with base 16 feet and height 6 feet. A 3-foot by 7-foot door is cut out of it. What area is left to paint?

1. Rectangle: $16 \\times 9 = 144$. Triangle: $\\frac{1}{2}(16)(6) = 48$.
2. Door: $3 \\times 7 = 21$.
3. $144 + 48 - 21 = 171$ square feet.

### Borders and walkways

A border of width $w$ on all sides adds $w$ at **both ends**, so each dimension grows by $2w$. Border area = outer rectangle − inner rectangle.

**Worked example.** A 20-foot by 30-foot pool has a deck 4 feet wide all the way around. What is the area of the deck?

1. Outer rectangle: 28 by 38, area 1,064.
2. Pool: 600. Deck: $1{,}064 - 600 = 464$ square feet.

**Trap:** adding 4 only once (24 by 34) gives 216. If the width is the unknown, backsolve: test each answer choice as the width.

### Perimeter of a composite figure

Trace only the **outside** edge. A side covered by an attached shape no longer counts.

**Example.** A 12-by-8 rectangle has a semicircle attached on one 8-unit side. The straight edges are $12 + 8 + 12 = 32$. The semicircle has radius 4, and half of a circumference $2\\pi r$ is $4\\pi$. Perimeter: $32 + 4\\pi$. Two semicircles of the same size make one full circle.

**L-shapes.** When every corner is a right angle, an L-shape has the same perimeter as the rectangle that encloses it, because the two sides of the notch match the two pieces removed. An L cut from a 10-by-7 rectangle has perimeter $2(10) + 2(7) = 34$ whatever the size of the notch.`,
    },
    {
      id: 'cav1-q3',
      type: 'quiz' as const,
      question: 'A rug that is 6 feet by 9 feet lies in the middle of a rectangular room, leaving a strip of bare floor 2 feet wide between the rug and the wall on every side. What is the area of the bare floor, in square feet?',
      options: ['130', '76', '60', '34'],
      correctAnswer: 1,
      explanation: 'The strip adds 2 feet at both ends of each dimension, so the room is 10 by 13, with area 130. Subtracting the rug, $130 - 54 = 76$. 130 is the whole room. 34 adds 2 feet only once to each dimension ($8 \\times 11 - 54$), and 60 multiplies the perimeter of the rug by 2, which misses the four corners.',
    },
    {
      id: 'cav1-q4',
      type: 'quiz' as const,
      question: 'A window is a rectangle 4 feet wide and 5 feet tall, topped by a semicircle whose diameter is the 4-foot top edge of the rectangle. What is the perimeter of the window, in feet?',
      options: ['$14 + 2\\pi$', '$14 + 4\\pi$', '$18 + 2\\pi$', '$18 + 4\\pi$'],
      correctAnswer: 0,
      explanation: 'The outside edge is the bottom and the two sides, $4 + 5 + 5 = 14$, plus half the circumference of a circle of radius 2, which is $2\\pi$. The choices with 18 count the top edge of the rectangle, which is covered by the semicircle. The choices with $4\\pi$ use the whole circle instead of half of it.',
    },
  ],
}
