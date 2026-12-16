export const lessonData = {
  topicSlug: 'act-angles-triangles-polygons-foundations-act',
  sections: [
    {
      id: 'atpf2-sides',
      type: 'text' as const,
      content: `# Angles, Triangles & Polygons: Foundations

**Part 2 of 2 — Side Lengths**

### Can three sides make a triangle?

The **triangle inequality** says any two sides must add to more than the third side. The short rule: the third side must be **bigger than the difference** and **smaller than the sum** of the other two.

Sides 4 and 10: the difference is 6 and the sum is 14. The third side is between 6 and 14. Exactly 6 or exactly 14 fails, because the three sides would lie flat.

### Right triangles

A **right triangle** has one 90° angle. The two sides that make that corner are the **legs**. The side across from the corner is the **hypotenuse**. It is always the longest side.

The **Pythagorean theorem**: $a^2 + b^2 = c^2$, where $a$ and $b$ are the legs and $c$ is the hypotenuse.

**Worked example 1.** The legs are 6 and 8. Find the hypotenuse.

**Step 1.** Square each leg: $6^2 = 36$ and $8^2 = 64$.

**Step 2.** Add: $36 + 64 = 100$. So $c^2 = 100$.

**Step 3.** Take the square root: $c = 10$.

**Worked example 2.** The hypotenuse is 13 and one leg is 5. Find the other leg.

**Step 1.** Square both: $13^2 = 169$ and $5^2 = 25$.

**Step 2.** The hypotenuse is given, so subtract: $169 - 25 = 144$.

**Step 3.** Take the square root: the leg is 12.

Sets that work, called **triples**: 3-4-5, 5-12-13, 8-15-17, and their multiples such as 6-8-10.

### Two special right triangles

- **45°-45°-90°**: the legs are equal, and the hypotenuse is a leg times $\\sqrt{2}$. Leg 5 gives a hypotenuse of $5\\sqrt{2}$.
- **30°-60°-90°**: call the short leg $x$ (it is across from 30°). The long leg is $x\\sqrt{3}$ and the hypotenuse is $2x$. A hypotenuse of 12 gives a short leg of 6 and a long leg of $6\\sqrt{3}$.

### Similar triangles

**Similar** triangles have the same shape but a different size. Every side is multiplied by the same number, the **scale factor**. Objects standing in sunlight at the same moment make similar triangles with their shadows.

**Worked example 3.** A 3-foot stick casts a 2-foot shadow. At the same time, a flagpole casts a 16-foot shadow. How tall is the flagpole?

**Step 1.** Compare the shadows: $16 \\div 2 = 8$. The flagpole's triangle is 8 times as big.

**Step 2.** Multiply the height: $3 \\times 8 = 24$ feet.

### The beginner's trap

Adding the squares every time. First find the hypotenuse, across from the right angle. If the hypotenuse is one of the given sides, subtract instead.`,
    },
    {
      id: 'atpf2-q1',
      type: 'quiz' as const,
      question: `Two sides of a triangle are 5 inches and 11 inches long. Which of the following could be the length, in inches, of the third side?`,
      options: [`4`, `6`, `13`, `16`],
      correctAnswer: 2,
      explanation: `The third side must be greater than $11 - 5 = 6$ and less than $11 + 5 = 16$, and only 13 fits. A side of 6 or 16 sits exactly on an endpoint, so the three sides would lie flat instead of making a triangle. A side of 4 is too short, since $4 + 5 = 9$ is less than 11.`,
    },
    {
      id: 'atpf2-q2',
      type: 'quiz' as const,
      question: `A rectangular TV screen is 40 inches wide, and its diagonal is 50 inches long. How tall is the screen, in inches?`,
      options: [`$30$`, `$10\\sqrt{41}$`, `$90$`, `$900$`],
      correctAnswer: 0,
      explanation: `The diagonal is the hypotenuse of a right triangle with the width and height as legs, so subtract: $50^2 - 40^2 = 2{,}500 - 1{,}600 = 900$, and $\\sqrt{900} = 30$. The value 900 forgets the square root. Adding the squares gives $\\sqrt{4{,}100} = 10\\sqrt{41}$, which treats the diagonal as a leg, and 90 adds the lengths without squaring.`,
    },
    {
      id: 'atpf2-q3',
      type: 'quiz' as const,
      question: `In a 30°-60°-90° triangle, the shortest side is 8 centimeters long. What is the length of the hypotenuse, in centimeters?`,
      options: [`$4$`, `$8\\sqrt{2}$`, `$8\\sqrt{3}$`, `$16$`],
      correctAnswer: 3,
      explanation: `The sides follow the pattern $x$, $x\\sqrt{3}$, $2x$, and the shortest side is $x = 8$, so the hypotenuse is $2 \\times 8 = 16$. The value $8\\sqrt{3}$ is the longer leg, not the hypotenuse. $8\\sqrt{2}$ uses the 45°-45°-90° pattern, and 4 halves the short leg instead of doubling it.`,
    },
    {
      id: 'atpf2-q4',
      type: 'quiz' as const,
      question: `At the same time of day, a 2-meter signpost casts a 3-meter shadow and a nearby barn casts a 27-meter shadow. Both stand straight up on level ground. How tall is the barn, in meters?`,
      options: [`18`, `26`, `40.5`, `54`],
      correctAnswer: 0,
      explanation: `The barn's shadow is $27 \\div 3 = 9$ times the signpost's shadow, so the barn is $2 \\times 9 = 18$ meters tall. Flipping the comparison, $27 \\times \\frac{3}{2}$, gives 40.5. Taking away the 1-meter difference, $27 - 1$, gives 26, which adds instead of multiplying, and 54 multiplies $2 \\times 27$ without dividing by 3.`,
    },
    {
      id: 'atpf2-q5',
      type: 'quiz' as const,
      question: `The legs of a right triangle are 5 inches and 12 inches long. What is the length of the hypotenuse, in inches?`,
      options: [`$7$`, `$13$`, `$17$`, `$169$`],
      correctAnswer: 1,
      explanation: `Square the legs, add, and take the square root: $25 + 144 = 169$, and $\\sqrt{169} = 13$. Adding the legs gives 17, and subtracting them gives 7. Stopping before the square root gives 169.`,
    },
    {
      id: 'atpf2-q6',
      type: 'quiz' as const,
      question: `A square tile with sides of 4 centimeters is cut along a diagonal into two 45°-45°-90° triangles. How long is the cut, in centimeters?`,
      options: [`$4$`, `$4\\sqrt{2}$`, `$4\\sqrt{3}$`, `$8$`],
      correctAnswer: 1,
      explanation: `In a 45°-45°-90° triangle the hypotenuse is a leg times $\\sqrt{2}$, so it is $4\\sqrt{2}$, about 5.7. The factor $\\sqrt{3}$ and the doubling that gives 8 both belong to a 30°-60°-90° triangle. The hypotenuse is always longer than a leg, so it cannot be 4.`,
    },
  ],
}
