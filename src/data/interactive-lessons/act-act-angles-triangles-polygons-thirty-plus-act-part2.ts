export const lessonData = {
  topicSlug: 'act-angles-triangles-polygons-thirty-plus-act',
  sections: [
    {
      id: 'atpt2-special',
      type: 'text' as const,
      content: `# Angles, Triangles & Polygons: 30+

**Part 2 of 3 — Right-Triangle Chains**

Reminder: 45°-45°-90° sides are $x$, $x$, $x\\sqrt{2}$; 30°-60°-90° sides are $x$, $x\\sqrt{3}$, $2x$, with $x$ across from 30°.

### Find the short leg first

From any side of a 30°-60°-90° triangle, get the short leg, then build the others. From the long leg, divide by $\\sqrt{3}$: a long leg of 12 gives a short leg of $\\frac{12}{\\sqrt{3}} = 4\\sqrt{3}$.

### Equilateral triangles hide two 30°-60°-90° triangles

An altitude of an equilateral triangle cuts it into two 30°-60°-90° triangles. The altitude is the long leg, half a side is the short leg, and a full side is the hypotenuse.

**Worked example.** An equilateral triangle has an altitude of $6\\sqrt{3}$. Half a side is $\\frac{6\\sqrt{3}}{\\sqrt{3}} = 6$, so each side is 12 and the perimeter is 36.

**Traps.** Multiplying the altitude by $\\sqrt{3}$ instead of dividing. Stopping at half a side.

### Split a triangle with an altitude

When two angles of a triangle come from 30°, 45° and 60°, drop the altitude from the third vertex. It makes two special right triangles that share one leg, and that shared leg carries the length from one triangle to the other.

**Worked example.** In triangle ABC, angle A is 30°, angle C is 45° and $AB = 10$. Find BC.

- Drop altitude BD to AC. Triangle ABD is 30°-60°-90° with hypotenuse $AB = 10$.
- BD is across from the 30° angle at A, so it is the short leg: $BD = 5$.
- Triangle BDC is 45°-45°-90° with leg $BD = 5$, so $BC = 5\\sqrt{2}$.

**Trap.** Using one pattern for both triangles. Each triangle keeps its own pattern; only the shared leg crosses over. Check which angle each side is across from before you multiply or divide.`,
    },
    {
      id: 'atpt2-q1',
      type: 'quiz' as const,
      question: `A sail has the shape of an equilateral triangle, and its altitude is 15 feet long. What is the length of each side of the sail, in feet?`,
      options: [`$30\\sqrt{3}$`, `$30$`, `$10\\sqrt{3}$`, `$5\\sqrt{3}$`],
      correctAnswer: 2,
      explanation: `The altitude is the long leg of a 30°-60°-90° triangle, so half a side is $\\frac{15}{\\sqrt{3}} = 5\\sqrt{3}$ and a full side is $10\\sqrt{3}$, about 17.3. The value $5\\sqrt{3}$ stops at half a side. Multiplying by $\\sqrt{3}$ instead of dividing makes half a side $15\\sqrt{3}$ and a side $30\\sqrt{3}$, and 30 doubles the altitude as if it were the short leg.`,
    },
    {
      id: 'atpt2-q2',
      type: 'quiz' as const,
      question: `In triangle PQR, angle P measures 45° and angle R measures 60°. The altitude from Q meets side PR at point S, and $QS = 9$. What is the length of PR?`,
      options: [`$9 + 3\\sqrt{3}$`, `$18$`, `$9 + 9\\sqrt{2}$`, `$9 + 9\\sqrt{3}$`],
      correctAnswer: 0,
      explanation: `Triangle PQS is 45°-45°-90°, so $PS = QS = 9$. In triangle RQS, QS is across from the 60° angle at R, so it is the long leg and $SR = \\frac{9}{\\sqrt{3}} = 3\\sqrt{3}$; then $PR = 9 + 3\\sqrt{3}$. Multiplying by $\\sqrt{3}$ instead gives $9 + 9\\sqrt{3}$, which treats QS as the short leg. 18 makes both pieces 9, and $9 + 9\\sqrt{2}$ uses the 45°-45°-90° pattern on the wrong triangle.`,
    },
    {
      id: 'atpt2-variables',
      type: 'text' as const,
      content: `### A side described by another side

Let one unknown side be $x$, write every side in terms of $x$, and expand. The $x^2$ terms cancel, leaving a linear equation.

**Worked example.** One leg of a right triangle is 20, and the hypotenuse is 8 more than the other leg. Find the other leg.

- $x^2 + 20^2 = (x + 8)^2$, so $x^2 + 400 = x^2 + 16x + 64$.
- $16x = 336$, so $x = 21$. The sides are 20, 21 and 29.

**Trap.** Writing $(x + 8)^2$ as $x^2 + 64$. The middle term $16x$ is the whole solution, and dropping it leaves no answer at all.

### Same length, new position

A ladder, rope or cable keeps its length while its ends move. Solve one right triangle for "before" and one for "after", then subtract the side the question asks about.

**Worked example.** A 10-foot ladder leans against a wall with its base 2.8 feet out, so its top is $\\sqrt{100 - 7.84} = 9.6$ feet up. The top slides down to 8 feet. The base is now $\\sqrt{100 - 64} = 6$ feet out, so it moved $6 - 2.8 = 3.2$ feet, while the top moved only 1.6 feet.

**Variant.** A rope pulled in over a pulley at a fixed height: now the height is the leg that stays fixed, and the rope is a hypotenuse that shrinks. Find the horizontal distance before and after.

**Traps.** Assuming both ends move the same distance; they almost never do. Answering with the new distance instead of the change.`,
    },
    {
      id: 'atpt2-q3',
      type: 'quiz' as const,
      question: `A rectangular wooden panel is 12 inches tall. A straight brace runs from one corner of the panel to the opposite corner, and the brace is 4 inches longer than the panel is wide. How long is the brace, in inches?`,
      options: [`$13$`, `$16$`, `$12\\sqrt{2}$`, `$20$`],
      correctAnswer: 3,
      explanation: `Let the width be $x$, so $x^2 + 144 = (x + 4)^2 = x^2 + 8x + 16$, which gives $8x = 128$, $x = 16$, and a brace of 20 inches. The value 16 is the width, where the work stops one step early. $12\\sqrt{2}$ assumes the panel is a square, and 13 reaches for the 5-12-13 triple without checking that the brace is 4 more than the width.`,
    },
    {
      id: 'atpt2-q4',
      type: 'quiz' as const,
      question: `A rope runs in a straight line from the bow of a boat to a pulley on a dock, 16 feet above the water. At first, 65 feet of rope stretch from the pulley to the boat. The rope is pulled in until 20 feet stretch from the pulley to the boat. How many feet closer to the dock, horizontally, did the boat move?`,
      options: [`12`, `45`, `51`, `63`],
      correctAnswer: 2,
      explanation: `The 16-foot height is a fixed leg. At first the horizontal distance is $\\sqrt{65^2 - 16^2} = \\sqrt{3{,}969} = 63$ feet, and afterward it is $\\sqrt{400 - 256} = 12$ feet, so the boat moved $63 - 12 = 51$ feet. The value 45 is the change in rope length, which assumes the boat moves as far as the rope does. 63 and 12 are the starting and ending distances, not the change.`,
    },
  ],
}
