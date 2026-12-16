export const lessonData = {
  topicSlug: 'act-angles-triangles-polygons-foundations-act',
  sections: [
    {
      id: 'atpf1-angles',
      type: 'text' as const,
      content: `# Angles, Triangles & Polygons: Foundations

**Part 1 of 2 — Angles**

### What an angle is

An **angle** is the opening between two lines that meet. We measure it in **degrees** (°). A square corner is 90°. A straight line is 180°.

### Pairs of angles

- **Supplementary** angles add to 180°. Two angles side by side on a straight line are supplementary.
- **Complementary** angles add to 90°.
- **Vertical** angles sit across from each other where two lines cross. They are equal.

**Worked example 1.** Two angles are supplementary. One is 20° larger than the other. Find the larger angle.

**Step 1.** Call the smaller angle $x$. The larger angle is $x + 20$.

**Step 2.** They add to 180: $x + x + 20 = 180$.

**Step 3.** Combine: $2x + 20 = 180$. Subtract 20: $2x = 160$. Divide by 2: $x = 80$.

**Step 4.** The larger angle is $80 + 20 = 100^\\circ$. Check: $80 + 100 = 180$.

### Parallel lines

**Parallel** lines never meet, like the two rails of a train track. A line that crosses them is a **transversal**. It makes angles of only two sizes, a small one and a big one. **Alternate interior** angles sit between the parallel lines, on opposite sides of the transversal. They are equal.

**Worked example 2.** Alternate interior angles measure $(3x + 10)^\\circ$ and $(x + 50)^\\circ$. Find $x$.

**Step 1.** They are equal: $3x + 10 = x + 50$.

**Step 2.** Subtract $x$ from both sides: $2x + 10 = 50$.

**Step 3.** Subtract 10: $2x = 40$. Divide by 2: $x = 20$. Each angle is $3(20) + 10 = 70^\\circ$.

### Triangles

The three angles of every triangle add to **180°**. To find a missing angle, add the two you know and subtract that sum from 180.

A **ratio** such as $1 : 2 : 3$ splits 180° into parts. Add the parts: $1 + 2 + 3 = 6$. Find one part: $180 \\div 6 = 30$. Multiply each number by 30. The angles are 30°, 60° and 90°.

### Polygons

A **polygon** is a closed shape with straight sides. If it has $n$ sides, its inside angles add to $(n - 2) \\times 180^\\circ$. A four-sided shape gives $2 \\times 180 = 360^\\circ$.

In a **parallelogram** (two pairs of parallel sides), opposite angles are equal and neighboring angles add to 180°.

### The beginner's trap

Stopping early. Finding $x$ is often only the middle of the problem. Before you choose, reread the question and answer exactly what it asks.`,
    },
    {
      id: 'atpf1-q1',
      type: 'quiz' as const,
      question: `Two angles sit side by side on a straight line. One angle is 30° larger than the other. What is the measure of the smaller angle?`,
      options: [`150°`, `105°`, `75°`, `30°`],
      correctAnswer: 2,
      explanation: `Angles side by side on a straight line add to 180°, so $x + (x + 30) = 180$, which gives $2x = 150$ and $x = 75^\\circ$. The 105° value is the larger angle, not the smaller one. Using 90 instead of 180 gives $2x = 60$ and 30°, and 150° is $180 - 30$, which forgets to split the total between two angles.`,
    },
    {
      id: 'atpf1-q2',
      type: 'quiz' as const,
      question: `Lines $p$ and $q$ are parallel, and a third line crosses both of them. Two alternate interior angles formed measure $(5x - 20)^\\circ$ and $(3x + 16)^\\circ$. What is the value of $x$?`,
      options: [`$-2$`, `$18$`, `$23$`, `$70$`],
      correctAnswer: 1,
      explanation: `Alternate interior angles are equal, so $5x - 20 = 3x + 16$. Subtract $3x$ and add 20 to get $2x = 36$, so $x = 18$. The value 70 is the angle itself, not $x$. Setting the angles to add to 180 gives $8x - 4 = 180$ and 23, and moving the 20 with the wrong sign gives $2x = -4$ and $-2$.`,
    },
    {
      id: 'atpf1-q3',
      type: 'quiz' as const,
      question: `The three angles of a triangle are in the ratio $2 : 3 : 4$. What is the measure of the largest angle?`,
      options: [`20°`, `40°`, `60°`, `80°`],
      correctAnswer: 3,
      explanation: `The ratio has $2 + 3 + 4 = 9$ parts, and $180 \\div 9 = 20$, so the largest angle is $4 \\times 20 = 80^\\circ$. The 20° value is one part, before multiplying by 4. 40° is the smallest angle, and 60° assumes all three angles are equal.`,
    },
    {
      id: 'atpf1-q4',
      type: 'quiz' as const,
      question: `A floor tile has the shape of a hexagon, a polygon with 6 sides. What is the sum of the measures of its interior angles?`,
      options: [`360°`, `720°`, `900°`, `1,080°`],
      correctAnswer: 1,
      explanation: `The interior angles of a polygon with $n$ sides add to $(n - 2) \\times 180^\\circ$, so a hexagon gives $4 \\times 180 = 720^\\circ$. Multiplying $6 \\times 180$ forgets to subtract 2 and gives 1,080°. Subtracting only 1 gives $5 \\times 180 = 900^\\circ$, and 360° is the sum for a four-sided shape.`,
    },
    {
      id: 'atpf1-q5',
      type: 'quiz' as const,
      question: `In triangle XYZ, angle X measures 54° and angle Y measures 83°. What is the measure of angle Z?`,
      options: [`29°`, `43°`, `53°`, `137°`],
      correctAnswer: 1,
      explanation: `The three angles of a triangle add to 180°. $54 + 83 = 137$, and $180 - 137 = 43$, so angle Z is 43°. Stopping at the sum gives 137°. Subtracting 54 from 83 gives 29°, and 53° is a slip of 10 in the last subtraction.`,
    },
    {
      id: 'atpf1-q6',
      type: 'quiz' as const,
      question: `In parallelogram ABCD, angle A measures 110°. What is the measure of angle B, the angle next to angle A?`,
      options: [`20°`, `70°`, `110°`, `250°`],
      correctAnswer: 1,
      explanation: `Neighboring angles of a parallelogram add to 180°, so angle B is $180 - 110 = 70$ degrees. The angle across from A is 110°, not the one next to it. Subtracting 90 gives 20°, and subtracting from 360 gives 250°, the sum of the other three angles.`,
    },
  ],
}
