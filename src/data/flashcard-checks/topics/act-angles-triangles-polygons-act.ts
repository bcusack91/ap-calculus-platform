import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-angles-triangles-polygons-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Two lines cross. One angle measures $(4x + 6)^\circ$ and the angle beside it measures $(2x + 18)^\circ$. Do you set them equal or add them to 180?`]: {
    question: r`Two straight fence lines cross. One of the four angles measures $(6x - 10)^\circ$, and the angle directly across from it measures $(2x + 30)^\circ$. What is the measure of each of these two angles?`,
    options: [r`50°`, r`10°`, r`110°`, r`130°`],
    correctAnswer: 0,
    explanation: r`Angles directly across from each other are vertical angles, so they are equal: $6x - 10 = 2x + 30$, $x = 10$, and each angle is 50°. Adding them to 180 instead gives $x = 20$ and 110°. 10 is the value of $x$, and 130° is each angle beside the pair.`,
  },
  [r`A line crosses two parallel lines. How many different angle sizes appear, and how do you use alternate interior angles $(5x - 8)^\circ$ and $(3x + 20)^\circ$?`]: {
    question: r`A straight path crosses two parallel hedges. At the first hedge, an acute angle between the path and the hedge measures $(2x + 20)^\circ$. At the second hedge, an obtuse angle measures $(3x + 10)^\circ$. What is the measure of the obtuse angle?`,
    options: [r`80°`, r`100°`, r`40°`, r`30°`],
    correctAnswer: 1,
    explanation: r`A line crossing parallel lines makes only two angle sizes, and an acute angle plus an obtuse angle is 180°: $5x + 30 = 180$, so $x = 30$ and the obtuse angle is 100°. 80° is the acute angle and 30 is $x$. Setting the angles equal gives $x = 10$ and 40°, but an acute angle cannot equal an obtuse one.`,
  },
  [r`Lines $m$ and $n$ are parallel and point P lies between them. Segment AP makes 28° with $m$ and segment BP makes 41° with $n$, with P to the right of A and B. How do you find angle APB?`]: {
    question: r`Two straight, parallel shelf edges run left to right. A string runs from point A on the upper edge to a hook P between the edges and on to point B on the lower edge, with the hook to the right of A and B. The string bends through 95° at the hook (angle APB), and the upper piece makes a 38° angle with the upper edge. What acute angle does the lower piece make with the lower edge?`,
    options: [r`133°`, r`52°`, r`57°`, r`85°`],
    correctAnswer: 2,
    explanation: r`A line through the hook parallel to the edges splits the 95° bend into a 38° piece and a piece equal to the lower angle (alternate interior angles). So $95 - 38 = 57^\circ$. 133° adds instead of subtracting, 52° is $90 - 38$, and 85° is the supplement of 95°.`,
  },
  [r`In triangle ABC, angle A is 48° and angle B is 67°. Side AC is extended past C to D. What is angle BCD, and what is the shortcut?`]: {
    question: r`In triangle ABC, the exterior angle at C measures $(4x + 6)^\circ$. Angle A measures $(x + 20)^\circ$ and angle B measures $(2x + 16)^\circ$. What is the measure of the interior angle at C?`,
    options: [r`126°`, r`30°`, r`76°`, r`54°`],
    correctAnswer: 3,
    explanation: r`The exterior angle equals the sum of the two interior angles that do not touch it: $4x + 6 = 3x + 36$, so $x = 30$ and the exterior angle is 126°. The interior angle at C makes a straight line with it: $180 - 126 = 54^\circ$. 126° is the exterior angle, 30 is $x$, and 76° is angle B.`,
  },
  [r`One angle of an isosceles triangle measures 50°. What could the other two angles be, and which angles of an isosceles triangle are equal?`]: {
    question: r`A roof truss is a triangle PQR in which sides PQ and QR have the same length. The angle at corner P is 38°. How large is the angle at corner Q?`,
    options: [r`104°`, r`38°`, r`71°`, r`142°`],
    correctAnswer: 0,
    explanation: r`The equal sides PQ and QR are opposite angles R and P, so angle R equals angle P, 38°, and angle Q is $180 - 76 = 104^\circ$. 38° assumes angle Q equals angle P. 71° treats the 38° angle as the vertex angle, and 142° subtracts only one 38° angle.`,
  },
  [r`Two sides of a triangle are 5 and 12. What lengths can the third side have?`]: {
    question: r`A triangle has sides of 9 and 14, and the third side is a whole number. How many different lengths are possible for the third side?`,
    options: [r`19`, r`17`, r`18`, r`23`],
    correctAnswer: 1,
    explanation: r`The third side is between the difference and the sum: $5 < x < 23$, so the whole numbers 6 through 22 work, which is 17 lengths. 19 counts 5 through 23, including the endpoints that lie flat, and 18 includes one endpoint. 23 is the sum of the two sides.`,
  },
  [r`A right triangle has hypotenuse 25 and one leg 7. Do you add or subtract the squares, and what is the other leg?`]: {
    question: r`A kite string 41 meters long is pulled tight from a stake in level ground. The kite is directly above a point 9 meters from the stake. How high is the kite, in meters?`,
    options: [r`32`, r`50`, r`40`, r`1,600`],
    correctAnswer: 2,
    explanation: r`The string is the hypotenuse, so subtract: $41^2 - 9^2 = 1681 - 81 = 1600$, and $\sqrt{1600} = 40$. 1,600 forgets the square root. 32 and 50 subtract or add the lengths without squaring.`,
  },
  [r`Which whole-number right triangles should you know, and do 6, 8 and 11 make a right triangle?`]: {
    question: r`A carpenter marks 15 inches along one board and 36 inches along another board that meets it at a corner. For the corner to be exactly 90°, how far apart should the two marks be, in inches?`,
    options: [r`51`, r`1,521`, r`21`, r`39`],
    correctAnswer: 3,
    explanation: r`The marks are the legs and the distance between them is the hypotenuse. 15-36-39 is the 5-12-13 triple times 3, so the distance is 39. 51 adds the legs, 21 subtracts them, and 1,521 is $39^2$, which forgets the square root.`,
  },
  [r`A 13-foot ladder leans on a wall with its base 5 feet out. The base is pulled out to 12 feet. How far does the top slide down?`]: {
    question: r`A 50-foot ladder on a fire truck first leans against a wall so that its top is 48 feet up. It is then moved so that its top is 40 feet up the same wall. How much farther from the wall is the base the second time, in feet?`,
    options: [r`16`, r`8`, r`30`, r`14`],
    correctAnswer: 0,
    explanation: r`Solve each triangle with the 50-foot ladder as the hypotenuse. First: $\sqrt{2500 - 2304} = 14$ feet out. Second: $\sqrt{2500 - 1600} = 30$ feet out. The base is $30 - 14 = 16$ feet farther. 8 is the change in height, and 30 and 14 are the two distances themselves.`,
  },
  [r`A right triangle's shorter leg is 5, and its hypotenuse is 1 more than its longer leg. How do you find the longer leg?`]: {
    question: r`A rectangular tablet screen has a diagonal of 29 centimeters, and its length is 1 centimeter more than its width. What is the length, in centimeters?`,
    options: [r`20`, r`21`, r`14`, r`28`],
    correctAnswer: 1,
    explanation: r`Let the width be $x$: $x^2 + (x + 1)^2 = 841$, so $x^2 + x - 420 = 0$ and $x = 20$. The length is 21 (the 20-21-29 triple). 20 is the width, 14 halves the diagonal, and 28 subtracts 1 from the diagonal.`,
  },
  [r`What are the sides of a 45°-45°-90° triangle? Find the hypotenuse when a leg is 6, and the leg when the hypotenuse is 10.`]: {
    question: r`An isosceles right triangle has a hypotenuse of 8. What is the area of the triangle?`,
    options: [r`$32$`, r`$64$`, r`$16$`, r`$8\sqrt{2}$`],
    correctAnswer: 2,
    explanation: r`Each leg is $\frac{8}{\sqrt{2}} = 4\sqrt{2}$, so the area is $\frac{1}{2} \times 4\sqrt{2} \times 4\sqrt{2} = \frac{1}{2} \times 32 = 16$. 32 forgets the $\frac{1}{2}$. 64 treats 8 as a leg and also forgets the $\frac{1}{2}$, and $8\sqrt{2}$ is the hypotenuse of a triangle with legs of 8.`,
  },
  [r`What are the sides of a 30°-60°-90° triangle, and which side do you find first? Find the other sides when the leg across from 60° is 12.`]: {
    question: r`A straight wheelchair ramp is 12 feet long and makes a 30° angle with the level ground. How high does the ramp rise, in feet?`,
    options: [r`$6\sqrt{3}$`, r`$4\sqrt{3}$`, r`$24$`, r`$6$`],
    correctAnswer: 3,
    explanation: r`The ramp is the hypotenuse, and the rise is across from the 30° angle, so it is the short leg: half of 12, which is 6. $6\sqrt{3}$ is the horizontal distance, the leg across from 60°. $4\sqrt{3}$ divides 12 by $\sqrt{3}$, and 24 doubles the hypotenuse.`,
  },
  [r`A 5-foot post casts a 3-foot shadow, and at the same time a tree casts a 21-foot shadow. How tall is the tree, and what is the trap?`]: {
    question: r`Triangle ABC is similar to triangle XYZ, with A matching X, B matching Y and C matching Z. If $AB = 12$, $BC = 15$ and $XY = 8$, what is YZ?`,
    options: [r`10`, r`11`, r`22.5`, r`12`],
    correctAnswer: 0,
    explanation: r`The scale factor from ABC to XYZ is $8 \div 12 = \frac{2}{3}$, so $YZ = 15 \times \frac{2}{3} = 10$. 11 subtracts the same 4 from each side, which is not how similar figures work. 22.5 flips the factor, and 12 copies AB.`,
  },
  [r`In triangle ABC, D is on AB and E is on AC with DE parallel to BC. If $AD = 4$, $DB = 8$ and $DE = 5$, what is BC?`]: {
    question: r`In triangle PQR, S is on PQ and T is on PR so that ST is parallel to QR. If $PT = 4$, $TR = 6$ and $PQ = 15$, what is PS?`,
    options: [r`10`, r`6`, r`9`, r`7.5`],
    correctAnswer: 1,
    explanation: r`Triangle PST is similar to triangle PQR, so compare PT with the whole side $PR = 10$: $\frac{PS}{15} = \frac{4}{10}$, and $PS = 6$. 10 uses the pieces, $\frac{4}{6}$ of 15. 9 is the leftover piece SQ, and 7.5 is half of PQ.`,
  },
  [r`What do the interior and the exterior angles of a polygon add to? How many sides does a regular polygon with 144° interior angles have?`]: {
    question: r`A hexagon has two right angles, and its other four angles are all equal. What is the measure of each of the other four angles?`,
    options: [r`45°`, r`120°`, r`135°`, r`225°`],
    correctAnswer: 2,
    explanation: r`A hexagon's interior angles add to $(6 - 2) \times 180 = 720^\circ$. The two right angles use 180°, leaving 540° for four equal angles: 135° each. 45° shares out $360 - 180$, as if the total were 360°. 120° is the angle of a regular hexagon, and 225° uses $6 \times 180$ without subtracting 2.`,
  },
  [r`In parallelogram ABCD, angle A is $(3x + 10)^\circ$ and angle B is $(2x + 20)^\circ$. Equal or add to 180, and what is angle A?`]: {
    question: r`In parallelogram WXYZ, angle W is 4 times as large as angle X. What is the measure of angle Y?`,
    options: [r`36°`, r`72°`, r`18°`, r`144°`],
    correctAnswer: 3,
    explanation: r`Neighboring angles W and X add to 180°: $4X + X = 180$, so $X = 36^\circ$ and $W = 144^\circ$. Angle Y is opposite W, so it is also 144°. 36° is angle X (and Z). 72° and 18° come from using 90° as the total.`,
  },
}
