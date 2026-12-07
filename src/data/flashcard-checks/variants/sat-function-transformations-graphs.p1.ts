import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-function-transformations-graphs`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What does the graph of $y = |x|$ look like?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The point $(a, 9)$ is on the graph of $y = |x|$, and $a < 0$. What is the value of $a$?`,
        options: [r`$9$`, r`$-3$`, r`$-9$`, r`$3$`],
        correctAnswer: 2,
        explanation: r`On the left side of the V the function equals $-x$, so $-a = 9$ and $a = -9$. The value $9$ is the point on the right side, which has $a > 0$. The values $3$ and $-3$ come from taking a square root, which belongs to $y = x^{2}$, not to $y = |x|$.`,
      },
      {
        question: r`The horizontal line $y = 7$ meets the graph of $y = |x|$ at two points. What is the distance between those two points?`,
        options: [r`$14$`, r`$7$`, r`$3.5$`, r`$49$`],
        correctAnswer: 0,
        explanation: r`The V reaches height $7$ at $x = -7$ and at $x = 7$, and those points are $7 - (-7) = 14$ apart. $7$ counts only one side of the V, $3.5$ halves instead of doubling, and $49$ squares the $7$.`,
      },
      {
        question: r`What is the slope of the graph of $y = |x|$ between the point where $x = -8$ and the point where $x = -3$?`,
        options: [r`$1$`, r`$-5$`, r`$5$`, r`$-1$`],
        correctAnswer: 3,
        explanation: r`Both points are on the left side of the V: $(-8, 8)$ and $(-3, 3)$. The slope is $\frac{3 - 8}{-3 - (-8)} = \frac{-5}{5} = -1$. A slope of $1$ belongs to the right side, and $-5$ or $5$ is only the change in $y$ or in $x$, not their ratio.`,
      },
      {
        question: r`A point moves along the graph of $y = |x|$ from the point where $x = -3$ to the point where $x = 5$. How does its $y$-coordinate at the end compare with its $y$-coordinate at the start?`,
        options: [r`It is $8$ greater`, r`It is $2$ greater`, r`It is $2$ less`, r`It is $8$ less`],
        correctAnswer: 1,
        explanation: r`The start is $(-3, 3)$ and the end is $(5, 5)$, so the $y$-coordinate ends $5 - 3 = 2$ greater. A change of $8$ is the change in $x$, which treats the graph as the line $y = x$. The "less" choices have the direction of the change backward.`,
      },
      {
        question: r`The function $f$ is defined by $f(x) = |x|$. What is the value of $f(-12) + f(5)$?`,
        options: [r`$17$`, r`$7$`, r`$-7$`, r`$-17$`],
        correctAnswer: 0,
        explanation: r`On the left side of the V the height is $-x$, so $f(-12) = 12$, and $f(5) = 5$, giving $12 + 5 = 17$. The value $-7$ keeps $-12$ as it is, $7$ is $|-12 + 5|$, and $-17$ makes both outputs negative, which the graph never is.`,
      },
      {
        question: r`How many points on the graph of $y = |x|$ have a $y$-coordinate of $-4$?`,
        options: [r`$1$`, r`$2$`, r`$0$`, r`$4$`],
        correctAnswer: 2,
        explanation: r`The V has its lowest point at the origin, so no point of the graph is below the $x$-axis and the count is $0$. Two points would be right for $y = 4$, at $x = -4$ and $x = 4$. One point happens only at the vertex, where $y = 0$.`,
      },
    ],
  },
  [r`How do you tell how many solutions $f(x) = k$ has from a graph of $f$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The graph of $y = f(x)$ is a parabola that opens upward and has its vertex at $(-2, 5)$. How many solutions does the equation $f(x) = 3$ have?`,
        options: [r`$1$`, r`$0$`, r`$2$`, r`$3$`],
        correctAnswer: 1,
        explanation: r`The lowest point of the graph is at height $5$, so the horizontal line $y = 3$ passes below the whole parabola and never meets it: $0$ solutions. Two solutions would need a line above the vertex, and one solution needs the line $y = 5$ through the vertex.`,
      },
      {
        question: r`The graph of $y = f(x)$ is a parabola that opens downward and has its vertex at $(4, 9)$. For which value of $k$ does the equation $f(x) = k$ have exactly one solution?`,
        options: [r`$k = 4$`, r`$k = 0$`, r`$k = -9$`, r`$k = 9$`],
        correctAnswer: 3,
        explanation: r`A horizontal line meets a parabola exactly once only when it passes through the vertex, which is at height $9$, so $k = 9$. $k = 4$ uses the vertex's $x$-coordinate. The lines $y = 0$ and $y = -9$ are below the vertex of a parabola that opens downward, so each meets it twice.`,
      },
      {
        question: r`The graph of $y = f(x)$ is a V that opens upward with its lowest point at $(6, -4)$. How many solutions does the equation $f(x) = -4$ have?`,
        options: [r`$1$`, r`$0$`, r`$2$`, r`$6$`],
        correctAnswer: 0,
        explanation: r`The line $y = -4$ touches the V only at its lowest point, $(6, -4)$, so there is $1$ solution, $x = 6$. Two solutions need a line above the lowest point and zero need a line below it. $6$ is the solution itself, not the number of solutions.`,
      },
      {
        question: r`Moving left to right, the graph of $y = f(x)$ rises from far below the $x$-axis to a high point at $(-1, 5)$, falls to a low point at $(2, 1)$, and then rises without end. How many solutions does $f(x) = 3$ have?`,
        options: [r`$1$`, r`$2$`, r`$3$`, r`$4$`],
        correctAnswer: 2,
        explanation: r`The line $y = 3$ is between the low point's height $1$ and the high point's height $5$. It meets the graph once on the first rise, once on the fall, and once on the last rise: $3$ solutions. A count of $1$ would fit a line above $5$ or below $1$, and $2$ fits only $y = 5$ or $y = 1$.`,
      },
      {
        question: r`The horizontal line $y = 5$ meets the graph of $y = f(x)$ at exactly two points, $(-2, 5)$ and $(6, 5)$. What are the solutions to the equation $f(x) = 5$?`,
        options: [r`$x = 2$ and $x = -6$`, r`$x = 0$ and $x = 5$`, r`$x = 5$ and $x = -5$`, r`$x = -2$ and $x = 6$`],
        correctAnswer: 3,
        explanation: r`Each meeting point is one solution, and the solution is the point's $x$-coordinate: $x = -2$ and $x = 6$. Changing both signs gives $2$ and $-6$, which are not on the line. The choices that include $5$ use the $y$-value $k$ as if it were a solution.`,
      },
      {
        question: r`The graph of $y = f(x)$ is W-shaped: it has low points at $(-3, -2)$ and $(3, -2)$, a high point between them at $(0, 4)$, and it rises without end on the far left and far right. How many solutions does $f(x) = 1$ have?`,
        options: [r`$2$`, r`$4$`, r`$3$`, r`$1$`],
        correctAnswer: 1,
        explanation: r`The line $y = 1$ is above both low points and below the middle high point, so it crosses each of the four arms of the W once: $4$ solutions. Three solutions happen only for $y = 4$, through the middle peak, and two happen for $y = -2$ or for any line above $4$.`,
      },
    ],
  },
  [r`How does $f(x - h)$ transform the graph of $f(x)$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The graph of $y = f(x)$ is a parabola with vertex $(2, -3)$. The function $g$ is defined by $g(x) = f(x - 6)$. What is the vertex of the graph of $y = g(x)$?`,
        options: [r`$(8, -3)$`, r`$(-4, -3)$`, r`$(2, 3)$`, r`$(2, -9)$`],
        correctAnswer: 0,
        explanation: r`$f(x - 6)$ shifts the graph RIGHT $6$, so the vertex moves from $x = 2$ to $x = 8$ and its height stays $-3$: $(8, -3)$. $(-4, -3)$ shifts left, following the minus sign. The other two change the $y$-coordinate, which an inside change does not touch.`,
      },
      {
        question: r`For a function $f$, $f(3) = 11$. The function $g$ is defined by $g(x) = f(x + 5)$. For which value of $x$ must $g(x) = 11$?`,
        options: [r`$x = 8$`, r`$x = 15$`, r`$x = -2$`, r`$x = 6$`],
        correctAnswer: 2,
        explanation: r`$g(x) = f(x + 5)$ equals $f(3)$ when $x + 5 = 3$, so $x = -2$. The graph has shifted LEFT $5$. $x = 8$ shifts right, following the plus sign. $x = 15$ multiplies $3$ by $5$, and $x = 6$ does not make the input of $f$ equal to $3$.`,
      },
      {
        question: r`A designer slides a logo's outline curve, the graph of $y = f(x)$, $9$ units to the left on a coordinate grid to get the graph of $y = g(x)$. Which rule defines $g$?`,
        options: [r`$g(x) = f(x - 9)$`, r`$g(x) = f(x + 9)$`, r`$g(x) = f(x) + 9$`, r`$g(x) = f(x) - 9$`],
        correctAnswer: 1,
        explanation: r`A shift left by $9$ is written inside the function with the opposite sign: $f(x + 9)$. $f(x - 9)$ shifts right $9$. Adding or subtracting $9$ outside the function moves the graph up or down, not sideways.`,
      },
      {
        question: r`The function $f$ is defined by $f(x) = (x - 1)^{2}$, and $g$ is defined by $g(x) = f(x - 4)$. At which value of $x$ does $g$ reach its minimum?`,
        options: [r`$x = -3$`, r`$x = 4$`, r`$x = -5$`, r`$x = 5$`],
        correctAnswer: 3,
        explanation: r`$f$ has its minimum at $x = 1$. $f(x - 4)$ shifts the graph RIGHT $4$, so the minimum of $g$ is at $x = 1 + 4 = 5$ (indeed $g(x) = (x - 5)^{2}$). $x = -3$ shifts left instead, $x = 4$ ignores where $f$ started, and $x = -5$ has the sign reversed.`,
      },
      {
        question: r`The function $h$ gives the temperature in city A $t$ hours after midnight. City B follows the same temperature pattern, but everything happens $3$ hours later than in city A. Which expression gives the temperature in city B $t$ hours after midnight?`,
        options: [r`$h(t + 3)$`, r`$h(t) - 3$`, r`$h(t - 3)$`, r`$h(t) + 3$`],
        correctAnswer: 2,
        explanation: r`City B at time $t$ matches city A three hours earlier, at time $t - 3$, so the expression is $h(t - 3)$: the graph shifted RIGHT $3$. $h(t + 3)$ would make city B run $3$ hours ahead. The other two change the temperature by $3$ degrees instead of shifting the time.`,
      },
      {
        question: r`The graph of $y = f(x)$ crosses the $x$-axis only at $x = -2$ and $x = 6$. The function $g$ is defined by $g(x) = f(x - 3)$. At which values of $x$ does the graph of $y = g(x)$ cross the $x$-axis?`,
        options: [r`$1$ and $9$`, r`$-5$ and $3$`, r`$-6$ and $18$`, r`$-2$ and $6$`],
        correctAnswer: 0,
        explanation: r`$f(x - 3)$ shifts the graph RIGHT $3$, so each crossing moves $3$ to the right: $-2 + 3 = 1$ and $6 + 3 = 9$. The pair $-5$ and $3$ shifts left, following the minus sign. $-6$ and $18$ multiplies by $3$, and $-2$ and $6$ leaves the graph where it was.`,
      },
    ],
  },
  [r`How does $f(x) + k$ transform the graph of $f(x)$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The point $(4, -1)$ is on the graph of $y = f(x)$. The function $g$ is defined by $g(x) = f(x) + 6$. Which point must be on the graph of $y = g(x)$?`,
        options: [r`$(10, -1)$`, r`$(-2, -1)$`, r`$(4, -7)$`, r`$(4, 5)$`],
        correctAnswer: 3,
        explanation: r`Adding $6$ outside the function raises every point $6$ units: $-1 + 6 = 5$, with $x$ still $4$, so $(4, 5)$. $(10, -1)$ and $(-2, -1)$ move the point sideways, which is what a change inside the function does. $(4, -7)$ moves it down instead of up.`,
      },
      {
        question: r`The graph of $y = f(x)$ has its $y$-intercept at $(0, 3)$. The function $g$ is defined by $g(x) = f(x) - 8$. What is the $y$-intercept of the graph of $y = g(x)$?`,
        options: [r`$(0, 11)$`, r`$(0, -5)$`, r`$(-8, 3)$`, r`$(8, 3)$`],
        correctAnswer: 1,
        explanation: r`Subtracting $8$ outside lowers every point $8$ units, so the intercept goes from height $3$ to $3 - 8 = -5$: $(0, -5)$. $(0, 11)$ shifts up. The other two shift the point left or right, and they are not even on the $y$-axis.`,
      },
      {
        question: r`The range of a function $f$ is $y \geq -4$. The function $g$ is defined by $g(x) = f(x) + 10$. What is the range of $g$?`,
        options: [r`$y \geq -14$`, r`$y \geq -4$`, r`$y \geq 6$`, r`$y \leq 6$`],
        correctAnswer: 2,
        explanation: r`Every output of $f$ goes up by $10$, so the least output goes from $-4$ to $6$ and the range is $y \geq 6$. $y \geq -14$ shifts down. $y \geq -4$ treats the shift as sideways, which would leave the range alone, and $y \leq 6$ flips the graph, which a shift never does.`,
      },
      {
        question: r`The point $(2, 7)$ is on the graph of $y = f(x)$, and the point $(2, 3)$ is on the graph of $y = g(x)$, where $g(x) = f(x) + k$. What is the value of $k$?`,
        options: [r`$-4$`, r`$4$`, r`$10$`, r`$-10$`],
        correctAnswer: 0,
        explanation: r`$g(2) = f(2) + k$, so $3 = 7 + k$ and $k = -4$: the graph moved DOWN $4$. $k = 4$ has the direction backward. $10$ and $-10$ come from adding the two heights instead of subtracting them.`,
      },
      {
        question: r`The function $f$ gives the cost, in dollars, of printing $n$ posters. A shop adds a flat delivery fee of 12 dollars to every order. Which expression gives the total cost, in dollars, of an order of $n$ posters?`,
        options: [r`$f(n + 12)$`, r`$f(n) + 12$`, r`$12f(n)$`, r`$f(n - 12)$`],
        correctAnswer: 1,
        explanation: r`The fee is added to the output, the cost, so the total is $f(n) + 12$: the graph shifted up $12$. $f(n + 12)$ and $f(n - 12)$ change the number of posters instead of the cost. $12f(n)$ multiplies the cost by $12$.`,
      },
      {
        question: r`For a function $f$, $f(1) = 9$ and $f(6) = 2$. The function $g$ is defined by $g(x) = f(x) - 2$. Which point must be an $x$-intercept of the graph of $y = g(x)$?`,
        options: [r`$(4, 0)$`, r`$(8, 0)$`, r`$(1, 0)$`, r`$(6, 0)$`],
        correctAnswer: 3,
        explanation: r`The graph moves DOWN $2$, so the point $(6, 2)$ on $f$ lands at $(6, 0)$ on $g$: $g(6) = 2 - 2 = 0$. $(4, 0)$ and $(8, 0)$ move the point sideways by $2$, which is what a change inside the function does. $g(1) = 9 - 2 = 7$, so $(1, 0)$ is not on the graph.`,
      },
    ],
  },
  [r`What do $-f(x)$ and $f(-x)$ do to the graph of $f$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The point $(3, -7)$ is on the graph of $y = f(x)$. Which point must be on the graph of $y = -f(x)$?`,
        options: [r`$(-3, -7)$`, r`$(-3, 7)$`, r`$(3, 7)$`, r`$(-7, 3)$`],
        correctAnswer: 2,
        explanation: r`The negative outside changes the sign of every $y$-value and leaves $x$ alone: $(3, 7)$. $(-3, -7)$ is the reflection across the $y$-axis, from $f(-x)$. $(-3, 7)$ changes both signs, and $(-7, 3)$ swaps the coordinates.`,
      },
      {
        question: r`A function $f$ has a maximum value of $10$, which occurs at $x = 2$. The function $g$ is defined by $g(x) = -f(x)$. Which statement about $g$ is true?`,
        options: [r`It has a maximum of $-10$ at $x = 2$`, r`It has a minimum of $10$ at $x = -2$`, r`It has a maximum of $10$ at $x = -2$`, r`It has a minimum of $-10$ at $x = 2$`],
        correctAnswer: 3,
        explanation: r`$-f(x)$ reflects the graph across the $x$-axis, so the highest point $(2, 10)$ becomes the lowest point $(2, -10)$: a minimum of $-10$ at $x = 2$. Calling it a maximum forgets that the flip turns a peak into a valley. The choices at $x = -2$ reflect left and right, which is $f(-x)$.`,
      },
      {
        question: r`The graph of $y = f(x)$ crosses the $x$-axis only at $x = -5$ and $x = 2$. At which values of $x$ does the graph of $y = f(-x)$ cross the $x$-axis?`,
        options: [r`$-2$ and $5$`, r`$-5$ and $2$`, r`$2$ and $5$`, r`$-5$ and $-2$`],
        correctAnswer: 0,
        explanation: r`$f(-x)$ reflects the graph across the $y$-axis, so every $x$-value changes sign: $-5$ becomes $5$ and $2$ becomes $-2$. Keeping $-5$ and $2$ is what $-f(x)$ would do, since points on the $x$-axis do not move in that flip. The other two change the sign of only one crossing.`,
      },
      {
        question: r`The graph of $y = f(x)$ is a line with slope $3$ and $y$-intercept $4$. Which describes the graph of $y = f(-x)$?`,
        options: [r`Slope $3$, $y$-intercept $-4$`, r`Slope $-3$, $y$-intercept $4$`, r`Slope $-3$, $y$-intercept $-4$`, r`Slope $3$, $y$-intercept $4$`],
        correctAnswer: 1,
        explanation: r`$f(x) = 3x + 4$, so $f(-x) = 3(-x) + 4 = -3x + 4$: slope $-3$, $y$-intercept $4$. A flip across the $y$-axis leaves the point on the $y$-axis where it is. Slope $3$ with intercept $-4$ is $-f(-x)$, and slope $-3$ with intercept $-4$ is $-f(x)$.`,
      },
      {
        question: r`For every point $(x, y)$ on the graph of a function $f$, the point $(x, -y)$ is on the graph of a function $g$. Which equation defines $g$?`,
        options: [r`$g(x) = f(-x)$`, r`$g(x) = -f(-x)$`, r`$g(x) = f(x) - 1$`, r`$g(x) = -f(x)$`],
        correctAnswer: 3,
        explanation: r`Every $y$-value changes sign and every $x$-value stays, which is the reflection across the $x$-axis: $g(x) = -f(x)$. $f(-x)$ changes the sign of $x$ instead. $-f(-x)$ changes both signs, and $f(x) - 1$ only lowers the graph by $1$.`,
      },
      {
        question: r`The function $f$ is defined by $f(x) = x^{2} - 6x$. Which expression is equal to $f(-x)$?`,
        options: [r`$x^{2} + 6x$`, r`$-x^{2} + 6x$`, r`$-x^{2} - 6x$`, r`$x^{2} - 6x$`],
        correctAnswer: 0,
        explanation: r`Replace $x$ with $-x$: $(-x)^{2} - 6(-x) = x^{2} + 6x$. $-x^{2} + 6x$ is $-f(x)$, the negative outside. $-x^{2} - 6x$ forgets that $(-x)^{2}$ is positive, and $x^{2} - 6x$ is $f$ unchanged.`,
      },
    ],
  },
  [r`What does $a \cdot f(x)$ do to a graph, and what does $f(bx)$ do?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The point $(-3, 4)$ is on the graph of $y = f(x)$. Which point must be on the graph of $y = 5f(x)$?`,
        options: [r`$(-15, 4)$`, r`$(-3, 20)$`, r`$(-15, 20)$`, r`$(-3, 9)$`],
        correctAnswer: 1,
        explanation: r`$5f(x)$ multiplies every $y$-value by $5$ and leaves $x$ alone: $(-3, 20)$. $(-15, 4)$ multiplies $x$ instead, and $(-15, 20)$ multiplies both. $(-3, 9)$ adds $5$, which is what $f(x) + 5$ does.`,
      },
      {
        question: r`The point $(10, -6)$ is on the graph of $y = f(x)$. Which point must be on the graph of $y = f(5x)$?`,
        options: [r`$(2, -6)$`, r`$(50, -6)$`, r`$(10, -30)$`, r`$(2, -30)$`],
        correctAnswer: 0,
        explanation: r`$f(5x)$ divides every $x$-value by $5$ and leaves $y$ alone: $(2, -6)$. Check: at $x = 2$ the input of $f$ is $5(2) = 10$. $(50, -6)$ multiplies $x$ by $5$ instead of dividing. The choices with $-30$ multiply $y$, which is what $5f(x)$ does.`,
      },
      {
        question: r`The graph of $y = f(x)$ crosses the $x$-axis only at $x = -8$ and $x = 12$. At which values of $x$ does the graph of $y = f(4x)$ cross the $x$-axis?`,
        options: [r`$-32$ and $48$`, r`$-8$ and $12$`, r`$-4$ and $16$`, r`$-2$ and $3$`],
        correctAnswer: 3,
        explanation: r`$f(4x)$ divides every $x$-value by $4$: $-8 \div 4 = -2$ and $12 \div 4 = 3$. Multiplying by $4$ gives $-32$ and $48$, the opposite change. The crossings would stay at $-8$ and $12$ for $4f(x)$, and $-4$ and $16$ adds $4$ instead.`,
      },
      {
        question: r`The maximum value of a function $f$ is $7$. The function $g$ is defined by $g(x) = 4f(x)$. What is the maximum value of $g$?`,
        options: [r`$7$`, r`$11$`, r`$28$`, r`$1.75$`],
        correctAnswer: 2,
        explanation: r`$4f(x)$ multiplies every $y$-value by $4$, so the greatest one becomes $4 \times 7 = 28$. It would stay $7$ for $f(4x)$, which changes only $x$-values. $11$ adds $4$, and $1.75$ divides by $4$.`,
      },
      {
        question: r`The point $(6, 2)$ is on the graph of $y = f(x)$ and the point $(6, 14)$ is on the graph of $y = g(x)$, where $g(x) = a \cdot f(x)$. What is the value of $a$?`,
        options: [r`$7$`, r`$12$`, r`$\frac{1}{7}$`, r`$28$`],
        correctAnswer: 0,
        explanation: r`$g(6) = a \cdot f(6)$, so $14 = 2a$ and $a = 7$. $12$ is the difference $14 - 2$, which would be an upward shift, not a stretch. $\frac{1}{7}$ divides the wrong way, and $28$ multiplies the two heights.`,
      },
      {
        question: r`The graph of $y = f(x)$ crosses the $x$-axis only at $x = 18$. The function $g$ is defined by $g(x) = f(bx)$, where $b$ is a positive constant, and its graph crosses the $x$-axis only at $x = 3$. What is the value of $b$?`,
        options: [r`$\frac{1}{6}$`, r`$6$`, r`$15$`, r`$54$`],
        correctAnswer: 1,
        explanation: r`$f(bx)$ divides every $x$-value by $b$, so $18 \div b = 3$ and $b = 6$. Check: $g(3) = f(6 \cdot 3) = f(18) = 0$. $\frac{1}{6}$ would move the crossing out to $108$. $15$ is the difference $18 - 3$, and $54$ is the product.`,
      },
    ],
  },
  [r`The point $(2, 5)$ is on $y = f(x)$. Where is it on $y = 3f(x - 4) + 1$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The point $(3, 2)$ is on the graph of $y = f(x)$. Which point must be on the graph of $y = 4f(x - 1) + 3$?`,
        options: [r`$(2, 11)$`, r`$(4, 20)$`, r`$(2, 20)$`, r`$(4, 11)$`],
        correctAnswer: 3,
        explanation: r`Inside, $x - 1$ shifts right $1$, so $x = 4$. Outside, in order: $4 \times 2 = 8$, then $8 + 3 = 11$. The point is $(4, 11)$. The choices with $x = 2$ shift left, following the minus sign. The choices with $20$ add $3$ before multiplying: $4(2 + 3)$.`,
      },
      {
        question: r`The point $(-2, 6)$ is on the graph of $y = f(x)$. Which point must be on the graph of $y = -f(x + 5) + 2$?`,
        options: [r`$(3, -4)$`, r`$(-7, 8)$`, r`$(-7, -4)$`, r`$(3, 8)$`],
        correctAnswer: 2,
        explanation: r`Inside, $x + 5$ shifts left $5$, so $x = -2 - 5 = -7$. Outside, in order: $6$ becomes $-6$, then $-6 + 2 = -4$. The point is $(-7, -4)$. The choices with $x = 3$ shift right, following the plus sign. The choices with $8$ skip the negative and compute $6 + 2$.`,
      },
      {
        question: r`The point $(6, -3)$ is on the graph of $y = f(x)$. Which point must be on the graph of $y = 2f(x - 2) - 4$?`,
        options: [r`$(4, -10)$`, r`$(8, -10)$`, r`$(8, -14)$`, r`$(4, -14)$`],
        correctAnswer: 1,
        explanation: r`Inside, $x - 2$ shifts right $2$, so $x = 8$. Outside, in order: $2 \times (-3) = -6$, then $-6 - 4 = -10$. The point is $(8, -10)$. The choices with $x = 4$ shift left. The choices with $-14$ subtract $4$ before doubling: $2(-3 - 4)$.`,
      },
      {
        question: r`For a function $f$, $f(5) = 3$. The function $g$ is defined by $g(x) = 2f(x + 1) + 7$. What is the value of $g(4)$?`,
        options: [r`$13$`, r`$20$`, r`$17$`, r`$10$`],
        correctAnswer: 0,
        explanation: r`$g(4) = 2f(4 + 1) + 7 = 2f(5) + 7 = 2(3) + 7 = 13$. $20$ adds $7$ before doubling: $2(3 + 7)$. $17$ doubles the input $5$ instead of the output $3$, and $10$ leaves out the doubling.`,
      },
      {
        question: r`The point $(9, 13)$ is on the graph of $y = 2f(x - 4) + 3$. Which point must be on the graph of $y = f(x)$?`,
        options: [r`$(13, 5)$`, r`$(5, 29)$`, r`$(5, 5)$`, r`$(13, 29)$`],
        correctAnswer: 2,
        explanation: r`Work backward. The input of $f$ is $9 - 4 = 5$. For the output, undo the $+3$ and then the doubling: $(13 - 3) \div 2 = 5$. So $f(5) = 5$ and the point is $(5, 5)$. The choices with $x = 13$ add $4$ instead of subtracting. The choices with $29$ apply $2(13) + 3$ forward instead of undoing it.`,
      },
      {
        question: r`A parabola, the graph of $y = f(x)$, has its lowest point at $(1, -2)$. Where is the lowest point of the graph of $y = 3f(x + 2) + 5$?`,
        options: [r`$(3, -1)$`, r`$(-1, 9)$`, r`$(3, 9)$`, r`$(-1, -1)$`],
        correctAnswer: 3,
        explanation: r`Inside, $x + 2$ shifts left $2$, so $x = 1 - 2 = -1$. Outside, in order: $3 \times (-2) = -6$, then $-6 + 5 = -1$. The lowest point is $(-1, -1)$. The choices with $x = 3$ shift right. The choices with $9$ add $5$ before multiplying: $3(-2 + 5)$.`,
      },
    ],
  },
  [r`Where is the vertex of $y = a|x - h| + k$, and which way does the V open?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A V-shaped graph on a coordinate grid has the equation $y = 4|x + 9| - 6$. At which point is its vertex located?`,
        options: [r`$(-9, -6)$`, r`$(9, -6)$`, r`$(-9, 6)$`, r`$(-6, -9)$`],
        correctAnswer: 0,
        explanation: r`Write $x + 9$ as $x - (-9)$: $h = -9$ and $k = -6$, so the vertex is $(-9, -6)$. $(9, -6)$ reads the sign inside the bars the wrong way. $(-9, 6)$ changes the sign of $k$, and $(-6, -9)$ swaps the coordinates.`,
      },
      {
        question: r`The function $f$ is defined by $f(x) = -5|x - 2| + 11$. What is the maximum value of $f$?`,
        options: [r`$2$`, r`$11$`, r`$-5$`, r`$1$`],
        correctAnswer: 1,
        explanation: r`Since $a = -5$ is negative, the V opens down and its vertex $(2, 11)$ is the highest point, so the maximum value is $k = 11$. $2$ is where the maximum occurs, not its value. $-5$ is the coefficient $a$, and $1$ is $f(0)$, the $y$-intercept.`,
      },
      {
        question: r`A V-shaped graph opens downward and has its vertex at $(3, -4)$. Which equation could define this graph?`,
        options: [r`$y = -2|x + 3| - 4$`, r`$y = 2|x - 3| - 4$`, r`$y = -2|x - 3| - 4$`, r`$y = 2|x + 3| + 4$`],
        correctAnswer: 2,
        explanation: r`The vertex $(3, -4)$ needs $|x - 3|$ and $-4$, and opening downward needs a negative $a$: $y = -2|x - 3| - 4$. With $|x + 3|$ the vertex is at $x = -3$. With $a = 2$ the V opens up, whatever the vertex is.`,
      },
      {
        question: r`The function $f$ is defined by $f(x) = -3|x + 4| + 10$. What is the range of $f$?`,
        options: [r`$y \geq 10$`, r`$y \leq -4$`, r`$y \geq -4$`, r`$y \leq 10$`],
        correctAnswer: 3,
        explanation: r`The vertex is $(-4, 10)$ and $a = -3$ is negative, so the V opens down and $10$ is the greatest output: $y \leq 10$. $y \geq 10$ treats the V as opening up. The choices with $-4$ use the vertex's $x$-coordinate, which is not an output.`,
      },
      {
        question: r`The function $f$ is defined by $f(x) = a|x - 1| + 6$, where $a$ is a constant, and $f$ has a maximum value. Which of these could be the value of $a$?`,
        options: [r`$3$`, r`$-3$`, r`$6$`, r`$1$`],
        correctAnswer: 1,
        explanation: r`The vertex $(1, 6)$ is a maximum only when the V opens down, which needs $a < 0$. Of the choices only $-3$ is negative. With $a = 3$, $6$ or $1$ the V opens up and $6$ is the minimum value, with no maximum at all.`,
      },
      {
        question: r`In the equation $y = 2|x - h| + k$, $h$ and $k$ are constants, and the graph's vertex is the point $(-4, 7)$. What is the sum $h + k$?`,
        options: [r`$11$`, r`$-11$`, r`$3$`, r`$-3$`],
        correctAnswer: 2,
        explanation: r`The vertex of $y = a|x - h| + k$ is $(h, k)$, so $h = -4$ and $k = 7$, and $h + k = 3$. $11$ uses $h = 4$, reading the sign the wrong way. $-11$ makes both negative, and $-3$ reverses both signs.`,
      },
    ],
  },
  [r`How do you evaluate a piecewise function, especially at the boundary value?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The function $f$ is defined by $f(x) = 3x + 2$ when $x < 4$ and $f(x) = x^{2} - 6$ when $x \geq 4$. What is the value of $f(4)$?`,
        options: [r`$14$`, r`$24$`, r`$10$`, r`$16$`],
        correctAnswer: 2,
        explanation: r`The input $4$ satisfies $x \geq 4$, not $x < 4$, so use the second rule: $4^{2} - 6 = 10$. $14$ uses the first rule, $3(4) + 2$. $24$ evaluates both rules and adds them, and $16$ forgets to subtract $6$.`,
      },
      {
        question: r`The function $f$ is defined by $f(x) = x^{2} + 2$ when $x \leq 1$ and $f(x) = 5x + 3$ when $x > 1$. What is the value of $f(1)$?`,
        options: [r`$3$`, r`$8$`, r`$11$`, r`$1$`],
        correctAnswer: 0,
        explanation: r`The input $1$ satisfies $x \leq 1$, so use the first rule: $1^{2} + 2 = 3$. $8$ uses the second rule, $5(1) + 3$, which applies only when $x$ is greater than $1$. $11$ adds both results, and $1$ leaves out the $+2$.`,
      },
      {
        question: r`The function $f$ is defined by $f(x) = 2x + 7$ when $x < 0$ and $f(x) = 9 - x$ when $x \geq 0$. What is the value of $f(-3) + f(5)$?`,
        options: [r`$16$`, r`$18$`, r`$29$`, r`$5$`],
        correctAnswer: 3,
        explanation: r`$-3 < 0$, so $f(-3) = 2(-3) + 7 = 1$. $5 \geq 0$, so $f(5) = 9 - 5 = 4$. The sum is $5$. $16$ uses the second rule for $-3$ (getting $12$), $18$ uses the first rule for $5$ (getting $17$), and $29$ makes both mistakes.`,
      },
      {
        question: r`The function $f$ is defined by $f(x) = -x$ when $x < -2$, $f(x) = 4$ when $-2 \leq x \leq 3$, and $f(x) = 2x - 1$ when $x > 3$. What is the value of $f(3)$?`,
        options: [r`$5$`, r`$4$`, r`$-3$`, r`$9$`],
        correctAnswer: 1,
        explanation: r`The input $3$ satisfies $-2 \leq x \leq 3$, so the middle rule applies and $f(3) = 4$. $5$ uses $2(3) - 1$, the rule for $x$ strictly greater than $3$. $-3$ uses the first rule, and $9$ adds the middle and last rules.`,
      },
      {
        question: r`The function $f$ is defined by $f(x) = x + 6$ when $x \leq 2$ and $f(x) = 3x$ when $x > 2$. For which values of $x$ does $f(x) = 12$?`,
        options: [r`$x = 6$ only`, r`$x = 4$ and $x = 6$`, r`No value of $x$`, r`$x = 4$ only`],
        correctAnswer: 3,
        explanation: r`From the first rule, $x + 6 = 12$ gives $x = 6$, but that rule needs $x \leq 2$, so $6$ is rejected. From the second rule, $3x = 12$ gives $x = 4$, and $4 > 2$ fits its condition. So $x = 4$ only. Keeping $x = 6$ ignores the condition attached to the rule that produced it.`,
      },
      {
        question: r`The function $f$ is defined by $f(x) = 4 - x^{2}$ when $x < 3$ and $f(x) = 2x - 13$ when $x \geq 3$. What is the value of $f(3)$?`,
        options: [r`$-7$`, r`$-5$`, r`$-12$`, r`$7$`],
        correctAnswer: 0,
        explanation: r`The input $3$ satisfies $x \geq 3$, so use the second rule: $2(3) - 13 = -7$. $-5$ uses the first rule, $4 - 9$, which applies only when $x$ is less than $3$. $-12$ adds both results, and $7$ drops the negative sign.`,
      },
    ],
  },
  [r`A price is a base amount up to a cutoff, then a rate for each unit after it. How do you write the cost past the cutoff, and how do you work backward from a bill?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A print shop charges 18 dollars for the first 50 copies and 0.20 dollars for each copy after that. What is the cost of 120 copies?`,
        options: [r`42 dollars`, r`32 dollars`, r`24 dollars`, r`14 dollars`],
        correctAnswer: 1,
        explanation: r`The rate applies only to the $120 - 50 = 70$ copies past the cutoff: $18 + 0.20 \times 70 = 18 + 14 = 32$ dollars. 42 dollars charges the rate on all 120 copies on top of the base. 24 dollars is the rate on all 120 with no base, and 14 dollars leaves the base out.`,
      },
      {
        question: r`A campsite charges 48 dollars for the first 3 nights and 12 dollars for each night after that. A family's bill was 132 dollars. How many nights did the family stay?`,
        options: [r`$7$`, r`$11$`, r`$4$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`Subtract the base: $132 - 48 = 84$ dollars, and $84 \div 12 = 7$ extra nights. Add the 3 nights the base covers: $10$ nights. $7$ stops at the extra nights. $11$ divides the whole bill by $12$, and $4$ subtracts the cutoff instead of adding it.`,
      },
      {
        question: r`A moving truck rents for 60 dollars for the first 40 miles and 2 dollars for each mile after that. Which equation gives the cost $C$, in dollars, of driving $m$ miles when $m > 40$?`,
        options: [r`$C = 60 + 2(m - 40)$`, r`$C = 60 + 2m - 40$`, r`$C = 40 + 2(m - 60)$`, r`$C = 60 + 2(m + 40)$`],
        correctAnswer: 0,
        explanation: r`Cost $=$ base $+$ rate $\times$ (amount $-$ cutoff), so $C = 60 + 2(m - 40)$. $60 + 2m - 40$ subtracts the cutoff without multiplying it by the rate. $40 + 2(m - 60)$ swaps the base and the cutoff, and $2(m + 40)$ adds miles instead of removing the ones the base covers.`,
      },
      {
        question: r`A music studio charges 80 dollars for the first 2 hours and a fixed amount for each hour after that. An 8-hour booking costs 200 dollars. What is the charge for each hour after the first 2?`,
        options: [r`15 dollars`, r`25 dollars`, r`20 dollars`, r`60 dollars`],
        correctAnswer: 2,
        explanation: r`Past the cutoff there are $8 - 2 = 6$ hours, and they cost $200 - 80 = 120$ dollars, so the rate is $120 \div 6 = 20$ dollars. 15 dollars divides the 120 by all 8 hours. 25 dollars divides the whole bill by 8, and 60 dollars divides the 120 by the 2 base hours.`,
      },
      {
        question: r`A ferry charges 9 dollars for a bag weighing up to 20 kilograms and 0.50 dollars for each kilogram over 20. For a bag of $w$ kilograms with $w > 20$, the cost in dollars can be written as $C = 0.5w + b$. What is the value of $b$?`,
        options: [r`$-1$`, r`$9$`, r`$19$`, r`$-10$`],
        correctAnswer: 0,
        explanation: r`$C = 9 + 0.5(w - 20) = 9 + 0.5w - 10 = 0.5w - 1$, so $b = -1$. $b = 9$ charges the rate on every kilogram, not only those past the cutoff. $19$ adds the $10$ instead of subtracting it, and $-10$ leaves out the base.`,
      },
      {
        question: r`An ice rink charges a flat 16 dollars for any visit of up to 4 hours and 3 dollars for each hour after the first 4. What is the cost of a 3-hour visit?`,
        options: [r`13 dollars`, r`16 dollars`, r`12 dollars`, r`9 dollars`],
        correctAnswer: 1,
        explanation: r`A 3-hour visit is not past the cutoff, so only the flat base applies: 16 dollars. 13 dollars takes 3 dollars off for the unused hour, but the rate applies only PAST 4 hours. 12 dollars splits the base into 4 dollars an hour, and 9 dollars charges the after-cutoff rate for all 3 hours.`,
      },
    ],
  },
  [r`A charge is "for each hour or part of an hour." How do you count the hours?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A parking lot charges 3 dollars for each hour or part of an hour. A car is parked for 2 hours 15 minutes. What is the charge?`,
        options: [r`6.00 dollars`, r`6.75 dollars`, r`7.50 dollars`, r`9.00 dollars`],
        correctAnswer: 3,
        explanation: r`"Or part of an hour" rounds UP: 2 hours 15 minutes is charged as $3$ hours, and $3 \times 3 = 9$ dollars. 6.00 dollars rounds down to 2 hours. 6.75 dollars charges for exactly 2.25 hours, and 7.50 dollars rounds to 2.5 hours.`,
      },
      {
        question: r`A tutor earns a bonus of 8 dollars for each FULL hour worked in a session. One session lasts 5 hours 45 minutes. What is the bonus for that session?`,
        options: [r`48 dollars`, r`40 dollars`, r`46 dollars`, r`44 dollars`],
        correctAnswer: 1,
        explanation: r`"For each FULL hour" rounds DOWN: 5 hours 45 minutes contains $5$ full hours, and $5 \times 8 = 40$ dollars. 48 dollars rounds up to 6 hours, which is the rule for "each hour or part of an hour." 46 dollars pays for exactly 5.75 hours, and 44 dollars pays for 5.5 hours.`,
      },
      {
        question: r`A lake rents canoes for 9 dollars for each hour or part of an hour, with a maximum charge of 50 dollars per day. A canoe is returned 6 hours 20 minutes after it was rented on the same day. What is the charge?`,
        options: [r`63 dollars`, r`54 dollars`, r`50 dollars`, r`57 dollars`],
        correctAnswer: 2,
        explanation: r`Round up to $7$ hours: $7 \times 9 = 63$ dollars. That is more than the daily maximum, so the charge is the smaller amount, 50 dollars. 63 dollars forgets the maximum. 54 dollars rounds down to 6 hours and 57 dollars charges for exactly $6\frac{1}{3}$ hours, and both are over the maximum anyway.`,
      },
      {
        question: r`A phone company bills 0.25 dollars for each minute or part of a minute. A call lasts 7 minutes 12 seconds. What is the charge for the call?`,
        options: [r`2.00 dollars`, r`1.75 dollars`, r`1.80 dollars`, r`2.25 dollars`],
        correctAnswer: 0,
        explanation: r`"Or part of a minute" rounds UP: the call is billed as $8$ minutes, and $8 \times 0.25 = 2.00$ dollars. 1.75 dollars rounds down to 7 minutes. 1.80 dollars bills exactly 7.2 minutes, and 2.25 dollars bills 9 minutes.`,
      },
      {
        question: r`A shop rents a pressure washer for 6 dollars for each hour or part of an hour, with no maximum. A customer was charged 30 dollars. Which of these could be how long the customer kept the washer?`,
        options: [r`5 hours 10 minutes`, r`3 hours 50 minutes`, r`4 hours 20 minutes`, r`5 hours 30 minutes`],
        correctAnswer: 2,
        explanation: r`30 dollars is $30 \div 6 = 5$ charged hours, and times round UP, so the rental was more than 4 hours and at most 5 hours: 4 hours 20 minutes fits. 5 hours 10 minutes and 5 hours 30 minutes both round up to 6 hours, 36 dollars. 3 hours 50 minutes rounds up to 4 hours, 24 dollars.`,
      },
      {
        question: r`A garage charges 12 dollars for each hour or part of an hour. One driver parks for exactly 3 hours and another parks for 3 hours 5 minutes. How much more does the second driver pay than the first?`,
        options: [r`1 dollar`, r`0 dollars`, r`6 dollars`, r`12 dollars`],
        correctAnswer: 3,
        explanation: r`Exactly 3 hours is charged as $3$ hours, 36 dollars. 3 hours 5 minutes rounds UP to $4$ hours, 48 dollars. The difference is 12 dollars. 1 dollar charges the extra 5 minutes at its exact share of an hour. 0 dollars rounds the second time down, and 6 dollars charges half an hour.`,
      },
    ],
  },
  [r`How do you find the average rate of change of $f$ from $x = a$ to $x = b$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The area, in square centimeters, of a spreading ink stain $x$ seconds after a spill is modeled by $f(x) = x^{2} + 3x$. What is the average rate of change of the area, in square centimeters per second, from $x = 1$ to $x = 5$?`,
        options: [r`$9$`, r`$36$`, r`$22$`, r`$7.2$`],
        correctAnswer: 0,
        explanation: r`$f(1) = 4$ and $f(5) = 40$, so the average rate of change is $\frac{40 - 4}{5 - 1} = \frac{36}{4} = 9$. $36$ is only the change in $f$, not divided by the change in $x$. $22$ is the average of the two outputs, and $7.2$ divides by $5$ instead of by $5 - 1$.`,
      },
      {
        question: r`A table lists two outputs of a function $f$: $f(-2) = 10$ and $f(4) = -8$. What is the average rate of change of $f$ between those two inputs?`,
        options: [r`$3$`, r`$-9$`, r`$-3$`, r`$-18$`],
        correctAnswer: 2,
        explanation: r`$\frac{f(4) - f(-2)}{4 - (-2)} = \frac{-8 - 10}{6} = \frac{-18}{6} = -3$. $3$ subtracts the outputs in the opposite order from the inputs. $-9$ computes the change in $x$ as $4 - 2 = 2$, and $-18$ does not divide at all.`,
      },
      {
        question: r`The depth of water in a pool, in centimeters, $x$ minutes after a tap is opened is $g(x)$. The average rate of change of $g$ from $x = 3$ to $x = 8$ is $4$ centimeters per minute, and $g(3) = 7$. What is the depth at $8$ minutes, $g(8)$?`,
        options: [r`$20$`, r`$27$`, r`$11$`, r`$39$`],
        correctAnswer: 1,
        explanation: r`$\frac{g(8) - 7}{8 - 3} = 4$, so $g(8) - 7 = 4 \times 5 = 20$ and $g(8) = 27$. $20$ is only the change in $g$. $11$ adds the rate once instead of over $5$ units, and $39$ multiplies the rate by $8$ instead of by $8 - 3$.`,
      },
      {
        question: r`A hiker is at an elevation of $1{,}200$ meters at 9:00 a.m. and at $1{,}650$ meters at 11:30 a.m. the same morning. What is the hiker's average rate of change of elevation, in meters per hour, over that time?`,
        options: [r`$225$`, r`$150$`, r`$3$`, r`$180$`],
        correctAnswer: 3,
        explanation: r`The elevation changes by $1{,}650 - 1{,}200 = 450$ meters in $2.5$ hours, and $450 \div 2.5 = 180$ meters per hour. $225$ divides by $2$ hours and $150$ divides by $3$ hours. $3$ divides by $150$ minutes, which is meters per minute.`,
      },
      {
        question: r`A stock's price, in dollars, $x$ days after it was listed is $f(x)$, with $f(0) = 6$, $f(2) = 20$, $f(5) = 1$, and $f(10) = 26$. What is the average rate of change of the price, in dollars per day, from $x = 0$ to $x = 10$?`,
        options: [r`$7$`, r`$2$`, r`$2.6$`, r`$5$`],
        correctAnswer: 1,
        explanation: r`Only the endpoints matter: $\frac{f(10) - f(0)}{10 - 0} = \frac{26 - 6}{10} = 2$. $7$ is the rate over the first stretch only, from $x = 0$ to $x = 2$, and $5$ is the rate over the last stretch, from $x = 5$ to $x = 10$. $2.6$ divides $f(10)$ by $10$ without subtracting $f(0)$.`,
      },
      {
        question: r`A seedling's height, in millimeters, $x$ days after sprouting is $f(x)$, with $f(2) = 10$ and $f(b) = 40$, where $b > 2$. The average rate of change of the height from $x = 2$ to $x = b$ is $6$ millimeters per day. What is the value of $b$?`,
        options: [r`$7$`, r`$5$`, r`$3$`, r`$30$`],
        correctAnswer: 0,
        explanation: r`$\frac{40 - 10}{b - 2} = 6$, so $b - 2 = 30 \div 6 = 5$ and $b = 7$. $5$ is the length of the interval, not its right endpoint. $3$ subtracts the $2$ instead of adding it, and $30$ is the change in $f$.`,
      },
    ],
  },
  [r`From a graph, how do you tell where a function is increasing or decreasing, and where it is positive or negative?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The graph of $y = f(x)$ is a parabola that opens upward, has its vertex at $(3, -4)$, and crosses the $x$-axis at $x = 1$ and $x = 5$. Which describes all values of $x$ for which $f$ is negative?`,
        options: [r`$x < 3$`, r`$1 < x < 5$`, r`$x > 3$`, r`$-4 < x < 0$`],
        correctAnswer: 1,
        explanation: r`Negative means the graph is BELOW the $x$-axis, which happens between the two crossings: $1 < x < 5$. $x < 3$ is where $f$ is decreasing and $x > 3$ is where it is increasing, which is a different question. $-4 < x < 0$ lists the negative $y$-values, not $x$-values.`,
      },
      {
        question: r`The graph of $y = f(x)$ is a parabola that opens downward, has its vertex at $(-1, 9)$, and crosses the $x$-axis at $x = -4$ and $x = 2$. For which values of $x$ is $f$ both negative and decreasing?`,
        options: [r`$x > -1$`, r`$x < -4$`, r`$x > 2$`, r`$-1 < x < 2$`],
        correctAnswer: 2,
        explanation: r`The graph falls to the right of the vertex, for $x > -1$, and it is below the $x$-axis for $x < -4$ and for $x > 2$. Both are true only for $x > 2$. $x > -1$ includes the stretch from $-1$ to $2$ where $f$ is still positive. For $x < -4$ the function is negative but increasing.`,
      },
      {
        question: r`The graph of $y = f(x)$ is the line through $(0, 6)$ and $(3, 0)$. Which describes $f$ for $x > 3$?`,
        options: [r`Negative and decreasing`, r`Positive and decreasing`, r`Negative and increasing`, r`Positive and increasing`],
        correctAnswer: 0,
        explanation: r`The line falls as you move right, so $f$ is decreasing everywhere. It crosses the $x$-axis at $x = 3$, so to the right of $3$ it is below the axis: negative and decreasing. It is positive and decreasing only for $x < 3$. The line never rises, so it is never increasing.`,
      },
      {
        question: r`The graph of $y = f(x)$ is made of two line segments: one from $(-5, 4)$ down to $(-1, -2)$ and one from $(-1, -2)$ up to $(6, 7)$. On which interval is $f$ increasing?`,
        options: [r`$-2 < x < 7$`, r`$-5 < x < -1$`, r`$-5 < x < 6$`, r`$-1 < x < 6$`],
        correctAnswer: 3,
        explanation: r`The graph rises as you move right along the second segment, from $x = -1$ to $x = 6$, and intervals of increase are given with $x$-values: $-1 < x < 6$. $-2 < x < 7$ uses the $y$-values of that segment. On $-5 < x < -1$ the graph falls, and $-5 < x < 6$ is the whole domain.`,
      },
      {
        question: r`The graph of $y = f(x)$ is made of two line segments: one from $(-6, -2)$ up to $(-2, 6)$, crossing the $x$-axis at $(-5, 0)$, and one from $(-2, 6)$ down to $(4, -6)$, crossing the $x$-axis at $(1, 0)$. For which values of $x$ is $f$ positive?`,
        options: [r`$-6 < x < -2$`, r`$-2 < x < 4$`, r`$-5 < x < 1$`, r`$-2 < x < 6$`],
        correctAnswer: 2,
        explanation: r`Positive means the graph is ABOVE the $x$-axis, which is between the two crossings: $-5 < x < 1$. $-6 < x < -2$ is where $f$ is increasing, and it includes points below the axis. $-2 < x < 4$ is where $f$ is decreasing, and $-2 < x < 6$ mixes in $y$-values.`,
      },
      {
        question: r`On the interval $2 < x < 9$ the graph of $y = f(x)$ falls the whole time as you move right, and $f(5) = 0$. Which statement must be true?`,
        options: [r`$f(7) > 0$`, r`$f(3) < 0$`, r`$f(3) = 0$`, r`$f(7) < 0$`],
        correctAnswer: 3,
        explanation: r`The function is decreasing and equals $0$ at $x = 5$, so to the right of $5$ the graph has dropped below the $x$-axis: $f(7) < 0$. To the left of $5$ the graph is higher than $0$, so $f(3) > 0$, which rules out both statements about $f(3)$.`,
      },
    ],
  },
}
