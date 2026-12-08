import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-geometry-trigonometry-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`You know a triangle's area from one base. How do you get the altitude to a different side?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A triangle has a side of length $10$, and the altitude to that side is $6$. Another side of the triangle has length $15$. What is the length of the altitude to the side of length $15$?`,
        options: [r`$2$`, r`$4$`, r`$6$`, r`$9$`],
        correctAnswer: 1,
        explanation: r`The area is $\frac{1}{2}(10)(6) = 30$, and the same area on the other base gives $30 = \frac{1}{2}(15)h$, so $h = 4$. $2$ divides the area by $15$ without doubling. $6$ keeps the old altitude, and $9$ scales it up with the side, when a longer base needs a shorter altitude.`,
      },
      {
        question: r`An isosceles triangle has two equal sides of $17$ and a base of $30$. How long is the perpendicular dropped from one end of the base to the opposite equal side?`,
        options: [r`$\frac{120}{17}$`, r`$8$`, r`$\frac{240}{17}$`, r`$15$`],
        correctAnswer: 2,
        explanation: r`The altitude to the side of $30$ splits it into two $15$s, so it is $\sqrt{17^{2} - 15^{2}} = 8$ and the area is $\frac{1}{2}(30)(8) = 120$. Then $120 = \frac{1}{2}(17)h$ gives $h = \frac{240}{17}$. $8$ is the altitude to the wrong side. $\frac{120}{17}$ forgets to double, and $15$ is half the long side.`,
      },
      {
        question: r`Points $A(0, 0)$, $B(8, 6)$, and $C(5, 0)$ form a triangle. How far is $C$ from side $\overline{AB}$, measured perpendicular to it?`,
        options: [r`$1.5$`, r`$6$`, r`$3$`, r`$15$`],
        correctAnswer: 2,
        explanation: r`With $\overline{AC}$ on the $x$-axis as the base, the area is $\frac{1}{2}(5)(6) = 15$. Side $AB$ has length $\sqrt{8^{2} + 6^{2}} = 10$, so $15 = \frac{1}{2}(10)h$ and $h = 3$. $15$ is the area. $1.5$ divides it by $10$ without doubling, and $6$ is the altitude from $B$.`,
      },
      {
        question: r`The sides of a triangular plot measure $13$, $14$, and $15$ meters, and the perpendicular from the opposite corner to the $14$-meter side is $12$ meters. How long, in meters, is the perpendicular from the opposite corner to the $15$-meter side?`,
        options: [r`$5.6$`, r`$12$`, r`$11.2$`, r`$12.86$`],
        correctAnswer: 2,
        explanation: r`The area is $\frac{1}{2}(14)(12) = 84$, so $84 = \frac{1}{2}(15)h$ and $h = \frac{168}{15} = 11.2$. $5.6$ divides the area by $15$ without doubling. $12.86$ scales the altitude up by $\frac{15}{14}$, the wrong way, and $12$ is the altitude already given.`,
      },
      {
        question: r`Triangle $PQR$ has area $36$, and the altitude from $R$ to side $\overline{PQ}$ has length $4.5$. What is the length of $\overline{PQ}$?`,
        options: [r`$8$`, r`$16$`, r`$81$`, r`$162$`],
        correctAnswer: 1,
        explanation: r`From $36 = \frac{1}{2}(PQ)(4.5)$, $PQ = \frac{72}{4.5} = 16$. $8$ divides the area by the altitude without doubling. $162$ multiplies the area by the altitude, and $81$ takes half of that.`,
      },
      {
        question: r`A rectangular phone screen is $7$ cm by $24$ cm. How far, in centimeters, is one corner from the diagonal that does not pass through it?`,
        options: [r`$1.96$`, r`$3.36$`, r`$12.5$`, r`$6.72$`],
        correctAnswer: 3,
        explanation: r`The diagonal, $25$ cm, splits the screen into right triangles of area $\frac{1}{2}(7)(24) = 84$. The distance from the corner is the altitude to the diagonal: $84 = \frac{1}{2}(25)h$, so $h = 6.72$. $3.36$ divides the area by $25$ without doubling. $1.96$ is $\frac{7^{2}}{25}$, a piece of the diagonal, and $12.5$ is half the diagonal.`,
      },
    ],
  },
  [r`A point with one unknown coordinate is a given distance from a known point. How many values does the distance equation give?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In the $xy$-plane, the point $(4, b)$ is $13$ units from the point $(-1, 2)$. What is the sum of all possible values of $b$?`,
        options: [r`$2$`, r`$14$`, r`$24$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`$5^{2} + (b - 2)^{2} = 13^{2}$, so $(b - 2)^{2} = 144$ and $b = 14$ or $b = -10$. With no condition both count, and the sum is $4$. $14$ keeps only the positive root. $24$ adds $14$ and $10$, losing a sign, and $2$ is the $y$-coordinate of the given point.`,
      },
      {
        question: r`In the $xy$-plane, the point $(k, -1)$ is $5$ units from the point $(3, 2)$, and $k < 3$. What is the value of $k$?`,
        options: [r`$-4$`, r`$1$`, r`$-1$`, r`$7$`],
        correctAnswer: 2,
        explanation: r`$(k - 3)^{2} + 3^{2} = 25$, so $(k - 3)^{2} = 16$ and $k = 7$ or $k = -1$. The condition $k < 3$ keeps $-1$. $7$ is the rejected value. $-4$ is $k - 3$ rather than $k$, and $1$ loses the sign of the answer.`,
      },
      {
        question: r`In the $xy$-plane, two points on the $x$-axis are each $17$ units from the point $(0, 8)$. What is the distance between these two points?`,
        options: [r`$15$`, r`$30$`, r`$18$`, r`$34$`],
        correctAnswer: 1,
        explanation: r`A point $(x, 0)$ at distance $17$ satisfies $x^{2} + 8^{2} = 17^{2}$, so $x^{2} = 225$ and $x = 15$ or $x = -15$. The two points are $30$ apart. $15$ uses only one root. $34$ doubles the $17$, and $18$ doubles $17 - 8$.`,
      },
      {
        question: r`In the $xy$-plane, a point on the line $x = 5$ is $13$ units from the origin and lies in the fourth quadrant. What are the coordinates of the point?`,
        options: [r`$(5, -12)$`, r`$(5, 12)$`, r`$(5, -8)$`, r`$(5, 8)$`],
        correctAnswer: 0,
        explanation: r`$5^{2} + y^{2} = 13^{2}$ gives $y^{2} = 144$, so $y = 12$ or $y = -12$, and the fourth quadrant needs a negative $y$: $(5, -12)$. $(5, 12)$ is the other solution, which is in the first quadrant. The points with $8$ come from $13 - 5$, subtracting lengths instead of squares.`,
      },
      {
        question: r`In the $xy$-plane, a circle has center $(1, 2)$ and radius $5$. The point $(h, 6)$ lies on the circle, and $h < 0$. What is the value of $h$?`,
        options: [r`$-3$`, r`$-2$`, r`$2$`, r`$4$`],
        correctAnswer: 1,
        explanation: r`$(h - 1)^{2} + 4^{2} = 25$, so $(h - 1)^{2} = 9$ and $h = 4$ or $h = -2$. The condition $h < 0$ keeps $-2$. $4$ is the rejected value. $-3$ is $h - 1$ rather than $h$, and $2$ loses the sign.`,
      },
      {
        question: r`A buoy sits at $(a, 9)$ on a harbor grid, $25$ units from a dock at $(-3, -15)$, with $a$ positive. What do the buoy's two coordinates add up to?`,
        options: [r`$-1$`, r`$13$`, r`$4$`, r`$16$`],
        correctAnswer: 1,
        explanation: r`$(a + 3)^{2} + 24^{2} = 25^{2}$, so $(a + 3)^{2} = 49$ and $a = 4$ or $a = -10$. The condition keeps $a = 4$, so the buoy is at $(4, 9)$ and the sum is $13$. $-1$ is built from the rejected $a = -10$. $4$ is $a$ alone, and $16$ uses $a + 3 = 7$ as the coordinate.`,
      },
    ],
  },
  [r`$M$ is the midpoint of $\overline{AB}$ and you know $A$ and $M$. How do you recover $B$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Segment $\overline{AB}$ has endpoint $A$ at $(4, -1)$ and its center at $M(-2, 3)$. What do the two coordinates of $B$ add up to?`,
        options: [r`$-2$`, r`$1$`, r`$-1$`, r`$2$`],
        correctAnswer: 2,
        explanation: r`$B = 2M - A = (-4 - 4, 6 + 1) = (-8, 7)$, and $-8 + 7 = -1$. $-2$ is the sum for $M - A = (-6, 4)$. $2$ is the sum for the midpoint of $A$ and $M$, which is $(1, 1)$, and $1$ loses the sign.`,
      },
      {
        question: r`In the $xy$-plane, a circle has center $(3, -2)$, and one endpoint of a diameter is $(7, 1)$. What is the other endpoint of that diameter?`,
        options: [r`$(-1, -5)$`, r`$(-4, -3)$`, r`$(11, 4)$`, r`$(5, -0.5)$`],
        correctAnswer: 0,
        explanation: r`The center is the midpoint of a diameter, so the other endpoint is $2(3, -2) - (7, 1) = (-1, -5)$. $(-4, -3)$ is the center minus the endpoint, only the step. $(11, 4)$ doubles the endpoint and subtracts the center, and $(5, -0.5)$ is the midpoint of the center and the endpoint.`,
      },
      {
        question: r`Halfway along $\overline{AB}$ lies $M(0, 2.5)$, and $A$ is at $(6, -4)$. Give the $y$-coordinate of $B$.`,
        options: [r`$-0.75$`, r`$1$`, r`$9$`, r`$6.5$`],
        correctAnswer: 2,
        explanation: r`$B = 2M - A$, so its $y$-coordinate is $2(2.5) - (-4) = 9$. $6.5$ is $2.5 - (-4)$, which is $M - A$. $1$ comes from $5 - 4$, losing the sign of $-4$, and $-0.75$ averages the two $y$-coordinates.`,
      },
      {
        question: r`In the $xy$-plane, $M(4, 0)$ is the midpoint of $\overline{AB}$ and $A$ is the point $(1, -4)$. What is the distance from $B$ to the point $(4, 8)$?`,
        options: [r`$3$`, r`$8$`, r`$5$`, r`$10$`],
        correctAnswer: 2,
        explanation: r`$B = 2M - A = (7, 4)$, and the distance from $(7, 4)$ to $(4, 8)$ is $\sqrt{3^{2} + 4^{2}} = 5$. $8$ is the distance from $M$, not from $B$, to $(4, 8)$. $10$ is the length of $\overline{AB}$, and $3$ is only the horizontal part of the distance.`,
      },
      {
        question: r`A straight brace $\overline{PQ}$ has its center at $M(3, -4)$ on a grid. End $P$ rests on the $x$-axis and end $Q$ rests on the $y$-axis. How long is the brace?`,
        options: [r`$10$`, r`$5$`, r`$7$`, r`$14$`],
        correctAnswer: 0,
        explanation: r`$P = (p, 0)$ and $Q = (0, q)$ have midpoint $\left(\frac{p}{2}, \frac{q}{2}\right)$, so $p = 6$ and $q = -8$, and $PQ = \sqrt{6^{2} + 8^{2}} = 10$. $5$ is the distance from $M$ to either endpoint, half the segment. $14$ adds the intercepts and $7$ adds the midpoint's coordinates.`,
      },
      {
        question: r`In the $xy$-plane, point $A(2, -3)$ is reflected through the point $M(5, 1)$ to give point $B$, so that $M$ is the midpoint of $\overline{AB}$. What are the coordinates of $B$?`,
        options: [r`$(3, 4)$`, r`$(-1, -7)$`, r`$(3.5, -1)$`, r`$(8, 5)$`],
        correctAnswer: 3,
        explanation: r`$B = 2M - A = (10 - 2, 2 + 3) = (8, 5)$. $(3, 4)$ is $M - A$, the step from $A$ to $M$, not the endpoint. $(-1, -7)$ takes that step backward from $A$, and $(3.5, -1)$ is the midpoint of $A$ and $M$.`,
      },
    ],
  },
  [r`A point is a set distance along a line of slope $\frac{8}{15}$ from a known point. What is the fast route?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A robot rolls in a straight line of slope $-\frac{12}{5}$, starting from $(0, 10)$, and travels $26$ units toward larger $x$. Where does it stop?`,
        options: [r`$(10, 34)$`, r`$(10, -14)$`, r`$(-10, 34)$`, r`$(10, -24)$`],
        correctAnswer: 1,
        explanation: r`A slope of $-\frac{12}{5}$ is a step of $5$ right and $12$ down, which covers $13$ units. Twenty-six units is two steps, $10$ right and $24$ down, so the robot stops at $(10, -14)$. $(10, 34)$ moves up, ignoring the negative slope, and $(-10, 34)$ goes the wrong way along the line. $(10, -24)$ reports the change in $y$ without adding the starting $10$.`,
      },
      {
        question: r`In the $xy$-plane, a line with slope $-\frac{4}{3}$ passes through $(1, 1)$. What is the distance from $(1, 1)$ to the point on this line whose $x$-coordinate is $7$?`,
        options: [r`$6$`, r`$14$`, r`$8$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`Moving $6$ to the right along a slope of $-\frac{4}{3}$ drops $8$, so the point is $(7, -7)$. The run and the drop are legs of a right triangle, so the distance is $\sqrt{6^{2} + 8^{2}} = 10$, two steps of $5$. $6$ and $8$ are only the horizontal and vertical changes, and $14$ adds them instead of using the Pythagorean theorem.`,
      },
      {
        question: r`A cable runs in a straight line of slope $\frac{7}{24}$ through an anchor at $(-10, 4)$. A clamp sits on the cable $25$ units from the anchor, on the side with smaller $x$. What is the clamp's $x$-coordinate?`,
        options: [r`$14$`, r`$-24$`, r`$-34$`, r`$-17$`],
        correctAnswer: 2,
        explanation: r`A slope of $\frac{7}{24}$ is a step of $24$ across and $7$ up or down, covering $25$ units, so the clamp is one step to the left and down: $(-34, -3)$. $14$ moves to the right instead. $-24$ is the change in $x$ without the starting $-10$, and $-17$ moves only $7$ across, swapping the rise and the run.`,
      },
      {
        question: r`A laser beam starts at $(-1, 4)$ and travels in a straight line at right angles to the wall $4x - 3y = 1$, heading toward smaller $x$. After $15$ units, what is the beam's $x$-coordinate?`,
        options: [r`$-12$`, r`$11$`, r`$-13$`, r`$-10$`],
        correctAnswer: 2,
        explanation: r`The wall has slope $\frac{4}{3}$, so the beam has slope $-\frac{3}{4}$: a step of $4$ left and $3$ up covers $5$ units. Fifteen units is three steps, so the beam reaches $(-1 - 12, 4 + 9) = (-13, 13)$. $-12$ is the change in $x$ without the start, and $11$ moves to the right. $-10$ uses the wall's slope $\frac{4}{3}$ instead of the perpendicular one.`,
      },
      {
        question: r`A drone starts at the point $(2, -3)$ in the $xy$-plane and flies in a straight line with slope $\frac{24}{7}$, moving to the right, for a distance of $50$ units. What is the $y$-coordinate of the drone's final position?`,
        options: [r`$48$`, r`$-51$`, r`$11$`, r`$45$`],
        correctAnswer: 3,
        explanation: r`A slope of $\frac{24}{7}$ is a step of $7$ right and $24$ up, covering $25$ units, so $50$ units is two steps: $14$ right and $48$ up, ending at $(16, 45)$. $48$ is the change in $y$ without the starting $-3$. $-51$ moves left and down, and $11$ swaps the rise and the run, rising only $14$.`,
      },
      {
        question: r`In the $xy$-plane, point $U$ lies on the line $y = -\frac{15}{8}x + 6$, is $17$ units from the point $(0, 6)$, and has a positive $x$-coordinate. What is the $y$-coordinate of $U$?`,
        options: [r`$-15$`, r`$-9$`, r`$21$`, r`$8$`],
        correctAnswer: 1,
        explanation: r`A slope of $-\frac{15}{8}$ is a step of $8$ right and $15$ down, covering exactly $17$ units, so $U = (8, 6 - 15) = (8, -9)$. $-15$ is the change in $y$ without the starting $6$. $21$ moves up, ignoring the negative slope, and $8$ is the $x$-coordinate.`,
      },
    ],
  },
  [r`A point is equidistant from $A$ and $B$. Where must it lie?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A fountain will sit on the walkway $y = x - 2$, equally far from two benches at $(0, 2)$ and $(4, 6)$. How far will the fountain be from each bench?`,
        options: [r`$4$`, r`$2\sqrt{2}$`, r`$4\sqrt{2}$`, r`$2$`],
        correctAnswer: 0,
        explanation: r`The benches' segment has midpoint $(2, 4)$ and slope $1$, so its perpendicular bisector is $y = -x + 6$. Meeting $y = x - 2$ puts the fountain at $(4, 2)$, which is $4$ from $(0, 2)$ and $4$ from $(4, 6)$. $2\sqrt{2}$ is half the distance between the benches and $4\sqrt{2}$ is all of it. $2$ is the fountain's $y$-coordinate, not a distance.`,
      },
      {
        question: r`Every point on line $L$ is the same distance from $(-1, 3)$ as from $(5, 1)$. At what $y$-value does $L$ meet the $y$-axis?`,
        options: [r`$\frac{8}{3}$`, r`$8$`, r`$2$`, r`$-4$`],
        correctAnswer: 3,
        explanation: r`Line $L$ is the perpendicular bisector. The midpoint is $(2, 2)$ and the segment's slope is $-\frac{1}{3}$, so $L$ has slope $3$: $y = 3x - 4$, which meets the $y$-axis at $-4$. $\frac{8}{3}$ keeps the segment's own slope, and $8$ uses slope $-3$, the reciprocal without the sign change. $2$ is the midpoint's $y$-coordinate.`,
      },
      {
        question: r`A well will be dug on the $y$-axis, equally far from farmhouses at $A(1, 2)$ and $B(5, 0)$. What is the well's $y$-coordinate?`,
        options: [r`$-5$`, r`$7$`, r`$2.5$`, r`$1$`],
        correctAnswer: 0,
        explanation: r`$\overline{AB}$ has midpoint $(3, 1)$ and slope $-\frac{1}{2}$, so the bisector has slope $2$: $y = 2x - 5$, which meets the $y$-axis at $-5$. Check: $(0, -5)$ is $\sqrt{50}$ from both farmhouses. $7$ uses slope $-2$, and $2.5$ keeps the segment's slope $-\frac{1}{2}$. $1$ is the midpoint's $y$-coordinate.`,
      },
      {
        question: r`Two lamps stand at $(1, 6)$ and $(9, 2)$ on a site plan with distances in meters. A bench will be placed on the path $y = 2$ so that it is the same distance from both lamps. How far, in meters, will the bench be from each lamp?`,
        options: [r`$4$`, r`$5$`, r`$4.47$`, r`$8.94$`],
        correctAnswer: 1,
        explanation: r`With the bench at $(x, 2)$: $(x - 1)^{2} + 16 = (x - 9)^{2}$, so $-2x + 17 = -18x + 81$ and $x = 4$. The bench at $(4, 2)$ is $\sqrt{3^{2} + 4^{2}} = 5$ m from the first lamp and $5$ m from the second. $4$ is the bench's $x$-coordinate. $8.94$ is the distance between the lamps, $\sqrt{80}$, and $4.47$ is half of it.`,
      },
      {
        question: r`In the $xy$-plane, a circle passes through $(0, 0)$ and $(8, 0)$, and its center is on the line $y = 3x - 5$. What is the $y$-coordinate of the center?`,
        options: [r`$4$`, r`$17$`, r`$7$`, r`$0$`],
        correctAnswer: 2,
        explanation: r`The center is equidistant from the two points, so it lies on their perpendicular bisector, the line $x = 4$. On $y = 3x - 5$ that gives $y = 7$, so the center is $(4, 7)$. $4$ is the $x$-coordinate. $0$ is the $y$-coordinate of the chord's midpoint, and $17$ comes from $3(4) + 5$, a sign slip.`,
      },
      {
        question: r`A sensor will be mounted on the cable line $y = x + 5$, equally far from two transmitters at $(0, 1)$ and $(2, 5)$. At which point should it be mounted?`,
        options: [r`$(-1, 4)$`, r`$(1, 3)$`, r`$(4, 9)$`, r`$(-5, 0)$`],
        correctAnswer: 0,
        explanation: r`The transmitters' segment has midpoint $(1, 3)$ and slope $2$, so its perpendicular bisector has slope $-\frac{1}{2}$: $y = -\frac{1}{2}x + 3.5$. Meeting $y = x + 5$ gives $x = -1$, so the point is $(-1, 4)$, which is $\sqrt{10}$ from both. $(1, 3)$ is the midpoint, which is not on the cable line. $(4, 9)$ uses the segment's own slope $2$, and $(-5, 0)$ uses $\frac{1}{2}$, the reciprocal without the sign change.`,
      },
    ],
  },
  [r`'How far is the point from the line?' in the $xy$-plane: which distance does the question mean?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A runner on the straight track $y = 2x$ wants to get as near as possible to a flag at $(5, 0)$. At which point of the track should the runner stop?`,
        options: [r`$(5, 10)$`, r`$(0, 0)$`, r`$(2.5, 5)$`, r`$(1, 2)$`],
        correctAnswer: 3,
        explanation: r`The closest point is where a perpendicular from $(5, 0)$ meets the line. It has slope $-\frac{1}{2}$: $y = -\frac{1}{2}x + 2.5$, and $2x = -\frac{1}{2}x + 2.5$ gives $x = 1$, so the point is $(1, 2)$. $(5, 10)$ is straight above $(5, 0)$ and $(0, 0)$ is straight across. $(2.5, 5)$ uses slope $-2$, the negative without the reciprocal.`,
      },
      {
        question: r`A lamp at $(4, 4)$ faces the straight wall $y = -x + 2$. How far is the lamp from the wall, measured along the shortest path?`,
        options: [r`$3\sqrt{2}$`, r`$6$`, r`$6\sqrt{2}$`, r`$3$`],
        correctAnswer: 0,
        explanation: r`Write the line as $x + y - 2 = 0$. The perpendicular distance is $\frac{|4 + 4 - 2|}{\sqrt{1^{2} + 1^{2}}} = \frac{6}{\sqrt{2}} = 3\sqrt{2}$. $6$ is the vertical (and the horizontal) distance to the line. $6\sqrt{2}$ multiplies by $\sqrt{2}$ instead of dividing, and $3$ divides by $2$ instead of $\sqrt{2}$.`,
      },
      {
        question: r`On a map where each unit is $100$ meters, a well is at $(7, 1)$ and a straight pipeline follows the line $3x - 4y = 2$. A pipe will run from the well to the pipeline along the shortest possible path. How long, in meters, is that pipe?`,
        options: [r`$375$`, r`$500$`, r`$1500$`, r`$300$`],
        correctAnswer: 3,
        explanation: r`The shortest path is perpendicular: $\frac{|3(7) - 4(1) - 2|}{\sqrt{3^{2} + 4^{2}}} = \frac{15}{5} = 3$ units, which is $300$ m. $375$ m is the vertical distance, to $(7, 4.75)$, and $500$ m is the horizontal distance, to $(2, 1)$. $1500$ m leaves out the division by $5$.`,
      },
      {
        question: r`A drone hovers at $(0, k)$, with $k$ positive, exactly $4$ units from the straight fence $3x - 4y = 4$ along the shortest path. What is $k$?`,
        options: [r`$3$`, r`$24$`, r`$4$`, r`$16$`],
        correctAnswer: 2,
        explanation: r`The perpendicular distance is $\frac{|0 - 4k - 4|}{5} = \frac{4k + 4}{5}$. Setting it equal to $4$ gives $4k + 4 = 20$, so $k = 4$. $16$ is $4k$, one step early. $3$ measures straight down to the line at $(0, -1)$, and $24$ divides by $25$ instead of $5$.`,
      },
      {
        question: r`In the $xy$-plane, what is the shortest distance between the parallel lines $y = 2x + 3$ and $y = 2x + 8$?`,
        options: [r`$5$`, r`$\frac{5}{2}$`, r`$5\sqrt{5}$`, r`$\sqrt{5}$`],
        correctAnswer: 3,
        explanation: r`Take $(0, 3)$ on the first line and measure perpendicular to the second, $2x - y + 8 = 0$: $\frac{|0 - 3 + 8|}{\sqrt{2^{2} + 1^{2}}} = \frac{5}{\sqrt{5}} = \sqrt{5}$. $5$ is the vertical gap between the lines and $\frac{5}{2}$ is the horizontal gap. $5\sqrt{5}$ multiplies by $\sqrt{5}$ instead of dividing.`,
      },
      {
        question: r`A straight canal follows $y = 2x + 1$. A boat at $(1, 8)$ heads for the nearest point of the canal. What is the $y$-coordinate of that nearest point?`,
        options: [r`$3$`, r`$7$`, r`$8$`, r`$\sqrt{5}$`],
        correctAnswer: 1,
        explanation: r`The perpendicular through $(1, 8)$ has slope $-\frac{1}{2}$: $y = -\frac{1}{2}x + 8.5$. Setting $2x + 1 = -\frac{1}{2}x + 8.5$ gives $x = 3$ and $y = 7$. $3$ is the $y$-value straight below $(1, 8)$, and also the $x$-coordinate of the closest point. $8$ keeps the height of $(1, 8)$, which is the horizontal route, and $\sqrt{5}$ is the distance.`,
      },
    ],
  },
  [r`You need the area of a triangle or quadrilateral given only its vertices in the $xy$-plane.`]: {
    kind: 'calc',
    more: [
      {
        question: r`A triangular sign has corners at $(-2, 1)$, $(6, 1)$, and $(14, 7)$, measured in feet. How many square feet is the sign?`,
        options: [r`$24$`, r`$40$`, r`$48$`, r`$80$`],
        correctAnswer: 0,
        explanation: r`The side from $(-2, 1)$ to $(6, 1)$ is horizontal, so it is the base, $8$, and the height is the vertical gap to $(14, 7)$, which is $6$. The area is $\frac{1}{2}(8)(6) = 24$. $40$ uses the slanted side from $(6, 1)$ to $(14, 7)$, of length $10$, as the height. $48$ leaves out the half, and $80$ does both.`,
      },
      {
        question: r`In the $xy$-plane, a quadrilateral has vertices $(0, 2)$, $(4, 0)$, $(6, 5)$, and $(1, 6)$, in order. What is its area?`,
        options: [r`$22.5$`, r`$36$`, r`$9$`, r`$13.5$`],
        correctAnswer: 0,
        explanation: r`The smallest upright box is $6$ by $6$, area $36$. The four corner triangles have areas $\frac{1}{2}(4)(2) = 4$, $\frac{1}{2}(2)(5) = 5$, $\frac{1}{2}(5)(1) = 2.5$ and $\frac{1}{2}(1)(4) = 2$, which total $13.5$, so the area is $36 - 13.5 = 22.5$. $36$ is the box and $13.5$ is the corners. $9$ subtracts the corner triangles without halving them.`,
      },
      {
        question: r`A lot has corners $(0, 0)$, $(8, 0)$, $(8, 3)$, and $(0, 7)$, with distances in meters. One can of sealant covers $12$ square meters. What is the least number of whole cans needed to seal the entire lot?`,
        options: [r`$3$`, r`$5$`, r`$40$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`Two sides are vertical, so the lot is a trapezoid with parallel sides $7$ and $3$ that are $8$ apart: area $\frac{7 + 3}{2}(8) = 40$ square meters. Then $40 \div 12 \approx 3.3$, and covering it all takes $4$ cans. $3$ rounds down and leaves part bare. $40$ is the area, and $5$ uses the full $8$ by $7$ rectangle, $56 \div 12 \approx 4.7$.`,
      },
      {
        question: r`A triangular deck has corners at $(0, 0)$, $(10, 2)$, and $(4, 9)$, measured in feet. Paint costs $5$ dollars per square foot. What is the cost, in dollars, of painting the deck?`,
        options: [r`$205$`, r`$41$`, r`$450$`, r`$245$`],
        correctAnswer: 0,
        explanation: r`Box it: $10$ by $9$, area $90$. The corner triangles have areas $\frac{1}{2}(10)(2) = 10$, $\frac{1}{2}(6)(7) = 21$ and $\frac{1}{2}(4)(9) = 18$, so the deck is $90 - 49 = 41$ square feet and costs $41 \times 5 = 205$ dollars. $41$ is the area, one step early. $450$ prices the box and $245$ prices the corner triangles.`,
      },
      {
        question: r`A patio slab has corners at $(0, 0)$, $(9, 0)$, $(7, 4)$, and $(2, 4)$, in meters. How many square meters does its top surface cover?`,
        options: [r`$36$`, r`$56$`, r`$20$`, r`$28$`],
        correctAnswer: 3,
        explanation: r`Two sides are horizontal, so it is a trapezoid with parallel sides $9$ and $5$ and height $4$: $\frac{9 + 5}{2}(4) = 28$. $36$ is the $9$ by $4$ box. $56$ leaves out the half, and $20$ treats the figure as a $5$ by $4$ rectangle.`,
      },
      {
        question: r`A triangular pennant has corners at $(0, 0)$, $(6, 0)$, and $(k, 4)$, where $k > 6$, and its edge from $(6, 0)$ to $(k, 4)$ is $5$ units long. What is the pennant's area?`,
        options: [r`$15$`, r`$18$`, r`$30$`, r`$12$`],
        correctAnswer: 3,
        explanation: r`The base from $(0, 0)$ to $(6, 0)$ lies on the $x$-axis, so the height is $4$ wherever the third vertex sits: $\frac{1}{2}(6)(4) = 12$. The length $5$ only fixes $k = 9$. $15$ uses $5$ as the height, and $18$ uses $k = 9$ as the base. $30$ uses $5$ as the height and leaves out the half.`,
      },
    ],
  },
  [r`Triangle $ABP$ is formed by two lines that meet at $P$ and by the $y$-axis, which the lines hit at $A$ and $B$. What are its base and height?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Lines $y = 2x - 2$ and $y = -x + 7$ meet each other at $P$. The first hits the $x$-axis at $A$ and the second at $B$. Compute the area of triangle $ABP$.`,
        options: [r`$9$`, r`$12$`, r`$24$`, r`$13.5$`],
        correctAnswer: 1,
        explanation: r`$2x - 2 = -x + 7$ gives $P = (3, 4)$. The $x$-intercepts are $1$ and $7$, so the base is $6$, and with the base on the $x$-axis the height is the $y$-coordinate of $P$, $4$: area $\frac{1}{2}(6)(4) = 12$. $9$ uses the $x$-coordinate $3$ as the height, and $24$ leaves out the half. $13.5$ is the triangle the lines make with the $y$-axis.`,
      },
      {
        question: r`Lines $y = x + 4$ and $y = -2x + b$, with $b > 4$, meet each other at $P$ and hit the $y$-axis at $A$ and $B$. Triangle $ABP$ has area $6$. Solve for $b$.`,
        options: [r`$6$`, r`$-2$`, r`$40$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`The base on the $y$-axis is $b - 4$, and $x + 4 = -2x + b$ puts $P$ at $x = \frac{b - 4}{3}$, the height. Then $\frac{1}{2}(b - 4)\cdot\frac{b - 4}{3} = 6$, so $(b - 4)^{2} = 36$ and $b = 10$. $6$ is $b - 4$, one step early, and $-2$ is the root that the condition $b > 4$ rejects. $40$ skips the square root.`,
      },
      {
        question: r`A straight road runs through $(4, 0)$, parallel to $y = 3x + 5$. Together with the two coordinate axes, the road fences off a triangular lot. What is the lot's area?`,
        options: [r`$48$`, r`$10$`, r`$6$`, r`$24$`],
        correctAnswer: 3,
        explanation: r`Line $q$ is $y = 3x - 12$, so its intercepts are $4$ on the $x$-axis and $-12$ on the $y$-axis, and the right triangle has legs $4$ and $12$: area $24$. $48$ leaves out the half. $10$ uses the other line's intercept, $\frac{1}{2}(4)(5)$, and $6$ uses the slope $3$ as a leg.`,
      },
      {
        question: r`Lines $y = -x + 1$ and $y = 3x + 9$ meet each other at $P$. The first hits the $y$-axis at $A$ and the second at $B$. Compute the area of triangle $ABP$.`,
        options: [r`$-8$`, r`$8$`, r`$12$`, r`$16$`],
        correctAnswer: 1,
        explanation: r`$-x + 1 = 3x + 9$ gives $P = (-2, 3)$. The base runs from $1$ to $9$ on the $y$-axis, so it is $8$, and the height is the distance from $P$ to the axis, $|-2| = 2$: area $\frac{1}{2}(8)(2) = 8$. $-8$ keeps the sign of the coordinate, which a length cannot have. $12$ uses the $y$-coordinate $3$ as the height, and $16$ leaves out the half.`,
      },
      {
        question: r`Lines $y = \frac{1}{2}x + 1$ and $y = -2x + 11$ meet each other at $P$. The first hits the $y$-axis at $A$ and the second at $B$. Compute the area of triangle $ABP$.`,
        options: [r`$15$`, r`$40$`, r`$20$`, r`$11.25$`],
        correctAnswer: 2,
        explanation: r`$\frac{1}{2}x + 1 = -2x + 11$ gives $x = 4$, so $P = (4, 3)$. The base runs from $1$ to $11$ on the $y$-axis, length $10$, and the height is $4$: area $\frac{1}{2}(10)(4) = 20$. $15$ uses the $y$-coordinate $3$ as the height, and $40$ leaves out the half. $11.25$ is the triangle the lines make with the $x$-axis.`,
      },
      {
        question: r`On a site plan where each unit is $10$ meters, two straight fences follow the lines $y = x$ and $y = -x + 6$, and a third fence runs along the $y$-axis. What is the area, in square meters, of the triangle the three fences enclose?`,
        options: [r`$900$`, r`$90$`, r`$1800$`, r`$9$`],
        correctAnswer: 0,
        explanation: r`The lines meet at $(3, 3)$ and cross the $y$-axis at $0$ and $6$, so the base is $6$ units and the height is the $x$-coordinate $3$: area $\frac{1}{2}(6)(3) = 9$ square units. Each square unit is $10 \times 10 = 100$ square meters, so the area is $900$. $9$ skips the conversion and $90$ scales by $10$ only once. $1800$ leaves out the half.`,
      },
    ],
  },
  [r`Three vertices of a rectangle are given. How do you tell which two segments are sides?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Three corners of a rectangular parking lot are at $(1, 1)$, $(-8, 14)$, and $(4, 5)$. How long is the lot's perimeter?`,
        options: [r`$35.8$`, r`$40$`, r`$20$`, r`$75$`],
        correctAnswer: 1,
        explanation: r`From $(4, 5)$ the slope to $(1, 1)$ is $\frac{4}{3}$ and the slope to $(-8, 14)$ is $-\frac{3}{4}$, so the right angle is at $(4, 5)$. The sides are $5$ and $\sqrt{12^{2} + 9^{2}} = 15$, and the perimeter is $2(5 + 15) = 40$. $35.8$ is the perimeter of the triangle on the three points, which uses the diagonal $\sqrt{250}$. $20$ adds two sides only, and $75$ is the area.`,
      },
      {
        question: r`Three corners of a rectangular poster sit at $(2, 1)$, $(7, 6)$, and $(4, 7)$ on a grid. Where is the fourth corner?`,
        options: [r`$(5, 0)$`, r`$(9, 12)$`, r`$(-1, 2)$`, r`$(4.5, 3.5)$`],
        correctAnswer: 0,
        explanation: r`From $(4, 7)$ the slope to $(2, 1)$ is $3$ and the slope to $(7, 6)$ is $-\frac{1}{3}$, so $(4, 7)$ is the right-angle corner and the fourth vertex is opposite it: $(2, 1) + (7, 6) - (4, 7) = (5, 0)$. $(9, 12)$ treats $(7, 6)$ as the corner, and $(-1, 2)$ treats $(2, 1)$ as the corner. $(4.5, 3.5)$ is the midpoint of the diagonal.`,
      },
      {
        question: r`A rectangular rug has three corners at $(0, 0)$, $(6, 2)$, and $(5, 5)$. How long is a diagonal of the rug?`,
        options: [r`$5\sqrt{2}$`, r`$2\sqrt{10}$`, r`$\sqrt{10}$`, r`$3\sqrt{10}$`],
        correctAnswer: 0,
        explanation: r`From $(6, 2)$ the slope to $(0, 0)$ is $\frac{1}{3}$ and the slope to $(5, 5)$ is $-3$, so the right angle is at $(6, 2)$ and the diagonal joins the other two points: $\sqrt{5^{2} + 5^{2}} = 5\sqrt{2}$. $2\sqrt{10}$ is the longer side, and $\sqrt{10}$ is the shorter side. $3\sqrt{10}$ adds the two sides.`,
      },
      {
        question: r`The points $(1, 2)$, $(5, 4)$, and $(k, 6)$ are three corners of a rectangle, with the square corner at $(5, 4)$. What is $k$?`,
        options: [r`$6$`, r`$9$`, r`$4$`, r`$1$`],
        correctAnswer: 2,
        explanation: r`The side from $(1, 2)$ to $(5, 4)$ has slope $\frac{1}{2}$, so the other side at $(5, 4)$ has slope $-2$: $\frac{6 - 4}{k - 5} = -2$ gives $k = 4$. $6$ uses slope $2$, the reciprocal without the sign change. $9$ uses slope $\frac{1}{2}$, as if the sides were parallel, and $1$ uses $-\frac{1}{2}$.`,
      },
      {
        question: r`A rectangular tablecloth lies on a grid with three of its corners at $(-1, 0)$, $(2, 3)$, and $(0, 5)$. What is its area?`,
        options: [r`$6$`, r`$12$`, r`$10\sqrt{2}$`, r`$5\sqrt{2}$`],
        correctAnswer: 1,
        explanation: r`From $(2, 3)$ the slope to $(-1, 0)$ is $1$ and the slope to $(0, 5)$ is $-1$, so the right angle is at $(2, 3)$. The sides are $\sqrt{18} = 3\sqrt{2}$ and $\sqrt{8} = 2\sqrt{2}$, so the area is $3\sqrt{2} \cdot 2\sqrt{2} = 12$. $6$ is the triangle on the three points. $10\sqrt{2}$ is the perimeter, and $5\sqrt{2}$ adds two sides.`,
      },
      {
        question: r`A rectangular frame has three corners at $(8, 4)$, $(0, 3)$, and $(2, 0)$. What is the frame's perimeter, to the nearest tenth?`,
        options: [r`$21.6$`, r`$18.9$`, r`$10.8$`, r`$26.0$`],
        correctAnswer: 0,
        explanation: r`From $(2, 0)$ the slope to $(0, 3)$ is $-\frac{3}{2}$ and the slope to $(8, 4)$ is $\frac{2}{3}$, so the right angle is at $(2, 0)$. The sides are $\sqrt{13} \approx 3.61$ and $\sqrt{52} \approx 7.21$, and the perimeter is about $21.6$. $18.9$ is the triangle on the three points, which uses the diagonal $\sqrt{65}$. $10.8$ adds two sides only, and $26.0$ is the area.`,
      },
    ],
  },
  [r`You have computed a correct number in a hard geometry item. What is the last check before choosing an answer?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A floor has an area of $30$ square meters. Each tile covers $0.5$ square meters, and tiles are sold only in boxes of $8$. How many boxes must be bought to tile the whole floor?`,
        options: [r`$60$`, r`$7$`, r`$8$`, r`$3.75$`],
        correctAnswer: 2,
        explanation: r`The floor needs $30 \div 0.5 = 60$ tiles, and $60 \div 8 = 7.5$ boxes, so $8$ boxes must be bought: covering a floor rounds up. $60$ counts tiles when the question asks for boxes. $7$ rounds down and leaves the floor unfinished, and $3.75$ divides the area by $8$, skipping the tile count.`,
      },
      {
        question: r`A student works a two-sightings item. Both sightings are from the same side of a mast, in line with its base. The student finds the two ground distances, $120$ m and $45$ m, and the mast's height, $36$ m. The question's last line asks how far apart the two observation points are. Which value answers it?`,
        options: [r`$36$`, r`$75$`, r`$120$`, r`$165$`],
        correctAnswer: 1,
        explanation: r`The question asks for the gap between the points, and on the same side the ground distances subtract: $120 - 45 = 75$ m. $36$ is the height, found on the way but not asked for. $120$ is only the farther distance, and $165$ adds the distances, which fits points on opposite sides.`,
      },
    ],
  },
}
