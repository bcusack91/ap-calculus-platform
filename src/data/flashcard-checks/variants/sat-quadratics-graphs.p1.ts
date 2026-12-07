import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for `sat-quadratics-graphs`, keyed by the card's exact front
 * text. Moved here with the cards when the topic was cut
 * (scripts/flashcard-checks/move-checks.ts).
 */
export const variants: Record<string, CardCheckVariants> = {
  ["Vertex form of a quadratic?"]: {
    kind: "calc",
    more: [
      {
        question: "The function $y = 2(x - 3)^{2} - 4$ is rewritten as $y = 2x^{2} + bx + c$. What number is $b$?",
        options: ["$-12$", "$-6$", "$12$", "$-3$"],
        correctAnswer: 0,
        explanation: "$(x - 3)^{2} = x^{2} - 6x + 9$, and multiplying by $2$ gives $2x^{2} - 12x + 18$, so $b = -12$. The value $-6$ forgets to multiply the middle term by $a = 2$, $12$ loses the sign, and $-3$ neither doubles the product nor multiplies by $a$.",
      },
      {
        question: "Which equation has a graph that opens downward with its vertex at $(-2, 5)$?",
        options: ["$y = -3(x - 2)^{2} + 5$", "$y = 3(x + 2)^{2} + 5$", "$y = -3(x + 2)^{2} + 5$", "$y = -3(x + 5)^{2} - 2$"],
        correctAnswer: 2,
        explanation: "In $y = a(x - h)^{2} + k$ the vertex is $(h, k)$, so $h = -2$ gives $(x + 2)$ and $k = 5$, and opening downward needs $a < 0$. Writing $(x - 2)$ puts the vertex at $(2, 5)$, $a = 3$ opens upward, and $(x + 5)^{2} - 2$ swaps the two coordinates and their signs.",
      },
      {
        question: "The height of a fountain's water jet, in feet, at a horizontal distance of $x$ feet from the nozzle is $h = -\\frac{1}{2}(x - 6)^{2} + 18$. Where is the jet highest, and how high is it there?",
        options: ["At $x = -6$, height $18$ feet", "At $x = 18$, height $6$ feet", "At $x = 6$, height $9$ feet", "At $x = 6$, height $18$ feet"],
        correctAnswer: 3,
        explanation: "The equation is in vertex form with $h = 6$ and $k = 18$, and $a$ is negative, so the vertex $(6, 18)$ is the highest point. Using $x = -6$ takes the sign inside the parentheses at face value, $(18, 6)$ swaps the coordinates, and $9$ wrongly multiplies $k$ by $a = -\\frac{1}{2}$.",
      },
      {
        question: "The parabola $y = 2(x - 3)^{2} + 1$ passes through the point $(0, 19)$. Which other point on the parabola is at the same height?",
        options: ["$(-6, 19)$", "$(3, 19)$", "$(6, 19)$", "$(6, 1)$"],
        correctAnswer: 2,
        explanation: "The vertex is $(3, 1)$, so the axis of symmetry is $x = 3$. The point $(0, 19)$ is $3$ units left of the axis, so its mirror image is $3$ units right, at $(6, 19)$. Using $x = -6$ takes the axis as $x = -3$, $(3, 19)$ uses the axis itself, where $y$ is $1$, and $(6, 1)$ mixes in the vertex's $y$-value.",
      },
      {
        question: "The graph of $y = x^{2}$ is moved $4$ units to the left and $3$ units down. Which equation describes the new graph?",
        options: ["$y = (x - 4)^{2} - 3$", "$y = (x + 4)^{2} - 3$", "$y = (x + 4)^{2} + 3$", "$y = (x - 3)^{2} + 4$"],
        correctAnswer: 1,
        explanation: "The vertex moves from $(0, 0)$ to $(-4, -3)$, so $h = -4$ and $k = -3$: $y = (x + 4)^{2} - 3$. Writing $(x - 4)$ moves the graph right instead, $+3$ moves it up, and $(x - 3)^{2} + 4$ swaps the two shifts.",
      },
      {
        question: "The function $f(x) = a(x - 2)^{2} + k$ has a minimum value of $-5$, and $f(0) = 7$. What is $f(5)$?",
        options: ["$22$", "$27$", "$49$", "$4$"],
        correctAnswer: 0,
        explanation: "The minimum is $k = -5$. Then $f(0) = 4a - 5 = 7$ gives $a = 3$, and $f(5) = 3(3)^{2} - 5 = 22$. The value $27$ leaves off $k$, $49$ uses $a = 6$ from not squaring the $-2$, and $4$ comes from not squaring the $3$.",
      },
    ],
  },
  ["What number completes the square for $x^{2} + bx$?"]: {
    kind: "calc",
    more: [
      {
        question: "The expression $x^{2} + 14x + c$ is a perfect square trinomial. What is the value of $c$?",
        options: ["$49$", "$7$", "$28$", "$196$"],
        correctAnswer: 0,
        explanation: "Half of $14$ is $7$, and $7^{2} = 49$, giving $(x + 7)^{2}$. The value $7$ stops at the halving step, $28$ doubles $14$ instead of halving and squaring, and $196$ squares $14$ without halving it first.",
      },
      {
        question: "Which of these expressions is a perfect square trinomial?",
        options: ["$x^{2} - 24x + 12$", "$x^{2} - 24x + 48$", "$x^{2} - 24x + 144$", "$x^{2} - 24x + 576$"],
        correctAnswer: 2,
        explanation: "Half of $-24$ is $-12$, and $(-12)^{2} = 144$, so $x^{2} - 24x + 144 = (x - 12)^{2}$. A constant of $12$ only halves, $48$ doubles, and $576$ squares $24$ without halving it.",
      },
      {
        question: "For some constants $c$ and $d$, $x^{2} + 5x + c = (x + d)^{2}$ for every value of $x$. What is the value of $c$?",
        options: ["$\\frac{25}{4}$", "$\\frac{5}{2}$", "$\\frac{25}{2}$", "$25$"],
        correctAnswer: 0,
        explanation: "Half of $5$ is $\\frac{5}{2}$, and its square is $\\frac{25}{4}$. The value $\\frac{5}{2}$ is $d$, not $c$; $\\frac{25}{2}$ squares only the numerator; and $25$ squares $5$ without halving it.",
      },
      {
        question: "Which expression is equal to $x^{2} - 16x$ for every value of $x$?",
        options: ["$(x - 8)^{2} + 64$", "$(x - 8)^{2} - 64$", "$(x - 16)^{2} - 256$", "$(x - 8)^{2} - 16$"],
        correctAnswer: 1,
        explanation: "Half of $-16$ is $-8$ and $(-8)^{2} = 64$, so add $64$ to make $(x - 8)^{2}$ and subtract $64$ to keep the value the same. Adding $64$ again changes the expression, $(x - 16)^{2}$ skips the halving, and subtracting $16$ skips the squaring.",
      },
      {
        question: "Adding $121$ to $x^{2} + bx$ produces a perfect square trinomial, and $b$ is positive. What is the value of $b$?",
        options: ["$11$", "$44$", "$242$", "$22$"],
        correctAnswer: 3,
        explanation: "The number added is $\\left(\\frac{b}{2}\\right)^{2} = 121$, so $\\frac{b}{2} = 11$ and $b = 22$. The value $11$ is half of $b$, $44$ doubles twice, and $242$ doubles $121$ without taking a square root.",
      },
      {
        question: "To solve $x^{2} - 4x = 21$ by completing the square, what number is added to both sides, and what does the right side become?",
        options: ["Add $16$; the right side becomes $37$", "Add $2$; the right side becomes $23$", "Add $4$; the right side becomes $25$", "Add $4$; the right side becomes $17$"],
        correctAnswer: 2,
        explanation: "Half of $-4$ is $-2$ and $(-2)^{2} = 4$, so adding $4$ to both sides gives $(x - 2)^{2} = 25$. Adding $16$ squares $4$ without halving, adding $2$ halves without squaring, and a right side of $17$ subtracts the $4$ instead of adding it.",
      },
    ],
  },
  ["How do you write $y = x^{2} + bx + c$ in vertex form?"]: {
    kind: "calc",
    more: [
      {
        question: "The equation $y = x^{2} + 6x + 4$ is rewritten as $y = (x + 3)^{2} + k$. What is the value of $k$?",
        options: ["$-5$", "$13$", "$4$", "$-32$"],
        correctAnswer: 0,
        explanation: "Add and subtract $3^{2} = 9$: $y = (x^{2} + 6x + 9) - 9 + 4 = (x + 3)^{2} - 5$. The value $13$ adds the $9$ instead of subtracting it, $4$ leaves the constant unchanged, and $-32$ subtracts $36$ by squaring $6$ without halving.",
      },
      {
        question: "Which equation is $y = 2x^{2} - 12x + 7$ written in vertex form?",
        options: ["$y = 2(x - 3)^{2} - 2$", "$y = 2(x - 6)^{2} - 65$", "$y = 2(x + 3)^{2} - 11$", "$y = 2(x - 3)^{2} - 11$"],
        correctAnswer: 3,
        explanation: "Factor $2$ from the $x$ terms: $y = 2(x^{2} - 6x) + 7 = 2(x - 3)^{2} - 18 + 7 = 2(x - 3)^{2} - 11$. A constant of $-2$ subtracts $9$ and forgets the factor $2$, $(x - 6)^{2}$ skips the halving, and $(x + 3)^{2}$ has the sign inside flipped.",
      },
      {
        question: "When $y = x^{2} - 14x + 52$ is rewritten by completing the square, which point is shown to be the vertex of its graph?",
        options: ["$(-7, 3)$", "$(7, 3)$", "$(7, 52)$", "$(7, 101)$"],
        correctAnswer: 1,
        explanation: "$y = (x^{2} - 14x + 49) - 49 + 52 = (x - 7)^{2} + 3$, so the vertex is $(7, 3)$. The point $(-7, 3)$ misreads the sign of $h$, $(7, 52)$ keeps the old constant, and $(7, 101)$ adds $49$ instead of subtracting it.",
      },
      {
        question: "Which equation is equivalent to $y = x^{2} + 3x + 1$?",
        options: ["$y = \\left(x + \\frac{3}{2}\\right)^{2} + \\frac{13}{4}$", "$y = \\left(x + \\frac{3}{2}\\right)^{2} - \\frac{9}{4}$", "$y = \\left(x + \\frac{3}{2}\\right)^{2} - \\frac{5}{4}$", "$y = \\left(x + \\frac{3}{2}\\right)^{2} + \\frac{5}{4}$"],
        correctAnswer: 2,
        explanation: "Add and subtract $\\left(\\frac{3}{2}\\right)^{2} = \\frac{9}{4}$: $y = \\left(x + \\frac{3}{2}\\right)^{2} - \\frac{9}{4} + 1 = \\left(x + \\frac{3}{2}\\right)^{2} - \\frac{5}{4}$. A constant of $\\frac{13}{4}$ adds the $\\frac{9}{4}$, $-\\frac{9}{4}$ forgets the original $+1$, and $+\\frac{5}{4}$ has the sign of the result flipped.",
      },
      {
        question: "A student rewrites $y = x^{2} - 2x + 8$ as $y = (x - 1)^{2} + 8$. What correction is needed?",
        options: ["The constant should be $9$, because $1$ must also be added", "The square should be $(x - 2)^{2}$, with a constant of $4$", "The square should be $(x + 1)^{2}$, with a constant of $8$", "The constant should be $7$, because $1$ must be subtracted"],
        correctAnswer: 3,
        explanation: "Making $(x - 1)^{2}$ adds $1$, so $1$ must be subtracted: $y = (x - 1)^{2} - 1 + 8 = (x - 1)^{2} + 7$. A constant of $9$ adds the $1$ a second time, $(x - 2)^{2}$ skips the halving, and $(x + 1)^{2}$ would expand to $+2x$.",
      },
      {
        question: "Which equation is $y = -x^{2} + 10x - 4$ written in vertex form?",
        options: ["$y = -(x - 5)^{2} - 29$", "$y = -(x + 5)^{2} + 21$", "$y = -(x - 5)^{2} + 21$", "$y = -(x - 5)^{2} - 4$"],
        correctAnswer: 2,
        explanation: "Factor out $-1$: $y = -(x^{2} - 10x) - 4 = -(x - 5)^{2} + 25 - 4 = -(x - 5)^{2} + 21$. The $25$ inside is multiplied by $-1$, so $25$ is added back; $-29$ subtracts it, $-4$ ignores it, and $(x + 5)^{2}$ has the wrong sign inside.",
      },
    ],
  },
  ["How do you find the minimum or maximum VALUE of a quadratic function, and its range?"]: {
    kind: "calc",
    more: [
      {
        question: "The temperature of a storage room, in degrees Celsius, $t$ hours after midnight is $T(t) = 2(t - 5)^{2} + 3$. What is the lowest temperature the room reaches?",
        options: ["$3$", "$5$", "$2$", "$53$"],
        correctAnswer: 0,
        explanation: "The parabola opens up, so the minimum is the $y$-coordinate of the vertex $(5, 3)$, which is $3$. The value $5$ is the time of the minimum, $2$ is the leading coefficient, and $53$ is the temperature at $t = 0$.",
      },
      {
        question: "Which inequality gives every possible value of $y$ on the parabola $y = -x^{2} + 4x + 1$?",
        options: ["$y \\leq 5$", "$y \\leq 2$", "$y \\geq 5$", "$y \\leq 1$"],
        correctAnswer: 0,
        explanation: "The vertex is at $x = -\\frac{4}{2(-1)} = 2$, where $y = -4 + 8 + 1 = 5$. Since $a < 0$ the parabola opens down, so $5$ is the maximum and the range is $y \\leq 5$. Using $2$ takes the $x$-coordinate, $y \\geq 5$ has the direction reversed, and $1$ is the $y$-intercept.",
      },
      {
        question: "The range of a quadratic function $g$ is $y \\geq -4$. Which of these could define $g$?",
        options: ["$g(x) = -3(x + 2)^{2} - 4$", "$g(x) = 3(x + 4)^{2} - 2$", "$g(x) = -3(x - 4)^{2} + 2$", "$g(x) = 3(x + 2)^{2} - 4$"],
        correctAnswer: 3,
        explanation: "A range of $y \\geq -4$ needs a parabola that opens up ($a > 0$) with $k = -4$, which is $3(x + 2)^{2} - 4$. With $a = -3$ and $k = -4$ the range is $y \\leq -4$; the other two confuse $h$ with $k$ and have ranges $y \\geq -2$ and $y \\leq 2$.",
      },
      {
        question: "Which of these numbers is NOT a possible value of $f(x) = -2(x - 7)^{2} + 11$?",
        options: ["$11$", "$7$", "$12$", "$-20$"],
        correctAnswer: 2,
        explanation: "The parabola opens down with vertex $(7, 11)$, so the maximum is $11$ and the range is $y \\leq 11$. That rules out $12$. The values $11$, $7$ and $-20$ are all at or below the maximum, so each is reached for some $x$.",
      },
      {
        question: "A shop's daily profit, in hundreds of dollars, is $P(x) = -(x - 1)(x - 9)$, where $x$ is the price of its product in dollars. What is the greatest daily profit, in hundreds of dollars?",
        options: ["$5$", "$9$", "$-9$", "$16$"],
        correctAnswer: 3,
        explanation: "The zeros are $1$ and $9$, so the vertex is at $x = 5$, and $P(5) = -(4)(-4) = 16$. The value $5$ is the price at the maximum, not the profit; $9$ is a zero; and $-9$ is $P(0)$.",
      },
      {
        question: "The least value of $f(x) = 3(x - 1)^{2} + k$ is $7$. What is the value of $f(3)$?",
        options: ["$7$", "$19$", "$13$", "$43$"],
        correctAnswer: 1,
        explanation: "The minimum of an upward parabola is $k$, so $k = 7$ and $f(3) = 3(2)^{2} + 7 = 19$. The value $7$ is the minimum itself (at $x = 1$), $13$ forgets to square the $2$, and $43$ squares $3 \\times 2$.",
      },
    ],
  },
  ["Standard form, factored form, vertex form: what can you read directly from each?"]: {
    kind: "concept",
    more: [
      {
        question: "The function $f(x) = (x - 3)(x + 5)$ can be written in several equivalent forms. Which form shows the $y$-intercept of its graph as a constant in the expression?",
        options: ["$(x + 1)^{2} - 16$", "$(x - 3)(x + 5)$", "$(x - 3)^{2} + 8(x - 3)$", "$x^{2} + 2x - 15$"],
        correctAnswer: 3,
        explanation: "Standard form $ax^{2} + bx + c$ shows the $y$-intercept as $c$, here $-15$. The vertex form shows the minimum $-16$, the factored form shows the zeros $3$ and $-5$, and the last form shows none of these directly.",
      },
      {
        question: "A function $g$ can be written as $-(x - 2)^{2} + 9$, as $-x^{2} + 4x + 5$, or as $-(x + 1)(x - 5)$. Which statement about reading these forms is correct?",
        options: ["The factored form shows $x$-intercepts $1$ and $-5$", "The factored form shows $x$-intercepts $-1$ and $5$", "The vertex form shows that the vertex is $(-2, 9)$", "The standard form shows that the vertex is $(4, 5)$"],
        correctAnswer: 1,
        explanation: "In $a(x - r)(x - s)$ the intercepts are $r$ and $s$, so $(x + 1)(x - 5)$ gives $-1$ and $5$. Reading $1$ and $-5$ flips the signs, the vertex form $-(x - 2)^{2} + 9$ gives $(2, 9)$, and standard form shows only the $y$-intercept $5$.",
      },
    ],
  },
  ["Where is the vertex of $y = ax^{2} + bx + c$?"]: {
    kind: "calc",
    more: [
      {
        question: "A parabola has equation $y = 2x^{2} - 20x + 3$. At what value of $x$ does the parabola reach its lowest point?",
        options: ["$5$", "$-5$", "$10$", "$-10$"],
        correctAnswer: 0,
        explanation: "$x = -\\frac{b}{2a} = -\\frac{-20}{2(2)} = 5$. The value $-5$ drops the negative sign in the formula, $10$ divides by $a$ instead of $2a$, and $-10$ makes both of those slips.",
      },
      {
        question: "What is the highest point on the graph of $y = -x^{2} + 6x + 1$?",
        options: ["$(-3, -26)$", "$(3, 10)$", "$(3, 1)$", "$(6, 1)$"],
        correctAnswer: 1,
        explanation: "$x = -\\frac{6}{2(-1)} = 3$, and $y = -9 + 18 + 1 = 10$, so the vertex is $(3, 10)$. Using $x = -3$ comes from a sign slip, $(3, 1)$ uses the constant instead of substituting, and $(6, 1)$ forgets to divide by $2a$.",
      },
      {
        question: "What is the smallest output of the function defined by $y = 5x^{2} - 10x + 2$?",
        options: ["$1$", "$2$", "$-3$", "$17$"],
        correctAnswer: 2,
        explanation: "The vertex is at $x = -\\frac{-10}{2(5)} = 1$, and substituting gives $y = 5 - 10 + 2 = -3$. The value $1$ is the input where the minimum occurs, $2$ is the $y$-intercept, and $17$ comes from substituting $x = -1$.",
      },
      {
        question: "The parabola $y = 3x^{2} + bx + 4$ is a mirror image of itself across the vertical line $x = -3$. What number is $b$?",
        options: ["$-18$", "$18$", "$9$", "$-9$"],
        correctAnswer: 1,
        explanation: "Set $-\\frac{b}{2a} = -3$: $-\\frac{b}{6} = -3$, so $b = 18$. The value $-18$ drops the negative sign in the formula, and $9$ and $-9$ divide by $a$ instead of $2a$.",
      },
      {
        question: "The cost per item, in cents, of making $n$ items in a batch is $C(n) = n^{2} - 30n + 400$. What batch size gives the lowest cost per item?",
        options: ["$30$", "$-15$", "$175$", "$15$"],
        correctAnswer: 3,
        explanation: "The minimum is at the vertex: $n = -\\frac{-30}{2(1)} = 15$. The value $30$ forgets to divide by $2$, $-15$ drops the negative sign in the formula, and $175$ is the lowest cost $C(15) = 225 - 450 + 400$, not the batch size.",
      },
      {
        question: "The point $(1, 9)$ lies on the graph of $y = -2x^{2} + 16x - 5$. Which other point on the graph has the same $y$-coordinate?",
        options: ["$(7, 9)$", "$(4, 9)$", "$(8, 9)$", "$(-1, 9)$"],
        correctAnswer: 0,
        explanation: "The axis of symmetry is $x = -\\frac{16}{2(-2)} = 4$. The point $(1, 9)$ is $3$ units left of the axis, so its mirror image is $3$ units right, at $(7, 9)$. The point $(4, 9)$ uses the axis itself, $(8, 9)$ doubles the axis value, and $(-1, 9)$ reflects across the $y$-axis.",
      },
    ],
  },
  ["How do you find a parabola's axis of symmetry from its two $x$-intercepts?"]: {
    kind: "calc",
    more: [
      {
        question: "The parabola $y = (x + 7)(x - 1)$ is a mirror image of itself across which vertical line?",
        options: ["$x = -3$", "$x = 3$", "$x = -6$", "$x = -4$"],
        correctAnswer: 0,
        explanation: "The $x$-intercepts are $-7$ and $1$, and their average is $\\frac{-7 + 1}{2} = -3$. The line $x = 3$ reads the intercepts as $7$ and $-1$, $x = -6$ adds without halving, and $x = -4$ halves the distance between them instead of averaging.",
      },
      {
        question: "The graph of a quadratic function is symmetric about the line $x = 2$, and one of its zeros is $-5$. What is the other zero?",
        options: ["$7$", "$9$", "$5$", "$-12$"],
        correctAnswer: 1,
        explanation: "The zero $-5$ is $7$ units left of the axis, so the other is $7$ units right: $2 + 7 = 9$. Check: the average of $-5$ and $9$ is $2$. The value $7$ is the distance, $5$ reflects across the $y$-axis, and $-12$ moves $7$ units the wrong way.",
      },
      {
        question: "Which point is the lowest point on the curve $y = (x - 2)(x - 10)$?",
        options: ["$(6, 16)$", "$(6, 20)$", "$(6, -16)$", "$(12, 20)$"],
        correctAnswer: 2,
        explanation: "The intercepts $2$ and $10$ average to $x = 6$, and $y = (6 - 2)(6 - 10) = (4)(-4) = -16$. The point $(6, 16)$ loses the negative sign, $(6, 20)$ uses the $y$-intercept, and $(12, 20)$ adds the intercepts without halving.",
      },
      {
        question: "The cross-section of a drainage channel is a parabola that meets ground level at $x = -4$ and $x = 1$, in meters. At what value of $x$ is the channel deepest?",
        options: ["$\\frac{3}{2}$", "$-\\frac{3}{2}$", "$-3$", "$-\\frac{5}{2}$"],
        correctAnswer: 1,
        explanation: "The deepest point is the vertex, on the axis of symmetry: $\\frac{-4 + 1}{2} = -\\frac{3}{2}$. The value $\\frac{3}{2}$ drops the sign, $-3$ adds without halving, and $-\\frac{5}{2}$ halves the distance of $5$ between the intercepts instead of averaging them.",
      },
      {
        question: "A ball leaves the ground at $t = 0$ seconds and returns to the ground at $t = 7$ seconds. Its height is a quadratic function of $t$. At what time, in seconds, is the ball highest?",
        options: ["$7$", "$14$", "$3.5$", "$1.75$"],
        correctAnswer: 2,
        explanation: "The height is zero at $t = 0$ and $t = 7$, so the vertex is at their average, $\\frac{0 + 7}{2} = 3.5$. The value $7$ is the landing time, $14$ doubles instead of halving, and $1.75$ halves twice.",
      },
      {
        question: "A quadratic function $f(x) = 2x^{2} + bx + c$ has zeros $3$ and $11$. What number is $b$?",
        options: ["$28$", "$-14$", "$-7$", "$-28$"],
        correctAnswer: 3,
        explanation: "The axis is the average of the zeros, $x = 7$, and it also equals $-\\frac{b}{2a} = -\\frac{b}{4}$, so $b = -28$. Check: $2(x - 3)(x - 11) = 2x^{2} - 28x + 66$. The value $28$ has the sign flipped, $-14$ drops the leading coefficient, and $-7$ is just the axis with a negative sign.",
      },
    ],
  },
  ["How do you find the $y$-intercept of a quadratic given in vertex form or factored form?"]: {
    kind: "calc",
    more: [
      {
        question: "At what value of $y$ does the parabola $y = 2(x - 5)^{2} - 30$ cross the vertical axis?",
        options: ["$-30$", "$20$", "$-40$", "$80$"],
        correctAnswer: 1,
        explanation: "Substitute $x = 0$: $y = 2(25) - 30 = 20$. The value $-30$ is $k$, the $y$-coordinate of the vertex; $-40$ forgets to square the $-5$; and $80$ adds the $30$ instead of subtracting it.",
      },
      {
        question: "A curve has equation $y = 3(x - 1)(x - 5)$. What is $y$ at the point where the curve crosses the $y$-axis?",
        options: ["$-15$", "$15$", "$5$", "$3$"],
        correctAnswer: 1,
        explanation: "Substitute $x = 0$: $y = 3(-1)(-5) = 15$. The value $-15$ loses a negative sign, $5$ drops the leading coefficient $3$, and $3$ is only the leading coefficient.",
      },
      {
        question: "A diver's height above the water, in meters, $t$ seconds after leaving a platform is $h(t) = -5(t - 1)^{2} + 15$. How high above the water is the platform?",
        options: ["$15$", "$20$", "$10$", "$1$"],
        correctAnswer: 2,
        explanation: "The platform height is the value at $t = 0$: $h(0) = -5(1) + 15 = 10$. The value $15$ is the maximum height (the $k$ of vertex form), $20$ adds the $5$ instead of subtracting it, and $1$ is the time of the maximum.",
      },
      {
        question: "The parabola $y = -(x + 3)^{2} + 2$ meets the vertical axis at which point?",
        options: ["$(0, -7)$", "$(0, 2)$", "$(0, 11)$", "$(-3, 2)$"],
        correctAnswer: 0,
        explanation: "Substitute $x = 0$: $y = -(3)^{2} + 2 = -9 + 2 = -7$. The point $(0, 2)$ uses $k$ as if the form were standard, $(0, 11)$ drops the negative sign in front of the square, and $(-3, 2)$ is the vertex.",
      },
      {
        question: "The parabola $y = a(x - 2)(x + 6)$ passes through the point $(0, 36)$. What number is $a$?",
        options: ["$-3$", "$3$", "$9$", "$-12$"],
        correctAnswer: 0,
        explanation: "At $x = 0$: $a(-2)(6) = -12a = 36$, so $a = -3$. The value $3$ loses the negative sign from $(0 - 2)$, $9$ divides $36$ by the sum $-2 + 6$ instead of the product, and $-12$ is the product of the two factors, not $a$.",
      },
      {
        question: "The graph of which function crosses the $y$-axis at $y = 12$?",
        options: ["$y = (x - 12)^{2} + 3$", "$y = (x + 3)(x - 12)$", "$y = 2(x - 1)^{2} + 12$", "$y = (x - 2)^{2} + 8$"],
        correctAnswer: 3,
        explanation: "Substituting $x = 0$ into $(x - 2)^{2} + 8$ gives $4 + 8 = 12$. The others give $144 + 3 = 147$, $(3)(-12) = -36$, and $2 + 12 = 14$: a $12$ that is visible in vertex or factored form is not the $y$-intercept.",
      },
    ],
  },
  ["How do you decide where a quadratic function is positive and where it is negative?"]: {
    kind: "calc",
    more: [
      {
        question: "For which values of $x$ is $f(x) = x^{2} - 9x + 14$ negative?",
        options: ["$2 < x < 7$", "$x < 2$ or $x > 7$", "$-7 < x < -2$", "$x < -7$ or $x > -2$"],
        correctAnswer: 0,
        explanation: "$f(x) = (x - 2)(x - 7)$ has zeros $2$ and $7$ and opens up, so it is negative between them: $2 < x < 7$. Outside the zeros it is positive, and the intervals built on $-7$ and $-2$ have the signs of the zeros flipped.",
      },
      {
        question: "For which values of $x$ is $f(x) = -x^{2} + 3x + 10$ negative?",
        options: ["$-2 < x < 5$", "$x < -5$ or $x > 2$", "$-5 < x < 2$", "$x < -2$ or $x > 5$"],
        correctAnswer: 3,
        explanation: "$f(x) = -(x - 5)(x + 2)$ has zeros $-2$ and $5$ and opens down, so it is positive between them and negative outside: $x < -2$ or $x > 5$. The interval $-2 < x < 5$ is where it is positive, and the choices built on $-5$ and $2$ flip the signs of the zeros.",
      },
      {
        question: "For which of these values of $x$ is $f(x) = (x + 3)(x - 4)$ negative?",
        options: ["$-5$", "$0$", "$6$", "$-3$"],
        correctAnswer: 1,
        explanation: "The zeros are $-3$ and $4$ and the parabola opens up, so $f$ is negative only between them; $f(0) = (3)(-4) = -12$. At $-5$ and $6$ the value is $18$, which is positive, and at $-3$ the value is exactly $0$, which is not negative.",
      },
      {
        question: "A drone's height relative to a rooftop, in meters, is $h(t) = t^{2} - 8t + 12$ for $0 \\leq t \\leq 10$ seconds. During which times is the drone below the rooftop ($h < 0$)?",
        options: ["$0 \\leq t < 2$", "$6 < t \\leq 10$", "$2 < t < 6$", "$0 \\leq t < 2$ or $6 < t \\leq 10$"],
        correctAnswer: 2,
        explanation: "$h(t) = (t - 2)(t - 6)$ has zeros $2$ and $6$ and opens up, so it is negative between them: $2 < t < 6$. Before $t = 2$ and after $t = 6$ the height is positive, so each of those intervals, and the two together, describe when the drone is ABOVE the rooftop.",
      },
      {
        question: "A quadratic function $f$ satisfies $f(x) > 0$ exactly when $-1 < x < 3$. Which of these could define $f$?",
        options: ["$f(x) = -(x + 1)(x - 3)$", "$f(x) = (x + 1)(x - 3)$", "$f(x) = -(x - 1)(x + 3)$", "$f(x) = (x - 1)(x + 3)$"],
        correctAnswer: 0,
        explanation: "Positive only BETWEEN the zeros means the parabola opens down, and the zeros must be $-1$ and $3$: $-(x + 1)(x - 3)$. Without the negative sign the function is negative between its zeros, and $(x - 1)(x + 3)$ has zeros $1$ and $-3$.",
      },
      {
        question: "Let $f(x) = -2(x - 1)(x - 9)$. Which statement about $f(5)$ and $f(10)$ is true?",
        options: ["$f(5) < 0$ and $f(10) > 0$", "$f(5) > 0$ and $f(10) > 0$", "$f(5) < 0$ and $f(10) < 0$", "$f(5) > 0$ and $f(10) < 0$"],
        correctAnswer: 3,
        explanation: "The zeros are $1$ and $9$ and the parabola opens down, so $f$ is positive between them and negative outside. $5$ is between the zeros and $10$ is outside: $f(5) = -2(4)(-4) = 32$ and $f(10) = -2(9)(1) = -18$. The other choices ignore the negative leading coefficient or the position of $10$.",
      },
    ],
  },
  ["How do you count the whole numbers that satisfy a quadratic inequality?"]: {
    kind: "calc",
    more: [
      {
        question: "How many integers $x$ satisfy $(x - 2)(x - 9) < 0$?",
        options: ["$7$", "$8$", "$5$", "$6$"],
        correctAnswer: 3,
        explanation: "The product is negative between the zeros, $2 < x < 9$, so the integers are $3$ through $8$: $8 - 3 + 1 = 6$. The value $7$ is $9 - 2$, $8$ counts the zeros even though the inequality is strict, and $5$ is $8 - 3$ without the $+1$.",
      },
      {
        question: "How many integers $x$ satisfy $x^{2} - 13x + 30 \\leq 0$?",
        options: ["$7$", "$8$", "$6$", "$13$"],
        correctAnswer: 1,
        explanation: "$(x - 3)(x - 10) \\leq 0$ for $3 \\leq x \\leq 10$, and with $\\leq$ the zeros count: $10 - 3 + 1 = 8$. The value $7$ forgets the $+1$, $6$ leaves out both zeros, and $13$ adds the zeros.",
      },
      {
        question: "How many integers $x$ satisfy $(x + 5)(x - 3) < 0$?",
        options: ["$8$", "$9$", "$7$", "$2$"],
        correctAnswer: 2,
        explanation: "The zeros are $-5$ and $3$, and the strict inequality leaves them out, so the integers run from $-4$ to $2$: $2 - (-4) + 1 = 7$. The value $8$ is $3 - (-5)$, $9$ includes both zeros, and $2$ is just $5 - 3$.",
      },
      {
        question: "How many integers $x$ satisfy $x^{2} \\leq 30$?",
        options: ["$10$", "$6$", "$11$", "$5$"],
        correctAnswer: 2,
        explanation: "Since $5^{2} = 25$ and $6^{2} = 36$, the integers are $-5$ through $5$: $5 - (-5) + 1 = 11$. The value $10$ forgets $0$, $6$ counts only $0$ through $5$, and $5$ counts only the positive ones.",
      },
      {
        question: "How many whole numbers from $1$ to $20$, inclusive, satisfy $(x - 5)(x - 15) > 0$?",
        options: ["$11$", "$10$", "$8$", "$9$"],
        correctAnswer: 3,
        explanation: "The product is positive OUTSIDE the zeros: $x < 5$ or $x > 15$. That is $1$ through $4$ ($4$ numbers) and $16$ through $20$ ($5$ numbers), a total of $9$. The value $11$ counts $5$ through $15$ instead, and $10$ and $8$ miscount an end of one group.",
      },
      {
        question: "How many POSITIVE integers $x$ satisfy $(x + 3)(x - 4) \\leq 0$?",
        options: ["$4$", "$8$", "$5$", "$3$"],
        correctAnswer: 0,
        explanation: "The inequality holds for $-3 \\leq x \\leq 4$, and the positive integers in that interval are $1, 2, 3, 4$, which is $4$ numbers. The value $8$ counts every integer from $-3$ to $4$, $5$ includes $0$, and $3$ leaves out the zero at $4$ even though $\\leq$ includes it.",
      },
    ],
  },
  ["How do you find a parabola's equation from its vertex and one other point?"]: {
    kind: "calc",
    more: [
      {
        question: "A parabola with equation $y = a(x - 3)^{2} + 2$ passes through the point $(5, 10)$. What is the value of $a$?",
        options: ["$4$", "$2$", "$3$", "$8$"],
        correctAnswer: 1,
        explanation: "Substitute the point: $10 = a(5 - 3)^{2} + 2$, so $4a = 8$ and $a = 2$. The value $4$ forgets to square the $2$, $3$ adds the $2$ to the $10$ instead of subtracting it, and $8$ stops at $4a$.",
      },
      {
        question: "A parabola has vertex $(-2, 9)$ and passes through the point $(0, 1)$. Which equation describes it?",
        options: ["$y = -2(x - 2)^{2} + 9$", "$y = 2(x + 2)^{2} + 9$", "$y = -4(x + 2)^{2} + 9$", "$y = -2(x + 2)^{2} + 9$"],
        correctAnswer: 3,
        explanation: "Start from $y = a(x + 2)^{2} + 9$ and substitute $(0, 1)$: $1 = 4a + 9$, so $a = -2$. Writing $(x - 2)^{2}$ puts the vertex at $x = 2$, $a = 2$ drops the sign, and $a = -4$ forgets to square the $2$.",
      },
      {
        question: "A parabola has vertex $(4, -3)$ and passes through the point $(6, 5)$. What is the $y$-coordinate of the point on the parabola where $x = 7$?",
        options: ["$6$", "$3$", "$15$", "$21$"],
        correctAnswer: 2,
        explanation: "$5 = a(6 - 4)^{2} - 3$ gives $4a = 8$, so $a = 2$ and $y = 2(x - 4)^{2} - 3$. At $x = 7$: $y = 2(9) - 3 = 15$. The value $6$ uses $a = 1$, $3$ forgets to square the $3$, and $21$ adds the $3$.",
      },
      {
        question: "A parabola has vertex $(2, -7)$ and $y$-intercept $5$. When its equation is written as $y = ax^{2} + bx + c$, what is the value of $a$?",
        options: ["$6$", "$12$", "$4$", "$3$"],
        correctAnswer: 3,
        explanation: "Use $y = a(x - 2)^{2} - 7$ with the point $(0, 5)$: $5 = 4a - 7$, so $4a = 12$ and $a = 3$. The value $6$ forgets to square the $-2$, $12$ stops at $4a$, and $4$ is only the value of $(0 - 2)^{2}$.",
      },
      {
        question: "An arch is a parabola whose highest point is $(6, 9)$, in meters, and it meets the ground at $(0, 0)$. Which equation describes the arch?",
        options: ["$y = \\frac{1}{4}(x - 6)^{2} + 9$", "$y = -\\frac{1}{4}(x - 6)^{2} + 9$", "$y = -\\frac{1}{4}(x + 6)^{2} + 9$", "$y = -\\frac{3}{2}(x - 6)^{2} + 9$"],
        correctAnswer: 1,
        explanation: "Substitute $(0, 0)$ into $y = a(x - 6)^{2} + 9$: $0 = 36a + 9$, so $a = -\\frac{1}{4}$. A positive $a$ would open upward and never reach the ground, $(x + 6)^{2}$ moves the vertex to $x = -6$, and $-\\frac{3}{2}$ forgets to square the $6$.",
      },
      {
        question: "A parabola has vertex $(5, -18)$ and passes through the point $(6, -16)$. What are its $x$-intercepts?",
        options: ["$2$ and $8$", "$-8$ and $-2$", "$-4$ and $14$", "$1$ and $9$"],
        correctAnswer: 0,
        explanation: "$-16 = a(1)^{2} - 18$ gives $a = 2$, so $y = 2(x - 5)^{2} - 18$. Setting $y = 0$: $(x - 5)^{2} = 9$, so $x = 5 \\pm 3$, which is $2$ and $8$. The negative pair uses $(x + 5)^{2}$, $-4$ and $14$ skip the square root, and $1$ and $9$ take the wrong root.",
      },
    ],
  },
  ["How do you find the points where a line and a parabola intersect?"]: {
    kind: "calc",
    more: [
      {
        question: "The graphs of $y = x^{2} + x - 6$ and $y = 2x$ intersect at two points. Which is the point with a negative $x$-coordinate?",
        options: ["$(-2, 0)$", "$(-3, -6)$", "$(-2, -4)$", "$(3, 6)$"],
        correctAnswer: 2,
        explanation: "Setting them equal gives $x^{2} - x - 6 = 0$, so $x = 3$ or $x = -2$, and the line gives $y = 2(-2) = -4$. $(-2, 0)$ uses the $0$ of the solved equation as the $y$-value instead of substituting into the line. $(-3, -6)$ flips the signs of the roots, and $(3, 6)$ is the other intersection, where $x$ is positive.",
      },
      {
        question: "The line $y = x + 2$ crosses the parabola $y = x^{2} - 5x + 7$ at two points. What is the $y$-coordinate of the point farther to the right?",
        options: ["$5$", "$3$", "$0$", "$7$"],
        correctAnswer: 3,
        explanation: "Setting them equal gives $x^{2} - 6x + 5 = 0$, so $x = 1$ or $x = 5$; the point farther right has $y = 5 + 2 = 7$. $5$ is that point's $x$-coordinate, not its $y$-coordinate. $3$ is the $y$-coordinate of the other point, at $x = 1$, and $0$ is the right side of the solved equation.",
      },
      {
        question: "To find where the line $y = 3x + 5$ meets the parabola $y = x^{2} + 4x - 1$, which equation should be solved for $x$?",
        options: ["$x^{2} + x - 6 = 0$", "$x^{2} + 7x + 4 = 0$", "$x^{2} + x + 4 = 0$", "$x^{2} + 7x - 6 = 0$"],
        correctAnswer: 0,
        explanation: "Set $x^{2} + 4x - 1 = 3x + 5$ and subtract $3x + 5$ from both sides: $x^{2} + x - 6 = 0$. $x^{2} + 7x + 4 = 0$ adds the line instead of subtracting it. $x^{2} + x + 4 = 0$ adds the $5$ instead of subtracting it, and $x^{2} + 7x - 6 = 0$ adds the $3x$ instead of subtracting it.",
      },
      {
        question: "At which two values of $x$ does the parabola $y = 2x^{2} - 3x$ meet the line $y = x + 6$?",
        options: ["$1$ and $-3$", "$-1$ and $3$", "$0$ and $1.5$", "$5$ and $9$"],
        correctAnswer: 1,
        explanation: "$2x^{2} - 3x = x + 6$ gives $2x^{2} - 4x - 6 = 0$, or $x^{2} - 2x - 3 = 0$, so $x = -1$ or $x = 3$. \"$1$ and $-3$\" flips the signs of the roots. \"$0$ and $1.5$\" are the zeros of the parabola alone, and \"$5$ and $9$\" are the $y$-values of the two intersection points.",
      },
      {
        question: "The parabola $y = -x^{2} + 4$ and the line $y = x + 2$ intersect at two points. Which pair lists both points?",
        options: ["$(-1, 1)$ and $(2, 4)$", "$(1, 0)$ and $(-2, 0)$", "$(1, 3)$ and $(-2, 4)$", "$(1, 3)$ and $(-2, 0)$"],
        correctAnswer: 3,
        explanation: "$-x^{2} + 4 = x + 2$ gives $x^{2} + x - 2 = 0$, so $x = 1$ or $x = -2$; the line gives $y = 3$ and $y = 0$. The pair with $x = -1$ and $x = 2$ flips the signs of the roots. The pair with both $y$-values $0$ never substitutes into the line, and $(-2, 4)$ is not on the line, since $-2 + 2 = 0$.",
      },
      {
        question: "A ball's path is $y = -x^{2} + 6x$ and the surface of a hill is the line $y = 2x$, with $x$ and $y$ in meters. The ball starts at the origin. At what height $y$, in meters, does the ball land on the hill?",
        options: ["$8$", "$4$", "$9$", "$6$"],
        correctAnswer: 0,
        explanation: "$-x^{2} + 6x = 2x$ gives $x^{2} - 4x = 0$, so $x = 0$ (the start) or $x = 4$, and the line gives $y = 2(4) = 8$. $4$ is the landing point's $x$-coordinate, not its height. $9$ is the ball's greatest height, at $x = 3$, and $6$ is the coefficient of $x$ in the path.",
      },
    ],
  },
  ["How do you tell how many times a line and a parabola intersect without solving?"]: {
    kind: "calc",
    more: [
      {
        question: "At how many points does the line $y = x + 2$ intersect the parabola $y = x^{2} + 3x + 5$?",
        options: ["$1$", "$0$", "$2$", "$3$"],
        correctAnswer: 1,
        explanation: "Setting them equal gives $x^{2} + 2x + 3 = 0$, whose discriminant is $4 - 12 = -8$. A negative discriminant means no intersection points. One point would need a discriminant of $0$ and two points a positive one, and a line can never meet a parabola three times.",
      },
      {
        question: "The line $y = 2x - 2$ and the parabola $y = x^{2} - 4x + 7$ are set equal and written in standard form. What is the discriminant, and what does it show?",
        options: ["$0$, so one point", "$72$, so two points", "$-36$, so no points", "$36$, so two points"],
        correctAnswer: 0,
        explanation: "Setting them equal gives $x^{2} - 6x + 9 = 0$, and $(-6)^{2} - 4(1)(9) = 36 - 36 = 0$, so the line is tangent and there is one point. $72$ adds $4ac$ instead of subtracting it. $-36$ leaves out $b^{2}$, and $36$ leaves out $4ac$.",
      },
      {
        question: "The line $y = 6x - 2$ is tangent to the parabola $y = x^{2} + k$, where $k$ is a constant. What is the value of $k$?",
        options: ["$9$", "$11$", "$-7$", "$7$"],
        correctAnswer: 3,
        explanation: "Setting them equal gives $x^{2} - 6x + (k + 2) = 0$. Tangent means the discriminant is $0$: $36 - 4(k + 2) = 0$, so $k + 2 = 9$ and $k = 7$. $9$ forgets to move the $-2$ across. $11$ moves it with the wrong sign, using $k - 2 = 9$, and $-7$ flips the sign of the answer.",
      },
      {
        question: "The line $y = mx$, where $m$ is a positive constant, meets the parabola $y = x^{2} + 9$ at exactly one point. What is the value of $m$?",
        options: ["$3$", "$36$", "$6$", "$9$"],
        correctAnswer: 2,
        explanation: "Setting them equal gives $x^{2} - mx + 9 = 0$. One point means the discriminant is $0$: $m^{2} - 36 = 0$, so $m = 6$. $36$ is $m^{2}$, before taking the square root. $3$ is the square root of $9$ alone, leaving out the $4$ in $4ac$, and $9$ repeats the constant term.",
      },
      {
        question: "For which values of the constant $c$ does the line $y = 2x + 1$ intersect the parabola $y = x^{2} - 2x + c$ at two points?",
        options: ["$c < 5$", "$c > 5$", "$c < 4$", "$c = 5$"],
        correctAnswer: 0,
        explanation: "Setting them equal gives $x^{2} - 4x + (c - 1) = 0$. Two points need a positive discriminant: $16 - 4(c - 1) > 0$, so $c - 1 < 4$ and $c < 5$. $c > 5$ reverses the inequality and gives no points. $c = 5$ is the tangent case with one point, and $c < 4$ forgets to move the $1$ across.",
      },
      {
        question: "A hanging cable follows $y = -x^{2} + 2x + 3$ and a laser beam follows $y = -x + 1$. At how many points does the beam cross the cable?",
        options: ["$0$", "$1$", "$2$", "$4$"],
        correctAnswer: 2,
        explanation: "Setting them equal gives $-x^{2} + 3x + 2 = 0$, or $x^{2} - 3x - 2 = 0$, whose discriminant is $9 + 8 = 17$. A positive discriminant means two crossing points. Getting $9 - 8 = 1$ by dropping the negative sign still gives two, zero would need a negative discriminant, one would need $0$, and a line cannot cross a parabola four times.",
      },
    ],
  },
  ["When does a horizontal line $y = c$ meet a parabola at exactly one point?"]: {
    kind: "calc",
    more: [
      {
        question: "The horizontal line $y = c$ touches the parabola $y = x^{2} - 8x + 10$ at exactly one point. What is the value of $c$?",
        options: ["$4$", "$10$", "$6$", "$-6$"],
        correctAnswer: 3,
        explanation: "The line must pass through the vertex. The vertex is at $x = \\frac{8}{2} = 4$, where $y = 16 - 32 + 10 = -6$, so $c = -6$. $4$ is the vertex's $x$-coordinate, not its $y$-coordinate. $10$ is the $y$-intercept, where the line meets the parabola twice, and $6$ drops the negative sign.",
      },
      {
        question: "At how many points does the horizontal line $y = 3$ meet the parabola $y = 2(x - 1)^{2} + 7$?",
        options: ["$1$", "$2$", "$0$", "$3$"],
        correctAnswer: 2,
        explanation: "The parabola opens upward from its vertex $(1, 7)$, so its lowest $y$-value is $7$. The line $y = 3$ lies below the vertex, on the side the parabola opens away from, so there are no points. One point happens only at $y = 7$, two points happen for lines above $7$, and three is never possible.",
      },
      {
        question: "For which values of $c$ does the horizontal line $y = c$ meet the parabola $y = -(x + 2)^{2} + 9$ at two points?",
        options: ["$c > 9$", "$c < 9$", "$c = 9$", "$c < -2$"],
        correctAnswer: 1,
        explanation: "The parabola opens downward from its vertex $(-2, 9)$, so every horizontal line below the vertex, $c < 9$, crosses it twice. $c = 9$ passes through the vertex and gives one point. $c > 9$ is above the vertex and gives none, and $c < -2$ uses the vertex's $x$-coordinate instead of its $y$-coordinate.",
      },
      {
        question: "The horizontal line $y = 2$ meets the parabola $y = x^{2} + 6x + k$ at exactly one point, where $k$ is a constant. What is the value of $k$?",
        options: ["$11$", "$-7$", "$2$", "$9$"],
        correctAnswer: 0,
        explanation: "The vertex is at $x = -3$, where $y = 9 - 18 + k = k - 9$. One point means the vertex's $y$-coordinate is $2$: $k - 9 = 2$, so $k = 11$. $-7$ solves $k + 9 = 2$, a sign slip in the vertex value. $2$ treats $k$ as the vertex height, and $9$ is the number that completes the square.",
      },
      {
        question: "A horizontal line meets the parabola $y = (x - 5)(x + 1)$ at exactly one point. What is the equation of the line?",
        options: ["$y = 2$", "$y = -5$", "$y = -9$", "$y = 9$"],
        correctAnswer: 2,
        explanation: "The zeros are $5$ and $-1$, so the vertex is at $x = 2$, where $y = (-3)(3) = -9$; the line is $y = -9$. $y = 2$ uses the vertex's $x$-coordinate as the height. $y = -5$ passes through the $y$-intercept and crosses the parabola twice, and $y = 9$ drops the negative sign and also crosses twice.",
      },
      {
        question: "The edge of a tunnel arch follows $y = -x^{2} + 4x + 3$, in meters. A straight horizontal beam is fixed at a height of $5$ meters. At how many points does the beam's line meet the arch?",
        options: ["$0$", "$2$", "$1$", "$4$"],
        correctAnswer: 1,
        explanation: "The vertex is at $x = 2$, where $y = -4 + 8 + 3 = 7$, and the arch opens downward. The line $y = 5$ lies below the vertex, on the side the parabola opens toward, so it meets the arch twice. One point would need a height of exactly $7$, none a height above $7$, and four is never possible.",
      },
    ],
  },
}
