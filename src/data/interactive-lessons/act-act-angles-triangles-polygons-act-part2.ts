export const actAngTriPart2Data = {
  topicSlug: 'act-angles-triangles-polygons-act',
  sections: [
    {
      id: 'atp2-pythagorean',
      type: 'text' as const,
      content: `# Angles, Triangles & Polygons

**Part 2 of 3 — Right Triangles**

### The Pythagorean theorem

In a right triangle, $a^2 + b^2 = c^2$. The legs $a$ and $b$ form the right angle. The **hypotenuse** $c$ is across from it and is the longest side.

**Worked example.** The legs are 8 and 15. Then $c^2 = 64 + 225 = 289$, so $c =$ **17**.

**Worked example.** The hypotenuse is 25 and one leg is 7. Now subtract: $b^2 = 625 - 49 = 576$, so $b =$ **24**.

> Trap: add the squares only when both given sides are legs. If one given side is the hypotenuse, subtract.

### Triples

Learn these whole-number right triangles: **3-4-5, 5-12-13, 8-15-17, 7-24-25**, and multiples such as 6-8-10 and 10-24-26.

To test three lengths, check $a^2 + b^2 = c^2$ with the longest as $c$. For 6, 8, 11: $36 + 64 = 100$, not 121, so no right triangle.

### Two triangles in one question

**Worked example.** A 13-foot ladder leans against a wall with its base 5 feet from the wall. The base is pulled out until it is 12 feet from the wall. How far does the top slide down? Before: 5-12-13, so the top is 12 feet up. After: the ladder is still 13 feet, so the top is 5 feet up. It slides $12 - 5 =$ **7 feet**.

Triangles can also be chained: legs 6 and 8 give a hypotenuse of 10. If that 10 and a side of 24 are the legs of a second right triangle, its hypotenuse is 26.

### A side described in words

**Worked example.** The shorter leg is 5, and the hypotenuse is 1 more than the longer leg. Let the longer leg be $x$: $x^2 + 25 = (x + 1)^2 = x^2 + 2x + 1$, so $2x = 24$ and $x =$ **12**. Or test the triples: 5-12-13 fits.`
    },
    {
      id: 'atp2-q1',
      type: 'quiz' as const,
      question: `A straight loading ramp is 17 feet long and rises 8 feet from level ground to a dock. What is the horizontal distance, in feet, covered by the ramp?`,
      options: [`$9$`, `$15$`, `$\\sqrt{353}$`, `$25$`],
      correctAnswer: 1,
      explanation: `The ramp is the hypotenuse, so subtract: $17^2 - 8^2 = 289 - 64 = 225$, and $\\sqrt{225} = 15$ (the 8-15-17 triple). $\\sqrt{353}$ adds the squares, which treats the ramp as a leg. 9 and 25 subtract or add the lengths without squaring.`
    },
    {
      id: 'atp2-q2',
      type: 'quiz' as const,
      question: `Tomas walks 6 blocks east, then 8 blocks north, then 9 more blocks east. How many blocks is he, in a straight line, from where he started?`,
      options: [`17`, `19`, `23`, `289`],
      correctAnswer: 0,
      explanation: `Combine the two eastward walks first: he ends 15 blocks east and 8 blocks north of the start. Then $15^2 + 8^2 = 225 + 64 = 289$, and $\\sqrt{289} = 17$. 289 forgets the square root. 19 finds the 6-8-10 distance and then adds 9 as if he kept walking in the same direction, and 23 is the total distance walked.`
    },
    {
      id: 'atp2-special',
      type: 'text' as const,
      content: `### The 45°-45°-90° triangle

Its sides are always in the pattern $x$, $x$, $x\\sqrt{2}$: two equal legs, and a hypotenuse of a leg times $\\sqrt{2}$. It is half of a square, so a square's diagonal is its side times $\\sqrt{2}$.

- Leg 6: the hypotenuse is $6\\sqrt{2}$.
- Hypotenuse 10: each leg is $\\frac{10}{\\sqrt{2}} = 5\\sqrt{2}$. Going backward, divide.

### The 30°-60°-90° triangle

Its sides are $x$, $x\\sqrt{3}$, $2x$, across from 30°, 60° and 90° in that order. **Find the short leg $x$ first**, then build the others.

**Worked example.** The hypotenuse is 16. The short leg is half: 8. The long leg is $8\\sqrt{3}$.

**Worked example.** The leg across from 60° is 12. The short leg is $\\frac{12}{\\sqrt{3}} = 4\\sqrt{3}$, and the hypotenuse is double that: $8\\sqrt{3}$.

> Trap: $\\sqrt{3}$ belongs to the leg across from 60°, never to the hypotenuse. The hypotenuse is exactly twice the short leg.

### Equilateral triangles

The altitude cuts an equilateral triangle into two 30°-60°-90° triangles. Half the side is the short leg, and the altitude is the long leg.

- Side 8: the short leg is 4, so the altitude is $4\\sqrt{3}$.
- Altitude 6: the short leg is $\\frac{6}{\\sqrt{3}} = 2\\sqrt{3}$, so the side is $4\\sqrt{3}$.

### Both patterns in one triangle

**Worked example.** In triangle ABC, angle A is 45° and angle C is 30°. The altitude from B meets side AC at D, and $BD = 4$. Find AC.

Triangle ABD is 45°-45°-90°, so $AD = BD = 4$. In triangle CBD, the side BD is across from the 30° angle, so it is the short leg and $DC = 4\\sqrt{3}$. Then $AC = 4 + 4\\sqrt{3}$.`
    },
    {
      id: 'atp2-q3',
      type: 'quiz' as const,
      question: `A 14-foot ladder leans against a vertical wall and makes a 60° angle with the level ground. How many feet above the ground is the top of the ladder?`,
      options: [`$7$`, `$7\\sqrt{2}$`, `$7\\sqrt{3}$`, `$14\\sqrt{3}$`],
      correctAnswer: 2,
      explanation: `The ladder is the hypotenuse of a 30°-60°-90° triangle, so the short leg is $14 \\div 2 = 7$. The height is across from the 60° angle, so it is the long leg, $7\\sqrt{3}$. 7 is the distance along the ground, the short leg. $14\\sqrt{3}$ multiplies the hypotenuse by $\\sqrt{3}$, which gives a height longer than the ladder.`
    },
    {
      id: 'atp2-q4',
      type: 'quiz' as const,
      question: `A road sign has the shape of an equilateral triangle with sides 10 inches long. What is the height of the sign, in inches?`,
      options: [`$5\\sqrt{2}$`, `$5\\sqrt{3}$`, `$10$`, `$10\\sqrt{3}$`],
      correctAnswer: 1,
      explanation: `The height splits the sign into two 30°-60°-90° triangles with hypotenuse 10 and short leg 5, so the height is $5\\sqrt{3}$, about 8.7 inches. $10\\sqrt{3}$ uses the whole side as the short leg. $5\\sqrt{2}$ uses the 45°-45°-90° pattern, and 10 assumes the height equals a side.`
    },
  ]
}
