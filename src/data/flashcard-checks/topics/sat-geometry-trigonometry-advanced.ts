import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-geometry-trigonometry-advanced`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Two angles of elevation to the top of a tower are measured from points $d$ apart on the same side of it. How do you set up the height?`]: {
    question: r`From a point on level ground, the angle of elevation to the top of a flagpole has a tangent of $0.5$. From a point $30$ ft closer to the pole, on the same side, the angle of elevation is $45^{\circ}$. How tall is the flagpole, in feet?`,
    options: [r`$30$`, r`$10$`, r`$15$`, r`$60$`],
    correctAnswer: 0,
    explanation: r`With height $h$, the far point is $\frac{h}{0.5} = 2h$ from the base and the near point is $h$ from it, so $2h - h = 30$ and $h = 30$. $15$ is $30 \times 0.5$, which treats the walk as the whole distance to the pole. $60$ is the far ground distance, and $10$ adds the two distances as if the points were on opposite sides.`,
  },
  [r`Two observers on opposite sides of a balloon, in line with the point below it, sight it at two angles. Do their ground distances add or subtract?`]: {
    question: r`A balloon floats above a point on level ground between two observers, who stand $90$ m apart in line with that point. One sights the balloon at $45^{\circ}$, and the other at an angle whose tangent is $0.5$. How high is the balloon, in meters?`,
    options: [r`$45$`, r`$30$`, r`$60$`, r`$90$`],
    correctAnswer: 1,
    explanation: r`The ground distances are $h$ and $\frac{h}{0.5} = 2h$, and on opposite sides they add: $h + 2h = 90$, so $h = 30$. $90$ comes from subtracting the distances, $2h - h = 90$, which fits observers on the same side. $60$ is one observer's ground distance and $45$ is $90 \times 0.5$.`,
  },
  [r`From a roof, you know the angle of depression to a shorter building's base and to its roof. How do you find the shorter building's height?`]: {
    question: r`A camera on a rooftop $40$ m above the street films a lower building across the way. Looking down to that building's foot takes an angle of $45^{\circ}$ below horizontal, and looking down to its top takes an angle whose tangent is $0.25$. How tall is the lower building, in meters?`,
    options: [r`$10$`, r`$40$`, r`$30$`, r`$50$`],
    correctAnswer: 2,
    explanation: r`The foot sighting gives the gap: $\frac{40}{\tan 45^{\circ}} = 40$ m. The top sighting drops $40 \times 0.25 = 10$ m below the camera, so the building is $40 - 10 = 30$ m tall. $10$ is the drop, not the height. $40$ is the gap, and $50$ adds the drop instead of subtracting it.`,
  },
  [r`A stem gives $\sin A = \frac{9}{41}$ and a hypotenuse of $82$, then asks for area or perimeter.`]: {
    question: r`A triangular sail has a square corner at $C$. At corner $A$, $\tan A = \frac{3}{4}$, and the edge $AB$ opposite the square corner is $35$ ft long. What is the area of the sail, in square feet?`,
    options: [r`$6$`, r`$294$`, r`$84$`, r`$588$`],
    correctAnswer: 1,
    explanation: r`The sides are $3k$, $4k$ and $5k$, and $5k = 35$ gives $k = 7$, so the legs are $21$ and $28$ and the area is $\frac{1}{2}(21)(28) = 294$. $6$ is the area of the unscaled $3$-$4$-$5$ triangle. $84$ is the perimeter, and $588$ leaves out the half.`,
  },
  [r`Which Pythagorean triples should be instant recognition at this tier?`]: {
    question: r`A rectangular field is $27$ m wide and $120$ m long. How long, in meters, is a straight path from one corner to the opposite corner?`,
    options: [r`$121$`, r`$125$`, r`$123$`, r`$147$`],
    correctAnswer: 2,
    explanation: r`Both sides are multiples of $3$: $27 = 3(9)$ and $120 = 3(40)$, so the path is the hypotenuse of a $9$-$40$-$41$ triangle scaled by $3$, which is $3(41) = 123$ m. $147$ adds the two sides. $121$ and $125$ are near guesses that do not satisfy $27^{2} + 120^{2} = c^{2}$.`,
  },
  [r`The base of a ladder is pulled farther from the wall. How do you find how far the top slides down?`]: {
    question: r`A $25$-foot ladder rests against the side of a house, its foot $7$ feet out on flat ground. A painter drags the foot $13$ feet farther out while the top stays against the siding. How far does the top drop, in feet?`,
    options: [r`$11$`, r`$9$`, r`$13$`, r`$15$`],
    correctAnswer: 1,
    explanation: r`At first the top is at $\sqrt{25^{2} - 7^{2}} = 24$ feet. With the base at $20$ feet, the top is at $\sqrt{25^{2} - 20^{2}} = 15$ feet, a slide of $24 - 15 = 9$ feet. $13$ assumes the top drops as far as the base moves. $15$ is the new height, and $11$ subtracts the $13$ feet from the old height.`,
  },
  [r`A stem reads $\sin(\text{expression}_1) = \cos(\text{expression}_2)$.`]: {
    question: r`The angles $(5x - 2)^{\circ}$ and $(x + 2)^{\circ}$ are both acute, and $\sin(5x - 2^{\circ}) = \cos(x + 2^{\circ})$. Solve for $x$.`,
    options: [r`$1$`, r`$30$`, r`$15$`, r`$73$`],
    correctAnswer: 2,
    explanation: r`A sine equals a cosine when the angles are complementary: $(5x - 2) + (x + 2) = 90$, so $6x = 90$ and $x = 15$. $1$ comes from setting the two expressions equal, and $30$ from making them add to $180$. $73$ is the first angle, $5x - 2$, at the correct $x$.`,
  },
  [r`In a right triangle with acute angles $D$ and $F$, how are the trig ratios of $F$ related to those of $D$?`]: {
    question: r`Triangle $XYZ$ has a square corner at $Y$, and $\tan X = \frac{7}{24}$. Compute $\tan Z$.`,
    options: [r`$\frac{7}{24}$`, r`$\frac{24}{7}$`, r`$\frac{7}{25}$`, r`$\frac{24}{25}$`],
    correctAnswer: 1,
    explanation: r`$X$ and $Z$ are the acute angles of the triangle, so the side opposite one is adjacent to the other and $\tan Z = \frac{1}{\tan X} = \frac{24}{7}$. $\frac{7}{24}$ repeats $\tan X$. $\frac{7}{25}$ and $\frac{24}{25}$ are the sine and cosine of $X$, which bring in the hypotenuse.`,
  },
  [r`A line parallel to one side of a triangle cuts it, with $AD:DB = 3:4$. What is the area ratio, and what is the trap?`]: {
    question: r`In triangle $ABC$, segment $\overline{DE}$ is parallel to $\overline{BC}$, with $D$ on side $AB$, $E$ on side $AC$, and $AD:DB = 1:4$. The area of triangle $ABC$ is $100$. What is the area of triangle $ADE$?`,
    options: [r`$6.25$`, r`$20$`, r`$4$`, r`$25$`],
    correctAnswer: 2,
    explanation: r`Part to whole first: $AD:AB = 1:5$, so the areas are in the ratio $1:25$ and triangle $ADE$ has area $\frac{100}{25} = 4$. $6.25$ squares the part-to-part ratio $1:4$. $20$ uses the unsquared $\frac{1}{5}$, and $25$ uses the unsquared $\frac{1}{4}$.`,
  },
  [r`Two similar figures, and the item gives the DIFFERENCE of their areas rather than either area.`]: {
    question: r`Two similar triangles have corresponding sides of length $5$ and $10$. The larger triangle's area exceeds the smaller one's by $36$ square units. What is the area of the smaller triangle, in square units?`,
    options: [r`$9$`, r`$36$`, r`$48$`, r`$12$`],
    correctAnswer: 3,
    explanation: r`The linear factor is $2$, so the areas are $A$ and $4A$, and $4A - A = 3A = 36$ gives $A = 12$. $9$ divides the difference by $k^{2} = 4$ instead of $k^{2} - 1$. $36$ uses $k - 1 = 1$, and $48$ is the larger triangle.`,
  },
  [r`You know a triangle's area from one base. How do you get the altitude to a different side?`]: {
    question: r`Two straight fences meet at a square corner, and a triangular garden bed runs $5$ m along one and $12$ m along the other. A path goes from that corner straight to the bed's long edge, meeting it at a right angle. How long is the path, in meters?`,
    options: [r`$\frac{30}{13}$`, r`$\frac{25}{13}$`, r`$\frac{60}{13}$`, r`$\frac{13}{2}$`],
    correctAnswer: 2,
    explanation: r`The bed is a right triangle with legs $5$ and $12$, so its long edge is $13$ and its area is $\frac{1}{2}(5)(12) = 30$. The path is the altitude to the long edge: $30 = \frac{1}{2}(13)h$, so $h = \frac{60}{13}$. $\frac{30}{13}$ divides the area by $13$ without doubling. $\frac{25}{13}$ is a piece of the long edge, and $\frac{13}{2}$ is half of it.`,
  },
  [r`A point with one unknown coordinate is a given distance from a known point. How many values does the distance equation give?`]: {
    question: r`A point $(a, 3)$, with $a > 2$, lies $10$ units from $(2, -5)$ in the $xy$-plane. What is the value of $a$?`,
    options: [r`$-4$`, r`$6$`, r`$38$`, r`$8$`],
    correctAnswer: 3,
    explanation: r`$(a - 2)^{2} + 8^{2} = 10^{2}$, so $(a - 2)^{2} = 36$ and $a - 2 = 6$ or $-6$, which gives $a = 8$ or $a = -4$. The condition $a > 2$ keeps $8$. $-4$ is the rejected value. $6$ is $a - 2$, not $a$, and $38$ skips the square root.`,
  },
  [r`$M$ is the midpoint of $\overline{AB}$ and you know $A$ and $M$. How do you recover $B$?`]: {
    question: r`On a coordinate grid, $M(1, 4)$ sits exactly halfway between $A(-5, 2)$ and an unknown point $B$. Where is $B$?`,
    options: [r`$(7, 6)$`, r`$(6, 2)$`, r`$(-2, 3)$`, r`$(-11, 0)$`],
    correctAnswer: 0,
    explanation: r`$B = 2M - A = (2 + 5, 8 - 2) = (7, 6)$: the step from $A$ to $M$, which is $(6, 2)$, is taken once more from $M$. $(6, 2)$ is that step, $M - A$, not the point. $(-2, 3)$ is the midpoint of $A$ and $M$, and $(-11, 0)$ is $2A - M$.`,
  },
  [r`A point is a set distance along a line of slope $\frac{8}{15}$ from a known point. What is the fast route?`]: {
    question: r`A straight trail on a map has slope $\frac{3}{4}$ and starts at $(-5, 2)$. A hiker walks $20$ units along it toward larger $x$. What is the hiker's final $y$-coordinate?`,
    options: [r`$12$`, r`$-10$`, r`$11$`, r`$14$`],
    correctAnswer: 3,
    explanation: r`A slope of $\frac{3}{4}$ is a step of $4$ right and $3$ up, which covers $5$ units. Twenty units is four steps: $16$ right and $12$ up, so $Q = (11, 14)$. $12$ is the change in $y$ without the starting $2$, and $11$ is the $x$-coordinate. $-10$ moves to the left, which lowers $y$ by $12$.`,
  },
  [r`A point is equidistant from $A$ and $B$. Where must it lie?`]: {
    question: r`A charging station will go on the $x$-axis, equally far from two houses at $(0, 4)$ and $(6, 2)$. What is the station's $x$-coordinate?`,
    options: [r`$3$`, r`$2$`, r`$12$`, r`$4$`],
    correctAnswer: 1,
    explanation: r`Set the squared distances equal: $x^{2} + 16 = (x - 6)^{2} + 4$. The $x^{2}$ terms cancel, leaving $16 = -12x + 40$, so $x = 2$. $3$ is the $x$-coordinate of the midpoint of the two houses. $12$ draws the bisector with the slope of the segment between the houses, $-\frac{1}{3}$, and $4$ uses slope $-3$, the reciprocal without the sign change.`,
  },
  [r`'How far is the point from the line?' in the $xy$-plane: which distance does the question mean?`]: {
    question: r`A sprinkler at $(1, 2)$ will be joined to the straight water main $3x + 4y = 36$ by the shortest possible hose. How long is the hose, in grid units?`,
    options: [r`$5$`, r`$6.25$`, r`$8.33$`, r`$25$`],
    correctAnswer: 0,
    explanation: r`The shortest distance is perpendicular: $\frac{|3(1) + 4(2) - 36|}{\sqrt{3^{2} + 4^{2}}} = \frac{25}{5} = 5$. $6.25$ is the vertical distance, up to $(1, 8.25)$ on the line. $8.33$ is the horizontal distance, and $25$ leaves out the division by $5$.`,
  },
  [r`You need the area of a triangle or quadrilateral given only its vertices in the $xy$-plane.`]: {
    question: r`A triangular flower bed has corners at $(1, 1)$, $(7, 3)$, and $(3, 6)$ on a grid measured in meters. How many square meters does it cover?`,
    options: [r`$13$`, r`$17$`, r`$30$`, r`$26$`],
    correctAnswer: 0,
    explanation: r`Box it: $x$ from $1$ to $7$ and $y$ from $1$ to $6$ give a $6$ by $5$ rectangle of area $30$. The corner triangles have areas $\frac{1}{2}(6)(2) = 6$, $\frac{1}{2}(4)(3) = 6$ and $\frac{1}{2}(2)(5) = 5$, so the triangle is $30 - 17 = 13$. $17$ is the corner triangles and $30$ is the box. $26$ is double the area, the parallelogram on the same sides.`,
  },
  [r`Triangle $ABP$ is formed by two lines that meet at $P$ and by the $y$-axis, which the lines hit at $A$ and $B$. What are its base and height?`]: {
    question: r`Lines $y = 2x + 3$ and $y = -x + 9$ meet each other at $P$. The first hits the $y$-axis at $A$ and the second at $B$. Compute the area of triangle $ABP$.`,
    options: [r`$12$`, r`$21$`, r`$42$`, r`$6$`],
    correctAnswer: 3,
    explanation: r`$2x + 3 = -x + 9$ gives $P = (2, 7)$. The base $\overline{AB}$ runs along the $y$-axis from $3$ to $9$, so it is $6$, and the height is the distance from $P$ to that axis, its $x$-coordinate $2$. The area is $\frac{1}{2}(6)(2) = 6$. $21$ uses the $y$-coordinate $7$ as the height, and $12$ and $42$ leave out the half.`,
  },
  [r`Three vertices of a rectangle are given. How do you tell which two segments are sides?`]: {
    question: r`A rectangular garden has three of its corners at $(-3, 8)$, $(3, 0)$, and $(7, 3)$. What is its area?`,
    options: [r`$50$`, r`$25$`, r`$30$`, r`$55.9$`],
    correctAnswer: 0,
    explanation: r`From $(3, 0)$ the slope to $(7, 3)$ is $\frac{3}{4}$ and the slope to $(-3, 8)$ is $-\frac{4}{3}$, so the right angle is at $(3, 0)$. The sides are $\sqrt{4^{2} + 3^{2}} = 5$ and $\sqrt{6^{2} + 8^{2}} = 10$, so the area is $50$. $25$ is the triangle on the three points, and $30$ is the perimeter. $55.9$ multiplies a side by the diagonal, $\sqrt{125}$.`,
  },
  [r`You have computed a correct number in a hard geometry item. What is the last check before choosing an answer?`]: {
    question: r`A rectangular patio has a diagonal of $13$ m and one side of $5$ m. Edging costs $4$ dollars per meter. A student correctly finds the other side, $12$ m, and the area, $60$ square meters. What is the cost, in dollars, of edging the whole patio?`,
    options: [r`$240$`, r`$48$`, r`$34$`, r`$136$`],
    correctAnswer: 3,
    explanation: r`"Per meter" means the edging follows the perimeter: $2(5 + 12) = 34$ m, which costs $34 \times 4 = 136$ dollars. $240$ prices the area, which the question never asks for. $48$ prices one side, and $34$ is the perimeter, one step before the cost.`,
  },
}
