import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-lines-coordinate-plane-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`The point $(a, b)$ is in Quadrant II. In which quadrant is $(b, a)$, and how do you tell the quadrants apart?`]: {
    question: r`Both coordinates of point $P$ are negative. Point $Q$ is made by swapping the two coordinates of $P$ and then changing the sign of the new second coordinate. Which quadrant contains $Q$?`,
    options: [r`Quadrant I`, r`Quadrant III`, r`Quadrant II`, r`Quadrant IV`],
    correctAnswer: 2,
    explanation: r`Try $P = (-3, -1)$: swapping gives $(-1, -3)$, and changing the sign of the second coordinate gives $Q = (-1, 3)$, with signs $(-, +)$: Quadrant II. Quadrant III skips the sign change, Quadrant I changes both signs, and Quadrant IV changes the sign of the first coordinate instead of the second.`,
  },
  [r`What is the distance between $(-3, 4)$ and $(5, -2)$, and what are the traps?`]: {
    question: r`On a map grid where 1 unit is 1 kilometer, a drone flies in a straight line from $(-5, -1)$ to $(3, 14)$. How many kilometers long is the flight?`,
    options: [r`$17$`, r`$\sqrt{229}$`, r`$23$`, r`$289$`],
    correctAnswer: 0,
    explanation: r`The legs are $3 - (-5) = 8$ and $14 - (-1) = 15$, so the distance is $\sqrt{64 + 225} = \sqrt{289} = 17$, an 8-15-17 triangle. Adding the legs gives 23, and stopping before the square root gives 289. Writing the horizontal leg as $3 - 5 = -2$ gives $\sqrt{4 + 225} = \sqrt{229}$.`,
  },
  [r`The points $(2, 1)$ and $(k, 13)$ are 13 units apart, and $k > 2$. How do you find $k$ quickly?`]: {
    question: r`A lawn sprinkler at $(3, -2)$ on a yard grid sprays exactly 15 feet. A stake at $(w, 10)$ stands right at the edge of the spray, with $w < 3$. What is $w$?`,
    options: [r`$12$`, r`$-12$`, r`$6$`, r`$-6$`],
    correctAnswer: 3,
    explanation: r`The vertical leg is $10 - (-2) = 12$ and the hypotenuse is 15, so the horizontal leg is 9 (a 9-12-15 triangle, three times 3-4-5). Since $w < 3$, move left: $w = 3 - 9 = -6$. Moving right gives 12, which breaks $w < 3$; subtracting the whole distance, $3 - 15$, gives $-12$; and 6 is $9 - 3$.`,
  },
  [r`What is the midpoint of the segment from $(-4, 7)$ to $(10, -1)$, and what is the trap?`]: {
    question: r`Two cell towers sit at $(-7, 4)$ and $(13, -10)$ on a coordinate grid. A relay antenna goes exactly halfway between them. Where is the antenna?`,
    options: [r`$(10, -7)$`, r`$(3, -3)$`, r`$(6, -6)$`, r`$(-3, 3)$`],
    correctAnswer: 1,
    explanation: r`Average each coordinate: $\frac{-7 + 13}{2} = 3$ and $\frac{4 + (-10)}{2} = -3$, so the antenna is at $(3, -3)$. Halving the differences instead of the sums gives $(10, -7)$, and adding without dividing by 2 gives $(6, -6)$. The point $(-3, 3)$ has both signs reversed.`,
  },
  [r`$M(2, -3)$ is the midpoint of $\overline{AB}$, and $A$ is $(-5, 1)$. How do you find $B$?`]: {
    question: r`A zip line has one anchor at $(-2, 6)$ on a site grid, and its halfway marker is at $(4, 1)$. At what point is the other anchor?`,
    options: [r`$(1, 3.5)$`, r`$(6, -5)$`, r`$(10, -4)$`, r`$(-8, 11)$`],
    correctAnswer: 2,
    explanation: r`From the anchor to the marker, $x$ rises by 6 and $y$ falls by 5. The same step again from the marker gives $(4 + 6, 1 - 5) = (10, -4)$. Averaging the anchor and the marker gives $(1, 3.5)$, a point between them; $(6, -5)$ is the step itself; and $(-8, 11)$ steps the wrong way from the first anchor.`,
  },
  [r`What is the slope of the line through $(-2, 7)$ and $(4, -5)$, and which way up does the fraction go?`]: {
    question: r`A ski trail drawn on a grid runs straight from $(-4, -6)$ to $(8, 3)$. What is the slope of the trail on the grid?`,
    options: [r`$\frac{4}{3}$`, r`$-\frac{3}{4}$`, r`$-\frac{1}{4}$`, r`$\frac{3}{4}$`],
    correctAnswer: 3,
    explanation: r`$m = \frac{3 - (-6)}{8 - (-4)} = \frac{9}{12} = \frac{3}{4}$. Putting the run over the rise gives $\frac{4}{3}$. Taking the points in different orders on top and bottom, $\frac{3 - (-6)}{-4 - 8}$, gives $-\frac{3}{4}$, and computing the rise as $3 - 6$ gives $-\frac{1}{4}$.`,
  },
  [r`What is the slope of the line $3x - 4y = 20$, and what is the trap?`]: {
    question: r`A student must rewrite $8x - 2y = 5$ before reading off its slope. What slope should the student find?`,
    options: [r`$4$`, r`$8$`, r`$-4$`, r`$\frac{1}{4}$`],
    correctAnswer: 0,
    explanation: r`Solve for $y$: $-2y = -8x + 5$, so $y = 4x - \frac{5}{2}$ and the slope is 4 (or $-\frac{A}{B} = -\frac{8}{-2} = 4$). The value 8 reads the coefficient of $x$ before $y$ stands alone. The value $-4$ loses a sign when dividing by $-2$, and $\frac{1}{4}$ divides the coefficients the wrong way.`,
  },
  [r`The line through $(1, k)$ and $(5, 3)$ has slope $-2$. How do you find $k$?`]: {
    question: r`A wheelchair ramp on a design grid rises 2 units for every 5 units across. It starts at $(-4, 1)$ and ends at $(6, r)$. Find $r$.`,
    options: [r`$4$`, r`$5$`, r`$26$`, r`$-3$`],
    correctAnswer: 1,
    explanation: r`The run is $6 - (-4) = 10$, so the rise is $\frac{2}{5}(10) = 4$ and $r = 1 + 4 = 5$. Check: $\frac{5 - 1}{10} = \frac{2}{5}$. The value 4 is the rise rather than the coordinate, $-3$ subtracts the rise, and 26 uses the slope upside down ($\frac{5}{2} \cdot 10 = 25$).`,
  },
  [r`How do you write the equation of the line through $(-1, 6)$ and $(3, -2)$?`]: {
    question: r`A delivery route is the straight line through $(-2, 1)$ and $(4, 10)$ on a city grid. Which equation describes the route?`,
    options: [r`$y = \frac{3}{2}x - 2$`, r`$y = \frac{2}{3}x + \frac{7}{3}$`, r`$y = -\frac{3}{2}x - 2$`, r`$y = \frac{3}{2}x + 4$`],
    correctAnswer: 3,
    explanation: r`The slope is $\frac{10 - 1}{4 - (-2)} = \frac{9}{6} = \frac{3}{2}$, and point-slope form gives $y - 1 = \frac{3}{2}(x + 2)$, so $y = \frac{3}{2}x + 4$; check: $\frac{3}{2}(4) + 4 = 10$. Writing $x - 2$ instead of $x + 2$ gives $y = \frac{3}{2}x - 2$. The slope $\frac{2}{3}$ is run over rise, and $-\frac{3}{2}$ loses the sign of the run.`,
  },
  [r`A line is perpendicular to $2x + 3y = 9$. What is its slope, and how do you tell whether two sides of a figure meet at a right angle?`]: {
    question: r`Triangle $ABC$ has $A(1, 1)$, $B(5, 3)$ and $C(k, 7)$, and the angle at $B$ is a right angle. What is the value of $k$?`,
    options: [r`$13$`, r`$7$`, r`$3$`, r`$-3$`],
    correctAnswer: 2,
    explanation: r`Side $AB$ has slope $\frac{2}{4} = \frac{1}{2}$, so side $BC$ needs slope $-2$ for the product to be $-1$: $\frac{7 - 3}{k - 5} = -2$ gives $k - 5 = -2$ and $k = 3$. Using the same slope $\frac{1}{2}$ (parallel) gives 13, only flipping to 2 gives 7, and only changing the sign to $-\frac{1}{2}$ gives $-3$.`,
  },
  [r`How do you find the perpendicular bisector of the segment from $(0, 2)$ to $(4, 10)$?`]: {
    question: r`Two schools sit at $(-1, 4)$ and $(3, -4)$ on a town grid. A new road is the perpendicular bisector of the segment joining them. Which equation describes the road?`,
    options: [r`$y = \frac{1}{2}x - \frac{1}{2}$`, r`$y = \frac{1}{2}x + \frac{9}{2}$`, r`$y = -2x + 2$`, r`$y = -\frac{1}{2}x + \frac{1}{2}$`],
    correctAnswer: 0,
    explanation: r`The midpoint is $(1, 0)$ and the segment's slope is $\frac{-8}{4} = -2$, so the road has slope $\frac{1}{2}$ through $(1, 0)$: $y = \frac{1}{2}x - \frac{1}{2}$. Running that slope through the endpoint $(-1, 4)$ gives the intercept $\frac{9}{2}$. Keeping the segment's slope $-2$ gives a line along the segment, and $-\frac{1}{2}$ flips without changing the sign.`,
  },
  [r`What are the intercepts of $5x - 2y = 20$, and what is the area of the triangle the line forms with the axes?`]: {
    question: r`A bakery sells muffins for 3 dollars and pies for 12 dollars and wants sales of exactly 360 dollars, so $3m + 12p = 360$. Graphed with $m$ on the horizontal axis, what does the vertical-axis intercept mean?`,
    options: [
      r`Selling 120 pies and no muffins meets the goal`,
      r`Selling 30 pies and no muffins meets the goal`,
      r`Selling 120 muffins and no pies meets the goal`,
      r`Selling 30 muffins and no pies meets the goal`,
    ],
    correctAnswer: 1,
    explanation: r`The vertical-axis intercept has $m = 0$, so $12p = 360$ and $p = 30$: 30 pies alone reach the goal. Selling 120 muffins and no pies is the horizontal-axis intercept, true but not the one asked for. Pairing 120 with pies divides by the wrong price, and 30 muffins attaches the pie count to muffins.`,
  },
  [r`How do you describe the graph of $3x - y \ge 6$: solid or dashed, and shaded above or below?`]: {
    question: r`Before sketching $6 - 2y \le 4x$, a student solves for $y$. What should the finished sketch look like?`,
    options: [
      r`Dashed boundary line, shaded above it`,
      r`Solid boundary line, shaded below it`,
      r`Dashed boundary line, shaded below it`,
      r`Solid boundary line, shaded above it`,
    ],
    correctAnswer: 3,
    explanation: r`Solve for $y$: $-2y \le 4x - 6$, and dividing by $-2$ reverses the symbol, so $y \ge -2x + 3$. The $\ge$ makes the boundary solid and the region above it. Shading below comes from forgetting to reverse the symbol, and a dashed line would need a strict $<$ or $>$.`,
  },
  [r`Does $(3, 2)$ satisfy both $y > x - 1$ and $y \le -x + 5$? How do you test a point against a region?`]: {
    question: r`Which ordered pair satisfies the system $y \le 3 - x$ and $y > 2x - 6$?`,
    options: [r`$(2, 1)$`, r`$(3, 0)$`, r`$(0, 4)$`, r`$(4, -2)$`],
    correctAnswer: 0,
    explanation: r`For $(2, 1)$: $1 \le 1$ is true (it lies on the solid boundary, which counts) and $1 > -2$ is true. The pair $(3, 0)$ gives $0 > 0$, false, because it sits on the dashed boundary. The pair $(0, 4)$ fails $4 \le 3$, and $(4, -2)$ fails $-2 > 2$.`,
  },
  [r`A plumber's bill is $C = 65h + 40$, where $C$ is the cost in dollars and $h$ is the number of hours. What do 65 and 40 mean?`]: {
    question: r`An elevator's height $H$, in meters, $t$ seconds after it starts moving is modeled by $H = 84 - 3t$. Which statement correctly interprets the model?`,
    options: [
      r`The elevator descends 84 meters each second`,
      r`The elevator starts 3 meters above the ground`,
      r`The elevator descends 3 meters each second`,
      r`The elevator descends 81 meters in 1 second`,
    ],
    correctAnswer: 2,
    explanation: r`The number multiplying $t$ is the slope, a rate: $-3$ means the height falls 3 meters each second. The 84 is the starting height at $t = 0$, so calling 84 a per-second rate or 3 a starting height swaps the two meanings. After 1 second the elevator is at 81 meters, having descended only 3.`,
  },
  [r`A candle is 20 cm tall after burning 2 hours and 11 cm tall after 5 hours, at a constant rate. How tall was it when lit, and when is it gone?`]: {
    question: r`A phone plan's total cost grows linearly with months of service: 145 dollars after 3 months and 270 dollars after 8 months. What was the one-time activation fee, in dollars?`,
    options: [r`$25$`, r`$70$`, r`$120$`, r`$220$`],
    correctAnswer: 1,
    explanation: r`The rate is $\frac{270 - 145}{8 - 3} = 25$ dollars per month, so backing up 3 months from 145 gives $145 - 75 = 70$ dollars at month 0. The value 25 is the monthly rate, 120 backs up only one month, and 220 adds the 75 instead of subtracting it.`,
  },
}
