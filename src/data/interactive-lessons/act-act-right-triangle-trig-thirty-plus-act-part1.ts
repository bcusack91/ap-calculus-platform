export const lessonData = {
  topicSlug: 'act-right-triangle-trig-thirty-plus-act',
  sections: [
    {
      id: 'rttt1-scale',
      type: 'text' as const,
      content: `# Right-Triangle Trigonometry: 30+

**Part 1 of 3 — Scaling a Ratio and Hidden Right Triangles**

Reminder: SOH-CAH-TOA, and opposite and adjacent depend on the angle you stand at.

### One ratio, one real length

A ratio gives the triangle's shape, not its size. Write the sides as multiples of $k$, finish the third side with the Pythagorean theorem, then use the one real length to find $k$. Every later quantity (area, perimeter, another ratio) comes from the scaled sides.

**Worked example.** In right triangle ABC, the right angle is at C, $\\tan B = \\frac{8}{15}$, and the hypotenuse AB is 51. What is the area of the triangle?

1. From B, the opposite leg AC is $8k$ and the adjacent leg BC is $15k$.
2. Hypotenuse: $\\sqrt{64 + 225}\\,k = 17k$, so $17k = 51$ and $k = 3$.
3. Legs: AC = 24 and BC = 45. Area $= \\frac{1}{2}(24)(45) = 540$.

**Traps that catch strong students.**
- Using the unscaled 8 and 15, which gives an area of 60.
- Matching the real length to the wrong letter. If 51 had been the leg BC, then $15k = 51$ and $k = 3.4$, a different triangle.
- Using the hypotenuse as a height. Only the two legs are perpendicular, so the area of a right triangle is always half the product of the legs.

**Shortcut.** Know the common triples: 3-4-5, 5-12-13, 8-15-17, 7-24-25, 9-40-41, 20-21-29. When a ratio's numbers belong to one, the third side is instant. A decimal ratio such as 0.6 is $\\frac{3}{5}$, a 3-4-5 shape.`,
    },
    {
      id: 'rttt1-q1',
      type: 'quiz' as const,
      question: `In right triangle PQR, the right angle is at R, $\\sin P = \\frac{9}{41}$, and leg QR is 27 units long. What is the area of triangle PQR, in square units?`,
      options: [`180`, `1,620`, `1,660.5`, `3,240`],
      correctAnswer: 1,
      explanation: `$\\sin P = \\frac{9}{41}$ makes QR, the side opposite P, equal to $9k$ and the hypotenuse PQ equal to $41k$, so the other leg PR is $40k$. Since QR = 27, $k = 3$ and PR = 120, so the area is $\\frac{1}{2}(27)(120) = 1{,}620$. 180 uses the unscaled 9 and 40, and 3,240 forgets the $\\frac{1}{2}$. 1,660.5 pairs QR with the hypotenuse, which is not perpendicular to it.`,
    },
    {
      id: 'rttt1-q2',
      type: 'quiz' as const,
      question: `In right triangle ABC, the right angle is at C, $\\cos A = 0.6$, and BC = 20. What is the perimeter of triangle ABC?`,
      options: [`12`, `35`, `60`, `80`],
      correctAnswer: 2,
      explanation: `$\\cos A = 0.6 = \\frac{3}{5}$ makes AC = $3k$ and AB = $5k$, so BC, the leg opposite A, is $4k$. Then $4k = 20$ gives $k = 5$ and sides 15, 20 and 25, for a perimeter of 60. 80 matches the 20 with the adjacent leg ($3k = 20$). 12 adds the unscaled 3, 4 and 5, and 35 adds only the two legs.`,
    },
    {
      id: 'rttt1-hidden',
      type: 'text' as const,
      content: `### Hidden right triangles

Many hard items show no right angle at all. Draw one in.

- **Isosceles triangle.** The height from the vertex between the equal sides meets the base at 90°, cuts the base in half, and cuts that vertex angle in half.
- **Rectangle.** A diagonal makes two right triangles. The sides of the rectangle are the legs, and the diagonal is the hypotenuse.
- **Rhombus.** The diagonals cross at 90° and cut each other in half.

**Worked example.** An isosceles triangle has two sides of length 12 with a 70° angle between them. How long is the base?

1. Draw the height from the 70° vertex. Each right triangle has hypotenuse 12 and a 35° angle at the top.
2. Half the base is across from the 35° angle: half base $= 12\\sin 35^\\circ$.
3. Base $= 24\\sin 35^\\circ \\approx 13.8$.

**Traps.** Stopping at half the base. Keeping the whole 70° inside a right triangle ($24\\sin 70^\\circ$). Using cosine for half the base: from the top vertex, half the base is opposite and the height is adjacent.

**Worked example 2.** A rectangle's diagonal is 10 and makes a 30° angle with the longer side. The sides are $10\\cos 30^\\circ \\approx 8.66$ and $10\\sin 30^\\circ = 5$. Area $\\approx 43.3$, and perimeter $= 20(\\sin 30^\\circ + \\cos 30^\\circ) \\approx 27.3$.

**Trap.** Treating the diagonal as a side. The 10 is the hypotenuse, so both sides come from multiplying 10 by a sine or a cosine. Check: each side must be shorter than the diagonal.`,
    },
    {
      id: 'rttt1-q3',
      type: 'quiz' as const,
      question: `A rectangular solar panel has a diagonal 30 inches long that makes a 34° angle with the longer edge of the panel. Which expression gives the area of the panel, in square inches?`,
      options: [`900 sin 34° cos 34°`, `450 sin 34° cos 34°`, `900 tan 34°`, `60(sin 34° + cos 34°)`],
      correctAnswer: 0,
      explanation: `The diagonal is the hypotenuse, so the longer edge is 30 cos 34° and the shorter edge is 30 sin 34°; their product is 900 sin 34° cos 34°. 450 sin 34° cos 34° is half of that, the area of one of the two triangles the diagonal makes. 60(sin 34° + cos 34°) is the perimeter, and 900 tan 34° treats the 30-inch diagonal as the longer edge.`,
    },
    {
      id: 'rttt1-q4',
      type: 'quiz' as const,
      question: `An isosceles triangle has a 40° angle between its two equal sides. The height drawn from that angle to the base is 15 centimeters. Which expression gives the length of the base, in centimeters?`,
      options: [`15 tan 20°`, `30 sin 20°`, `30 tan 40°`, `30 tan 20°`],
      correctAnswer: 3,
      explanation: `The height cuts the 40° angle into two 20° angles and cuts the base in half. In one right triangle the height, 15, is adjacent to the 20° angle and half the base is opposite, so half the base is 15 tan 20° and the base is 30 tan 20°. 15 tan 20° stops at half the base, and 30 tan 40° keeps the whole 40° angle in a right triangle. 30 sin 20° treats the height as the hypotenuse.`,
    },
  ],
}
