import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-circles-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A circle is given as $x^{2} + y^{2} + Dx + Ey + F = 0$. How do you read off the center and radius without completing the square longhand?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the center of the circle with equation $x^{2} + y^{2} + 10x - 4y + 13 = 0$?`,
        options: [r`$(-5, 2)$`, r`$(5, -2)$`, r`$(-10, 4)$`, r`$(10, -4)$`],
        correctAnswer: 0,
        explanation: r`The center is $\left(-\frac{D}{2}, -\frac{E}{2}\right) = \left(-\frac{10}{2}, \frac{4}{2}\right) = (-5, 2)$. The point $(5, -2)$ halves the coefficients but keeps their signs, and the other two points forget to halve.`,
      },
      {
        question: r`The equation $x^{2} + y^{2} - 2x - 6y - 15 = 0$ describes a circle. What is the area of the circle?`,
        options: [r`$10\pi$`, r`$5\pi$`, r`$25\pi$`, r`$15\pi$`],
        correctAnswer: 2,
        explanation: r`Here $r^{2} = 1 + 9 - (-15) = 25$, and the area is $\pi r^{2} = 25\pi$. The value $10\pi$ is the circumference, $5\pi$ is $\pi r$, and $15\pi$ uses only the constant term for $r^{2}$.`,
      },
      {
        question: r`The circle $x^{2} + y^{2} + 12x + 2y + F = 0$ has radius $7$, where $F$ is a constant. What is the value of $F$?`,
        options: [r`$12$`, r`$30$`, r`$-42$`, r`$-12$`],
        correctAnswer: 3,
        explanation: r`From $r^{2} = 36 + 1 - F = 49$, $F = -12$. The value $12$ has the sign of $F$ reversed, $30$ uses $37 - 7$ with the radius unsquared, and $-42$ compares $7$ with $49$ and ignores the squared halves.`,
      },
      {
        question: r`The circle $x^{2} + y^{2} - 8x + Ey + 7 = 0$ has its center at $(4, -5)$, where $E$ is a constant. What is the value of $E$?`,
        options: [r`$-10$`, r`$10$`, r`$5$`, r`$-5$`],
        correctAnswer: 1,
        explanation: r`The center's $y$-coordinate is $-\frac{E}{2}$, so $-\frac{E}{2} = -5$ and $E = 10$. The value $-10$ forgets that the sign reverses, and $5$ and $-5$ forget that the coefficient is twice the coordinate.`,
      },
      {
        question: r`What is the diameter of the circle given by $x^{2} + y^{2} + 4x - 14y + 37 = 0$?`,
        options: [r`$4$`, r`$16$`, r`$32$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`Here $r^{2} = 4 + 49 - 37 = 16$, so $r = 4$ and the diameter is $8$. The value $4$ is the radius, $16$ is $r^{2}$, and $32$ doubles $r^{2}$ as though it were the radius.`,
      },
      {
        question: r`The circle $x^{2} + y^{2} - 14x + 6y + 9 = 0$ has center $(h, k)$ and radius $r$. What is the value of $h + k + r$?`,
        options: [r`$11$`, r`$53$`, r`$3$`, r`$17$`],
        correctAnswer: 0,
        explanation: r`The center is $(7, -3)$ and $r^{2} = 49 + 9 - 9 = 49$, so $r = 7$ and $h + k + r = 7 - 3 + 7 = 11$. The value $53$ adds $r^{2} = 49$, $3$ reads the center as $(-7, 3)$, and $17$ takes both coordinates as positive.`,
      },
    ],
  },
  [r`The circle equation opens with $2x^{2} + 2y^{2}$ or $3x^{2} + 3y^{2}$.`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the center of the circle $3x^{2} + 3y^{2} - 18x + 6y - 45 = 0$?`,
        options: [r`$(9, -3)$`, r`$(3, -1)$`, r`$(-3, 1)$`, r`$(-9, 3)$`],
        correctAnswer: 1,
        explanation: r`Dividing by $3$ gives $x^{2} + y^{2} - 6x + 2y - 15 = 0$, whose center is $(3, -1)$. The point $(9, -3)$ halves $-18$ and $6$ without dividing first, and the other two points also have the signs the wrong way round.`,
      },
      {
        question: r`The equation $4x^{2} + 4y^{2} - 24y - 64 = 0$ describes a circle. What is the area of the circle?`,
        options: [r`$208\pi$`, r`$52\pi$`, r`$25\pi$`, r`$100\pi$`],
        correctAnswer: 2,
        explanation: r`Dividing by $4$ gives $x^{2} + y^{2} - 6y - 16 = 0$, so $r^{2} = 9 + 16 = 25$ and the area is $25\pi$. Without the division, $r^{2}$ comes out as $64 + 144 = 208$; $52\pi$ divides that by $4$ too late, and $100\pi$ multiplies by $4$ in place of dividing.`,
      },
      {
        question: r`A circle has equation $5x^{2} + 5y^{2} + 20x - 25 = 0$. To the nearest tenth, what is the diameter of the circle?`,
        options: [r`$3.0$`, r`$6.0$`, r`$9.0$`, r`$22.4$`],
        correctAnswer: 1,
        explanation: r`Dividing by $5$ gives $x^{2} + y^{2} + 4x - 5 = 0$, so $r^{2} = 4 + 5 = 9$, $r = 3$ and the diameter is $6$. The value $3.0$ is the radius and $9.0$ is $r^{2}$. Skipping the division gives $r^{2} = 100 + 25 = 125$ and a diameter of about $22.4$.`,
      },
      {
        question: r`The circle $2x^{2} + 2y^{2} - 4x + 16y + k = 0$ has radius $3$, where $k$ is a constant. What is the value of $k$?`,
        options: [r`$16$`, r`$8$`, r`$59$`, r`$34$`],
        correctAnswer: 0,
        explanation: r`Dividing by $2$ gives $x^{2} + y^{2} - 2x + 8y + \frac{k}{2} = 0$, so $1 + 16 - \frac{k}{2} = 9$ and $k = 16$. The value $8$ is $\frac{k}{2}$, $59$ comes from the undivided equation ($4 + 64 - k = 9$), and $34$ is $2 \times 17$ with the radius ignored.`,
      },
      {
        question: r`What is the circumference of the circle $3x^{2} + 3y^{2} + 12x - 6y - 12 = 0$?`,
        options: [r`$9\pi$`, r`$3\pi$`, r`$6\pi$`, r`$18\pi$`],
        correctAnswer: 2,
        explanation: r`Dividing by $3$ gives $x^{2} + y^{2} + 4x - 2y - 4 = 0$, so $r^{2} = 4 + 1 + 4 = 9$, $r = 3$ and the circumference is $6\pi$. The value $9\pi$ is the area, $3\pi$ is $\pi r$, and $18\pi$ uses $9$ as the radius.`,
      },
      {
        question: r`A circle is given by $6x^{2} + 6y^{2} - 12x + 36y + 24 = 0$. If $r$ is its radius, what is the value of $r^{2}$?`,
        options: [r`$14$`, r`$36$`, r`$336$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`Dividing by $6$ gives $x^{2} + y^{2} - 2x + 6y + 4 = 0$, so $r^{2} = 1 + 9 - 4 = 6$. The value $14$ adds the constant where it should be subtracted, $36$ squares $6$ again, and $336$ is $36 + 324 - 24$ from the undivided equation.`,
      },
    ],
  },
  [r`You have just completed the square and the right side reads $25$. What is the single most reliable trap in this topic?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the diameter of the circle $(x + 4)^{2} + y^{2} = 81$?`,
        options: [r`$162$`, r`$9$`, r`$81$`, r`$18$`],
        correctAnswer: 3,
        explanation: r`Since $r^{2} = 81$, the radius is $9$ and the diameter is $18$. The value $162$ doubles $81$ as though it were the radius, $9$ is the radius, and $81$ is $r^{2}$.`,
      },
      {
        question: r`What is the radius of the circle $(x - 5)^{2} + (y - 1)^{2} = 12$?`,
        options: [r`$12$`, r`$6$`, r`$2\sqrt{3}$`, r`$4\sqrt{3}$`],
        correctAnswer: 2,
        explanation: r`The right side is $r^{2}$, so $r = \sqrt{12} = 2\sqrt{3}$. The value $12$ is $r^{2}$ itself, $6$ halves $12$ in place of taking its square root, and $4\sqrt{3}$ is the diameter.`,
      },
      {
        question: r`A circular region is bounded by $(x - 2)^{2} + (y - 2)^{2} = 16$. What is the area of the region?`,
        options: [r`$16\pi$`, r`$256\pi$`, r`$8\pi$`, r`$4\pi$`],
        correctAnswer: 0,
        explanation: r`The area is $\pi r^{2}$, and the right side already is $r^{2}$, so the area is $16\pi$. The value $256\pi$ squares $16$ as though it were the radius, $8\pi$ is the circumference, and $4\pi$ is $\pi r$.`,
      },
      {
        question: r`The circle $(x + 1)^{2} + (y - 3)^{2} = c$ has radius $6$, where $c$ is a constant. What is the value of $c$?`,
        options: [r`$6$`, r`$36$`, r`$12$`, r`$3$`],
        correctAnswer: 1,
        explanation: r`The right side of the equation is $r^{2}$, so $c = 6^{2} = 36$. The value $6$ writes the radius there, $12$ is the diameter, and $3$ halves the radius.`,
      },
      {
        question: r`What is the $y$-coordinate of the highest point of the circle $(x - 3)^{2} + (y - 4)^{2} = 100$?`,
        options: [r`$14$`, r`$104$`, r`$24$`, r`$-6$`],
        correctAnswer: 0,
        explanation: r`The radius is $\sqrt{100} = 10$, so the highest point is at $y = 4 + 10 = 14$. The value $104$ adds $r^{2}$, $24$ adds the diameter, and $-6$ is the lowest point.`,
      },
      {
        question: r`The circle $(x - 7)^{2} + (y + 7)^{2} = c$ has a circumference of $10\pi$, where $c$ is a constant. What is the value of $c$?`,
        options: [r`$5$`, r`$25$`, r`$10$`, r`$100$`],
        correctAnswer: 1,
        explanation: r`From $2\pi r = 10\pi$, $r = 5$, and the right side is $r^{2} = 25$. The value $5$ is the radius, $10$ is the diameter, and $100$ squares the diameter.`,
      },
    ],
  },
  [r`$(x + 3)^{2} + (y - 4)^{2} = 36$ — what is the center?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which equation describes the circle with center $(-2, 7)$ and radius $3$?`,
        options: [r`$(x - 2)^{2} + (y + 7)^{2} = 9$`, r`$(x + 2)^{2} + (y - 7)^{2} = 3$`, r`$(x - 2)^{2} + (y + 7)^{2} = 3$`, r`$(x + 2)^{2} + (y - 7)^{2} = 9$`],
        correctAnswer: 3,
        explanation: r`The form is $(x - h)^{2} + (y - k)^{2} = r^{2}$, so $h = -2$ gives $(x + 2)^{2}$, $k = 7$ gives $(y - 7)^{2}$, and the right side is $9$. The equations with $(x - 2)^{2}$ copy the coordinates' own signs, and those ending in $3$ leave the radius unsquared.`,
      },
      {
        question: r`What is the center of the circle with equation $x^{2} + (y - 8)^{2} = 25$?`,
        options: [r`$(0, -8)$`, r`$(8, 0)$`, r`$(0, 8)$`, r`$(-8, 0)$`],
        correctAnswer: 2,
        explanation: r`A bare $x^{2}$ is $(x - 0)^{2}$, and $(y - 8)^{2}$ means $k = 8$, so the center is $(0, 8)$. The point $(0, -8)$ copies the sign inside the square, and the other two put the $8$ in the $x$-coordinate.`,
      },
    ],
  },
  [r`'What is the shortest distance from point $P$ to the circle?' ($C$ is the center.)`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the distance from the point $(5, 5)$ to the nearest point of the circle $(x - 2)^{2} + (y - 1)^{2} = 16$?`,
        options: [r`$5$`, r`$1$`, r`$9$`, r`$4$`],
        correctAnswer: 1,
        explanation: r`The center is $(2, 1)$ and $r = 4$. The point is $\sqrt{9 + 16} = 5$ from the center, so it is outside and the nearest point is $5 - 4 = 1$ away. The value $5$ is the distance to the center, $9$ reaches the far side, and $4$ is the radius.`,
      },
      {
        question: r`A circle has center $(1, 1)$ and radius $14$. How far is the point $(4, 5)$ from the nearest point of the circle?`,
        options: [r`$5$`, r`$19$`, r`$9$`, r`$14$`],
        correctAnswer: 2,
        explanation: r`The point is $\sqrt{9 + 16} = 5$ from the center, less than $14$, so it is inside and the nearest point of the circle is $14 - 5 = 9$ away. The value $5$ is the distance to the center, $19$ is the distance to the farthest point, and $14$ is the radius.`,
      },
      {
        question: r`A circle has center $(-3, 0)$ and radius $2$. What is the distance from the point $(3, 8)$ to the point of the circle farthest from it?`,
        options: [r`$10$`, r`$8$`, r`$14$`, r`$12$`],
        correctAnswer: 3,
        explanation: r`The point is $\sqrt{36 + 64} = 10$ from the center, and the farthest point of the circle is one radius beyond the center: $10 + 2 = 12$. The value $10$ stops at the center, $8$ is the distance to the nearest point, and $14$ adds the diameter.`,
      },
      {
        question: r`Point $P$ lies outside a circle and is $17$ units from the circle's center. The shortest distance from $P$ to the circle is $9$. What is the radius of the circle?`,
        options: [r`$8$`, r`$26$`, r`$13$`, r`$4$`],
        correctAnswer: 0,
        explanation: r`For an outside point the shortest distance is $PC - r$, so $17 - r = 9$ and $r = 8$. The value $26$ adds the two numbers, $13$ averages them, and $4$ treats $8$ as a diameter.`,
      },
      {
        question: r`A circle is given by $(x - 3)^{2} + y^{2} = 16$. What is the shortest distance from the point $(3, -9)$ to the circle?`,
        options: [r`$9$`, r`$13$`, r`$7$`, r`$5$`],
        correctAnswer: 3,
        explanation: r`The center is $(3, 0)$ and $r = 4$. The point is $9$ from the center, so the shortest distance is $9 - 4 = 5$. The value $9$ is the distance to the center, $13$ reaches the far side, and $7$ subtracts from $16$, using $r^{2}$ as the radius.`,
      },
      {
        question: r`A circle has center $(2, 3)$ and radius $6$. To the nearest hundredth, how far is the point $(4, 4)$ from the nearest point of the circle?`,
        options: [r`$3.76$`, r`$2.24$`, r`$8.24$`, r`$6.00$`],
        correctAnswer: 0,
        explanation: r`The point is $\sqrt{4 + 1} = \sqrt{5} \approx 2.24$ from the center, less than $6$, so it is inside and the answer is $6 - 2.24 = 3.76$. The value $2.24$ is the distance to the center, $8.24$ is the distance to the far side, and $6.00$ is the radius.`,
      },
    ],
  },
  [r`A line $y = mx + k$ is tangent to a circle, but no point of contact is given.`]: {
    kind: 'calc',
    more: [
      {
        question: r`The line $y = -2x + k$ is tangent to the circle $x^{2} + y^{2} = 5$. What is the negative value of $k$?`,
        options: [r`$5$`, r`$-25$`, r`$-5$`, r`$-10$`],
        correctAnswer: 2,
        explanation: r`Substituting gives $5x^{2} - 4kx + (k^{2} - 5) = 0$, and a zero discriminant means $16k^{2} - 20(k^{2} - 5) = 0$, so $k^{2} = 25$. The negative value is $-5$. The value $5$ is the other tangent, $-25$ is $-k^{2}$, and $-10$ doubles the answer.`,
      },
      {
        question: r`A straight road is modeled by $y = k - x$ and the shore of a round lake by $x^{2} + y^{2} = 8$. The road touches the shore at exactly one point. What is the greater of the two possible values of $k$?`,
        options: [r`$-4$`, r`$4$`, r`$16$`, r`$8$`],
        correctAnswer: 1,
        explanation: r`Substituting gives $2x^{2} - 2kx + (k^{2} - 8) = 0$, and $4k^{2} - 8(k^{2} - 8) = 0$ gives $k^{2} = 16$, so $k = 4$ or $-4$. The greater value is $4$. The value $-4$ is the lesser one, $16$ is $k^{2}$, and $8$ is $r^{2}$.`,
      },
      {
        question: r`The edge of a round pond is modeled by $x^{2} + y^{2} = c$, where $c$ is a positive constant, and a straight fence by $y = x + 10$. The fence touches the pond's edge at only one point. What is the value of $c$?`,
        options: [r`$50$`, r`$100$`, r`$200$`, r`$25$`],
        correctAnswer: 0,
        explanation: r`Substituting gives $2x^{2} + 20x + (100 - c) = 0$. The discriminant is $400 - 8(100 - c)$, and setting it to zero gives $c = 50$. The value $100$ is $k^{2}$, $200$ doubles it where it should be halved, and $25$ halves twice.`,
      },
      {
        question: r`Substituting $y = 3x + k$ into $x^{2} + y^{2} = 10$ gives $10x^{2} + 6kx + (k^{2} - 10) = 0$. The line is tangent to the circle for two values of $k$. What is the product of those two values?`,
        options: [r`$100$`, r`$-100$`, r`$-10$`, r`$-40$`],
        correctAnswer: 1,
        explanation: r`Tangency needs a zero discriminant: $36k^{2} - 40(k^{2} - 10) = 0$, so $k^{2} = 100$ and $k = 10$ or $-10$. Their product is $-100$. The value $100$ is $k^{2}$ and ignores the opposite signs, $-10$ is one of the two values, and $-40$ uses the $40$ from the discriminant.`,
      },
      {
        question: r`A laser beam follows $y = mx + 5$, where $m$ is a positive constant, and grazes a round mirror whose edge is $x^{2} + y^{2} = 5$, meeting the edge only once. What is the value of $m$?`,
        options: [r`$4$`, r`$\frac{1}{2}$`, r`$2$`, r`$5$`],
        correctAnswer: 2,
        explanation: r`Substituting gives $(1 + m^{2})x^{2} + 10mx + 20 = 0$. Setting the discriminant to zero, $100m^{2} - 80(1 + m^{2}) = 0$, so $m^{2} = 4$ and $m = 2$. The value $4$ is $m^{2}$, $\frac{1}{2}$ inverts the slope, and $5$ just repeats the constant.`,
      },
      {
        question: r`The line $y = x + k$ is tangent to the circle $(x - 2)^{2} + y^{2} = 2$. One possible value of $k$ is $0$. What is the other?`,
        options: [r`$-2$`, r`$4$`, r`$2$`, r`$-4$`],
        correctAnswer: 3,
        explanation: r`Substituting gives $2x^{2} + (2k - 4)x + (k^{2} + 2) = 0$. The discriminant $(2k - 4)^{2} - 8(k^{2} + 2)$ simplifies to $-4k^{2} - 16k$, which is zero for $k = 0$ or $k = -4$. The value $-2$ sends the line through the center $(2, 0)$, and $4$ and $2$ come from reading the center as $(-2, 0)$.`,
      },
    ],
  },
  [r`You need the tangent line at a specific point ON the circle.`]: {
    kind: 'calc',
    more: [
      {
        question: r`The rim of a wheel is a circle centered at $(1, 1)$. A straight rod touches the rim at $(5, 3)$ without crossing it. What is the $y$-intercept of the rod's line?`,
        options: [r`$6.5$`, r`$0.5$`, r`$13$`, r`$-7$`],
        correctAnswer: 2,
        explanation: r`The radius has slope $\frac{3 - 1}{5 - 1} = \frac{1}{2}$, so the tangent has slope $-2$: $y - 3 = -2(x - 5)$, or $y = -2x + 13$. The value $6.5$ is this line's $x$-intercept, $0.5$ keeps the radius's slope, and $-7$ uses slope $2$ without the negative.`,
      },
      {
        question: r`A circular track is centered at $(0, 1)$. A straight road touches the track only at $(2, 7)$. At what value of $x$ does the road's line reach the $x$-axis?`,
        options: [r`$\frac{23}{3}$`, r`$23$`, r`$-\frac{1}{3}$`, r`$-23$`],
        correctAnswer: 1,
        explanation: r`The radius has slope $\frac{7 - 1}{2 - 0} = 3$, so the tangent is $y - 7 = -\frac{1}{3}(x - 2)$. Setting $y = 0$ gives $x - 2 = 21$ and $x = 23$. The value $\frac{23}{3}$ is the $y$-intercept, $-\frac{1}{3}$ is the $x$-intercept of the line with the radius's slope, and $-23$ has a sign slip.`,
      },
      {
        question: r`The circle $x^{2} + y^{2} - 4x - 2y - 20 = 0$ passes through the point $(6, 4)$. What is the slope of the tangent line at that point?`,
        options: [r`$-\frac{4}{3}$`, r`$\frac{3}{4}$`, r`$\frac{4}{3}$`, r`$-\frac{3}{4}$`],
        correctAnswer: 0,
        explanation: r`The center is $(2, 1)$, so the radius to $(6, 4)$ has slope $\frac{4 - 1}{6 - 2} = \frac{3}{4}$ and the tangent has slope $-\frac{4}{3}$. The value $\frac{3}{4}$ is the radius's slope, $\frac{4}{3}$ forgets the negative, and $-\frac{3}{4}$ forgets the reciprocal.`,
      },
      {
        question: r`Which equation describes the line tangent to the circle $x^{2} + y^{2} = 10$ at the point $(1, 3)$?`,
        options: [r`$3x - y = 0$`, r`$3x + y = 6$`, r`$x - 3y = -8$`, r`$x + 3y = 10$`],
        correctAnswer: 3,
        explanation: r`The radius to $(1, 3)$ has slope $3$, so the tangent has slope $-\frac{1}{3}$: $y - 3 = -\frac{1}{3}(x - 1)$, which is $x + 3y = 10$. The line $3x - y = 0$ is the radius itself, $3x + y = 6$ has slope $-3$, and $x - 3y = -8$ has slope $\frac{1}{3}$.`,
      },
      {
        question: r`A circle has center $(4, -1)$. The line tangent to the circle at the point $(2, b)$ has slope $\frac{2}{5}$. What is the value of $b$?`,
        options: [r`$-6$`, r`$4$`, r`$-1.8$`, r`$-0.2$`],
        correctAnswer: 1,
        explanation: r`The radius is perpendicular to the tangent, so its slope is $-\frac{5}{2}$: $\frac{b + 1}{2 - 4} = -\frac{5}{2}$ gives $b + 1 = 5$ and $b = 4$. The value $-6$ uses $\frac{5}{2}$ without the negative, $-1.8$ gives the radius the tangent's own slope, and $-0.2$ changes the sign but not the reciprocal.`,
      },
      {
        question: r`A circle is centered at $(2, 5)$, and $(2, 9)$ is one of its points. Which equation describes the line that touches the circle only at $(2, 9)$?`,
        options: [r`$y = 9$`, r`$x = 2$`, r`$y = 5$`, r`$x = 9$`],
        correctAnswer: 0,
        explanation: r`The radius from $(2, 5)$ to $(2, 9)$ is vertical, so the tangent is horizontal and passes through $(2, 9)$: $y = 9$. The line $x = 2$ is the radius's own line, $y = 5$ passes through the center, and $x = 9$ puts the $y$-value into a vertical line.`,
      },
    ],
  },
  [r`One sector angle is given in degrees and another in radians in the same question.`]: {
    kind: 'calc',
    more: [
      {
        question: r`A sector of a circle of radius $10$ has a central angle of $36$ degrees. What is the area of the sector?`,
        options: [r`$1800$`, r`$2\pi$`, r`$10\pi$`, r`$5\pi$`],
        correctAnswer: 2,
        explanation: r`The angle is in degrees, so the area is $\frac{36}{360}(100\pi) = 10\pi$. Putting $36$ into $\frac{1}{2}r^{2}\theta$ gives $1800$, far more than the whole circle. The value $2\pi$ is the arc length, and $5\pi$ halves the correct area.`,
      },
      {
        question: r`A formula needs an angle in radians, but the angle is given as $150$ degrees. What is the angle in radians?`,
        options: [r`$\frac{6\pi}{5}$`, r`$\frac{5\pi}{12}$`, r`$\frac{5\pi}{3}$`, r`$\frac{5\pi}{6}$`],
        correctAnswer: 3,
        explanation: r`Multiply degrees by $\frac{\pi}{180}$: $150 \cdot \frac{\pi}{180} = \frac{5\pi}{6}$. The value $\frac{6\pi}{5}$ inverts the fraction, $\frac{5\pi}{12}$ divides by $360$, and $\frac{5\pi}{3}$ divides by $90$.`,
      },
      {
        question: r`In a circle of radius $4$, sector $P$ has a central angle of $45$ degrees and sector $Q$ has a central angle of $\frac{\pi}{4}$ radians. What is the total area of the two sectors?`,
        options: [r`$2\pi$`, r`$4\pi$`, r`$8\pi$`, r`$16\pi$`],
        correctAnswer: 1,
        explanation: r`The two angles are equal, since $45$ degrees is $\frac{\pi}{4}$ radians. Each sector is $\frac{1}{8}$ of the circle, $\frac{1}{8}(16\pi) = 2\pi$, so the total is $4\pi$. The value $2\pi$ is one sector, $8\pi$ is half the circle, and $16\pi$ is the whole circle.`,
      },
      {
        question: r`The tip of a pendulum of length $9$ swings through an angle of $2$ radians and then through an angle of $120$ degrees. What total distance does the tip travel?`,
        options: [r`$18 + 3\pi$`, r`$9 + 6\pi$`, r`$18 + 12\pi$`, r`$18 + 6\pi$`],
        correctAnswer: 3,
        explanation: r`The first arc is $r\theta = 9(2) = 18$, and the second is $\frac{120}{360}(18\pi) = 6\pi$, so the total is $18 + 6\pi$. The value $18 + 3\pi$ uses $\pi r$ for the full circle, $9 + 6\pi$ halves the first arc, and $18 + 12\pi$ takes $\frac{240}{360}$ of the circle.`,
      },
      {
        question: r`An arc of a circle of radius $12$ has length $10\pi$. What is the measure of its central angle, in degrees?`,
        options: [r`$150$`, r`$75$`, r`$300$`, r`$2.6$`],
        correctAnswer: 0,
        explanation: r`In radians the angle is $\frac{s}{r} = \frac{10\pi}{12} = \frac{5\pi}{6}$, and $\frac{5\pi}{6} \cdot \frac{180}{\pi} = 150$ degrees. The value $2.6$ is the radian measure left unconverted, $75$ uses the diameter $24$ as the radius, and $300$ doubles the angle.`,
      },
      {
        question: r`A student finds the area of a sector with radius $2$ and a central angle of $90$ degrees by computing $\frac{1}{2}(2)^{2}(90) = 180$. What is the correct area of the sector?`,
        options: [r`$2\pi$`, r`$180$`, r`$\pi$`, r`$\frac{\pi}{2}$`],
        correctAnswer: 2,
        explanation: r`The formula $\frac{1}{2}r^{2}\theta$ takes radians only. In degrees the sector is $\frac{90}{360}$ of the circle: $\frac{1}{4}(4\pi) = \pi$. The value $180$ repeats the unit error, $2\pi$ is half the circle, and $\frac{\pi}{2}$ is the angle in radians, not the area.`,
      },
    ],
  },
  [r`Two parallel chords in a circle — when do you add their distances from the center, and when do you subtract?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A circular porthole has radius $13$ cm. Two parallel braces cross it as chords $10$ cm and $24$ cm long, and the middle of the porthole is between the braces. How many centimeters separate the braces?`,
        options: [r`$7$`, r`$17$`, r`$14$`, r`$12$`],
        correctAnswer: 1,
        explanation: r`The chords are $\sqrt{169 - 25} = 12$ and $\sqrt{169 - 144} = 5$ from the center. The center is between them, so the distances add: $12 + 5 = 17$. The value $7$ subtracts them, $14$ subtracts the chord lengths, and $12$ is one distance alone.`,
      },
      {
        question: r`A round pizza has radius $15$ cm. A cook makes two parallel straight cuts across it, $18$ cm and $24$ cm long, both to the left of the pizza's middle. How many centimeters apart are the cuts?`,
        options: [r`$21$`, r`$6$`, r`$3$`, r`$12$`],
        correctAnswer: 2,
        explanation: r`The chords are $\sqrt{225 - 81} = 12$ and $\sqrt{225 - 144} = 9$ from the center. On the same side the distances subtract: $12 - 9 = 3$. The value $21$ adds them, as for opposite sides, $6$ subtracts the chord lengths, and $12$ is one distance alone.`,
      },
      {
        question: r`A circle of radius $5$ has two different parallel chords, each of length $8$. How far apart are the two chords?`,
        options: [r`$3$`, r`$10$`, r`$8$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`Each chord is $\sqrt{25 - 16} = 3$ from the center. Two different chords at the same distance must be on opposite sides, so they are $3 + 3 = 6$ apart. The value $3$ is one chord's distance, $10$ is the diameter, and $8$ is the chord length.`,
      },
      {
        question: r`A round clock face has radius $10$ cm. A straight crack $16$ cm long runs from edge to edge, and a shorter crack runs parallel to it, $2$ cm farther from the middle of the face. How long is the shorter crack, in centimeters?`,
        options: [r`$12$`, r`$6$`, r`$16$`, r`$8$`],
        correctAnswer: 0,
        explanation: r`Each crack is a chord. The first is $\sqrt{100 - 64} = 6$ from the center, so the shorter one is $6 + 2 = 8$ from the center, and its half-length is $\sqrt{100 - 64} = 6$, giving a length of $12$. The value $6$ is the half-chord, $8$ is the new distance, and $16$ is the original chord.`,
      },
      {
        question: r`A round mirror of radius $25$ cm has two parallel scratches running from edge to edge, $40$ cm and $30$ cm long, both above the mirror's middle. How many centimeters apart are the scratches?`,
        options: [r`$35$`, r`$10$`, r`$5$`, r`$20$`],
        correctAnswer: 2,
        explanation: r`The chords are $\sqrt{625 - 400} = 15$ and $\sqrt{625 - 225} = 20$ from the center. Both are on the same side, so the distances subtract: $20 - 15 = 5$. The value $35$ adds them, $10$ subtracts the chord lengths, and $20$ is one distance alone.`,
      },
      {
        question: r`A circular window has radius $20$ cm. Two parallel bars cross it as chords of lengths $24$ cm and $32$ cm, one above the center and one below. How far apart are the bars, in centimeters?`,
        options: [r`$4$`, r`$28$`, r`$8$`, r`$16$`],
        correctAnswer: 1,
        explanation: r`The bars are $\sqrt{400 - 144} = 16$ and $\sqrt{400 - 256} = 12$ cm from the center. They are on opposite sides, so the distances add: $16 + 12 = 28$. The value $4$ subtracts them, $8$ subtracts the chord lengths, and $16$ is one distance alone.`,
      },
    ],
  },
  [r`A ring of uniform width $w$ surrounds a circle of radius $r$, then a depth and a price per cubic meter are given.`]: {
    kind: 'calc',
    more: [
      {
        question: r`A circular pond of radius $10$ m is surrounded by a boardwalk of uniform width $2$ m. What is the area of the boardwalk, in square meters?`,
        options: [r`$44\pi$`, r`$4\pi$`, r`$144\pi$`, r`$40\pi$`],
        correctAnswer: 0,
        explanation: r`The outer radius is $12$, so the area is $\pi(12^{2} - 10^{2}) = 44\pi$. The value $4\pi$ treats the width as a radius, $144\pi$ is the whole outer circle with the pond included, and $40\pi$ multiplies the pond's circumference by the width.`,
      },
      {
        question: r`A circular flower bed of radius $5$ m is surrounded by a border of uniform width $1$ m. Mulch is spread on the border to a depth of $0.2$ m. In terms of $\pi$, how many cubic meters of mulch are needed?`,
        options: [r`$11\pi$`, r`$0.2\pi$`, r`$7.2\pi$`, r`$2.2\pi$`],
        correctAnswer: 3,
        explanation: r`The border's area is $\pi(6^{2} - 5^{2}) = 11\pi$ square meters, and the volume is $11\pi(0.2) = 2.2\pi$ cubic meters. The value $11\pi$ stops at the area, $0.2\pi$ uses $\pi(1)^{2}$ for the border, and $7.2\pi$ covers the whole outer circle.`,
      },
      {
        question: r`A ring of uniform width surrounds a circle of radius $6$. The area of the ring is $13\pi$. What is the width of the ring?`,
        options: [r`$7$`, r`$13$`, r`$1$`, r`$3.6$`],
        correctAnswer: 2,
        explanation: r`From $\pi[(6 + w)^{2} - 36] = 13\pi$, $(6 + w)^{2} = 49$, so $6 + w = 7$ and $w = 1$. The value $7$ is the outer radius, $13$ is the area without $\pi$, and $3.6$ comes from $\pi w^{2} = 13\pi$, which treats the width as a radius.`,
      },
      {
        question: r`A circular table of radius $2$ m stands on a ring of tile of uniform width $1$ m that surrounds it. The tile is $10$ cm thick and costs $30$ dollars per cubic meter. In terms of $\pi$, what does the tile cost, in dollars?`,
        options: [r`$15\pi$`, r`$1500\pi$`, r`$5\pi$`, r`$3\pi$`],
        correctAnswer: 0,
        explanation: r`The ring's area is $\pi(3^{2} - 2^{2}) = 5\pi$ square meters. The thickness is $0.1$ m, so the volume is $0.5\pi$ cubic meters and the cost is $0.5\pi(30) = 15\pi$ dollars. The value $1500\pi$ leaves the thickness as $10$, $5\pi$ is the area, and $3\pi$ uses $\pi(1)^{2}$ for the ring.`,
      },
      {
        question: r`A ring surrounds a circle of radius $r$, and the width of the ring is also $r$. The area of the ring is how many times the area of the inner circle?`,
        options: [r`$1$`, r`$3$`, r`$4$`, r`$2$`],
        correctAnswer: 1,
        explanation: r`The outer radius is $2r$, so the ring's area is $\pi(4r^{2} - r^{2}) = 3\pi r^{2}$, three times the inner circle. The value $1$ uses $\pi w^{2}$ with $w = r$, $4$ counts the whole outer circle, and $2$ compares the radii, not the areas.`,
      },
      {
        question: r`A circular lawn of radius $9$ m is surrounded by a trench of uniform width $1$ m and depth $0.5$ m. Filling the trench with crushed stone costs $4$ dollars per cubic meter. In terms of $\pi$, what is the volume of the trench, in cubic meters?`,
        options: [r`$19\pi$`, r`$38\pi$`, r`$0.5\pi$`, r`$9.5\pi$`],
        correctAnswer: 3,
        explanation: r`The trench's area is $\pi(10^{2} - 9^{2}) = 19\pi$ and its volume is $19\pi(0.5) = 9.5\pi$ cubic meters. The question stops at the volume: $38\pi$ goes on to the cost in dollars, $19\pi$ is the area, and $0.5\pi$ uses $\pi(1)^{2}$ for the trench.`,
      },
    ],
  },
}
