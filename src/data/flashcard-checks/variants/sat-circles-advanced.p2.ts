import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-circles-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A circle with center $(h, k)$ and radius $r$ is cut by the $x$-axis or a line $y = c$. What is the fastest route to the chord's length, and to the triangle the chord makes with the center?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The line $y = 7$ crosses the circle $(x - 1)^{2} + (y - 4)^{2} = 25$ at two points. What is the distance between those points?`,
        options: [r`$4$`, r`$10$`, r`$5$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`The line is $7 - 4 = 3$ units from the center and $r = 5$, so the half-chord is $\sqrt{25 - 9} = 4$ and the chord is $8$. The value $4$ is the half-chord, $10$ is the diameter, and $5$ is the radius.`,
      },
      {
        question: r`A circle has center $(6, -2)$ and radius $10$. It crosses the $y$-axis at two points. How far apart are those points?`,
        options: [r`$8$`, r`$20$`, r`$16$`, r`$12$`],
        correctAnswer: 2,
        explanation: r`The $y$-axis is $6$ units from the center, so the half-chord is $\sqrt{100 - 36} = 8$ and the chord is $16$. The value $8$ is the half-chord, $20$ is the diameter, and $12$ doubles the distance to the axis.`,
      },
      {
        question: r`A circle with center $(1, 5)$ and radius $13$ crosses the $x$-axis at two points. What is the area of the triangle formed by those two points and the center?`,
        options: [r`$60$`, r`$120$`, r`$156$`, r`$50$`],
        correctAnswer: 0,
        explanation: r`The $x$-axis is $5$ from the center, so the half-chord is $12$ and the chord is $24$. The triangle has base $24$ and height $5$: $\frac{1}{2}(24)(5) = 60$. The value $120$ leaves out the $\frac{1}{2}$, $156$ uses the radius as the height, and $50$ is the perimeter.`,
      },
      {
        question: r`A circle with center $(-1, 8)$ and radius $17$ meets the line $y = 0$ at two points. What is the perimeter of the triangle formed by those two points and the center?`,
        options: [r`$30$`, r`$64$`, r`$47$`, r`$98$`],
        correctAnswer: 1,
        explanation: r`The line is $8$ from the center, so the half-chord is $15$ and the chord is $30$. The other two sides are radii: $30 + 17 + 17 = 64$. The value $30$ is the chord alone, $47$ adds only one radius, and $98$ adds two diameters.`,
      },
      {
        question: r`A circle of radius $13$ has its center at $(0, k)$, where $k > 0$. The circle cuts a chord of length $10$ from the $x$-axis. What is the value of $k$?`,
        options: [r`$5$`, r`$12$`, r`$8$`, r`$\sqrt{69}$`],
        correctAnswer: 1,
        explanation: r`The half-chord is $5$, and $5^{2} + k^{2} = 13^{2}$ gives $k = 12$. The value $5$ is the half-chord, $8$ subtracts $5$ from $13$ without squaring, and $\sqrt{69}$ uses the whole chord, $169 - 100$.`,
      },
      {
        question: r`A tunnel's cross-section is the part of the circle $x^{2} + (y - 2)^{2} = 16$ that lies above the $x$-axis, and the $x$-axis is the road. How wide is the tunnel at road level?`,
        options: [r`$2\sqrt{3}$`, r`$8$`, r`$4\sqrt{3}$`, r`$4\sqrt{5}$`],
        correctAnswer: 2,
        explanation: r`The $x$-axis is $2$ from the center and $r = 4$, so the half-chord is $\sqrt{16 - 4} = 2\sqrt{3}$ and the chord is $4\sqrt{3}$. The value $2\sqrt{3}$ is the half-chord, $8$ is the diameter, and $4\sqrt{5}$ adds the squares where they should be subtracted.`,
      },
    ],
  },
  [r`How do you tell whether a point is inside, on, or outside the circle $x^{2} + y^{2} + Dx + Ey + F = 0$ without completing the square?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A circular fence is modeled by $x^{2} + y^{2} + 2x - 8 = 0$, and four posts stand at the points below. Which post is strictly inside the fence?`,
        options: [r`$(1, 2)$`, r`$(2, 0)$`, r`$(-1, 3)$`, r`$(-4, 1)$`],
        correctAnswer: 0,
        explanation: r`Substituting $(1, 2)$ gives $1 + 4 + 2 - 8 = -1$, which is negative, so it is inside. The points $(2, 0)$ and $(-1, 3)$ both give $0$: they are on the circle, which is not the interior. The point $(-4, 1)$ gives $16 + 1 - 8 - 8 = 1$, so it is outside.`,
      },
      {
        question: r`A circle of radius $3$ is written in the form $x^{2} + y^{2} + Dx + Ey + F = 0$. Substituting point $P$ into the left side gives $7$. How far is $P$ from the center of the circle?`,
        options: [r`$16$`, r`$10$`, r`$\sqrt{7}$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`The substituted value is $d^{2} - r^{2}$, so $d^{2} - 9 = 7$, $d^{2} = 16$ and $d = 4$. The value $16$ is $d^{2}$, $10$ adds the radius without squaring it, and $\sqrt{7}$ treats $7$ as $d^{2}$ itself.`,
      },
    ],
  },
  [r`A line $y = c$ meets a circle with center $(h, k)$ and radius $r$ at exactly one point. What is $c$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A straight vertical wall just touches a round fountain whose edge is $(x + 2)^{2} + (y - 5)^{2} = 49$, on the side with the smaller $x$-values. What is the equation of the wall's line?`,
        options: [r`$x = 5$`, r`$x = -9$`, r`$x = -2$`, r`$x = -51$`],
        correctAnswer: 1,
        explanation: r`The center is $(-2, 5)$ and $r = 7$, so the tangent on the left is $x = -2 - 7 = -9$. The line $x = 5$ is the tangent on the right, $x = -2$ passes through the center, and $x = -51$ subtracts $r^{2}$.`,
      },
      {
        question: r`The horizontal line $y = c$ touches the circle $x^{2} + y^{2} - 10y + 9 = 0$ at exactly one point. What is the lesser of the two possible values of $c$?`,
        options: [r`$9$`, r`$5$`, r`$-11$`, r`$1$`],
        correctAnswer: 3,
        explanation: r`Completing the square gives $x^{2} + (y - 5)^{2} = 16$, so the center is $(0, 5)$ and $r = 4$. The tangents are $y = 9$ and $y = 1$, and the lesser is $1$. The value $9$ is the other tangent, $5$ is the line through the center, and $-11$ subtracts $r^{2}$.`,
      },
      {
        question: r`The lines $y = 10$ and $y = -2$ are both tangent to the same circle. What is the radius of the circle?`,
        options: [r`$6$`, r`$12$`, r`$4$`, r`$8$`],
        correctAnswer: 0,
        explanation: r`The two horizontal tangents are $k + r$ and $k - r$, so they are one diameter apart: $10 - (-2) = 12$, and $r = 6$. The value $12$ is the diameter, $4$ is the center's $y$-coordinate, and $8$ comes from $10 - 2$.`,
      },
      {
        question: r`A circle of radius $5$ has center $(2, k)$. The line $y = 3$ is tangent to the circle, and the center lies above this line. What is the value of $k$?`,
        options: [r`$-2$`, r`$5$`, r`$8$`, r`$13$`],
        correctAnswer: 2,
        explanation: r`A horizontal tangent is exactly $r$ from the center, and the center is above the line, so $k = 3 + 5 = 8$. The value $-2$ puts the center below the line, $5$ is the radius, and $13$ adds the diameter.`,
      },
      {
        question: r`A circle with center $(4, 6)$ is tangent to the $x$-axis. A second horizontal line is also tangent to the circle. What is the equation of that line?`,
        options: [r`$y = 6$`, r`$y = 10$`, r`$y = 8$`, r`$y = 12$`],
        correctAnswer: 3,
        explanation: r`The $x$-axis is $6$ below the center, so $r = 6$ and the other horizontal tangent is $y = 6 + 6 = 12$. The line $y = 6$ passes through the center, $y = 10$ uses the $x$-coordinate $4$ as the radius, and $y = 8$ doubles that $x$-coordinate.`,
      },
      {
        question: r`A circle has center $(-3, 2)$ and radius $5$. The vertical line $x = a$ is tangent to the circle. What is the sum of the two possible values of $a$?`,
        options: [r`$4$`, r`$-6$`, r`$10$`, r`$-16$`],
        correctAnswer: 1,
        explanation: r`The vertical tangents are $x = -3 + 5 = 2$ and $x = -3 - 5 = -8$, and $2 + (-8) = -6$. The value $4$ uses the $y$-coordinate of the center, $10$ is the distance between the two lines, and $-16$ is the product of the two values.`,
      },
    ],
  },
  [r`Two circles are tangent externally, with centers $A$ and $B$ and radii $r_A$ and $r_B$. Where is the point of contact?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A coin of radius $1$ centered at the origin rests against a plate of radius $4$ centered at $(3, 4)$, so that their circular edges meet at a single point. What is that point?`,
        options: [r`$(0.6, 0.8)$`, r`$(1.5, 2)$`, r`$(2.4, 3.2)$`, r`$(0.75, 1)$`],
        correctAnswer: 0,
        explanation: r`The centers are $5 = 1 + 4$ apart, and the contact point is $1$ unit from the origin, $\frac{1}{5}$ of the way to $(3, 4)$: $(0.6, 0.8)$. The point $(1.5, 2)$ is the midpoint, $(2.4, 3.2)$ measures the larger radius from the origin, and $(0.75, 1)$ uses the ratio $1$ to $4$ as the fraction.`,
      },
      {
        question: r`Two circles, each of radius $5$, have centers $(-3, 1)$ and $(5, 7)$. They are tangent to each other. What is the point of tangency?`,
        options: [r`$(4, 3)$`, r`$(2, 8)$`, r`$(1, 4)$`, r`$(-1, 2.5)$`],
        correctAnswer: 2,
        explanation: r`The centers are $\sqrt{64 + 36} = 10 = 5 + 5$ apart. With equal radii the contact point is the midpoint: $\left(\frac{-3 + 5}{2}, \frac{1 + 7}{2}\right) = (1, 4)$. The point $(4, 3)$ is half the displacement, not yet added to a center, $(2, 8)$ adds the coordinates without halving, and $(-1, 2.5)$ goes only a quarter of the way.`,
      },
      {
        question: r`Two circles are tangent externally, and their centers are $13$ units apart. One circle has radius $4$. What is the radius of the other?`,
        options: [r`$9$`, r`$17$`, r`$6.5$`, r`$13$`],
        correctAnswer: 0,
        explanation: r`For external tangency the distance between the centers equals the sum of the radii: $4 + r = 13$, so $r = 9$. The value $17$ adds where it should subtract, $6.5$ assumes the contact point is the midpoint, and $13$ is the distance itself.`,
      },
      {
        question: r`Circle $A$ has radius $2$ and circle $B$ has radius $6$. The circles are tangent externally. The point of contact is what fraction of the way from $A$'s center to $B$'s center?`,
        options: [r`$\frac{1}{3}$`, r`$\frac{1}{2}$`, r`$\frac{3}{4}$`, r`$\frac{1}{4}$`],
        correctAnswer: 3,
        explanation: r`The contact point is $r_A = 2$ from $A$'s center along a segment of length $2 + 6 = 8$, so the fraction is $\frac{2}{8} = \frac{1}{4}$. The value $\frac{1}{3}$ divides one radius by the other, $\frac{1}{2}$ is right only for equal radii, and $\frac{3}{4}$ measures from $B$.`,
      },
      {
        question: r`A small wheel centered at $(2, 5)$ with radius $10$ presses against a large wheel centered at $(26, 5)$ with radius $14$. What is the $x$-coordinate of the point where the two rims meet?`,
        options: [r`$14$`, r`$16$`, r`$12$`, r`$10$`],
        correctAnswer: 2,
        explanation: r`The centers are $24 = 10 + 14$ apart on the horizontal line $y = 5$, and the contact point is $10$ units from the small wheel's center: $x = 2 + 10 = 12$. The value $14$ is the midpoint, $16$ measures the large wheel's radius from the small wheel's center, and $10$ forgets to add the starting coordinate.`,
      },
      {
        question: r`A circle centered at the origin with radius $6$ is tangent externally to a circle with center $(9, 12)$ and radius $9$. At what point do the two circles touch?`,
        options: [r`$(4.5, 6)$`, r`$(3.6, 4.8)$`, r`$(5.4, 7.2)$`, r`$(6, 8)$`],
        correctAnswer: 1,
        explanation: r`The centers are $\sqrt{81 + 144} = 15 = 6 + 9$ apart, so the contact point is $\frac{6}{15} = \frac{2}{5}$ of the way from the origin to $(9, 12)$: $(3.6, 4.8)$. The point $(4.5, 6)$ is the midpoint, $(5.4, 7.2)$ measures the other radius from the origin, and $(6, 8)$ uses the fraction $\frac{6}{9}$.`,
      },
    ],
  },
  [r`The line $y = mx$ is tangent to a circle whose center $C$ is on the $x$-axis. What right triangle answers every version of this question?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A ramp follows $y = mx$ from the origin, with $m > 0$, and just touches a round tank whose edge is $(x - 10)^{2} + y^{2} = 36$. What is the ramp's slope $m$?`,
        options: [r`$\frac{4}{3}$`, r`$\frac{3}{4}$`, r`$\frac{3}{5}$`, r`$\frac{4}{5}$`],
        correctAnswer: 1,
        explanation: r`The right triangle has hypotenuse $OC = 10$ and leg $r = 6$, so $OT = 8$. The slope is the tangent of the angle at the origin, $\frac{r}{OT} = \frac{6}{8} = \frac{3}{4}$. The value $\frac{4}{3}$ inverts it, $\frac{3}{5}$ is the sine of that angle, and $\frac{4}{5}$ is its cosine.`,
      },
      {
        question: r`A ray from the origin with positive slope grazes the circle $(x - 15)^{2} + y^{2} = 144$, meeting it at the single point $T$. How far is $T$ from the $y$-axis?`,
        options: [r`$7.2$`, r`$9.0$`, r`$1.33$`, r`$5.4$`],
        correctAnswer: 3,
        explanation: r`With $OC = 15$ and $r = 12$, the tangent segment is $OT = 9$. The angle at the origin has cosine $\frac{9}{15}$, so the $x$-coordinate of $T$, its distance from the $y$-axis, is $9 \cdot \frac{9}{15} = 5.4$. The value $7.2$ is the $y$-coordinate, $9.0$ is the length of the tangent segment, and $1.33$ is the slope.`,
      },
      {
        question: r`A rope runs straight from the origin with positive slope and rests against a round post whose edge is $(x - 25)^{2} + y^{2} = 225$, touching it at one point. How far above the $x$-axis is that point?`,
        options: [r`$16$`, r`$20$`, r`$12$`, r`$0.75$`],
        correctAnswer: 2,
        explanation: r`With $OC = 25$ and $r = 15$, the tangent segment is $OT = 20$. The angle at the origin has sine $\frac{15}{25}$, so $y = 20 \cdot \frac{15}{25} = 12$. The value $16$ is the $x$-coordinate, $20$ is the length of the tangent segment, and $0.75$ is the slope.`,
      },
      {
        question: r`A circle has its center at $(13, 0)$. A line through the origin is tangent to the circle, and the point of tangency is $12$ units from the origin. What is the radius of the circle?`,
        options: [r`$5$`, r`$1$`, r`$25$`, r`$17.7$`],
        correctAnswer: 0,
        explanation: r`The right angle is at the point of tangency, so $12^{2} + r^{2} = 13^{2}$ and $r = 5$. The value $1$ subtracts without squaring, $25$ is $r^{2}$, and $17.7$ treats $13$ as a leg and finds a hypotenuse.`,
      },
      {
        question: r`A chute follows $y = mx$ downward from the origin, so $m < 0$, and just touches a round silo whose edge is $(x - 20)^{2} + y^{2} = 144$. What is the value of $m$?`,
        options: [r`$-\frac{3}{4}$`, r`$\frac{3}{4}$`, r`$-\frac{4}{3}$`, r`$-\frac{3}{5}$`],
        correctAnswer: 0,
        explanation: r`With $OC = 20$ and $r = 12$, $OT = 16$, so the slope has size $\frac{12}{16} = \frac{3}{4}$, and the stem asks for the negative one: $-\frac{3}{4}$. The value $\frac{3}{4}$ is the mirror-image tangent, $-\frac{4}{3}$ inverts the ratio, and $-\frac{3}{5}$ divides the radius by $OC$.`,
      },
      {
        question: r`The line $y = mx$ is tangent to the circle $(x - 15)^{2} + y^{2} = 81$ at point $T$. Point $O$ is the origin and $C$ is the center of the circle. What is the area of triangle $OTC$?`,
        options: [r`$108$`, r`$67.5$`, r`$90$`, r`$54$`],
        correctAnswer: 3,
        explanation: r`The right angle is at $T$, with $CT = 9$ and $OT = \sqrt{225 - 81} = 12$, so the area is $\frac{1}{2}(12)(9) = 54$. The value $108$ leaves out the $\frac{1}{2}$, $67.5$ uses $OC = 15$ and $9$ as the legs, and $90$ uses $15$ and $12$.`,
      },
    ],
  },
  [r`What is the perimeter of a sector with radius $r$ and arc length $s$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A slice of a circular pie has radius $5$ inches and a central angle of $2$ radians. What is the perimeter of the slice, in inches?`,
        options: [r`$10$`, r`$20$`, r`$15$`, r`$25$`],
        correctAnswer: 1,
        explanation: r`The arc is $r\theta = 5(2) = 10$, and the perimeter adds two radii: $10 + 10 = 20$. The value $10$ is the arc alone, $15$ adds one radius, and $25$ is the area $\frac{1}{2}(25)(2)$.`,
      },
      {
        question: r`A paper fan opens into a sector whose straight edges are $9$ inches long and meet at an angle of $80$ degrees. How many inches of trim are needed to go all the way around the fan?`,
        options: [r`$4\pi + 9$`, r`$18\pi + 18$`, r`$4\pi + 18$`, r`$4\pi + 81$`],
        correctAnswer: 2,
        explanation: r`The arc is $\frac{80}{360}(18\pi) = 4\pi$, and two radii add $18$: $4\pi + 18$. The value $4\pi + 9$ adds one radius, $18\pi + 18$ uses the whole circumference as the arc, and $4\pi + 81$ adds $r^{2}$.`,
      },
      {
        question: r`A sector with radius $8$ has a perimeter of $30$. What is the length of its arc?`,
        options: [r`$22$`, r`$46$`, r`$7$`, r`$14$`],
        correctAnswer: 3,
        explanation: r`The perimeter is $s + 2r$, so $s + 16 = 30$ and $s = 14$. The value $22$ subtracts only one radius, $46$ adds the radii, and $7$ halves the correct arc.`,
      },
      {
        question: r`A sector has a central angle of $1.5$ radians and a perimeter of $28$. What is its radius?`,
        options: [r`$12$`, r`$18.7$`, r`$8$`, r`$14$`],
        correctAnswer: 2,
        explanation: r`The arc is $1.5r$, so the perimeter is $1.5r + 2r = 3.5r = 28$ and $r = 8$. The value $12$ is the arc, $18.7$ divides $28$ by $1.5$ as though the perimeter were the arc alone, and $14$ ignores the arc.`,
      },
      {
        question: r`A window is a semicircle of radius $7$ feet, including its straight edge. What is the perimeter of the window, in feet?`,
        options: [r`$7\pi + 14$`, r`$7\pi + 7$`, r`$14\pi + 14$`, r`$7\pi + 49$`],
        correctAnswer: 0,
        explanation: r`A semicircle is a sector with a $180$-degree angle: the arc is $\frac{1}{2}(14\pi) = 7\pi$ and the straight edge is two radii, $14$. The value $7\pi + 7$ adds one radius, $14\pi + 14$ uses the full circumference, and $7\pi + 49$ adds $r^{2}$.`,
      },
      {
        question: r`A quarter of a circular tile of radius $4$ cm is cut out as a sector. To the nearest tenth of a centimeter, what is the perimeter of the piece?`,
        options: [r`$6.3$`, r`$14.3$`, r`$10.3$`, r`$12.6$`],
        correctAnswer: 1,
        explanation: r`The arc is $\frac{1}{4}(8\pi) = 2\pi \approx 6.3$, and two radii add $8$: about $14.3$. The value $6.3$ is the arc alone, $10.3$ adds one radius, and $12.6$ is the area $4\pi$.`,
      },
    ],
  },
  [r`A sector's area and central angle are given, and the question asks for the length of its arc.`]: {
    kind: 'calc',
    more: [
      {
        question: r`A wedge of cheese has a top face shaped like a sector, with an angle of $45$ degrees at its tip and an area of $2\pi$ square inches. How long is the curved edge of the top face, in inches?`,
        options: [r`$4$`, r`$8\pi$`, r`$2\pi$`, r`$\pi$`],
        correctAnswer: 3,
        explanation: r`The sector is $\frac{1}{8}$ of its circle, so $\frac{1}{8}\pi r^{2} = 2\pi$ gives $r^{2} = 16$ and $r = 4$. The arc is $\frac{1}{8}(8\pi) = \pi$. The value $4$ is the radius, $8\pi$ is the full circumference, and $2\pi$ repeats the area.`,
      },
      {
        question: r`A sector-shaped rug covers $27\pi$ square feet, and its straight edges meet at an angle of $\frac{2\pi}{3}$ radians. How long is the rug's curved edge, in feet?`,
        options: [r`$9$`, r`$6\pi$`, r`$18\pi$`, r`$3\pi$`],
        correctAnswer: 1,
        explanation: r`The sector is $\frac{2\pi/3}{2\pi} = \frac{1}{3}$ of its circle, so $\frac{1}{3}\pi r^{2} = 27\pi$ gives $r = 9$, and the arc is $\frac{1}{3}(18\pi) = 6\pi$. The value $9$ is the radius, $18\pi$ is the full circumference, and $3\pi$ takes a third of $\pi r$.`,
      },
      {
        question: r`A quarter-circle region has an area of $25\pi$. What is the length of its curved edge?`,
        options: [r`$10$`, r`$20\pi$`, r`$5\pi$`, r`$2.5\pi$`],
        correctAnswer: 2,
        explanation: r`From $\frac{1}{4}\pi r^{2} = 25\pi$, $r^{2} = 100$ and $r = 10$. The curved edge is $\frac{1}{4}(20\pi) = 5\pi$. The value $10$ is the radius, $20\pi$ is the full circumference, and $2.5\pi$ takes a quarter of $\pi r$.`,
      },
      {
        question: r`A sector has an area of $12\pi$ and a central angle of $120$ degrees. What is the radius of the sector?`,
        options: [r`$6$`, r`$36$`, r`$4$`, r`$12$`],
        correctAnswer: 0,
        explanation: r`The sector is $\frac{1}{3}$ of its circle, so $\frac{1}{3}\pi r^{2} = 12\pi$, $r^{2} = 36$ and $r = 6$. The value $36$ is $r^{2}$, $4$ divides by $3$ where it should multiply, and $12$ just repeats the number in the area.`,
      },
      {
        question: r`A sector has an arc of length $3\pi$ and a central angle of $54$ degrees. What is the area of the sector?`,
        options: [r`$10$`, r`$100\pi$`, r`$30\pi$`, r`$15\pi$`],
        correctAnswer: 3,
        explanation: r`The sector is $\frac{54}{360} = \frac{3}{20}$ of its circle, so $\frac{3}{20}(2\pi r) = 3\pi$ gives $r = 10$, and the area is $\frac{3}{20}(100\pi) = 15\pi$. The value $10$ is the radius, $100\pi$ is the whole circle, and $30\pi$ leaves out the $\frac{1}{2}$ in $\frac{1}{2}rs$.`,
      },
      {
        question: r`A fan-shaped stage is a sector that covers $40\pi$ square meters, and its two straight sides meet at an angle of $144$ degrees. How long is the stage's curved front, in meters?`,
        options: [r`$8\pi$`, r`$10$`, r`$20\pi$`, r`$4\pi$`],
        correctAnswer: 0,
        explanation: r`The sector is $\frac{144}{360} = \frac{2}{5}$ of its circle, so $\frac{2}{5}\pi r^{2} = 40\pi$ gives $r^{2} = 100$ and $r = 10$. The arc is $\frac{2}{5}(20\pi) = 8\pi$. The value $10$ is the radius, $20\pi$ is the full circumference, and $4\pi$ takes the fraction of $\pi r$.`,
      },
    ],
  },
  [r`A point is $r$ from the center of something turning at a given number of revolutions per minute. How far does the point travel in a time given in seconds?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A seat on a playground merry-go-round is $5$ m from the center. The merry-go-round turns at $3$ revolutions per minute. In terms of $\pi$, how far does the seat move in $40$ seconds, in meters?`,
        options: [r`$10\pi$`, r`$20\pi$`, r`$30\pi$`, r`$2\pi$`],
        correctAnswer: 1,
        explanation: r`In $40$ seconds the ride makes $3 \times \frac{40}{60} = 2$ revolutions, each $2\pi(5) = 10\pi$ m, for $20\pi$ m. The value $10\pi$ uses $\pi r$ per revolution, $30\pi$ is a full minute, and $2\pi$ multiplies the number of revolutions by $\pi$ alone.`,
      },
      {
        question: r`A speck of dust sits $0.5$ m from the center of a disk spinning at $45$ revolutions per minute. In terms of $\pi$, how many meters does the speck travel in $20$ seconds?`,
        options: [r`$45\pi$`, r`$7.5\pi$`, r`$15\pi$`, r`$30\pi$`],
        correctAnswer: 2,
        explanation: r`In $20$ seconds the disk makes $45 \times \frac{1}{3} = 15$ revolutions, each $2\pi(0.5) = \pi$ m, for $15\pi$ m. The value $45\pi$ is a full minute, $7.5\pi$ uses $\pi r$ per revolution, and $30\pi$ doubles the radius to $1$ m.`,
      },
      {
        question: r`A point $3$ m from the center of a turning wheel travels $30\pi$ m in $30$ seconds at a constant rate. How many revolutions per minute does the wheel make?`,
        options: [r`$5$`, r`$20$`, r`$10$`, r`$30$`],
        correctAnswer: 2,
        explanation: r`One revolution is $2\pi(3) = 6\pi$ m, so $30\pi$ m is $5$ revolutions in half a minute, which is $10$ per minute. The value $5$ is the count for $30$ seconds only, $20$ uses $\pi r$ per revolution, and $30$ repeats a number from the stem.`,
      },
      {
        question: r`A mark is $1$ m from the center of a wheel that turns at $12$ revolutions per minute. How many seconds does the mark take to travel $8\pi$ m?`,
        options: [r`$20$`, r`$40$`, r`$4$`, r`$10$`],
        correctAnswer: 0,
        explanation: r`One revolution is $2\pi(1) = 2\pi$ m, so $8\pi$ m is $4$ revolutions. At $12$ per minute, one revolution takes $5$ seconds, so the time is $20$ seconds. The value $40$ uses $\pi r$ per revolution, $4$ is the number of revolutions, and $10$ counts only two revolutions.`,
      },
      {
        question: r`A drill bit turns at $2$ revolutions per second. A point on the bit is $0.25$ cm from its axis. In terms of $\pi$, how many centimeters does the point travel in $1$ minute?`,
        options: [r`$\pi$`, r`$60\pi$`, r`$30\pi$`, r`$120\pi$`],
        correctAnswer: 1,
        explanation: r`The rate is per second and the time is $60$ seconds, so there are $120$ revolutions, each $2\pi(0.25) = 0.5\pi$ cm, for $60\pi$ cm. The value $\pi$ uses one second only, $30\pi$ uses $\pi r$ per revolution, and $120\pi$ uses $0.5$ cm as the radius.`,
      },
      {
        question: r`A Ferris-style display wheel has a diameter of $6$ m and turns at $4$ revolutions per minute. In terms of $\pi$, how far does a point on its rim travel in $45$ seconds, in meters?`,
        options: [r`$36\pi$`, r`$24\pi$`, r`$9\pi$`, r`$18\pi$`],
        correctAnswer: 3,
        explanation: r`In $45$ seconds the wheel makes $4 \times \frac{3}{4} = 3$ revolutions. The radius is $3$ m, so each revolution is $6\pi$ m and the distance is $18\pi$ m. The value $36\pi$ uses the diameter as the radius, $24\pi$ is a full minute, and $9\pi$ uses $\pi r$ per revolution.`,
      },
    ],
  },
  [r`A wheel of radius $r$ turns at a rate given in radians per second. How far does a point on the rim move (or how far does the wheel roll without slipping)?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A tire of radius $0.2$ m rolls without slipping at $15$ radians per second. How far does it roll in $4$ seconds, in meters?`,
        options: [r`$3$`, r`$24$`, r`$60$`, r`$12$`],
        correctAnswer: 3,
        explanation: r`In $4$ seconds the tire turns through $60$ radians, and $s = r\theta = 0.2 \times 60 = 12$ m. The value $3$ is one second only, $24$ uses the diameter as the radius, and $60$ is the angle in radians, not a distance.`,
      },
      {
        question: r`A motor shaft turns through $5\pi$ radians each second. How many complete revolutions does it make in $12$ seconds?`,
        options: [r`$30$`, r`$60$`, r`$2.5$`, r`$150$`],
        correctAnswer: 0,
        explanation: r`In $12$ seconds the shaft turns through $60\pi$ radians, and one revolution is $2\pi$ radians, so it makes $30$ revolutions. The value $60$ divides by $\pi$ only, $2.5$ is the number of revolutions in one second, and $150$ multiplies $2.5$ by $60$ as if for a minute.`,
      },
      {
        question: r`A point on the rim of a wheel of radius $1.5$ m travels $18$ m in $6$ seconds at a constant rate. At how many radians per second does the wheel turn?`,
        options: [r`$3$`, r`$2$`, r`$12$`, r`$4.5$`],
        correctAnswer: 1,
        explanation: r`The total angle is $\frac{s}{r} = \frac{18}{1.5} = 12$ radians, and over $6$ seconds that is $2$ radians per second. The value $3$ is the speed in meters per second, $12$ is the total angle, and $4.5$ multiplies $3$ by the radius where it should divide.`,
      },
      {
        question: r`The tip of a radar arm $3$ m long sweeps through $\frac{\pi}{6}$ radians each second. In terms of $\pi$, how many meters does the tip travel in $4$ seconds?`,
        options: [r`$\frac{2\pi}{3}$`, r`$4\pi$`, r`$2\pi$`, r`$\frac{\pi}{2}$`],
        correctAnswer: 2,
        explanation: r`In $4$ seconds the arm turns through $\frac{2\pi}{3}$ radians, and $s = r\theta = 3 \cdot \frac{2\pi}{3} = 2\pi$ m. The value $\frac{2\pi}{3}$ is the angle without the radius, $4\pi$ uses $6$ m as the radius, and $\frac{\pi}{2}$ is one second only.`,
      },
      {
        question: r`A spool of radius $0.1$ m winds in rope while turning at $3$ radians per second. How many meters of rope does it wind in $2$ minutes?`,
        options: [r`$0.6$`, r`$72$`, r`$36$`, r`$360$`],
        correctAnswer: 2,
        explanation: r`Two minutes is $120$ seconds, so the spool turns through $360$ radians and winds $0.1 \times 360 = 36$ m. The value $0.6$ treats the time as $2$ seconds, $72$ uses the diameter as the radius, and $360$ is the angle in radians.`,
      },
      {
        question: r`A wheel rolls without slipping at $10$ radians per second and covers $45$ m in $9$ seconds. What is the radius of the wheel, in meters?`,
        options: [r`$2$`, r`$0.5$`, r`$4.5$`, r`$0.25$`],
        correctAnswer: 1,
        explanation: r`In $9$ seconds the wheel turns through $90$ radians, and $s = r\theta$ gives $45 = 90r$, so $r = 0.5$ m. The value $2$ inverts the ratio, $4.5$ divides the distance by the rate without the time, and $0.25$ halves the radius as though $0.5$ were a diameter.`,
      },
    ],
  },
  [r`A point on the rim of a vertical wheel of radius $r$ starts at the lowest point, and the wheel turns through an angle $\theta$. How high is the point above where it started?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A valve on the rim of a vertical wheel of radius $6$ dm is at the lowest point. The wheel turns through $\frac{2\pi}{3}$ radians. How many decimeters above its starting point is the valve? ($\cos 120^{\circ} = -0.5$)`,
        options: [r`$9.0$`, r`$3.0$`, r`$6.0$`, r`$11.2$`],
        correctAnswer: 0,
        explanation: r`The height is $r - r\cos\theta = 6 - 6(-0.5) = 9$ dm: past a quarter turn the valve is above the center. The value $3.0$ subtracts the $3$, as for a $60$-degree turn, $6.0$ is the radius, and $11.2$ uses $6 + 6\sin 120^{\circ}$.`,
      },
      {
        question: r`A gondola starts at the lowest point of a vertical wheel of radius $8$ m. The wheel makes a quarter turn. How many meters above its starting point is the gondola?`,
        options: [r`$16$`, r`$0$`, r`$4$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`A quarter turn is $90$ degrees and $\cos 90^{\circ} = 0$, so the height is $r - r\cos\theta = 8 - 0 = 8$ m: the gondola is level with the center. The value $16$ is the top of the wheel, $0$ uses the cosine alone, and $4$ halves the radius.`,
      },
      {
        question: r`A basket hangs from the rim of a vertical wheel whose diameter is $30$ m. It starts at the lowest point, and the wheel turns through $120$ degrees. How many meters above its start is the basket? ($\cos 120^{\circ} = -0.5$)`,
        options: [r`$7.5$`, r`$45.0$`, r`$15.0$`, r`$22.5$`],
        correctAnswer: 3,
        explanation: r`The radius is $15$ m, so the height is $15 - 15(-0.5) = 22.5$ m. The value $7.5$ is the height above the center only, $45.0$ uses the diameter $30$ as the radius, and $15.0$ is the radius.`,
      },
      {
        question: r`A reflector on the rim of a vertical wheel of radius $20$ cm starts at the lowest point, and the wheel turns through $\frac{3\pi}{4}$ radians. To the nearest tenth of a centimeter, how high above its start is the reflector? ($\cos 135^{\circ} \approx -0.707$)`,
        options: [r`$5.9$`, r`$14.1$`, r`$34.1$`, r`$20.0$`],
        correctAnswer: 2,
        explanation: r`The height is $20 - 20(-0.707) = 20 + 14.1 = 34.1$ cm. The value $5.9$ subtracts the $14.1$, as for a $45$-degree turn, $14.1$ is the height above the center only, and $20.0$ is the radius.`,
      },
      {
        question: r`A point on the rim of a vertical wheel of radius $12$ m starts at the lowest point. After the wheel turns through an angle of less than $180$ degrees, the point is $18$ m above its start. Through how many degrees has the wheel turned?`,
        options: [r`$60$`, r`$120$`, r`$150$`, r`$30$`],
        correctAnswer: 1,
        explanation: r`From $12 - 12\cos\theta = 18$, $\cos\theta = -0.5$, so $\theta = 120$ degrees. The point is above the center, so the turn is more than $90$ degrees. The value $60$ has $\cos\theta = +0.5$, which gives a height of only $6$ m, and $150$ and $30$ come from using the sine.`,
      },
      {
        question: r`The lowest point of a vertical wheel of radius $5$ m is $2$ m above the ground. A seat starts at the lowest point, and the wheel turns through $\frac{\pi}{3}$ radians. How many meters above the ground is the seat? ($\cos 60^{\circ} = 0.5$)`,
        options: [r`$4.5$`, r`$2.5$`, r`$9.5$`, r`$7.0$`],
        correctAnswer: 0,
        explanation: r`The seat rises $r - r\cos\theta = 5 - 2.5 = 2.5$ m above its start, and the start is $2$ m above the ground, so the height is $4.5$ m. The value $2.5$ is the rise alone, $9.5$ adds $2.5$ to the center's height, and $7.0$ is the height of the center.`,
      },
    ],
  },
}
