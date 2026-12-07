import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-circles-coordinate-geometry`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Distance formula?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two tent pegs are marked on a campsite grid, measured in feet, at $(2, -1)$ and $(9, 23)$. A rope is pulled tight between them. How long is the rope, in feet?`,
        options: [r`$\sqrt{527}$`, r`$25$`, r`$31$`, r`$\sqrt{31}$`],
        correctAnswer: 1,
        explanation: r`The differences are $9 - 2 = 7$ and $23 - (-1) = 24$, so $d = \sqrt{7^2 + 24^2} = \sqrt{625} = 25$. Adding the differences gives $31$, taking the root of their sum without squaring gives $\sqrt{31}$, and subtracting the squares gives $\sqrt{527}$.`,
      },
      {
        question: r`A surveyor marks stake $P$ at $(-4, 3)$ and stake $Q$ at $(8, y)$ on a site plan, where $y < 3$. A tape pulled straight between the stakes reads $20$ units. What is the value of $y$?`,
        options: [r`$-13$`, r`$-5$`, r`$19$`, r`$-17$`],
        correctAnswer: 0,
        explanation: r`The horizontal difference is $12$, so $12^2 + (y - 3)^2 = 400$ gives $(y - 3)^2 = 256$ and $y - 3 = \pm 16$. Since $y < 3$, $y = 3 - 16 = -13$. The value $19$ takes the wrong sign, $-5$ comes from $20 - 12 = 8$ with no squares, and $-17$ subtracts the whole $20$.`,
      },
      {
        question: r`A robot moves in a straight line across a factory floor grid from $(-1, 4)$ to $(5, -2)$. What is the length of its path, in grid units?`,
        options: [r`$2\sqrt{13}$`, r`$12$`, r`$72$`, r`$6\sqrt{2}$`],
        correctAnswer: 3,
        explanation: r`The differences are $5 - (-1) = 6$ and $-2 - 4 = -6$, so $d = \sqrt{36 + 36} = \sqrt{72} = 6\sqrt{2}$. The answer $72$ leaves out the square root, $12$ adds the two differences, and $2\sqrt{13}$ uses $5 - 1 = 4$ for the horizontal difference.`,
      },
      {
        question: r`A triangular garden bed has corners at $A(1, 1)$, $B(7, 9)$ and $C(7, 1)$ on a plan measured in meters. What is the perimeter of the bed, in meters?`,
        options: [r`$28$`, r`$114$`, r`$24$`, r`$14$`],
        correctAnswer: 2,
        explanation: r`$AC = 6$ and $BC = 8$ are horizontal and vertical. $AB = \sqrt{6^2 + 8^2} = \sqrt{100} = 10$, so the perimeter is $6 + 8 + 10 = 24$. The answer $14$ leaves out $AB$, $28$ takes $AB$ as $6 + 8$, and $114$ uses $100$ for $AB$ without the square root.`,
      },
      {
        question: r`In the $xy$-plane, a circle has its center at $(3, -2)$ and passes through the point $(-2, 10)$. What is the diameter of the circle?`,
        options: [r`$13$`, r`$34$`, r`$2\sqrt{119}$`, r`$26$`],
        correctAnswer: 3,
        explanation: r`The radius is the distance from the center to the point: $\sqrt{(-5)^2 + 12^2} = \sqrt{169} = 13$, so the diameter is $26$. The answer $13$ is only the radius, $34$ doubles $5 + 12$, and $2\sqrt{119}$ subtracts the squares instead of adding them.`,
      },
      {
        question: r`On a trail map, each grid unit stands for $3$ miles. A straight trail runs from the point $(2, 3)$ to the point $(8, 11)$. How many miles long is the trail?`,
        options: [r`$6\sqrt{7}$`, r`$42$`, r`$30$`, r`$10$`],
        correctAnswer: 2,
        explanation: r`The differences are $6$ and $8$, so the trail is $\sqrt{36 + 64} = 10$ grid units, which is $10 \times 3 = 30$ miles. The answer $10$ forgets the scale, $42$ adds $6 + 8$ before scaling, and $6\sqrt{7}$ subtracts the squares before scaling.`,
      },
    ],
  },
  [r`What is the standard form of a circle's equation?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A designer sketches a round logo whose outline satisfies $(x - 3)^2 + (y + 8)^2 = 20$, with lengths in centimeters. How wide is the logo at its widest, in centimeters?`,
        options: [r`$2\sqrt{5}$`, r`$4\sqrt{5}$`, r`$10$`, r`$40$`],
        correctAnswer: 1,
        explanation: r`The right side is $r^2 = 20$, so $r = \sqrt{20} = 2\sqrt{5}$ and the diameter is $4\sqrt{5}$. The widest distance across is the diameter. The answer $2\sqrt{5}$ is the radius, $40$ doubles $20$ as if it were the radius, and $10$ halves $20$ instead of taking a square root.`,
      },
      {
        question: r`In the $xy$-plane, a circle has its center at $(4, -1)$ and passes through the point $(7, 3)$. Which equation represents the circle?`,
        options: [r`$(x + 4)^2 + (y - 1)^2 = 5$`, r`$(x - 4)^2 + (y + 1)^2 = 5$`, r`$(x + 4)^2 + (y - 1)^2 = 25$`, r`$(x - 4)^2 + (y + 1)^2 = 25$`],
        correctAnswer: 3,
        explanation: r`The radius is the distance from $(4, -1)$ to $(7, 3)$: $\sqrt{3^2 + 4^2} = 5$, so $r^2 = 25$. The center $(h, k) = (4, -1)$ gives $(x - 4)^2 + (y + 1)^2$. The equations ending in $5$ use $r$ where $r^2$ belongs, and those with $(x + 4)$ and $(y - 1)$ flip the signs of the center.`,
      },
      {
        question: r`A circle in the $xy$-plane has its center at $(-3, 6)$ and touches the $x$-axis at exactly one point. Which equation represents the circle?`,
        options: [r`$(x + 3)^2 + (y - 6)^2 = 36$`, r`$(x - 3)^2 + (y + 6)^2 = 36$`, r`$(x + 3)^2 + (y - 6)^2 = 6$`, r`$(x + 3)^2 + (y - 6)^2 = 9$`],
        correctAnswer: 0,
        explanation: r`The center is $6$ units above the $x$-axis, so the radius is $6$ and $r^2 = 36$; the center $(-3, 6)$ gives $(x + 3)^2 + (y - 6)^2$. Using $9$ takes the radius from the $x$-coordinate, using $6$ writes $r$ instead of $r^2$, and $(x - 3)^2 + (y + 6)^2$ flips the signs of the center.`,
      },
      {
        question: r`The circle $(x + 5)^2 + (y - 2)^2 = 16$ is moved $3$ units to the right and $4$ units down in the $xy$-plane without changing its size. Which equation represents the circle in its new position?`,
        options: [r`$(x + 8)^2 + (y - 6)^2 = 16$`, r`$(x + 2)^2 + (y + 2)^2 = 41$`, r`$(x - 8)^2 + (y + 6)^2 = 16$`, r`$(x + 2)^2 + (y + 2)^2 = 16$`],
        correctAnswer: 3,
        explanation: r`The center starts at $(-5, 2)$ and moves to $(-5 + 3, 2 - 4) = (-2, -2)$, and the radius stays $4$, so the equation is $(x + 2)^2 + (y + 2)^2 = 16$. The version with $(x + 8)$ and $(y - 6)$ applies the shift to the numbers in the equation, the one with $(x - 8)$ reads the old center as $(5, -2)$, and $41$ wrongly adds $3^2 + 4^2$ to the right side.`,
      },
      {
        question: r`A circular pond is drawn in the $xy$-plane with the equation $(x - 6)^2 + (y + 1)^2 = 81$. What are the coordinates of the point on the edge of the pond with the greatest $y$-coordinate?`,
        options: [r`$(6, 80)$`, r`$(15, -1)$`, r`$(-6, 10)$`, r`$(6, 8)$`],
        correctAnswer: 3,
        explanation: r`The center is $(6, -1)$ and $r = \sqrt{81} = 9$, so the highest point is straight above the center at $(6, -1 + 9) = (6, 8)$. The point $(6, 80)$ uses $81$ as the radius, $(-6, 10)$ flips the signs of the center, and $(15, -1)$ is the point farthest right, not the highest.`,
      },
      {
        question: r`On a yard plan, a sprinkler head sits at $(0, -4)$ and waters a round patch of lawn that covers $12\pi$ square units, with the sprinkler in the middle of the patch. Which equation describes the outer edge of the watered patch?`,
        options: [r`$x^2 + (y - 4)^2 = 12$`, r`$x^2 + (y + 4)^2 = 12$`, r`$x^2 + (y + 4)^2 = 2\sqrt{3}$`, r`$x^2 + (y + 4)^2 = 144$`],
        correctAnswer: 1,
        explanation: r`Area $\pi r^2 = 12\pi$ gives $r^2 = 12$, which is exactly the right side of the standard form, and the center $(0, -4)$ gives $x^2 + (y + 4)^2$. Writing $144$ squares $12$ again, writing $2\sqrt{3}$ puts $r$ where $r^2$ belongs, and $(y - 4)^2$ flips the sign of the center.`,
      },
    ],
  },
  [r`How do you find the arc length?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The minute hand of a wall clock is $12$ cm long, measured from the center of the clock to its tip. How far, in centimeters, does the tip travel in $25$ minutes?`,
        options: [r`$24\pi$`, r`$60\pi$`, r`$10\pi$`, r`$5\pi$`],
        correctAnswer: 2,
        explanation: r`In $25$ minutes the hand turns $\frac{25}{60}$ of a full turn, which is $150^{\circ}$. The arc is $\frac{150}{360} \times 2\pi(12) = \frac{5}{12} \times 24\pi = 10\pi$. The answer $5\pi$ uses $\pi r$ for the circumference, $60\pi$ is the area swept, and $24\pi$ is the whole circumference.`,
      },
      {
        question: r`A pendulum $15$ inches long swings through an angle of $\frac{2\pi}{5}$ radians. How long, in inches, is the arc traced by the end of the pendulum?`,
        options: [r`$6\pi$`, r`$45\pi$`, r`$12\pi$`, r`$3\pi$`],
        correctAnswer: 0,
        explanation: r`In radians, $L = r\theta = 15 \times \frac{2\pi}{5} = 6\pi$. The answer $45\pi$ is the sector area $\frac{1}{2}r^2\theta$, $12\pi$ treats $\frac{2}{5}$ as the fraction of the whole circumference $30\pi$, and $3\pi$ halves the correct product.`,
      },
      {
        question: r`A curved section of railway track is an arc of a circle with radius $20$ m. The section is $5\pi$ m long. What is the measure of the central angle of the arc?`,
        options: [r`$8^{\circ}$`, r`$90^{\circ}$`, r`$22.5^{\circ}$`, r`$45^{\circ}$`],
        correctAnswer: 3,
        explanation: r`The full circumference is $2\pi(20) = 40\pi$, so the arc is $\frac{5\pi}{40\pi} = \frac{1}{8}$ of the circle and the angle is $\frac{360^{\circ}}{8} = 45^{\circ}$. Using $\pi r = 20\pi$ for the circumference gives $90^{\circ}$, using $80\pi$ gives $22.5^{\circ}$, and $8$ is the upside-down ratio $40\pi \div 5\pi$ with no angle found.`,
      },
      {
        question: r`A curved stone border follows part of the edge of a round flower bed. The border is $6\pi$ feet long, and straight lines from its two ends to the middle of the bed meet there at $40^{\circ}$. How far is the border from the middle of the bed, in feet?`,
        options: [r`$13.5$`, r`$54$`, r`$\frac{1}{3}$`, r`$27$`],
        correctAnswer: 3,
        explanation: r`$40^{\circ}$ is $\frac{1}{9}$ of the circle, so the circumference is $9 \times 6\pi = 54\pi$ and $2\pi r = 54\pi$ gives $r = 27$. The answer $54$ divides by $\pi$ only (it is the diameter), $13.5$ divides by $4\pi$, and $\frac{1}{3}$ multiplies $6\pi$ by $\frac{1}{9}$ instead of dividing.`,
      },
      {
        question: r`Points $A$ and $B$ lie on a circle with center $O$ and radius $10$, and angle $AOB$ measures $72^{\circ}$. What is the length of the major arc $AB$ (the longer way around the circle from $A$ to $B$)?`,
        options: [r`$8\pi$`, r`$80\pi$`, r`$16\pi$`, r`$4\pi$`],
        correctAnswer: 2,
        explanation: r`The major arc has central angle $360^{\circ} - 72^{\circ} = 288^{\circ}$, so its length is $\frac{288}{360} \times 2\pi(10) = \frac{4}{5} \times 20\pi = 16\pi$. The answer $4\pi$ is the minor arc, $80\pi$ is the area of the major sector, and $8\pi$ uses $\pi r$ for the circumference.`,
      },
      {
        question: r`An arc of a circle is $40$ cm long. A second arc is drawn on a circle with $3$ times the radius, using a central angle half as large. How long is the second arc, in centimeters?`,
        options: [r`$180$`, r`$60$`, r`$20$`, r`$120$`],
        correctAnswer: 1,
        explanation: r`Arc length is proportional to both the radius and the angle, so the new length is $40 \times 3 \times \frac{1}{2} = 60$. The answer $120$ ignores the halved angle, $20$ ignores the larger radius, and $180$ squares the radius factor as if this were an area.`,
      },
    ],
  },
  [r`What is the relationship between an inscribed angle and a central angle?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Points $A$, $B$ and $C$ lie on a circle with center $O$. The minor arc $AB$ is one fifth of the circle's circumference, and $C$ lies on the major arc $AB$. What is the measure of the inscribed angle $ACB$?`,
        options: [r`$72^{\circ}$`, r`$144^{\circ}$`, r`$36^{\circ}$`, r`$18^{\circ}$`],
        correctAnswer: 2,
        explanation: r`One fifth of the circle gives a central angle $AOB$ of $\frac{360^{\circ}}{5} = 72^{\circ}$, and the inscribed angle on the same arc is half of that, $36^{\circ}$. The answer $72^{\circ}$ is the central angle, $144^{\circ}$ doubles it instead of halving, and $18^{\circ}$ halves twice.`,
      },
      {
        question: r`Points $A$, $B$ and $C$ lie on a circle with center $O$, and $C$ is on the major arc $AB$. Angle $ACB$ measures $(2x + 10)^{\circ}$ and angle $AOB$ measures $(5x - 10)^{\circ}$. What is the measure of angle $AOB$?`,
        options: [r`$140^{\circ}$`, r`$280^{\circ}$`, r`$70^{\circ}$`, r`$35^{\circ}$`],
        correctAnswer: 0,
        explanation: r`The central angle is twice the inscribed angle on the same arc: $5x - 10 = 2(2x + 10)$, so $x = 30$ and angle $AOB = 5(30) - 10 = 140^{\circ}$. The answer $70^{\circ}$ is the inscribed angle $ACB$, $280^{\circ}$ doubles the central angle again, and $35^{\circ}$ halves the inscribed angle.`,
      },
      {
        question: r`Points $A$, $B$, $C$ and $D$ lie on a circle with center $O$. Points $C$ and $D$ are both on the major arc $AB$, and the central angle $AOB$ measures $96^{\circ}$. What is the sum of the measures of the inscribed angles $ACB$ and $ADB$?`,
        options: [r`$48^{\circ}$`, r`$96^{\circ}$`, r`$192^{\circ}$`, r`$24^{\circ}$`],
        correctAnswer: 1,
        explanation: r`Each inscribed angle stands on the same arc $AB$ as the central angle, so each is $\frac{96^{\circ}}{2} = 48^{\circ}$ and the sum is $96^{\circ}$. The answer $48^{\circ}$ is only one of the two angles, $192^{\circ}$ treats each inscribed angle as equal to the central angle, and $24^{\circ}$ halves $48^{\circ}$ again.`,
      },
      {
        question: r`Points $A$, $B$ and $C$ lie on a circle with center $O$, and $C$ is on the major arc $AB$. In triangle $OAB$, angle $OAB$ measures $25^{\circ}$. What is the measure of the inscribed angle $ACB$?`,
        options: [r`$130^{\circ}$`, r`$50^{\circ}$`, r`$115^{\circ}$`, r`$65^{\circ}$`],
        correctAnswer: 3,
        explanation: r`$OA = OB$, so triangle $OAB$ is isosceles with base angles $25^{\circ}$ and angle $AOB = 180^{\circ} - 50^{\circ} = 130^{\circ}$. The inscribed angle on the same arc is half: $65^{\circ}$. The answer $130^{\circ}$ is the central angle, $50^{\circ}$ only doubles $25^{\circ}$, and $115^{\circ}$ is $180^{\circ} - 65^{\circ}$.`,
      },
      {
        question: r`A circle has center $O$ and radius $9$. Points $A$, $B$ and $C$ lie on the circle, with $C$ on the major arc $AB$, and the inscribed angle $ACB$ measures $40^{\circ}$. What is the length of the minor arc $AB$?`,
        options: [r`$4\pi$`, r`$18\pi$`, r`$8\pi$`, r`$2\pi$`],
        correctAnswer: 0,
        explanation: r`The central angle on arc $AB$ is twice the inscribed angle: $80^{\circ}$. The arc is $\frac{80}{360} \times 2\pi(9) = \frac{2}{9} \times 18\pi = 4\pi$. The answer $2\pi$ uses $40^{\circ}$ as the central angle, $8\pi$ doubles the angle twice, and $18\pi$ is the whole circumference.`,
      },
      {
        question: r`Triangle $ABC$ has all three vertices on a circle with center $O$, and $O$ lies inside the triangle. Angle $AOB$ measures $150^{\circ}$ and angle $BOC$ measures $130^{\circ}$. What is the measure of angle $ABC$?`,
        options: [r`$65^{\circ}$`, r`$40^{\circ}$`, r`$140^{\circ}$`, r`$80^{\circ}$`],
        correctAnswer: 1,
        explanation: r`The three central angles add to $360^{\circ}$, so angle $AOC = 360^{\circ} - 150^{\circ} - 130^{\circ} = 80^{\circ}$. Angle $ABC$ is the inscribed angle on arc $AC$, so it is half of that: $40^{\circ}$. The answer $80^{\circ}$ is the central angle, $140^{\circ}$ is half of $280^{\circ}$, and $65^{\circ}$ is half of angle $BOC$, which stands on a different arc.`,
      },
    ],
  },
  [r`How do you complete the square to find a circle's center and radius?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The shoreline of a round skating pond is modeled by $x^2 + y^2 + 10x - 4y - 20 = 0$, with units in meters. How far is the shoreline from the middle of the pond, in meters?`,
        options: [r`$2\sqrt{5}$`, r`$7$`, r`$49$`, r`$3$`],
        correctAnswer: 1,
        explanation: r`Complete each square: $(x^2 + 10x + 25) + (y^2 - 4y + 4) = 20 + 25 + 4$, so $(x + 5)^2 + (y - 2)^2 = 49$ and $r = 7$. The answer $49$ is $r^2$, $2\sqrt{5}$ takes $\sqrt{20}$ without adding $25$ and $4$, and $3$ comes from $25 + 4 - 20 = 9$, subtracting the constant instead of adding it.`,
      },
      {
        question: r`Which equation is the standard form of the circle $x^2 + y^2 - 6x + 2y - 15 = 0$?`,
        options: [r`$(x + 3)^2 + (y - 1)^2 = 25$`, r`$(x - 3)^2 + (y + 1)^2 = 25$`, r`$(x - 3)^2 + (y + 1)^2 = 15$`, r`$(x - 6)^2 + (y + 2)^2 = 55$`],
        correctAnswer: 1,
        explanation: r`Half of $-6$ is $-3$ and half of $2$ is $1$, so add $9$ and $1$ to both sides: $(x - 3)^2 + (y + 1)^2 = 15 + 9 + 1 = 25$. Leaving the right side at $15$ forgets to add $9$ and $1$ there, $(x + 3)^2 + (y - 1)^2$ flips the signs, and $(x - 6)^2 + (y + 2)^2 = 55$ does not halve the coefficients.`,
      },
      {
        question: r`A game designer wants the points satisfying $x^2 + y^2 - 8x + 12y + c = 0$ to form a round arena whose edge is $6$ units from its middle, where $c$ is a constant. What value of $c$ does this?`,
        options: [r`$16$`, r`$-36$`, r`$88$`, r`$-16$`],
        correctAnswer: 0,
        explanation: r`Completing the squares adds $16$ and $36$: $(x - 4)^2 + (y + 6)^2 = 52 - c$. Setting $52 - c = 6^2 = 36$ gives $c = 16$. The answer $-16$ has the sign reversed, $88$ adds $52 + 36$, and $-36$ just moves $r^2$ across without completing the squares.`,
      },
      {
        question: r`A circular fountain is drawn in the $xy$-plane with the equation $x^2 + y^2 + 12x = 13$. What is the diameter of the fountain?`,
        options: [r`$2\sqrt{13}$`, r`$7$`, r`$49$`, r`$14$`],
        correctAnswer: 3,
        explanation: r`Only the $x$ terms need completing: half of $12$ is $6$, so add $36$ to get $(x + 6)^2 + y^2 = 49$. Then $r = 7$ and the diameter is $14$. The answer $7$ is the radius, $49$ is $r^2$, and $2\sqrt{13}$ treats $13$ as $r^2$ without adding $36$.`,
      },
      {
        question: r`A student rewrites $x^2 - 18x + y^2 + 4y = 15$ in standard form by completing the square for both variables. What total amount must be added to each side of the equation?`,
        options: [r`$340$`, r`$22$`, r`$11$`, r`$85$`],
        correctAnswer: 3,
        explanation: r`For $x$: half of $-18$ is $-9$ and $(-9)^2 = 81$. For $y$: half of $4$ is $2$ and $2^2 = 4$. The total added is $81 + 4 = 85$. The answer $11$ halves but does not square, $22$ adds the coefficients themselves, and $340$ squares $18$ and $4$ without halving.`,
      },
      {
        question: r`A sonar ring is the set of points $(x, y)$ satisfying $x^2 + y^2 + 6x - 8y + 9 = 0$. After completing the square, which description of the ring is right?`,
        options: [r`Center $(-3, 4)$, radius $3$`, r`Center $(3, -4)$, radius $4$`, r`Center $(-3, 4)$, radius $4$`, r`Center $(-3, 4)$, radius $16$`],
        correctAnswer: 2,
        explanation: r`$(x^2 + 6x + 9) + (y^2 - 8y + 16) = -9 + 9 + 16$ gives $(x + 3)^2 + (y - 4)^2 = 16$, so the center is $(-3, 4)$ and $r = \sqrt{16} = 4$. The center $(3, -4)$ has the signs flipped, radius $16$ reports $r^2$, and radius $3$ takes the square root of the constant $9$.`,
      },
    ],
  },
  [r`What is special about a tangent line to a circle?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A circle has center $O$ and radius $7$. A line through an outside point $P$ is tangent to the circle at $T$, and $PT = 24$. What is the distance $OP$?`,
        options: [r`$25$`, r`$17$`, r`$\sqrt{527}$`, r`$31$`],
        correctAnswer: 0,
        explanation: r`The radius $OT$ is perpendicular to the tangent at $T$, so triangle $OTP$ has its right angle at $T$ and $OP$ is the hypotenuse: $OP = \sqrt{7^2 + 24^2} = \sqrt{625} = 25$. The answer $\sqrt{527}$ treats $PT$ as the hypotenuse, $31$ adds the lengths, and $17$ subtracts them.`,
      },
      {
        question: r`A line through point $P$ is tangent to a circle with center $O$ at the point $T$. In triangle $OTP$, angle $TOP$ measures $58^{\circ}$. What is the measure of angle $OPT$?`,
        options: [r`$58^{\circ}$`, r`$90^{\circ}$`, r`$32^{\circ}$`, r`$122^{\circ}$`],
        correctAnswer: 2,
        explanation: r`The radius $OT$ meets the tangent at $90^{\circ}$, so the other two angles of triangle $OTP$ add to $90^{\circ}$ and angle $OPT = 90^{\circ} - 58^{\circ} = 32^{\circ}$. The answer $90^{\circ}$ is the angle at $T$, $58^{\circ}$ assumes the triangle is isosceles, and $122^{\circ}$ subtracts from $180^{\circ}$ without using the right angle.`,
      },
      {
        question: r`From a point $P$ outside a circle with center $O$, two lines are drawn tangent to the circle, touching it at $A$ and $B$. Angle $APB$ measures $70^{\circ}$. What is the measure of angle $AOB$?`,
        options: [r`$20^{\circ}$`, r`$140^{\circ}$`, r`$70^{\circ}$`, r`$110^{\circ}$`],
        correctAnswer: 3,
        explanation: r`Each radius meets its tangent at $90^{\circ}$, so in quadrilateral $OAPB$ the angles at $A$ and $B$ are right angles and angle $AOB = 360^{\circ} - 90^{\circ} - 90^{\circ} - 70^{\circ} = 110^{\circ}$. The answer $70^{\circ}$ assumes the two angles are equal, $140^{\circ}$ doubles $70^{\circ}$, and $20^{\circ}$ is $90^{\circ} - 70^{\circ}$.`,
      },
      {
        question: r`A cable runs in a straight line from a point $P$ on the ground and is tangent to a circular tank at point $T$, with $PT = 12$ m. The point of the tank nearest to $P$ is $8$ m from $P$. What is the radius of the tank, in meters?`,
        options: [r`$4$`, r`$5$`, r`$13$`, r`$4\sqrt{5}$`],
        correctAnswer: 1,
        explanation: r`The nearest point lies on the segment from $P$ to the center $O$, so $OP = r + 8$. The radius to $T$ is perpendicular to the tangent, so $r^2 + 12^2 = (r + 8)^2$, which gives $144 = 16r + 64$ and $r = 5$. The answer $13$ is $OP$, $4$ is just $12 - 8$, and $4\sqrt{5}$ treats $8$ as the distance to the center.`,
      },
      {
        question: r`A circle has center $O$ and radius $9$. A line from a point $P$ is tangent to the circle at $T$, and $OP = 15$. What is the area of triangle $OTP$?`,
        options: [r`$90$`, r`$54$`, r`$67.5$`, r`$108$`],
        correctAnswer: 1,
        explanation: r`The right angle is at $T$, so $PT = \sqrt{15^2 - 9^2} = \sqrt{144} = 12$ and the legs are $9$ and $12$. The area is $\frac{1}{2}(9)(12) = 54$. The answer $108$ leaves out the $\frac{1}{2}$, while $67.5$ and $90$ each use the hypotenuse $15$ as if it were a leg.`,
      },
      {
        question: r`In the $xy$-plane, a circle has center $(-4, 1)$ and radius $6$. The vertical line $x = k$ is tangent to the circle, and $k > 0$. What is the value of $k$?`,
        options: [r`$2$`, r`$7$`, r`$10$`, r`$6$`],
        correctAnswer: 0,
        explanation: r`A vertical tangent is perpendicular to a horizontal radius, so it touches the circle $6$ units left or right of the center: $x = -4 \pm 6$, which is $2$ or $-10$. Since $k > 0$, $k = 2$. The answer $6$ is just the radius, $7$ adds the radius to the $y$-coordinate, and $10$ drops the sign of $-10$.`,
      },
    ],
  },
  [r`If a circle has area $36\pi$, what is its circumference?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A round rug has an area of $81\pi$ square feet. A strip of trim is sewn all the way around its edge. How long is the trim, in feet?`,
        options: [r`$162\pi$`, r`$18\pi$`, r`$81\pi$`, r`$9\pi$`],
        correctAnswer: 1,
        explanation: r`$\pi r^2 = 81\pi$ gives $r = 9$, so the circumference is $2\pi(9) = 18\pi$. The answer $9\pi$ uses $\pi r$, $162\pi$ uses $81$ as the radius, and $81\pi$ simply repeats the area.`,
      },
      {
        question: r`The flat side of a wheel is a circle with an area of $25\pi$ square inches. How far, in inches, does the wheel roll in $10$ full turns without slipping?`,
        options: [r`$100\pi$`, r`$500\pi$`, r`$250\pi$`, r`$50\pi$`],
        correctAnswer: 0,
        explanation: r`$\pi r^2 = 25\pi$ gives $r = 5$, so one turn covers the circumference $2\pi(5) = 10\pi$ and ten turns cover $100\pi$. The answer $50\pi$ uses $\pi r$ per turn, $250\pi$ multiplies the area by $10$, and $500\pi$ uses $25$ as the radius.`,
      },
      {
        question: r`One lap around the edge of a circular skating rink is $30\pi$ meters. What is the area of the rink, in square meters?`,
        options: [r`$450\pi$`, r`$30\pi$`, r`$225\pi$`, r`$900\pi$`],
        correctAnswer: 2,
        explanation: r`$2\pi r = 30\pi$ gives $r = 15$, so the area is $\pi(15)^2 = 225\pi$. The answer $900\pi$ uses $30$ as the radius, $450\pi$ doubles the correct area, and $30\pi$ repeats the circumference.`,
      },
      {
        question: r`One face of a round game token covers $12\pi$ square centimeters. A thin gold band wraps exactly once around the rim of the token. How long is the band, in centimeters?`,
        options: [r`$4\sqrt{3}\pi$`, r`$12\pi$`, r`$2\sqrt{3}\pi$`, r`$24\pi$`],
        correctAnswer: 0,
        explanation: r`$\pi r^2 = 12\pi$ gives $r = \sqrt{12} = 2\sqrt{3}$, so $C = 2\pi r = 4\sqrt{3}\pi$. The answer $2\sqrt{3}\pi$ uses $\pi r$, $12\pi$ takes $r = 6$ by halving $12$, and $24\pi$ uses $12$ itself as the radius.`,
      },
      {
        question: r`The top of a circular well cover has an area of $144\pi$ square centimeters. A straight handle is fixed across the cover through its center, reaching from edge to edge. How long is the handle, in centimeters?`,
        options: [r`$12$`, r`$144$`, r`$24$`, r`$72$`],
        correctAnswer: 2,
        explanation: r`$\pi r^2 = 144\pi$ gives $r = 12$, and a segment through the center from edge to edge is a diameter: $2(12) = 24$. The answer $12$ is the radius, $72$ halves $144$ instead of taking its square root, and $144$ skips the square root altogether.`,
      },
      {
        question: r`A circular oil slick grows so that its area increases from $4\pi$ square meters to $100\pi$ square meters. By what factor does its circumference increase?`,
        options: [r`$5$`, r`$10$`, r`$25$`, r`$12.5$`],
        correctAnswer: 0,
        explanation: r`The radius goes from $\sqrt{4} = 2$ to $\sqrt{100} = 10$, and circumference is proportional to the radius, so it is multiplied by $\frac{10}{2} = 5$. The answer $25$ is the factor for the area, $10$ is the new radius, and $12.5$ halves the area factor.`,
      },
    ],
  },
  [r`An inscribed angle subtends a semicircle (diameter). What is the angle?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Segment $AB$ is a diameter of a circle, and point $C$ lies on the circle, different from $A$ and $B$. In triangle $ABC$, angle $CAB$ measures $37^{\circ}$. What is the measure of angle $ABC$?`,
        options: [r`$143^{\circ}$`, r`$37^{\circ}$`, r`$53^{\circ}$`, r`$74^{\circ}$`],
        correctAnswer: 2,
        explanation: r`Angle $ACB$ is inscribed in a semicircle, so it is $90^{\circ}$ and the other two angles add to $90^{\circ}$: angle $ABC = 90^{\circ} - 37^{\circ} = 53^{\circ}$. The answer $143^{\circ}$ subtracts from $180^{\circ}$ without the right angle, $37^{\circ}$ assumes the two angles are equal, and $74^{\circ}$ doubles $37^{\circ}$.`,
      },
      {
        question: r`A circular table has a diameter $\overline{AB}$ of length $20$ inches. A point $C$ on the edge of the table is $12$ inches from $A$ in a straight line. What is the straight-line distance from $C$ to $B$, in inches?`,
        options: [r`$10$`, r`$16$`, r`$8$`, r`$4\sqrt{34}$`],
        correctAnswer: 1,
        explanation: r`Angle $ACB$ stands on a diameter, so it is a right angle and $AB$ is the hypotenuse: $BC = \sqrt{20^2 - 12^2} = \sqrt{256} = 16$. The answer $4\sqrt{34}$ adds the squares as if $AB$ were a leg, $8$ subtracts the lengths, and $10$ is the radius.`,
      },
      {
        question: r`A circle has radius $5$, and $\overline{AB}$ is a diameter. Point $C$ lies on the circle with $AC = 6$. What is the area of triangle $ABC$?`,
        options: [r`$24$`, r`$15$`, r`$48$`, r`$30$`],
        correctAnswer: 0,
        explanation: r`$AB = 10$ and angle $ACB = 90^{\circ}$ because it is inscribed in a semicircle, so $BC = \sqrt{100 - 36} = 8$. The legs are $6$ and $8$, so the area is $\frac{1}{2}(6)(8) = 24$. The answer $48$ leaves out the $\frac{1}{2}$, $30$ uses the diameter as a leg, and $15$ uses the radius as a leg.`,
      },
      {
        question: r`Segment $AB$ is a diameter of a circle and $C$ is another point on the circle. In triangle $ABC$, angle $A$ measures $(2x + 10)^{\circ}$ and angle $B$ measures $(3x - 5)^{\circ}$. What is the measure of angle $B$?`,
        options: [r`$44^{\circ}$`, r`$17^{\circ}$`, r`$46^{\circ}$`, r`$100^{\circ}$`],
        correctAnswer: 2,
        explanation: r`Angle $C$ is inscribed in a semicircle, so it is $90^{\circ}$ and angles $A$ and $B$ add to $90^{\circ}$: $5x + 5 = 90$, so $x = 17$ and angle $B = 3(17) - 5 = 46^{\circ}$. The answer $44^{\circ}$ is angle $A$, $17^{\circ}$ is only $x$, and $100^{\circ}$ comes from setting the two angles' sum to $180^{\circ}$.`,
      },
      {
        question: r`On a coordinate map, a straight bridge joins $A(-3, 0)$ and $B(5, 6)$ on opposite shores of a perfectly round lake and passes over the middle of the lake. A dock $C$ on the shore is $6$ units from $A$ in a straight line. How far is the dock from $B$, in a straight line?`,
        options: [r`$10$`, r`$2\sqrt{34}$`, r`$4$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`$AB = \sqrt{8^2 + 6^2} = 10$. Because the bridge $AB$ passes through the center, it is a diameter, so angle $ACB$ is a right angle and $BC = \sqrt{10^2 - 6^2} = 8$. The answer $10$ is the diameter itself, $4$ subtracts $6$ from $10$, and $2\sqrt{34}$ adds the squares as if $AB$ were a leg.`,
      },
      {
        question: r`A circle has radius $6$, and $\overline{AB}$ is a diameter. Point $C$ lies on the circle so that $AC = BC$. What is the length of $\overline{AC}$?`,
        options: [r`$6$`, r`$3\sqrt{2}$`, r`$6\sqrt{2}$`, r`$12\sqrt{2}$`],
        correctAnswer: 2,
        explanation: r`Angle $ACB$ is $90^{\circ}$ since it is inscribed in a semicircle, so $AC^2 + BC^2 = 12^2$ with $AC = BC$: $2AC^2 = 144$ and $AC = \sqrt{72} = 6\sqrt{2}$. The answer $12\sqrt{2}$ multiplies the hypotenuse by $\sqrt{2}$ instead of dividing, $3\sqrt{2}$ uses the radius as the hypotenuse, and $6$ just repeats the radius.`,
      },
    ],
  },
}
