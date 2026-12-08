import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-circles-advanced`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`A circle is given as $x^{2} + y^{2} + Dx + Ey + F = 0$. How do you read off the center and radius without completing the square longhand?`]: {
    question: r`A circle in the $xy$-plane has equation $x^{2} + y^{2} - 6x + 8y - 11 = 0$. What is its radius?`,
    options: [r`$6$`, r`$36$`, r`$5$`, r`$\sqrt{14}$`],
    correctAnswer: 0,
    explanation: r`The center is $(3, -4)$ and $r^{2} = \frac{36}{4} + \frac{64}{4} - (-11) = 9 + 16 + 11 = 36$, so $r = 6$. The value $36$ is $r^{2}$, $5$ leaves out the constant term, and $\sqrt{14}$ subtracts $11$ where it should be added.`,
  },
  [r`The circle equation opens with $2x^{2} + 2y^{2}$ or $3x^{2} + 3y^{2}$.`]: {
    question: r`A circle is given by $2x^{2} + 2y^{2} + 8x - 4y - 22 = 0$. What is the radius of the circle?`,
    options: [r`$16$`, r`$4$`, r`$\sqrt{42}$`, r`$\sqrt{21}$`],
    correctAnswer: 1,
    explanation: r`Dividing by $2$ gives $x^{2} + y^{2} + 4x - 2y - 11 = 0$, so $r^{2} = 4 + 1 + 11 = 16$ and $r = 4$. The value $16$ is $r^{2}$. Skipping the division gives $22 + 16 + 4 = 42$ and the radius $\sqrt{42}$, and $\sqrt{21}$ halves that total afterwards.`,
  },
  [r`You have just completed the square and the right side reads $25$. What is the single most reliable trap in this topic?`]: {
    question: r`What is the circumference of the circle $(x - 1)^{2} + (y + 2)^{2} = 49$?`,
    options: [r`$49\pi$`, r`$98\pi$`, r`$14\pi$`, r`$7\pi$`],
    correctAnswer: 2,
    explanation: r`The right side is $r^{2} = 49$, so $r = 7$ and the circumference is $2\pi(7) = 14\pi$. The value $98\pi$ uses $49$ as the radius, $49\pi$ is the area, and $7\pi$ is $\pi r$.`,
  },
  [r`$(x + 3)^{2} + (y - 4)^{2} = 36$ — what is the center?`]: {
    question: r`In which quadrant of the $xy$-plane is the center of the circle $(x - 5)^{2} + (y + 2)^{2} = 9$?`,
    options: [r`Quadrant II`, r`Quadrant I`, r`Quadrant III`, r`Quadrant IV`],
    correctAnswer: 3,
    explanation: r`The center is $(5, -2)$: each sign inside a square is opposite to the coordinate. A positive $x$ and a negative $y$ put it in Quadrant IV. Quadrant II comes from reading the center as $(-5, 2)$, and the other two reverse only one of the signs.`,
  },
  [r`'What is the shortest distance from point $P$ to the circle?' ($C$ is the center.)`]: {
    question: r`A circle has center $(0, 0)$ and radius $5$. What is the shortest distance from the point $(9, 12)$ to the circle?`,
    options: [r`$15$`, r`$10$`, r`$20$`, r`$5$`],
    correctAnswer: 1,
    explanation: r`The point is $\sqrt{81 + 144} = 15$ from the center, which is more than $5$, so it is outside and the shortest distance is $15 - 5 = 10$. The value $15$ is the distance to the center, $20$ is the distance to the far side, and $5$ is the radius.`,
  },
  [r`A line $y = mx + k$ is tangent to a circle, but no point of contact is given.`]: {
    question: r`A designer wants the graph of $y = x + k$ to graze the circle $x^{2} + y^{2} = 18$, sharing exactly one point with it. Which positive constant $k$ does this?`,
    options: [r`$6$`, r`$3\sqrt{2}$`, r`$18$`, r`$36$`],
    correctAnswer: 0,
    explanation: r`Substituting gives $2x^{2} + 2kx + (k^{2} - 18) = 0$. Setting the discriminant to zero, $4k^{2} - 8(k^{2} - 18) = 0$, so $k^{2} = 36$ and $k = 6$. The value $3\sqrt{2}$ is the radius, $18$ is $r^{2}$, and $36$ is $k^{2}$.`,
  },
  [r`You need the tangent line at a specific point ON the circle.`]: {
    question: r`A circle centered at the origin passes through the point $(3, 4)$. What is the slope of the line tangent to the circle at $(3, 4)$?`,
    options: [r`$\frac{4}{3}$`, r`$\frac{3}{4}$`, r`$-\frac{3}{4}$`, r`$-\frac{4}{3}$`],
    correctAnswer: 2,
    explanation: r`The radius to $(3, 4)$ has slope $\frac{4}{3}$, and the tangent is perpendicular to it, so its slope is the negative reciprocal, $-\frac{3}{4}$. The value $\frac{4}{3}$ is the radius's slope, $\frac{3}{4}$ forgets the negative, and $-\frac{4}{3}$ forgets the reciprocal.`,
  },
  [r`One sector angle is given in degrees and another in radians in the same question.`]: {
    question: r`A circle has radius $6$. One arc has a central angle of $60$ degrees and a second arc has a central angle of $\frac{\pi}{2}$ radians. What is the sum of the two arc lengths?`,
    options: [r`$3\pi$`, r`$2\pi$`, r`$\pi$`, r`$5\pi$`],
    correctAnswer: 3,
    explanation: r`The first arc is $\frac{60}{360}(12\pi) = 2\pi$ and the second is $r\theta = 6 \cdot \frac{\pi}{2} = 3\pi$, so the sum is $5\pi$. The values $3\pi$ and $2\pi$ are single arcs, and $\pi$ is their difference.`,
  },
  [r`Two parallel chords in a circle — when do you add their distances from the center, and when do you subtract?`]: {
    question: r`A round table top has radius $5$ dm. Two parallel straight cuts cross it as chords of lengths $6$ dm and $8$ dm, with the middle of the table between them. How many decimeters apart are the cuts?`,
    options: [r`$7$`, r`$1$`, r`$2$`, r`$4$`],
    correctAnswer: 0,
    explanation: r`The chords are $\sqrt{25 - 9} = 4$ and $\sqrt{25 - 16} = 3$ from the center. On opposite sides the distances add: $4 + 3 = 7$. The value $1$ subtracts them, as for chords on the same side, $2$ subtracts the chord lengths, and $4$ is one chord's distance from the center.`,
  },
  [r`A ring of uniform width $w$ surrounds a circle of radius $r$, then a depth and a price per cubic meter are given.`]: {
    question: r`A circular stage of radius $4$ m is ringed by a border of uniform width $1$ m. The border is filled with sand to a depth of $0.5$ m, and sand costs $20$ dollars per cubic meter. In terms of $\pi$, what does the sand cost, in dollars?`,
    options: [r`$9\pi$`, r`$10\pi$`, r`$250\pi$`, r`$90\pi$`],
    correctAnswer: 3,
    explanation: r`The ring's area is $\pi(5^{2} - 4^{2}) = 9\pi$, its volume is $9\pi(0.5) = 4.5\pi$, and the cost is $4.5\pi(20) = 90\pi$ dollars. The value $9\pi$ stops at the area, $10\pi$ uses $\pi(1)^{2}$ for the ring, and $250\pi$ fills the whole outer circle.`,
  },
  [r`A circle with center $(h, k)$ and radius $r$ is cut by the $x$-axis or a line $y = c$. What is the fastest route to the chord's length, and to the triangle the chord makes with the center?`]: {
    question: r`A circle has center $(2, -5)$ and radius $13$. What is the length of the chord that the $x$-axis cuts from the circle?`,
    options: [r`$12$`, r`$26$`, r`$24$`, r`$13$`],
    correctAnswer: 2,
    explanation: r`The $x$-axis is $5$ units from the center, so the half-chord is $\sqrt{169 - 25} = 12$ and the chord is $24$. The value $12$ is the half-chord, $26$ is the diameter, and $13$ is the radius.`,
  },
  [r`How do you tell whether a point is inside, on, or outside the circle $x^{2} + y^{2} + Dx + Ey + F = 0$ without completing the square?`]: {
    question: r`Substituting the point $(5, 3)$ into the left side of $x^{2} + y^{2} - 4x + 2y - 20 = 0$ gives $25 + 9 - 20 + 6 - 20$. Where is the point?`,
    options: [r`Inside the circle`, r`On the circle itself`, r`Outside the circle`, r`At the circle's center`],
    correctAnswer: 1,
    explanation: r`The sum is $0$, and the substituted value equals $d^{2} - r^{2}$, so $d = r$ and the point is on the circle. A negative value would mean inside and a positive value outside. The center is $(2, -1)$, which gives $-25$, not $0$.`,
  },
  [r`A line $y = c$ meets a circle with center $(h, k)$ and radius $r$ at exactly one point. What is $c$?`]: {
    question: r`The graph of $y = c$ shares just a single point with the circle $(x - 3)^{2} + (y + 1)^{2} = 16$. Of the two constants $c$ for which this happens, which is larger?`,
    options: [r`$-5$`, r`$-1$`, r`$3$`, r`$15$`],
    correctAnswer: 2,
    explanation: r`The center is $(3, -1)$ and $r = 4$, so the line touches at the top or the bottom: $c = -1 + 4 = 3$ or $c = -1 - 4 = -5$. The greater is $3$. The value $-5$ is the other tangent, $-1$ passes through the center, and $15$ adds $r^{2}$.`,
  },
  [r`Two circles are tangent externally, with centers $A$ and $B$ and radii $r_A$ and $r_B$. Where is the point of contact?`]: {
    question: r`Two gears are drawn as circles that touch at a single point. The small gear is centered at $(1, 2)$ with radius $5$, and the large gear is centered at $(13, 18)$ with radius $15$. Where do the gears touch?`,
    options: [r`$(7, 10)$`, r`$(10, 14)$`, r`$(3, 4)$`, r`$(4, 6)$`],
    correctAnswer: 3,
    explanation: r`The centers are $\sqrt{144 + 256} = 20 = 5 + 15$ apart, so the contact point is $\frac{5}{20} = \frac{1}{4}$ of the way from $(1, 2)$ to $(13, 18)$: $(1 + 3, 2 + 4) = (4, 6)$. The point $(7, 10)$ is the midpoint, $(10, 14)$ measures the large gear's radius from the small gear's center, and $(3, 4)$ is the displacement alone.`,
  },
  [r`The line $y = mx$ is tangent to a circle whose center $C$ is on the $x$-axis. What right triangle answers every version of this question?`]: {
    question: r`The line $y = mx$ is tangent to the circle $(x - 17)^{2} + y^{2} = 64$ at point $T$. What is the distance from the origin to $T$?`,
    options: [r`$15$`, r`$8$`, r`$17$`, r`$9$`],
    correctAnswer: 0,
    explanation: r`The origin, $T$ and the center $(17, 0)$ form a right triangle with the right angle at $T$, hypotenuse $17$ and leg $r = 8$. So the tangent segment is $\sqrt{289 - 64} = 15$. The value $8$ is the radius, $17$ is the distance to the center, and $9$ subtracts without squaring.`,
  },
  [r`What is the perimeter of a sector with radius $r$ and arc length $s$?`]: {
    question: r`A sector of a circle of radius $6$ has an arc of length $4\pi$. What is the perimeter of the sector?`,
    options: [r`$4\pi + 6$`, r`$4\pi + 12$`, r`$4\pi + 36$`, r`$12\pi$`],
    correctAnswer: 1,
    explanation: r`The perimeter is the arc plus two radii: $4\pi + 6 + 6 = 4\pi + 12$. The value $4\pi + 6$ adds only one radius, $4\pi + 36$ adds $r^{2}$, and $12\pi$ is the sector's area, $\frac{1}{2}(6)(4\pi)$.`,
  },
  [r`A sector's area and central angle are given, and the question asks for the length of its arc.`]: {
    question: r`A slice of a round cake is a sector with a top area of $6\pi$ square inches and a central angle of $60$ degrees. How long is the curved edge of the slice, in inches?`,
    options: [r`$6$`, r`$2\pi$`, r`$12\pi$`, r`$6\pi$`],
    correctAnswer: 1,
    explanation: r`The sector is $\frac{60}{360} = \frac{1}{6}$ of its circle, so $\frac{1}{6}\pi r^{2} = 6\pi$ gives $r = 6$, and the arc is $\frac{1}{6}(12\pi) = 2\pi$. The value $6$ is the radius, $12\pi$ is the full circumference, and $6\pi$ repeats the area.`,
  },
  [r`A point is $r$ from the center of something turning at a given number of revolutions per minute. How far does the point travel in a time given in seconds?`]: {
    question: r`A light is fixed $2$ m from the center of a platform that turns at a constant $6$ revolutions per minute. In terms of $\pi$, how many meters does the light travel in $20$ seconds?`,
    options: [r`$4\pi$`, r`$24\pi$`, r`$2\pi$`, r`$8\pi$`],
    correctAnswer: 3,
    explanation: r`In $20$ seconds, $\frac{1}{3}$ of a minute, the platform makes $2$ revolutions, each $2\pi(2) = 4\pi$ m, for $8\pi$ m. The value $4\pi$ is one revolution, or two at $\pi r$ each, $24\pi$ is a full minute, and $2\pi$ uses $\pi r$ for one turn only.`,
  },
  [r`A wheel of radius $r$ turns at a rate given in radians per second. How far does a point on the rim move (or how far does the wheel roll without slipping)?`]: {
    question: r`A lawn roller of radius $0.5$ m rolls without slipping, turning through $4$ radians each second. How many meters does it roll in $10$ seconds?`,
    options: [r`$20$`, r`$2$`, r`$40$`, r`$5$`],
    correctAnswer: 0,
    explanation: r`Distance is $r\theta$: $0.5 \times 4 \times 10 = 20$ m. The value $2$ is the distance in one second, $40$ leaves out the radius, and $5$ leaves out the rate of turning.`,
  },
  [r`A point on the rim of a vertical wheel of radius $r$ starts at the lowest point, and the wheel turns through an angle $\theta$. How high is the point above where it started?`]: {
    question: r`A sticker on the rim of a vertical wheel of radius $10$ cm starts at the lowest point. The wheel turns through $60$ degrees. How many centimeters above its starting point is the sticker? ($\cos 60^{\circ} = 0.5$)`,
    options: [r`$15.0$`, r`$10.0$`, r`$5.0$`, r`$8.7$`],
    correctAnswer: 2,
    explanation: r`The height is $r - r\cos\theta = 10 - 10(0.5) = 5$ cm. A turn of less than $90$ degrees must leave the sticker below the center, so the answer is less than $10$. The value $15.0$ adds where it should subtract, $10.0$ is the radius, and $8.7$ is $10\sin 60^{\circ}$.`,
  },
}
