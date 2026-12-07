import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-angles-triangles`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Parallel lines are cut by a transversal. Which angles are equal?`]: {
    question: r`Elm Street and Oak Street are straight and parallel, and straight Main Street crosses both of them. Look only at the strip of land between Elm and Oak. The corner at Elm on the west side of Main measures $(3x + 10)^{\circ}$, and the corner at Oak on the east side of Main measures $(5x - 30)^{\circ}$. How large is each of these two corners?`,
    options: [r`$20^{\circ}$`, r`$70^{\circ}$`, r`$85^{\circ}$`, r`$110^{\circ}$`],
    correctAnswer: 1,
    explanation: r`The corners are between the parallel streets and on opposite sides of the crossing street, so they are alternate interior angles and are equal: $3x + 10 = 5x - 30$, which gives $x = 20$ and an angle of $3(20) + 10 = 70^{\circ}$. $20^{\circ}$ is the value of $x$, not the angle. $85^{\circ}$ comes from setting the two angles to add to $180^{\circ}$, which is the rule for same-side interior angles, and $110^{\circ}$ is the supplement of the right answer.`,
  },
  [r`Similar triangles: what is true about their angles and sides?`]: {
    question: r`In triangle $ABC$, point $D$ is on side $AB$ and point $E$ is on side $AC$, and segment $DE$ is parallel to side $BC$. If $AD = 6$, $DB = 12$ and $DE = 8$, what is the length of $BC$?`,
    options: [r`$4$`, r`$16$`, r`$20$`, r`$24$`],
    correctAnswer: 3,
    explanation: r`The parallel segment cuts off triangle $ADE$, which is similar to triangle $ABC$, and side $AD = 6$ matches the whole side $AB = 6 + 12 = 18$. So $\frac{BC}{8} = \frac{18}{6}$ and $BC = 24$. $16$ comes from matching $AD$ with $DB$ instead of with $AB$, $4$ uses that same wrong pair upside down, and $20$ adds $12$ to $DE$ instead of using a ratio.`,
  },
  [r`Pythagorean theorem?`]: {
    question: r`An isosceles triangle has two sides of length $17$ and a base of length $16$. A segment drawn from the top vertex perpendicular to the base meets the base at its midpoint. What is the length of that segment?`,
    options: [r`$9$`, r`$\sqrt{33}$`, r`$15$`, r`$\sqrt{353}$`],
    correctAnswer: 2,
    explanation: r`The segment makes a right triangle with hypotenuse $17$ and one leg equal to half the base, $8$. So $h^2 = 17^2 - 8^2 = 289 - 64 = 225$ and $h = 15$. $\sqrt{33}$ uses the whole base $16$ as the leg, $\sqrt{353}$ adds the squares as if $17$ were a leg, and $9$ just subtracts $8$ from $17$ without squaring.`,
  },
  [r`Special right triangles?`]: {
    question: r`An equilateral triangle has sides of length $14$. Its height, drawn from one vertex perpendicular to the opposite side, splits it into two congruent right triangles with angles of $30^{\circ}$, $60^{\circ}$ and $90^{\circ}$. What is the height?`,
    options: [r`$7\sqrt{3}$`, r`$7\sqrt{2}$`, r`$14\sqrt{3}$`, r`$14\sqrt{2}$`],
    correctAnswer: 0,
    explanation: r`Each half is a 30-60-90 triangle with hypotenuse $14$, so the short leg is $7$ and the long leg, which is the height, is $7\sqrt{3}$. $14\sqrt{3}$ multiplies the hypotenuse by $\sqrt{3}$ instead of the short leg. $7\sqrt{2}$ and $14\sqrt{2}$ use the $\sqrt{2}$ of the 45-45-90 pattern, which does not apply to these angles.`,
  },
  [r`What are the side ratios in a 30-60-90 triangle?`]: {
    question: r`A straight ramp is $18$ feet long and makes a $30^{\circ}$ angle with the level ground. The top of the ramp is directly above a point on the ground, so the ramp, the ground and the vertical rise form a right triangle. What is the horizontal distance along the ground covered by the ramp?`,
    options: [r`$9$ feet`, r`$6\sqrt{3}$ feet`, r`$9\sqrt{3}$ feet`, r`$18\sqrt{3}$ feet`],
    correctAnswer: 2,
    explanation: r`The ramp is the hypotenuse, so the short leg (the rise, opposite the $30^{\circ}$ angle) is $9$ feet and the long leg (the ground distance, opposite the $60^{\circ}$ angle) is $9\sqrt{3}$ feet. $9$ feet is the rise, not the ground distance. $18\sqrt{3}$ feet multiplies the hypotenuse by $\sqrt{3}$, and $6\sqrt{3}$ feet divides the hypotenuse by $\sqrt{3}$.`,
  },
  [r`What are the side ratios in a 45-45-90 triangle?`]: {
    question: r`A square cloth napkin is folded once along its diagonal, so the folded napkin is a triangle whose longest edge is the fold. The fold is $12$ inches long. In square inches, how much table does the folded napkin cover?`,
    options: [r`$18$`, r`$36$`, r`$72$`, r`$36\sqrt{2}$`],
    correctAnswer: 1,
    explanation: r`The folded napkin is a 45-45-90 triangle whose hypotenuse is the fold, so each leg is $\frac{12}{\sqrt{2}} = 6\sqrt{2}$ and the area is $\frac{1}{2}(6\sqrt{2})(6\sqrt{2}) = 36$. $72$ leaves out the $\frac{1}{2}$ (it is the area of the unfolded square). $18$ takes each leg to be $6$, half the fold, and $36\sqrt{2}$ multiplies by $\sqrt{2}$ once more than the pattern allows.`,
  },
  [r`What are the most common Pythagorean triples?`]: {
    question: r`A vertical mast stands on level ground. A straight cable $51$ feet long runs from the top of the mast to a point on the ground $24$ feet from the foot of the mast. How tall is the mast?`,
    options: [r`$27$ feet`, r`$32$ feet`, r`$75$ feet`, r`$45$ feet`],
    correctAnswer: 3,
    explanation: r`$24 = 3 \times 8$ and $51 = 3 \times 17$, so this is the 8-15-17 triple multiplied by $3$ and the mast is $3 \times 15 = 45$ feet tall. $27$ feet subtracts the two lengths and $75$ feet adds them, with no squaring. $32$ feet treats $24$ as the $3$ in a 3-4-5 triple, but that triangle would have hypotenuse $40$, not $51$.`,
  },
  [r`What is the Triangle Inequality Theorem?`]: {
    question: r`Two sides of a triangle have lengths $6$ and $11$. The length of the third side is a whole number. How many different values are possible for the third side?`,
    options: [r`$11$`, r`$10$`, r`$12$`, r`$13$`],
    correctAnswer: 0,
    explanation: r`The third side must be greater than $11 - 6 = 5$ and less than $11 + 6 = 17$, so it can be any whole number from $6$ through $16$, which is $11$ values. $13$ counts $5$ and $17$ as well, but those lengths give a flat figure, not a triangle. $12$ is $17 - 5$ and $10$ is $16 - 6$: both are subtractions that miscount the list.`,
  },
  [r`Vertical, supplementary and complementary angles: what does each pair add to or equal?`]: {
    question: r`The supplement of an angle is $4$ times as large as the complement of the same angle. What is the measure of the angle?`,
    options: [r`$18^{\circ}$`, r`$30^{\circ}$`, r`$36^{\circ}$`, r`$60^{\circ}$`],
    correctAnswer: 3,
    explanation: r`Call the angle $a$. Its supplement is $180 - a$ and its complement is $90 - a$, so $180 - a = 4(90 - a)$, which gives $3a = 180$ and $a = 60^{\circ}$. $30^{\circ}$ is the complement, not the angle. $36^{\circ}$ comes from $a + 4a = 180$ and $18^{\circ}$ from $a + 4a = 90$: both wrongly make the other angle $4$ times the angle itself.`,
  },
  [r`What do the three angles of a triangle add to, and what do the two acute angles of a right triangle add to?`]: {
    question: r`A straight ladder leans against a vertical wall, with its foot on level ground. The angle the ladder makes with the ground is $24^{\circ}$ larger than the angle it makes with the wall. What angle does the ladder make with the ground?`,
    options: [r`$33^{\circ}$`, r`$57^{\circ}$`, r`$78^{\circ}$`, r`$102^{\circ}$`],
    correctAnswer: 1,
    explanation: r`The wall and the ground meet at $90^{\circ}$, so the ladder's two angles are the acute angles of a right triangle and add to $90^{\circ}$: $x + (x + 24) = 90$ gives $x = 33$ and an angle with the ground of $57^{\circ}$. $33^{\circ}$ is the angle with the wall. $78^{\circ}$ and $102^{\circ}$ come from making those two angles add to $180^{\circ}$, which forgets that the right angle already uses $90^{\circ}$.`,
  },
  [r`What does the exterior angle theorem say?`]: {
    question: r`In triangle $ABC$, side $BC$ is extended past $C$ to form an exterior angle at $C$ that measures $(5x)^{\circ}$. The interior angle at $A$ measures $(2x + 10)^{\circ}$ and the interior angle at $B$ measures $50^{\circ}$. What is the measure of the interior angle at $C$?`,
    options: [r`$80^{\circ}$`, r`$20^{\circ}$`, r`$50^{\circ}$`, r`$100^{\circ}$`],
    correctAnswer: 0,
    explanation: r`The exterior angle equals the sum of the two interior angles not next to it: $5x = (2x + 10) + 50$, so $x = 20$ and the exterior angle is $100^{\circ}$. The interior angle at $C$ makes a straight line with it, so it is $180 - 100 = 80^{\circ}$. $100^{\circ}$ is the exterior angle, $20^{\circ}$ is $x$, and $50^{\circ}$ is the size of the angles at $A$ and $B$.`,
  },
  [r`How do you test whether three side lengths make a right triangle?`]: {
    question: r`A triangle has side lengths $11$, $60$ and $61$. Which check correctly decides whether it is a right triangle?`,
    options: [
      r`$11 + 60 = 71 > 61$, so it is a right triangle`,
      r`$11^2 + 61^2 \neq 60^2$, so it is not a right triangle`,
      r`$11^2 + 60^2 = 3721 = 61^2$, so it is a right triangle`,
      r`$(11 + 60)^2 = 5041 \neq 61^2$, so it is not a right triangle`,
    ],
    correctAnswer: 2,
    explanation: r`Square the two shorter sides and add: $121 + 3600 = 3721$, which equals $61^2$, so it is a right triangle. Comparing $11 + 60$ with $61$ only shows that a triangle can be formed. The check with $60^2$ alone on one side puts the longest side in the wrong place, and squaring the sum $11 + 60$ is not the same as adding the squares.`,
  },
  [r`A person's shadow and a lamp post: which two triangles are similar, and what is the trap?`]: {
    question: r`A person who is $5$ feet tall stands on level ground $12$ feet from the base of a vertical lamp post. The lamp at the top of the post casts the person's shadow, which is $4$ feet long and points directly away from the post. How tall is the lamp post?`,
    options: [r`$20$ feet`, r`$15$ feet`, r`$12.8$ feet`, r`$9.6$ feet`],
    correctAnswer: 0,
    explanation: r`The large triangle's base runs from the post to the tip of the shadow, $12 + 4 = 16$ feet, so $\frac{h}{16} = \frac{5}{4}$ and $h = 20$ feet. $15$ feet uses only the $12$ feet to the person as the base. $12.8$ feet and $9.6$ feet turn the ratio upside down ($\frac{4}{5}$ instead of $\frac{5}{4}$), with bases of $16$ and $12$.`,
  },
  [r`In a right triangle, how do you find the altitude drawn to the hypotenuse?`]: {
    question: r`A triangular garden bed has one square corner. The two edges that meet at the square corner are $5$ meters and $12$ meters long. A straight path runs from the square corner to the third edge and meets that edge at a right angle. How long is the path?`,
    options: [r`$\frac{30}{13}$ meters`, r`$\frac{13}{2}$ meters`, r`$\frac{120}{13}$ meters`, r`$\frac{60}{13}$ meters`],
    correctAnswer: 3,
    explanation: r`The path is the altitude to the hypotenuse. The hypotenuse is $13$ and the area is $\frac{1}{2}(5)(12) = 30$. Writing the area with the hypotenuse as base, $\frac{1}{2}(13)(h) = 30$, gives $h = \frac{60}{13}$. $\frac{30}{13}$ forgets the $\frac{1}{2}$ on the hypotenuse side and $\frac{120}{13}$ forgets it on the legs side. $\frac{13}{2}$ is half the hypotenuse, not the altitude.`,
  },
}
