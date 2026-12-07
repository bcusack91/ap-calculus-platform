import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-quadratic-equations`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Quadratic formula?`]: {
    question: r`Which expression gives the solutions of $2x^{2} - 3x - 1 = 0$?`,
    options: [r`$\frac{-3 \pm \sqrt{17}}{4}$`, r`$\frac{3 \pm \sqrt{17}}{2}$`, r`$\frac{3 \pm \sqrt{17}}{4}$`, r`$\frac{3 \pm \sqrt{1}}{4}$`],
    correctAnswer: 2,
    explanation: r`Here $a = 2$, $b = -3$, $c = -1$, so $-b = 3$, $b^{2} - 4ac = 9 + 8 = 17$ and $2a = 4$. Starting with $-3$ forgets that $-b$ is positive when $b$ is negative. A denominator of $2$ drops the leading coefficient, and $\sqrt{1}$ comes from computing $9 - 8$ instead of $9 + 8$.`,
  },
  [r`Vertex form of a quadratic?`]: {
    question: r`Which statement describes the graph of $y = -2(x + 3)^{2} + 7$?`,
    options: [r`Vertex $(-3, 7)$, opens down`, r`Vertex $(3, 7)$, opens down`, r`Vertex $(-3, 7)$, opens up`, r`Vertex $(3, -7)$, opens up`],
    correctAnswer: 0,
    explanation: r`Write $x + 3$ as $x - (-3)$, so $h = -3$ and $k = 7$, and the negative $a$ means the parabola opens down. A vertex with $x = 3$ reads the sign inside the parentheses without flipping it. The choices that open up ignore the sign of $a = -2$.`,
  },
  [r`What does the discriminant ($b^2 - 4ac$) tell you?`]: {
    question: r`The graph of which function crosses the $x$-axis at two different points?`,
    options: [r`$y = x^{2} - 6x + 9$`, r`$y = x^{2} - 6x + 10$`, r`$y = x^{2} - 6x + 12$`, r`$y = x^{2} - 6x + 7$`],
    correctAnswer: 3,
    explanation: r`The discriminant is $36 - 4c$. With $c = 7$ it is $8$, which is positive, so the graph crosses the $x$-axis twice. With $c = 9$ it is $0$ (the vertex sits on the axis, one point), and with $c = 10$ or $c = 12$ it is negative (the graph never reaches the axis).`,
  },
  [r`To factor $x^{2} + bx + c$, what two numbers are you looking for?`]: {
    question: r`To factor $x^{2} - 2x - 15$, which two numbers do you need?`,
    options: [r`$-3$ and $5$`, r`$3$ and $-5$`, r`$-3$ and $-5$`, r`$3$ and $5$`],
    correctAnswer: 1,
    explanation: r`The numbers must multiply to $-15$ and add to $-2$: $3 \cdot (-5) = -15$ and $3 + (-5) = -2$. The pair $-3$ and $5$ multiplies correctly but adds to $+2$. The pairs with matching signs multiply to $+15$, not $-15$.`,
  },
  [r`How do you factor $ax^{2} + bx + c$ when $a$ is not $1$?`]: {
    question: r`Splitting the middle term of $3x^{2} + 10x + 8$ and then grouping gives which product of binomials?`,
    options: [r`$(3x + 2)(x + 4)$`, r`$(3x + 4)(x + 2)$`, r`$(3x + 8)(x + 1)$`, r`$(3x + 1)(x + 8)$`],
    correctAnswer: 1,
    explanation: r`Here $ac = 24$, and $4$ and $6$ multiply to $24$ and add to $10$: $3x^{2} + 4x + 6x + 8 = x(3x + 4) + 2(3x + 4) = (3x + 4)(x + 2)$. The other products all start with $3x^{2}$ and end with $8$, but their middle terms are $14x$, $11x$ and $25x$.`,
  },
  [r`What is the zero product property, and why does it let you solve a factored quadratic?`]: {
    question: r`A student is asked to solve $(x - 3)(x + 1) = 12$. Which pair of numbers makes the equation a true statement?`,
    options: [r`$x = 3$ or $x = -1$`, r`$x = 15$ or $x = 11$`, r`$x = -5$ or $x = 3$`, r`$x = 5$ or $x = -3$`],
    correctAnswer: 3,
    explanation: r`The zero product property needs $0$ on one side, so expand first: $x^{2} - 2x - 3 = 12$ becomes $x^{2} - 2x - 15 = 0$, or $(x - 5)(x + 3) = 0$, giving $x = 5$ or $x = -3$. Reading off $3$ and $-1$ treats the $12$ as if it were $0$. Getting $15$ and $11$ sets each factor equal to $12$, and $-5$ and $3$ flips the signs of the correct solutions.`,
  },
  [r`How does a difference of squares, $a^{2} - b^{2}$, factor?`]: {
    question: r`The expression $9x^{2} - 16$ is a difference of squares. Which product of binomials is equal to it?`,
    options: [r`$(3x + 4)(3x - 4)$`, r`$(3x - 4)(3x - 4)$`, r`$(9x + 4)(9x - 4)$`, r`$(3x + 16)(3x - 16)$`],
    correctAnswer: 0,
    explanation: r`$9x^{2} = (3x)^{2}$ and $16 = 4^{2}$, so the difference of squares factors as $(3x + 4)(3x - 4)$. Using $(3x - 4)$ twice gives a middle term $-24x$ and a constant of $+16$. The other two forget to take the square root of $9$ or of $16$.`,
  },
  [r`How do you recognize and factor a perfect square trinomial?`]: {
    question: r`Which expression is a perfect square trinomial?`,
    options: [r`$4x^{2} + 6x + 9$`, r`$4x^{2} + 12x - 9$`, r`$4x^{2} + 12x + 9$`, r`$4x^{2} + 13x + 9$`],
    correctAnswer: 2,
    explanation: r`The roots of the first and last terms are $2x$ and $3$, and twice their product is $12x$, so $4x^{2} + 12x + 9 = (2x + 3)^{2}$. A middle term of $6x$ is the product without the doubling. A last term of $-9$ is not a square, and $13x$ is not twice the product.`,
  },
  [r`How do you solve a quadratic with no constant term, such as $3x^{2} = 12x$?`]: {
    question: r`Which list gives every number that makes $2x^{2} = -14x$ a true statement?`,
    options: [r`$x = -7$ only`, r`$x = 0$ or $x = 7$`, r`$x = 7$ only`, r`$x = 0$ or $x = -7$`],
    correctAnswer: 3,
    explanation: r`Move everything to one side: $2x^{2} + 14x = 0$, so $2x(x + 7) = 0$ and $x = 0$ or $x = -7$. Dividing both sides by $x$ leaves only $x = -7$ and throws away $x = 0$. The choices with $7$ come from a sign slip when moving $-14x$ across.`,
  },
  [r`How do you solve an equation of the form $(x - h)^{2} = k$ without expanding?`]: {
    question: r`Taking the square root of both sides, which list gives every number that satisfies $(x + 2)^{2} = 25$?`,
    options: [r`$x = 7$ or $x = -3$`, r`$x = 3$ or $x = -7$`, r`$x = 3$ only`, r`$x = 23$ only`],
    correctAnswer: 1,
    explanation: r`Take the square root with both signs: $x + 2 = \pm 5$, so $x = 3$ or $x = -7$. Listing only $x = 3$ drops the negative root. Getting $7$ and $-3$ adds $2$ instead of subtracting it, and $23$ subtracts $2$ from $25$ without taking the square root.`,
  },
  [r`When should you use the quadratic formula (or Desmos) instead of factoring?`]: {
    question: r`Which expression cannot be factored over the integers, so its zeros need the quadratic formula?`,
    options: [r`$x^{2} + 6x + 3$`, r`$x^{2} + 6x + 5$`, r`$x^{2} + 6x + 8$`, r`$x^{2} + 6x - 7$`],
    correctAnswer: 0,
    explanation: r`For $x^{2} + 6x + 3$ the discriminant is $36 - 12 = 24$, which is not a perfect square, so it will not factor over the integers. The others have discriminants $16$, $4$ and $64$, all perfect squares: they factor as $(x + 1)(x + 5)$, $(x + 2)(x + 4)$ and $(x + 7)(x - 1)$.`,
  },
  [r`An equation with an unknown constant has "exactly one real solution." What do you do, and what is that solution?`]: {
    question: r`The graph of $y = 4x^{2} - 20x + c$ touches the $x$-axis at a single point, its vertex. What number is $c$?`,
    options: [r`$100$`, r`$10$`, r`$25$`, r`$-25$`],
    correctAnswer: 2,
    explanation: r`Touching the axis once means one repeated zero, so set the discriminant to zero: $400 - 16c = 0$, so $c = 25$. Getting $100$ uses $b^{2} - 4c$ and drops the leading coefficient $4$. The value $10$ is only half of $b$, and $-25$ comes from a sign slip in $400 - 16c = 0$.`,
  },
  [r`An equation with an unknown constant has "no real solutions." How do you find the least integer value of the constant?`]: {
    question: r`The graph of $y = 2x^{2} + 4x + c$ never reaches the $x$-axis. What is the smallest integer that $c$ can be?`,
    options: [r`$3$`, r`$2$`, r`$1$`, r`$5$`],
    correctAnswer: 0,
    explanation: r`Never reaching the axis means no real zeros, so the discriminant must be negative: $16 - 8c < 0$, so $c > 2$ and the least integer is $3$. The boundary $c = 2$ makes the discriminant zero, so the graph touches the axis once. The value $1$ reverses the inequality, and $5$ comes from $16 - 4c < 0$, which drops the leading coefficient.`,
  },
  [r`What number completes the square for $x^{2} + bx$?`]: {
    question: r`The equation $x^{2} - 12x + 5 = 0$ is rewritten as $(x - 6)^{2} = k$. What is the value of $k$?`,
    options: [r`$41$`, r`$36$`, r`$139$`, r`$31$`],
    correctAnswer: 3,
    explanation: r`Move the $5$ over: $x^{2} - 12x = -5$. Half of $-12$ is $-6$ and its square is $36$, so add $36$ to both sides: $(x - 6)^{2} = 31$. Getting $41$ adds $5$ instead of $-5$, $36$ forgets the constant entirely, and $139$ squares $12$ without halving it first.`,
  },
  [r`How do you write $y = x^{2} + bx + c$ in vertex form?`]: {
    question: r`Which equation is $y = x^{2} + 10x + 18$ written in vertex form?`,
    options: [r`$y = (x + 5)^{2} + 18$`, r`$y = (x + 5)^{2} - 7$`, r`$y = (x + 5)^{2} + 43$`, r`$y = (x - 5)^{2} - 7$`],
    correctAnswer: 1,
    explanation: r`Add and subtract $\left(\frac{10}{2}\right)^{2} = 25$: $y = (x^{2} + 10x + 25) - 25 + 18 = (x + 5)^{2} - 7$. Keeping $+18$ forgets to subtract the $25$ that was added, and $+43$ adds it a second time. Writing $(x - 5)^{2}$ gives a middle term of $-10x$.`,
  },
  [r`How do you find the minimum or maximum VALUE of a quadratic function, and its range?`]: {
    question: r`Which inequality describes every output $y$ that $f(x) = -3(x + 1)^{2} + 8$ can produce?`,
    options: [r`$y \geq 8$`, r`$y \leq -1$`, r`$y \leq 8$`, r`$y \geq -3$`],
    correctAnswer: 2,
    explanation: r`The vertex is $(-1, 8)$ and $a = -3$ is negative, so the parabola opens down and $8$ is the maximum: the range is $y \leq 8$. Writing $y \geq 8$ treats the vertex as a minimum. The other two use $h = -1$ or $a = -3$, neither of which is the $y$-coordinate of the vertex.`,
  },
  [r`Standard form, factored form, vertex form: what can you read directly from each?`]: {
    question: r`The function $f(x) = 2(x - 1)(x - 7)$ can be written in several equivalent forms. Which form shows the minimum value of $f$ as a constant in the expression?`,
    options: [r`$2(x - 4)^{2} - 18$`, r`$2x^{2} - 16x + 14$`, r`$2(x - 1)(x - 7)$`, r`$2(x^{2} - 8x + 7)$`],
    correctAnswer: 0,
    explanation: r`Vertex form shows the vertex $(4, -18)$, so the minimum value $-18$ is visible as the constant. Standard form $2x^{2} - 16x + 14$ shows the $y$-intercept $14$, and the factored form shows the $x$-intercepts $1$ and $7$. The form $2(x^{2} - 8x + 7)$ shows none of these directly.`,
  },
  [r`Where is the vertex of $y = ax^{2} + bx + c$?`]: {
    question: r`At which point does the graph of $y = 3x^{2} + 12x + 7$ turn around?`,
    options: [r`$(2, 43)$`, r`$(-4, 7)$`, r`$(-2, 7)$`, r`$(-2, -5)$`],
    correctAnswer: 3,
    explanation: r`$x = -\frac{b}{2a} = -\frac{12}{6} = -2$, and substituting gives $y = 12 - 24 + 7 = -5$. Using $x = 2$ drops the negative sign, and $x = -4$ divides by $a$ instead of $2a$. The point $(-2, 7)$ uses the constant $7$ as the $y$-coordinate instead of substituting.`,
  },
  [r`How do you find a parabola's axis of symmetry from its two $x$-intercepts?`]: {
    question: r`The graph of a quadratic function has $x$-intercepts $-3$ and $9$. What is the $x$-coordinate of its vertex?`,
    options: [r`$6$`, r`$3$`, r`$12$`, r`$-3$`],
    correctAnswer: 1,
    explanation: r`The axis of symmetry is halfway between the intercepts: $\frac{-3 + 9}{2} = 3$, and the vertex lies on it. The value $6$ is the sum of the intercepts without dividing by $2$ (and also half the distance between them). The value $12$ is the distance between the intercepts, and $-3$ is just one of the intercepts.`,
  },
  [r`How do you find the $y$-intercept of a quadratic given in vertex form or factored form?`]: {
    question: r`What is the $y$-intercept of the graph of $y = -2(x + 1)(x - 4)$?`,
    options: [r`$-8$`, r`$-4$`, r`$8$`, r`$4$`],
    correctAnswer: 2,
    explanation: r`Substitute $x = 0$: $y = -2(1)(-4) = 8$. Getting $-8$ loses one of the two negative signs, and $-4$ multiplies $1$ by $-4$ but leaves out the leading $-2$. The value $4$ is an $x$-intercept, read from the factor $(x - 4)$.`,
  },
  [r`How do you decide where a quadratic function is positive and where it is negative?`]: {
    question: r`For which inputs $x$ does the graph of $f(x) = -(x - 1)(x - 6)$ lie above the $x$-axis?`,
    options: [r`$1 < x < 6$`, r`$x < 1$ or $x > 6$`, r`$-6 < x < -1$`, r`$x < -6$ or $x > -1$`],
    correctAnswer: 0,
    explanation: r`The zeros are $1$ and $6$, and the leading negative sign means the parabola opens down, so it is positive (above the axis) between its zeros: $1 < x < 6$. Choosing $x < 1$ or $x > 6$ would be right for a parabola that opens up. The choices with $-6$ and $-1$ flip the signs of the zeros.`,
  },
  [r`How do you count the whole numbers that satisfy a quadratic inequality?`]: {
    question: r`How many integers $x$ satisfy $(x - 3)(x - 12) \leq 0$?`,
    options: [r`$8$`, r`$9$`, r`$11$`, r`$10$`],
    correctAnswer: 3,
    explanation: r`The product is zero or negative from $x = 3$ through $x = 12$, and because of $\leq$ both zeros count: $12 - 3 + 1 = 10$ integers. Counting $8$ leaves out both zeros, which is right only for a strict $<$. Getting $9$ subtracts without adding $1$, and $11$ adds one too many.`,
  },
  [r`How do you find a parabola's equation from its vertex and one other point?`]: {
    question: r`A parabola has vertex $(1, -5)$ and passes through the point $(3, 7)$. Which equation describes it?`,
    options: [r`$y = 6(x - 1)^{2} - 5$`, r`$y = 3(x - 1)^{2} - 5$`, r`$y = 3(x + 1)^{2} - 5$`, r`$y = (x - 1)^{2} - 5$`],
    correctAnswer: 1,
    explanation: r`Substitute the point into $y = a(x - 1)^{2} - 5$: $7 = a(2)^{2} - 5$, so $4a = 12$ and $a = 3$. Getting $a = 6$ forgets to square the $2$. Writing $(x + 1)^{2}$ puts the vertex at $x = -1$, and leaving out $a$ assumes $a = 1$, which gives $y = -1$ at $x = 3$.`,
  },
  [r`In the model $h(t) = -16t^{2} + v_0 t + h_0$, what do $h_0$ and $v_0$ represent?`]: {
    question: r`A ball's height in feet $t$ seconds after it is thrown is $h(t) = -16t^{2} + 40t + 6$. What does the $6$ represent?`,
    options: [r`The greatest height that the ball reaches`, r`The upward speed of the ball when thrown`, r`The height of the ball when it is thrown`, r`The time the ball takes to reach the ground`],
    correctAnswer: 2,
    explanation: r`At $t = 0$ the model gives $h = 6$, so $6$ is the starting height in feet. The starting upward speed is the coefficient of $t$, which is $40$. The greatest height and the landing time are not any of the three numbers in the model: they have to be calculated.`,
  },
  [r`For a height model $h(t)$, how do you find the maximum height and the time the object lands?`]: {
    question: r`A stone's height in meters $t$ seconds after it is thrown is $h(t) = -5t^{2} + 30t + 35$. How many seconds after it is thrown does the stone hit the ground?`,
    options: [r`$7$`, r`$3$`, r`$6$`, r`$1$`],
    correctAnswer: 0,
    explanation: r`Set $h = 0$ and divide by $-5$: $t^{2} - 6t - 7 = 0$, so $(t - 7)(t + 1) = 0$ and the positive solution is $t = 7$. The value $3$ is the time of the maximum height, $t = -\frac{b}{2a}$, and $6$ doubles it, which works only for a launch from ground level. The value $1$ is the rejected solution $t = -1$ with its sign dropped.`,
  },
  [r`Each price increase loses some customers. How do you set up the revenue and find its maximum?`]: {
    question: r`A car wash charges 8 dollars and serves 120 customers a day. Each 1 dollar increase in price loses 10 customers a day. What price gives the greatest daily revenue?`,
    options: [r`2 dollars`, r`12 dollars`, r`20 dollars`, r`10 dollars`],
    correctAnswer: 3,
    explanation: r`With $n$ increases, revenue is $(8 + n)(120 - 10n)$, which is zero at $n = -8$ and $n = 12$, so the vertex is at $n = 2$ and the price is $8 + 2 = 10$ dollars. Answering 2 dollars gives $n$ instead of the price. The choices 12 and 20 dollars use the zero $n = 12$, where no customers are left.`,
  },
  [r`Two numbers have a fixed sum $S$. When is their product greatest? (Same question: a rectangle with a fixed perimeter and the greatest area.)`]: {
    question: r`Two positive numbers add to $14$. What is the greatest possible value of their product?`,
    options: [r`$48$`, r`$49$`, r`$28$`, r`$196$`],
    correctAnswer: 1,
    explanation: r`The product $x(14 - x)$ is greatest when the two numbers are equal, $7$ and $7$, giving $49$. The value $48$ comes from $6$ and $8$, which is close but smaller. The value $28$ doubles the sum, and $196$ squares the whole sum instead of half of it.`,
  },
  [r`A border of uniform width $x$ surrounds an $L$ by $W$ rectangle. What are the outer dimensions?`]: {
    question: r`A $5$ foot by $8$ foot rug lies in the middle of a floor, leaving a border of bare floor $2$ feet wide on every side. What is the area of the whole floor, in square feet?`,
    options: [r`$70$`, r`$40$`, r`$108$`, r`$68$`],
    correctAnswer: 2,
    explanation: r`The border adds $2$ feet at both ends of each dimension, so the floor is $(5 + 4)$ by $(8 + 4)$, which is $9 \cdot 12 = 108$. Getting $70$ adds the width only once to each side: $7 \cdot 10$. The value $40$ is the rug alone, and $68$ is the area of the border alone.`,
  },
  [r`A rectangle is fenced on three sides with $F$ feet of fencing; a wall is the fourth side. How do you write its area?`]: {
    question: r`A rectangular pen is built against a barn wall using $40$ feet of fencing for the other three sides. Each of the two sides that meet the wall is $8$ feet long. What is the area of the pen, in square feet?`,
    options: [r`$192$`, r`$256$`, r`$96$`, r`$320$`],
    correctAnswer: 0,
    explanation: r`The two sides that meet the wall use $16$ feet, so the side along the wall is $40 - 16 = 24$ feet and the area is $8 \cdot 24 = 192$. Getting $256$ subtracts only one $8$ foot side from the fencing. The value $96$ fences all four sides, giving an $8$ by $12$ pen, and $320$ multiplies $8$ by all $40$ feet.`,
  },
  [r`The vertex of a model lands between two whole numbers, but the input must be a whole number. What do you do?`]: {
    question: r`A shop's daily profit, in dollars, from running $n$ ovens is $P(n) = -2n^{2} + 9n + 20$, where $n$ must be a whole number. What is the greatest possible daily profit?`,
    options: [r`$29$`, r`$30.125$`, r`$20$`, r`$30$`],
    correctAnswer: 3,
    explanation: r`The vertex is at $n = \frac{9}{4} = 2.25$, so compare the whole numbers on each side: $P(2) = -8 + 18 + 20 = 30$ and $P(3) = -18 + 27 + 20 = 29$. The greatest is $30$. The value $30.125$ is the profit at $n = 2.25$, which cannot happen, and $20$ is just the constant term, $P(0)$.`,
  },
  [r`How do you find the points where a line and a parabola intersect?`]: {
    question: r`The graphs of $y = x^{2} - 2x - 3$ and $y = 2x + 2$ intersect at two points. Which is the point with a positive $x$-coordinate?`,
    options: [r`$(5, 0)$`, r`$(5, 12)$`, r`$(1, 4)$`, r`$(-5, -8)$`],
    correctAnswer: 1,
    explanation: r`Set them equal: $x^{2} - 4x - 5 = 0$, so $(x - 5)(x + 1) = 0$ and $x = 5$ or $x = -1$. Substituting $x = 5$ into the line gives $y = 12$. The point $(5, 0)$ stops at $x$ and uses $0$ for $y$. The points with $x = 1$ and $x = -5$ flip the signs of the solutions.`,
  },
  [r`How do you tell how many times a line and a parabola intersect without solving?`]: {
    question: r`The line $y = 4x + k$ touches the parabola $y = x^{2} + 1$ at exactly one point. What is the value of $k$?`,
    options: [r`$3$`, r`$5$`, r`$-3$`, r`$-15$`],
    correctAnswer: 2,
    explanation: r`Set them equal: $x^{2} - 4x + (1 - k) = 0$. One point means the discriminant is zero: $16 - 4(1 - k) = 0$, so $1 - k = 4$ and $k = -3$. The value $3$ is a sign slip, $5$ adds $4$ to $1$ instead of solving for $k$, and $-15$ leaves the $4$ out of $4ac$.`,
  },
  [r`When does a horizontal line $y = c$ meet a parabola at exactly one point?`]: {
    question: r`The horizontal line $y = c$ meets the parabola $y = -x^{2} + 6x - 4$ at exactly one point. What is the value of $c$?`,
    options: [r`$5$`, r`$3$`, r`$-4$`, r`$-5$`],
    correctAnswer: 0,
    explanation: r`A horizontal line meets a parabola once only at the vertex. The vertex is at $x = -\frac{6}{-2} = 3$, where $y = -9 + 18 - 4 = 5$, so $c = 5$. The value $3$ is the vertex's $x$-coordinate, $-4$ is the $y$-intercept, and $-5$ is a sign slip in the substitution.`,
  },
  [r`What are the sum and the product of the solutions of $ax^{2} + bx + c = 0$?`]: {
    question: r`Without solving, a student adds the two roots of $3x^{2} + 12x - 5 = 0$. What total should the student get?`,
    options: [r`$4$`, r`$-12$`, r`$-\frac{5}{3}$`, r`$-4$`],
    correctAnswer: 3,
    explanation: r`The sum of the solutions is $-\frac{b}{a} = -\frac{12}{3} = -4$. Answering $4$ drops the negative sign, and $-12$ forgets to divide by the leading coefficient. The value $-\frac{5}{3}$ is $\frac{c}{a}$, the product of the solutions.`,
  },
  [r`How do you get $r^{2} + s^{2}$ or $\frac{1}{r} + \frac{1}{s}$ from a quadratic without finding its roots $r$ and $s$?`]: {
    question: r`The roots of $x^{2} - 6x + 4 = 0$ are $r$ and $s$. Without finding them, what number equals $r^{2} + s^{2}$?`,
    options: [r`$36$`, r`$28$`, r`$32$`, r`$44$`],
    correctAnswer: 1,
    explanation: r`The sum is $r + s = 6$ and the product is $rs = 4$, so $r^{2} + s^{2} = (r + s)^{2} - 2rs = 36 - 8 = 28$. The value $36$ is $(r + s)^{2}$ with nothing subtracted. Getting $32$ subtracts $rs$ only once, and $44$ adds $2rs$ instead of subtracting it.`,
  },
  [r`You are told $x^{2} + 3x = 7$ and asked for $x^{2} + 3x + 5$. What is the fast move?`]: {
    question: r`If $x^{2} - 4x = 9$, what is the value of $3x^{2} - 12x + 2$?`,
    options: [r`$11$`, r`$27$`, r`$29$`, r`$33$`],
    correctAnswer: 2,
    explanation: r`$3x^{2} - 12x$ is $3(x^{2} - 4x) = 3(9) = 27$, and adding $2$ gives $29$. Getting $11$ forgets to multiply the block by $3$, and $27$ forgets the $+2$. The value $33$ multiplies the $2$ by $3$ as well.`,
  },
  [r`How do you write a quadratic from its two zeros and one other point?`]: {
    question: r`A quadratic function has zeros $-1$ and $4$, and its graph passes through $(2, 12)$. Which equation defines it?`,
    options: [r`$y = -2(x + 1)(x - 4)$`, r`$y = 2(x + 1)(x - 4)$`, r`$y = (x + 1)(x - 4)$`, r`$y = -2(x - 1)(x + 4)$`],
    correctAnswer: 0,
    explanation: r`Substitute the point into $y = a(x + 1)(x - 4)$: $12 = a(3)(-2)$, so $a = -2$. With $a = 2$ the graph passes through $(2, -12)$, and assuming $a = 1$ gives $(2, -6)$. The choice with $(x - 1)(x + 4)$ has zeros $1$ and $-4$, the wrong signs.`,
  },
}
