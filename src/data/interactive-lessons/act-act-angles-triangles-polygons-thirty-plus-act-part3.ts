export const lessonData = {
  topicSlug: 'act-angles-triangles-polygons-thirty-plus-act',
  sections: [
    {
      id: 'atpt3-similar',
      type: 'text' as const,
      content: `# Angles, Triangles & Polygons: 30+

**Part 3 of 3 — Similar Triangles and Polygon Angles**

Reminder: similar triangles multiply every matching length by one scale factor.

### The unknown is part of a side

In triangle ABC with DE parallel to BC, triangle ADE matches triangle ABC. The small triangle's sides are AD, AE and DE. The large triangle's sides are $AB = AD + DB$, $AC = AE + EC$ and BC. The pieces DB and EC belong to neither triangle, so they never sit alone in a ratio with DE or BC.

**Worked example.** DE is parallel to BC, $AE = x$, $EC = 5$, $DE = 6$ and $BC = 9$. Find AE.

- Small side over large side: $\\frac{x}{x + 5} = \\frac{6}{9}$.
- Cross-multiply: $9x = 6x + 30$, so $x = 10$.
- Check: $AC = 15$, and $\\frac{10}{15} = \\frac{6}{9}$.

**Trap.** Writing $\\frac{x}{5} = \\frac{6}{9}$, which compares a side with a leftover piece and gives a value smaller than it should be. Also watch which length is asked for: the piece AE or the whole side AC.

### Lights and shadows

A light on a pole, a person, and the tip of the person's shadow make two similar right triangles that share the shadow tip. The small triangle's base is the shadow $s$. The large triangle's base runs from the pole all the way to the tip: $s$ plus the person's distance from the pole.

**Worked example.** A 6-foot person stands 8 feet from a 14-foot streetlight. Then $\\frac{s}{s + 8} = \\frac{6}{14}$, so $14s = 6s + 48$ and the shadow is $s = 6$ feet. The tip of the shadow is $6 + 8 = 14$ feet from the light.

**Trap.** Using 8 as the large triangle's base. That base ends at the shadow tip, not at the person. When the question gives the tip's distance instead, find the shadow first, then subtract.`,
    },
    {
      id: 'atpt3-q1',
      type: 'quiz' as const,
      question: `In triangle PQR, point S lies on side PQ and point T lies on side PR so that ST is parallel to QR. If $SQ = 6$, $ST = 12$, and $QR = 20$, what is the length of PQ?`,
      options: [`16`, `15`, `9.6`, `9`],
      correctAnswer: 1,
      explanation: `Triangle PST is similar to triangle PQR, so $\\frac{PS}{PS + 6} = \\frac{12}{20}$, which gives $20 \\cdot PS = 12 \\cdot PS + 72$, $PS = 9$, and $PQ = 9 + 6 = 15$. The value 9 is PS, the piece, not the whole side. Comparing PS with the piece SQ gives $\\frac{PS}{6} = \\frac{12}{20}$, so $PS = 3.6$ and $PQ = 9.6$, and flipping that ratio gives $PS = 10$ and $PQ = 16$.`,
    },
    {
      id: 'atpt3-q2',
      type: 'quiz' as const,
      question: `A child who is 5 feet tall walks away from an 18-foot streetlight on level ground. At one moment, the tip of the child's shadow is 36 feet from the base of the streetlight. How far, in feet, is the child from the base of the streetlight at that moment?`,
      options: [`10`, `13`, `26`, `46`],
      correctAnswer: 2,
      explanation: `The child and the streetlight make similar triangles that share the shadow tip, so $\\frac{s}{36} = \\frac{5}{18}$, giving a shadow of $s = 10$ feet, and the child is $36 - 10 = 26$ feet from the light. The value 10 is the shadow length, not the distance. Adding the shadow to 36 gives 46, and 13 subtracts the heights, $18 - 5$, instead of using a ratio.`,
    },
    {
      id: 'atpt3-polygons',
      type: 'text' as const,
      content: `### Regular polygons: work in isosceles triangles

Each interior angle of a regular polygon with $n$ sides is 180° minus the exterior angle $\\frac{360}{n}$. A diagonal joining two vertices that skip one, such as AC, cuts off an isosceles triangle whose equal sides are two sides of the polygon.

**Worked example.** In regular octagon ABCDEFGH, find angle ACD.

- Exterior angle: $360 \\div 8 = 45^\\circ$, so each interior angle is 135°.
- Triangle ABC has $AB = BC$ and 135° at B, so angle BCA is $(180 - 135) \\div 2 = 22.5^\\circ$.
- Angle ACD is the rest of the interior angle at C: $135 - 22.5 = 112.5^\\circ$.

**Trap.** Assuming the diagonal cuts the interior angle in half, which gives 67.5°. A quick check: the diagonals from one vertex of a regular polygon split its interior angle into equal angles of $\\frac{180}{n}$ each, here 22.5°.

### Rectangles: four isosceles triangles

The diagonals of a rectangle are equal and cut each other in half, so all four segments from the center E to the corners are equal. Each of the four triangles at E is isosceles, and the angles at E come in two sizes that add to 180°.

**Worked example.** Rectangle ABCD has diagonals meeting at E, and angle EAB is 34°. Find angle AED.

- $EA = EB$, so angle EBA is also 34° and angle AEB is $180 - 68 = 112^\\circ$.
- Angle AED is its supplement: $180 - 112 = 68^\\circ$.
- Check: triangle AED is isosceles with base angles $(180 - 68) \\div 2 = 56^\\circ$, and $34 + 56 = 90$, the corner at A.

**Trap.** Treating the diagonals as perpendicular. That is true for a square or a rhombus, not for every rectangle.`,
    },
    {
      id: 'atpt3-q3',
      type: 'quiz' as const,
      question: `In regular decagon ABCDEFGHIJ, a polygon with 10 equal sides and 10 equal angles, diagonal AC is drawn. What is the measure of angle ACD?`,
      options: [`144°`, `126°`, `72°`, `18°`],
      correctAnswer: 1,
      explanation: `Each exterior angle is $360 \\div 10 = 36^\\circ$, so each interior angle is 144°. Triangle ABC is isosceles with 144° at B, so angle BCA is $(180 - 144) \\div 2 = 18^\\circ$ and angle ACD is $144 - 18 = 126^\\circ$. The 18° value is angle BCA, the other piece of the angle at C, and 72° assumes the diagonal cuts the 144° angle in half.`,
    },
    {
      id: 'atpt3-q4',
      type: 'quiz' as const,
      question: `The diagonals of rectangle ABCD intersect at point E. Angle AEB measures $(3x)^\\circ$ and angle AED measures $(x + 20)^\\circ$. What is the measure of angle EAB?`,
      options: [`30°`, `40°`, `60°`, `120°`],
      correctAnswer: 0,
      explanation: `Angles AEB and AED together form a straight angle, so $4x + 20 = 180$, $x = 40$, and angle AEB is 120°. Since $EA = EB$, triangle AEB is isosceles and angle EAB is $(180 - 120) \\div 2 = 30^\\circ$. The 120° value is angle AEB and 40 is $x$; 60° is angle EAD, the other piece of the corner at A.`,
    },
  ],
}
