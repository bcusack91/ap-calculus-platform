import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-quadratic-equations`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What number completes the square for $x^{2} + bx$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The expression $x^{2} + 14x + c$ is a perfect square trinomial. What is the value of $c$?`,
        options: [r`$49$`, r`$7$`, r`$28$`, r`$196$`],
        correctAnswer: 0,
        explanation: r`Half of $14$ is $7$, and $7^{2} = 49$, giving $(x + 7)^{2}$. The value $7$ stops at the halving step, $28$ doubles $14$ instead of halving and squaring, and $196$ squares $14$ without halving it first.`,
      },
      {
        question: r`Which of these expressions is a perfect square trinomial?`,
        options: [r`$x^{2} - 24x + 12$`, r`$x^{2} - 24x + 48$`, r`$x^{2} - 24x + 144$`, r`$x^{2} - 24x + 576$`],
        correctAnswer: 2,
        explanation: r`Half of $-24$ is $-12$, and $(-12)^{2} = 144$, so $x^{2} - 24x + 144 = (x - 12)^{2}$. A constant of $12$ only halves, $48$ doubles, and $576$ squares $24$ without halving it.`,
      },
      {
        question: r`For some constants $c$ and $d$, $x^{2} + 5x + c = (x + d)^{2}$ for every value of $x$. What is the value of $c$?`,
        options: [r`$\frac{25}{4}$`, r`$\frac{5}{2}$`, r`$\frac{25}{2}$`, r`$25$`],
        correctAnswer: 0,
        explanation: r`Half of $5$ is $\frac{5}{2}$, and its square is $\frac{25}{4}$. The value $\frac{5}{2}$ is $d$, not $c$; $\frac{25}{2}$ squares only the numerator; and $25$ squares $5$ without halving it.`,
      },
      {
        question: r`Which expression is equal to $x^{2} - 16x$ for every value of $x$?`,
        options: [r`$(x - 8)^{2} + 64$`, r`$(x - 8)^{2} - 64$`, r`$(x - 16)^{2} - 256$`, r`$(x - 8)^{2} - 16$`],
        correctAnswer: 1,
        explanation: r`Half of $-16$ is $-8$ and $(-8)^{2} = 64$, so add $64$ to make $(x - 8)^{2}$ and subtract $64$ to keep the value the same. Adding $64$ again changes the expression, $(x - 16)^{2}$ skips the halving, and subtracting $16$ skips the squaring.`,
      },
      {
        question: r`Adding $121$ to $x^{2} + bx$ produces a perfect square trinomial, and $b$ is positive. What is the value of $b$?`,
        options: [r`$11$`, r`$44$`, r`$242$`, r`$22$`],
        correctAnswer: 3,
        explanation: r`The number added is $\left(\frac{b}{2}\right)^{2} = 121$, so $\frac{b}{2} = 11$ and $b = 22$. The value $11$ is half of $b$, $44$ doubles twice, and $242$ doubles $121$ without taking a square root.`,
      },
      {
        question: r`To solve $x^{2} - 4x = 21$ by completing the square, what number is added to both sides, and what does the right side become?`,
        options: [r`Add $16$; the right side becomes $37$`, r`Add $2$; the right side becomes $23$`, r`Add $4$; the right side becomes $25$`, r`Add $4$; the right side becomes $17$`],
        correctAnswer: 2,
        explanation: r`Half of $-4$ is $-2$ and $(-2)^{2} = 4$, so adding $4$ to both sides gives $(x - 2)^{2} = 25$. Adding $16$ squares $4$ without halving, adding $2$ halves without squaring, and a right side of $17$ subtracts the $4$ instead of adding it.`,
      },
    ],
  },
  [r`How do you write $y = x^{2} + bx + c$ in vertex form?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The equation $y = x^{2} + 6x + 4$ is rewritten as $y = (x + 3)^{2} + k$. What is the value of $k$?`,
        options: [r`$-5$`, r`$13$`, r`$4$`, r`$-32$`],
        correctAnswer: 0,
        explanation: r`Add and subtract $3^{2} = 9$: $y = (x^{2} + 6x + 9) - 9 + 4 = (x + 3)^{2} - 5$. The value $13$ adds the $9$ instead of subtracting it, $4$ leaves the constant unchanged, and $-32$ subtracts $36$ by squaring $6$ without halving.`,
      },
      {
        question: r`Which equation is $y = 2x^{2} - 12x + 7$ written in vertex form?`,
        options: [r`$y = 2(x - 3)^{2} - 2$`, r`$y = 2(x - 6)^{2} - 65$`, r`$y = 2(x + 3)^{2} - 11$`, r`$y = 2(x - 3)^{2} - 11$`],
        correctAnswer: 3,
        explanation: r`Factor $2$ from the $x$ terms: $y = 2(x^{2} - 6x) + 7 = 2(x - 3)^{2} - 18 + 7 = 2(x - 3)^{2} - 11$. A constant of $-2$ subtracts $9$ and forgets the factor $2$, $(x - 6)^{2}$ skips the halving, and $(x + 3)^{2}$ has the sign inside flipped.`,
      },
      {
        question: r`When $y = x^{2} - 14x + 52$ is rewritten by completing the square, which point is shown to be the vertex of its graph?`,
        options: [r`$(-7, 3)$`, r`$(7, 3)$`, r`$(7, 52)$`, r`$(7, 101)$`],
        correctAnswer: 1,
        explanation: r`$y = (x^{2} - 14x + 49) - 49 + 52 = (x - 7)^{2} + 3$, so the vertex is $(7, 3)$. The point $(-7, 3)$ misreads the sign of $h$, $(7, 52)$ keeps the old constant, and $(7, 101)$ adds $49$ instead of subtracting it.`,
      },
      {
        question: r`Which equation is equivalent to $y = x^{2} + 3x + 1$?`,
        options: [r`$y = \left(x + \frac{3}{2}\right)^{2} + \frac{13}{4}$`, r`$y = \left(x + \frac{3}{2}\right)^{2} - \frac{9}{4}$`, r`$y = \left(x + \frac{3}{2}\right)^{2} - \frac{5}{4}$`, r`$y = \left(x + \frac{3}{2}\right)^{2} + \frac{5}{4}$`],
        correctAnswer: 2,
        explanation: r`Add and subtract $\left(\frac{3}{2}\right)^{2} = \frac{9}{4}$: $y = \left(x + \frac{3}{2}\right)^{2} - \frac{9}{4} + 1 = \left(x + \frac{3}{2}\right)^{2} - \frac{5}{4}$. A constant of $\frac{13}{4}$ adds the $\frac{9}{4}$, $-\frac{9}{4}$ forgets the original $+1$, and $+\frac{5}{4}$ has the sign of the result flipped.`,
      },
      {
        question: r`A student rewrites $y = x^{2} - 2x + 8$ as $y = (x - 1)^{2} + 8$. What correction is needed?`,
        options: [r`The constant should be $9$, because $1$ must also be added`, r`The square should be $(x - 2)^{2}$, with a constant of $4$`, r`The square should be $(x + 1)^{2}$, with a constant of $8$`, r`The constant should be $7$, because $1$ must be subtracted`],
        correctAnswer: 3,
        explanation: r`Making $(x - 1)^{2}$ adds $1$, so $1$ must be subtracted: $y = (x - 1)^{2} - 1 + 8 = (x - 1)^{2} + 7$. A constant of $9$ adds the $1$ a second time, $(x - 2)^{2}$ skips the halving, and $(x + 1)^{2}$ would expand to $+2x$.`,
      },
      {
        question: r`Which equation is $y = -x^{2} + 10x - 4$ written in vertex form?`,
        options: [r`$y = -(x - 5)^{2} - 29$`, r`$y = -(x + 5)^{2} + 21$`, r`$y = -(x - 5)^{2} + 21$`, r`$y = -(x - 5)^{2} - 4$`],
        correctAnswer: 2,
        explanation: r`Factor out $-1$: $y = -(x^{2} - 10x) - 4 = -(x - 5)^{2} + 25 - 4 = -(x - 5)^{2} + 21$. The $25$ inside is multiplied by $-1$, so $25$ is added back; $-29$ subtracts it, $-4$ ignores it, and $(x + 5)^{2}$ has the wrong sign inside.`,
      },
    ],
  },
  [r`How do you find the minimum or maximum VALUE of a quadratic function, and its range?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The temperature of a storage room, in degrees Celsius, $t$ hours after midnight is $T(t) = 2(t - 5)^{2} + 3$. What is the lowest temperature the room reaches?`,
        options: [r`$3$`, r`$5$`, r`$2$`, r`$53$`],
        correctAnswer: 0,
        explanation: r`The parabola opens up, so the minimum is the $y$-coordinate of the vertex $(5, 3)$, which is $3$. The value $5$ is the time of the minimum, $2$ is the leading coefficient, and $53$ is the temperature at $t = 0$.`,
      },
      {
        question: r`Which inequality gives every possible value of $y$ on the parabola $y = -x^{2} + 4x + 1$?`,
        options: [r`$y \leq 5$`, r`$y \leq 2$`, r`$y \geq 5$`, r`$y \leq 1$`],
        correctAnswer: 0,
        explanation: r`The vertex is at $x = -\frac{4}{2(-1)} = 2$, where $y = -4 + 8 + 1 = 5$. Since $a < 0$ the parabola opens down, so $5$ is the maximum and the range is $y \leq 5$. Using $2$ takes the $x$-coordinate, $y \geq 5$ has the direction reversed, and $1$ is the $y$-intercept.`,
      },
      {
        question: r`The range of a quadratic function $g$ is $y \geq -4$. Which of these could define $g$?`,
        options: [r`$g(x) = -3(x + 2)^{2} - 4$`, r`$g(x) = 3(x + 4)^{2} - 2$`, r`$g(x) = -3(x - 4)^{2} + 2$`, r`$g(x) = 3(x + 2)^{2} - 4$`],
        correctAnswer: 3,
        explanation: r`A range of $y \geq -4$ needs a parabola that opens up ($a > 0$) with $k = -4$, which is $3(x + 2)^{2} - 4$. With $a = -3$ and $k = -4$ the range is $y \leq -4$; the other two confuse $h$ with $k$ and have ranges $y \geq -2$ and $y \leq 2$.`,
      },
      {
        question: r`Which of these numbers is NOT a possible value of $f(x) = -2(x - 7)^{2} + 11$?`,
        options: [r`$11$`, r`$7$`, r`$12$`, r`$-20$`],
        correctAnswer: 2,
        explanation: r`The parabola opens down with vertex $(7, 11)$, so the maximum is $11$ and the range is $y \leq 11$. That rules out $12$. The values $11$, $7$ and $-20$ are all at or below the maximum, so each is reached for some $x$.`,
      },
      {
        question: r`A shop's daily profit, in hundreds of dollars, is $P(x) = -(x - 1)(x - 9)$, where $x$ is the price of its product in dollars. What is the greatest daily profit, in hundreds of dollars?`,
        options: [r`$5$`, r`$9$`, r`$-9$`, r`$16$`],
        correctAnswer: 3,
        explanation: r`The zeros are $1$ and $9$, so the vertex is at $x = 5$, and $P(5) = -(4)(-4) = 16$. The value $5$ is the price at the maximum, not the profit; $9$ is a zero; and $-9$ is $P(0)$.`,
      },
      {
        question: r`The least value of $f(x) = 3(x - 1)^{2} + k$ is $7$. What is the value of $f(3)$?`,
        options: [r`$7$`, r`$19$`, r`$13$`, r`$43$`],
        correctAnswer: 1,
        explanation: r`The minimum of an upward parabola is $k$, so $k = 7$ and $f(3) = 3(2)^{2} + 7 = 19$. The value $7$ is the minimum itself (at $x = 1$), $13$ forgets to square the $2$, and $43$ squares $3 \times 2$.`,
      },
    ],
  },
  [r`Standard form, factored form, vertex form: what can you read directly from each?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The function $f(x) = (x - 3)(x + 5)$ can be written in several equivalent forms. Which form shows the $y$-intercept of its graph as a constant in the expression?`,
        options: [r`$(x + 1)^{2} - 16$`, r`$(x - 3)(x + 5)$`, r`$(x - 3)^{2} + 8(x - 3)$`, r`$x^{2} + 2x - 15$`],
        correctAnswer: 3,
        explanation: r`Standard form $ax^{2} + bx + c$ shows the $y$-intercept as $c$, here $-15$. The vertex form shows the minimum $-16$, the factored form shows the zeros $3$ and $-5$, and the last form shows none of these directly.`,
      },
      {
        question: r`A function $g$ can be written as $-(x - 2)^{2} + 9$, as $-x^{2} + 4x + 5$, or as $-(x + 1)(x - 5)$. Which statement about reading these forms is correct?`,
        options: [r`The factored form shows $x$-intercepts $1$ and $-5$`, r`The factored form shows $x$-intercepts $-1$ and $5$`, r`The vertex form shows that the vertex is $(-2, 9)$`, r`The standard form shows that the vertex is $(4, 5)$`],
        correctAnswer: 1,
        explanation: r`In $a(x - r)(x - s)$ the intercepts are $r$ and $s$, so $(x + 1)(x - 5)$ gives $-1$ and $5$. Reading $1$ and $-5$ flips the signs, the vertex form $-(x - 2)^{2} + 9$ gives $(2, 9)$, and standard form shows only the $y$-intercept $5$.`,
      },
    ],
  },
  [r`Where is the vertex of $y = ax^{2} + bx + c$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A parabola has equation $y = 2x^{2} - 20x + 3$. At what value of $x$ does the parabola reach its lowest point?`,
        options: [r`$5$`, r`$-5$`, r`$10$`, r`$-10$`],
        correctAnswer: 0,
        explanation: r`$x = -\frac{b}{2a} = -\frac{-20}{2(2)} = 5$. The value $-5$ drops the negative sign in the formula, $10$ divides by $a$ instead of $2a$, and $-10$ makes both of those slips.`,
      },
      {
        question: r`What is the highest point on the graph of $y = -x^{2} + 6x + 1$?`,
        options: [r`$(-3, -26)$`, r`$(3, 10)$`, r`$(3, 1)$`, r`$(6, 1)$`],
        correctAnswer: 1,
        explanation: r`$x = -\frac{6}{2(-1)} = 3$, and $y = -9 + 18 + 1 = 10$, so the vertex is $(3, 10)$. Using $x = -3$ comes from a sign slip, $(3, 1)$ uses the constant instead of substituting, and $(6, 1)$ forgets to divide by $2a$.`,
      },
      {
        question: r`What is the smallest output of the function defined by $y = 5x^{2} - 10x + 2$?`,
        options: [r`$1$`, r`$2$`, r`$-3$`, r`$17$`],
        correctAnswer: 2,
        explanation: r`The vertex is at $x = -\frac{-10}{2(5)} = 1$, and substituting gives $y = 5 - 10 + 2 = -3$. The value $1$ is the input where the minimum occurs, $2$ is the $y$-intercept, and $17$ comes from substituting $x = -1$.`,
      },
      {
        question: r`The parabola $y = 3x^{2} + bx + 4$ is a mirror image of itself across the vertical line $x = -3$. What number is $b$?`,
        options: [r`$-18$`, r`$18$`, r`$9$`, r`$-9$`],
        correctAnswer: 1,
        explanation: r`Set $-\frac{b}{2a} = -3$: $-\frac{b}{6} = -3$, so $b = 18$. The value $-18$ drops the negative sign in the formula, and $9$ and $-9$ divide by $a$ instead of $2a$.`,
      },
      {
        question: r`The cost per item, in cents, of making $n$ items in a batch is $C(n) = n^{2} - 30n + 400$. What batch size gives the lowest cost per item?`,
        options: [r`$30$`, r`$-15$`, r`$175$`, r`$15$`],
        correctAnswer: 3,
        explanation: r`The minimum is at the vertex: $n = -\frac{-30}{2(1)} = 15$. The value $30$ forgets to divide by $2$, $-15$ drops the negative sign in the formula, and $175$ is the lowest cost $C(15) = 225 - 450 + 400$, not the batch size.`,
      },
      {
        question: r`The point $(1, 9)$ lies on the graph of $y = -2x^{2} + 16x - 5$. Which other point on the graph has the same $y$-coordinate?`,
        options: [r`$(7, 9)$`, r`$(4, 9)$`, r`$(8, 9)$`, r`$(-1, 9)$`],
        correctAnswer: 0,
        explanation: r`The axis of symmetry is $x = -\frac{16}{2(-2)} = 4$. The point $(1, 9)$ is $3$ units left of the axis, so its mirror image is $3$ units right, at $(7, 9)$. The point $(4, 9)$ uses the axis itself, $(8, 9)$ doubles the axis value, and $(-1, 9)$ reflects across the $y$-axis.`,
      },
    ],
  },
  [r`How do you find a parabola's axis of symmetry from its two $x$-intercepts?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The parabola $y = (x + 7)(x - 1)$ is a mirror image of itself across which vertical line?`,
        options: [r`$x = -3$`, r`$x = 3$`, r`$x = -6$`, r`$x = -4$`],
        correctAnswer: 0,
        explanation: r`The $x$-intercepts are $-7$ and $1$, and their average is $\frac{-7 + 1}{2} = -3$. The line $x = 3$ reads the intercepts as $7$ and $-1$, $x = -6$ adds without halving, and $x = -4$ halves the distance between them instead of averaging.`,
      },
      {
        question: r`The graph of a quadratic function is symmetric about the line $x = 2$, and one of its zeros is $-5$. What is the other zero?`,
        options: [r`$7$`, r`$9$`, r`$5$`, r`$-12$`],
        correctAnswer: 1,
        explanation: r`The zero $-5$ is $7$ units left of the axis, so the other is $7$ units right: $2 + 7 = 9$. Check: the average of $-5$ and $9$ is $2$. The value $7$ is the distance, $5$ reflects across the $y$-axis, and $-12$ moves $7$ units the wrong way.`,
      },
      {
        question: r`Which point is the lowest point on the curve $y = (x - 2)(x - 10)$?`,
        options: [r`$(6, 16)$`, r`$(6, 20)$`, r`$(6, -16)$`, r`$(12, 20)$`],
        correctAnswer: 2,
        explanation: r`The intercepts $2$ and $10$ average to $x = 6$, and $y = (6 - 2)(6 - 10) = (4)(-4) = -16$. The point $(6, 16)$ loses the negative sign, $(6, 20)$ uses the $y$-intercept, and $(12, 20)$ adds the intercepts without halving.`,
      },
      {
        question: r`The cross-section of a drainage channel is a parabola that meets ground level at $x = -4$ and $x = 1$, in meters. At what value of $x$ is the channel deepest?`,
        options: [r`$\frac{3}{2}$`, r`$-\frac{3}{2}$`, r`$-3$`, r`$-\frac{5}{2}$`],
        correctAnswer: 1,
        explanation: r`The deepest point is the vertex, on the axis of symmetry: $\frac{-4 + 1}{2} = -\frac{3}{2}$. The value $\frac{3}{2}$ drops the sign, $-3$ adds without halving, and $-\frac{5}{2}$ halves the distance of $5$ between the intercepts instead of averaging them.`,
      },
      {
        question: r`A ball leaves the ground at $t = 0$ seconds and returns to the ground at $t = 7$ seconds. Its height is a quadratic function of $t$. At what time, in seconds, is the ball highest?`,
        options: [r`$7$`, r`$14$`, r`$3.5$`, r`$1.75$`],
        correctAnswer: 2,
        explanation: r`The height is zero at $t = 0$ and $t = 7$, so the vertex is at their average, $\frac{0 + 7}{2} = 3.5$. The value $7$ is the landing time, $14$ doubles instead of halving, and $1.75$ halves twice.`,
      },
      {
        question: r`A quadratic function $f(x) = 2x^{2} + bx + c$ has zeros $3$ and $11$. What number is $b$?`,
        options: [r`$28$`, r`$-14$`, r`$-7$`, r`$-28$`],
        correctAnswer: 3,
        explanation: r`The axis is the average of the zeros, $x = 7$, and it also equals $-\frac{b}{2a} = -\frac{b}{4}$, so $b = -28$. Check: $2(x - 3)(x - 11) = 2x^{2} - 28x + 66$. The value $28$ has the sign flipped, $-14$ drops the leading coefficient, and $-7$ is just the axis with a negative sign.`,
      },
    ],
  },
  [r`How do you find the $y$-intercept of a quadratic given in vertex form or factored form?`]: {
    kind: 'calc',
    more: [
      {
        question: r`At what value of $y$ does the parabola $y = 2(x - 5)^{2} - 30$ cross the vertical axis?`,
        options: [r`$-30$`, r`$20$`, r`$-40$`, r`$80$`],
        correctAnswer: 1,
        explanation: r`Substitute $x = 0$: $y = 2(25) - 30 = 20$. The value $-30$ is $k$, the $y$-coordinate of the vertex; $-40$ forgets to square the $-5$; and $80$ adds the $30$ instead of subtracting it.`,
      },
      {
        question: r`A curve has equation $y = 3(x - 1)(x - 5)$. What is $y$ at the point where the curve crosses the $y$-axis?`,
        options: [r`$-15$`, r`$15$`, r`$5$`, r`$3$`],
        correctAnswer: 1,
        explanation: r`Substitute $x = 0$: $y = 3(-1)(-5) = 15$. The value $-15$ loses a negative sign, $5$ drops the leading coefficient $3$, and $3$ is only the leading coefficient.`,
      },
      {
        question: r`A diver's height above the water, in meters, $t$ seconds after leaving a platform is $h(t) = -5(t - 1)^{2} + 15$. How high above the water is the platform?`,
        options: [r`$15$`, r`$20$`, r`$10$`, r`$1$`],
        correctAnswer: 2,
        explanation: r`The platform height is the value at $t = 0$: $h(0) = -5(1) + 15 = 10$. The value $15$ is the maximum height (the $k$ of vertex form), $20$ adds the $5$ instead of subtracting it, and $1$ is the time of the maximum.`,
      },
      {
        question: r`The parabola $y = -(x + 3)^{2} + 2$ meets the vertical axis at which point?`,
        options: [r`$(0, -7)$`, r`$(0, 2)$`, r`$(0, 11)$`, r`$(-3, 2)$`],
        correctAnswer: 0,
        explanation: r`Substitute $x = 0$: $y = -(3)^{2} + 2 = -9 + 2 = -7$. The point $(0, 2)$ uses $k$ as if the form were standard, $(0, 11)$ drops the negative sign in front of the square, and $(-3, 2)$ is the vertex.`,
      },
      {
        question: r`The parabola $y = a(x - 2)(x + 6)$ passes through the point $(0, 36)$. What number is $a$?`,
        options: [r`$-3$`, r`$3$`, r`$9$`, r`$-12$`],
        correctAnswer: 0,
        explanation: r`At $x = 0$: $a(-2)(6) = -12a = 36$, so $a = -3$. The value $3$ loses the negative sign from $(0 - 2)$, $9$ divides $36$ by the sum $-2 + 6$ instead of the product, and $-12$ is the product of the two factors, not $a$.`,
      },
      {
        question: r`The graph of which function crosses the $y$-axis at $y = 12$?`,
        options: [r`$y = (x - 12)^{2} + 3$`, r`$y = (x + 3)(x - 12)$`, r`$y = 2(x - 1)^{2} + 12$`, r`$y = (x - 2)^{2} + 8$`],
        correctAnswer: 3,
        explanation: r`Substituting $x = 0$ into $(x - 2)^{2} + 8$ gives $4 + 8 = 12$. The others give $144 + 3 = 147$, $(3)(-12) = -36$, and $2 + 12 = 14$: a $12$ that is visible in vertex or factored form is not the $y$-intercept.`,
      },
    ],
  },
  [r`How do you decide where a quadratic function is positive and where it is negative?`]: {
    kind: 'calc',
    more: [
      {
        question: r`For which values of $x$ is $f(x) = x^{2} - 9x + 14$ negative?`,
        options: [r`$2 < x < 7$`, r`$x < 2$ or $x > 7$`, r`$-7 < x < -2$`, r`$x < -7$ or $x > -2$`],
        correctAnswer: 0,
        explanation: r`$f(x) = (x - 2)(x - 7)$ has zeros $2$ and $7$ and opens up, so it is negative between them: $2 < x < 7$. Outside the zeros it is positive, and the intervals built on $-7$ and $-2$ have the signs of the zeros flipped.`,
      },
      {
        question: r`For which values of $x$ is $f(x) = -x^{2} + 3x + 10$ negative?`,
        options: [r`$-2 < x < 5$`, r`$x < -5$ or $x > 2$`, r`$-5 < x < 2$`, r`$x < -2$ or $x > 5$`],
        correctAnswer: 3,
        explanation: r`$f(x) = -(x - 5)(x + 2)$ has zeros $-2$ and $5$ and opens down, so it is positive between them and negative outside: $x < -2$ or $x > 5$. The interval $-2 < x < 5$ is where it is positive, and the choices built on $-5$ and $2$ flip the signs of the zeros.`,
      },
      {
        question: r`For which of these values of $x$ is $f(x) = (x + 3)(x - 4)$ negative?`,
        options: [r`$-5$`, r`$0$`, r`$6$`, r`$-3$`],
        correctAnswer: 1,
        explanation: r`The zeros are $-3$ and $4$ and the parabola opens up, so $f$ is negative only between them; $f(0) = (3)(-4) = -12$. At $-5$ and $6$ the value is $18$, which is positive, and at $-3$ the value is exactly $0$, which is not negative.`,
      },
      {
        question: r`A drone's height relative to a rooftop, in meters, is $h(t) = t^{2} - 8t + 12$ for $0 \leq t \leq 10$ seconds. During which times is the drone below the rooftop ($h < 0$)?`,
        options: [r`$0 \leq t < 2$`, r`$6 < t \leq 10$`, r`$2 < t < 6$`, r`$0 \leq t < 2$ or $6 < t \leq 10$`],
        correctAnswer: 2,
        explanation: r`$h(t) = (t - 2)(t - 6)$ has zeros $2$ and $6$ and opens up, so it is negative between them: $2 < t < 6$. Before $t = 2$ and after $t = 6$ the height is positive, so each of those intervals, and the two together, describe when the drone is ABOVE the rooftop.`,
      },
      {
        question: r`A quadratic function $f$ satisfies $f(x) > 0$ exactly when $-1 < x < 3$. Which of these could define $f$?`,
        options: [r`$f(x) = -(x + 1)(x - 3)$`, r`$f(x) = (x + 1)(x - 3)$`, r`$f(x) = -(x - 1)(x + 3)$`, r`$f(x) = (x - 1)(x + 3)$`],
        correctAnswer: 0,
        explanation: r`Positive only BETWEEN the zeros means the parabola opens down, and the zeros must be $-1$ and $3$: $-(x + 1)(x - 3)$. Without the negative sign the function is negative between its zeros, and $(x - 1)(x + 3)$ has zeros $1$ and $-3$.`,
      },
      {
        question: r`Let $f(x) = -2(x - 1)(x - 9)$. Which statement about $f(5)$ and $f(10)$ is true?`,
        options: [r`$f(5) < 0$ and $f(10) > 0$`, r`$f(5) > 0$ and $f(10) > 0$`, r`$f(5) < 0$ and $f(10) < 0$`, r`$f(5) > 0$ and $f(10) < 0$`],
        correctAnswer: 3,
        explanation: r`The zeros are $1$ and $9$ and the parabola opens down, so $f$ is positive between them and negative outside. $5$ is between the zeros and $10$ is outside: $f(5) = -2(4)(-4) = 32$ and $f(10) = -2(9)(1) = -18$. The other choices ignore the negative leading coefficient or the position of $10$.`,
      },
    ],
  },
  [r`How do you count the whole numbers that satisfy a quadratic inequality?`]: {
    kind: 'calc',
    more: [
      {
        question: r`How many integers $x$ satisfy $(x - 2)(x - 9) < 0$?`,
        options: [r`$7$`, r`$8$`, r`$5$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`The product is negative between the zeros, $2 < x < 9$, so the integers are $3$ through $8$: $8 - 3 + 1 = 6$. The value $7$ is $9 - 2$, $8$ counts the zeros even though the inequality is strict, and $5$ is $8 - 3$ without the $+1$.`,
      },
      {
        question: r`How many integers $x$ satisfy $x^{2} - 13x + 30 \leq 0$?`,
        options: [r`$7$`, r`$8$`, r`$6$`, r`$13$`],
        correctAnswer: 1,
        explanation: r`$(x - 3)(x - 10) \leq 0$ for $3 \leq x \leq 10$, and with $\leq$ the zeros count: $10 - 3 + 1 = 8$. The value $7$ forgets the $+1$, $6$ leaves out both zeros, and $13$ adds the zeros.`,
      },
      {
        question: r`How many integers $x$ satisfy $(x + 5)(x - 3) < 0$?`,
        options: [r`$8$`, r`$9$`, r`$7$`, r`$2$`],
        correctAnswer: 2,
        explanation: r`The zeros are $-5$ and $3$, and the strict inequality leaves them out, so the integers run from $-4$ to $2$: $2 - (-4) + 1 = 7$. The value $8$ is $3 - (-5)$, $9$ includes both zeros, and $2$ is just $5 - 3$.`,
      },
      {
        question: r`How many integers $x$ satisfy $x^{2} \leq 30$?`,
        options: [r`$10$`, r`$6$`, r`$11$`, r`$5$`],
        correctAnswer: 2,
        explanation: r`Since $5^{2} = 25$ and $6^{2} = 36$, the integers are $-5$ through $5$: $5 - (-5) + 1 = 11$. The value $10$ forgets $0$, $6$ counts only $0$ through $5$, and $5$ counts only the positive ones.`,
      },
      {
        question: r`How many whole numbers from $1$ to $20$, inclusive, satisfy $(x - 5)(x - 15) > 0$?`,
        options: [r`$11$`, r`$10$`, r`$8$`, r`$9$`],
        correctAnswer: 3,
        explanation: r`The product is positive OUTSIDE the zeros: $x < 5$ or $x > 15$. That is $1$ through $4$ ($4$ numbers) and $16$ through $20$ ($5$ numbers), a total of $9$. The value $11$ counts $5$ through $15$ instead, and $10$ and $8$ miscount an end of one group.`,
      },
      {
        question: r`How many POSITIVE integers $x$ satisfy $(x + 3)(x - 4) \leq 0$?`,
        options: [r`$4$`, r`$8$`, r`$5$`, r`$3$`],
        correctAnswer: 0,
        explanation: r`The inequality holds for $-3 \leq x \leq 4$, and the positive integers in that interval are $1, 2, 3, 4$, which is $4$ numbers. The value $8$ counts every integer from $-3$ to $4$, $5$ includes $0$, and $3$ leaves out the zero at $4$ even though $\leq$ includes it.`,
      },
    ],
  },
  [r`How do you find a parabola's equation from its vertex and one other point?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A parabola with equation $y = a(x - 3)^{2} + 2$ passes through the point $(5, 10)$. What is the value of $a$?`,
        options: [r`$4$`, r`$2$`, r`$3$`, r`$8$`],
        correctAnswer: 1,
        explanation: r`Substitute the point: $10 = a(5 - 3)^{2} + 2$, so $4a = 8$ and $a = 2$. The value $4$ forgets to square the $2$, $3$ adds the $2$ to the $10$ instead of subtracting it, and $8$ stops at $4a$.`,
      },
      {
        question: r`A parabola has vertex $(-2, 9)$ and passes through the point $(0, 1)$. Which equation describes it?`,
        options: [r`$y = -2(x - 2)^{2} + 9$`, r`$y = 2(x + 2)^{2} + 9$`, r`$y = -4(x + 2)^{2} + 9$`, r`$y = -2(x + 2)^{2} + 9$`],
        correctAnswer: 3,
        explanation: r`Start from $y = a(x + 2)^{2} + 9$ and substitute $(0, 1)$: $1 = 4a + 9$, so $a = -2$. Writing $(x - 2)^{2}$ puts the vertex at $x = 2$, $a = 2$ drops the sign, and $a = -4$ forgets to square the $2$.`,
      },
      {
        question: r`A parabola has vertex $(4, -3)$ and passes through the point $(6, 5)$. What is the $y$-coordinate of the point on the parabola where $x = 7$?`,
        options: [r`$6$`, r`$3$`, r`$15$`, r`$21$`],
        correctAnswer: 2,
        explanation: r`$5 = a(6 - 4)^{2} - 3$ gives $4a = 8$, so $a = 2$ and $y = 2(x - 4)^{2} - 3$. At $x = 7$: $y = 2(9) - 3 = 15$. The value $6$ uses $a = 1$, $3$ forgets to square the $3$, and $21$ adds the $3$.`,
      },
      {
        question: r`A parabola has vertex $(2, -7)$ and $y$-intercept $5$. When its equation is written as $y = ax^{2} + bx + c$, what is the value of $a$?`,
        options: [r`$6$`, r`$12$`, r`$4$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`Use $y = a(x - 2)^{2} - 7$ with the point $(0, 5)$: $5 = 4a - 7$, so $4a = 12$ and $a = 3$. The value $6$ forgets to square the $-2$, $12$ stops at $4a$, and $4$ is only the value of $(0 - 2)^{2}$.`,
      },
      {
        question: r`An arch is a parabola whose highest point is $(6, 9)$, in meters, and it meets the ground at $(0, 0)$. Which equation describes the arch?`,
        options: [r`$y = \frac{1}{4}(x - 6)^{2} + 9$`, r`$y = -\frac{1}{4}(x - 6)^{2} + 9$`, r`$y = -\frac{1}{4}(x + 6)^{2} + 9$`, r`$y = -\frac{3}{2}(x - 6)^{2} + 9$`],
        correctAnswer: 1,
        explanation: r`Substitute $(0, 0)$ into $y = a(x - 6)^{2} + 9$: $0 = 36a + 9$, so $a = -\frac{1}{4}$. A positive $a$ would open upward and never reach the ground, $(x + 6)^{2}$ moves the vertex to $x = -6$, and $-\frac{3}{2}$ forgets to square the $6$.`,
      },
      {
        question: r`A parabola has vertex $(5, -18)$ and passes through the point $(6, -16)$. What are its $x$-intercepts?`,
        options: [r`$2$ and $8$`, r`$-8$ and $-2$`, r`$-4$ and $14$`, r`$1$ and $9$`],
        correctAnswer: 0,
        explanation: r`$-16 = a(1)^{2} - 18$ gives $a = 2$, so $y = 2(x - 5)^{2} - 18$. Setting $y = 0$: $(x - 5)^{2} = 9$, so $x = 5 \pm 3$, which is $2$ and $8$. The negative pair uses $(x + 5)^{2}$, $-4$ and $14$ skip the square root, and $1$ and $9$ take the wrong root.`,
      },
    ],
  },
  [r`In the model $h(t) = -16t^{2} + v_0 t + h_0$, what do $h_0$ and $v_0$ represent?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A model rocket is launched upward at $80$ feet per second from a platform $12$ feet above the ground. Which function gives its height in feet after $t$ seconds?`,
        options: [r`$h(t) = -16t^{2} + 12t + 80$`, r`$h(t) = -16t^{2} + 80t + 12$`, r`$h(t) = -80t^{2} + 16t + 12$`, r`$h(t) = -12t^{2} + 80t + 16$`],
        correctAnswer: 1,
        explanation: r`The starting speed is $v_0$, the coefficient of $t$, and the starting height is $h_0$, the constant: $-16t^{2} + 80t + 12$. Swapping $12$ and $80$ swaps speed and height, and the other two move the gravity coefficient $-16$ out of the $t^{2}$ term.`,
      },
      {
        question: r`A ball's height in feet $t$ seconds after it is thrown is $h(t) = -16t^{2} + 56t + 3$. Which statement is correct?`,
        options: [r`Its greatest height above the ground is 56 feet`, r`It reaches the ground after exactly 3 seconds`, r`Its starting upward speed is 56 feet per second`, r`Its starting upward speed is 16 feet per second`],
        correctAnswer: 2,
        explanation: r`The coefficient of $t$ is $v_0$, the starting upward speed, so the ball is thrown upward at 56 feet per second. None of the coefficients is the maximum height, the $3$ is the starting height in feet (not a time), and the $-16$ comes from gravity.`,
      },
    ],
  },
  [r`For a height model $h(t)$, how do you find the maximum height and the time the object lands?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A tennis player hits a lob, and $t$ seconds later the ball is $h(t) = -16t^{2} + 64t + 6$ feet above the court. How many feet above the court is the ball at the top of its path?`,
        options: [r`$2$`, r`$6$`, r`$134$`, r`$70$`],
        correctAnswer: 3,
        explanation: r`The vertex time is $t = -\frac{64}{2(-16)} = 2$, and $h(2) = -64 + 128 + 6 = 70$. The value $2$ is the TIME of the peak, not the height; $6$ is the starting height; and $134$ leaves out the $-16t^{2}$ term.`,
      },
      {
        question: r`A flare's height in meters $t$ seconds after it is fired is $h(t) = -5t^{2} + 60t + 2$. How many seconds after firing does the flare reach its maximum height?`,
        options: [r`$6$`, r`$12$`, r`$182$`, r`$3$`],
        correctAnswer: 0,
        explanation: r`$t = -\frac{b}{2a} = -\frac{60}{2(-5)} = 6$. The value $12$ divides by $a$ instead of $2a$, $182$ is the maximum height $h(6) = -180 + 360 + 2$ rather than the time, and $3$ halves twice.`,
      },
      {
        question: r`A pebble's height in meters $t$ seconds after it is tossed from a ledge is $h(t) = -5t^{2} + 15t + 20$. How many seconds after the toss does the pebble hit the ground?`,
        options: [r`$1$`, r`$1.5$`, r`$4$`, r`$20$`],
        correctAnswer: 2,
        explanation: r`Set $h = 0$: $-5(t^{2} - 3t - 4) = -5(t - 4)(t + 1) = 0$, so $t = 4$ or $t = -1$; keep the positive solution, $4$. The value $1$ drops the sign of the negative solution, $1.5$ is the time of the peak, and $20$ is the starting height.`,
      },
      {
        question: r`A stone is thrown from a cliff, and its height above the sea in meters after $t$ seconds is $h(t) = -5t^{2} + 10t + 40$. What is the greatest height above the sea that the stone reaches, in meters?`,
        options: [r`$40$`, r`$1$`, r`$45$`, r`$55$`],
        correctAnswer: 2,
        explanation: r`The vertex time is $t = -\frac{10}{2(-5)} = 1$, and $h(1) = -5 + 10 + 40 = 45$. The value $40$ is the starting height, $1$ is the time of the peak, and $55$ adds the $5$ instead of subtracting it.`,
      },
      {
        question: r`An object's height in feet $t$ seconds after launch is $h(t) = -16t^{2} + 32t + 48$. How many seconds pass between the moment it reaches its maximum height and the moment it lands?`,
        options: [r`$2$`, r`$3$`, r`$1$`, r`$4$`],
        correctAnswer: 0,
        explanation: r`The peak is at $t = -\frac{32}{2(-16)} = 1$. Landing: $-16(t^{2} - 2t - 3) = -16(t - 3)(t + 1) = 0$, so $t = 3$. The time between is $3 - 1 = 2$ seconds. The value $3$ is the landing time, $1$ is the time of the peak, and $4$ adds the two times.`,
      },
      {
        question: r`A firework's height in meters $t$ seconds after launch is $h(t) = -5t^{2} + 50t + 55$. What is its maximum height, and when would it land if it did not burst?`,
        options: [r`$180$ meters; lands at $t = 10$`, r`$180$ meters; lands at $t = 11$`, r`$55$ meters; lands at $t = 11$`, r`$5$ meters; lands at $t = 11$`],
        correctAnswer: 1,
        explanation: r`The vertex time is $t = 5$, and $h(5) = -125 + 250 + 55 = 180$. Landing: $-5(t^{2} - 10t - 11) = -5(t - 11)(t + 1) = 0$, so $t = 11$. Landing at $t = 10$ doubles the peak time, which works only for a launch from the ground; $55$ is the starting height; and $5$ is the time of the peak.`,
      },
    ],
  },
  [r`Each price increase loses some customers. How do you set up the revenue and find its maximum?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A museum charges 12 dollars and has 300 visitors a day. Each 2 dollar increase in price loses 20 visitors a day. Which expression gives the daily revenue, in dollars, after $n$ increases?`,
        options: [r`$(12 + 2n)(300 - 20n)$`, r`$(12 + 2n)(300 + 20n)$`, r`$(12 + 20n)(300 - 2n)$`, r`$(12 - 2n)(300 + 20n)$`],
        correctAnswer: 0,
        explanation: r`Revenue is price times quantity: the price rises by 2 dollars per increase, $12 + 2n$, and the visitors fall by 20 per increase, $300 - 20n$. Adding $20n$ would gain visitors, swapping the $2$ and $20$ attaches each step to the wrong factor, and $(12 - 2n)(300 + 20n)$ models price cuts.`,
      },
      {
        question: r`A bakery sells 80 pies a day at 6 dollars each. Each 1 dollar increase in price loses 4 sales a day. How many 1 dollar increases give the greatest daily revenue?`,
        options: [r`$13$`, r`$14$`, r`$7$`, r`$20$`],
        correctAnswer: 2,
        explanation: r`Revenue is $(6 + n)(80 - 4n)$, which is zero at $n = -6$ and $n = 20$, so the vertex is at their average, $n = 7$. The value $13$ is the resulting price in dollars, $14$ adds the zeros without halving, and $20$ is the number of increases that loses every customer.`,
      },
      {
        question: r`A shop rents 50 kayaks a day at 30 dollars each. Each 5 dollar increase in price loses 5 rentals a day. What is the greatest possible daily revenue?`,
        options: [r`1,500 dollars`, r`1,600 dollars`, r`2,000 dollars`, r`1,200 dollars`],
        correctAnswer: 1,
        explanation: r`Revenue is $(30 + 5n)(50 - 5n)$, zero at $n = -6$ and $n = 10$, so the vertex is at $n = 2$: a price of 40 dollars and 40 rentals, $40 \times 40 = 1{,}600$. The amount 1,500 is the current revenue, 2,000 raises the price without losing rentals, and 1,200 loses rentals without raising the price.`,
      },
      {
        question: r`A theater sells 400 tickets a night at 16 dollars each. Each 1 dollar increase in price loses 20 ticket sales. How many tickets does it sell a night at the price that gives the greatest revenue?`,
        options: [r`$440$`, r`$360$`, r`$380$`, r`$18$`],
        correctAnswer: 1,
        explanation: r`Revenue is $(16 + n)(400 - 20n)$, zero at $n = -16$ and $n = 20$, so the vertex is at $n = 2$. The quantity is $400 - 20(2) = 360$. The value $440$ adds the lost sales, $380$ applies only one increase, and $18$ is the price in dollars rather than the number of tickets.`,
      },
      {
        question: r`An app costs 9 dollars and gets 100 downloads a day. Each 1 dollar DECREASE in price gains 20 downloads a day. What price gives the greatest daily revenue?`,
        options: [r`7 dollars`, r`2 dollars`, r`11 dollars`, r`5 dollars`],
        correctAnswer: 0,
        explanation: r`After $n$ decreases the revenue is $(9 - n)(100 + 20n)$, zero at $n = 9$ and $n = -5$, so the vertex is at $n = 2$ and the price is $9 - 2 = 7$ dollars. The answer 2 dollars reports $n$ instead of the price, 11 dollars moves the price the wrong way, and 5 dollars uses the size of the negative zero.`,
      },
      {
        question: r`A club sells 160 shirts a month at 8 dollars each. Each 2 dollar increase in price loses 10 sales a month. What price gives the greatest monthly revenue?`,
        options: [r`14 dollars`, r`6 dollars`, r`40 dollars`, r`20 dollars`],
        correctAnswer: 3,
        explanation: r`Revenue is $(8 + 2n)(160 - 10n)$, zero at $n = -4$ and $n = 16$, so the vertex is at $n = 6$ and the price is $8 + 2(6) = 20$ dollars. The answer 14 dollars adds $n$ once instead of 2 dollars per increase, 6 dollars reports $n$ itself, and 40 dollars uses $n = 16$, where no shirts sell.`,
      },
    ],
  },
}
