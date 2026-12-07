import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-quadratic-equations`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Quadratic formula?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Applying the quadratic formula to $x^{2} + 6x + 2 = 0$ gives which pair of exact roots?`,
        options: [r`$x = 3 \pm \sqrt{7}$`, r`$x = -3 \pm 2\sqrt{7}$`, r`$x = -3 \pm \sqrt{7}$`, r`$x = -3 \pm \sqrt{11}$`],
        correctAnswer: 2,
        explanation: r`With $a = 1$, $b = 6$, $c = 2$: $x = \frac{-6 \pm \sqrt{36 - 8}}{2} = \frac{-6 \pm 2\sqrt{7}}{2} = -3 \pm \sqrt{7}$. Starting with $3$ forgets the minus sign on $-b$, keeping $2\sqrt{7}$ divides only the $-6$ by $2$, and $\sqrt{11}$ comes from adding $4ac$ instead of subtracting it.`,
      },
      {
        question: r`The width $w$ of a shelf, in meters, satisfies $2w^{2} + 5w - 3 = 0$. Using the quadratic formula, what is the width?`,
        options: [r`$0.5$`, r`$3$`, r`$1$`, r`$2$`],
        correctAnswer: 0,
        explanation: r`$w = \frac{-5 \pm \sqrt{25 + 24}}{4} = \frac{-5 \pm 7}{4}$, which is $\frac{1}{2}$ or $-3$, and a width must be positive, so $w = 0.5$. The value $3$ uses $+5$ in place of $-b$, the value $1$ divides by $a$ instead of $2a$, and $2$ is the numerator $-5 + 7$ with no division at all.`,
      },
      {
        question: r`The solutions of $3x^{2} - 4x - 2 = 0$ can be written as $\frac{2 \pm \sqrt{n}}{3}$. What number is $n$?`,
        options: [r`$40$`, r`$20$`, r`$22$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`$x = \frac{4 \pm \sqrt{16 + 24}}{6} = \frac{4 \pm \sqrt{40}}{6} = \frac{4 \pm 2\sqrt{10}}{6} = \frac{2 \pm \sqrt{10}}{3}$, so $n = 10$. The value $40$ is the radicand before simplifying, $20$ halves the radicand instead of taking the factor $2$ out of the root, and $22$ leaves the $4$ out of $4ac$.`,
      },
      {
        question: r`On a number line, how far apart are the two roots of $x^{2} - 5x + 3 = 0$?`,
        options: [r`$\frac{\sqrt{13}}{2}$`, r`$\sqrt{13}$`, r`$\sqrt{37}$`, r`$5$`],
        correctAnswer: 1,
        explanation: r`The solutions are $\frac{5 \pm \sqrt{25 - 12}}{2} = \frac{5 \pm \sqrt{13}}{2}$. Subtracting them leaves $\frac{2\sqrt{13}}{2} = \sqrt{13}$. Half of that is only the distance from the middle to one solution, $\sqrt{37}$ adds $4ac$ instead of subtracting it, and $5$ is the sum of the solutions.`,
      },
      {
        question: r`A tossed ball lands at the positive time $t$, in seconds, that satisfies $t^{2} - 4t - 1 = 0$. What is that time?`,
        options: [r`$-2 + \sqrt{5}$`, r`$2 + \sqrt{5}$`, r`$4 + 2\sqrt{5}$`, r`$2 + \sqrt{3}$`],
        correctAnswer: 1,
        explanation: r`$t = \frac{4 \pm \sqrt{16 + 4}}{2} = \frac{4 \pm 2\sqrt{5}}{2} = 2 \pm \sqrt{5}$, and the positive one is $2 + \sqrt{5}$. Starting with $-2$ forgets that $-b$ is $+4$, the value $4 + 2\sqrt{5}$ skips the division by $2a$, and $\sqrt{3}$ comes from $16 - 4$ under the root.`,
      },
      {
        question: r`Which expression gives the solutions of $2x^{2} = 7x - 4$?`,
        options: [r`$\frac{-7 \pm \sqrt{17}}{4}$`, r`$\frac{-7 \pm \sqrt{81}}{4}$`, r`$\frac{7 \pm \sqrt{17}}{2}$`, r`$\frac{7 \pm \sqrt{17}}{4}$`],
        correctAnswer: 3,
        explanation: r`First write it as $2x^{2} - 7x + 4 = 0$, so $a = 2$, $b = -7$, $c = 4$: $x = \frac{7 \pm \sqrt{49 - 32}}{4} = \frac{7 \pm \sqrt{17}}{4}$. A leading $-7$ forgets that $-b$ is positive here, $\sqrt{81}$ reads $b = 7$ and $c = -4$ off the equation without moving the terms, and a denominator of $2$ uses $a$ instead of $2a$.`,
      },
    ],
  },
  [r`Vertex form of a quadratic?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The function $y = 2(x - 3)^{2} - 4$ is rewritten as $y = 2x^{2} + bx + c$. What number is $b$?`,
        options: [r`$-12$`, r`$-6$`, r`$12$`, r`$-3$`],
        correctAnswer: 0,
        explanation: r`$(x - 3)^{2} = x^{2} - 6x + 9$, and multiplying by $2$ gives $2x^{2} - 12x + 18$, so $b = -12$. The value $-6$ forgets to multiply the middle term by $a = 2$, $12$ loses the sign, and $-3$ neither doubles the product nor multiplies by $a$.`,
      },
      {
        question: r`Which equation has a graph that opens downward with its vertex at $(-2, 5)$?`,
        options: [r`$y = -3(x - 2)^{2} + 5$`, r`$y = 3(x + 2)^{2} + 5$`, r`$y = -3(x + 2)^{2} + 5$`, r`$y = -3(x + 5)^{2} - 2$`],
        correctAnswer: 2,
        explanation: r`In $y = a(x - h)^{2} + k$ the vertex is $(h, k)$, so $h = -2$ gives $(x + 2)$ and $k = 5$, and opening downward needs $a < 0$. Writing $(x - 2)$ puts the vertex at $(2, 5)$, $a = 3$ opens upward, and $(x + 5)^{2} - 2$ swaps the two coordinates and their signs.`,
      },
      {
        question: r`The height of a fountain's water jet, in feet, at a horizontal distance of $x$ feet from the nozzle is $h = -\frac{1}{2}(x - 6)^{2} + 18$. Where is the jet highest, and how high is it there?`,
        options: [r`At $x = -6$, height $18$ feet`, r`At $x = 18$, height $6$ feet`, r`At $x = 6$, height $9$ feet`, r`At $x = 6$, height $18$ feet`],
        correctAnswer: 3,
        explanation: r`The equation is in vertex form with $h = 6$ and $k = 18$, and $a$ is negative, so the vertex $(6, 18)$ is the highest point. Using $x = -6$ takes the sign inside the parentheses at face value, $(18, 6)$ swaps the coordinates, and $9$ wrongly multiplies $k$ by $a = -\frac{1}{2}$.`,
      },
      {
        question: r`The parabola $y = 2(x - 3)^{2} + 1$ passes through the point $(0, 19)$. Which other point on the parabola is at the same height?`,
        options: [r`$(-6, 19)$`, r`$(3, 19)$`, r`$(6, 19)$`, r`$(6, 1)$`],
        correctAnswer: 2,
        explanation: r`The vertex is $(3, 1)$, so the axis of symmetry is $x = 3$. The point $(0, 19)$ is $3$ units left of the axis, so its mirror image is $3$ units right, at $(6, 19)$. Using $x = -6$ takes the axis as $x = -3$, $(3, 19)$ uses the axis itself, where $y$ is $1$, and $(6, 1)$ mixes in the vertex's $y$-value.`,
      },
      {
        question: r`The graph of $y = x^{2}$ is moved $4$ units to the left and $3$ units down. Which equation describes the new graph?`,
        options: [r`$y = (x - 4)^{2} - 3$`, r`$y = (x + 4)^{2} - 3$`, r`$y = (x + 4)^{2} + 3$`, r`$y = (x - 3)^{2} + 4$`],
        correctAnswer: 1,
        explanation: r`The vertex moves from $(0, 0)$ to $(-4, -3)$, so $h = -4$ and $k = -3$: $y = (x + 4)^{2} - 3$. Writing $(x - 4)$ moves the graph right instead, $+3$ moves it up, and $(x - 3)^{2} + 4$ swaps the two shifts.`,
      },
      {
        question: r`The function $f(x) = a(x - 2)^{2} + k$ has a minimum value of $-5$, and $f(0) = 7$. What is $f(5)$?`,
        options: [r`$22$`, r`$27$`, r`$49$`, r`$4$`],
        correctAnswer: 0,
        explanation: r`The minimum is $k = -5$. Then $f(0) = 4a - 5 = 7$ gives $a = 3$, and $f(5) = 3(3)^{2} - 5 = 22$. The value $27$ leaves off $k$, $49$ uses $a = 6$ from not squaring the $-2$, and $4$ comes from not squaring the $3$.`,
      },
    ],
  },
  [r`What does the discriminant ($b^2 - 4ac$) tell you?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the discriminant of $3x^{2} - 5x + 4 = 0$, and what does it say about the equation?`,
        options: [r`$-23$, so no real solutions`, r`$73$, so two real solutions`, r`$-23$, so one real solution`, r`$13$, so two real solutions`],
        correctAnswer: 0,
        explanation: r`$b^{2} - 4ac = 25 - 48 = -23$, and a negative discriminant means no real solutions. The value $73$ adds $4ac$, the value $13$ leaves out the $4$, and a negative discriminant never means one solution: that is what a discriminant of zero means.`,
      },
      {
        question: r`The graph of which function has its vertex on the $x$-axis?`,
        options: [r`$y = 4x^{2} - 12x + 8$`, r`$y = 4x^{2} - 12x + 9$`, r`$y = 4x^{2} - 12x + 10$`, r`$y = 4x^{2} + 12x - 9$`],
        correctAnswer: 1,
        explanation: r`The vertex sits on the $x$-axis when the discriminant is zero: $144 - 4(4)(9) = 0$. With $c = 8$ the discriminant is $16$, so the graph crosses twice. With $c = 10$ it is $-16$, so the graph never reaches the axis. With $c = -9$ it is $144 + 144 = 288$, two crossings again.`,
      },
      {
        question: r`At how many points does the line $y = x + 1$ meet the parabola $y = x^{2} - 3x + 2$?`,
        options: [r`At exactly one point`, r`At no points at all`, r`At exactly three points`, r`At exactly two points`],
        correctAnswer: 3,
        explanation: r`Setting them equal gives $x^{2} - 4x + 1 = 0$, whose discriminant is $16 - 4 = 12$. A positive discriminant means two real solutions, so two points. One point would need a discriminant of zero, no points a negative one, and a line can never meet a parabola three times.`,
      },
      {
        question: r`A ball's height, in meters, $t$ seconds after it is thrown is $h = -5t^{2} + 20t + 2$. How many times is the ball exactly $25$ meters high?`,
        options: [r`Once, because the discriminant is $0$`, r`Twice, because the discriminant is $860$`, r`Never, because the discriminant is $-60$`, r`Twice, because the discriminant is $440$`],
        correctAnswer: 2,
        explanation: r`Set $-5t^{2} + 20t + 2 = 25$ and move everything to one side: $5t^{2} - 20t + 23 = 0$. The discriminant is $400 - 460 = -60$, so there is no such time. The value $860$ adds $4ac$, $440$ uses the equation before the $25$ is moved over, and zero would need $400 = 4ac$.`,
      },
      {
        question: r`A student rewrites $x^{2} + 9 = 6x$ in standard form and computes the discriminant. How many real solutions should the student conclude the equation has?`,
        options: [r`Exactly two, since $b^{2} - 4ac = 72$`, r`Exactly one, since $b^{2} - 4ac = 0$`, r`None, since $b^{2} - 4ac = -36$`, r`Exactly two, since $b^{2} - 4ac = 36$`],
        correctAnswer: 1,
        explanation: r`In standard form it is $x^{2} - 6x + 9 = 0$, so $b^{2} - 4ac = 36 - 36 = 0$: one repeated real solution, $x = 3$. The value $72$ adds $4ac$, the value $-36$ takes $b = 0$ from the left side without moving the $6x$, and $36$ is $b^{2}$ alone.`,
      },
      {
        question: r`A shop's daily profit, in hundreds of dollars, when it charges $x$ dollars per cake is $P = -x^{2} + 8x - 11$. For how many prices $x$ is the profit exactly zero?`,
        options: [r`Two, since $b^{2} - 4ac$ is positive`, r`One, since $b^{2} - 4ac$ is zero`, r`None, since $b^{2} - 4ac$ is negative`, r`One, since the parabola opens down`],
        correctAnswer: 0,
        explanation: r`$b^{2} - 4ac = 64 - 4(-1)(-11) = 64 - 44 = 20$, which is positive, so $P = 0$ at two values of $x$. Zero or a negative value comes from an arithmetic slip with the two negative signs, and the direction a parabola opens does not fix how many times it crosses the axis.`,
      },
    ],
  },
  [r`To factor $x^{2} + bx + c$, what two numbers are you looking for?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Factoring, what are the solutions of $x^{2} + 9x + 14 = 0$?`,
        options: [r`$x = 2$ or $x = 7$`, r`$x = -2$ or $x = 7$`, r`$x = -2$ or $x = -7$`, r`$x = -1$ or $x = -14$`],
        correctAnswer: 2,
        explanation: r`The numbers $2$ and $7$ multiply to $14$ and add to $9$, so $(x + 2)(x + 7) = 0$ and $x = -2$ or $x = -7$. Giving $2$ and $7$ forgets that the signs flip when each factor is set to zero, mixed signs would multiply to $-14$, and $1$ and $14$ multiply to $14$ but add to $15$.`,
      },
      {
        question: r`The expression $x^{2} - 11x + 24$ factors as $(x - p)(x - q)$ with $p > q$. What is $p - q$?`,
        options: [r`$11$`, r`$2$`, r`$10$`, r`$5$`],
        correctAnswer: 3,
        explanation: r`The numbers must multiply to $24$ and add to $11$: they are $8$ and $3$, so $p - q = 5$. The value $11$ is their sum, $2$ comes from the pair $6$ and $4$, which adds to $10$, and $10$ comes from the pair $12$ and $2$, which adds to $14$.`,
      },
      {
        question: r`A rectangle has an area of $x^{2} + 3x - 28$ square units and a width of $x - 4$ units. Which expression is its length?`,
        options: [r`$x - 7$`, r`$x + 3$`, r`$x - 24$`, r`$x + 7$`],
        correctAnswer: 3,
        explanation: r`The two numbers must multiply to $-28$ and add to $3$: they are $-4$ and $7$, so the area is $(x - 4)(x + 7)$ and the length is $x + 7$. With $x - 7$ the product would be $x^{2} - 11x + 28$, $x + 3$ just copies the middle coefficient, and $x - 24$ subtracts where it should divide.`,
      },
      {
        question: r`The expression $x^{2} + 8x + c$ factors as $(x + 2)(x + m)$. What number is $c$?`,
        options: [r`$12$`, r`$16$`, r`$10$`, r`$6$`],
        correctAnswer: 0,
        explanation: r`The two numbers add to $8$, so $2 + m = 8$ and $m = 6$. They multiply to $c$, so $c = 2 \times 6 = 12$. The value $16$ multiplies $2$ by $8$, $10$ adds $2$ and $8$, and $6$ is $m$, not $c$.`,
      },
      {
        question: r`A student factors $x^{2} - 7x - 18$ as $(x - 9)(x + 2)$ and then says the solutions of $x^{2} - 7x - 18 = 0$ are $x = -9$ and $x = 2$. Which statement is true?`,
        options: [r`The factoring is right, and so are both of the solutions`, r`The factoring is right, but the solutions are $9$ and $-2$`, r`The factoring is wrong: it should be $(x + 9)(x - 2)$`, r`The factoring is wrong: it should be $(x - 6)(x - 3)$`],
        correctAnswer: 1,
        explanation: r`$-9$ and $2$ multiply to $-18$ and add to $-7$, so $(x - 9)(x + 2)$ is correct. Setting each factor to zero flips the signs: $x = 9$ or $x = -2$. The product $(x + 9)(x - 2)$ has middle term $+7x$, and $(x - 6)(x - 3)$ has constant $+18$.`,
      },
      {
        question: r`To factor $x^{2} + bx + 20$, a student correctly uses the numbers $-4$ and $-5$. What number is $b$?`,
        options: [r`$9$`, r`$-1$`, r`$-9$`, r`$1$`],
        correctAnswer: 2,
        explanation: r`The two numbers add to $b$, so $b = -4 + (-5) = -9$, and they multiply to $20$ as required. The value $9$ drops the signs, and $-1$ or $1$ comes from subtracting the numbers instead of adding them.`,
      },
    ],
  },
  [r`How do you factor $ax^{2} + bx + c$ when $a$ is not $1$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`To factor $6x^{2} + 11x + 4$ by splitting the middle term, which two numbers replace the $11$?`,
        options: [r`$4$ and $7$`, r`$2$ and $12$`, r`$3$ and $8$`, r`$5$ and $6$`],
        correctAnswer: 2,
        explanation: r`$ac = 24$, and the numbers must multiply to $24$ and add to $11$: $3$ and $8$. The pairs $4$ and $7$ and $5$ and $6$ add to $11$ but multiply to $28$ and $30$, and $2$ and $12$ multiply to $24$ but add to $14$.`,
      },
      {
        question: r`Which product of binomials is equal to $2x^{2} - 5x - 12$?`,
        options: [r`$(2x - 3)(x + 4)$`, r`$(2x - 4)(x + 3)$`, r`$(2x + 4)(x - 3)$`, r`$(2x + 3)(x - 4)$`],
        correctAnswer: 3,
        explanation: r`$ac = -24$, and $-8$ and $3$ multiply to $-24$ and add to $-5$: $2x^{2} - 8x + 3x - 12 = 2x(x - 4) + 3(x - 4) = (2x + 3)(x - 4)$. Swapping the signs gives a middle term of $+5x$, and the other two products have middle terms $+2x$ and $-2x$.`,
      },
      {
        question: r`Factoring by grouping, what are the solutions of $3x^{2} - 7x + 2 = 0$?`,
        options: [r`$x = \frac{1}{3}$ or $x = 2$`, r`$x = -\frac{1}{3}$ or $x = -2$`, r`$x = 1$ or $x = 6$`, r`$x = \frac{1}{2}$ or $x = 3$`],
        correctAnswer: 0,
        explanation: r`$ac = 6$, and $-1$ and $-6$ add to $-7$: $3x^{2} - 6x - x + 2 = 3x(x - 2) - (x - 2) = (3x - 1)(x - 2)$, so $x = \frac{1}{3}$ or $x = 2$. The negative pair forgets the sign flip, $1$ and $6$ are the splitting numbers rather than solutions, and $\frac{1}{2}$ and $3$ come from swapping $a$ and $c$.`,
      },
      {
        question: r`The expression $5x^{2} + 13x - 6$ factors as $(5x - 2)(x + k)$. What number is $k$?`,
        options: [r`$-3$`, r`$3$`, r`$15$`, r`$-2$`],
        correctAnswer: 1,
        explanation: r`$ac = -30$, and $15$ and $-2$ add to $13$: $5x^{2} + 15x - 2x - 6 = 5x(x + 3) - 2(x + 3) = (5x - 2)(x + 3)$, so $k = 3$. With $k = -3$ the constant would be $+6$, and $15$ and $-2$ are the numbers that split the middle term, not the constant in the factor.`,
      },
      {
        question: r`To factor $6x^{2} + x - 2$, the middle term is split to give $6x^{2} - 3x + 4x - 2$. Which line correctly comes next?`,
        options: [r`$3x(2x - 1) + 2(2x - 1)$`, r`$3x(2x - 1) + 2(2x + 1)$`, r`$3x(2x + 1) - 2(2x + 1)$`, r`$6x(x - 3) + 2(2x - 1)$`],
        correctAnswer: 0,
        explanation: r`Group in pairs: $6x^{2} - 3x = 3x(2x - 1)$ and $4x - 2 = 2(2x - 1)$, so the shared binomial is $(2x - 1)$ and the result is $(3x + 2)(2x - 1)$. The line with $2(2x + 1)$ expands to $4x + 2$, the line with $(2x + 1)$ twice expands to $6x^{2} - x - 2$, and $6x(x - 3)$ expands to $6x^{2} - 18x$.`,
      },
      {
        question: r`The side length $s$ of a tile, in centimeters, satisfies $2s^{2} + 3s - 20 = 0$. Factoring, what is the side length?`,
        options: [r`$4$`, r`$5$`, r`$2.5$`, r`$8$`],
        correctAnswer: 2,
        explanation: r`$ac = -40$, and $8$ and $-5$ add to $3$: $2s^{2} + 8s - 5s - 20 = 2s(s + 4) - 5(s + 4) = (2s - 5)(s + 4)$. The solutions are $\frac{5}{2} = 2.5$ and $-4$, and a length is positive. The value $4$ forgets the sign flip, $5$ forgets to divide by $2$, and $8$ is a splitting number.`,
      },
    ],
  },
  [r`What is the zero product property, and why does it let you solve a factored quadratic?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Setting each factor equal to zero, which numbers make $(3x - 2)(x + 6) = 0$ a true statement?`,
        options: [r`$x = 2$ or $x = -6$`, r`$x = \frac{2}{3}$ or $x = -6$`, r`$x = -\frac{2}{3}$ or $x = 6$`, r`$x = \frac{3}{2}$ or $x = -6$`],
        correctAnswer: 1,
        explanation: r`Set each factor to zero: $3x - 2 = 0$ gives $x = \frac{2}{3}$, and $x + 6 = 0$ gives $x = -6$. The value $2$ forgets to divide by $3$, the pair $-\frac{2}{3}$ and $6$ just reads the signs off the factors, and $\frac{3}{2}$ divides the wrong way round.`,
      },
      {
        question: r`A student must solve $(x + 2)(x - 5) = 8$. Which plan is valid?`,
        options: [r`Set $x + 2 = 8$ and $x - 5 = 8$, then solve each one`, r`Set $x + 2 = 0$ and $x - 5 = 0$, then solve each one`, r`Set $x + 2 = 4$ and $x - 5 = 2$, then solve each one`, r`Expand, subtract $8$, then factor $x^{2} - 3x - 18$`],
        correctAnswer: 3,
        explanation: r`The zero product property needs a zero on the other side. Expanding gives $x^{2} - 3x - 10 = 8$, so $x^{2} - 3x - 18 = 0$, which factors as $(x - 6)(x + 3)$. Setting the factors to $8$, to $0$, or to a factor pair of $8$ is not justified, because many pairs of numbers multiply to $8$.`,
      },
      {
        question: r`Which list gives every solution of $5(x - 1)(x + 9) = 0$?`,
        options: [r`$x = -1$ or $x = 9$`, r`$x = 5$, $x = 1$, or $x = -9$`, r`$x = 0$, $x = 1$, or $x = -9$`, r`$x = 1$ or $x = -9$`],
        correctAnswer: 3,
        explanation: r`The constant factor $5$ is never zero, so only $x - 1 = 0$ or $x + 9 = 0$ can make the product zero: $x = 1$ or $x = -9$. The pair $-1$ and $9$ keeps the signs seen in the factors, and adding $5$ or $0$ to the list treats the constant factor as if it contained $x$.`,
      },
      {
        question: r`A parabola crosses the $x$-axis at $x = 4$ and at $x = -\frac{3}{2}$. Which factored equation could produce exactly those two crossings?`,
        options: [r`$(x + 4)(2x - 3) = 0$`, r`$(x - 4)(2x + 3) = 0$`, r`$(x - 4)(3x + 2) = 0$`, r`$(x - 4)(2x - 3) = 0$`],
        correctAnswer: 1,
        explanation: r`$x - 4 = 0$ gives $x = 4$, and $2x + 3 = 0$ gives $x = -\frac{3}{2}$. The version with $(x + 4)(2x - 3)$ has both signs reversed, $(3x + 2)$ gives $-\frac{2}{3}$, and $(2x - 3)$ gives $+\frac{3}{2}$.`,
      },
      {
        question: r`The height of a ball, in meters, $t$ seconds after it is kicked is $h = 5t(4 - t)$. At which times is the height zero?`,
        options: [r`$t = 5$ and $t = 4$`, r`$t = 0$ and $t = -4$`, r`$t = 0$ and $t = 4$`, r`$t = 5$ and $t = -4$`],
        correctAnswer: 2,
        explanation: r`The product is zero when $5t = 0$ or $4 - t = 0$, so $t = 0$ or $t = 4$. The factor $5t$ is zero at $t = 0$, not at $t = 5$, and $4 - t = 0$ gives $t = 4$, not $-4$.`,
      },
      {
        question: r`If $(x - 2)(x + 8) = 0$ and $x > 0$, what is the value of $x + 8$?`,
        options: [r`$10$`, r`$0$`, r`$16$`, r`$6$`],
        correctAnswer: 0,
        explanation: r`The solutions are $x = 2$ and $x = -8$, and only $x = 2$ is positive, so $x + 8 = 10$. The value $0$ belongs to the solution $x = -8$, which is not allowed here, $16$ takes $x = 8$, and $6$ takes $x = -2$.`,
      },
    ],
  },
  [r`How does a difference of squares, $a^{2} - b^{2}$, factor?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Factoring, which list gives every solution of $25x^{2} - 49 = 0$?`,
        options: [r`$x = \frac{5}{7}$ or $x = -\frac{5}{7}$`, r`$x = \frac{7}{5}$ or $x = -\frac{7}{5}$`, r`$x = \frac{49}{25}$ or $x = -\frac{49}{25}$`, r`$x = \frac{7}{5}$ or $x = \frac{5}{7}$`],
        correctAnswer: 1,
        explanation: r`$25x^{2} - 49 = (5x + 7)(5x - 7)$, so $5x = -7$ or $5x = 7$, giving $x = \pm\frac{7}{5}$. The fraction $\frac{5}{7}$ is upside down, and $\frac{49}{25}$ forgets to take the square roots of $49$ and $25$.`,
      },
      {
        question: r`Without a calculator, what is the value of $52^{2} - 48^{2}$?`,
        options: [r`$16$`, r`$100$`, r`$400$`, r`$4$`],
        correctAnswer: 2,
        explanation: r`$52^{2} - 48^{2} = (52 + 48)(52 - 48) = 100 \times 4 = 400$. The value $16$ squares the difference, which is $(52 - 48)^{2}$ and a different expression, while $100$ and $4$ are each only one of the two factors.`,
      },
      {
        question: r`If $x^{2} - y^{2} = 48$ and $x - y = 4$, what is the value of $x + y$?`,
        options: [r`$12$`, r`$44$`, r`$192$`, r`$52$`],
        correctAnswer: 0,
        explanation: r`$x^{2} - y^{2} = (x + y)(x - y)$, so $48 = (x + y)(4)$ and $x + y = 12$. The value $44$ subtracts $4$ from $48$, $192$ multiplies them, and $52$ adds them, when the factored form calls for division.`,
      },
      {
        question: r`Which expression is equal to $(2x + 9)(2x - 9)$?`,
        options: [r`$4x^{2} + 81$`, r`$2x^{2} - 81$`, r`$4x^{2} - 18$`, r`$4x^{2} - 81$`],
        correctAnswer: 3,
        explanation: r`$(a + b)(a - b) = a^{2} - b^{2}$ with $a = 2x$ and $b = 9$: $(2x)^{2} - 9^{2} = 4x^{2} - 81$. A sum of squares cannot come from this product, $2x^{2}$ forgets to square the $2$, and $18$ doubles the $9$ instead of squaring it.`,
      },
      {
        question: r`Which expression is $3x^{2} - 75$ factored completely?`,
        options: [r`$3(x - 5)(x - 5)$`, r`$3(x + 25)(x - 25)$`, r`$3(x + 5)(x - 5)$`, r`$(3x + 5)(3x - 5)$`],
        correctAnswer: 2,
        explanation: r`Take out the common factor first: $3(x^{2} - 25) = 3(x + 5)(x - 5)$. Two factors of $(x - 5)$ give a middle term and $+25$, using $25$ forgets the square root, and $(3x + 5)(3x - 5)$ equals $9x^{2} - 25$.`,
      },
      {
        question: r`Treating $(x + 3)^{2} - 16$ as a difference of squares, which product is equal to it?`,
        options: [r`$(x - 7)(x + 1)$`, r`$(x + 7)(x - 1)$`, r`$(x + 19)(x - 13)$`, r`$(x + 7)(x + 1)$`],
        correctAnswer: 1,
        explanation: r`With $a = x + 3$ and $b = 4$: $(x + 3 + 4)(x + 3 - 4) = (x + 7)(x - 1)$, which expands to $x^{2} + 6x - 7$. Reversing the signs gives $x^{2} - 6x - 7$, using $16$ instead of its root $4$ gives $(x + 19)(x - 13)$, and $(x + 7)(x + 1)$ expands to $x^{2} + 8x + 7$.`,
      },
    ],
  },
  [r`How do you recognize and factor a perfect square trinomial?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The expression $x^{2} - bx + 81$ is a perfect square trinomial, and $b$ is positive. What number is $b$?`,
        options: [r`$9$`, r`$81$`, r`$162$`, r`$18$`],
        correctAnswer: 3,
        explanation: r`$81 = 9^{2}$, and the middle term must be twice the product of the roots: $2(x)(9) = 18x$, so $b = 18$ and the expression is $(x - 9)^{2}$. The value $9$ forgets to double, $81$ copies the constant, and $162$ doubles $81$ instead of its square root.`,
      },
      {
        question: r`The perfect square trinomial $9x^{2} - 30x + 25$ is rewritten as a product. Which product is it?`,
        options: [r`$(3x - 5)^{2}$`, r`$(3x + 5)^{2}$`, r`$(9x - 5)^{2}$`, r`$(3x - 5)(3x + 5)$`],
        correctAnswer: 0,
        explanation: r`$9x^{2} = (3x)^{2}$, $25 = 5^{2}$, and $2(3x)(5) = 30x$ with a minus sign, so it is $(3x - 5)^{2}$. The plus version has $+30x$, $(9x - 5)^{2}$ forgets to take the root of $9$, and $(3x - 5)(3x + 5)$ is $9x^{2} - 25$ with no middle term.`,
      },
      {
        question: r`Which list gives every solution of $x^{2} + 12x + 36 = 0$?`,
        options: [r`$x = -6$ only`, r`$x = 6$ only`, r`$x = 6$ or $x = -6$`, r`$x = -6$ or $x = -12$`],
        correctAnswer: 0,
        explanation: r`$36 = \left(\frac{12}{2}\right)^{2}$, so the left side is $(x + 6)^{2}$ and the one repeated solution is $x = -6$. The value $6$ forgets the sign flip, the pair $\pm 6$ would solve $x^{2} - 36 = 0$, and $-12$ is the middle coefficient with its sign changed, not a solution.`,
      },
      {
        question: r`The area of a square is $16x^{2} + 40x + 25$ square units, where $x > 0$. Which expression is the length of one side?`,
        options: [r`$8x + 5$`, r`$4x + 25$`, r`$16x + 5$`, r`$4x + 5$`],
        correctAnswer: 3,
        explanation: r`$16x^{2} = (4x)^{2}$, $25 = 5^{2}$, and $2(4x)(5) = 40x$, so the area is $(4x + 5)^{2}$ and the side is $4x + 5$. Using $8x$ halves $16$ instead of taking its square root, $25$ is not rooted, and $16x$ is not rooted either.`,
      },
      {
        question: r`Three of these expressions are perfect square trinomials. Which one is NOT?`,
        options: [r`$x^{2} + 10x + 25$`, r`$x^{2} - 8x + 16$`, r`$x^{2} + 6x + 36$`, r`$4x^{2} + 4x + 1$`],
        correctAnswer: 2,
        explanation: r`For $x^{2} + 6x + c$ the constant must be $\left(\frac{6}{2}\right)^{2} = 9$, not $36$, so $x^{2} + 6x + 36$ is not a perfect square even though $36$ is a square. The others are $(x + 5)^{2}$, $(x - 4)^{2}$, and $(2x + 1)^{2}$.`,
      },
      {
        question: r`Without a calculator, what is the value of $x^{2} + 6x + 9$ when $x = 97$?`,
        options: [r`$9{,}418$`, r`$10{,}000$`, r`$8{,}836$`, r`$10{,}609$`],
        correctAnswer: 1,
        explanation: r`$x^{2} + 6x + 9 = (x + 3)^{2}$, so the value is $100^{2} = 10{,}000$. The value $9{,}418$ is $97^{2} + 9$ with the middle term left out, $8{,}836$ is $(x - 3)^{2} = 94^{2}$, and $10{,}609$ is $(x + 6)^{2} = 103^{2}$.`,
      },
    ],
  },
  [r`How do you solve a quadratic with no constant term, such as $3x^{2} = 12x$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`To solve $4x^{2} = 36x$, a student divides both sides by $4x$ and reports $x = 9$. What is wrong with this work?`,
        options: [r`It loses the solution $x = -9$`, r`The answer should be $x = 36$`, r`It loses the solution $x = 0$`, r`Nothing: $x = 9$ is the only one`],
        correctAnswer: 2,
        explanation: r`Dividing by $x$ throws away $x = 0$. Factoring instead gives $4x^{2} - 36x = 0$, so $4x(x - 9) = 0$ and $x = 0$ or $x = 9$. The value $-9$ does not work, since $4(81) \ne 36(-9)$, and $36$ does not work either.`,
      },
      {
        question: r`What is the nonzero solution of $6x^{2} - 15x = 0$?`,
        options: [r`$\frac{5}{2}$`, r`$-\frac{5}{2}$`, r`$\frac{2}{5}$`, r`$5$`],
        correctAnswer: 0,
        explanation: r`Factor out $3x$: $3x(2x - 5) = 0$, so $x = 0$ or $2x = 5$, giving $x = \frac{5}{2}$. The negative value has the wrong sign, $\frac{2}{5}$ is upside down, and $5$ forgets to divide by $2$.`,
      },
      {
        question: r`The area of a square, in square centimeters, equals $5$ times its perimeter, in centimeters. If the side is $s$ centimeters, then $s^{2} = 20s$. What is the side length?`,
        options: [r`$5$`, r`$10$`, r`$25$`, r`$20$`],
        correctAnswer: 3,
        explanation: r`$s^{2} - 20s = 0$ factors as $s(s - 20) = 0$, so $s = 0$ or $s = 20$, and a real square needs $s = 20$. Check: area $400$ and perimeter $80$, and $5 \times 80 = 400$. The values $5$, $10$ and $25$ do not satisfy $s^{2} = 20s$.`,
      },
      {
        question: r`A parabola with no constant term in its equation crosses the $x$-axis at the origin and at $x = -6$. Which equation fits?`,
        options: [r`$x^{2} - 6x = 0$`, r`$x^{2} + 6x = 0$`, r`$x^{2} - 36 = 0$`, r`$x^{2} + 6 = 0$`],
        correctAnswer: 1,
        explanation: r`$x^{2} + 6x = x(x + 6)$, which is zero at $x = 0$ and $x = -6$. The equation $x^{2} - 6x = 0$ gives $0$ and $6$, $x^{2} - 36 = 0$ gives $6$ and $-6$, and $x^{2} + 6 = 0$ has no real solutions.`,
      },
      {
        question: r`Which list gives every solution of $x(x - 2) = 5x$?`,
        options: [r`$x = 0$ or $x = 2$`, r`$x = 0$ or $x = 7$`, r`$x = 7$ only`, r`$x = 0$ or $x = 3$`],
        correctAnswer: 1,
        explanation: r`Expand and move everything to one side: $x^{2} - 2x - 5x = 0$, so $x^{2} - 7x = 0$ and $x(x - 7) = 0$, giving $x = 0$ or $x = 7$. The pair $0$ and $2$ treats the right side as zero, $7$ alone comes from dividing both sides by $x$, and $3$ subtracts $2$ from $5$ instead of adding.`,
      },
      {
        question: r`If $3x^{2} = 2x$ and $x$ is not zero, what is the value of $9x$?`,
        options: [r`$18$`, r`$-6$`, r`$\frac{2}{3}$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`$3x^{2} - 2x = 0$ factors as $x(3x - 2) = 0$, and since $x \ne 0$, $x = \frac{2}{3}$, so $9x = 6$. The value $18$ takes $x = 2$ without dividing by $3$, $-6$ has the wrong sign, and $\frac{2}{3}$ is $x$ itself, not $9x$.`,
      },
    ],
  },
  [r`How do you solve an equation of the form $(x - h)^{2} = k$ without expanding?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Which list gives every solution of $(x - 4)^{2} = 7$?`,
        options: [r`$x = 4 \pm \sqrt{7}$`, r`$x = -4 \pm \sqrt{7}$`, r`$x = 4 + \sqrt{7}$ only`, r`$x = 4 \pm 7$`],
        correctAnswer: 0,
        explanation: r`Take the square root of both sides with both signs: $x - 4 = \pm\sqrt{7}$, so $x = 4 \pm \sqrt{7}$. Starting from $-4$ moves the $4$ across with the wrong sign, keeping only the plus sign loses a solution, and $4 \pm 7$ forgets to take the root of $7$.`,
      },
      {
        question: r`Which list gives every solution of $3(x + 1)^{2} = 48$?`,
        options: [r`$x = 5$ or $x = -3$`, r`$x = 3$ only`, r`$x = 3$ or $x = -5$`, r`$x = 15$ or $x = -17$`],
        correctAnswer: 2,
        explanation: r`Divide by $3$ first: $(x + 1)^{2} = 16$, so $x + 1 = \pm 4$ and $x = 3$ or $x = -5$. The pair $5$ and $-3$ adds $1$ instead of subtracting it, $3$ alone drops the negative root, and $15$ and $-17$ use $\pm 16$ without taking the square root.`,
      },
      {
        question: r`The two numbers that satisfy $(x - 9)^{2} = 30$ are added together. What is the total?`,
        options: [r`$9$`, r`$0$`, r`$2\sqrt{30}$`, r`$18$`],
        correctAnswer: 3,
        explanation: r`The solutions are $9 + \sqrt{30}$ and $9 - \sqrt{30}$. Adding them cancels the roots and leaves $18$. The value $9$ is only the midpoint, $0$ would be the sum for $x^{2} = 30$, and $2\sqrt{30}$ is the difference of the solutions.`,
      },
      {
        question: r`A square garden has sides of $x + 3$ meters and an area of $49$ square meters. What is $x$?`,
        options: [r`$10$`, r`$46$`, r`$4$`, r`$7$`],
        correctAnswer: 2,
        explanation: r`$(x + 3)^{2} = 49$ gives $x + 3 = \pm 7$. A side length is positive, so $x + 3 = 7$ and $x = 4$. The value $10$ adds $3$ instead of subtracting, $46$ subtracts $3$ from $49$ without taking the root, and $7$ is the side length, not $x$.`,
      },
      {
        question: r`Which list gives every solution of $(2x - 1)^{2} = 9$?`,
        options: [r`$x = 4$ or $x = -2$`, r`$x = 2$ or $x = -1$`, r`$x = 1$ or $x = -2$`, r`$x = 5$ or $x = -4$`],
        correctAnswer: 1,
        explanation: r`$2x - 1 = \pm 3$, so $2x = 4$ or $2x = -2$, giving $x = 2$ or $x = -1$. The pair $4$ and $-2$ forgets to divide by $2$, the pair $1$ and $-2$ subtracts $1$ instead of adding it, and $5$ and $-4$ use $\pm 9$ without taking the square root.`,
      },
      {
        question: r`The graph of $y = (x - 2)^{2} - 36$ crosses the $x$-axis at two points. How far apart are those points?`,
        options: [r`$12$`, r`$6$`, r`$4$`, r`$8$`],
        correctAnswer: 0,
        explanation: r`Set $y = 0$: $(x - 2)^{2} = 36$, so $x = 2 \pm 6$, which is $8$ or $-4$. The distance between them is $8 - (-4) = 12$. The value $6$ is the distance from the axis of symmetry to one crossing, $4$ adds the two solutions, and $8$ is just the larger solution.`,
      },
    ],
  },
  [r`When should you use the quadratic formula (or Desmos) instead of factoring?`]: {
    kind: 'concept',
    more: [
      {
        question: r`For $3x^{2} - 2x - 4 = 0$, the discriminant is $4 + 48 = 52$. What is the best way to get the exact solutions?`,
        options: [r`Use the quadratic formula, since $52$ is not a perfect square`, r`Factor over the integers, since the value $52$ is positive`, r`Factor over the integers, since $52$ is an even number`, r`Stop, since a discriminant of $52$ means no real solutions`],
        correctAnswer: 0,
        explanation: r`A quadratic factors over the integers only when its discriminant is a perfect square, and $52$ is not one, so go straight to the formula (or a graph). Being positive only says there are two real solutions, being even says nothing about factoring, and "no real solutions" needs a negative discriminant.`,
      },
      {
        question: r`Which expression CAN be factored over the integers, so the quadratic formula is not needed?`,
        options: [r`$2x^{2} + 7x + 4$`, r`$2x^{2} + 7x + 5$`, r`$2x^{2} + 7x + 2$`, r`$2x^{2} + 7x + 1$`],
        correctAnswer: 1,
        explanation: r`Check each discriminant $49 - 8c$. For $c = 5$ it is $9$, a perfect square, and the expression factors as $(2x + 5)(x + 1)$. For $c = 4$, $2$ and $1$ it is $17$, $33$ and $41$, none of them perfect squares, so those need the formula.`,
      },
    ],
  },
  [r`An equation with an unknown constant has "exactly one real solution." What do you do, and what is that solution?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The parabola $y = 2x^{2} + kx + 8$, with $k > 0$, has a double root. What number is $k$?`,
        options: [r`$64$`, r`$16$`, r`$4$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`Set the discriminant to zero: $k^{2} - 4(2)(8) = 0$, so $k^{2} = 64$ and the positive value is $k = 8$. The value $64$ is $k^{2}$, not $k$, $16$ is $ac$ with no square root taken, and $4$ comes from $k^{2} = ac$ with the $4$ left out.`,
      },
      {
        question: r`For a certain constant $c$, the quadratic $x^{2} - 14x + c$ has a single repeated root. What is that root?`,
        options: [r`$49$`, r`$-7$`, r`$7$`, r`$14$`],
        correctAnswer: 2,
        explanation: r`A repeated root means the discriminant is zero, and the root is then $x = -\frac{b}{2a} = \frac{14}{2} = 7$. The value $49$ is the constant $c$ that makes the discriminant zero, not the solution, $-7$ has the wrong sign, and $14$ forgets to divide by $2a$.`,
      },
      {
        question: r`The horizontal line $y = k$ meets the parabola $y = x^{2} - 6x + 14$ at a single point. What number is $k$?`,
        options: [r`$9$`, r`$5$`, r`$23$`, r`$-5$`],
        correctAnswer: 1,
        explanation: r`Set them equal and write it in standard form: $x^{2} - 6x + (14 - k) = 0$. Setting the discriminant to zero gives $36 - 4(14 - k) = 0$, so $14 - k = 9$ and $k = 5$. The value $9$ is the constant term needed, not $k$, $23$ adds $9$ to $14$, and $-5$ subtracts in the wrong order.`,
      },
      {
        question: r`For a nonzero constant $k$, the function $f(x) = kx^{2} + 12x + 9$ has only a single zero. What number is $k$?`,
        options: [r`$4$`, r`$16$`, r`$36$`, r`$-4$`],
        correctAnswer: 0,
        explanation: r`Set the discriminant to zero: $144 - 4(k)(9) = 0$, so $36k = 144$ and $k = 4$. The value $16$ divides $144$ by $9$ and forgets the $4$, $36$ is the coefficient of $k$, and $-4$ makes the discriminant $288$, which gives two zeros.`,
      },
      {
        question: r`The line $y = 2x + k$ touches the parabola $y = x^{2}$ at exactly one point. What number is $k$?`,
        options: [r`$1$`, r`$4$`, r`$-1$`, r`$-4$`],
        correctAnswer: 2,
        explanation: r`Set them equal: $x^{2} - 2x - k = 0$. One point means a zero discriminant: $4 + 4k = 0$, so $k = -1$. The value $1$ loses the sign of $c = -k$, and $4$ or $-4$ comes from stopping at $b^{2} = 4$ without solving for $k$.`,
      },
      {
        question: r`The quadratic $3x^{2} - 12x + c$ has a double root. What are $c$ and the root?`,
        options: [r`$c = 12$ and $x = -2$`, r`$c = 48$ and $x = 2$`, r`$c = 36$ and $x = 6$`, r`$c = 12$ and $x = 2$`],
        correctAnswer: 3,
        explanation: r`$144 - 12c = 0$ gives $c = 12$, and the solution is $x = -\frac{b}{2a} = \frac{12}{6} = 2$. The value $x = -2$ drops the minus sign in $-b$, $c = 48$ divides $144$ by $3$ and forgets the $4$, and $c = 36$ with $x = 6$ ignores the leading coefficient.`,
      },
    ],
  },
  [r`An equation with an unknown constant has "no real solutions." How do you find the least integer value of the constant?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The graphs of $y = x^{2} + c$ and $y = 8x$ never meet. What is the smallest integer that $c$ can be?`,
        options: [r`$16$`, r`$15$`, r`$65$`, r`$17$`],
        correctAnswer: 3,
        explanation: r`Setting them equal gives $x^{2} - 8x + c = 0$, and never meeting means no real solutions: $64 - 4c < 0$, so $c > 16$ and the smallest integer is $17$. The value $16$ is the boundary, which gives one real solution, $15$ steps the wrong way, and $65$ leaves the $4$ out of $4ac$.`,
      },
      {
        question: r`The equation $5x^{2} + 10x + c = 0$ has no real solutions. Which inequality describes every possible $c$?`,
        options: [r`$c > 5$`, r`$c < 5$`, r`$c \ge 5$`, r`$c > 25$`],
        correctAnswer: 0,
        explanation: r`The discriminant must be negative: $100 - 20c < 0$, so $c > 5$. Reversing the inequality gives two real solutions, including $c = 5$ allows a zero discriminant, which is one real solution, and $c > 25$ leaves out the leading coefficient $5$.`,
      },
      {
        question: r`The parabola $y = -x^{2} + 6x + c$ lies entirely below the $x$-axis. What is the greatest integer that $c$ can be?`,
        options: [r`$-9$`, r`$-10$`, r`$-8$`, r`$9$`],
        correctAnswer: 1,
        explanation: r`The graph never reaches the axis, so the discriminant must be negative: $36 - 4(-1)(c) = 36 + 4c < 0$, so $c < -9$ and the greatest integer is $-10$. The value $-9$ is the boundary, which gives one real solution, $-8$ steps the wrong way, and $9$ loses the sign of $a = -1$.`,
      },
      {
        question: r`The quadratic $x^{2} + bx + 16$ is positive for every real number $x$. What is the greatest integer that $b$ can be?`,
        options: [r`$8$`, r`$3$`, r`$7$`, r`$63$`],
        correctAnswer: 2,
        explanation: r`Always positive means the graph never reaches the $x$-axis, so the discriminant must be negative: $b^{2} - 64 < 0$, so $-8 < b < 8$ and the greatest integer is $7$. The value $8$ is the boundary, where there is one real solution, $3$ comes from $b^{2} < 16$ with the $4$ left out, and $63$ forgets to take the square root.`,
      },
      {
        question: r`The function $f(x) = ax^{2} - 8x + 2$ has no real zeros. What is the smallest whole number that $a$ can be?`,
        options: [r`$8$`, r`$7$`, r`$9$`, r`$33$`],
        correctAnswer: 2,
        explanation: r`The discriminant must be negative: $64 - 8a < 0$, so $a > 8$ and the smallest integer is $9$. The value $8$ is the boundary, where the discriminant is zero and there is one real solution, $7$ steps the wrong way, and $33$ leaves the $4$ out of $4ac$.`,
      },
      {
        question: r`For which listed $c$ does the graph of $y = 4x^{2} + 4x + c$ stay off the $x$-axis entirely?`,
        options: [r`$c = 1$`, r`$c = 0$`, r`$c = -3$`, r`$c = 2$`],
        correctAnswer: 3,
        explanation: r`Staying off the axis means no real zeros, so the discriminant must be negative: $16 - 16c < 0$, so $c > 1$, and only $c = 2$ qualifies. With $c = 1$ the discriminant is zero, which is one real solution, and with $c = 0$ or $c = -3$ it is positive, which is two.`,
      },
    ],
  },
}
