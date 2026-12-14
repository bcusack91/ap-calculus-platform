export const actAngTriPart1Data = {
  topicSlug: 'act-angles-triangles-polygons-act',
  sections: [
    {
      id: 'atp1-lines',
      type: 'text' as const,
      content: `# Angles, Triangles & Polygons

**Part 1 of 3 — Lines, Angles & Triangle Basics**

### Angle pairs

- **Supplementary** angles add to 180°, like two angles side by side on a line.
- **Complementary** angles add to 90°.
- **Vertical** angles sit across from each other where two lines cross. They are equal.

**Worked example.** Two lines cross. One angle measures $(4x + 6)^\\circ$ and the angle next to it measures $(2x + 18)^\\circ$. Side by side means a sum of 180: $6x + 24 = 180$, so $x = 26$. The angles are **110° and 70°**, and so are the angles across from them.

> Trap: decide "equal" or "add to 180" before writing the equation. Across is equal. Side by side is 180.

### Parallel lines

A line that crosses two parallel lines makes eight angles, but only **two sizes**. All the acute angles are equal, all the obtuse angles are equal, and any acute plus any obtuse is 180°. So **alternate interior** angles (between the parallel lines, on opposite sides of the crossing line) are equal.

**Worked example.** Alternate interior angles measure $(5x - 8)^\\circ$ and $(3x + 20)^\\circ$. They are equal: $5x - 8 = 3x + 20$, so $x = 14$ and each angle is **62°**.

### Adding a parallel line

**Worked example.** Lines $m$ and $n$ are parallel, and point P is between them. A segment from A on $m$ to P makes an acute angle of 28° with $m$. A segment from B on $n$ to P makes an acute angle of 41° with $n$, and P is to the right of both A and B. Find angle APB.

Draw a third parallel line through P. It splits angle APB into two pieces. The top piece equals the 28° angle and the bottom piece equals the 41° angle (alternate interior angles), so angle APB is $28 + 41 =$ **69°**.

Likewise, when a line through one vertex of a triangle is parallel to the opposite side, the triangle's other two angles copy up to that line.`
    },
    {
      id: 'atp1-q1',
      type: 'quiz' as const,
      question: `Two straight roads cross. One of the four angles they form measures $(2x + 10)^\\circ$, and an angle next to it measures $(3x - 5)^\\circ$. What is the measure of the larger of these two angles?`,
      options: [`35°`, `40°`, `80°`, `100°`],
      correctAnswer: 3,
      explanation: `Angles next to each other on a straight line add to 180°: $5x + 5 = 180$, so $x = 35$. The angles are 80° and 100°, and the larger is 100°. 35 is the value of $x$ and 80° is the smaller angle. Setting the two angles equal, as if they were vertical angles, gives $x = 15$ and 40°.`
    },
    {
      id: 'atp1-q2',
      type: 'quiz' as const,
      question: `Oak Street and Pine Street are parallel. A straight avenue crosses both streets and makes a 64° angle with Oak Street. What is the measure of each obtuse angle the avenue makes with Pine Street?`,
      options: [`26°`, `64°`, `116°`, `296°`],
      correctAnswer: 2,
      explanation: `A line crossing two parallel lines makes only two angle sizes, and they add to 180°. The acute angles are all 64°, so each obtuse angle is $180 - 64 = 116^\\circ$. 64° is the acute angle at Pine Street, 26° subtracts from 90°, and 296° subtracts from 360°.`
    },
    {
      id: 'atp1-triangles',
      type: 'text' as const,
      content: `### Angle sum and exterior angles

The three angles of a triangle add to **180°**.

**Worked example.** The angles of a triangle are in the ratio $2 : 3 : 7$. Find the largest angle. There are $2 + 3 + 7 = 12$ parts, and $180 \\div 12 = 15^\\circ$ per part. The largest angle is $7 \\times 15 =$ **105°**.

Extend one side of a triangle past a vertex and you make an **exterior angle**. It equals the sum of the two interior angles that do not touch it.

**Worked example.** In triangle ABC, angle A is 48° and angle B is 67°. Side AC is extended past C to D. Angle BCD is $48 + 67 =$ **115°**.

### Isosceles and equilateral triangles

In an **isosceles** triangle, two sides are equal and the angles opposite those sides are equal. An **equilateral** triangle has three equal sides and three 60° angles.

**Worked example.** In triangle ABC, $AB = AC$ and angle B is 64°. The equal sides are opposite angles C and B, so angle C is also 64° and angle A is $180 - 128 =$ **52°**.

If you know only that one angle of an isosceles triangle is 50°, there are two cases: 50°, 50°, 80° or 50°, 65°, 65°.

### Triangle inequality

Any two sides must add to more than the third side. The quick form: the third side is **between the difference and the sum** of the other two.

**Worked example.** Two sides are 5 and 12. The third side $x$ satisfies $12 - 5 < x < 12 + 5$, so $7 < x < 17$.

> Trap: the endpoints do not work. Sides 5, 12 and 17 lie flat and make no triangle.`
    },
    {
      id: 'atp1-q3',
      type: 'quiz' as const,
      question: `In triangle JKL, angle J measures 52°. Side JL is extended past L to point M, and angle KLM measures 121°. What is the measure of angle K?`,
      options: [`59°`, `69°`, `128°`, `173°`],
      correctAnswer: 1,
      explanation: `The exterior angle at L equals the sum of the two interior angles that do not touch it: $121 = 52 + K$, so angle K is 69°. 59° is the interior angle at L, $180 - 121$. 173° adds the two given angles, and 128° is $180 - 52$.`
    },
    {
      id: 'atp1-q4',
      type: 'quiz' as const,
      question: `The roof of a shed has the shape of an isosceles triangle. The angle at the peak, between the two equal sides, measures 38°. What is the measure of each of the other two angles?`,
      options: [`71°`, `76°`, `104°`, `142°`],
      correctAnswer: 0,
      explanation: `The two angles opposite the equal sides are equal, and they share what is left of 180°: $180 - 38 = 142$, and $142 \\div 2 = 71^\\circ$. 142° forgets to split the remainder between the two angles. 76° doubles the peak angle, and 104° is what would remain if each base angle were 38°.`
    },
  ]
}
