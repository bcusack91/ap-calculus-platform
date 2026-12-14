export const actAngTriPart3Data = {
  topicSlug: 'act-angles-triangles-polygons-act',
  sections: [
    {
      id: 'atp3-similar',
      type: 'text' as const,
      content: `# Angles, Triangles & Polygons

**Part 3 of 3 — Similar Triangles & Polygons**

### Similar triangles

**Similar** triangles have the same angles (two equal pairs are enough). Matching sides are all multiplied by the same **scale factor**.

**Worked example.** At the same time of day, a 5-foot post casts a 3-foot shadow and a tree casts a 21-foot shadow. The shadows grow by a factor of $21 \\div 3 = 7$, so the tree is $5 \\times 7 =$ **35 feet** tall.

> Trap: similar figures multiply. Never add the same amount to each.

**Congruent** triangles are the same shape and size, so matching sides and angles are equal. Letter order shows what matches: if triangle ABC is congruent to triangle DEF, angle A equals angle D and $BC = EF$.

### A triangle inside a triangle

In triangle ABC, if D is on AB, E is on AC and DE is parallel to BC, then triangle ADE is similar to triangle ABC. Compare AD with the **whole side** AB, not with the piece DB.

**Worked example.** $AD = 4$, $DB = 8$ and $DE = 5$. The whole side is $AB = 12$, so the scale factor is $12 \\div 4 = 3$ and $BC = 5 \\times 3 =$ **15**.

**Worked example.** A 5-foot-tall person stands 9 feet from the base of a 20-foot lamppost. How long is the shadow, $s$? The small triangle has height 5 and base $s$. The large one has height 20 and base $s + 9$. So $\\frac{s}{s + 9} = \\frac{5}{20}$, which gives $4s = s + 9$ and $s =$ **3 feet**.

### Crossing segments

**Worked example.** Segments AE and BD cross at C, and AB is parallel to DE. The angles at C are vertical, and the parallel segments give equal alternate interior angles, so triangle ABC is similar to triangle EDC. If $AB = 6$, $DE = 15$ and $BC = 4$, the scale factor is $15 \\div 6 = 2.5$, so $CD = 4 \\times 2.5 =$ **10**.`
    },
    {
      id: 'atp3-q1',
      type: 'quiz' as const,
      question: `Triangle ABC has sides $AB = 8$, $BC = 12$ and $AC = 10$. Triangle DEF is similar to triangle ABC, with DE matching AB, and $DE = 20$. What is the perimeter of triangle DEF?`,
      options: [`42`, `60`, `75`, `187.5`],
      correctAnswer: 2,
      explanation: `The scale factor is $20 \\div 8 = 2.5$, and every side grows by it, so the perimeter does too: $(8 + 12 + 10) \\times 2.5 = 75$. 42 adds the 12-unit increase to the old perimeter, which treats the change as addition. 187.5 multiplies by $2.5^2$, the rule for area, and 60 doubles the perimeter.`
    },
    {
      id: 'atp3-q2',
      type: 'quiz' as const,
      question: `Triangle PQR is congruent to triangle STU, with P matching S, Q matching T and R matching U. Angle Q measures 50° and angle U measures 35°. What is the measure of angle S?`,
      options: [`35°`, `50°`, `85°`, `95°`],
      correctAnswer: 3,
      explanation: `Matching angles of congruent triangles are equal, so angle R equals angle U, 35°. Then angle P is $180 - 50 - 35 = 95^\\circ$, and angle S matches angle P. 85° adds the two known angles and stops. 35° and 50° are the angles at U and T, not at S.`
    },
    {
      id: 'atp3-polygons',
      type: 'text' as const,
      content: `### Polygon angle sums

The interior angles of a polygon with $n$ sides add to $(n - 2) \\times 180^\\circ$.

| Sides | 3 | 4 | 5 | 6 | 8 |
|---|---|---|---|---|---|
| Sum | 180° | 360° | 540° | 720° | 1,080° |

The **exterior** angles, one at each vertex, always add to **360°**. In a **regular** polygon (all sides and angles equal), each exterior angle is $360 \\div n$, and each interior angle is 180° minus that.

**Worked example.** Each interior angle of a regular polygon is 144°. Each exterior angle is $180 - 144 = 36^\\circ$, so the polygon has $360 \\div 36 =$ **10 sides**.

**Worked example.** In regular pentagon ABCDE, diagonal AC is drawn. Each interior angle is $540 \\div 5 = 108^\\circ$. Triangle ABC has $AB = BC$, so it is isosceles with 108° at B. Angle BAC is $(180 - 108) \\div 2 =$ **36°**.

### Parallelograms, rectangles and trapezoids

A **parallelogram** has two pairs of parallel sides. Opposite sides are equal, **opposite angles are equal**, **neighboring angles add to 180°**, and the diagonals cut each other in half.

**Worked example.** In parallelogram ABCD, angle A is $(3x + 10)^\\circ$ and angle B is $(2x + 20)^\\circ$. A and B are neighbors: $5x + 30 = 180$, so $x = 30$. Angle A is **100°**.

A **rectangle** is a parallelogram with four right angles. Its diagonals are equal and cut each other in half, making four isosceles triangles.

**Worked example.** The diagonals of rectangle ABCD meet at E, and angle AEB is 100°. Since $EA = EB$, angle EAB is $(180 - 100) \\div 2 = 40^\\circ$. The corner is 90°, so angle EAD is $90 - 40 =$ **50°**.

A **trapezoid** has one pair of parallel sides. The two angles along each of the other sides add to 180°. In an isosceles trapezoid, those two sides are equal and so is each pair of base angles.`
    },
    {
      id: 'atp3-q3',
      type: 'quiz' as const,
      question: `Four of the interior angles of a pentagon measure 90°, 100°, 110° and 120°. What is the measure of the fifth interior angle?`,
      options: [`105°`, `120°`, `300°`, `480°`],
      correctAnswer: 1,
      explanation: `A pentagon's interior angles add to $(5 - 2) \\times 180 = 540^\\circ$. The four known angles add to 420°, so the fifth is $540 - 420 = 120^\\circ$. 300° uses 720°, the sum for a hexagon, and 480° uses $5 \\times 180 = 900^\\circ$ without subtracting 2 from the number of sides. 105° is the average of the four known angles.`
    },
    {
      id: 'atp3-q4',
      type: 'quiz' as const,
      question: `In trapezoid ABCD, side AB is parallel to side CD, and AD is one of the other two sides. Angle A measures $(3x)^\\circ$ and angle D measures $(2x + 15)^\\circ$. What is the measure of angle A?`,
      options: [`33°`, `45°`, `81°`, `99°`],
      correctAnswer: 3,
      explanation: `Angles A and D lie along side AD between the parallel sides, so they add to 180°: $3x + 2x + 15 = 180$, so $x = 33$ and angle A is $3 \\times 33 = 99^\\circ$. 33 is the value of $x$, and 81° is angle D. Setting the two angles equal gives $x = 15$ and 45°.`
    },
  ]
}
