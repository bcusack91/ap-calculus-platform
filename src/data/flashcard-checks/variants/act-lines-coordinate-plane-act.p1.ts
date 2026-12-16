import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-lines-coordinate-plane-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`The point $(a, b)$ is in Quadrant II. In which quadrant is $(b, a)$, and how do you tell the quadrants apart?`]: {
    kind: 'concept',
    more: [
      {
        question: r`On a city grid, a cafe's coordinates $(x, y)$ satisfy $xy < 0$ and $x > y$. In which quadrant is the cafe?`,
        options: [r`Quadrant II`, r`Quadrant IV`, r`Quadrant I`, r`Quadrant III`],
        correctAnswer: 1,
        explanation: r`A negative product means the coordinates have opposite signs, and $x > y$ makes $x$ the positive one, so the signs are $(+, -)$: Quadrant IV. Quadrant II has opposite signs too but with $x$ negative, which breaks $x > y$. Quadrants I and III both give a positive product.`,
      },
      {
        question: r`A student is told only that $k < 0$. Which of the following points must lie in Quadrant I?`,
        options: [r`$(k, -k)$`, r`$(k^2, k)$`, r`$(k, k^3)$`, r`$(-k, k^2)$`],
        correctAnswer: 3,
        explanation: r`With $k < 0$, $-k$ is positive and $k^2$ is positive, so $(-k, k^2)$ has signs $(+, +)$: Quadrant I. Try $k = -2$: the points are $(2, 4)$, $(-2, 2)$, $(4, -2)$ and $(-2, -8)$. So $(k, -k)$ is in Quadrant II, $(k^2, k)$ in Quadrant IV, and $(k, k^3)$ in Quadrant III, since an odd power keeps the negative sign.`,
      },
    ],
  },
  [r`What is the distance between $(-3, 4)$ and $(5, -2)$, and what are the traps?`]: {
    kind: 'calc',
    more: [
      {
        question: r`On a blueprint, each grid unit stands for 2 feet. A pipe runs straight from $(-1, 3)$ to $(2, 7)$. How long is the pipe, in feet?`,
        options: [r`$5$`, r`$10$`, r`$14$`, r`$50$`],
        correctAnswer: 1,
        explanation: r`The legs are $2 - (-1) = 3$ and $7 - 3 = 4$, so the pipe is $\sqrt{9 + 16} = 5$ grid units, or $5 \times 2 = 10$ feet. The value 5 forgets the scale. Adding the legs gives $7$ units, or 14 feet, and stopping at 25 before the square root gives 50 feet.`,
      },
      {
        question: r`A robot vacuum moves in a straight line from $(-2, 1)$ to $(4, 3)$ on a floor grid measured in meters. How many meters does it travel?`,
        options: [r`$2\sqrt{10}$`, r`$2\sqrt{2}$`, r`$8$`, r`$40$`],
        correctAnswer: 0,
        explanation: r`The legs are $4 - (-2) = 6$ and $3 - 1 = 2$, so the distance is $\sqrt{36 + 4} = \sqrt{40} = 2\sqrt{10}$. Writing the horizontal leg as $4 - 2 = 2$ gives $\sqrt{4 + 4} = 2\sqrt{2}$. Adding the legs gives 8, and stopping before the square root gives 40.`,
      },
      {
        question: r`A circle is centered at $(2, -3)$ and passes through the point $(7, 9)$. What is the radius of the circle?`,
        options: [r`$17$`, r`$\sqrt{61}$`, r`$169$`, r`$13$`],
        correctAnswer: 3,
        explanation: r`The radius is the distance from the center to the point: the legs are $7 - 2 = 5$ and $9 - (-3) = 12$, so $r = \sqrt{25 + 144} = 13$, a 5-12-13 triangle. Adding the legs gives 17, and 169 skips the square root. Writing the vertical leg as $9 - 3 = 6$ gives $\sqrt{25 + 36} = \sqrt{61}$.`,
      },
      {
        question: r`Four delivery drones hover at the points listed below, with a charging pad at the origin. Which drone is farthest from the pad?`,
        options: [r`$(5, -5)$`, r`$(-6, 4)$`, r`$(2, 7)$`, r`$(7, 0)$`],
        correctAnswer: 2,
        explanation: r`Compare squared distances from the origin: $4 + 49 = 53$ for $(2, 7)$, against $50$ for $(5, -5)$, $52$ for $(-6, 4)$ and $49$ for $(7, 0)$. The point $(7, 0)$ has the largest single coordinate but is the closest. Adding the legs instead of using the distance formula ranks $(5, -5)$ and $(-6, 4)$ first, with sums of 10.`,
      },
      {
        question: r`Which line of working correctly gives the distance between $(-2, -3)$ and $(4, 5)$?`,
        options: [r`$d = \sqrt{2^2 + 2^2} = 2\sqrt{2}$`, r`$d = 6 + 8 = 14$`, r`$d = \sqrt{6^2 + 8^2} = 10$`, r`$d = 6^2 + 8^2 = 100$`],
        correctAnswer: 2,
        explanation: r`The changes are $4 - (-2) = 6$ and $5 - (-3) = 8$, and the distance is the hypotenuse, $\sqrt{36 + 64} = 10$. The line ending in $2\sqrt{2}$ subtracts the negative coordinates as if they were positive. The line ending in 14 adds the legs, and the line ending in 100 never takes the square root.`,
      },
      {
        question: r`A kite is launched at $(-1, -1)$ on a field grid and lands at $(3, 6)$, with 1 unit equal to 1 meter. To the nearest meter, how far apart are the two points?`,
        options: [r`$11$`, r`$8$`, r`$65$`, r`$5$`],
        correctAnswer: 1,
        explanation: r`The legs are $3 - (-1) = 4$ and $6 - (-1) = 7$, so the distance is $\sqrt{16 + 49} = \sqrt{65} \approx 8.06$, about 8 meters. Adding the legs gives 11, and 65 skips the square root. Writing the legs as $3 - 1 = 2$ and $6 - 1 = 5$ gives $\sqrt{29} \approx 5$.`,
      },
    ],
  },
  [r`The points $(2, 1)$ and $(k, 13)$ are 13 units apart, and $k > 2$. How do you find $k$ quickly?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A dog is tied to a stake at $(-1, 2)$ with a 10-meter leash. Pulled tight, the leash reaches the point $(5, t)$, where $t > 2$. What is $t$?`,
        options: [r`$10$`, r`$8$`, r`$12$`, r`$-6$`],
        correctAnswer: 0,
        explanation: r`The horizontal leg is $5 - (-1) = 6$ and the hypotenuse is 10, so the vertical leg is 8 (a 6-8-10 triangle), and $t > 2$ means move up: $t = 2 + 8 = 10$. The value 8 is the leg, not the coordinate. Adding the whole leash length gives 12, and moving down gives $-6$.`,
      },
      {
        question: r`A lighthouse at the origin has a beam that reaches exactly 13 miles. A buoy at $(-5, y)$, below the x-axis, sits right at the edge of the beam. What is $y$?`,
        options: [r`$12$`, r`$-8$`, r`$-12$`, r`$-13$`],
        correctAnswer: 2,
        explanation: r`The horizontal leg is 5 and the hypotenuse is 13, so the vertical leg is 12 (a 5-12-13 triangle). Below the x-axis means $y$ is negative: $y = -12$. The value 12 is above the axis, $-13$ uses the whole distance as the leg, and $-8$ comes from subtracting 5 from 13.`,
      },
      {
        question: r`The point $(k, 4)$ is exactly 10 units from $(3, -4)$, and $k > 3$. What is the value of $k$?`,
        options: [r`$13$`, r`$6$`, r`$-3$`, r`$9$`],
        correctAnswer: 3,
        explanation: r`The vertical leg is $4 - (-4) = 8$ and the hypotenuse is 10, so the horizontal leg is 6 (a 6-8-10 triangle). Since $k > 3$, move right: $k = 3 + 6 = 9$. Adding the whole distance gives 13, the leg alone gives 6, and moving left gives $-3$.`,
      },
      {
        question: r`For which two values of $k$ is the point $(k, 1)$ exactly 5 units from the point $(2, -2)$?`,
        options: [r`$-6$ and $2$`, r`$6$ and $-2$`, r`$7$ and $-3$`, r`$4$ and $-4$`],
        correctAnswer: 1,
        explanation: r`The vertical leg is $1 - (-2) = 3$ and the hypotenuse is 5, so the horizontal leg is 4 (a 3-4-5 triangle). Moving 4 either way from $x = 2$ gives $k = 6$ or $k = -2$. The pair 4 and $-4$ is the leg itself, 7 and $-3$ uses the whole distance as the leg, and $-6$ and 2 steps from $-2$ instead of 2.`,
      },
      {
        question: r`A drone starts at $(2, -3)$ and flies 17 kilometers in a straight line to $(x, 5)$, ending to the left of its start. What is $x$?`,
        options: [r`$-13$`, r`$17$`, r`$-15$`, r`$-6$`],
        correctAnswer: 0,
        explanation: r`The vertical leg is $5 - (-3) = 8$ and the hypotenuse is 17, so the horizontal leg is 15 (an 8-15-17 triangle). To the left means subtract: $x = 2 - 15 = -13$. Moving right gives 17, and $-15$ is the leg rather than the coordinate. Subtracting the vertical leg, $2 - 8$, gives $-6$.`,
      },
      {
        question: r`On a park map, 1 grid unit is 100 meters. Tree $A$ is at $(1, 2)$ and tree $B$ is at $(b, 14)$, with $b > 1$, and the trees are 1.3 kilometers apart. What is $b$?`,
        options: [r`$5$`, r`$14$`, r`$-4$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`1.3 kilometers is 1,300 meters, or 13 grid units. The vertical leg is $14 - 2 = 12$, so the horizontal leg is 5 (a 5-12-13 triangle), and $b = 1 + 5 = 6$. The value 5 is the leg, 14 adds the whole distance, and $-4$ moves left, which breaks $b > 1$.`,
      },
    ],
  },
  [r`What is the midpoint of the segment from $(-4, 7)$ to $(10, -1)$, and what is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A surveyor needs a segment whose midpoint is $(1, 4)$. Which pair of endpoints works?`,
        options: [r`$(2, 0)$ and $(4, 8)$`, r`$(0, 1)$ and $(1, 3)$`, r`$(-3, 2)$ and $(5, 6)$`, r`$(-1, 3)$ and $(3, 6)$`],
        correctAnswer: 2,
        explanation: r`Average each pair: $\frac{-3 + 5}{2} = 1$ and $\frac{2 + 6}{2} = 4$. The pair $(2, 0)$ and $(4, 8)$ has half-differences of 1 and 4, but its midpoint is $(3, 4)$. The pair $(0, 1)$ and $(1, 3)$ has sums of 1 and 4 without the halving, and $(-1, 3)$ and $(3, 6)$ averages to $(1, 4.5)$.`,
      },
      {
        question: r`A footbridge on a survey grid spans from $(-5, 3)$ to $(2, -8)$. A support pillar goes at the exact center of the span. Where is the pillar?`,
        options: [r`$(-1.5, -2.5)$`, r`$(3.5, -5.5)$`, r`$(-3, -5)$`, r`$(1.5, 2.5)$`],
        correctAnswer: 0,
        explanation: r`Average each coordinate: $\frac{-5 + 2}{2} = -1.5$ and $\frac{3 + (-8)}{2} = -2.5$. Halving the differences gives $(3.5, -5.5)$, and adding without dividing by 2 gives $(-3, -5)$. The point $(1.5, 2.5)$ has both signs reversed.`,
      },
      {
        question: r`The endpoints of a diameter of a circle are $(-6, 1)$ and $(4, 9)$. What are the coordinates of the center of the circle?`,
        options: [r`$(5, 4)$`, r`$(-2, 10)$`, r`$(1, -5)$`, r`$(-1, 5)$`],
        correctAnswer: 3,
        explanation: r`The center of a circle is the midpoint of any diameter: $\left(\frac{-6 + 4}{2}, \frac{1 + 9}{2}\right) = (-1, 5)$. Halving the differences gives $(5, 4)$, and adding without dividing by 2 gives $(-2, 10)$. The point $(1, -5)$ has both signs reversed.`,
      },
      {
        question: r`The midpoint of the segment joining $(a, 7)$ and $(9, b)$ is $(4, 2)$. What is the value of $a + b$?`,
        options: [r`$-10$`, r`$-4$`, r`$6$`, r`$28$`],
        correctAnswer: 1,
        explanation: r`From $\frac{a + 9}{2} = 4$, $a = 8 - 9 = -1$, and from $\frac{7 + b}{2} = 2$, $b = 4 - 7 = -3$, so $a + b = -4$. Forgetting to double the midpoint gives $a = -5$ and $b = -5$, a sum of $-10$. Doubling and then adding gives $17 + 11 = 28$, and 6 just adds the midpoint's coordinates.`,
      },
      {
        question: r`How far from the origin is the midpoint of the segment from $(0, 8)$ to $(10, -4)$?`,
        options: [r`$\sqrt{61}$`, r`$7$`, r`$\sqrt{29}$`, r`$2\sqrt{29}$`],
        correctAnswer: 2,
        explanation: r`The midpoint is $\left(\frac{0 + 10}{2}, \frac{8 + (-4)}{2}\right) = (5, 2)$, and its distance from the origin is $\sqrt{25 + 4} = \sqrt{29}$. Halving the differences gives $(5, -6)$ and $\sqrt{61}$. Skipping the halving gives $(10, 4)$ and $\sqrt{116} = 2\sqrt{29}$, and 7 adds the legs $5 + 2$.`,
      },
      {
        question: r`On a state map, each grid unit is 5 miles, and the y-axis runs north to south. Two towns sit at $(2, -5)$ and $(10, 7)$. A rest stop goes halfway between them. How many miles east of the y-axis is it?`,
        options: [r`$30$`, r`$6$`, r`$20$`, r`$60$`],
        correctAnswer: 0,
        explanation: r`The midpoint's x-coordinate is $\frac{2 + 10}{2} = 6$ grid units, and $6 \times 5 = 30$ miles. The value 6 forgets the map scale. Halving the difference gives $4 \times 5 = 20$, and adding without dividing by 2 gives $12 \times 5 = 60$.`,
      },
    ],
  },
  [r`$M(2, -3)$ is the midpoint of $\overline{AB}$, and $A$ is $(-5, 1)$. How do you find $B$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A seesaw on a playground grid pivots at its center, the origin. One seat is at $(-3, 7)$. Where is the other seat?`,
        options: [r`$(-1.5, 3.5)$`, r`$(3, -7)$`, r`$(-6, 14)$`, r`$(7, -3)$`],
        correctAnswer: 1,
        explanation: r`From the seat to the pivot, $x$ rises by 3 and $y$ falls by 7, and the same step again from the pivot gives $(3, -7)$. Averaging the seat and the pivot gives $(-1.5, 3.5)$, a point between them. Stepping the wrong way from the first seat gives $(-6, 14)$, and $(7, -3)$ swaps the coordinates.`,
      },
      {
        question: r`A circle is centered at $(2, -1)$, and one end of a diameter is at $(5, 3)$. Where is the other end of that diameter?`,
        options: [r`$(3.5, 1)$`, r`$(8, 7)$`, r`$(3, 4)$`, r`$(-1, -5)$`],
        correctAnswer: 3,
        explanation: r`The center is the midpoint of the diameter. From $(5, 3)$ to the center the step is $(-3, -4)$, and taking it again gives $(2 - 3, -1 - 4) = (-1, -5)$. Averaging the endpoint and the center gives $(3.5, 1)$, $(3, 4)$ is the step's size, and $(8, 7)$ steps the wrong way from the given endpoint.`,
      },
      {
        question: r`The midpoint of $\overline{AB}$ is $(-2, 5)$ and $A$ is $(4, 9)$. What is the sum of the coordinates of $B$?`,
        options: [r`$8$`, r`$-10$`, r`$-7$`, r`$23$`],
        correctAnswer: 2,
        explanation: r`From $A$ to the midpoint the step is $(-6, -4)$, so $B = (-2 - 6, 5 - 4) = (-8, 1)$ and the sum is $-7$. Averaging $A$ and the midpoint gives $(1, 7)$, a sum of 8. The step itself sums to $-10$, and stepping the wrong way from $A$ gives $(10, 13)$, a sum of 23.`,
      },
      {
        question: r`On a robotics field, a robot drives from $(-1, 4)$ through the halfway point $(1.5, -2)$ of its route and on to the finish. Where is the finish?`,
        options: [r`$(4, -8)$`, r`$(0.25, 1)$`, r`$(2.5, -6)$`, r`$(-3.5, 10)$`],
        correctAnswer: 0,
        explanation: r`From the start to the halfway point the step is $(2.5, -6)$, and the same step again gives $(1.5 + 2.5, -2 - 6) = (4, -8)$. Averaging the start and the halfway point gives $(0.25, 1)$, and $(2.5, -6)$ is the step rather than the point. Stepping backward from the start gives $(-3.5, 10)$.`,
      },
      {
        question: r`Two crews dig a straight tunnel from opposite ends and meet at its midpoint, $(12, -3)$ on the site grid. One entrance is at $(4, 1)$. Where is the other entrance?`,
        options: [r`$(8, -1)$`, r`$(20, -7)$`, r`$(8, -4)$`, r`$(-4, 5)$`],
        correctAnswer: 1,
        explanation: r`From the known entrance to the meeting point the step is $(8, -4)$, and repeating it gives $(12 + 8, -3 - 4) = (20, -7)$. Averaging the entrance and the meeting point gives $(8, -1)$, and $(8, -4)$ is the step itself. Stepping the wrong way from the known entrance gives $(-4, 5)$.`,
      },
      {
        question: r`A coach stretches a rope across a gym floor grid, holding one end at $(5, 2)$, and marks the rope's exact middle at $(-3, 6)$. What is the x-coordinate of the far end?`,
        options: [r`$1$`, r`$-8$`, r`$-11$`, r`$13$`],
        correctAnswer: 2,
        explanation: r`From $x = 5$ to the midpoint's $x = -3$ is a step of $-8$, and repeating it gives $-3 - 8 = -11$ (check: $\frac{5 + (-11)}{2} = -3$). Averaging 5 and $-3$ gives 1, and $-8$ is the step rather than the coordinate. Stepping the wrong way, $5 + 8$, gives 13.`,
      },
    ],
  },
  [r`What is the slope of the line through $(-2, 7)$ and $(4, -5)$, and which way up does the fraction go?`]: {
    kind: 'calc',
    more: [
      {
        question: r`On a scale drawing, a flagpole runs straight from $(3, -2)$ to $(3, 9)$. Which statement about the slope of the segment is true?`,
        options: [r`Its slope equals 0`, r`Its slope equals 11`, r`Its slope equals 3`, r`Its slope is undefined`],
        correctAnswer: 3,
        explanation: r`Both points have $x = 3$, so the run is 0 and $\frac{11}{0}$ is undefined: the segment is vertical. Putting the run over the rise gives $\frac{0}{11} = 0$, which describes a horizontal line. The value 11 is the rise alone, and 3 is the shared x-coordinate.`,
      },
      {
        question: r`A hiker's elevation is graphed with time in hours across and elevation in feet up. The line passes through $(2, 1450)$ and $(6, 1250)$. What is its slope?`,
        options: [r`$50$`, r`$-\frac{1}{50}$`, r`$-50$`, r`$-200$`],
        correctAnswer: 2,
        explanation: r`$m = \frac{1250 - 1450}{6 - 2} = \frac{-200}{4} = -50$ feet per hour; the hiker is descending. The value 50 drops the sign, $-200$ is the rise without dividing by the run, and $-\frac{1}{50}$ puts the run over the rise.`,
      },
      {
        question: r`A conveyor belt on a factory floor plan runs straight from $(-1, -3)$ to $(5, 1)$. What is the slope of the belt on the plan?`,
        options: [r`$\frac{2}{3}$`, r`$\frac{3}{2}$`, r`$-\frac{2}{3}$`, r`$-\frac{1}{3}$`],
        correctAnswer: 0,
        explanation: r`$m = \frac{1 - (-3)}{5 - (-1)} = \frac{4}{6} = \frac{2}{3}$. Putting the run over the rise gives $\frac{3}{2}$. Taking the points in different orders, $\frac{1 - (-3)}{-1 - 5}$, gives $-\frac{2}{3}$, and writing the rise as $1 - 3$ gives $-\frac{2}{6} = -\frac{1}{3}$.`,
      },
      {
        question: r`Which pair of points lies on a line whose slope is $-2$?`,
        options: [r`$(0, 5)$ and $(-3, -1)$`, r`$(0, 5)$ and $(3, -1)$`, r`$(1, 4)$ and $(3, 3)$`, r`$(1, 1)$ and $(5, 3)$`],
        correctAnswer: 1,
        explanation: r`For $(0, 5)$ and $(3, -1)$: $\frac{-1 - 5}{3 - 0} = \frac{-6}{3} = -2$. For $(0, 5)$ and $(-3, -1)$ the run is also negative, so the slope is $\frac{-6}{-3} = 2$. The pair $(1, 4)$ and $(3, 3)$ has slope $-\frac{1}{2}$, and $(1, 1)$ and $(5, 3)$ has slope $\frac{1}{2}$.`,
      },
      {
        question: r`A roof rafter runs from the top of a wall at $(0, 0)$ to the roof peak at $(12, 5)$, measured in feet. What is the slope of the rafter?`,
        options: [r`$\frac{5}{12}$`, r`$\frac{12}{5}$`, r`$\frac{5}{13}$`, r`$\frac{12}{13}$`],
        correctAnswer: 0,
        explanation: r`Slope is rise over run: $\frac{5 - 0}{12 - 0} = \frac{5}{12}$. Run over rise gives $\frac{12}{5}$. The rafter's length is $\sqrt{144 + 25} = 13$, and dividing by that length instead of the run gives $\frac{5}{13}$ or $\frac{12}{13}$.`,
      },
      {
        question: r`A submarine descends along a straight path on a sonar grid from $(-6, -2)$ to $(-2, -10)$. What is the slope of its path?`,
        options: [r`$2$`, r`$-\frac{1}{2}$`, r`$-3$`, r`$-2$`],
        correctAnswer: 3,
        explanation: r`$m = \frac{-10 - (-2)}{-2 - (-6)} = \frac{-8}{4} = -2$. Taking the points in different orders on top and bottom, $\frac{-10 - (-2)}{-6 - (-2)}$, gives 2. Writing the rise as $-10 - 2$ gives $-3$, and run over rise gives $-\frac{1}{2}$.`,
      },
    ],
  },
  [r`What is the slope of the line $3x - 4y = 20$, and what is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The edge of a parking lot follows the line $3x + 5y = 15$ on a site plan. What is the slope of that edge?`,
        options: [r`$-\frac{3}{5}$`, r`$\frac{3}{5}$`, r`$-\frac{5}{3}$`, r`$3$`],
        correctAnswer: 0,
        explanation: r`Solve for $y$: $5y = -3x + 15$, so $y = -\frac{3}{5}x + 3$ and the slope is $-\frac{3}{5}$. The value 3 reads the coefficient of $x$ (or the intercept) before $y$ stands alone. Dropping the sign when the $x$-term moves gives $\frac{3}{5}$, and $-\frac{5}{3}$ divides the coefficients the wrong way.`,
      },
      {
        question: r`A bike lane must climb 2 units for every 3 units across on a city grid. Which equation could be its route?`,
        options: [r`$2x + 3y = 6$`, r`$3x - 2y = 6$`, r`$2x - 3y = 6$`, r`$3x + 2y = 6$`],
        correctAnswer: 2,
        explanation: r`For $2x - 3y = 6$: $-3y = -2x + 6$, so $y = \frac{2}{3}x - 2$. Using $-\frac{A}{B}$ on the others: $2x + 3y = 6$ has slope $-\frac{2}{3}$, $3x - 2y = 6$ has slope $\frac{3}{2}$, and $3x + 2y = 6$ has slope $-\frac{3}{2}$.`,
      },
      {
        question: r`For the graph of $ax + 4y = 7$ to climb 3 units for every 2 units across, what must $a$ be?`,
        options: [r`$6$`, r`$-6$`, r`$-\frac{8}{3}$`, r`$\frac{8}{3}$`],
        correctAnswer: 1,
        explanation: r`Solving for $y$ gives $y = -\frac{a}{4}x + \frac{7}{4}$, so $-\frac{a}{4} = \frac{3}{2}$ and $a = -6$. Forgetting the negative in $-\frac{A}{B}$ gives 6. Writing the slope as $-\frac{4}{a}$ (upside down) gives $-\frac{8}{3}$, and making both mistakes gives $\frac{8}{3}$.`,
      },
      {
        question: r`A ramp on an architect's drawing lies along $-x + 6y = 12$. What is the slope of the ramp?`,
        options: [r`$-\frac{1}{6}$`, r`$6$`, r`$-1$`, r`$\frac{1}{6}$`],
        correctAnswer: 3,
        explanation: r`Solve for $y$: $6y = x + 12$, so $y = \frac{1}{6}x + 2$ and the slope is $\frac{1}{6}$. The value $-1$ reads the coefficient of $x$ before $y$ stands alone, $-\frac{1}{6}$ loses the sign change when $-x$ moves across, and 6 divides the coefficients the wrong way.`,
      },
      {
        question: r`Lena spends exactly 200 dollars on $x$ shirts at 4 dollars each and $y$ hats at 10 dollars each, so $4x + 10y = 200$. Graphed with $y$ up and $x$ across, what is the slope?`,
        options: [r`$-\frac{5}{2}$`, r`$4$`, r`$-\frac{2}{5}$`, r`$\frac{2}{5}$`],
        correctAnswer: 2,
        explanation: r`Solve for $y$: $10y = -4x + 200$, so $y = -\frac{2}{5}x + 20$ and the slope is $-\frac{2}{5}$: each extra shirt means $\frac{2}{5}$ of a hat fewer. The value 4 is the shirt price read straight off the equation, $\frac{2}{5}$ loses the sign, and $-\frac{5}{2}$ divides the wrong way.`,
      },
      {
        question: r`A shop's price chart follows $0.5x - 2y = 3$. By how much does $y$ change each time $x$ increases by 1?`,
        options: [r`$0.25$`, r`$-0.25$`, r`$4$`, r`$0.5$`],
        correctAnswer: 0,
        explanation: r`Solve for $y$: $-2y = -0.5x + 3$, so $y = 0.25x - 1.5$ and the slope is 0.25. The value 0.5 is the coefficient of $x$ before $y$ stands alone, $-0.25$ loses the sign when dividing by $-2$, and 4 divides the coefficients the wrong way.`,
      },
    ],
  },
  [r`The line through $(1, k)$ and $(5, 3)$ has slope $-2$. How do you find $k$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A straight water slide on a design grid has slope $-3$. It starts at $(2, 3)$ and ends at $(h, -9)$. Find $h$.`,
        options: [r`$4$`, r`$-2$`, r`$38$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`$\frac{-9 - 3}{h - 2} = -3$ gives $h - 2 = 4$ and $h = 6$; check: from $(2, 3)$, right 4 and down 12 reaches $(6, -9)$. The value 4 is the run rather than the coordinate, and $-2$ takes the run as $-4$. Using the slope upside down, $-\frac{1}{3}$, gives a run of 36 and $h = 38$.`,
      },
      {
        question: r`A runner's path on a grid is a straight line through $(-2, 1)$ and $(2, 7)$. The path continues to $x = 6$. What is the y-coordinate of the path there?`,
        options: [r`$6$`, r`$\frac{29}{3}$`, r`$13$`, r`$19$`],
        correctAnswer: 2,
        explanation: r`The slope from the two complete points is $\frac{7 - 1}{2 - (-2)} = \frac{3}{2}$. From $(2, 7)$ to $x = 6$ is a run of 4, so the rise is 6 and $y = 13$. The value 6 is the rise alone, $\frac{29}{3}$ uses the slope upside down, and 19 measures the run of 8 from $x = -2$ but adds it to the y-value at $x = 2$.`,
      },
      {
        question: r`A tank's water level changes at a constant $-4$ gallons per minute. It holds 30 gallons at minute 2. How many gallons does it hold at minute 7?`,
        options: [r`$50$`, r`$2$`, r`$10$`, r`$26$`],
        correctAnswer: 2,
        explanation: r`The run from minute 2 to minute 7 is 5, so the level changes by $-4 \times 5 = -20$, and $30 - 20 = 10$ gallons. Adding the change gives 50, and using a run of 7 (from minute 0) gives $30 - 28 = 2$. The value 26 applies only one minute of change.`,
      },
      {
        question: r`The points $(k, 2)$ and $(2k, 8)$ lie on a line with slope 3, and $k \neq 0$. What is the value of $k$?`,
        options: [r`$2$`, r`$18$`, r`$\frac{1}{2}$`, r`$6$`],
        correctAnswer: 0,
        explanation: r`The rise is $8 - 2 = 6$ and the run is $2k - k = k$, so $\frac{6}{k} = 3$ and $k = 2$; check: $(2, 2)$ to $(4, 8)$ rises 6 over 2. Putting the run over the rise, $\frac{k}{6} = 3$, gives 18. The value 6 is the rise, and $\frac{1}{2}$ divides 3 by 6.`,
      },
      {
        question: r`A treadmill ramp on a grid climbs 0.4 units for every unit across, from $(-5, 2)$ to $(10, m)$. Find $m$.`,
        options: [r`$6$`, r`$39.5$`, r`$-4$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`The run is $10 - (-5) = 15$, so the rise is $0.4 \times 15 = 6$ and $m = 2 + 6 = 8$. The value 6 is the rise alone, and $-4$ subtracts it. Dividing the run by the slope, $15 \div 0.4 = 37.5$, gives $m = 39.5$.`,
      },
      {
        question: r`A line with slope $-\frac{3}{4}$ crosses the y-axis at $(0, 5)$. At what x-coordinate does the line reach $y = -4$?`,
        options: [r`$9$`, r`$12$`, r`$-12$`, r`$\frac{27}{4}$`],
        correctAnswer: 1,
        explanation: r`From $y = 5$ down to $y = -4$ is a drop of 9, and a slope of $-\frac{3}{4}$ drops 3 for every 4 to the right, so the run is 12 and $x = 12$. The value 9 is the drop itself, and $-12$ runs left, which would make $y$ rise. Using the slope upside down gives a run of $\frac{27}{4}$.`,
      },
    ],
  },
  [r`How do you write the equation of the line through $(-1, 6)$ and $(3, -2)$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A laser beam on a lab grid passes through $(3, -2)$ and $(5, 4)$. Which equation describes the beam?`,
        options: [r`$y = 3x - 7$`, r`$y = 3x + 7$`, r`$y = \frac{1}{3}x - 3$`, r`$y = 3x - 11$`],
        correctAnswer: 3,
        explanation: r`The slope is $\frac{4 - (-2)}{5 - 3} = 3$, and $y + 2 = 3(x - 3)$ gives $y = 3x - 11$; check: $3(5) - 11 = 4$. Writing $y - 2$ gives $y = 3x - 7$, and writing $x + 3$ as well gives $y = 3x + 7$. The slope $\frac{1}{3}$ is run over rise.`,
      },
      {
        question: r`A gym's total charge grows at a constant rate: 110 dollars for 2 months and 215 dollars for 5 months. Which equation gives the total $C$ for $m$ months?`,
        options: [r`$C = 55m$`, r`$C = 35m + 40$`, r`$C = 35m + 110$`, r`$C = 43m$`],
        correctAnswer: 1,
        explanation: r`The slope is $\frac{215 - 110}{5 - 2} = 35$ dollars per month, and $C - 110 = 35(m - 2)$ gives $C = 35m + 40$; check: $35(5) + 40 = 215$. Using the data point's 110 as the intercept gives $C = 35m + 110$. The equations $C = 55m$ and $C = 43m$ each divide one total by its months and leave out the joining fee.`,
      },
      {
        question: r`Backsolving, a student checks which equation's graph contains both $(-2, 7)$ and $(2, -1)$. Which equation is it?`,
        options: [r`$y = -2x + 3$`, r`$y = -2x + 11$`, r`$y = -\frac{1}{2}x + 6$`, r`$y = 2x + 11$`],
        correctAnswer: 0,
        explanation: r`For $y = -2x + 3$: $-2(-2) + 3 = 7$ and $-2(2) + 3 = -1$, so both points fit. The equation $y = -2x + 11$ comes from $y - 7 = -2(x - 2)$ and misses both points. The equations $y = -\frac{1}{2}x + 6$ and $y = 2x + 11$ pass through $(-2, 7)$ but not $(2, -1)$: one uses run over rise, the other drops the slope's sign.`,
      },
      {
        question: r`A line crosses the x-axis at 4 and the y-axis at $-6$. Which equation describes the line?`,
        options: [r`$y = \frac{2}{3}x - 6$`, r`$y = -\frac{3}{2}x - 6$`, r`$y = \frac{3}{2}x - 6$`, r`$y = \frac{3}{2}x - 4$`],
        correctAnswer: 2,
        explanation: r`The line passes through $(4, 0)$ and $(0, -6)$, so the slope is $\frac{0 - (-6)}{4 - 0} = \frac{3}{2}$ and the y-intercept is $-6$: $y = \frac{3}{2}x - 6$. The slope $\frac{2}{3}$ is run over rise, $-\frac{3}{2}$ loses the sign of the rise, and the intercept $-4$ uses the x-intercept value in the wrong place.`,
      },
      {
        question: r`A student starts point-slope form with a slope of $-4$ and the point $(-3, 5)$. Which first line is written correctly?`,
        options: [r`$y - 5 = -4(x + 3)$`, r`$y + 5 = -4(x - 3)$`, r`$y - 5 = -4(x - 3)$`, r`$y - 3 = -4(x + 5)$`],
        correctAnswer: 0,
        explanation: r`Point-slope form is $y - y_1 = m(x - x_1)$, and $x - (-3) = x + 3$, so the equation is $y - 5 = -4(x + 3)$. Writing $x - 3$ treats the x-coordinate as $+3$, and $y + 5$ with $x - 3$ flips both signs. The equation $y - 3 = -4(x + 5)$ swaps the point's coordinates.`,
      },
      {
        question: r`The straight graph through $(6, 2)$ and $(-3, -4)$ meets the vertical axis at which y-value?`,
        options: [r`$6$`, r`$-7$`, r`$\frac{2}{3}$`, r`$-2$`],
        correctAnswer: 3,
        explanation: r`The slope is $\frac{-4 - 2}{-3 - 6} = \frac{-6}{-9} = \frac{2}{3}$, and $2 = \frac{2}{3}(6) + b$ gives $2 = 4 + b$, so $b = -2$. Getting $b = 6$ adds the 4 instead of subtracting it, and $-7$ uses the slope upside down ($2 = 9 + b$). The value $\frac{2}{3}$ is the slope, not the intercept.`,
      },
    ],
  },
  [r`A line is perpendicular to $2x + 3y = 9$. What is its slope, and how do you tell whether two sides of a figure meet at a right angle?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A new bike path must cross Main Street, the line $3x - 6y = 2$ on the city grid, at a right angle. What slope must the path have?`,
        options: [r`$\frac{1}{2}$`, r`$2$`, r`$-2$`, r`$-\frac{1}{2}$`],
        correctAnswer: 2,
        explanation: r`Main Street is $y = \frac{1}{2}x - \frac{1}{3}$, slope $\frac{1}{2}$, so the path needs the negative reciprocal, $-2$ (the product is $-1$). The slope $\frac{1}{2}$ is parallel to the street. Flipping without changing the sign gives 2, and changing the sign without flipping gives $-\frac{1}{2}$.`,
      },
      {
        question: r`A fence runs alongside the road $y = -3x + 1$ without ever meeting it and passes a corner post at $(2, 5)$. At what y-value does the fence cross the y-axis?`,
        options: [r`$-1$`, r`$1$`, r`$\frac{13}{3}$`, r`$11$`],
        correctAnswer: 3,
        explanation: r`Parallel means the same slope, $-3$, so $5 = -3(2) + b$ and $b = 11$. Getting $-1$ adds the 6 the wrong way, $5 = 6 + b$. Keeping the given line's intercept 1 ignores the point, and $\frac{13}{3}$ uses the perpendicular slope $\frac{1}{3}$.`,
      },
      {
        question: r`An engineer checks a frame drawn on a grid. Which pair of slopes for two sides that share a corner makes that corner a right angle?`,
        options: [r`$4$ and $\frac{1}{4}$`, r`$4$ and $-\frac{1}{4}$`, r`$4$ and $-4$`, r`$4$ and $4$`],
        correctAnswer: 1,
        explanation: r`Two sides meet at a right angle exactly when their slopes multiply to $-1$: $4 \times \left(-\frac{1}{4}\right) = -1$. The pair 4 and $\frac{1}{4}$ multiplies to 1 (flipped, no sign change), and 4 and $-4$ multiplies to $-16$ (sign change, no flip). Equal slopes, 4 and 4, are parallel.`,
      },
      {
        question: r`On a site plan, a drainage ditch meets the road $y = \frac{3}{4}x + 1$ at a right angle and runs past a culvert at $(-3, 2)$. Which equation fits the ditch?`,
        options: [r`$y = -\frac{4}{3}x - 2$`, r`$y = \frac{4}{3}x + 6$`, r`$y = \frac{3}{4}x + \frac{17}{4}$`, r`$y = -\frac{3}{4}x - \frac{1}{4}$`],
        correctAnswer: 0,
        explanation: r`The perpendicular slope is $-\frac{4}{3}$, and $2 = -\frac{4}{3}(-3) + b = 4 + b$ gives $b = -2$. The slope $\frac{4}{3}$ flips without changing the sign and $-\frac{3}{4}$ changes the sign without flipping. The slope $\frac{3}{4}$ gives a parallel line through the point.`,
      },
      {
        question: r`For what value of $a$ is the line $y = (a - 1)x + 3$ parallel to the line $6x - 2y = 5$?`,
        options: [r`$\frac{2}{3}$`, r`$\frac{4}{3}$`, r`$7$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`The second line is $y = 3x - \frac{5}{2}$, slope 3, and parallel lines share a slope, so $a - 1 = 3$ and $a = 4$. Reading 6 as the slope gives $a = 7$. Setting $a - 1$ to the perpendicular slope $-\frac{1}{3}$ gives $\frac{2}{3}$, and to $\frac{1}{3}$ gives $\frac{4}{3}$.`,
      },
      {
        question: r`Elm Street has slope $\frac{2}{5}$ on a town grid. Oak Street crosses Elm at a right angle, and Pine Street crosses Oak at a right angle. What is Pine's slope?`,
        options: [r`$-\frac{5}{2}$`, r`$\frac{2}{5}$`, r`$\frac{5}{2}$`, r`$-\frac{2}{5}$`],
        correctAnswer: 1,
        explanation: r`Line $n$ has the negative reciprocal slope, $-\frac{5}{2}$, and the negative reciprocal of that is $\frac{2}{5}$, so $p$ is parallel to $m$. The value $-\frac{5}{2}$ stops after one step, and $\frac{5}{2}$ and $-\frac{2}{5}$ each apply only half of a negative reciprocal at some step.`,
      },
    ],
  },
  [r`How do you find the perpendicular bisector of the segment from $(0, 2)$ to $(4, 10)$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two fire hydrants stand at $(2, 1)$ and $(8, 1)$. A water main runs along the perpendicular bisector of the segment between them. Which point lies on the water main?`,
        options: [r`$(5, 9)$`, r`$(9, 5)$`, r`$(4, 1)$`, r`$(3, 5)$`],
        correctAnswer: 0,
        explanation: r`The segment is horizontal with midpoint $(5, 1)$, so its perpendicular bisector is the vertical line $x = 5$, and $(5, 9)$ lies on it. The point $(4, 1)$ lies on the segment itself, $(3, 5)$ uses half the segment's length as the x-value, and $(9, 5)$ swaps the coordinates.`,
      },
      {
        question: r`What is the slope of the perpendicular bisector of the segment with endpoints $(-4, 3)$ and $(2, -1)$?`,
        options: [r`$-\frac{2}{3}$`, r`$\frac{2}{3}$`, r`$\frac{3}{2}$`, r`$-\frac{3}{2}$`],
        correctAnswer: 2,
        explanation: r`The segment's slope is $\frac{-1 - 3}{2 - (-4)} = -\frac{2}{3}$, and the bisector meets it at a right angle, so its slope is the negative reciprocal, $\frac{3}{2}$. The value $-\frac{2}{3}$ keeps the segment's own slope. The value $\frac{2}{3}$ only changes the sign, and $-\frac{3}{2}$ only flips.`,
      },
      {
        question: r`What is the y-intercept of the perpendicular bisector of the segment from $(0, 0)$ to $(6, 4)$?`,
        options: [r`$13$`, r`$\frac{13}{2}$`, r`$-\frac{5}{2}$`, r`$4$`],
        correctAnswer: 1,
        explanation: r`The midpoint is $(3, 2)$ and the segment's slope is $\frac{2}{3}$, so the bisector has slope $-\frac{3}{2}$: $2 = -\frac{3}{2}(3) + b$ gives $b = \frac{13}{2}$. Running that slope through the endpoint $(6, 4)$ gives 13. Flipping without the sign change gives $-\frac{5}{2}$, and changing the sign without flipping gives 4.`,
      },
      {
        question: r`The perpendicular bisector of the segment from $(1, 4)$ to $(7, 2)$ crosses the x-axis at what x-coordinate?`,
        options: [r`$-5$`, r`$5$`, r`$4$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`The midpoint is $(4, 3)$ and the segment's slope is $\frac{-2}{6} = -\frac{1}{3}$, so the bisector is $y - 3 = 3(x - 4)$, or $y = 3x - 9$, which meets $y = 0$ at $x = 3$. Using the slope $\frac{1}{3}$ gives $-5$, and using $-3$ gives 5. The value 4 is the midpoint's x-coordinate.`,
      },
      {
        question: r`Two radio towers stand at $(-2, -5)$ and $(4, 7)$. A road follows the perpendicular bisector of the segment joining them. Which equation describes the road?`,
        options: [r`$y = 2x - 1$`, r`$y = -\frac{1}{2}x - 6$`, r`$y = -\frac{1}{2}x + \frac{3}{2}$`, r`$y = \frac{1}{2}x + \frac{1}{2}$`],
        correctAnswer: 2,
        explanation: r`The midpoint is $(1, 1)$ and the segment's slope is $\frac{12}{6} = 2$, so the road has slope $-\frac{1}{2}$: $y - 1 = -\frac{1}{2}(x - 1)$, or $y = -\frac{1}{2}x + \frac{3}{2}$. Running that slope through the tower at $(-2, -5)$ gives the intercept $-6$. The line $y = 2x - 1$ keeps the segment's slope, and $\frac{1}{2}$ flips without changing the sign.`,
      },
      {
        question: r`A path must cut the segment from $(3, -2)$ to $(3, 8)$ in half and cross it at a right angle. Which equation gives the path?`,
        options: [r`$x = 3$`, r`$y = 3$`, r`$y = 5$`, r`$x = 5$`],
        correctAnswer: 1,
        explanation: r`The segment is vertical with midpoint $(3, 3)$, so the line through the midpoint at a right angle is horizontal: $y = 3$. The line $x = 3$ is the segment's own line. The value 5 is half the segment's length of 10, not the midpoint's y-coordinate.`,
      },
    ],
  },
  [r`What are the intercepts of $5x - 2y = 20$, and what is the area of the triangle the line forms with the axes?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Where does the graph of $3x - 5y = 30$ cross the horizontal axis?`,
        options: [r`$(0, -6)$`, r`$(10, 0)$`, r`$(-10, 0)$`, r`$(6, 0)$`],
        correctAnswer: 1,
        explanation: r`On the horizontal axis $y = 0$, so $3x = 30$ and $x = 10$: the point is $(10, 0)$. Setting $x = 0$ instead gives the y-intercept $(0, -6)$, and $(6, 0)$ puts that value on the wrong axis. The point $(-10, 0)$ carries the minus sign from the $y$-term onto $x$.`,
      },
      {
        question: r`A triangular garden is bounded by the x-axis, the y-axis and a path along $5x - 3y = 15$, with units in meters. What is the garden's area, in square meters?`,
        options: [r`$15$`, r`$8$`, r`$4$`, r`$7.5$`],
        correctAnswer: 3,
        explanation: r`The x-intercept is 3 (set $y = 0$) and the y-intercept is $-5$ (set $x = 0$), so the legs are 3 and 5 and the area is $\frac{1}{2}(3)(5) = 7.5$. Leaving out the $\frac{1}{2}$ gives 15. Adding the legs gives 8, and half of that sum gives 4.`,
      },
      {
        question: r`A 120-dollar gift card buys songs at 1.50 dollars each and movies at 12 dollars each, so $1.5s + 12m = 120$. If the whole card goes on songs, how many songs is that?`,
        options: [r`$80$`, r`$10$`, r`$180$`, r`$8$`],
        correctAnswer: 0,
        explanation: r`All songs means $m = 0$, so $1.5s = 120$ and $s = 80$, the s-intercept. The value 10 is the other intercept, all movies. Multiplying instead of dividing gives 180, and 8 divides the movie price by the song price.`,
      },
      {
        question: r`A graph crosses the horizontal axis at 6 and the vertical axis at $-4$. Which equation matches it?`,
        options: [r`$3x - 2y = 12$`, r`$2x + 3y = 12$`, r`$2x - 3y = 12$`, r`$4x - 6y = 12$`],
        correctAnswer: 2,
        explanation: r`For $2x - 3y = 12$: $y = 0$ gives $x = 6$ and $x = 0$ gives $y = -4$. The line $3x - 2y = 12$ swaps the intercepts, $(4, 0)$ and $(0, -6)$. The line $2x + 3y = 12$ has a positive y-intercept, 4, and $4x - 6y = 12$ crosses at $(3, 0)$ and $(0, -2)$.`,
      },
      {
        question: r`A line with slope $-2$ crosses the x-axis at $(5, 0)$. What is its y-intercept?`,
        options: [r`$-10$`, r`$\frac{5}{2}$`, r`$-\frac{5}{2}$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`The line is $y = -2(x - 5) = -2x + 10$, so at $x = 0$, $y = 10$. Moving 5 left from the x-intercept with slope $-2$ raises $y$ by 10. The value $-10$ loses the sign, and $\frac{5}{2}$ and $-\frac{5}{2}$ divide 5 by the slope instead of multiplying.`,
      },
      {
        question: r`For a positive constant $k$, the line $2x + y = k$ and the two axes form a triangle with area 16. What is the value of $k$?`,
        options: [r`$8$`, r`$4\sqrt{2}$`, r`$16$`, r`$4$`],
        correctAnswer: 0,
        explanation: r`The intercepts are $x = \frac{k}{2}$ and $y = k$, so the area is $\frac{1}{2} \cdot \frac{k}{2} \cdot k = \frac{k^2}{4} = 16$, and $k = 8$. Leaving out the $\frac{1}{2}$ gives $\frac{k^2}{2} = 16$ and $4\sqrt{2}$. Setting $k^2 = 16$ gives 4, and 16 is the area itself.`,
      },
    ],
  },
  [r`How do you describe the graph of $3x - y \ge 6$: solid or dashed, and shaded above or below?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A graph shows a dashed line along $y = 2x + 1$ with the region above the line shaded. Which inequality, written in standard form, does the graph show?`,
        options: [r`$2x - y > -1$`, r`$2x - y \le -1$`, r`$2x - y < -1$`, r`$2x - y \ge -1$`],
        correctAnswer: 2,
        explanation: r`Solve each for $y$, reversing the symbol when dividing by $-1$: $2x - y < -1$ becomes $y > 2x + 1$, dashed and above. The $>$ version becomes $y < 2x + 1$, shaded below. The $\le$ and $\ge$ versions need a solid line.`,
      },
      {
        question: r`A student graphs $-3y > 6x - 9$ as a dashed line along $y = -2x + 3$ with the region above it shaded. What should the student change?`,
        options: [r`The region should be below the line`, r`The boundary line should be solid`, r`The slope should be $2$, not $-2$`, r`The y-intercept should be $-3$`],
        correctAnswer: 0,
        explanation: r`Dividing by $-3$ reverses the symbol: $y < -2x + 3$, so the line is right and dashed, but the shading belongs below it. A solid line would need $\le$ or $\ge$. The slope $-2$ and the intercept 3 are both correct.`,
      },
    ],
  },
  [r`Does $(3, 2)$ satisfy both $y > x - 1$ and $y \le -x + 5$? How do you test a point against a region?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A sprinkler waters every spot $(x, y)$ of a lawn grid where $y \ge -x + 4$. Which of these spots stays dry?`,
        options: [r`$(2, 2)$`, r`$(5, 0)$`, r`$(0, 4)$`, r`$(1, 2)$`],
        correctAnswer: 3,
        explanation: r`For $(1, 2)$: $2 \ge -1 + 4 = 3$ is false, so it is not a solution. The points $(2, 2)$ and $(0, 4)$ lie on the solid boundary ($2 \ge 2$ and $4 \ge 4$), which $\ge$ includes, and $(5, 0)$ gives $0 \ge -1$, which is true.`,
      },
      {
        question: r`For which values of $k$ does the point $(k, 3)$ lie in the region $y > 2x - 5$?`,
        options: [r`$k < 4$`, r`$k > 4$`, r`$k \le 4$`, r`$k < -1$`],
        correctAnswer: 0,
        explanation: r`Substitute: $3 > 2k - 5$, so $8 > 2k$ and $k < 4$. At $k = 4$ the point is on the dashed boundary, so $k \le 4$ includes one point too many. Flipping the symbol gives $k > 4$, and $k < -1$ subtracts 5 instead of adding it.`,
      },
      {
        question: r`A trip needs $x$ adult drivers and $y$ students, with $x + y \le 20$ and $y \ge 2x$. Which pair $(x, y)$ meets both conditions?`,
        options: [r`$(7, 13)$`, r`$(5, 16)$`, r`$(6, 13)$`, r`$(3, 5)$`],
        correctAnswer: 2,
        explanation: r`For $(6, 13)$: $19 \le 20$ and $13 \ge 12$, both true. The pair $(7, 13)$ sits on the first boundary, $20 \le 20$, but fails $13 \ge 14$. The pair $(5, 16)$ gives $21 \le 20$, false, and $(3, 5)$ gives $5 \ge 6$, false.`,
      },
      {
        question: r`A drone may fly only where $y < \frac{1}{2}x + 3$ and $y > -x$ both hold on a map grid. Which location is allowed?`,
        options: [r`$(2, 4)$`, r`$(-2, 1)$`, r`$(4, -4)$`, r`$(0, 1)$`],
        correctAnswer: 3,
        explanation: r`For $(0, 1)$: $1 < 3$ and $1 > 0$, both true. The point $(2, 4)$ gives $4 < 4$, false, because it is on a dashed boundary, and $(4, -4)$ gives $-4 > -4$, false for the same reason. The point $(-2, 1)$ passes the first test but gives $1 > 2$, false.`,
      },
      {
        question: r`How many of the points $(0, 0)$, $(1, 3)$, $(2, -1)$ and $(-1, 4)$ satisfy $y \le 2x + 1$?`,
        options: [r`$1$`, r`$2$`, r`$3$`, r`$4$`],
        correctAnswer: 2,
        explanation: r`Substitute each: $0 \le 1$ true, $3 \le 3$ true (on the solid boundary), $-1 \le 5$ true, and $4 \le -1$ false, so 3 points work. Counting only 2 leaves out the boundary point, which $\le$ includes. Counting all 4 misses that $(-1, 4)$ fails.`,
      },
      {
        question: r`The point $(3, -1)$ is a solution of which of the following inequalities?`,
        options: [r`$y > 2x - 7$`, r`$y \ge 2x - 7$`, r`$y < -x + 2$`, r`$y > x - 3$`],
        correctAnswer: 1,
        explanation: r`For $y \ge 2x - 7$: $-1 \ge -1$ is true, because the point is on the boundary and $\ge$ includes it. The strict $y > 2x - 7$ gives $-1 > -1$, false, and $y < -x + 2$ gives $-1 < -1$, also false on a dashed boundary. $y > x - 3$ gives $-1 > 0$, false.`,
      },
    ],
  },
  [r`A plumber's bill is $C = 65h + 40$, where $C$ is the cost in dollars and $h$ is the number of hours. What do 65 and 40 mean?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A caterer charges 18 dollars per guest plus a 150-dollar delivery fee. Which equation gives the total charge $C$, in dollars, for $g$ guests?`,
        options: [r`$C = 150g + 18$`, r`$C = 18g + 150$`, r`$C = 168g$`, r`$C = 18(g + 150)$`],
        correctAnswer: 1,
        explanation: r`The per-guest rate is the slope, so it multiplies $g$, and the one-time fee is the starting value, the constant: $C = 18g + 150$. The equation $C = 150g + 18$ swaps the two meanings. $C = 168g$ charges the fee once per guest, and $C = 18(g + 150)$ multiplies the fee by 18 as well.`,
      },
      {
        question: r`A graph shows a driver's distance from home, in miles, against hours driven. The line passes through $(0, 4)$ and $(2, 124)$. What does the slope represent?`,
        options: [r`The starting distance, 4 miles`, r`The total distance, 124 miles`, r`The speed, 60 miles per hour`, r`The speed, 62 miles per hour`],
        correctAnswer: 2,
        explanation: r`The slope is a rate: $\frac{124 - 4}{2 - 0} = 60$ miles per hour, the change in distance for each hour. The 4 miles is the y-intercept, the starting value. 124 miles is a single reading, and 62 divides that reading by 2 without first subtracting the starting distance.`,
      },
    ],
  },
  [r`A candle is 20 cm tall after burning 2 hours and 11 cm tall after 5 hours, at a constant rate. How tall was it when lit, and when is it gone?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A phone's battery drains at a constant rate: 80 percent after 2 hours of use and 50 percent after 5 hours. Which equation gives the charge $P$ after $t$ hours?`,
        options: [r`$P = 100 - 10t$`, r`$P = 80 - 10t$`, r`$P = 100 + 10t$`, r`$P = 60 - 10t$`],
        correctAnswer: 0,
        explanation: r`The slope is $\frac{50 - 80}{5 - 2} = -10$ percent per hour, so backing up 2 hours from 80 gives $80 + 20 = 100$ at $t = 0$: $P = 100 - 10t$. Using 80 as the start treats a later reading as the starting value. $P = 100 + 10t$ loses the sign, and 60 backs up in the wrong direction.`,
      },
      {
        question: r`A snow-cone stand uses ice at a constant rate. It has 34 pounds at 9 a.m. and 22 pounds at noon. How many hours after 9 a.m. will the ice run out?`,
        options: [r`$5.5$`, r`$11.5$`, r`$3$`, r`$8.5$`],
        correctAnswer: 3,
        explanation: r`The rate is $\frac{34 - 22}{3} = 4$ pounds per hour, so the 34 pounds at 9 a.m. last $\frac{34}{4} = 8.5$ hours. The value 5.5 is $\frac{22}{4}$, which counts from noon, not 9 a.m. Adding the 3 hours to 8.5 gives 11.5, and 3 is just the time between the two readings.`,
      },
      {
        question: r`A tree grows at a constant rate. It is 14 feet tall at age 4 years and 23 feet tall at age 10 years. How tall was it when planted, at age 0?`,
        options: [r`$14$`, r`$8$`, r`$1.5$`, r`$20$`],
        correctAnswer: 1,
        explanation: r`The rate is $\frac{23 - 14}{10 - 4} = 1.5$ feet per year, so 4 years earlier the tree was $4 \times 1.5 = 6$ feet shorter: $14 - 6 = 8$ feet. The value 14 is a later reading, not the start, and 1.5 is the rate. Adding the 6 feet instead of subtracting gives 20.`,
      },
      {
        question: r`The temperature falls at a steady rate from 68 degrees at 2 p.m. to 56 degrees at 6 p.m. If it keeps falling at that rate, what will it be at 9 p.m.?`,
        options: [r`$47$`, r`$50$`, r`$53$`, r`$65$`],
        correctAnswer: 0,
        explanation: r`The rate is $\frac{56 - 68}{4} = -3$ degrees per hour, and 9 p.m. is 3 hours after 6 p.m., so the temperature is $56 - 9 = 47$. Dividing the 12-degree drop by 6 instead of 4 gives a rate of 2 and the value 50. The value 53 applies only one hour of change, and 65 adds the change.`,
      },
      {
        question: r`On a road trip, a car has 14 gallons of gas after 30 miles and 11 gallons after 120 miles, using gas at a constant rate. How many gallons did it have at the start?`,
        options: [r`$13$`, r`$17$`, r`$15$`, r`$14$`],
        correctAnswer: 2,
        explanation: r`The rate is $\frac{11 - 14}{120 - 30} = -\frac{1}{30}$ gallon per mile, so over the first 30 miles the car used 1 gallon and started with $14 + 1 = 15$. The value 14 is the reading at 30 miles, not the start, and 13 subtracts the gallon. Adding the whole 3-gallon drop gives 17.`,
      },
      {
        question: r`An ice sculpture melts at a constant rate. It weighs 50 kilograms 2 hours after it is set out and 38 kilograms after 6 hours. After how many hours will it weigh 20 kilograms?`,
        options: [r`$6$`, r`$12$`, r`$10$`, r`$15$`],
        correctAnswer: 1,
        explanation: r`The rate is $\frac{38 - 50}{6 - 2} = -3$ kilograms per hour. From 38 kilograms at hour 6, losing 18 more takes 6 hours, so it weighs 20 kilograms at hour 12. The value 6 counts only from hour 6, and 10 treats 50 kilograms as the weight at hour 0. Dividing the 12-kilogram drop by 6 gives a rate of 2 and the value 15.`,
      },
    ],
  },
}
