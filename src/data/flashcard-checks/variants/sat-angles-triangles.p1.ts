import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-angles-triangles`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Parallel lines are cut by a transversal. Which angles are equal?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Lines $m$ and $n$ are parallel, with $m$ above $n$, and straight line $t$ crosses both. The angle directly above $m$ on the right side of $t$ measures $(4x + 6)^{\circ}$. The angle directly above $n$ on the right side of $t$ measures $(6x - 24)^{\circ}$. What is the measure of each of these two angles?`,
        options: [r`$15^{\circ}$`, r`$66^{\circ}$`, r`$114^{\circ}$`, r`$24^{\circ}$`],
        correctAnswer: 1,
        explanation: r`The two angles sit in the same position at each crossing, so they are corresponding angles and are equal: $4x + 6 = 6x - 24$ gives $x = 15$, and each angle is $4(15) + 6 = 66^{\circ}$. $15^{\circ}$ is the value of $x$, not the angle. $114^{\circ}$ is the supplement of the angle, and $24^{\circ}$ is its complement.`,
      },
      {
        question: r`The top and bottom rails of a gate are straight and parallel, and a straight brace crosses both rails. In the space between the rails, the two angles on the same side of the brace measure $(2x + 15)^{\circ}$ and $(3x + 25)^{\circ}$. What is the measure of the larger of these two angles?`,
        options: [r`$71^{\circ}$`, r`$55^{\circ}$`, r`$28^{\circ}$`, r`$109^{\circ}$`],
        correctAnswer: 3,
        explanation: r`Same-side interior angles add to $180^{\circ}$: $(2x + 15) + (3x + 25) = 180$ gives $x = 28$, so the angles are $71^{\circ}$ and $109^{\circ}$, and the larger is $109^{\circ}$. $71^{\circ}$ is the smaller angle and $28^{\circ}$ is $x$. $55^{\circ}$ comes from making the two angles add to $90^{\circ}$.`,
      },
      {
        question: r`Horizontal lines $m$ and $n$ are parallel, with $m$ above $n$, and a slanted straight line $t$ crosses both. The angle above $m$ on the left side of $t$ measures $124^{\circ}$. What is the measure of the angle below $n$ on the left side of $t$?`,
        options: [r`$56^{\circ}$`, r`$124^{\circ}$`, r`$34^{\circ}$`, r`$62^{\circ}$`],
        correctAnswer: 0,
        explanation: r`The angle above $n$ on the left of $t$ corresponds to the given angle, so it is $124^{\circ}$. The angle below $n$ on the left makes a straight line with it along $t$, so it is $180 - 124 = 56^{\circ}$. $124^{\circ}$ treats the two angles as equal, $34^{\circ}$ subtracts from $90^{\circ}$ too late ($124 - 90$), and $62^{\circ}$ halves the given angle.`,
      },
      {
        question: r`In parallelogram $ABCD$, sides $AB$ and $DC$ are parallel and side $AD$ crosses both of them. The interior angles at $A$ and at $D$ lie between the parallel sides, on the same side of $AD$. The angle at $A$ measures $(5x - 12)^{\circ}$ and the angle at $D$ measures $(3x + 8)^{\circ}$. What is the measure of the angle at $A$?`,
        options: [r`$38^{\circ}$`, r`$77^{\circ}$`, r`$103^{\circ}$`, r`$23^{\circ}$`],
        correctAnswer: 2,
        explanation: r`The two angles are same-side interior angles, so they add to $180^{\circ}$: $8x - 4 = 180$ gives $x = 23$, and the angle at $A$ is $5(23) - 12 = 103^{\circ}$. $38^{\circ}$ comes from setting the two angles equal ($x = 10$). $77^{\circ}$ is the angle at $D$, and $23^{\circ}$ is the value of $x$.`,
      },
      {
        question: r`A straight beam crosses two parallel horizontal rails. In the space between the rails, on the right side of the beam, the angle between the beam and the lower rail measures $37^{\circ}$. What is the measure of the angle between the beam and the upper rail that is also between the rails and on the right side of the beam?`,
        options: [r`$37^{\circ}$`, r`$53^{\circ}$`, r`$127^{\circ}$`, r`$143^{\circ}$`],
        correctAnswer: 3,
        explanation: r`Both angles are between the parallel rails and on the same side of the beam, so they are same-side interior angles and add to $180^{\circ}$: $180 - 37 = 143^{\circ}$. $37^{\circ}$ would be right for the alternate interior angle, which is on the left side of the beam. $53^{\circ}$ subtracts from $90^{\circ}$, and $127^{\circ}$ is $180 - 53$.`,
      },
      {
        question: r`Two parallel lines are cut by a straight transversal. One of the eight angles formed is exactly $4$ times as large as another of them. What is the measure of the smaller of these two angles?`,
        options: [r`$45^{\circ}$`, r`$36^{\circ}$`, r`$144^{\circ}$`, r`$18^{\circ}$`],
        correctAnswer: 1,
        explanation: r`Every angle in the figure equals one angle $a$ or its supplement $180 - a$. Two unequal angles must therefore add to $180^{\circ}$: $a + 4a = 180$ gives $a = 36^{\circ}$. $144^{\circ}$ is the larger angle of the pair. $45^{\circ}$ sets $4a = 180$ alone, and $18^{\circ}$ makes the pair add to $90^{\circ}$.`,
      },
    ],
  },
  [r`Similar triangles: what is true about their angles and sides?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Triangle $ABC$ is similar to triangle $DEF$, with angle $A$ equal to angle $D$, angle $B$ equal to angle $E$ and angle $C$ equal to angle $F$. In triangle $ABC$, $AB = 8$, $BC = 12$ and $AC = 10$. If $DE = 20$, what is the length of $DF$?`,
        options: [r`$30$`, r`$22$`, r`$25$`, r`$4$`],
        correctAnswer: 2,
        explanation: r`$DE$ matches $AB$, so every side of $DEF$ is $\frac{20}{8} = 2.5$ times its partner. $DF$ matches $AC$, so $DF = 2.5 \times 10 = 25$. $30$ is $EF$, the partner of $BC$. $22$ adds $12$ to the side instead of multiplying, and $4$ divides by the scale factor instead of multiplying.`,
      },
      {
        question: r`Triangle $PQR$ has $PQ = 6$, $QR = 9$ and $PR = 12$. Triangle $XYZ$ is similar to it, with angle $X$ equal to angle $R$, angle $Y$ equal to angle $Q$ and angle $Z$ equal to angle $P$. If $XY = 6$, what is the length of $YZ$?`,
        options: [r`$4$`, r`$9$`, r`$8$`, r`$3$`],
        correctAnswer: 0,
        explanation: r`Match sides by the equal angles: $XY$ joins the angles that equal $R$ and $Q$, so it matches $RQ = 9$, and the scale factor is $\frac{6}{9} = \frac{2}{3}$. $YZ$ matches $QP = 6$, so $YZ = 4$. $9$ comes from matching $XY$ with $PQ$ by letter order. $8$ is $XZ$, and $3$ subtracts $3$ from a side instead of scaling.`,
      },
      {
        question: r`A triangular sail has corners $A$, $B$ and $C$. A straight seam runs from point $D$ on edge $AB$ to point $E$ on edge $AC$ and is parallel to edge $BC$. If $AD = 10$ feet, $AB = 25$ feet and $AC = 30$ feet, what is the length of $EC$?`,
        options: [r`$12$ feet`, r`$20$ feet`, r`$15$ feet`, r`$18$ feet`],
        correctAnswer: 3,
        explanation: r`The seam cuts off triangle $ADE$, which is similar to triangle $ABC$ with scale factor $\frac{10}{25} = \frac{2}{5}$. So $AE = \frac{2}{5}(30) = 12$ feet and $EC = 30 - 12 = 18$ feet. $12$ feet is $AE$, not $EC$. $20$ feet uses the ratio $\frac{10}{15}$ of $AD$ to $DB$, and $15$ feet is $DB$.`,
      },
      {
        question: r`Two triangles are similar. The smaller one has sides of length $5$, $7$ and $9$, and the longest side of the larger one is $27$. What is the perimeter of the larger triangle?`,
        options: [r`$39$`, r`$63$`, r`$75$`, r`$21$`],
        correctAnswer: 1,
        explanation: r`The longest sides match, so the scale factor is $\frac{27}{9} = 3$ and every side triples: $15 + 21 + 27 = 63$. $21$ is the perimeter of the smaller triangle. $39$ adds $18$ once to that perimeter, and $75$ adds $18$ to each side; sides of similar triangles are multiplied, not increased by the same amount.`,
      },
      {
        question: r`Triangle $ABC$ is similar to triangle $DEF$, with $A$ matching $D$, $B$ matching $E$ and $C$ matching $F$. Each side of triangle $DEF$ is $3$ times as long as its partner in triangle $ABC$. If angle $A$ measures $40^{\circ}$ and angle $B$ measures $65^{\circ}$, what is the measure of angle $F$?`,
        options: [r`$75^{\circ}$`, r`$225^{\circ}$`, r`$120^{\circ}$`, r`$25^{\circ}$`],
        correctAnswer: 0,
        explanation: r`Angle $C$ is $180 - 40 - 65 = 75^{\circ}$, and corresponding angles of similar triangles are equal, so angle $F$ is also $75^{\circ}$. Only the sides are multiplied by $3$. $225^{\circ}$ triples angle $C$, $120^{\circ}$ triples angle $A$, and $25^{\circ}$ divides angle $C$ by $3$.`,
      },
      {
        question: r`A triangular logo has sides of $4$ cm, $6$ cm and $8$ cm. It is enlarged to a similar triangle whose shortest side is $10$ cm. How long is the middle side of the enlarged logo?`,
        options: [r`$12$ cm`, r`$20$ cm`, r`$15$ cm`, r`$2.4$ cm`],
        correctAnswer: 2,
        explanation: r`The shortest sides match, so the scale factor is $\frac{10}{4} = 2.5$, and the middle side is $2.5 \times 6 = 15$ cm. $12$ cm adds $6$ to the side because the shortest side grew by $6$. $20$ cm is the longest side of the enlarged logo, and $2.4$ cm divides by $2.5$ instead of multiplying.`,
      },
    ],
  },
  [r`Pythagorean theorem?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A rectangular gate is $4$ feet wide and $6$ feet tall. A straight brace runs from one corner to the opposite corner. How long is the brace?`,
        options: [r`$2\sqrt{13}$ feet`, r`$10$ feet`, r`$2\sqrt{5}$ feet`, r`$52$ feet`],
        correctAnswer: 0,
        explanation: r`The brace is the hypotenuse of a right triangle with legs $4$ and $6$: $c^2 = 16 + 36 = 52$, so $c = \sqrt{52} = 2\sqrt{13}$ feet. $10$ feet adds the legs without squaring. $2\sqrt{5}$ feet subtracts the squares ($36 - 16 = 20$), and $52$ feet forgets to take the square root.`,
      },
      {
        question: r`A straight wire $10$ meters long runs from the top of a vertical pole to a point on level ground $4$ meters from the foot of the pole. How tall is the pole?`,
        options: [r`$6$ meters`, r`$2\sqrt{29}$ meters`, r`$2\sqrt{21}$ meters`, r`$84$ meters`],
        correctAnswer: 2,
        explanation: r`The wire is the hypotenuse, so the pole is a leg: $b^2 = 10^2 - 4^2 = 84$, and $b = \sqrt{84} = 2\sqrt{21}$ meters. $2\sqrt{29}$ meters adds the squares ($116$) as if the wire were a leg. $6$ meters subtracts the lengths without squaring, and $84$ meters forgets the square root.`,
      },
      {
        question: r`A boat sails $9$ km due east and then $40$ km due north. How far is it, in a straight line, from where it started?`,
        options: [r`$49$ km`, r`$31$ km`, r`$39$ km`, r`$41$ km`],
        correctAnswer: 3,
        explanation: r`East and north are perpendicular, so the straight-line distance is a hypotenuse: $9^2 + 40^2 = 81 + 1600 = 1681 = 41^2$, which gives $41$ km. $49$ km adds the two legs and $31$ km subtracts them. $39$ km is close to $\sqrt{1600 - 81}$, which treats the $40$ km leg as the hypotenuse.`,
      },
      {
        question: r`In a right triangle, the shorter leg has length $10$ and the hypotenuse is $2$ units longer than the other leg. What is the length of the hypotenuse?`,
        options: [r`$24$`, r`$26$`, r`$12$`, r`$50$`],
        correctAnswer: 1,
        explanation: r`Call the other leg $b$. Then $10^2 + b^2 = (b + 2)^2$, so $100 = 4b + 4$ and $b = 24$, which makes the hypotenuse $26$. $24$ is the other leg, not the hypotenuse. $12$ just adds $2$ to the given leg, and $50$ comes from expanding $(b + 2)^2$ as $b^2 + 2b + 4$.`,
      },
      {
        question: r`A triangular garden has one square corner, and the two fences that meet at that corner are $12$ meters and $16$ meters long. How much fencing is needed to go all the way around the garden?`,
        options: [r`$48$ meters`, r`$28$ meters`, r`$56$ meters`, r`$20$ meters`],
        correctAnswer: 0,
        explanation: r`The third fence is the hypotenuse: $c^2 = 144 + 256 = 400$, so $c = 20$ and the total is $12 + 16 + 20 = 48$ meters. $28$ meters adds only the two given fences. $56$ meters takes the third fence to be the sum of the other two, $28$, and $20$ meters is the third fence alone.`,
      },
      {
        question: r`A square is drawn on each side of a right triangle, with the side of the triangle as one side of the square. The squares on the two legs have areas of $20$ and $29$ square centimeters. What is the length of the hypotenuse of the triangle?`,
        options: [r`$49$ cm`, r`$3$ cm`, r`$7$ cm`, r`$24.5$ cm`],
        correctAnswer: 2,
        explanation: r`The areas of the squares on the legs are $a^2$ and $b^2$, so $c^2 = 20 + 29 = 49$ and $c = 7$ cm. $49$ cm is $c^2$, the area of the square on the hypotenuse, not its side. $3$ cm subtracts the areas ($29 - 20 = 9$) before taking the root, and $24.5$ cm halves $49$ instead of taking its square root.`,
      },
    ],
  },
  [r`Special right triangles?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The diagonal of a square has length $8\sqrt{2}$. The diagonal splits the square into two right triangles with angles of $45^{\circ}$, $45^{\circ}$ and $90^{\circ}$. What is the perimeter of the square?`,
        options: [r`$32\sqrt{2}$`, r`$16$`, r`$64$`, r`$32$`],
        correctAnswer: 3,
        explanation: r`In a 45-45-90 triangle the hypotenuse is a leg times $\sqrt{2}$, so each side of the square is $8$ and the perimeter is $4 \times 8 = 32$. $32\sqrt{2}$ uses the diagonal as the side. $16$ counts only two sides, and $64$ is the area of the square.`,
      },
      {
        question: r`A kite string $20$ meters long is pulled straight and makes a $60^{\circ}$ angle with level ground. The kite is directly above a point on the ground, so the string, the ground and the height of the kite form a right triangle. How high is the kite?`,
        options: [r`$10$ meters`, r`$10\sqrt{3}$ meters`, r`$10\sqrt{2}$ meters`, r`$20\sqrt{3}$ meters`],
        correctAnswer: 1,
        explanation: r`The string is the hypotenuse $2x = 20$, so $x = 10$. The height is opposite the $60^{\circ}$ angle, so it is the longer leg $x\sqrt{3} = 10\sqrt{3}$ meters. $10$ meters is the shorter leg, the distance along the ground. $10\sqrt{2}$ meters uses the 45-45-90 pattern, and $20\sqrt{3}$ meters multiplies the hypotenuse by $\sqrt{3}$.`,
      },
      {
        question: r`A roof truss is a triangle with a right angle at its peak and two rafters of equal length, so its other two angles are both $45^{\circ}$. The horizontal beam opposite the peak is $6$ meters long. How long is each rafter?`,
        options: [r`$3\sqrt{2}$ meters`, r`$6\sqrt{2}$ meters`, r`$3$ meters`, r`$2\sqrt{3}$ meters`],
        correctAnswer: 0,
        explanation: r`The beam is the hypotenuse, so $x\sqrt{2} = 6$ and each rafter is $x = \frac{6}{\sqrt{2}} = 3\sqrt{2}$ meters. $6\sqrt{2}$ meters multiplies by $\sqrt{2}$ instead of dividing, which would make a rafter longer than the hypotenuse. $3$ meters halves the beam as in a 30-60-90 triangle, and $2\sqrt{3}$ meters divides by $\sqrt{3}$.`,
      },
      {
        question: r`A ladder leans against a vertical wall on level ground and makes a $60^{\circ}$ angle with the ground, so the ladder, the wall and the ground form a triangle with angles of $30^{\circ}$, $60^{\circ}$ and $90^{\circ}$. The top of the ladder touches the wall $12$ feet above the ground. How far is the foot of the ladder from the wall?`,
        options: [r`$6$ feet`, r`$12\sqrt{3}$ feet`, r`$4\sqrt{3}$ feet`, r`$6\sqrt{2}$ feet`],
        correctAnswer: 2,
        explanation: r`The wall height is opposite the $60^{\circ}$ angle, so $x\sqrt{3} = 12$. The distance along the ground is opposite the $30^{\circ}$ angle, so it is $x = \frac{12}{\sqrt{3}} = 4\sqrt{3}$ feet. $6$ feet halves the height, which only works when the given side is the hypotenuse. $12\sqrt{3}$ feet multiplies by $\sqrt{3}$ instead of dividing, and $6\sqrt{2}$ feet uses the 45-45-90 pattern.`,
      },
      {
        question: r`An equilateral triangle has sides of length $6$. A segment from one vertex perpendicular to the opposite side splits it into two right triangles with angles of $30^{\circ}$, $60^{\circ}$ and $90^{\circ}$. What is the area of the equilateral triangle?`,
        options: [r`$18\sqrt{3}$`, r`$9\sqrt{2}$`, r`$18$`, r`$9\sqrt{3}$`],
        correctAnswer: 3,
        explanation: r`Each right triangle has hypotenuse $6$ and shorter leg $3$, so the height is $3\sqrt{3}$ and the area is $\frac{1}{2}(6)(3\sqrt{3}) = 9\sqrt{3}$. $18\sqrt{3}$ leaves out the $\frac{1}{2}$. $9\sqrt{2}$ uses $\sqrt{2}$ for the height, and $18$ uses a slanted side of length $6$ as the height.`,
      },
      {
        question: r`A square garden bed has sides of $5\sqrt{2}$ meters. A straight path joins two opposite corners and splits the bed into two triangles with angles of $45^{\circ}$, $45^{\circ}$ and $90^{\circ}$. How long is the path?`,
        options: [r`$5$ meters`, r`$10$ meters`, r`$10\sqrt{2}$ meters`, r`$5\sqrt{6}$ meters`],
        correctAnswer: 1,
        explanation: r`The path is the hypotenuse, a leg times $\sqrt{2}$: $5\sqrt{2} \times \sqrt{2} = 5 \times 2 = 10$ meters. $5$ meters divides the side by $\sqrt{2}$ instead of multiplying. $10\sqrt{2}$ meters doubles the side as in a 30-60-90 triangle, and $5\sqrt{6}$ meters multiplies by $\sqrt{3}$.`,
      },
    ],
  },
  [r`What are the side ratios in a 30-60-90 triangle?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A straight playground slide is $22$ feet long and makes a $30^{\circ}$ angle with level ground. The top of the slide is directly above a point on the ground, so the slide, the ground and the height of the top form a right triangle. How high above the ground is the top of the slide?`,
        options: [r`$11\sqrt{3}$ feet`, r`$11$ feet`, r`$11\sqrt{2}$ feet`, r`$44$ feet`],
        correctAnswer: 1,
        explanation: r`The slide is the hypotenuse $2a = 22$, and the height is opposite the $30^{\circ}$ angle, so it is the short leg $a = 11$ feet. $11\sqrt{3}$ feet is the long leg, the distance along the ground. $11\sqrt{2}$ feet uses the 45-45-90 ratio, and $44$ feet doubles the hypotenuse instead of halving it.`,
      },
      {
        question: r`A vertical tower is $15$ meters tall. A straight wire runs from the top of the tower to a point on level ground and makes a $60^{\circ}$ angle with the ground. How long is the wire?`,
        options: [r`$30$ meters`, r`$5\sqrt{3}$ meters`, r`$15\sqrt{3}$ meters`, r`$10\sqrt{3}$ meters`],
        correctAnswer: 3,
        explanation: r`The tower is opposite the $60^{\circ}$ angle, so it is the long leg: $a\sqrt{3} = 15$ gives $a = 5\sqrt{3}$, and the wire is the hypotenuse $2a = 10\sqrt{3}$ meters. $30$ meters doubles the long leg, which only works for the short leg. $5\sqrt{3}$ meters is the short leg, and $15\sqrt{3}$ meters multiplies the long leg by $\sqrt{3}$.`,
      },
      {
        question: r`In a right triangle with angles of $30^{\circ}$, $60^{\circ}$ and $90^{\circ}$, the side opposite the $30^{\circ}$ angle has length $4$. What is the perimeter of the triangle?`,
        options: [r`$12 + 4\sqrt{3}$`, r`$8 + 4\sqrt{3}$`, r`$12 + 4\sqrt{2}$`, r`$12 + 8\sqrt{3}$`],
        correctAnswer: 0,
        explanation: r`The short leg is $4$, so the long leg is $4\sqrt{3}$ and the hypotenuse is $8$: the perimeter is $4 + 8 + 4\sqrt{3} = 12 + 4\sqrt{3}$. $8 + 4\sqrt{3}$ uses $4$ for the hypotenuse as well as the short leg. $12 + 4\sqrt{2}$ uses $\sqrt{2}$ for the long leg, and $12 + 8\sqrt{3}$ multiplies the hypotenuse by $\sqrt{3}$ to get the long leg.`,
      },
      {
        question: r`A right triangle with angles of $30^{\circ}$, $60^{\circ}$ and $90^{\circ}$ has a hypotenuse of length $12$. What is the area of the triangle?`,
        options: [r`$36\sqrt{3}$`, r`$36$`, r`$18\sqrt{3}$`, r`$18\sqrt{2}$`],
        correctAnswer: 2,
        explanation: r`The hypotenuse is $2a = 12$, so the legs are $6$ and $6\sqrt{3}$, and the area is $\frac{1}{2}(6)(6\sqrt{3}) = 18\sqrt{3}$. $36\sqrt{3}$ leaves out the $\frac{1}{2}$. $36$ uses the hypotenuse as the height ($\frac{1}{2} \times 6 \times 12$), and $18\sqrt{2}$ uses $\sqrt{2}$ for the long leg.`,
      },
      {
        question: r`A right triangle has a hypotenuse of length $16$ and one leg of length $8$. What is the measure of the angle opposite the leg of length $8$?`,
        options: [r`$30^{\circ}$`, r`$45^{\circ}$`, r`$60^{\circ}$`, r`$75^{\circ}$`],
        correctAnswer: 0,
        explanation: r`A leg that is half the hypotenuse is the short leg of a 30-60-90 triangle ($a$ and $2a$), and the short leg is opposite the $30^{\circ}$ angle. $60^{\circ}$ is the angle opposite the other leg, $8\sqrt{3}$. $45^{\circ}$ would need two equal legs with hypotenuse $8\sqrt{2}$, and $75^{\circ}$ does not belong to this triangle at all.`,
      },
      {
        question: r`A diagonal of a rectangle has length $10$ and makes a $30^{\circ}$ angle with the longer side of the rectangle. The diagonal, the longer side and the shorter side form a right triangle. What is the area of the rectangle?`,
        options: [r`$50$`, r`$25\sqrt{2}$`, r`$50\sqrt{3}$`, r`$25\sqrt{3}$`],
        correctAnswer: 3,
        explanation: r`The diagonal is the hypotenuse $2a = 10$, so the shorter side (opposite $30^{\circ}$) is $5$ and the longer side is $5\sqrt{3}$: the area is $5 \times 5\sqrt{3} = 25\sqrt{3}$. $50$ multiplies the shorter side by the diagonal. $25\sqrt{2}$ uses $\sqrt{2}$ for the longer side, and $50\sqrt{3}$ multiplies the longer side by the diagonal.`,
      },
    ],
  },
  [r`What are the side ratios in a 45-45-90 triangle?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A square park has sides of $30$ meters. Walking from one corner to the opposite corner along a diagonal path is shorter than walking along two sides. The diagonal and two sides form a right triangle with two $45^{\circ}$ angles. How much shorter is the diagonal path?`,
        options: [r`$30\sqrt{2} - 30$ meters`, r`$60 - 30\sqrt{3}$ meters`, r`$60 - 30\sqrt{2}$ meters`, r`$60\sqrt{2} - 60$ meters`],
        correctAnswer: 2,
        explanation: r`The diagonal is the hypotenuse, $30\sqrt{2}$ meters, and two sides total $60$ meters, so the saving is $60 - 30\sqrt{2}$ meters. $30\sqrt{2} - 30$ meters compares the diagonal with only one side. $60 - 30\sqrt{3}$ meters uses the 30-60-90 factor, and $60\sqrt{2} - 60$ meters multiplies the two sides by $\sqrt{2}$ and subtracts the wrong way round.`,
      },
      {
        question: r`A square tile is cut along one diagonal into two triangles, each with two $45^{\circ}$ angles and one right angle. The cut edge of each triangle is $14$ cm long. How long is each of the other two edges of a triangle?`,
        options: [r`$7\sqrt{2}$ cm`, r`$7$ cm`, r`$14\sqrt{2}$ cm`, r`$7\sqrt{3}$ cm`],
        correctAnswer: 0,
        explanation: r`The cut edge is the hypotenuse, so $\text{leg} \times \sqrt{2} = 14$ and each leg is $\frac{14}{\sqrt{2}} = 7\sqrt{2}$ cm. $7$ cm halves the hypotenuse, which belongs to the 30-60-90 pattern. $14\sqrt{2}$ cm multiplies by $\sqrt{2}$ instead of dividing, and $7\sqrt{3}$ cm also borrows from the 30-60-90 pattern.`,
      },
      {
        question: r`Each leg of a right triangle with two $45^{\circ}$ angles has length $5$. What is the perimeter of the triangle?`,
        options: [r`$10 + 5\sqrt{3}$`, r`$10 + 5\sqrt{2}$`, r`$5 + 10\sqrt{2}$`, r`$15 + 5\sqrt{2}$`],
        correctAnswer: 1,
        explanation: r`The legs are $5$ and $5$ and the hypotenuse is $5\sqrt{2}$, so the perimeter is $10 + 5\sqrt{2}$. $10 + 5\sqrt{3}$ uses the 30-60-90 factor for the hypotenuse. $5 + 10\sqrt{2}$ treats two of the sides as hypotenuses, and $15 + 5\sqrt{2}$ counts a third leg of $5$.`,
      },
      {
        question: r`A right triangle has two legs of length $9$. Which choice gives its two acute angles and its hypotenuse?`,
        options: [r`$45^{\circ}$ and $45^{\circ}$, with hypotenuse $18$`, r`$30^{\circ}$ and $60^{\circ}$, with hypotenuse $9\sqrt{3}$`, r`$30^{\circ}$ and $60^{\circ}$, with hypotenuse $18$`, r`$45^{\circ}$ and $45^{\circ}$, with hypotenuse $9\sqrt{2}$`],
        correctAnswer: 3,
        explanation: r`Equal legs mean equal acute angles, so each is $45^{\circ}$, and the hypotenuse is $\text{leg} \times \sqrt{2} = 9\sqrt{2}$. A hypotenuse of $18$ doubles the leg, which belongs to the 30-60-90 pattern. The choices with $30^{\circ}$ and $60^{\circ}$ are impossible because unequal angles would need unequal legs.`,
      },
      {
        question: r`A triangular flower bed has a square corner between two edges of equal length, and its area is $32$ square meters. How long is the third edge of the flower bed?`,
        options: [r`$8\sqrt{2}$ meters`, r`$8$ meters`, r`$16$ meters`, r`$4\sqrt{2}$ meters`],
        correctAnswer: 0,
        explanation: r`With equal legs $x$, the area is $\frac{1}{2}x^2 = 32$, so $x = 8$, and the third edge is the hypotenuse, $8\sqrt{2}$ meters. $8$ meters is one of the equal edges. $16$ meters doubles that edge as in a 30-60-90 triangle, and $4\sqrt{2}$ meters is $\sqrt{32}$, the edge found without the $\frac{1}{2}$.`,
      },
      {
        question: r`A hiker walks $6\sqrt{2}$ km in a straight line heading exactly northeast, at $45^{\circ}$ to both north and east. The walk is the hypotenuse of a right triangle whose legs point due east and due north. How far east of the starting point does the hiker finish?`,
        options: [r`$12$ km`, r`$3$ km`, r`$6$ km`, r`$6\sqrt{3}$ km`],
        correctAnswer: 2,
        explanation: r`The east and north legs are equal, and $\text{leg} \times \sqrt{2} = 6\sqrt{2}$, so each leg is $6$ km. $12$ km multiplies the walk by $\sqrt{2}$ instead of dividing. $3$ km also halves the result, and $6\sqrt{3}$ km uses the long-leg factor of a 30-60-90 triangle.`,
      },
    ],
  },
  [r`What are the most common Pythagorean triples?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A rectangular screen is $21$ inches tall and $28$ inches wide. What is the length of its diagonal?`,
        options: [r`$49$ inches`, r`$30$ inches`, r`$40$ inches`, r`$35$ inches`],
        correctAnswer: 3,
        explanation: r`$21$ and $28$ are $7 \times 3$ and $7 \times 4$, so the triangle is a 3-4-5 triangle scaled by $7$ and the diagonal is $7 \times 5 = 35$ inches. $49$ inches adds the two sides. $30$ inches and $40$ inches scale the $5$ by $6$ and by $8$, which does not match the factor of $7$ on the legs.`,
      },
      {
        question: r`A ship is $65$ km in a straight line from its port. It is exactly $25$ km east of the port and some distance north of it. How far north of the port is the ship?`,
        options: [r`$40$ km`, r`$60$ km`, r`$56$ km`, r`$52$ km`],
        correctAnswer: 1,
        explanation: r`East and north are perpendicular, so $25$ and $65$ are a leg and the hypotenuse. They are $5 \times 5$ and $5 \times 13$, so this is a 5-12-13 triangle scaled by $5$ and the other leg is $5 \times 12 = 60$ km. $40$ km just subtracts $25$ from $65$. $56$ km and $52$ km belong to other right triangles with hypotenuse $65$ (33-56-65 and 39-52-65), not the one with a leg of $25$.`,
      },
      {
        question: r`A straight ramp is $34$ feet long and its top is $16$ feet above level ground, directly above a point on the ground. How far along the ground is that point from the bottom of the ramp?`,
        options: [r`$30$ feet`, r`$18$ feet`, r`$50$ feet`, r`$32$ feet`],
        correctAnswer: 0,
        explanation: r`$16$ and $34$ are $2 \times 8$ and $2 \times 17$, so this is an 8-15-17 triangle scaled by $2$ and the missing leg is $2 \times 15 = 30$ feet. $18$ feet subtracts the lengths and $50$ feet adds them. $32$ feet doubles $16$, as if the legs were in a fixed 1 to 2 ratio.`,
      },
      {
        question: r`A drone flies $72$ meters horizontally away from its launch point and then rises $21$ meters straight up. How far is the drone, in a straight line, from its launch point?`,
        options: [r`$93$ meters`, r`$51$ meters`, r`$75$ meters`, r`$78$ meters`],
        correctAnswer: 2,
        explanation: r`The two moves are perpendicular legs. $21$ and $72$ are $3 \times 7$ and $3 \times 24$, so this is a 7-24-25 triangle scaled by $3$ and the straight-line distance is $3 \times 25 = 75$ meters. $93$ meters adds the legs and $51$ meters subtracts them. $78$ meters is $3 \times 26$, which belongs to the 10-24-26 triangle, not to this one.`,
      },
      {
        question: r`A triangular sail has a right angle at its lower corner. Its bottom edge is $10$ feet long, and its slanted edge, opposite the right angle, is $26$ feet long. What is the area of the sail, in square feet?`,
        options: [r`$240$`, r`$120$`, r`$130$`, r`$60$`],
        correctAnswer: 1,
        explanation: r`$10$ and $26$ are double $5$ and $13$, so the upright edge is $2 \times 12 = 24$ feet and the area is $\frac{1}{2}(10)(24) = 120$ square feet. $240$ leaves out the $\frac{1}{2}$. $130$ uses the slanted edge as the height ($\frac{1}{2} \times 10 \times 26$), and $60$ uses $12$ for the upright edge without doubling it.`,
      },
      {
        question: r`A rectangular tabletop is $0.9$ meters wide and $1.2$ meters long. What is the length of its diagonal?`,
        options: [r`$2.1$ meters`, r`$1.3$ meters`, r`$2.25$ meters`, r`$1.5$ meters`],
        correctAnswer: 3,
        explanation: r`$0.9$ and $1.2$ are $0.3 \times 3$ and $0.3 \times 4$, so the diagonal is $0.3 \times 5 = 1.5$ meters. $2.1$ meters adds the two sides. $1.3$ meters borrows the $13$ of the 5-12-13 triple, and $2.25$ meters is $0.81 + 1.44$ without the square root.`,
      },
    ],
  },
  [r`What is the Triangle Inequality Theorem?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two sides of a triangle have lengths $5$ and $12$. The length of the third side is a whole number. What is the greatest possible length of the third side?`,
        options: [r`$17$`, r`$13$`, r`$16$`, r`$7$`],
        correctAnswer: 2,
        explanation: r`The third side must be less than the sum of the other two: $x < 5 + 12 = 17$, so the greatest whole number is $16$. $17$ would make the two short sides lie flat along the third, giving no triangle. $13$ assumes a right triangle, which is not required, and $7$ is the difference $12 - 5$, which the side must exceed.`,
      },
      {
        question: r`Two sides of a triangle have lengths $9$ and $14$. The length of the third side is a whole number. What is the least possible length of the third side?`,
        options: [r`$6$`, r`$5$`, r`$4$`, r`$22$`],
        correctAnswer: 0,
        explanation: r`The third side plus $9$ must be greater than $14$, so $x > 5$ and the least whole number is $6$. $5$ gives $5 + 9 = 14$, which is equal to the third side, not greater, so the triangle collapses. $4$ falls short as well, and $22$ is the greatest possible whole-number length, not the least.`,
      },
      {
        question: r`A triangular frame is made from three straight rods. Two of the rods are $8$ inches and $15$ inches long. Which of these could be the length of the third rod?`,
        options: [r`$7$ inches`, r`$23$ inches`, r`$24$ inches`, r`$12$ inches`],
        correctAnswer: 3,
        explanation: r`The third rod must be longer than $15 - 8 = 7$ and shorter than $8 + 15 = 23$, and only $12$ inches is strictly between them. $7$ inches fails because $7 + 8 = 15$ is not greater than $15$. $23$ inches fails because $8 + 15 = 23$ is not greater than $23$, and $24$ inches is longer than the other two rods together.`,
      },
      {
        question: r`An isosceles triangle has two equal sides. Two of its three side lengths are $4$ and $9$. What is the perimeter of the triangle?`,
        options: [r`$17$`, r`$22$`, r`$13$`, r`$18$`],
        correctAnswer: 1,
        explanation: r`The third side is $4$ or $9$. Sides $4$, $4$, $9$ fail because $4 + 4 = 8$ is not greater than $9$, so the sides are $4$, $9$, $9$ and the perimeter is $22$. $17$ is the perimeter of the impossible $4$, $4$, $9$ triangle. $13$ adds only the two given sides, and $18$ doubles $9$ and leaves out the $4$.`,
      },
      {
        question: r`A student has four sets of three sticks. With which set of stick lengths can the student form a triangle?`,
        options: [r`$4$, $5$ and $9$`, r`$3$, $6$ and $10$`, r`$5$, $8$ and $12$`, r`$2$, $7$ and $10$`],
        correctAnswer: 2,
        explanation: r`Check the two shortest against the longest: $5 + 8 = 13 > 12$, so $5$, $8$ and $12$ form a triangle. $4 + 5 = 9$ only equals the longest stick, so those sticks lie flat. $3 + 6 = 9$ and $2 + 7 = 9$ are both less than $10$, so those two sets cannot close up.`,
      },
      {
        question: r`A triangular flag has two edges that are $7$ inches and $10$ inches long. Which of these could be the total distance around the flag?`,
        options: [r`$27$ inches`, r`$20$ inches`, r`$34$ inches`, r`$36$ inches`],
        correctAnswer: 0,
        explanation: r`The third edge is greater than $10 - 7 = 3$ and less than $7 + 10 = 17$, so the distance around is greater than $20$ and less than $34$ inches. Only $27$ inches is in that range (third edge $10$). $20$ and $34$ inches need a third edge of exactly $3$ or $17$, which flattens the triangle, and $36$ inches needs a third edge of $19$.`,
      },
    ],
  },
  [r`Vertical, supplementary and complementary angles: what does each pair add to or equal?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two straight lines cross at a point. One of the four angles formed measures $(6x - 14)^{\circ}$, and the angle directly across the crossing point from it measures $(4x + 22)^{\circ}$. What is the measure of each of the other two angles?`,
        options: [r`$94^{\circ}$`, r`$18^{\circ}$`, r`$47^{\circ}$`, r`$86^{\circ}$`],
        correctAnswer: 3,
        explanation: r`The two given angles are vertical angles, so they are equal: $6x - 14 = 4x + 22$ gives $x = 18$ and each is $94^{\circ}$. Each of the other two angles makes a straight line with one of them, so it is $180 - 94 = 86^{\circ}$. $94^{\circ}$ is the given pair, $18^{\circ}$ is $x$, and $47^{\circ}$ halves $94^{\circ}$.`,
      },
      {
        question: r`Four spokes meet at the center of a wheel, and the four angles between neighboring spokes fill the full turn around the center. The angles measure $(2x)^{\circ}$, $(3x)^{\circ}$, $(4x)^{\circ}$ and $90^{\circ}$. What is the measure of the largest angle?`,
        options: [r`$40^{\circ}$`, r`$120^{\circ}$`, r`$30^{\circ}$`, r`$90^{\circ}$`],
        correctAnswer: 1,
        explanation: r`Angles all the way around a point add to $360^{\circ}$: $9x + 90 = 360$ gives $x = 30$, so the angles are $60^{\circ}$, $90^{\circ}$, $120^{\circ}$ and $90^{\circ}$, and the largest is $120^{\circ}$. $40^{\circ}$ comes from making the angles add to $180^{\circ}$. $30^{\circ}$ is $x$, and $90^{\circ}$ is the given angle, which is not the largest.`,
      },
      {
        question: r`An angle measures $12^{\circ}$ more than twice its complement. What is the measure of the angle?`,
        options: [r`$64^{\circ}$`, r`$26^{\circ}$`, r`$124^{\circ}$`, r`$56^{\circ}$`],
        correctAnswer: 0,
        explanation: r`The complement is $90 - x$, so $x = 2(90 - x) + 12$, which gives $3x = 192$ and $x = 64^{\circ}$. $26^{\circ}$ is the complement, not the angle. $124^{\circ}$ comes from using $180 - x$, the supplement, in place of the complement, and $56^{\circ}$ is the supplement of that wrong result.`,
      },
      {
        question: r`Three angles lie side by side along one side of a straight line and together fill it exactly. They measure $(x + 10)^{\circ}$, $(2x)^{\circ}$ and $(3x - 10)^{\circ}$. What is the measure of the largest of the three angles?`,
        options: [r`$170^{\circ}$`, r`$35^{\circ}$`, r`$80^{\circ}$`, r`$30^{\circ}$`],
        correctAnswer: 2,
        explanation: r`Angles that fill a straight line add to $180^{\circ}$: $6x = 180$ gives $x = 30$, so the angles are $40^{\circ}$, $60^{\circ}$ and $80^{\circ}$. $170^{\circ}$ comes from making them add to $360^{\circ}$ ($x = 60$). $35^{\circ}$ comes from making them add to $90^{\circ}$ ($x = 15$), and $30^{\circ}$ is the value of $x$.`,
      },
      {
        question: r`Two supplementary angles have measures in the ratio $2 : 7$. What is the measure of the larger angle?`,
        options: [r`$70^{\circ}$`, r`$140^{\circ}$`, r`$40^{\circ}$`, r`$280^{\circ}$`],
        correctAnswer: 1,
        explanation: r`Supplementary angles add to $180^{\circ}$: $2k + 7k = 180$ gives $k = 20$, so the angles are $40^{\circ}$ and $140^{\circ}$. $70^{\circ}$ makes the angles add to $90^{\circ}$, the rule for complementary angles. $40^{\circ}$ is the smaller angle, and $280^{\circ}$ makes them add to $360^{\circ}$.`,
      },
      {
        question: r`The complement of an angle measures $25^{\circ}$. What is the measure of the supplement of the same angle?`,
        options: [r`$155^{\circ}$`, r`$65^{\circ}$`, r`$75^{\circ}$`, r`$115^{\circ}$`],
        correctAnswer: 3,
        explanation: r`The angle is $90 - 25 = 65^{\circ}$, so its supplement is $180 - 65 = 115^{\circ}$. $155^{\circ}$ subtracts the complement itself from $180^{\circ}$. $65^{\circ}$ is the angle, not its supplement, and $75^{\circ}$ comes from an arithmetic slip in $90 - 25$ or $180 - 65$.`,
      },
    ],
  },
  [r`What do the three angles of a triangle add to, and what do the two acute angles of a right triangle add to?`]: {
    kind: 'calc',
    more: [
      {
        question: r`An isosceles triangle has two equal base angles. The third angle, between the two equal sides, measures $38^{\circ}$. What is the measure of each base angle?`,
        options: [r`$71^{\circ}$`, r`$142^{\circ}$`, r`$52^{\circ}$`, r`$104^{\circ}$`],
        correctAnswer: 0,
        explanation: r`The three angles add to $180^{\circ}$, so the two base angles share $180 - 38 = 142^{\circ}$ and each is $71^{\circ}$. $142^{\circ}$ is both base angles together. $52^{\circ}$ subtracts $38^{\circ}$ from $90^{\circ}$, and $104^{\circ}$ treats $38^{\circ}$ as a base angle and finds the third angle.`,
      },
      {
        question: r`A triangular road sign has corners that measure $x^{\circ}$, $(2x + 10)^{\circ}$ and $(3x - 40)^{\circ}$. What is the measure of the widest corner of the sign?`,
        options: [r`$35^{\circ}$`, r`$65^{\circ}$`, r`$80^{\circ}$`, r`$140^{\circ}$`],
        correctAnswer: 2,
        explanation: r`The corners add to $180^{\circ}$: $6x - 30 = 180$ gives $x = 35$, so they are $35^{\circ}$, $80^{\circ}$ and $65^{\circ}$, and the widest is $80^{\circ}$. $65^{\circ}$ is $3x - 40$, which has the largest coefficient but is not the largest angle. $35^{\circ}$ is $x$, and $140^{\circ}$ comes from making the corners add to $360^{\circ}$.`,
      },
      {
        question: r`A straight ramp runs from level ground up to a vertical wall, so the ramp, the ground and the wall form a right triangle. The angle between the ramp and the wall is $4$ times as large as the angle between the ramp and the ground. What is the angle between the ramp and the wall?`,
        options: [r`$144^{\circ}$`, r`$18^{\circ}$`, r`$36^{\circ}$`, r`$72^{\circ}$`],
        correctAnswer: 3,
        explanation: r`The wall meets the ground at $90^{\circ}$, so the other two angles add to $90^{\circ}$: $x + 4x = 90$ gives $x = 18$, and the angle at the wall is $72^{\circ}$. $144^{\circ}$ makes the two angles add to $180^{\circ}$, forgetting the right angle. $18^{\circ}$ is the angle at the ground, and $36^{\circ}$ is the smaller angle from that same $180^{\circ}$ mistake.`,
      },
      {
        question: r`In triangle $ABC$, angle $A$ measures $50^{\circ}$ and angle $B$ measures $62^{\circ}$. Point $D$ lies on side $AB$, and segment $CD$ is perpendicular to $AB$, which makes triangle $ACD$ a right triangle. What is the measure of angle $ACD$?`,
        options: [r`$28^{\circ}$`, r`$40^{\circ}$`, r`$68^{\circ}$`, r`$34^{\circ}$`],
        correctAnswer: 1,
        explanation: r`Triangle $ACD$ has a right angle at $D$, so its two acute angles add to $90^{\circ}$: angle $ACD$ is $90 - 50 = 40^{\circ}$. $28^{\circ}$ is angle $BCD$, found from angle $B$ instead. $68^{\circ}$ is the whole angle at $C$ in triangle $ABC$, and $34^{\circ}$ halves it, but $CD$ does not split that angle evenly.`,
      },
      {
        question: r`Two angles of a triangle are equal, and the third angle is $24^{\circ}$ larger than each of them. What is the measure of the third angle?`,
        options: [r`$76^{\circ}$`, r`$52^{\circ}$`, r`$68^{\circ}$`, r`$104^{\circ}$`],
        correctAnswer: 0,
        explanation: r`Call each equal angle $x$: $x + x + (x + 24) = 180$ gives $x = 52$, so the third angle is $76^{\circ}$. $52^{\circ}$ is one of the equal angles. $68^{\circ}$ comes from making the third angle $24^{\circ}$ smaller instead of larger, and $104^{\circ}$ is the two equal angles together.`,
      },
      {
        question: r`In triangle $PQR$, angle $P$ is $3$ times as large as angle $Q$, and angle $R$ is $20^{\circ}$ larger than angle $Q$. What is the measure of angle $P$?`,
        options: [r`$32^{\circ}$`, r`$52^{\circ}$`, r`$96^{\circ}$`, r`$42^{\circ}$`],
        correctAnswer: 2,
        explanation: r`Call angle $Q$ $q$: $3q + q + (q + 20) = 180$ gives $q = 32$, so angle $P$ is $3(32) = 96^{\circ}$. $32^{\circ}$ is angle $Q$ and $52^{\circ}$ is angle $R$. $42^{\circ}$ comes from making the three angles add to $90^{\circ}$, which gives $q = 14$.`,
      },
    ],
  },
  [r`What does the exterior angle theorem say?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In triangle $DEF$, side $DE$ is extended past $E$ to a point $G$. Angle $D$ measures $48^{\circ}$ and angle $F$ measures $67^{\circ}$. What is the measure of angle $FEG$, the exterior angle at $E$?`,
        options: [r`$65^{\circ}$`, r`$115^{\circ}$`, r`$132^{\circ}$`, r`$113^{\circ}$`],
        correctAnswer: 1,
        explanation: r`An exterior angle equals the sum of the two interior angles not next to it: $48 + 67 = 115^{\circ}$. $65^{\circ}$ is the interior angle at $E$, which makes a straight line with the exterior angle. $132^{\circ}$ is $180 - 48$ and $113^{\circ}$ is $180 - 67$, each using only one of the two far angles.`,
      },
      {
        question: r`In triangle $JKL$, side $JK$ is extended past $K$ to a point $M$. Angle $LKM$ measures $(8x - 10)^{\circ}$, angle $J$ measures $(3x + 5)^{\circ}$ and angle $L$ measures $(2x + 30)^{\circ}$. What is the measure of angle $LKM$?`,
        options: [r`$70^{\circ}$`, r`$15^{\circ}$`, r`$50^{\circ}$`, r`$110^{\circ}$`],
        correctAnswer: 3,
        explanation: r`Angle $LKM$ is the exterior angle at $K$, so it equals the sum of the far interior angles $J$ and $L$: $8x - 10 = 5x + 35$ gives $x = 15$, and the angle is $8(15) - 10 = 110^{\circ}$. $70^{\circ}$ is the interior angle at $K$. $15^{\circ}$ is the value of $x$, and $50^{\circ}$ is angle $J$ alone.`,
      },
      {
        question: r`An isosceles triangle has two equal base angles. At the third vertex, one side is extended to form an exterior angle that measures $128^{\circ}$. What is the measure of each base angle?`,
        options: [r`$64^{\circ}$`, r`$52^{\circ}$`, r`$128^{\circ}$`, r`$26^{\circ}$`],
        correctAnswer: 0,
        explanation: r`The exterior angle equals the sum of the two interior angles not next to it, which are the two equal base angles: $2b = 128$, so $b = 64^{\circ}$. $52^{\circ}$ is the interior angle at the third vertex ($180 - 128$). $128^{\circ}$ gives the whole exterior angle to one base angle, and $26^{\circ}$ halves the $52^{\circ}$ interior angle.`,
      },
      {
        question: r`An exterior angle of a triangle is $3$ times as large as the interior angle beside it. One of the other two interior angles measures $70^{\circ}$. What is the measure of the remaining interior angle?`,
        options: [r`$45^{\circ}$`, r`$110^{\circ}$`, r`$65^{\circ}$`, r`$25^{\circ}$`],
        correctAnswer: 2,
        explanation: r`The exterior angle and the interior angle beside it add to $180^{\circ}$: $a + 3a = 180$ gives $a = 45$, so the exterior angle is $135^{\circ}$. It equals the sum of the two far interior angles, so the remaining one is $135 - 70 = 65^{\circ}$. $45^{\circ}$ is the interior angle beside the exterior angle, $110^{\circ}$ is $180 - 70$, and $25^{\circ}$ is $70 - 45$.`,
      },
      {
        question: r`In triangle $ABC$, side $BC$ is extended past $C$, and the exterior angle formed at $C$ measures $150^{\circ}$. Angle $A$ is twice as large as angle $B$. What is the measure of angle $A$?`,
        options: [r`$50^{\circ}$`, r`$100^{\circ}$`, r`$30^{\circ}$`, r`$20^{\circ}$`],
        correctAnswer: 1,
        explanation: r`The exterior angle at $C$ equals angle $A$ plus angle $B$: $2b + b = 150$ gives $b = 50$, so angle $A$ is $100^{\circ}$. $50^{\circ}$ is angle $B$. $30^{\circ}$ is the interior angle at $C$, and $20^{\circ}$ comes from making angles $A$ and $B$ add to that $30^{\circ}$ instead of to the exterior angle.`,
      },
      {
        question: r`Triangle $ABC$ has one side extended at $A$ and one side extended at $B$. The exterior angle at $A$ measures $125^{\circ}$ and the exterior angle at $B$ measures $140^{\circ}$. What is the measure of the interior angle at $C$?`,
        options: [r`$95^{\circ}$`, r`$55^{\circ}$`, r`$75^{\circ}$`, r`$85^{\circ}$`],
        correctAnswer: 3,
        explanation: r`Each exterior angle makes a straight line with the interior angle beside it, so the interior angles at $A$ and $B$ are $55^{\circ}$ and $40^{\circ}$, and the angle at $C$ is $180 - 55 - 40 = 85^{\circ}$. $95^{\circ}$ is $55 + 40$, the exterior angle at $C$. $55^{\circ}$ is the interior angle at $A$, and $75^{\circ}$ is an arithmetic slip.`,
      },
    ],
  },
  [r`How do you test whether three side lengths make a right triangle?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A carpenter builds a rectangular frame with sides of $20$ inches and $48$ inches and measures a diagonal to test whether the corners are square. Which diagonal length shows that the corner is a right angle?`,
        options: [r`$68$ inches`, r`$50$ inches`, r`$52$ inches`, r`$54$ inches`],
        correctAnswer: 2,
        explanation: r`The corner is a right angle only if the squares of the two shorter sides add to the square of the longest: $400 + 2304 = 2704 = 52^2$. $68$ inches is just $20 + 48$. $50^2 = 2500$ and $54^2 = 2916$ do not equal $2704$, so those diagonals would mean the corner is not square.`,
      },
      {
        question: r`Three of these sets of side lengths make right triangles. Which set does NOT make a right triangle?`,
        options: [r`$12$, $16$ and $21$`, r`$8$, $15$ and $17$`, r`$9$, $12$ and $15$`, r`$10$, $24$ and $26$`],
        correctAnswer: 0,
        explanation: r`For $12$, $16$ and $21$: $144 + 256 = 400$, but $21^2 = 441$, so it is not a right triangle (the longest side would have to be $20$). The others pass the test: $64 + 225 = 289 = 17^2$, $81 + 144 = 225 = 15^2$, and $100 + 576 = 676 = 26^2$.`,
      },
      {
        question: r`The sides of a triangle are listed in the order $41$, $9$, $40$. Which statement, if it is true, shows that the triangle is a right triangle?`,
        options: [r`$41^2 + 9^2 = 40^2$`, r`$(9 + 40)^2 = 41^2$`, r`$9^2 + 41^2 > 40^2$`, r`$9^2 + 40^2 = 41^2$`],
        correctAnswer: 3,
        explanation: r`The test squares the two shorter sides, $9$ and $40$, and compares the total with the square of the longest side, $41$: $81 + 1600 = 1681 = 41^2$. Using the first two listed sides puts the longest side in the wrong place. Squaring the sum $9 + 40$ is not the same as adding the squares, and an inequality cannot show a right angle.`,
      },
      {
        question: r`To test whether sides of $8$, $15$ and $18$ make a right triangle, a student finds the sum of the squares of the two shorter sides and the square of the longest side. What are those two results, and what do they show?`,
        options: [r`$289$ and $289$: it is a right triangle`, r`$289$ and $324$: not a right triangle`, r`$529$ and $324$: not a right triangle`, r`$324$ and $324$: it is a right triangle`],
        correctAnswer: 1,
        explanation: r`$8^2 + 15^2 = 64 + 225 = 289$ and $18^2 = 324$. They are not equal, so it is not a right triangle. $289$ and $289$ uses $17^2$, from the 8-15-17 triple, for the longest side. $529$ is $(8 + 15)^2$, the square of the sum, and $324$ for both results is not what the squares of $8$ and $15$ add to.`,
      },
      {
        question: r`Three straight fence rails of $24$ feet, $26$ feet and $10$ feet are joined end to end to enclose a triangular pen. Is one corner of the pen a right angle, and if so, which two rails meet there?`,
        options: [r`Yes, where the $10$ foot and $24$ foot rails meet`, r`Yes, where the $10$ foot and $26$ foot rails meet`, r`Yes, where the $24$ foot and $26$ foot rails meet`, r`No, because $10 + 24$ does not come to $26$`],
        correctAnswer: 0,
        explanation: r`The two shorter rails give $10^2 + 24^2 = 100 + 576 = 676 = 26^2$, so the pen is a right triangle. The longest rail, $26$ feet, is the hypotenuse, so the right angle is opposite it, where the $10$ foot and $24$ foot rails meet. The right angle can never touch the longest side, and the test compares squares, not the plain sum $10 + 24$.`,
      },
      {
        question: r`A triangular plot of land has sides of $39$ meters, $80$ meters and $89$ meters. Is the corner between the $39$ meter and $80$ meter sides a right angle?`,
        options: [r`No: $39^2 + 80^2 = 7921$, which is below $89^2$`, r`No: $39 + 80 = 119$, which does not equal $89$`, r`Yes: $39^2 + 80^2 = 7921$, which equals $89^2$`, r`Yes: $39 + 80 = 119$, which is more than $89$`],
        correctAnswer: 2,
        explanation: r`$39^2 + 80^2 = 1521 + 6400 = 7921$, and $89^2 = 7921$ as well, so the triangle is a right triangle with the right angle between the two shorter sides. The claim that $7921$ is below $89^2$ is an arithmetic error. Comparing $39 + 80$ with $89$ only shows that a triangle exists; it says nothing about a right angle.`,
      },
    ],
  },
  [r`A person's shadow and a lamp post: which two triangles are similar, and what is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A lamp at the top of a vertical post is $15$ feet above level ground. A person who is $6$ feet tall stands $12$ feet from the base of the post, and the lamp casts the person's shadow directly away from the post. How long is the shadow?`,
        options: [r`$4.8$ feet`, r`$20$ feet`, r`$30$ feet`, r`$8$ feet`],
        correctAnswer: 3,
        explanation: r`Let the shadow be $s$. The large triangle's base runs from the post to the tip of the shadow, $12 + s$: $\frac{6}{s} = \frac{15}{12 + s}$ gives $72 + 6s = 15s$, so $s = 8$ feet. $4.8$ feet uses only the $12$ feet to the person as the large base. $20$ feet is the distance from the post to the tip, and $30$ feet is $15 \times 12 \div 6$.`,
      },
      {
        question: r`A lamp is at the top of a vertical post $9$ meters tall. A child who is $1.5$ meters tall stands on level ground, and the lamp casts the child's shadow, which is $2$ meters long and points directly away from the post. How far is the child from the base of the post?`,
        options: [r`$12$ meters`, r`$10$ meters`, r`$14$ meters`, r`$6$ meters`],
        correctAnswer: 1,
        explanation: r`Height over base is the same in both triangles: $\frac{1.5}{2} = \frac{9}{b}$ gives $b = 12$ meters, which is the distance from the post to the TIP of the shadow. The child is $12 - 2 = 10$ meters from the post. $12$ meters forgets to subtract the shadow, $14$ meters adds it instead, and $6$ meters is just $9 \div 1.5$.`,
      },
      {
        question: r`A lamp at the top of a vertical post is $18$ feet above level ground. A person stands $12$ feet from the base of the post, and the lamp casts the person's shadow, which is $6$ feet long and points directly away from the post. How tall is the person?`,
        options: [r`$6$ feet`, r`$9$ feet`, r`$4$ feet`, r`$12$ feet`],
        correctAnswer: 0,
        explanation: r`The large triangle's base is $12 + 6 = 18$ feet, so $\frac{h}{6} = \frac{18}{18}$ and $h = 6$ feet. $9$ feet uses only the $12$ feet to the person as the large base ($18 \times 6 \div 12$). $4$ feet inverts the ratio ($12 \times 6 \div 18$), and $12$ feet is the distance to the post, not a height.`,
      },
      {
        question: r`A vertical signpost $2$ meters tall stands on level ground $9$ meters from the base of a vertical lamp post. The lamp at the top of the lamp post casts the signpost's shadow, which is $3$ meters long and points directly away from the lamp post. How tall is the lamp post?`,
        options: [r`$6$ meters`, r`$4.5$ meters`, r`$8$ meters`, r`$18$ meters`],
        correctAnswer: 2,
        explanation: r`The large triangle's base runs to the tip of the shadow: $9 + 3 = 12$ meters. So $\frac{H}{12} = \frac{2}{3}$ and $H = 8$ meters. $6$ meters uses only the $9$ meters to the signpost as the base. $4.5$ meters divides $9$ by $2$, and $18$ meters multiplies $9$ by $2$ without using the shadow.`,
      },
      {
        question: r`A lamp at the top of a vertical post is $21$ feet above level ground. A person who is $6$ feet tall stands $10$ feet from the base of the post, and the lamp casts the person's shadow directly away from the post. How far from the base of the post is the tip of the shadow?`,
        options: [r`$4$ feet`, r`$14$ feet`, r`$35$ feet`, r`$16$ feet`],
        correctAnswer: 1,
        explanation: r`Let the shadow be $s$: $\frac{6}{s} = \frac{21}{10 + s}$ gives $60 + 6s = 21s$, so $s = 4$ feet and the tip is $10 + 4 = 14$ feet from the post. $4$ feet is the shadow alone. $35$ feet is $21 \times 10 \div 6$, which uses the distance to the person as the small base, and $16$ feet adds the person's height to that distance.`,
      },
      {
        question: r`A person who is $5.5$ feet tall stands $9$ feet from the base of a vertical lamp post of height $H$ feet. The lamp at the top casts the person's shadow, which is $3$ feet long and points directly away from the post. Which equation gives $H$?`,
        options: [r`$\frac{H}{9} = \frac{5.5}{3}$`, r`$\frac{H}{3} = \frac{5.5}{12}$`, r`$\frac{H}{12} = \frac{5.5}{9}$`, r`$\frac{H}{12} = \frac{5.5}{3}$`],
        correctAnswer: 3,
        explanation: r`Height over base is equal in both triangles. The small triangle is the person over the shadow, $\frac{5.5}{3}$, and the large one is the post over the distance to the tip of the shadow, $\frac{H}{9 + 3}$. Using $9$ as the large base leaves out the shadow. The other two equations pair the wrong bases with the heights.`,
      },
    ],
  },
  [r`In a right triangle, how do you find the altitude drawn to the hypotenuse?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A triangular shelf bracket has a right angle between edges of $8$ inches and $15$ inches, and its third edge is $17$ inches long. A support rod runs from the right-angle corner straight to the third edge and meets it at a right angle. How long is the rod?`,
        options: [r`$\frac{60}{17}$ inches`, r`$\frac{17}{2}$ inches`, r`$\frac{120}{17}$ inches`, r`$\frac{240}{17}$ inches`],
        correctAnswer: 2,
        explanation: r`Write the area two ways: $\frac{1}{2}(8)(15) = \frac{1}{2}(17)(h)$, so $h = \frac{120}{17}$ inches. $\frac{60}{17}$ inches keeps the $\frac{1}{2}$ on one side only. $\frac{17}{2}$ inches is half the third edge, which is not the rod, and $\frac{240}{17}$ inches doubles the product of the two shorter edges.`,
      },
      {
        question: r`A right triangle has legs of length $12$ and $16$. The altitude from the right angle splits the hypotenuse into two segments. What is the length of the shorter segment?`,
        options: [r`$7.2$`, r`$9.6$`, r`$10$`, r`$12.8$`],
        correctAnswer: 0,
        explanation: r`The hypotenuse is $20$, and the segment next to the leg of $12$ is $\frac{12^2}{20} = \frac{144}{20} = 7.2$. $9.6$ is the altitude itself, $\frac{12 \times 16}{20}$. $10$ assumes the altitude cuts the hypotenuse in half, and $12.8$ is the longer segment, $\frac{16^2}{20}$.`,
      },
      {
        question: r`A square tile with sides of $6$ cm is cut along a diagonal, which is $6\sqrt{2}$ cm long. On one of the two triangular pieces, how far is the square corner from the cut edge, measured along a segment perpendicular to the cut?`,
        options: [r`$3$ cm`, r`$6\sqrt{2}$ cm`, r`$\frac{3\sqrt{2}}{2}$ cm`, r`$3\sqrt{2}$ cm`],
        correctAnswer: 3,
        explanation: r`Each piece is a right triangle with legs $6$ and $6$ and hypotenuse $6\sqrt{2}$. Area two ways: $\frac{1}{2}(6)(6) = \frac{1}{2}(6\sqrt{2})(h)$, so $h = \frac{36}{6\sqrt{2}} = 3\sqrt{2}$ cm. $3$ cm halves a side of the tile. $6\sqrt{2}$ cm is the cut itself, and $\frac{3\sqrt{2}}{2}$ cm keeps an extra $\frac{1}{2}$ on one side of the area equation.`,
      },
      {
        question: r`A triangular park has one square corner. Its longest side is $50$ meters, and a straight path from the square corner that meets the longest side at a right angle is $24$ meters long. One of the two sides that form the square corner is $30$ meters long. How long is the other one?`,
        options: [r`$20$ meters`, r`$40$ meters`, r`$80$ meters`, r`$26$ meters`],
        correctAnswer: 1,
        explanation: r`The two ways of writing the area give $(\text{leg})(\text{leg}) = (\text{hypotenuse})(h)$: $30x = 50 \times 24 = 1200$, so $x = 40$ meters. $20$ meters subtracts the known side from the longest side, and $26$ meters subtracts the path from it. $80$ meters doubles the right side by dropping the $\frac{1}{2}$ from only one of the two area expressions.`,
      },
      {
        question: r`A right triangle has an area of $210$ square centimeters and a hypotenuse $29$ centimeters long. How long is the altitude drawn from the right angle to the hypotenuse?`,
        options: [r`$\frac{420}{29}$ cm`, r`$\frac{210}{29}$ cm`, r`$\frac{29}{2}$ cm`, r`$\frac{840}{29}$ cm`],
        correctAnswer: 0,
        explanation: r`With the hypotenuse as the base, the area is $\frac{1}{2}(29)(h) = 210$, so $h = \frac{420}{29}$ cm. $\frac{210}{29}$ cm leaves out the $\frac{1}{2}$. $\frac{29}{2}$ cm is half the hypotenuse, and $\frac{840}{29}$ cm doubles the area twice.`,
      },
      {
        question: r`A triangular metal plate has a right angle between edges of $1.5$ meters and $2$ meters, and its third edge is $2.5$ meters long. A straight weld runs from the right-angle corner to the third edge and meets it at a right angle. How long is the weld?`,
        options: [r`$0.6$ meters`, r`$1.25$ meters`, r`$1.2$ meters`, r`$2.4$ meters`],
        correctAnswer: 2,
        explanation: r`Area two ways: $\frac{1}{2}(1.5)(2) = \frac{1}{2}(2.5)(h)$, so $h = \frac{3}{2.5} = 1.2$ meters. $0.6$ meters keeps an extra $\frac{1}{2}$. $1.25$ meters is half the third edge, and $2.4$ meters doubles the product of the two edges before dividing.`,
      },
    ],
  },
}
