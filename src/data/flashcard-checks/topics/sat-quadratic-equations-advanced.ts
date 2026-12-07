import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-quadratic-equations-advanced`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Line tangent to a parabola, unknown constant in the equation`]: {
    question: r`In the $xy$-plane, the line $y = 2x + k$ is tangent to the parabola $y = x^{2} - 4x + 3$, where $k$ is a constant. What is the value of $k$?`,
    options: [r`$-6$`, r`$-1$`, r`$3$`, r`$6$`],
    correctAnswer: 0,
    explanation: r`Setting the expressions equal gives $x^{2} - 6x + (3 - k) = 0$, and tangency needs $36 - 4(3 - k) = 0$, so $k = -6$. The value $6$ comes from a sign slip on $-4(3 - k)$, $-1$ comes from leaving the line's $2x$ out of the middle coefficient, and $3$ is the $x$-value of the point of tangency, not the constant.`,
  },
  [r`Equation with an unknown constant has exactly one real solution, and the question asks for THAT SOLUTION`]: {
    question: r`In the $xy$-plane, the graph of $y = 4x^{2} - kx + 25$ touches the $x$-axis at exactly one point, and $k$ is positive. What is the $x$-coordinate of that point?`,
    options: [r`$-\frac{5}{2}$`, r`$\frac{5}{2}$`, r`$5$`, r`$20$`],
    correctAnswer: 1,
    explanation: r`One point on the $x$-axis means $4x^{2} - kx + 25 = 0$ has one solution. A zero discriminant gives $k^{2} = 400$, so $k = 20$, and the repeated solution is $x = \frac{k}{2 \cdot 4} = \frac{20}{8} = \frac{5}{2}$. The value $20$ is the constant $k$, which is only the intermediate step. The value $5$ divides by $a$ instead of $2a$, and $-\frac{5}{2}$ misses that the middle coefficient is $-k$.`,
  },
  [r`Equation has NO real solutions: least (or greatest) integer value of the constant`]: {
    question: r`In the $xy$-plane, the graph of $y = -3x^{2} + 6x + c$ never touches or crosses the $x$-axis, and $c$ is an integer. What is the greatest possible value of $c$?`,
    options: [r`$-10$`, r`$-9$`, r`$-4$`, r`$-3$`],
    correctAnswer: 2,
    explanation: r`Never meeting the $x$-axis means no real solutions, which needs $36 - 4(-3)c < 0$, so $36 + 12c < 0$ and $c < -3$; the greatest integer that works is $-4$. The value $-3$ is the boundary, which makes the discriminant zero, so the graph touches the axis once. The values $-9$ and $-10$ come from leaving the size of the leading coefficient out of $4ac$, which gives $c < -9$.`,
  },
  [r`Counting integer parameter values for which a quadratic has no real solutions`]: {
    question: r`In the $xy$-plane, the parabola $y = 2x^{2} + kx + 8$ lies entirely above the $x$-axis, and $k$ is an integer. How many different values can $k$ have?`,
    options: [r`$15$`, r`$7$`, r`$8$`, r`$17$`],
    correctAnswer: 0,
    explanation: r`Staying above the axis means $2x^{2} + kx + 8 = 0$ has no real solutions, so $k^{2} - 64 < 0$, which gives $-8 < k < 8$, and the integers from $-7$ to $7$ number $15$. Counting $17$ includes $k = 8$ and $k = -8$, which give a zero discriminant, so the parabola touches the axis. Counting $7$ uses only the positive values, and $8$ uses only $0$ through $7$.`,
  },
  [r`A horizontal line (constant height) meets a parabola at exactly one point`]: {
    question: r`Water from a ground-level fountain nozzle follows the path $y = -2x^{2} + 12x$, where $x$ is the horizontal distance from the nozzle and $y$ is the height, both in feet. A horizontal bar at a height of $k$ feet, with $k > 0$, touches the water's path at exactly one point. What is the horizontal distance, in feet, from the nozzle to that point?`,
    options: [r`$3$`, r`$6$`, r`$12$`, r`$18$`],
    correctAnswer: 0,
    explanation: r`A horizontal line that meets a parabola once touches it at the vertex, so $x = -\frac{12}{2(-2)} = 3$. The value $18$ is the height $k$ of the bar, which is the vertex's $y$-value and not the distance asked for. The value $6$ divides by $a$ instead of $2a$ (it is where the water lands), and $12$ is just the coefficient of $x$.`,
  },
  [r`Question asks for max height but the time of the max is among the choices`]: {
    question: r`A flare is fired from the deck of a boat. Its height above the water, in meters, $t$ seconds after firing is $h(t) = -5t^{2} + 30t + 2$. What is the maximum height, in meters, that the flare reaches?`,
    options: [r`$47$`, r`$3$`, r`$45$`, r`$92$`],
    correctAnswer: 0,
    explanation: r`The peak is at $t = -\frac{30}{2(-5)} = 3$ seconds, and $h(3) = -45 + 90 + 2 = 47$ meters. The value $3$ is the time of the peak, not a height. The value $45$ leaves out the starting height of $2$, and $92$ leaves out the $-5t^{2}$ term when substituting.`,
  },
  [r`Revenue model given in words: each price increase loses customers`]: {
    question: r`A car wash charges $10$ dollars per wash and serves $120$ customers per day. For each $1$ dollar increase in the price, it would lose $6$ customers per day. At the price that gives the greatest daily revenue, how many customers per day does the car wash serve?`,
    options: [r`$5$`, r`$15$`, r`$90$`, r`$1{,}350$`],
    correctAnswer: 2,
    explanation: r`With $n$ increases, revenue is $(10 + n)(120 - 6n)$, which is zero at $n = -10$ and $n = 20$, so the maximum is at $n = 5$ and the customer count is $120 - 6(5) = 90$. The value $5$ is the number of increases, $15$ is the price in dollars, and $1{,}350$ is the revenue in dollars; none of them is the number of customers.`,
  },
  [r`Vertex lands at a non-integer but the input must be a whole number`]: {
    question: r`A baker's profit, in dollars, from baking $n$ trays of rolls in a morning is $P(n) = -4n^{2} + 30n + 10$. Only a whole number of trays can be baked. What is the greatest possible profit, in dollars?`,
    options: [r`$4$`, r`$64$`, r`$66.25$`, r`$66$`],
    correctAnswer: 3,
    explanation: r`The vertex is at $n = \frac{30}{8} = 3.75$, so test both neighbors: $P(3) = 64$ and $P(4) = 66$, and the greatest profit is $66$ dollars. The value $66.25$ is the profit at $n = 3.75$, which is not a whole number of trays. The value $64$ comes from dropping to $3$ trays, and $4$ is the number of trays, not the profit.`,
  },
  [r`Quadratic given in factored form like $-3(x - 1)(x - 9)$, asked to maximize`]: {
    question: r`The function $f$ is defined by $f(x) = 3(x + 2)(12 - x)$. What is the maximum value of $f(x)$?`,
    options: [r`$5$`, r`$72$`, r`$135$`, r`$147$`],
    correctAnswer: 3,
    explanation: r`The zeros are $-2$ and $12$, so the vertex is midway at $x = 5$, and $f(5) = 3(7)(7) = 147$. The value $5$ is the input at the maximum, not the maximum. The value $135$ comes from reading the first zero as $2$ and using $x = 7$, and $72$ is $f(0)$.`,
  },
  [r`Model uses x in hundreds of units (or output in thousands of dollars)`]: {
    question: r`A city models the weekly income of its bike-share program, in thousands of dollars, as $I(x) = -x^{2} + 12x + 4$, where $x$ is the number of stations in tens. What is the greatest possible weekly income, in dollars?`,
    options: [r`$40$`, r`$60$`, r`$4{,}000$`, r`$40{,}000$`],
    correctAnswer: 3,
    explanation: r`The vertex is at $x = 6$, where $I(6) = -36 + 72 + 4 = 40$ thousand dollars, which is $40{,}000$ dollars. The value $40$ is the unconverted output, and $4{,}000$ converts with hundreds instead of thousands. The value $60$ is the number of stations at the maximum.`,
  },
  [r`Maximum height is given but the launch speed $v$ in $h = -16t^{2} + vt + h_0$ is unknown`]: {
    question: r`A diver springs upward off a platform $20$ feet above a pool at $v$ feet per second, so the diver's height above the water, in feet, $t$ seconds later is $h = -16t^{2} + vt + 20$. The highest point of the dive is $36$ feet above the water. How many seconds after leaving the platform does the diver reach the water?`,
    options: [r`$1$`, r`$2$`, r`$2.5$`, r`$32$`],
    correctAnswer: 2,
    explanation: r`The peak height is $20 + \frac{v^{2}}{64} = 36$, so $v = 32$. Then $-16t^{2} + 32t + 20 = 0$ becomes $(2t - 5)(2t + 1) = 0$, and $t = 2.5$ seconds. The value $32$ is the takeoff speed, $1$ is the time of the peak, and $2$ doubles the peak time, which works only when the starting height is zero.`,
  },
  [r`Model gives a cost PER unit (per mile, per item); the question asks for the least cost of a whole job`]: {
    question: r`A machine paints fence panels. At a pressure setting of $p$, the cost per panel, in dollars, is $c(p) = 0.5p^{2} - 6p + 20$. What is the least possible cost, in dollars, of painting $40$ panels at a single pressure setting?`,
    options: [r`$80$`, r`$2$`, r`$6$`, r`$800$`],
    correctAnswer: 0,
    explanation: r`The cost per panel is least at $p = \frac{6}{2(0.5)} = 6$, where $c(6) = 18 - 36 + 20 = 2$ dollars, so $40$ panels cost $40 \times 2 = 80$ dollars. The value $6$ is the best setting and $2$ is the cost of one panel. The value $800$ multiplies the constant term $20$ by $40$ as if it were the cost per panel.`,
  },
  [r`Asked for $\frac{1}{r} + \frac{1}{s}$ where $r$ and $s$ are roots of a quadratic`]: {
    question: r`The function $g(x) = 2x^{2} - 10x + 3$ has two zeros, $r$ and $s$. Which number equals $\frac{1}{r} + \frac{1}{s}$?`,
    options: [r`$-\frac{10}{3}$`, r`$\frac{3}{10}$`, r`$\frac{10}{3}$`, r`$\frac{3}{2}$`],
    correctAnswer: 2,
    explanation: r`The expression equals $\frac{r + s}{rs}$, with sum $\frac{10}{2} = 5$ and product $\frac{3}{2}$, so the value is $5 \div \frac{3}{2} = \frac{10}{3}$. The value $\frac{3}{2}$ is only the product of the zeros. The value $-\frac{10}{3}$ takes the sum as $-5$, and $\frac{3}{10}$ divides the product by the sum.`,
  },
  [r`You need the sum of the SQUARES of a quadratic's two solutions, or the square of their difference, without ever finding them.`]: {
    question: r`In the $xy$-plane, the graph of $y = 2x^{2} - 6x - 5$ crosses the $x$-axis at $x = r$ and at $x = s$. Which number equals $r^{2} + s^{2}$?`,
    options: [r`$4$`, r`$9$`, r`$19$`, r`$14$`],
    correctAnswer: 3,
    explanation: r`The sum is $3$ and the product is $-\frac{5}{2}$, so $r^{2} + s^{2} = (r + s)^{2} - 2rs = 9 + 5 = 14$. The value $9$ is $(r + s)^{2}$ with the $-2rs$ term dropped, and $4$ subtracts $5$ by missing that the product is negative. The value $19$ uses $-4rs$, which gives $(r - s)^{2}$ instead.`,
  },
  [r`Asked for the DIFFERENCE of a quadratic's two solutions, $p - q$`]: {
    question: r`In the $xy$-plane, the parabola $y = 4x^{2} - 4x - 15$ has two $x$-intercepts. How far apart are those two intercepts?`,
    options: [r`$1$`, r`$2$`, r`$4$`, r`$16$`],
    correctAnswer: 2,
    explanation: r`The discriminant is $16 + 240 = 256$, whose square root is $16$, so the intercepts $p$ and $q$ are $p - q = \frac{16}{4} = 4$ apart. The value $1$ is the sum of the intercepts from $-\frac{b}{a}$. The value $2$ divides by $2a$ and is only the distance from one intercept to the axis of symmetry, and $16$ is the square root with no division at all.`,
  },
  [r`A projectile is at the same height at two different times; the question asks for the SUM of those times`]: {
    question: r`A stone is launched from a cliff edge, and its height above the sea, in meters, $t$ seconds after launch is $-5t^{2} + 40t + 3$. There are two times at which the stone is exactly $60$ meters above the sea. What is the sum of those two times, in seconds?`,
    options: [r`$4$`, r`$8$`, r`$11.4$`, r`$16$`],
    correctAnswer: 1,
    explanation: r`Setting the height equal to $60$ gives $-5t^{2} + 40t - 57 = 0$, and the sum of its solutions is $-\frac{40}{-5} = 8$ seconds. The value $4$ is the peak time, which is the average of the two times, and $11.4$ is their product $\frac{57}{5}$. The value $16$ doubles the sum a second time.`,
  },
  [r`Two positive integer roots with a given product and difference`]: {
    question: r`The equation $x^{2} - kx + 48 = 0$, where $k$ is a constant, has two positive integer solutions that differ by $8$. What is the value of $k$?`,
    options: [r`$14$`, r`$16$`, r`$19$`, r`$26$`],
    correctAnswer: 1,
    explanation: r`The solutions multiply to $48$, and the only factor pair that differs by $8$ is $4$ and $12$, so $k$ is their sum, $16$. The other values are sums of the wrong pairs: $14$ from $6$ and $8$, $19$ from $3$ and $16$, and $26$ from $2$ and $24$.`,
  },
  [r`The two solutions of a quadratic are the legs of a right triangle; find the hypotenuse`]: {
    question: r`A carpenter cuts a brace shaped like a right triangle. The two shorter sides of the brace, measured in inches, are the two numbers that satisfy $x^{2} - 17x + 60 = 0$. How long, in inches, is the brace's longest side?`,
    options: [r`$13$`, r`$17$`, r`$30$`, r`$169$`],
    correctAnswer: 0,
    explanation: r`The hypotenuse squared is $r^{2} + s^{2} = (r + s)^{2} - 2rs = 289 - 120 = 169$, so the longest side is $13$ inches. The value $169$ stops before the square root, and $17$ is the sum of the two shorter sides. The value $30$ is half their product, which is the triangle's area.`,
  },
  [r`Fence on three sides, a wall on the fourth, and the area is given`]: {
    question: r`A rectangular dog run is built against a barn wall, using $50$ meters of fencing for the other three sides. The enclosed area is $300$ square meters, and two different runs meet these conditions. In the run whose side along the barn wall is SHORTER, what is the length, in meters, of each side that meets the wall?`,
    options: [r`$10$`, r`$15$`, r`$20$`, r`$30$`],
    correctAnswer: 1,
    explanation: r`With $w$ for each side meeting the wall, $w(50 - 2w) = 300$ gives $w = 10$ or $w = 15$, with wall sides of $30$ and $20$. The shorter wall side, $20$, goes with $w = 15$ meters. The value $10$ belongs to the other run, and $20$ and $30$ are the sides along the wall, not the sides meeting it.`,
  },
  [r`A frame, deck or path of uniform width $x$ surrounds a rectangle, and the total area is given`]: {
    question: r`A rectangular pool measures $6$ meters by $10$ meters. A deck of uniform width surrounds the pool on all four sides, and the total area of the pool together with the deck is $140$ square meters. What is the length, in meters, of the LONGER side of the deck's outer edge?`,
    options: [r`$2$`, r`$10$`, r`$12$`, r`$14$`],
    correctAnswer: 3,
    explanation: r`The equation $(6 + 2x)(10 + 2x) = 140$ simplifies to $x^{2} + 8x - 20 = 0$, so $x = 2$ and the longer outer side is $10 + 2(2) = 14$ meters. The value $2$ is the deck's width, not a side. The value $12$ adds the width at one end only, and $10$ is the shorter outer side.`,
  },
  [r`A rectangle's perimeter AND area are both given`]: {
    question: r`A rectangular rug has a perimeter of $38$ feet and an area of $84$ square feet. What is the length, in feet, of the rug's SHORTER side?`,
    options: [r`$5$`, r`$7$`, r`$12$`, r`$19$`],
    correctAnswer: 1,
    explanation: r`The sides add to $19$ and multiply to $84$, so they are the solutions of $x^{2} - 19x + 84 = 0$, which are $7$ and $12$; the shorter is $7$ feet. The value $12$ is the longer side and $19$ is the half-perimeter. The value $5$ is the square-root term $\sqrt{361 - 336}$ from the quadratic formula.`,
  },
  [r`Right triangle: the hypotenuse is a fixed amount longer than one leg, and the other leg is known`]: {
    question: r`A sail has the shape of a right triangle. Its hypotenuse is $4$ feet longer than one leg, and the other leg is $12$ feet long. What is the area, in square feet, of the sail?`,
    options: [r`$16$`, r`$20$`, r`$48$`, r`$96$`],
    correctAnswer: 3,
    explanation: r`With unknown leg $a$, $a^{2} + 144 = (a + 4)^{2} = a^{2} + 8a + 16$, so $a = 16$ and the area is $\frac{1}{2}(12)(16) = 96$ square feet. The value $16$ is the unknown leg and $20$ is the hypotenuse, both steps on the way. The value $48$ is the perimeter $12 + 16 + 20$.`,
  },
  [r`For how many whole numbers is a quadratic model above (or below) a threshold?`]: {
    question: r`A food truck's daily profit, in dollars, when it offers $n$ menu items is modeled by $P(n) = -2n^{2} + 25n - 17$. For how many whole-number values of $n$ is the daily profit at least $40$ dollars?`,
    options: [r`$5$`, r`$6$`, r`$7$`, r`$8$`],
    correctAnswer: 2,
    explanation: r`The condition becomes $2n^{2} - 25n + 57 \le 0$, or $(n - 3)(2n - 19) \le 0$, so $3 \le n \le 9.5$, and the whole numbers $3$ through $9$ number $9 - 3 + 1 = 7$. Counting $6$ leaves out $n = 3$, where the profit is exactly $40$, or forgets the plus one. Counting $8$ rounds $9.5$ up to $10$, and $5$ makes both errors.`,
  },
}
