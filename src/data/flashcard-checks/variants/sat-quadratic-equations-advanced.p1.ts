import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-quadratic-equations-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Line tangent to a parabola, unknown constant in the equation`]: {
    kind: 'calc',
    more: [
      {
        question: r`In the $xy$-plane, the line $y = -3x + k$ is tangent to the parabola $y = x^{2} + x + 5$, where $k$ is a constant. What is the value of $k$?`,
        options: [r`$-2$`, r`$5$`, r`$1$`, r`$9$`],
        correctAnswer: 2,
        explanation: r`Setting the expressions equal gives $x^{2} + 4x + (5 - k) = 0$, and tangency needs $16 - 4(5 - k) = 0$, so $5 - k = 4$ and $k = 1$. The value $-2$ is the $x$-coordinate of the point of tangency, $9$ comes from a sign slip that makes $5 - k = -4$, and $5$ is just the parabola's constant term.`,
      },
      {
        question: r`The line $y = mx - 4$ is tangent to the parabola $y = x^{2} + 5$ in the $xy$-plane, where $m$ is a positive constant. What is the value of $m$?`,
        options: [r`$6$`, r`$2$`, r`$3$`, r`$36$`],
        correctAnswer: 0,
        explanation: r`Setting them equal gives $x^{2} - mx + 9 = 0$, and a zero discriminant means $m^{2} - 36 = 0$, so $m = 6$. The value $3$ is the $x$-coordinate where the line touches, $36$ is $m^{2}$ before taking the square root, and $2$ comes from combining the constants as $5 - 4 = 1$ in place of $5 + 4 = 9$.`,
      },
      {
        question: r`In the $xy$-plane, the line $y = 7x + 1$ touches the parabola $y = 2x^{2} + 3x + c$ at exactly one point, where $c$ is a constant. What is the value of $c$?`,
        options: [r`$1$`, r`$5$`, r`$8$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`Setting them equal gives $2x^{2} - 4x + (c - 1) = 0$, so $16 - 8(c - 1) = 0$, $c - 1 = 2$, and $c = 3$. Leaving the leading coefficient $2$ out of $4ac$ gives $5$. The value $1$ is the $x$-coordinate of the point of contact and $8$ is its $y$-coordinate.`,
      },
      {
        question: r`The parabola $y = -x^{2} + 6x + 1$ and the line $y = 2x + k$, where $k$ is a constant, have exactly one point in common in the $xy$-plane. What is the value of $k$?`,
        options: [r`$2$`, r`$5$`, r`$3$`, r`$9$`],
        correctAnswer: 1,
        explanation: r`Setting them equal and moving everything to one side gives $x^{2} - 4x + (k - 1) = 0$, so $16 - 4(k - 1) = 0$ and $k = 5$. Writing the constant as $k + 1$ after a dropped sign gives $3$. The value $2$ is the $x$-coordinate of the common point and $9$ is its $y$-coordinate.`,
      },
      {
        question: r`The outline of an arch is modeled by $y = -\frac{1}{2}x^{2} + 4x$, with $x$ and $y$ in meters. A straight support beam lies along the line $y = 2x + k$ and touches the arch at exactly one point. What is the value of the constant $k$?`,
        options: [r`$1$`, r`$2$`, r`$4$`, r`$8$`],
        correctAnswer: 1,
        explanation: r`Setting them equal gives $-\frac{1}{2}x^{2} + 2x - k = 0$, so the discriminant is $4 - 4\left(-\frac{1}{2}\right)(-k) = 4 - 2k$, which is zero when $k = 2$. Dropping the $\frac{1}{2}$ from $4ac$ gives $4 - 4k = 0$ and $k = 1$. Doubling the equation unevenly leads to $16 - 4k = 0$ ($k = 4$) or $16 - 2k = 0$ ($k = 8$).`,
      },
      {
        question: r`In the $xy$-plane, the line $y = 8x - 2$ is tangent to the parabola $y = ax^{2}$, where $a$ is a constant. What is the value of $a$?`,
        options: [r`$-8$`, r`$16$`, r`$32$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`Setting them equal gives $ax^{2} - 8x + 2 = 0$, and tangency needs $64 - 4(a)(2) = 64 - 8a = 0$, so $a = 8$. Leaving the constant $2$ out of $4ac$ gives $64 - 4a = 0$ and $16$, using $2a$ in place of $8a$ gives $32$, and a sign error on the constant gives $64 + 8a = 0$ and $-8$.`,
      },
    ],
  },
  [r`Equation with an unknown constant has exactly one real solution, and the question asks for THAT SOLUTION`]: {
    kind: 'calc',
    more: [
      {
        question: r`The function $f$ is defined by $f(x) = 9x^{2} + kx + 4$, where $k$ is a negative number. The function has a single zero. What is the zero of $f$?`,
        options: [r`$\frac{2}{3}$`, r`$-\frac{2}{3}$`, r`$-12$`, r`$12$`],
        correctAnswer: 0,
        explanation: r`A zero discriminant gives $k^{2} = 144$, and since $k$ is negative, $k = -12$. The repeated solution is $x = -\frac{b}{2a} = \frac{12}{18} = \frac{2}{3}$. The value $-12$ is the constant $k$, not the zero, $12$ is $k$ with the wrong sign, and $-\frac{2}{3}$ comes from using the positive value of $k$.`,
      },
      {
        question: r`For a certain number $c$, the expression $x^{2} - 10x + c$ can be written as a perfect square, $(x - r)^{2}$. For which value of $x$ does the expression equal zero?`,
        options: [r`$-5$`, r`$10$`, r`$5$`, r`$25$`],
        correctAnswer: 2,
        explanation: r`A perfect square has one repeated zero, at $x = -\frac{b}{2a} = \frac{10}{2} = 5$, and finding it does not need $c$ at all. The value $25$ is the number $c$ that makes the discriminant zero, $10$ forgets to divide by $2a$, and $-5$ drops the sign of $b$.`,
      },
      {
        question: r`In the $xy$-plane, the parabola $y = 2x^{2} + 3x + c$ and the line $y = 11x - 5$ meet at just one point, where $c$ is a constant. What is the $x$-coordinate of that point?`,
        options: [r`$-2$`, r`$3$`, r`$4$`, r`$2$`],
        correctAnswer: 3,
        explanation: r`Setting the two equal and writing standard form gives $2x^{2} - 8x + (c + 5) = 0$, so the repeated solution is $x = \frac{8}{2(2)} = 2$. The value $3$ is the constant $c$ found from the zero discriminant, $4$ divides by $a$ in place of $2a$, and $-2$ drops the sign of $b$.`,
      },
      {
        question: r`For a certain number $k$, only one real number $x$ satisfies $x(x + 6) = k$. What is that value of $x$?`,
        options: [r`$-9$`, r`$3$`, r`$-3$`, r`$9$`],
        correctAnswer: 2,
        explanation: r`In standard form the equation is $x^{2} + 6x - k = 0$, so the repeated solution is $x = -\frac{6}{2} = -3$. The value $-9$ is the constant $k$ from the zero discriminant $36 + 4k = 0$, $9$ is that constant with a sign slip, and $3$ drops the negative sign in $-\frac{b}{2a}$.`,
      },
      {
        question: r`In the $xy$-plane, the vertex of the parabola $y = kx^{2} - 12x + 9$ lies on the $x$-axis, where $k$ is a nonzero number. What is the $x$-coordinate of the vertex?`,
        options: [r`$-\frac{3}{2}$`, r`$\frac{3}{2}$`, r`$3$`, r`$4$`],
        correctAnswer: 1,
        explanation: r`A vertex on the $x$-axis means one repeated zero, so $144 - 36k = 0$ and $k = 4$, and then $x = -\frac{b}{2a} = \frac{12}{8} = \frac{3}{2}$. The value $4$ is the constant $k$, the planted intermediate. Dividing $12$ by $a$ in place of $2a$ gives $3$, and dropping the sign of $b$ gives $-\frac{3}{2}$.`,
      },
      {
        question: r`A rectangle has a perimeter of $28$ centimeters and an area of $k$ square centimeters. Only one rectangle fits this description. What is the width, in centimeters, of the rectangle?`,
        options: [r`$7$`, r`$14$`, r`$28$`, r`$49$`],
        correctAnswer: 0,
        explanation: r`A width of $x$ gives a length of $14 - x$, so $x(14 - x) = k$, or $x^{2} - 14x + k = 0$. Only one rectangle means one repeated solution, $x = \frac{14}{2} = 7$. The value $49$ is the area $k$ from the zero discriminant, not the width. The value $14$ is the width plus the length, and $28$ is the perimeter.`,
      },
    ],
  },
  [r`Equation has NO real solutions: least (or greatest) integer value of the constant`]: {
    kind: 'calc',
    more: [
      {
        question: r`In the $xy$-plane, the graph of $y = kx^{2} - 6x + 3$ has no $x$-intercepts, and $k$ is an integer. What is the least possible value of $k$?`,
        options: [r`$4$`, r`$2$`, r`$3$`, r`$10$`],
        correctAnswer: 0,
        explanation: r`No $x$-intercepts means $36 - 12k < 0$, so $k > 3$ and the least integer is $4$. The value $3$ is the boundary, where the discriminant is zero and there is one real solution. The value $10$ leaves the constant $3$ out of $4ac$ ($36 - 4k < 0$), and $2$ steps to the wrong side of the boundary.`,
      },
      {
        question: r`The function $f$ is defined by $f(x) = x^{2} + bx + 9$, where $b$ is an integer, and $f$ has no real zeros. What is the greatest possible value of $b$?`,
        options: [r`$2$`, r`$5$`, r`$3$`, r`$6$`],
        correctAnswer: 1,
        explanation: r`No real zeros means $b^{2} - 36 < 0$, so $-6 < b < 6$ and the greatest integer is $5$. The value $6$ is the boundary, which gives exactly one real zero. Forgetting the factor $4$ gives $b^{2} < 9$, whose boundary is $3$ and whose greatest integer is $2$.`,
      },
      {
        question: r`In the $xy$-plane, the line $y = 2x + k$ and the parabola $y = x^{2} + 4x + 10$ do not intersect, and $k$ is an integer. What is the greatest possible value of $k$?`,
        options: [r`$5$`, r`$9$`, r`$8$`, r`$10$`],
        correctAnswer: 2,
        explanation: r`Setting them equal gives $x^{2} + 2x + (10 - k) = 0$, and no intersection means $4 - 4(10 - k) < 0$, so $k < 9$ and the greatest integer is $8$. The value $9$ is the boundary, where the line is tangent. A sign slip gives $k < 11$ and $10$, and using the parabola's own lowest point ($y = 6$) without the line's slope gives $5$.`,
      },
      {
        question: r`A ball's height above the ground, in meters, $t$ seconds after it is thrown is $h = -5t^{2} + 20t + 1$. The ball never reaches a height of $k$ meters, where $k$ is a positive integer. What is the least possible value of $k$?`,
        options: [r`$2$`, r`$20$`, r`$21$`, r`$22$`],
        correctAnswer: 3,
        explanation: r`The equation $-5t^{2} + 20t + (1 - k) = 0$ has no real solutions when $400 + 20(1 - k) < 0$, so $k > 21$ and the least integer is $22$. The value $21$ is the boundary: it is the maximum height, which the ball does reach once. The value $20$ leaves out the starting height of $1$ meter, and $2$ is the time of the peak.`,
      },
      {
        question: r`In the $xy$-plane, the parabola $y = 2x^{2} + c$ and the line $y = 8x - 3$ have no points in common, and $c$ is an integer. What is the least possible value of $c$?`,
        options: [r`$5$`, r`$9$`, r`$6$`, r`$14$`],
        correctAnswer: 2,
        explanation: r`Setting the two equal gives $2x^{2} - 8x + (c + 3) = 0$, and no common points means $64 - 8(c + 3) < 0$, $c + 3 > 8$, and $c > 5$: the least integer is $6$. The value $5$ is the boundary, where the line is tangent. Forgetting to move the $3$ across gives $9$, and leaving the leading coefficient out of $4ac$ gives $14$.`,
      },
      {
        question: r`The expression $-2x^{2} + bx - 8$ is negative for every real number $x$, and $b$ is an integer. What is the least possible value of $b$?`,
        options: [r`$-8$`, r`$-5$`, r`$7$`, r`$-7$`],
        correctAnswer: 3,
        explanation: r`The graph opens downward, so the expression is always negative exactly when it has no real zeros: $b^{2} - 4(-2)(-8) = b^{2} - 64 < 0$, so $-8 < b < 8$ and the least integer is $-7$. The value $-8$ is the boundary, where the discriminant is zero. The value $7$ is the greatest value, not the least, and $-5$ comes from leaving the coefficient $-2$ out of $4ac$ ($b^{2} < 32$).`,
      },
    ],
  },
  [r`Counting integer parameter values for which a quadratic has no real solutions`]: {
    kind: 'calc',
    more: [
      {
        question: r`The function $f(x) = x^{2} + kx + 9$ is positive for every real number $x$, and $k$ is an integer. How many different values can $k$ have?`,
        options: [r`$11$`, r`$5$`, r`$6$`, r`$13$`],
        correctAnswer: 0,
        explanation: r`The graph opens upward, so $f$ is always positive exactly when it has no real zeros: $k^{2} < 36$, so $-6 < k < 6$: the integers from $-5$ to $5$, which is $11$ values. Counting the endpoints $-6$ and $6$, where $f$ touches zero once, makes $13$. Counting only $1$ to $5$ gives $5$, and counting $0$ to $5$ gives $6$; both forget the negative values.`,
      },
      {
        question: r`For how many integers $k$ does the graph of $y = 4x^{2} + kx + 1$ in the $xy$-plane have no $x$-intercepts?`,
        options: [r`$3$`, r`$7$`, r`$4$`, r`$9$`],
        correctAnswer: 1,
        explanation: r`The discriminant is $k^{2} - 16$, which is negative for $-4 < k < 4$: the integers from $-3$ to $3$, a count of $7$. Including the endpoints $\pm 4$ gives $9$. Counting only $0$ to $3$ gives $4$, and leaving the leading coefficient out of $4ac$ gives $k^{2} < 4$ and only $3$ values.`,
      },
      {
        question: r`In the $xy$-plane, the line $y = kx$ does not intersect the parabola $y = x^{2} + 25$, and $k$ is an integer. How many different values can $k$ have?`,
        options: [r`$9$`, r`$19$`, r`$10$`, r`$21$`],
        correctAnswer: 1,
        explanation: r`Setting them equal gives $x^{2} - kx + 25 = 0$, with no real solutions when $k^{2} < 100$. That is the integers from $-9$ to $9$, a count of $19$. Including $\pm 10$, where the line is tangent, gives $21$. Counting only $1$ to $9$ gives $9$ and counting $0$ to $9$ gives $10$.`,
      },
      {
        question: r`For how many integers $k$ is the expression $x^{2} + (k - 2)x + 1$ never equal to zero for any real number $x$?`,
        options: [r`$3$`, r`$2$`, r`$4$`, r`$5$`],
        correctAnswer: 0,
        explanation: r`Never zero means a negative discriminant: $(k - 2)^{2} < 4$, so $-2 < k - 2 < 2$ and $0 < k < 4$: the values $1$, $2$, and $3$, a count of $3$. Including both endpoints $0$ and $4$ gives $5$, including just one of them gives $4$, and $2$ comes from miscounting the integers strictly inside the interval.`,
      },
      {
        question: r`For how many positive integers $k$ does $x^{2} + kx + 25 = 0$ have no real solutions?`,
        options: [r`$4$`, r`$10$`, r`$19$`, r`$9$`],
        correctAnswer: 3,
        explanation: r`No real solutions means $k^{2} < 100$, and with $k$ positive that is $1$ through $9$: a count of $9$. Including $k = 10$, which gives one real solution, makes $10$. The count $19$ includes zero and the negative values that the question rules out, and $4$ forgets the factor $4$ in $4ac$ ($k^{2} < 25$).`,
      },
      {
        question: r`In the $xy$-plane, the parabola $y = x^{2} - 2kx + 144$ lies entirely above the $x$-axis, and $k$ is an integer. How many different values can $k$ have?`,
        options: [r`$11$`, r`$25$`, r`$23$`, r`$47$`],
        correctAnswer: 2,
        explanation: r`The parabola stays above the axis when $(2k)^{2} - 4(144) < 0$, so $k^{2} < 144$: the integers from $-11$ to $11$, a count of $23$. Including the endpoints $\pm 12$ gives $25$, counting only the positive values gives $11$, and treating the coefficient as $k$ in place of $2k$ ($k^{2} < 576$) gives $47$.`,
      },
    ],
  },
  [r`A horizontal line (constant height) meets a parabola at exactly one point`]: {
    kind: 'calc',
    more: [
      {
        question: r`In the $xy$-plane, the line $y = k$, where $k$ is a constant, intersects the parabola $y = x^{2} - 10x + 31$ at exactly one point. What is the $x$-coordinate of that point?`,
        options: [r`$-5$`, r`$6$`, r`$5$`, r`$31$`],
        correctAnswer: 2,
        explanation: r`A horizontal line meets a parabola once only at the vertex, so $x = -\frac{b}{2a} = \frac{10}{2} = 5$. The value $6$ is $k$, the height of the line, which is the vertex's $y$-value. The value $-5$ drops the sign of $b$ and $31$ is the constant term.`,
      },
      {
        question: r`A ball's height, in feet, $t$ seconds after it is hit is $h = -16t^{2} + 40t + 5$. A wire is stretched horizontally $k$ feet above the ground, higher than the point where the ball is hit, and the ball's path touches the wire at exactly one instant. How many seconds after being hit does the ball touch the wire?`,
        options: [r`$1.25$`, r`$2.5$`, r`$5$`, r`$30$`],
        correctAnswer: 0,
        explanation: r`Touching a horizontal wire exactly once means the ball is at its vertex, so $t = \frac{40}{2(16)} = 1.25$. The value $30$ is the height of the wire, $h(1.25) = -25 + 50 + 5$. Dividing by $a$ in place of $2a$ gives $2.5$, and $5$ is the starting height.`,
      },
      {
        question: r`In the $xy$-plane, the line $y = k$ intersects the parabola $y = 2x^{2} - 8x + 15$ at exactly one point. What is the value of the constant $k$?`,
        options: [r`$2$`, r`$4$`, r`$15$`, r`$7$`],
        correctAnswer: 3,
        explanation: r`The single point must be the vertex, at $x = \frac{8}{4} = 2$, and here the question asks for the line's height: $k = 2(4) - 16 + 15 = 7$. The value $2$ is the $x$-coordinate of the point, not $k$. The value $4$ comes from dividing $8$ by $a$ in place of $2a$, and $15$ is the constant term.`,
      },
      {
        question: r`In the $xy$-plane, the line $y = k$, where $k$ is a constant, and the parabola $y = (x - 2)(x - 10)$ have exactly one point in common. What is the $x$-coordinate of that point?`,
        options: [r`$-16$`, r`$6$`, r`$12$`, r`$20$`],
        correctAnswer: 1,
        explanation: r`The common point is the vertex, which lies midway between the zeros $2$ and $10$, at $x = 6$. The value $-16$ is $k$, the vertex's $y$-value $(4)(-4)$. The value $12$ adds the zeros without halving, and $20$ is the constant term of the expanded form.`,
      },
      {
        question: r`A tunnel's arch is modeled by $y = -\frac{1}{2}x^{2} + 4x$, where $x$ is the horizontal distance, in meters, from the arch's left base and $y$ is the height in meters. A level beam at a height of $k$ meters touches the arch at exactly one point. How far, in meters, is that point horizontally from the left base?`,
        options: [r`$2$`, r`$4$`, r`$8$`, r`$16$`],
        correctAnswer: 1,
        explanation: r`A level beam touches the arch once only at the top, where $x = -\frac{4}{2\left(-\frac{1}{2}\right)} = 4$. The value $8$ is the beam's height $k$ (it is also the full width of the arch). The value $2$ ignores the coefficient $\frac{1}{2}$ and computes $\frac{4}{2}$, and $16$ doubles the width.`,
      },
      {
        question: r`In the $xy$-plane, the line $y = k$ meets the parabola $y = x^{2} + 6x + c$ at exactly one point, where $k$ and $c$ are constants. What is the $x$-coordinate of that point?`,
        options: [r`$-6$`, r`$3$`, r`$9$`, r`$-3$`],
        correctAnswer: 3,
        explanation: r`The one shared point is the vertex, and its $x$-coordinate is $-\frac{b}{2a} = -\frac{6}{2} = -3$ whatever $c$ and $k$ are. The value $3$ drops the negative sign, $-6$ forgets to divide by $2$, and $9$ is the amount $\left(\frac{6}{2}\right)^{2}$ from completing the square, which is not a coordinate.`,
      },
    ],
  },
  [r`Question asks for max height but the time of the max is among the choices`]: {
    kind: 'calc',
    more: [
      {
        question: r`A stone is launched from a ledge. Its height above the ground, in feet, $t$ seconds after launch is $h(t) = -16t^{2} + 48t + 4$. What is the maximum height, in feet, that the stone reaches?`,
        options: [r`$40$`, r`$1.5$`, r`$36$`, r`$76$`],
        correctAnswer: 0,
        explanation: r`The peak is at $t = \frac{48}{32} = 1.5$, and substituting back gives $h = -36 + 72 + 4 = 40$. The value $1.5$ is the time of the peak, not a height. The value $36$ leaves off the starting height of $4$, and $76$ adds $72 + 4$ without subtracting the $16t^{2}$ term.`,
      },
      {
        question: r`A toy rocket's height above a field, in meters, $t$ seconds after launch is $h(t) = -5t^{2} + 20t + 3$. What is the greatest height, in meters, that the rocket reaches?`,
        options: [r`$2$`, r`$20$`, r`$23$`, r`$43$`],
        correctAnswer: 2,
        explanation: r`The peak is at $t = \frac{20}{10} = 2$, and $h(2) = -20 + 40 + 3 = 23$. The value $2$ is the time of the peak in seconds. The value $20$ leaves off the starting height of $3$, and $43$ adds $40 + 3$ without subtracting the $5t^{2}$ term.`,
      },
      {
        question: r`A craft seller's weekly profit, in dollars, from making $x$ candles is $P(x) = -2x^{2} + 40x - 50$. What is the greatest possible weekly profit, in dollars?`,
        options: [r`$10$`, r`$200$`, r`$350$`, r`$150$`],
        correctAnswer: 3,
        explanation: r`The vertex is at $x = \frac{40}{4} = 10$ candles, and $P(10) = -200 + 400 - 50 = 150$. The value $10$ is the number of candles, the intermediate, not the profit. The value $200$ leaves off the $-50$, and $350$ takes $400 - 50$ without the $-2x^{2}$ term.`,
      },
      {
        question: r`A soccer ball is kicked from the ground, and its height, in feet, $t$ seconds later is $h(t) = -16t^{2} + 80t$. What is the ball's maximum height, in feet?`,
        options: [r`$2.5$`, r`$5$`, r`$100$`, r`$200$`],
        correctAnswer: 2,
        explanation: r`The peak is at $t = \frac{80}{32} = 2.5$, and $h(2.5) = -16(6.25) + 200 = -100 + 200 = 100$. The value $2.5$ is the time of the peak and $5$ is the time the ball lands. The value $200$ is $80(2.5)$ alone, without subtracting the $16t^{2}$ term.`,
      },
      {
        question: r`The temperature of a greenhouse, in degrees Celsius, $h$ hours after midnight is modeled by $T(h) = 2h^{2} - 12h + 25$ for $0 \le h \le 6$. What is the lowest temperature, in degrees Celsius, during that time?`,
        options: [r`$-18$`, r`$7$`, r`$3$`, r`$25$`],
        correctAnswer: 1,
        explanation: r`The vertex is at $h = \frac{12}{4} = 3$, and $T(3) = 18 - 36 + 25 = 7$. The value $3$ is the hour at which the low occurs, not the temperature. The value $-18$ leaves off the constant $25$, and $25$ is the temperature at midnight.`,
      },
      {
        question: r`A flare is fired upward from a tower. Its height above the ground, in meters, $t$ seconds later is $h(t) = -5t^{2} + 40t + 15$. How many meters above its firing point is the flare at its highest?`,
        options: [r`$80$`, r`$4$`, r`$15$`, r`$95$`],
        correctAnswer: 0,
        explanation: r`The peak is at $t = \frac{40}{10} = 4$, where $h = -80 + 160 + 15 = 95$ meters above the ground. The firing point is $15$ meters up, so the flare rises $95 - 15 = 80$ meters above it. The value $4$ is the time of the peak, $95$ is measured from the ground, and $15$ is the firing height.`,
      },
    ],
  },
  [r`Revenue model given in words: each price increase loses customers`]: {
    kind: 'calc',
    more: [
      {
        question: r`A food truck sells $200$ tacos per day at $4$ dollars each. For each $0.50$ dollar increase in the price, it would sell $10$ fewer tacos per day. What price per taco, in dollars, gives the greatest daily revenue?`,
        options: [r`$7$`, r`$6$`, r`$140$`, r`$980$`],
        correctAnswer: 0,
        explanation: r`With $n$ increases, revenue is $(4 + 0.5n)(200 - 10n)$, which is zero at $n = -8$ and $n = 20$, so the vertex is at $n = 6$. The price is then $4 + 0.5(6) = 7$ dollars. The value $6$ is the number of increases, $140$ is the number of tacos sold at that price, and $980$ is the revenue itself.`,
      },
      {
        question: r`A tour boat charges $30$ dollars per ticket and carries $100$ passengers per trip. For each $2$ dollar increase in the ticket price, it would carry $4$ fewer passengers. What is the greatest possible revenue per trip, in dollars?`,
        options: [r`$5$`, r`$3{,}200$`, r`$40$`, r`$3{,}000$`],
        correctAnswer: 1,
        explanation: r`With $n$ increases, revenue is $(30 + 2n)(100 - 4n)$, zero at $n = -15$ and $n = 25$, so the vertex is at $n = 5$. That gives a price of $40$ dollars and $80$ passengers, for $40 \times 80 = 3{,}200$ dollars. The value $5$ is the number of increases, $40$ is the best price, and $3{,}000$ is the revenue with no increase.`,
      },
      {
        question: r`A climbing gym charges $20$ dollars per month and has $150$ members. For each $1$ dollar increase in the monthly charge, it would lose $5$ members. By how many dollars should the gym raise its monthly charge to get the greatest monthly revenue?`,
        options: [r`$25$`, r`$125$`, r`$5$`, r`$3{,}125$`],
        correctAnswer: 2,
        explanation: r`With $n$ one-dollar increases, revenue is $(20 + n)(150 - 5n)$, zero at $n = -20$ and $n = 30$, so the vertex is at $n = 5$: raise the charge by $5$ dollars. The value $25$ is the new charge, not the increase. The value $125$ is the number of members left and $3{,}125$ is the revenue.`,
      },
      {
        question: r`A bookstore sells $80$ copies of a novel per week at $30$ dollars each. For each $1$ dollar decrease in the price, it would sell $5$ more copies per week. What price, in dollars, gives the greatest weekly revenue from the novel?`,
        options: [r`$7$`, r`$115$`, r`$37$`, r`$23$`],
        correctAnswer: 3,
        explanation: r`With $n$ decreases, revenue is $(30 - n)(80 + 5n)$, zero at $n = 30$ and $n = -16$, so the vertex is at $n = 7$. The price is $30 - 7 = 23$ dollars. The value $7$ is the number of decreases, $115$ is the number of copies sold at that price, and $37$ adds the $7$ when it should be subtracted.`,
      },
      {
        question: r`A parking garage charges $10$ dollars per day and fills $400$ spaces. For each $1$ dollar increase in the daily charge, $20$ fewer spaces would be filled. How many dollars MORE per day than it takes in now would the garage take in at the charge that gives the greatest daily revenue?`,
        options: [r`$5$`, r`$300$`, r`$500$`, r`$4{,}500$`],
        correctAnswer: 2,
        explanation: r`With $n$ increases, revenue is $(10 + n)(400 - 20n)$, zero at $n = -10$ and $n = 20$, so the vertex is at $n = 5$: $15 \times 300 = 4{,}500$ dollars. The garage takes in $10 \times 400 = 4{,}000$ now, so the gain is $500$. The value $5$ is the number of increases, $300$ is the spaces filled, and $4{,}500$ is the new revenue, not the gain.`,
      },
      {
        question: r`A bakery sells $90$ loaves per day at $6$ dollars each. For each $0.25$ dollar increase in the price, it would sell $3$ fewer loaves per day. At the price that gives the greatest daily revenue, how many loaves per day does the bakery sell?`,
        options: [r`$3$`, r`$9$`, r`$87$`, r`$81$`],
        correctAnswer: 3,
        explanation: r`With $n$ increases, revenue is $(6 + 0.25n)(90 - 3n)$, zero at $n = -24$ and $n = 30$, so the vertex is at $n = 3$. The bakery then sells $90 - 3(3) = 81$ loaves. The value $3$ is the number of increases, $9$ is the number of loaves lost, and $87$ subtracts the $3$ increases without multiplying by the $3$ loaves each one costs.`,
      },
    ],
  },
  [r`Vertex lands at a non-integer but the input must be a whole number`]: {
    kind: 'calc',
    more: [
      {
        question: r`A florist's profit, in dollars, from making $n$ bouquets in a day is $P(n) = -2n^{2} + 14n + 5$. Only a whole number of bouquets can be made. What is the greatest possible profit, in dollars?`,
        options: [r`$29$`, r`$3.5$`, r`$29.5$`, r`$30$`],
        correctAnswer: 0,
        explanation: r`The vertex is at $n = \frac{14}{4} = 3.5$, which is not allowed, so test both neighbors: $P(3) = -18 + 42 + 5 = 29$ and $P(4) = -32 + 56 + 5 = 29$. The greatest attainable profit is $29$. The value $29.5$ is the profit at the unattainable vertex, $30$ rounds that up, and $3.5$ is the vertex input.`,
      },
      {
        question: r`A workshop's daily output, in finished chairs, with $n$ workers on the floor is modeled by $C(n) = -5n^{2} + 32n$. The number of workers must be a whole number. What is the greatest possible daily output, in chairs?`,
        options: [r`$3.2$`, r`$51$`, r`$48$`, r`$51.2$`],
        correctAnswer: 1,
        explanation: r`The vertex is at $n = \frac{32}{10} = 3.2$, so test $n = 3$ and $n = 4$: $C(3) = -45 + 96 = 51$ and $C(4) = -80 + 128 = 48$. The greatest attainable output is $51$. The value $51.2$ is the output at the unattainable vertex, $48$ is the output for the other neighbor, and $3.2$ is the vertex input.`,
      },
      {
        question: r`The cost per shirt, in dollars, of a print run using $n$ presses is $c(n) = 5n^{2} - 42n + 100$, where $n$ must be a whole number. What is the least possible cost per shirt, in dollars?`,
        options: [r`$4.2$`, r`$12$`, r`$11.8$`, r`$15$`],
        correctAnswer: 1,
        explanation: r`The vertex is at $n = \frac{42}{10} = 4.2$, so test $n = 4$ and $n = 5$: $c(4) = 80 - 168 + 100 = 12$ and $c(5) = 125 - 210 + 100 = 15$. The least attainable cost is $12$. The value $11.8$ is the cost at the unattainable vertex, $15$ is the cost for the other neighbor, and $4.2$ is the vertex input.`,
      },
      {
        question: r`A ferry operator's daily revenue, in hundreds of dollars, from running $n$ crossings is $R(n) = -4n^{2} + 38n$. Only a whole number of crossings can be run. How many crossings give the greatest daily revenue?`,
        options: [r`$5$`, r`$4$`, r`$4.75$`, r`$90$`],
        correctAnswer: 0,
        explanation: r`The vertex is at $n = \frac{38}{8} = 4.75$, so test both neighbors: $R(4) = -64 + 152 = 88$ and $R(5) = -100 + 190 = 90$. Five crossings give more. The value $4.75$ is the vertex, which is not a whole number of crossings, $4$ is the neighbor with the smaller revenue, and $90$ is the revenue, not the number of crossings.`,
      },
      {
        question: r`A stall sells $100$ scarves per week at $11$ dollars each. For each $1$ dollar increase in the price, it would sell $5$ fewer scarves per week, and the price can be raised only by a whole number of dollars. What is the greatest possible weekly revenue, in dollars?`,
        options: [r`$4.5$`, r`$1{,}100$`, r`$1{,}201.25$`, r`$1{,}200$`],
        correctAnswer: 3,
        explanation: r`With $n$ increases, revenue is $(11 + n)(100 - 5n)$, zero at $n = -11$ and $n = 20$, so the vertex is at $n = 4.5$. Testing the neighbors gives $15 \times 80 = 1{,}200$ and $16 \times 75 = 1{,}200$. The value $1{,}201.25$ needs a price increase of $4.5$ dollars, which is not allowed, $1{,}100$ is the revenue with no increase, and $4.5$ is the vertex input.`,
      },
      {
        question: r`A sensor records a ball's height only at whole numbers of seconds after launch. The ball's height, in meters, $t$ seconds after launch is $h(t) = -5t^{2} + 23t + 2$. What is the greatest height, in meters, that the sensor records?`,
        options: [r`$2.3$`, r`$26$`, r`$28$`, r`$28.45$`],
        correctAnswer: 2,
        explanation: r`The vertex is at $t = \frac{23}{10} = 2.3$, between two recorded times, so test both: $h(2) = -20 + 46 + 2 = 28$ and $h(3) = -45 + 69 + 2 = 26$. The greatest recorded height is $28$. The value $28.45$ is the true peak, which falls between readings, $26$ is the reading on the other side, and $2.3$ is the time of the peak.`,
      },
    ],
  },
  [r`Quadratic given in factored form like $-3(x - 1)(x - 9)$, asked to maximize`]: {
    kind: 'calc',
    more: [
      {
        question: r`The function $f$ is defined by $f(x) = -2(x - 1)(x - 7)$. What is the maximum value of $f(x)$?`,
        options: [r`$4$`, r`$9$`, r`$18$`, r`$36$`],
        correctAnswer: 2,
        explanation: r`The zeros are $1$ and $7$, so the vertex is midway at $x = 4$, and $f(4) = -2(3)(-3) = 18$. The value $4$ is the input where the maximum occurs, not the maximum. The value $9$ leaves off the factor $2$, and $36$ doubles twice.`,
      },
      {
        question: r`The function $g$ is defined by $g(x) = (x + 3)(x - 9)$. What is the minimum value of $g(x)$?`,
        options: [r`$-36$`, r`$-27$`, r`$3$`, r`$6$`],
        correctAnswer: 0,
        explanation: r`The zeros are $-3$ and $9$, so the vertex is midway at $x = 3$, and $g(3) = (6)(-6) = -36$. The value $3$ is the input where the minimum occurs. The value $-27$ is $g(0)$, the constant term of the expanded form, and $6$ is the midpoint found by misreading the zeros as $3$ and $9$.`,
      },
      {
        question: r`The function $h$ is defined by $h(x) = -4(x + 5)(x - 2)$. For what value of $x$ does $h(x)$ reach its maximum?`,
        options: [r`$-3$`, r`$1.5$`, r`$49$`, r`$-1.5$`],
        correctAnswer: 3,
        explanation: r`The zeros are $-5$ and $2$, and the vertex is midway between them: $x = \frac{-5 + 2}{2} = -1.5$. The value $-3$ adds the zeros without halving. The value $1.5$ comes from misreading the zeros as $5$ and $-2$, and $49$ is the maximum value $-4(3.5)(-3.5)$, not the input.`,
      },
      {
        question: r`A rectangular pen is built against a long wall, so fencing is needed on only three sides. If each of the two sides perpendicular to the wall is $x$ feet long, the pen's area, in square feet, is $A(x) = x(30 - 2x)$. What is the greatest possible area, in square feet?`,
        options: [r`$7.5$`, r`$112.5$`, r`$15$`, r`$225$`],
        correctAnswer: 1,
        explanation: r`The zeros are $0$ and $15$, so the vertex is midway at $x = 7.5$, and $A(7.5) = 7.5 \times 15 = 112.5$. The value $7.5$ is the side length, not the area. The value $15$ is the other zero (and the length of the third side), and $225$ comes from using $x = 15$ with a width of $15$.`,
      },
      {
        question: r`A vendor's daily profit, in dollars, from selling a snack at a price of $p$ dollars is $P(p) = (p - 4)(20 - p)$. What is the greatest possible daily profit, in dollars?`,
        options: [r`$12$`, r`$64$`, r`$16$`, r`$80$`],
        correctAnswer: 1,
        explanation: r`The zeros are $4$ and $20$, so the vertex is midway at $p = 12$, and $P(12) = (8)(8) = 64$. The value $12$ is the best price, not the profit. The value $16$ is the distance between the zeros, and $80$ is the product $4 \times 20$ of the two zeros.`,
      },
      {
        question: r`A ball's height above the ground, in meters, $t$ seconds after it is thrown is $h(t) = -5(t + 1)(t - 5)$. What is the maximum height, in meters, that the ball reaches?`,
        options: [r`$2$`, r`$9$`, r`$25$`, r`$45$`],
        correctAnswer: 3,
        explanation: r`The zeros are $-1$ and $5$, so the peak is midway at $t = 2$, and $h(2) = -5(3)(-3) = 45$. The value $2$ is the time of the peak, not the height. The value $9$ leaves off the factor $5$, and $25$ is $h(0)$, the height at the moment of the throw.`,
      },
    ],
  },
  [r`Model uses x in hundreds of units (or output in thousands of dollars)`]: {
    kind: 'calc',
    more: [
      {
        question: r`A factory's monthly profit, in thousands of dollars, is $P(x) = -2x^{2} + 20x - 10$, where $x$ is the number of units produced, in hundreds. How many units should the factory produce to make the greatest monthly profit?`,
        options: [r`$500$`, r`$5$`, r`$40$`, r`$40{,}000$`],
        correctAnswer: 0,
        explanation: r`The vertex is at $x = \frac{20}{4} = 5$, and $x$ is in hundreds of units, so the factory should make $500$ units. The value $5$ is the unconverted input. The value $40$ is $P(5)$, the profit in thousands of dollars, and $40{,}000$ is that profit in dollars; neither is a number of units.`,
      },
      {
        question: r`A plant's daily operating cost, in hundreds of dollars, with $x$ machines running is $C(x) = x^{2} - 8x + 30$. What is the least possible daily operating cost, in dollars?`,
        options: [r`$4$`, r`$14$`, r`$1{,}400$`, r`$14{,}000$`],
        correctAnswer: 2,
        explanation: r`The vertex is at $x = 4$ machines, where $C(4) = 16 - 32 + 30 = 14$ hundred dollars, which is $1{,}400$ dollars. The value $14$ is the unconverted output. The value $4$ is the number of machines, and $14{,}000$ converts as if the output were in thousands.`,
      },
      {
        question: r`The number of fish in a lake, in thousands, is modeled by $F(t) = -t^{2} + 6t + 16$, where $t$ is the time in decades after the lake was stocked. How many YEARS after stocking is the number of fish greatest?`,
        options: [r`$3$`, r`$25$`, r`$25{,}000$`, r`$30$`],
        correctAnswer: 3,
        explanation: r`The vertex is at $t = \frac{6}{2} = 3$ decades, which is $30$ years. The value $3$ is the unconverted input. The value $25$ is $F(3) = -9 + 18 + 16$, the number of fish in thousands, and $25{,}000$ is that number of fish; neither is a time.`,
      },
      {
        question: r`A company's monthly profit, in thousands of dollars, is $P(x) = -x^{2} + 9x - 14$, where $x$ is the number of units sold, in hundreds. What is the least number of units the company must sell in a month to break even (a profit of zero)?`,
        options: [r`$2$`, r`$7$`, r`$200$`, r`$700$`],
        correctAnswer: 2,
        explanation: r`Setting $P(x) = 0$ gives $x^{2} - 9x + 14 = (x - 2)(x - 7) = 0$, so the smaller solution is $x = 2$ hundred, which is $200$ units. The value $2$ is the unconverted input. The values $7$ and $700$ come from the other root, where profit returns to zero at the greater sales level.`,
      },
      {
        question: r`A concert promoter models revenue, in thousands of dollars, as $R(p) = -3p^{2} + 24p$, where $p$ is the ticket price in tens of dollars. What is the greatest possible revenue, in dollars?`,
        options: [r`$40$`, r`$48{,}000$`, r`$48$`, r`$4{,}800$`],
        correctAnswer: 1,
        explanation: r`The vertex is at $p = \frac{24}{6} = 4$, where $R = -48 + 96 = 48$ thousand dollars, which is $48{,}000$ dollars. The value $48$ is the unconverted output. The value $40$ is the best ticket price in dollars, and $4{,}800$ converts as if the output were in hundreds.`,
      },
      {
        question: r`A bridge arch is modeled by $h(x) = -x^{2} + 8x$, where $h$ is the height in meters and $x$ is the horizontal distance from the left end of the arch, in tens of meters. How wide, in meters, is the arch at its base?`,
        options: [r`$80$`, r`$8$`, r`$16$`, r`$160$`],
        correctAnswer: 0,
        explanation: r`The height is zero at $x = 0$ and $x = 8$, so the base is $8$ tens of meters wide, which is $80$ meters. The value $8$ is the unconverted width. The value $16$ is the arch's greatest height in meters, $h(4)$, and $160$ applies the conversion to that height.`,
      },
    ],
  },
  [r`Maximum height is given but the launch speed $v$ in $h = -16t^{2} + vt + h_0$ is unknown`]: {
    kind: 'calc',
    more: [
      {
        question: r`A ball is thrown upward from a height of $5$ feet at $v$ feet per second, so its height, in feet, $t$ seconds later is $h = -16t^{2} + vt + 5$. The ball's maximum height is $41$ feet. What is the value of $v$?`,
        options: [r`$48$`, r`$1.5$`, r`$6$`, r`$36$`],
        correctAnswer: 0,
        explanation: r`The peak height is $5 + \frac{v^{2}}{64} = 41$, so $\frac{v^{2}}{64} = 36$, $v^{2} = 2{,}304$, and $v = 48$. The value $36$ is the rise above the launch height, $6$ is its square root before multiplying by $8$, and $1.5$ is the time of the peak, $\frac{48}{32}$.`,
      },
      {
        question: r`A ball is kicked straight up from the ground at $v$ feet per second, so its height, in feet, $t$ seconds later is $h = -16t^{2} + vt$. The ball's maximum height is $64$ feet. How many seconds after the kick does the ball return to the ground?`,
        options: [r`$2$`, r`$4$`, r`$8$`, r`$64$`],
        correctAnswer: 1,
        explanation: r`The peak height is $\frac{v^{2}}{64} = 64$, so $v = 64$, and $-16t^{2} + 64t = 0$ gives $t = 4$. Because the ball starts at ground level, this is twice the peak time of $2$ seconds. The value $2$ is the peak time alone, $64$ is the launch speed, and $8$ comes from $\frac{64}{8}$.`,
      },
      {
        question: r`A stone is thrown upward from a cliff $48$ feet above the sea at $v$ feet per second, so its height above the sea, in feet, $t$ seconds later is $h = -16t^{2} + vt + 48$. The stone's maximum height is $64$ feet above the sea. How many seconds after the throw does the stone hit the sea?`,
        options: [r`$1$`, r`$2$`, r`$3$`, r`$32$`],
        correctAnswer: 2,
        explanation: r`The peak height is $48 + \frac{v^{2}}{64} = 64$, so $v^{2} = 1{,}024$ and $v = 32$. Then $-16t^{2} + 32t + 48 = 0$ gives $t^{2} - 2t - 3 = 0$, so $t = 3$. The value $1$ is the peak time, $2$ is twice the peak time (right only for a launch from sea level), and $32$ is the launch speed.`,
      },
      {
        question: r`A flare is fired upward from a mast $19$ feet above the water at $v$ feet per second, so its height, in feet, $t$ seconds later is $h = -16t^{2} + vt + 19$. The flare's maximum height is $100$ feet. How many seconds after firing does the flare reach its maximum height?`,
        options: [r`$4.5$`, r`$9$`, r`$72$`, r`$2.25$`],
        correctAnswer: 3,
        explanation: r`The peak height is $19 + \frac{v^{2}}{64} = 100$, so $\frac{v^{2}}{64} = 81$ and $v = 8 \times 9 = 72$. The peak comes at $t = \frac{72}{32} = 2.25$ seconds. The value $72$ is the launch speed, $9$ is the square root of $81$, and $4.5$ doubles the peak time.`,
      },
      {
        question: r`A ball is thrown upward from a roof $80$ feet above the ground at $v$ feet per second, so its height, in feet, $t$ seconds later is $h = -16t^{2} + vt + 80$. The ball's maximum height is $144$ feet. How many seconds after the throw does the ball reach the ground?`,
        options: [r`$2$`, r`$4$`, r`$5$`, r`$64$`],
        correctAnswer: 2,
        explanation: r`The peak height is $80 + \frac{v^{2}}{64} = 144$, so $v^{2} = 4{,}096$ and $v = 64$. Then $-16t^{2} + 64t + 80 = 0$ gives $t^{2} - 4t - 5 = 0$, so $t = 5$. The value $2$ is the peak time, $4$ is twice the peak time (right only for a launch from the ground), and $64$ is the launch speed.`,
      },
      {
        question: r`A ball is tossed upward from a height of $4$ feet at $v$ feet per second, so its height, in feet, $t$ seconds later is $h = -16t^{2} + vt + 4$. The ball's maximum height is $40$ feet. What is the ball's height, in feet, $2$ seconds after the toss?`,
        options: [r`$32$`, r`$40$`, r`$48$`, r`$36$`],
        correctAnswer: 3,
        explanation: r`The peak height is $4 + \frac{v^{2}}{64} = 40$, so $\frac{v^{2}}{64} = 36$ and $v = 48$. Then $h(2) = -64 + 96 + 4 = 36$. The value $48$ is the launch speed, $40$ is the maximum height (reached at $1.5$ seconds, not $2$), and $32$ leaves off the starting height of $4$ feet.`,
      },
    ],
  },
  [r`Model gives a cost PER unit (per mile, per item); the question asks for the least cost of a whole job`]: {
    kind: 'calc',
    more: [
      {
        question: r`A print shop's cost per shirt, in dollars, at an ink setting of $n$ is $c(n) = n^{2} - 10n + 28$. What is the least possible cost, in dollars, of printing $200$ shirts at a single ink setting?`,
        options: [r`$600$`, r`$3$`, r`$5$`, r`$5{,}600$`],
        correctAnswer: 0,
        explanation: r`The vertex is at $n = 5$, where the cost per shirt is $25 - 50 + 28 = 3$ dollars, so $200$ shirts cost $3 \times 200 = 600$ dollars. The value $5$ is the best ink setting and $3$ is the cost of one shirt. The value $5{,}600$ uses the constant term $28$ as the cost per shirt.`,
      },
      {
        question: r`A delivery drone flying at a steady $v$ kilometers per hour uses $e(v) = 0.01v^{2} - v + 27$ watt-hours of energy per kilometer. What is the least energy, in watt-hours, the drone can use on a $150$-kilometer route flown at a single steady speed?`,
        options: [r`$2$`, r`$300$`, r`$50$`, r`$4{,}050$`],
        correctAnswer: 1,
        explanation: r`The vertex is at $v = \frac{1}{0.02} = 50$, where the energy per kilometer is $25 - 50 + 27 = 2$ watt-hours, so the route takes $2 \times 150 = 300$ watt-hours. The value $50$ is the best speed and $2$ is the energy for one kilometer. The value $4{,}050$ uses the constant term $27$ as the energy per kilometer.`,
      },
      {
        question: r`A printer set to quality level $q$ takes $t(q) = 2q^{2} - 12q + 20$ seconds per page. What is the least time, in seconds, the printer needs for a $30$-page job at a single quality level?`,
        options: [r`$2$`, r`$60$`, r`$3$`, r`$600$`],
        correctAnswer: 1,
        explanation: r`The vertex is at $q = \frac{12}{4} = 3$, where the time per page is $18 - 36 + 20 = 2$ seconds, so $30$ pages take $60$ seconds. The value $3$ is the best quality level and $2$ is the time for one page. The value $600$ uses the constant term $20$ as the time per page.`,
      },
      {
        question: r`A crew digs a trench at a depth setting of $d$, and the cost per meter of trench, in dollars, is $c(d) = d^{2} - 6d + 14$. With a budget of $450$ dollars and a single depth setting, what is the greatest whole number of meters of trench the crew can dig?`,
        options: [r`$90$`, r`$3$`, r`$5$`, r`$32$`],
        correctAnswer: 0,
        explanation: r`The vertex is at $d = 3$, where the cost per meter is $9 - 18 + 14 = 5$ dollars, so the budget covers $\frac{450}{5} = 90$ meters. The value $3$ is the best depth setting and $5$ is the cost of one meter. The value $32$ uses the constant term $14$ as the cost per meter.`,
      },
      {
        question: r`A saw cutting tiles at a blade speed setting of $x$ has a cost per tile, in dollars, of $c(x) = 0.25x^{2} - 4x + 19$. What is the least possible cost, in dollars, of cutting $12$ tiles at a single speed setting?`,
        options: [r`$3$`, r`$8$`, r`$228$`, r`$36$`],
        correctAnswer: 3,
        explanation: r`The vertex is at $x = \frac{4}{0.5} = 8$, where the cost per tile is $16 - 32 + 19 = 3$ dollars, so $12$ tiles cost $36$ dollars. The value $8$ is the best speed setting and $3$ is the cost of one tile. The value $228$ uses the constant term $19$ as the cost per tile.`,
      },
      {
        question: r`A boat traveling at a steady $s$ kilometers per hour has a fuel cost per kilometer, in dollars, of $c(s) = 0.02s^{2} - 2s + 60$. On a $20$-kilometer crossing, how many dollars less does the fuel cost at the cheapest steady speed than at a steady $30$ kilometers per hour?`,
        options: [r`$8$`, r`$50$`, r`$160$`, r`$200$`],
        correctAnswer: 2,
        explanation: r`The vertex is at $s = \frac{2}{0.04} = 50$, where the cost per kilometer is $50 - 100 + 60 = 10$ dollars; at $30$ it is $18 - 60 + 60 = 18$ dollars. Over $20$ kilometers that is $360 - 200 = 160$ dollars less. The value $8$ is the saving for one kilometer, $50$ is the cheapest speed, and $200$ is the cost of the cheapest crossing.`,
      },
    ],
  },
}
