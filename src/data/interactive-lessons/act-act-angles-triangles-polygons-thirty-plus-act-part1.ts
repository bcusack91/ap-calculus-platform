export const lessonData = {
  topicSlug: 'act-angles-triangles-polygons-thirty-plus-act',
  sections: [
    {
      id: 'atpt1-parallels',
      type: 'text' as const,
      content: `# Angles, Triangles & Polygons: 30+

**Part 1 of 3 — Angle Chasing with Parallels and Isosceles Triangles**

Reminder: a transversal across parallel lines makes only two angle sizes, and they add to 180°.

### The bent path between parallel lines

Lines $m$ and $n$ are parallel. A path runs from A on $m$ to a point P between the lines, then to B on $n$, with P pointing away from A and B. Draw a third parallel line through P. It splits angle APB into two pieces, and each piece is an alternate interior angle of one of the acute angles the segments make with $m$ and $n$. So angle APB is the **sum** of those two acute angles.

**Worked example.** Lines $m$ and $n$ are parallel and horizontal, $m$ on top. A is on $m$, B is on $n$, and P lies between them, to the right of both. Angle APB is 96°. PA makes an acute angle of $(x + 12)^\\circ$ with $m$, and PB makes an acute angle of $(2x)^\\circ$ with $n$. Find the angle at $n$.

- The two acute angles add to angle APB: $(x + 12) + 2x = 96$.
- $3x = 84$, so $x = 28$, and the angle at $n$ is $2(28) = 56^\\circ$.

**Traps.** Setting the pieces to add to 180, as if the bend were a straight line. Reporting $x$ or the angle at $m$ instead of the angle asked for.

### A parallel line through a vertex

In triangle ABC, let BC be horizontal at the bottom with B on the left, and let line $\\ell$ pass through A parallel to BC. Put D on $\\ell$ to the left of A and E to the right. The straight angle at A splits into three pieces: angle DAB, angle BAC and angle EAC. Angle DAB equals angle B and angle EAC equals angle C (alternate interior angles), so the three pieces add to 180°.

**Worked example.** Angle DAB is 47° and angle EAC is 58°. Then angle B is 47°, angle C is 58°, and angle BAC is $180 - 47 - 58 = 75^\\circ$.

**Trap.** Copying an angle to the wrong vertex. Angle DAB, on B's side, matches angle B, not angle C. When the triangle is also isosceles, the two copied angles are equal, which gives an equation.`,
    },
    {
      id: 'atpt1-q1',
      type: 'quiz' as const,
      question: `Lines $m$ and $n$ are parallel and horizontal, with $m$ above $n$. Point A is on $m$, point B is on $n$, and point P lies between the lines, to the right of both A and B. Segment PA makes an acute angle of $(2x)^\\circ$ with line $m$, segment PB makes an acute angle of $(3x + 5)^\\circ$ with line $n$, and angle APB measures 80°. What is the measure of the acute angle PB makes with line $n$?`,
      options: [`110°`, `50°`, `30°`, `15°`],
      correctAnswer: 1,
      explanation: `A line through P parallel to $m$ and $n$ splits angle APB into two alternate-interior copies of the given angles, so $2x + (3x + 5) = 80$, $x = 15$, and the angle at $n$ is $3(15) + 5 = 50^\\circ$. The 15° value is $x$, and 30° is the angle at line $m$. Setting the two angles to add to 180 gives $x = 35$ and 110°, which treats the bend as a straight line.`,
    },
    {
      id: 'atpt1-q2',
      type: 'quiz' as const,
      question: `In triangle ABC, $AB = AC$. Side BC is horizontal, with B on the left, and line $\\ell$ passes through A parallel to BC. Point D is on $\\ell$ to the left of A, and point E is on $\\ell$ to the right of A. Angle DAB measures $(2x + 6)^\\circ$ and angle EAC measures $(3x - 14)^\\circ$. What is the measure of angle BAC?`,
      options: [`20°`, `46°`, `88°`, `134°`],
      correctAnswer: 2,
      explanation: `Angle DAB equals angle B and angle EAC equals angle C (alternate interior angles), and angles B and C are equal because $AB = AC$. So $2x + 6 = 3x - 14$, $x = 20$, each base angle is 46°, and angle BAC is $180 - 92 = 88^\\circ$. The 46° value is a base angle and 20 is $x$; 134° is $180 - 46$, which subtracts only one base angle.`,
    },
    {
      id: 'atpt1-isosceles',
      type: 'text' as const,
      content: `### Isosceles: which angle is the odd one?

When a question gives one angle $a$ of an isosceles triangle but not its position, test both cases.

- $a$ is a base angle: the angles are $a$, $a$ and $180 - 2a$.
- $a$ is the vertex angle: the angles are $a$, $\\frac{180 - a}{2}$ and $\\frac{180 - a}{2}$.

An angle of 90° or more can only be the vertex angle, since two of them would already reach 180°.

**Worked example.** One angle of an isosceles triangle is 36°. As a base angle: 36°, 36°, 108°. As the vertex angle: 36°, 72°, 72°. The largest angle could be 108° or 72°, and the other angles could be 36°, 72° or 108°.

**Trap.** Answering from one case. "Could be" and "could NOT be" questions are written so that only the full two-case list sorts the choices.

### Chains of isosceles triangles

A point on a side often makes two isosceles triangles. Mark the equal sides, then alternate two facts: base angles sit opposite equal sides, and an exterior angle equals the sum of the two interior angles that do not touch it.

**Worked example.** In triangle ABC, D lies on side BC with $BD = AD = AC$, and angle B is 35°. Find angle BAC.

- Triangle ABD: $BD = AD$, so angle BAD equals angle B, 35°.
- Angle ADC is exterior to triangle ABD: $35 + 35 = 70^\\circ$.
- Triangle ADC: $AD = AC$, so angle ACD equals angle ADC, 70°, and angle DAC is $180 - 140 = 40^\\circ$.
- Angle BAC is $35 + 40 = 75^\\circ$.

**Traps.** Pairing the wrong base angles: in triangle ADC the equal angles are at C and D, opposite the equal sides. Stopping at angle DAC, which is only one piece of angle BAC.`,
    },
    {
      id: 'atpt1-q3',
      type: 'quiz' as const,
      question: `One angle of an isosceles triangle measures 30°. Which of the following gives every possible measure of the triangle's largest angle?`,
      options: [`120° only`, `75° only`, `75° or 150°`, `75° or 120°`],
      correctAnswer: 3,
      explanation: `If 30° is a base angle, the angles are 30°, 30° and 120°; if it is the vertex angle, they are 30°, 75° and 75°. So the largest angle is 120° or 75°. Each "only" choice keeps just one case. 150° is $180 - 30$, which treats the supplement of the given angle as an angle of the triangle.`,
    },
    {
      id: 'atpt1-q4',
      type: 'quiz' as const,
      question: `In triangle PQR, point S lies on side QR so that $QS = PS$ and $PS = PR$. Angle Q measures 28°. What is the measure of angle QPR?`,
      options: [`124°`, `96°`, `68°`, `56°`],
      correctAnswer: 1,
      explanation: `In triangle PQS, $QS = PS$, so angle QPS is 28° and the exterior angle PSR is $28 + 28 = 56^\\circ$. In triangle PSR, $PS = PR$, so angle PRS is also 56° and angle SPR is $180 - 112 = 68^\\circ$; angle QPR is $28 + 68 = 96^\\circ$. The 68° value is only angle SPR, 56° is angle R, and 124° is angle PSQ.`,
    },
  ],
}
