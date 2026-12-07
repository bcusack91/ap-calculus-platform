import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-circles-coordinate-geometry`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Distance formula?`]: {
    question: r`On a map grid measured in kilometers, a drone flies in a straight line from the point $(-3, 2)$ to the point $(5, -13)$. How many kilometers does it fly?`,
    options: [r`$23$`, r`$\sqrt{161}$`, r`$17$`, r`$5\sqrt{5}$`],
    correctAnswer: 2,
    explanation: r`The changes are $5 - (-3) = 8$ and $-13 - 2 = -15$, so the distance is $\sqrt{64 + 225} = \sqrt{289} = 17$. $23$ adds the two changes without squaring, $\sqrt{161}$ subtracts the squares instead of adding them, and $5\sqrt{5}$ adds the coordinates ($2$ and $-11$) instead of subtracting them.`,
  },
  [r`What is the standard form of a circle's equation?`]: {
    question: r`A circular garden is drawn in the $xy$-plane with its center at $(-2, 5)$ and a diameter of $14$. Which equation represents the edge of the garden?`,
    options: [r`$(x + 2)^2 + (y - 5)^2 = 49$`, r`$(x + 2)^2 + (y - 5)^2 = 7$`, r`$(x - 2)^2 + (y + 5)^2 = 49$`, r`$(x + 2)^2 + (y - 5)^2 = 196$`],
    correctAnswer: 0,
    explanation: r`The radius is half the diameter, $7$, and the right side is $r^2 = 49$. The center $(-2, 5)$ gives $(x + 2)^2$ and $(y - 5)^2$. A right side of $7$ uses $r$ instead of $r^2$, a right side of $196$ squares the diameter, and $(x - 2)^2 + (y + 5)^2$ flips the signs of the center.`,
  },
  [r`How do you find the arc length?`]: {
    question: r`A slice is cut from a round pie whose radius is $9$ cm. The two straight cuts meet at the middle of the pie and make an angle of $80^{\circ}$ there. How long, in centimeters, is the curved crust edge of the slice?`,
    options: [r`$18\pi$`, r`$4\pi$`, r`$2\pi$`, r`$8\pi$`],
    correctAnswer: 1,
    explanation: r`The crust edge is an arc that is $\frac{80}{360} = \frac{2}{9}$ of the circumference $2\pi(9) = 18\pi$, which is $4\pi$. $18\pi$ takes $\frac{2}{9}$ of the area $81\pi$ instead, $2\pi$ uses $\pi r$ for the circumference, and $8\pi$ divides the angle by $180$ instead of $360$.`,
  },
  [r`What is the relationship between an inscribed angle and a central angle?`]: {
    question: r`Points $A$, $B$ and $C$ lie on a circle with center $O$, and $C$ is on the major arc $AB$. The inscribed angle $ACB$ measures $52^{\circ}$. Segments $OA$, $OB$ and $AB$ form triangle $OAB$. What is the measure of angle $OAB$?`,
    options: [r`$64^{\circ}$`, r`$77^{\circ}$`, r`$104^{\circ}$`, r`$38^{\circ}$`],
    correctAnswer: 3,
    explanation: r`The central angle $AOB$ on the same arc is twice the inscribed angle: $104^{\circ}$. Triangle $OAB$ is isosceles because $OA$ and $OB$ are radii, so angle $OAB = \frac{180 - 104}{2} = 38^{\circ}$. $64^{\circ}$ treats the central angle as equal to $52^{\circ}$, $77^{\circ}$ halves it to $26^{\circ}$, and $104^{\circ}$ is the central angle itself.`,
  },
  [r`How do you complete the square to find a circle's center and radius?`]: {
    question: r`The points $(x, y)$ on the edge of a radar sweep satisfy $x^2 + y^2 - 14x + 6y - 6 = 0$. After completing the square, which description of the sweep's edge is right?`,
    options: [r`Center $(-7, 3)$, radius $8$`, r`Center $(7, -3)$, radius $8$`, r`Center $(7, -3)$, radius $\sqrt{6}$`, r`Center $(7, -3)$, radius $64$`],
    correctAnswer: 1,
    explanation: r`Completing the square adds $49$ and $9$ to both sides: $(x - 7)^2 + (y + 3)^2 = 6 + 49 + 9 = 64$, so the center is $(7, -3)$ and the radius is $8$. Center $(-7, 3)$ flips the signs, radius $\sqrt{6}$ forgets to add $49$ and $9$ to the right side, and radius $64$ reports $r^2$ instead of $r$.`,
  },
  [r`What is special about a tangent line to a circle?`]: {
    question: r`A circle has center $O$ and radius $8$. From a point $P$ outside the circle, a line is drawn that is tangent to the circle at point $T$. If $OP = 17$, what is the length of $\overline{PT}$?`,
    options: [r`$15$`, r`$9$`, r`$25$`, r`$\sqrt{353}$`],
    correctAnswer: 0,
    explanation: r`The radius $OT$ is perpendicular to the tangent at $T$, so triangle $OTP$ has a right angle at $T$ and hypotenuse $OP$: $PT = \sqrt{17^2 - 8^2} = \sqrt{225} = 15$. $9$ just subtracts the lengths, $25$ adds them, and $\sqrt{353}$ puts the right angle at $O$ and treats $PT$ as the hypotenuse.`,
  },
  [r`If a circle has area $36\pi$, what is its circumference?`]: {
    question: r`A circular pond has an area of $64\pi$ square meters. A fence is built along the edge of the pond. What is the length of the fence, in meters?`,
    options: [r`$8\pi$`, r`$64\pi$`, r`$16\pi$`, r`$128\pi$`],
    correctAnswer: 2,
    explanation: r`From $\pi r^2 = 64\pi$, $r = 8$, so the circumference is $2\pi(8) = 16\pi$. $8\pi$ uses $\pi r$, $64\pi$ halves $64$ to get a radius of $32$ instead of taking the square root, and $128\pi$ uses $64$ itself as the radius.`,
  },
  [r`An inscribed angle subtends a semicircle (diameter). What is the angle?`]: {
    question: r`Segment $AB$ is a diameter of a circle. Point $C$ lies on the circle, different from $A$ and $B$, with $AC = 10$ and $BC = 24$. What is the radius of the circle?`,
    options: [r`$26$`, r`$17$`, r`$\sqrt{119}$`, r`$13$`],
    correctAnswer: 3,
    explanation: r`Angle $ACB$ is inscribed in a semicircle, so it is a right angle and $AB$ is the hypotenuse: $AB = \sqrt{100 + 576} = 26$, and the radius is $13$. $26$ is the diameter, $17$ is half of $10 + 24$, and $\sqrt{119}$ treats $BC$ as the hypotenuse before halving.`,
  },
  [r`What are the formulas for circumference and area of a circle?`]: {
    question: r`A round tabletop has a diameter of $18$ inches. What is the area of the tabletop, in square inches?`,
    options: [r`$81\pi$`, r`$324\pi$`, r`$18\pi$`, r`$36\pi$`],
    correctAnswer: 0,
    explanation: r`The radius is half the diameter, $9$, so the area is $\pi(9)^2 = 81\pi$. $324\pi$ squares the diameter without halving it, $18\pi$ is the circumference, and $36\pi$ uses $2\pi r$ with the diameter in place of the radius.`,
  },
  [r`How do you find the area of a sector with central angle $\theta$?`]: {
    question: r`A paper fan opens into a sector of a circle with radius $6$ inches and a central angle of $150^{\circ}$. What is the area of the fan, in square inches?`,
    options: [r`$5\pi$`, r`$30\pi$`, r`$15\pi$`, r`$21\pi$`],
    correctAnswer: 2,
    explanation: r`The sector is $\frac{150}{360} = \frac{5}{12}$ of the full area $36\pi$, which is $15\pi$. $5\pi$ is the arc length ($\frac{5}{12}$ of the circumference $12\pi$), $30\pi$ divides the angle by $180$ instead of $360$, and $21\pi$ is the rest of the circle outside the fan.`,
  },
  [r`A chord of a circle: how are the radius, the chord and its distance from the center related?`]: {
    question: r`A straight footbridge crosses a perfectly round lake, with both ends of the bridge on the shore. Every point of the shore is $25$ m from the middle of the lake, and the bridge passes $7$ m from the middle at its closest. How long is the bridge, in meters?`,
    options: [r`$24$`, r`$48$`, r`$18$`, r`$36$`],
    correctAnswer: 1,
    explanation: r`The bridge is a chord, and the perpendicular from the center bisects it, so half the chord is $\sqrt{25^2 - 7^2} = \sqrt{576} = 24$ and the whole chord is $48$. $24$ forgets to double the half chord, $18$ is just $25 - 7$, and $36$ doubles that difference.`,
  },
  [r`Midpoint formula, and how do you find an endpoint from the midpoint?`]: {
    question: r`In the $xy$-plane, $\overline{AB}$ is a diameter of a circle whose center is $(-1, 6)$. If $A$ is the point $(3, 2)$, what are the coordinates of $B$?`,
    options: [r`$(1, 4)$`, r`$(7, -2)$`, r`$(-4, 4)$`, r`$(-5, 10)$`],
    correctAnswer: 3,
    explanation: r`The center is the midpoint of the diameter, so $B = 2M - A = (-2 - 3, 12 - 2) = (-5, 10)$. $(1, 4)$ averages the center with $A$, $(7, -2)$ computes $2A - M$ and lands on the wrong side of $A$, and $(-4, 4)$ subtracts $A$ from the center without doubling.`,
  },
  [r`How do you find the slope of the line tangent to a circle at a given point?`]: {
    question: r`A circular wheel is drawn on a coordinate grid with its hub (the center of the wheel) at $(-2, 1)$. A straight rail touches the rim of the wheel at exactly one point, $(3, -1)$. What is the slope of the rail?`,
    options: [r`$\frac{5}{2}$`, r`$-\frac{2}{5}$`, r`$\frac{2}{5}$`, r`$-\frac{5}{2}$`],
    correctAnswer: 0,
    explanation: r`The radius to $(3, -1)$ has slope $\frac{-1 - 1}{3 - (-2)} = -\frac{2}{5}$, and the rail is tangent to the rim, so it is perpendicular to that radius and its slope is the negative reciprocal, $\frac{5}{2}$. $-\frac{2}{5}$ is the slope of the radius, $\frac{2}{5}$ changes only the sign, and $-\frac{5}{2}$ takes the reciprocal without changing the sign.`,
  },
  [r`What is the distance from a point $(x_0, y_0)$ to the line $Ax + By + C = 0$?`]: {
    question: r`On a coordinate grid, a round fountain has its middle at $(2, -1)$, and its circular edge just touches a straight path that runs along $5x - 12y + 4 = 0$ without crossing it. How far is the edge of the fountain from its middle?`,
    options: [r`$26$`, r`$\frac{26}{17}$`, r`$2$`, r`$\frac{2}{13}$`],
    correctAnswer: 2,
    explanation: r`The path is tangent to the fountain, so the radius equals the distance from the center to that line: $\frac{|5(2) - 12(-1) + 4|}{\sqrt{25 + 144}} = \frac{26}{13} = 2$. $26$ leaves out the denominator, $\frac{26}{17}$ divides by $5 + 12$ instead of $\sqrt{5^2 + 12^2}$, and $\frac{2}{13}$ loses the sign of $-12(-1)$ in the numerator.`,
  },
  [r`Is a point inside, on or outside a circle, and how far is it from the circle?`]: {
    question: r`In the $xy$-plane, a circle has the equation $(x - 1)^2 + (y + 2)^2 = 25$. Where is the point $(10, 10)$ relative to the circle, and what is the shortest distance from the point to the circle?`,
    options: [r`Outside, $15$ units from the circle`, r`Inside, $10$ units from the circle`, r`Outside, $20$ units from the circle`, r`Outside, $10$ units from the circle`],
    correctAnswer: 3,
    explanation: r`The center is $(1, -2)$ and the radius is $5$. The point is $\sqrt{9^2 + 12^2} = 15$ from the center, which is more than $5$, so it is outside and $15 - 5 = 10$ units from the circle. $15$ is the distance to the center, $20$ adds the radius, and the answer that says inside uses $25$ as the radius.`,
  },
}
