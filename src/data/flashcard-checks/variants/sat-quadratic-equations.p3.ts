import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-quadratic-equations`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Two numbers have a fixed sum $S$. When is their product greatest? (Same question: a rectangle with a fixed perimeter and the greatest area.)`]: {
    kind: 'calc',
    more: [
      {
        question: r`A rectangle is bent from a wire $36$ centimeters long. What is the greatest possible area of the rectangle, in square centimeters?`,
        options: [r`$324$`, r`$72$`, r`$81$`, r`$80$`],
        correctAnswer: 2,
        explanation: r`The two side lengths add to half the perimeter, $18$, and their product is greatest when they are equal: $9 \times 9 = 81$. $324$ squares the whole $18$ instead of half of it, $72$ just doubles the perimeter, and $80$ is the $8$ by $10$ rectangle, which is close but not the square.`,
      },
      {
        question: r`The product of two numbers that add to $26$ is as great as it can be. What is one of the two numbers?`,
        options: [r`$13$`, r`$26$`, r`$12$`, r`$169$`],
        correctAnswer: 0,
        explanation: r`The product $x(26 - x)$ has its vertex at $x = \frac{26}{2} = 13$, so both numbers are $13$. $26$ is the sum, not half of it. $12$ pairs with $14$ for a product of $168$, which is less than $169$. $169$ is the greatest product itself, not one of the numbers.`,
      },
      {
        question: r`A loop of rope is pulled into a rectangle. The greatest area the rectangle can have is $64$ square meters. How long is the rope, in meters?`,
        options: [r`$8$`, r`$16$`, r`$64$`, r`$32$`],
        correctAnswer: 3,
        explanation: r`The greatest area comes from the square, so each side is $\sqrt{64} = 8$ meters and the rope is $4 \times 8 = 32$ meters. $8$ is one side only, $16$ is the sum of two sides (half the perimeter), and $64$ repeats the area.`,
      },
      {
        question: r`A gardener has $60$ meters of edging to go around all four sides of a rectangular flower bed. What is the greatest area, in square meters, the bed can have?`,
        options: [r`$900$`, r`$225$`, r`$200$`, r`$3600$`],
        correctAnswer: 1,
        explanation: r`The length and width add to $30$, and the area is greatest when they are equal: $15 \times 15 = 225$. $900$ squares $30$ (the full sum instead of half), $3600$ squares the whole perimeter, and $200$ is the $10$ by $20$ bed, which is smaller than the square.`,
      },
      {
        question: r`For a number $x$, the expression $x(16 - x)$ multiplies two numbers that always add to $16$. What is the greatest value the expression can have?`,
        options: [r`$64$`, r`$8$`, r`$256$`, r`$60$`],
        correctAnswer: 0,
        explanation: r`The two factors add to $16$, so the product is greatest when each is $8$: $8 \times 8 = 64$. $8$ is the value of $x$ at the maximum, not the product. $256$ squares $16$ instead of half of it, and $60$ is $6 \times 10$, an unequal split that gives less.`,
      },
      {
        question: r`Two positive numbers, which do not have to be whole numbers, add to $9$. What is the greatest possible value of their product?`,
        options: [r`$20$`, r`$40.5$`, r`$20.25$`, r`$81$`],
        correctAnswer: 2,
        explanation: r`The product is greatest when the numbers are equal, $4.5$ each: $4.5^{2} = 20.25$. $20$ is $4 \times 5$, the best whole-number pair, but whole numbers were not required. $81$ squares the sum itself, and $40.5$ halves $81$ instead of squaring half of $9$.`,
      },
    ],
  },
  [r`A border of uniform width $x$ surrounds an $L$ by $W$ rectangle. What are the outer dimensions?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A $4$ inch by $6$ inch photo is mounted on a mat that shows $1$ inch of mat on every side of the photo. What are the dimensions of the mat, in inches?`,
        options: [r`$5$ by $7$`, r`$6$ by $8$`, r`$4$ by $8$`, r`$8$ by $12$`],
        correctAnswer: 1,
        explanation: r`The mat adds $1$ inch at both ends of each dimension: $4 + 2 = 6$ and $6 + 2 = 8$. "$5$ by $7$" adds the width only once to each side, "$4$ by $8$" widens only one dimension, and "$8$ by $12$" doubles the photo instead of adding the border.`,
      },
      {
        question: r`A swimming pool is $10$ meters by $20$ meters. A deck $3$ meters wide runs all the way around it. What is the total area of the pool and deck together, in square meters?`,
        options: [r`$299$`, r`$200$`, r`$216$`, r`$416$`],
        correctAnswer: 3,
        explanation: r`The outer rectangle is $(10 + 6)$ by $(20 + 6)$, so the area is $16 \times 26 = 416$. $299$ is $13 \times 23$, adding the deck width only once. $200$ is the pool alone, and $216$ is the deck alone ($416 - 200$).`,
      },
      {
        question: r`A $12$ foot by $8$ foot vegetable plot is surrounded by a gravel path of uniform width $x$ feet. Which expression gives the total area of the plot and the path, in square feet?`,
        options: [r`$(12 + 2x)(8 + 2x)$`, r`$(12 + x)(8 + x)$`, r`$(12 - 2x)(8 - 2x)$`, r`$96 + 4x^{2}$`],
        correctAnswer: 0,
        explanation: r`The path adds $x$ at both ends of each dimension, so the outer rectangle is $(12 + 2x)$ by $(8 + 2x)$. $(12 + x)(8 + x)$ adds the width only once. $(12 - 2x)(8 - 2x)$ would be a strip cut from inside the plot, and $96 + 4x^{2}$ counts only the plot and the four corner squares.`,
      },
      {
        question: r`A $3$ inch by $5$ inch card is glued to the center of a backing sheet, leaving a border of uniform width on every side. The backing sheet has an area of $35$ square inches. How wide is the border, in inches?`,
        options: [r`$2$`, r`$5$`, r`$1$`, r`$0.5$`],
        correctAnswer: 2,
        explanation: r`$(3 + 2x)(5 + 2x) = 35$ gives $4x^{2} + 16x - 20 = 0$, or $x^{2} + 4x - 5 = 0$, so $x = 1$ (the sheet is $5$ by $7$). $2$ comes from $(3 + x)(5 + x) = 35$, adding the border only once. $5$ is the rejected negative root with its sign dropped, and $0.5$ halves the correct width.`,
      },
      {
        question: r`A framed mirror measures $14$ inches by $20$ inches including its frame, which is $3$ inches wide on every side. What is the area of the glass inside the frame, in square inches?`,
        options: [r`$187$`, r`$280$`, r`$520$`, r`$112$`],
        correctAnswer: 3,
        explanation: r`Working inward, the frame removes $3$ inches from both ends of each dimension: $(14 - 6)(20 - 6) = 8 \times 14 = 112$. $187$ is $11 \times 17$, removing the frame only once. $280$ is the whole framed area, and $520$ adds the frame outward instead of removing it.`,
      },
      {
        question: r`A square lawn $10$ meters on each side is surrounded by a walkway $1$ meter wide. What is the area of the walkway alone, in square meters?`,
        options: [r`$21$`, r`$44$`, r`$40$`, r`$144$`],
        correctAnswer: 1,
        explanation: r`The outer square is $10 + 2 = 12$ meters on each side, so the walkway is $144 - 100 = 44$. $21$ uses an outer side of $11$, adding the width once. $40$ counts four $10$ by $1$ strips and misses the four corners, and $144$ is the total area, lawn included.`,
      },
    ],
  },
  [r`A rectangle is fenced on three sides with $F$ feet of fencing; a wall is the fourth side. How do you write its area?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A dog run is built against the side of a house, using $50$ feet of fencing for the other three sides. Each of the two sides that meet the house is $10$ feet long. How long is the side opposite the house, in feet?`,
        options: [r`$30$`, r`$40$`, r`$15$`, r`$20$`],
        correctAnswer: 0,
        explanation: r`The two sides that meet the house use $2 \times 10 = 20$ feet, leaving $50 - 20 = 30$ feet for the side opposite the house. $40$ subtracts only one of the two sides. $15$ splits the remaining $30$ feet in two as if there were a fourth fenced side, and $20$ is the fencing used by the two short sides.`,
      },
      {
        question: r`A rectangular garden uses $36$ feet of fencing on three sides, with a stone wall as the fourth side. Each side that meets the wall is $w$ feet long. Which expression gives the garden's area, in square feet?`,
        options: [r`$w(36 - w)$`, r`$w(18 - w)$`, r`$w(36 - 2w)$`, r`$2w(36 - 2w)$`],
        correctAnswer: 2,
        explanation: r`Two sides of length $w$ use $2w$ feet, so the side along the wall is $36 - 2w$ and the area is $w(36 - 2w)$. $w(36 - w)$ subtracts only one side. $w(18 - w)$ is the area when all four sides are fenced, and $2w(36 - 2w)$ counts the width twice.`,
      },
      {
        question: r`A rectangular storage yard is fenced on three sides with $24$ meters of fencing; a warehouse wall is the fourth side. The yard's area is $70$ square meters. What are the two possible lengths, in meters, of each side that meets the wall?`,
        options: [r`$10$ and $14$`, r`$5$ and $7$`, r`$2$ and $35$`, r`$-5$ and $-7$`],
        correctAnswer: 1,
        explanation: r`$w(24 - 2w) = 70$ gives $2w^{2} - 24w + 70 = 0$, or $w^{2} - 12w + 35 = 0$, so $w = 5$ or $w = 7$. "$10$ and $14$" are the matching lengths along the wall, not the sides that meet it. "$2$ and $35$" just multiply to $70$ without using the fencing, and the negative pair has the signs of the factors, not of the solutions.`,
      },
      {
        question: r`A farmer has $28$ feet of fencing for three sides of a rectangular chicken yard; the barn is the fourth side. The area is $w(28 - 2w)$, where $w$ is each side that meets the barn. What is the greatest possible area, in square feet?`,
        options: [r`$196$`, r`$49$`, r`$112$`, r`$98$`],
        correctAnswer: 3,
        explanation: r`The zeros of $w(28 - 2w)$ are $0$ and $14$, so the vertex is at $w = 7$ and the area is $7 \times 14 = 98$. $196$ comes from the wrong model $w(28 - w)$, which subtracts only one side. $49$ multiplies $7$ by $7$ instead of by the $14$ foot side, and $112$ is $4 \times 28$.`,
      },
      {
        question: r`A rectangular patio is fenced on three sides with $44$ feet of railing, and the house wall is the fourth side. The side parallel to the house is $20$ feet long. How long is each side that meets the house, in feet?`,
        options: [r`$24$`, r`$22$`, r`$12$`, r`$64$`],
        correctAnswer: 2,
        explanation: r`The side along the house is $44 - 2w = 20$, so $2w = 24$ and $w = 12$. $24$ is the railing left for both sides together, not for each one. $22$ halves the whole $44$ feet, and $64$ adds the $20$ feet instead of subtracting it.`,
      },
      {
        question: r`A pen against a wall uses $30$ feet of fencing for its other three sides, so its area is $w(30 - 2w)$, where $w$ is each side that meets the wall. A pen with $w = 5$ has the same area as a pen with which other value of $w$?`,
        options: [r`$10$`, r`$20$`, r`$15$`, r`$25$`],
        correctAnswer: 0,
        explanation: r`With $w = 5$ the area is $5 \times 20 = 100$, and with $w = 10$ it is $10 \times 10 = 100$. $20$ is the side along the wall when $w = 5$; as a value of $w$ it would need $40$ feet of fencing. $15$ gives an area of $0$, and $25$ comes from the wrong model $w(30 - w)$.`,
      },
    ],
  },
  [r`The vertex of a model lands between two whole numbers, but the input must be a whole number. What do you do?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A food truck's hourly profit, in dollars, with $n$ workers is $P(n) = -3n^{2} + 16n + 10$, where $n$ must be a whole number. What is the greatest possible hourly profit, in dollars?`,
        options: [r`$30$`, r`$31\frac{1}{3}$`, r`$10$`, r`$31$`],
        correctAnswer: 3,
        explanation: r`The vertex is at $n = \frac{16}{6} \approx 2.67$, so compare $P(2) = 30$ with $P(3) = -27 + 48 + 10 = 31$; the greatest is $31$. $31\frac{1}{3}$ is the value at the vertex itself, which needs a fractional worker. $30$ is the value on the other side of the vertex, and $10$ is the profit with no workers.`,
      },
      {
        question: r`A craft seller's revenue, in dollars, from setting up $n$ display tables is $R(n) = -5n^{2} + 32n$. Only whole tables can be set up. How many tables give the greatest revenue?`,
        options: [r`$3.2$`, r`$3$`, r`$4$`, r`$51$`],
        correctAnswer: 1,
        explanation: r`The vertex is at $n = \frac{32}{10} = 3.2$, so compare $R(3) = -45 + 96 = 51$ with $R(4) = -80 + 128 = 48$; three tables win. $3.2$ is not a whole number of tables. $4$ is the whole number on the other side, which gives less, and $51$ is the revenue, not the number of tables.`,
      },
      {
        question: r`The cost, in dollars, of shipping an order in $n$ boxes is $C(n) = 2n^{2} - 13n + 40$, where $n$ is a whole number. What is the least possible shipping cost, in dollars?`,
        options: [r`$18.875$`, r`$20$`, r`$19$`, r`$40$`],
        correctAnswer: 2,
        explanation: r`The vertex is at $n = \frac{13}{4} = 3.25$, so compare $C(3) = 18 - 39 + 40 = 19$ with $C(4) = 32 - 52 + 40 = 20$; the least is $19$. $18.875$ is the value at $n = 3.25$, which is not a whole number of boxes. $20$ is the value on the other side of the vertex, and $40$ is the constant term.`,
      },
      {
        question: r`A school play's nightly income, in hundreds of dollars, when tickets cost $n$ dollars is $I(n) = -4n^{2} + 30n$. The ticket price must be a whole number of dollars. What is the greatest possible nightly income, in hundreds of dollars?`,
        options: [r`$56$`, r`$56.25$`, r`$54$`, r`$50$`],
        correctAnswer: 0,
        explanation: r`The vertex is at $n = \frac{30}{8} = 3.75$, so compare $I(4) = -64 + 120 = 56$ with $I(3) = -36 + 90 = 54$; the greatest is $56$. $56.25$ is the value at $n = 3.75$, which is not an allowed price. $54$ is the value on the lower side of the vertex, and $50$ is $I(5)$.`,
      },
      {
        question: r`A profit model $P(n)$ is a parabola that opens downward with its vertex at $n = 6.4$, and $n$ counts whole machines. Which step finds the greatest possible profit?`,
        options: [r`Compare $P(5)$ and $P(6)$`, r`Compare $P(6)$ and $P(7)$`, r`Report the value $P(6.4)$`, r`Compare $P(7)$ and $P(8)$`],
        correctAnswer: 1,
        explanation: r`The whole numbers on each side of $6.4$ are $6$ and $7$, so evaluate both and keep the larger value. $P(6.4)$ cannot happen, because $6.4$ machines do not exist. The pairs $5, 6$ and $7, 8$ each sit on one side of the vertex only, so neither pair brackets the maximum.`,
      },
      {
        question: r`A bakery's daily revenue, in dollars, from selling a cake at a markup of $n$ whole dollars is $R(n) = n(25 - 2n)$. What is the greatest possible daily revenue, in dollars?`,
        options: [r`$78.125$`, r`$77$`, r`$75$`, r`$78$`],
        correctAnswer: 3,
        explanation: r`The zeros are $0$ and $12.5$, so the vertex is at $n = 6.25$. Compare $R(6) = 6 \times 13 = 78$ with $R(7) = 7 \times 11 = 77$; the greatest is $78$. $78.125$ is the value at $n = 6.25$, which is not a whole dollar markup. $77$ is the value on the other side of the vertex, and $75$ is $R(5)$.`,
      },
    ],
  },
  [r`How do you find the points where a line and a parabola intersect?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The graphs of $y = x^{2} + x - 6$ and $y = 2x$ intersect at two points. Which is the point with a negative $x$-coordinate?`,
        options: [r`$(-2, 0)$`, r`$(-3, -6)$`, r`$(-2, -4)$`, r`$(3, 6)$`],
        correctAnswer: 2,
        explanation: r`Setting them equal gives $x^{2} - x - 6 = 0$, so $x = 3$ or $x = -2$, and the line gives $y = 2(-2) = -4$. $(-2, 0)$ uses the $0$ of the solved equation as the $y$-value instead of substituting into the line. $(-3, -6)$ flips the signs of the roots, and $(3, 6)$ is the other intersection, where $x$ is positive.`,
      },
      {
        question: r`The line $y = x + 2$ crosses the parabola $y = x^{2} - 5x + 7$ at two points. What is the $y$-coordinate of the point farther to the right?`,
        options: [r`$5$`, r`$3$`, r`$0$`, r`$7$`],
        correctAnswer: 3,
        explanation: r`Setting them equal gives $x^{2} - 6x + 5 = 0$, so $x = 1$ or $x = 5$; the point farther right has $y = 5 + 2 = 7$. $5$ is that point's $x$-coordinate, not its $y$-coordinate. $3$ is the $y$-coordinate of the other point, at $x = 1$, and $0$ is the right side of the solved equation.`,
      },
      {
        question: r`To find where the line $y = 3x + 5$ meets the parabola $y = x^{2} + 4x - 1$, which equation should be solved for $x$?`,
        options: [r`$x^{2} + x - 6 = 0$`, r`$x^{2} + 7x + 4 = 0$`, r`$x^{2} + x + 4 = 0$`, r`$x^{2} + 7x - 6 = 0$`],
        correctAnswer: 0,
        explanation: r`Set $x^{2} + 4x - 1 = 3x + 5$ and subtract $3x + 5$ from both sides: $x^{2} + x - 6 = 0$. $x^{2} + 7x + 4 = 0$ adds the line instead of subtracting it. $x^{2} + x + 4 = 0$ adds the $5$ instead of subtracting it, and $x^{2} + 7x - 6 = 0$ adds the $3x$ instead of subtracting it.`,
      },
      {
        question: r`At which two values of $x$ does the parabola $y = 2x^{2} - 3x$ meet the line $y = x + 6$?`,
        options: [r`$1$ and $-3$`, r`$-1$ and $3$`, r`$0$ and $1.5$`, r`$5$ and $9$`],
        correctAnswer: 1,
        explanation: r`$2x^{2} - 3x = x + 6$ gives $2x^{2} - 4x - 6 = 0$, or $x^{2} - 2x - 3 = 0$, so $x = -1$ or $x = 3$. "$1$ and $-3$" flips the signs of the roots. "$0$ and $1.5$" are the zeros of the parabola alone, and "$5$ and $9$" are the $y$-values of the two intersection points.`,
      },
      {
        question: r`The parabola $y = -x^{2} + 4$ and the line $y = x + 2$ intersect at two points. Which pair lists both points?`,
        options: [r`$(-1, 1)$ and $(2, 4)$`, r`$(1, 0)$ and $(-2, 0)$`, r`$(1, 3)$ and $(-2, 4)$`, r`$(1, 3)$ and $(-2, 0)$`],
        correctAnswer: 3,
        explanation: r`$-x^{2} + 4 = x + 2$ gives $x^{2} + x - 2 = 0$, so $x = 1$ or $x = -2$; the line gives $y = 3$ and $y = 0$. The pair with $x = -1$ and $x = 2$ flips the signs of the roots. The pair with both $y$-values $0$ never substitutes into the line, and $(-2, 4)$ is not on the line, since $-2 + 2 = 0$.`,
      },
      {
        question: r`A ball's path is $y = -x^{2} + 6x$ and the surface of a hill is the line $y = 2x$, with $x$ and $y$ in meters. The ball starts at the origin. At what height $y$, in meters, does the ball land on the hill?`,
        options: [r`$8$`, r`$4$`, r`$9$`, r`$6$`],
        correctAnswer: 0,
        explanation: r`$-x^{2} + 6x = 2x$ gives $x^{2} - 4x = 0$, so $x = 0$ (the start) or $x = 4$, and the line gives $y = 2(4) = 8$. $4$ is the landing point's $x$-coordinate, not its height. $9$ is the ball's greatest height, at $x = 3$, and $6$ is the coefficient of $x$ in the path.`,
      },
    ],
  },
  [r`How do you tell how many times a line and a parabola intersect without solving?`]: {
    kind: 'calc',
    more: [
      {
        question: r`At how many points does the line $y = x + 2$ intersect the parabola $y = x^{2} + 3x + 5$?`,
        options: [r`$1$`, r`$0$`, r`$2$`, r`$3$`],
        correctAnswer: 1,
        explanation: r`Setting them equal gives $x^{2} + 2x + 3 = 0$, whose discriminant is $4 - 12 = -8$. A negative discriminant means no intersection points. One point would need a discriminant of $0$ and two points a positive one, and a line can never meet a parabola three times.`,
      },
      {
        question: r`The line $y = 2x - 2$ and the parabola $y = x^{2} - 4x + 7$ are set equal and written in standard form. What is the discriminant, and what does it show?`,
        options: [r`$0$, so one point`, r`$72$, so two points`, r`$-36$, so no points`, r`$36$, so two points`],
        correctAnswer: 0,
        explanation: r`Setting them equal gives $x^{2} - 6x + 9 = 0$, and $(-6)^{2} - 4(1)(9) = 36 - 36 = 0$, so the line is tangent and there is one point. $72$ adds $4ac$ instead of subtracting it. $-36$ leaves out $b^{2}$, and $36$ leaves out $4ac$.`,
      },
      {
        question: r`The line $y = 6x - 2$ is tangent to the parabola $y = x^{2} + k$, where $k$ is a constant. What is the value of $k$?`,
        options: [r`$9$`, r`$11$`, r`$-7$`, r`$7$`],
        correctAnswer: 3,
        explanation: r`Setting them equal gives $x^{2} - 6x + (k + 2) = 0$. Tangent means the discriminant is $0$: $36 - 4(k + 2) = 0$, so $k + 2 = 9$ and $k = 7$. $9$ forgets to move the $-2$ across. $11$ moves it with the wrong sign, using $k - 2 = 9$, and $-7$ flips the sign of the answer.`,
      },
      {
        question: r`The line $y = mx$, where $m$ is a positive constant, meets the parabola $y = x^{2} + 9$ at exactly one point. What is the value of $m$?`,
        options: [r`$3$`, r`$36$`, r`$6$`, r`$9$`],
        correctAnswer: 2,
        explanation: r`Setting them equal gives $x^{2} - mx + 9 = 0$. One point means the discriminant is $0$: $m^{2} - 36 = 0$, so $m = 6$. $36$ is $m^{2}$, before taking the square root. $3$ is the square root of $9$ alone, leaving out the $4$ in $4ac$, and $9$ repeats the constant term.`,
      },
      {
        question: r`For which values of the constant $c$ does the line $y = 2x + 1$ intersect the parabola $y = x^{2} - 2x + c$ at two points?`,
        options: [r`$c < 5$`, r`$c > 5$`, r`$c < 4$`, r`$c = 5$`],
        correctAnswer: 0,
        explanation: r`Setting them equal gives $x^{2} - 4x + (c - 1) = 0$. Two points need a positive discriminant: $16 - 4(c - 1) > 0$, so $c - 1 < 4$ and $c < 5$. $c > 5$ reverses the inequality and gives no points. $c = 5$ is the tangent case with one point, and $c < 4$ forgets to move the $1$ across.`,
      },
      {
        question: r`A hanging cable follows $y = -x^{2} + 2x + 3$ and a laser beam follows $y = -x + 1$. At how many points does the beam cross the cable?`,
        options: [r`$0$`, r`$1$`, r`$2$`, r`$4$`],
        correctAnswer: 2,
        explanation: r`Setting them equal gives $-x^{2} + 3x + 2 = 0$, or $x^{2} - 3x - 2 = 0$, whose discriminant is $9 + 8 = 17$. A positive discriminant means two crossing points. Getting $9 - 8 = 1$ by dropping the negative sign still gives two, zero would need a negative discriminant, one would need $0$, and a line cannot cross a parabola four times.`,
      },
    ],
  },
  [r`When does a horizontal line $y = c$ meet a parabola at exactly one point?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The horizontal line $y = c$ touches the parabola $y = x^{2} - 8x + 10$ at exactly one point. What is the value of $c$?`,
        options: [r`$4$`, r`$10$`, r`$6$`, r`$-6$`],
        correctAnswer: 3,
        explanation: r`The line must pass through the vertex. The vertex is at $x = \frac{8}{2} = 4$, where $y = 16 - 32 + 10 = -6$, so $c = -6$. $4$ is the vertex's $x$-coordinate, not its $y$-coordinate. $10$ is the $y$-intercept, where the line meets the parabola twice, and $6$ drops the negative sign.`,
      },
      {
        question: r`At how many points does the horizontal line $y = 3$ meet the parabola $y = 2(x - 1)^{2} + 7$?`,
        options: [r`$1$`, r`$2$`, r`$0$`, r`$3$`],
        correctAnswer: 2,
        explanation: r`The parabola opens upward from its vertex $(1, 7)$, so its lowest $y$-value is $7$. The line $y = 3$ lies below the vertex, on the side the parabola opens away from, so there are no points. One point happens only at $y = 7$, two points happen for lines above $7$, and three is never possible.`,
      },
      {
        question: r`For which values of $c$ does the horizontal line $y = c$ meet the parabola $y = -(x + 2)^{2} + 9$ at two points?`,
        options: [r`$c > 9$`, r`$c < 9$`, r`$c = 9$`, r`$c < -2$`],
        correctAnswer: 1,
        explanation: r`The parabola opens downward from its vertex $(-2, 9)$, so every horizontal line below the vertex, $c < 9$, crosses it twice. $c = 9$ passes through the vertex and gives one point. $c > 9$ is above the vertex and gives none, and $c < -2$ uses the vertex's $x$-coordinate instead of its $y$-coordinate.`,
      },
      {
        question: r`The horizontal line $y = 2$ meets the parabola $y = x^{2} + 6x + k$ at exactly one point, where $k$ is a constant. What is the value of $k$?`,
        options: [r`$11$`, r`$-7$`, r`$2$`, r`$9$`],
        correctAnswer: 0,
        explanation: r`The vertex is at $x = -3$, where $y = 9 - 18 + k = k - 9$. One point means the vertex's $y$-coordinate is $2$: $k - 9 = 2$, so $k = 11$. $-7$ solves $k + 9 = 2$, a sign slip in the vertex value. $2$ treats $k$ as the vertex height, and $9$ is the number that completes the square.`,
      },
      {
        question: r`A horizontal line meets the parabola $y = (x - 5)(x + 1)$ at exactly one point. What is the equation of the line?`,
        options: [r`$y = 2$`, r`$y = -5$`, r`$y = -9$`, r`$y = 9$`],
        correctAnswer: 2,
        explanation: r`The zeros are $5$ and $-1$, so the vertex is at $x = 2$, where $y = (-3)(3) = -9$; the line is $y = -9$. $y = 2$ uses the vertex's $x$-coordinate as the height. $y = -5$ passes through the $y$-intercept and crosses the parabola twice, and $y = 9$ drops the negative sign and also crosses twice.`,
      },
      {
        question: r`The edge of a tunnel arch follows $y = -x^{2} + 4x + 3$, in meters. A straight horizontal beam is fixed at a height of $5$ meters. At how many points does the beam's line meet the arch?`,
        options: [r`$0$`, r`$2$`, r`$1$`, r`$4$`],
        correctAnswer: 1,
        explanation: r`The vertex is at $x = 2$, where $y = -4 + 8 + 3 = 7$, and the arch opens downward. The line $y = 5$ lies below the vertex, on the side the parabola opens toward, so it meets the arch twice. One point would need a height of exactly $7$, none a height above $7$, and four is never possible.`,
      },
    ],
  },
  [r`What are the sum and the product of the solutions of $ax^{2} + bx + c = 0$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the product of the two solutions of $4x^{2} - 3x - 20 = 0$?`,
        options: [r`$-5$`, r`$5$`, r`$-20$`, r`$\frac{3}{4}$`],
        correctAnswer: 0,
        explanation: r`The product is $\frac{c}{a} = \frac{-20}{4} = -5$. $5$ drops the negative sign of $c$. $-20$ forgets to divide by the leading coefficient, and $\frac{3}{4}$ is the sum of the solutions, $-\frac{b}{a}$, not the product.`,
      },
      {
        question: r`The two numbers that satisfy $5x^{2} - 15x + 2 = 0$ are added together. Which total results?`,
        options: [r`$-3$`, r`$3$`, r`$15$`, r`$\frac{2}{5}$`],
        correctAnswer: 1,
        explanation: r`The sum is $-\frac{b}{a} = -\frac{-15}{5} = 3$. $-3$ uses $\frac{b}{a}$ and drops the negative sign in the formula. $15$ forgets to divide by the leading coefficient, and $\frac{2}{5}$ is the product of the solutions, $\frac{c}{a}$.`,
      },
      {
        question: r`One solution of $x^{2} - 9x + c = 0$ is $4$, where $c$ is a constant. What is the other solution?`,
        options: [r`$-13$`, r`$13$`, r`$5$`, r`$9$`],
        correctAnswer: 2,
        explanation: r`The solutions add to $-\frac{b}{a} = 9$, so the other one is $9 - 4 = 5$. $-13$ uses a sum of $-9$, dropping the negative sign in the formula. $13$ adds $4$ to $9$ instead of subtracting, and $9$ is the sum of both solutions, not the other solution.`,
      },
      {
        question: r`The two solutions of $2x^{2} + bx + 9 = 0$ add up to $6$. What is the value of the constant $b$?`,
        options: [r`$12$`, r`$-3$`, r`$-6$`, r`$-12$`],
        correctAnswer: 3,
        explanation: r`The sum is $-\frac{b}{2} = 6$, so $b = -12$. $12$ uses $\frac{b}{a}$ without the negative sign. $-6$ forgets the leading coefficient $2$, and $-3$ divides by $2$ when it should multiply.`,
      },
      {
        question: r`The two solutions of $3x^{2} - 5x + c = 0$ multiply to $-2$. What is the value of the constant $c$?`,
        options: [r`$6$`, r`$-6$`, r`$-2$`, r`$-\frac{2}{3}$`],
        correctAnswer: 1,
        explanation: r`The product is $\frac{c}{3} = -2$, so $c = -6$. $6$ drops the negative sign. $-2$ forgets the leading coefficient $3$, and $-\frac{2}{3}$ divides by $3$ when it should multiply.`,
      },
      {
        question: r`A student multiplies together the two numbers that satisfy $x(x - 7) = -10$. Which result should the student get?`,
        options: [r`$0$`, r`$-10$`, r`$7$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`First write it in standard form: $x^{2} - 7x + 10 = 0$, so the product is $\frac{c}{a} = 10$ (the solutions are $2$ and $5$). $0$ treats the equation as if it equalled zero, with solutions $0$ and $7$. $-10$ reads the constant without moving it across, and $7$ is the sum of the solutions.`,
      },
    ],
  },
  [r`How do you get $r^{2} + s^{2}$ or $\frac{1}{r} + \frac{1}{s}$ from a quadratic without finding its roots $r$ and $s$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The numbers $r$ and $s$ are the two roots of $x^{2} - 5x + 3 = 0$. A student adds their reciprocals, $\frac{1}{r} + \frac{1}{s}$, without finding either root. Which total results?`,
        options: [r`$\frac{3}{5}$`, r`$-\frac{5}{3}$`, r`$\frac{5}{3}$`, r`$15$`],
        correctAnswer: 2,
        explanation: r`The sum is $5$ and the product is $3$, so $\frac{1}{r} + \frac{1}{s} = \frac{r + s}{rs} = \frac{5}{3}$. $\frac{3}{5}$ inverts the fraction. $-\frac{5}{3}$ takes the sum as $-5$, dropping the sign change in $-\frac{b}{a}$, and $15$ multiplies the sum by the product.`,
      },
      {
        question: r`A student squares each root of $x^{2} + 4x - 2 = 0$ and adds the two squares, $r^{2} + s^{2}$, using only the sum and product of the roots. Which total results?`,
        options: [r`$20$`, r`$12$`, r`$16$`, r`$18$`],
        correctAnswer: 0,
        explanation: r`The sum is $-4$ and the product is $-2$, so $r^{2} + s^{2} = (r + s)^{2} - 2rs = 16 - 2(-2) = 20$. $12$ subtracts $4$, missing that the product is negative. $16$ is $(r + s)^{2}$ alone, and $18$ removes the product once instead of twice.`,
      },
      {
        question: r`The solutions of $2x^{2} - 8x + 3 = 0$ are $r$ and $s$. Without solving, what is $r^{2} + s^{2}$?`,
        options: [r`$10$`, r`$13$`, r`$16$`, r`$19$`],
        correctAnswer: 1,
        explanation: r`The sum is $\frac{8}{2} = 4$ and the product is $\frac{3}{2}$, so $r^{2} + s^{2} = 16 - 2\left(\frac{3}{2}\right) = 13$. $10$ uses a product of $3$, forgetting to divide by the leading coefficient. $16$ is $(r + s)^{2}$ alone, and $19$ adds $2rs$ instead of subtracting it.`,
      },
      {
        question: r`The equation $3x^{2} + 6x - 2 = 0$ is satisfied by two numbers, $r$ and $s$. What do the reciprocals of those two numbers add up to, $\frac{1}{r} + \frac{1}{s}$?`,
        options: [r`$-3$`, r`$\frac{1}{3}$`, r`$-\frac{1}{3}$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`The sum is $-\frac{6}{3} = -2$ and the product is $-\frac{2}{3}$, so $\frac{r + s}{rs} = \frac{-2}{-\frac{2}{3}} = 3$. $-3$ loses one of the two negative signs. $\frac{1}{3}$ inverts the fraction, and $-\frac{1}{3}$ makes both mistakes.`,
      },
      {
        question: r`Two square tiles have side lengths $r$ and $s$. The side lengths add to $7$ and multiply to $10$. What is the total area of the two tiles, $r^{2} + s^{2}$?`,
        options: [r`$29$`, r`$49$`, r`$39$`, r`$69$`],
        correctAnswer: 0,
        explanation: r`$r^{2} + s^{2} = (r + s)^{2} - 2rs = 49 - 20 = 29$ (the sides are $2$ and $5$, and $4 + 25 = 29$). $49$ is $(r + s)^{2}$, which also contains the $2rs$ term. $39$ removes the product only once, and $69$ adds $2rs$ instead of subtracting it.`,
      },
      {
        question: r`The roots $r$ and $s$ of $x^{2} - 8x + c = 0$ satisfy $r^{2} + s^{2} = 34$. What is the value of the constant $c$?`,
        options: [r`$30$`, r`$17$`, r`$15$`, r`$-15$`],
        correctAnswer: 2,
        explanation: r`The sum is $8$ and the product is $c$, so $64 - 2c = 34$, giving $2c = 30$ and $c = 15$ (the roots are $3$ and $5$). $30$ is $2c$, before halving. $17$ just halves $34$, and $-15$ flips the sign of the product.`,
      },
    ],
  },
  [r`You are told $x^{2} + 3x = 7$ and asked for $x^{2} + 3x + 5$. What is the fast move?`]: {
    kind: 'calc',
    more: [
      {
        question: r`If $x^{2} + 5x = 4$, what is the value of $x^{2} + 5x - 10$?`,
        options: [r`$14$`, r`$-6$`, r`$6$`, r`$-40$`],
        correctAnswer: 1,
        explanation: r`Replace the block $x^{2} + 5x$ with $4$: $4 - 10 = -6$. $14$ adds the $10$ instead of subtracting it. $6$ subtracts in the wrong order, and $-40$ multiplies $4$ by $-10$ instead of combining them.`,
      },
      {
        question: r`If $x^{2} - 2x = 6$, what is the value of $4x^{2} - 8x$?`,
        options: [r`$10$`, r`$12$`, r`$48$`, r`$24$`],
        correctAnswer: 3,
        explanation: r`$4x^{2} - 8x = 4(x^{2} - 2x) = 4(6) = 24$. $10$ adds $4$ to the block instead of multiplying. $12$ multiplies by $2$, the coefficient from the given expression, and $48$ multiplies by $8$, the other coefficient, instead of the common factor $4$.`,
      },
      {
        question: r`If $2x^{2} + 6x = 14$, what is the value of $x^{2} + 3x + 1$?`,
        options: [r`$15$`, r`$29$`, r`$8$`, r`$6$`],
        correctAnswer: 2,
        explanation: r`The expression asked for contains half of the given block: $x^{2} + 3x = \frac{14}{2} = 7$, so the value is $7 + 1 = 8$. $15$ uses $14$ without halving. $29$ doubles $14$ instead of halving it, and $6$ subtracts the $1$ instead of adding it.`,
      },
      {
        question: r`If $x^{2} - 3x - 5 = 0$, what is the value of $2x^{2} - 6x + 1$?`,
        options: [r`$11$`, r`$10$`, r`$1$`, r`$-9$`],
        correctAnswer: 0,
        explanation: r`Rearranging gives $x^{2} - 3x = 5$, so $2x^{2} - 6x + 1 = 2(5) + 1 = 11$. $10$ leaves off the $+1$. $1$ treats the block $x^{2} - 3x$ as $0$, and $-9$ uses $x^{2} - 3x = -5$, a sign slip when moving the $5$ across.`,
      },
      {
        question: r`If $x^{2} + 4x = 3$, what is the value of $10 - 2x^{2} - 8x$?`,
        options: [r`$16$`, r`$7$`, r`$-6$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`$10 - 2x^{2} - 8x = 10 - 2(x^{2} + 4x) = 10 - 6 = 4$. $16$ adds the $6$ instead of subtracting it. $7$ subtracts the block once instead of twice, and $-6$ is $-2(3)$ with the $10$ left off.`,
      },
      {
        question: r`It is given that $3x^{2} + 3x + 2 = 20$. What is the value of $x^{2} + x$?`,
        options: [r`$18$`, r`$6$`, r`$54$`, r`$\frac{22}{3}$`],
        correctAnswer: 1,
        explanation: r`Subtract $2$ to get $3(x^{2} + x) = 18$, then divide by $3$: $x^{2} + x = 6$. $18$ is the value of $3x^{2} + 3x$, before dividing. $54$ multiplies by $3$ instead of dividing, and $\frac{22}{3}$ adds the $2$ instead of subtracting it.`,
      },
    ],
  },
  [r`How do you write a quadratic from its two zeros and one other point?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A quadratic $y = a(x - 2)(x - 6)$ has zeros $2$ and $6$, and its graph passes through $(4, -8)$. What is the value of $a$?`,
        options: [r`$2$`, r`$-2$`, r`$\frac{1}{2}$`, r`$1$`],
        correctAnswer: 0,
        explanation: r`Substitute the point: $-8 = a(4 - 2)(4 - 6) = a(2)(-2) = -4a$, so $a = 2$. $-2$ loses the negative sign of the factor $(4 - 6)$. $\frac{1}{2}$ inverts the division, and $1$ assumes the leading coefficient without using the point.`,
      },
      {
        question: r`A parabola has $x$-intercepts $-3$ and $1$ and $y$-intercept $6$. Which equation defines it?`,
        options: [r`$y = 2(x + 3)(x - 1)$`, r`$y = -2(x - 3)(x + 1)$`, r`$y = -2(x + 3)(x - 1)$`, r`$y = 6(x + 3)(x - 1)$`],
        correctAnswer: 2,
        explanation: r`Start from $y = a(x + 3)(x - 1)$ and substitute $(0, 6)$: $6 = a(3)(-1)$, so $a = -2$. The version with $a = 2$ gives a $y$-intercept of $-6$. The version with factors $(x - 3)(x + 1)$ has zeros $3$ and $-1$, the wrong signs, and using $a = 6$ puts the $y$-intercept in as the leading coefficient.`,
      },
      {
        question: r`A quadratic function has zeros $0$ and $4$, and its graph has its vertex at $(2, 12)$. What is the value of the function at $x = 1$?`,
        options: [r`$-3$`, r`$-9$`, r`$3$`, r`$9$`],
        correctAnswer: 3,
        explanation: r`From $y = ax(x - 4)$ and the point $(2, 12)$: $12 = a(2)(-2)$, so $a = -3$. Then at $x = 1$, $y = -3(1)(-3) = 9$. $-3$ assumes $a = 1$. $-9$ uses $a = 3$, losing the sign, and $3$ uses $a = -1$.`,
      },
      {
        question: r`The graph of a quadratic function crosses the $x$-axis at $1$ and $5$ and passes through $(3, -2)$. What is its $y$-intercept?`,
        options: [r`$5$`, r`$\frac{5}{2}$`, r`$-\frac{5}{2}$`, r`$10$`],
        correctAnswer: 1,
        explanation: r`From $y = a(x - 1)(x - 5)$ and $(3, -2)$: $-2 = a(2)(-2)$, so $a = \frac{1}{2}$. At $x = 0$, $y = \frac{1}{2}(-1)(-5) = \frac{5}{2}$. $5$ assumes $a = 1$. $-\frac{5}{2}$ uses $a = -\frac{1}{2}$, a sign slip, and $10$ uses $a = 2$, inverting the division.`,
      },
      {
        question: r`An arch meets the ground at $x = 0$ and $x = 10$, in meters, and its curve is a parabola passing through the point $(2, 8)$. How high is the arch at its center, $x = 5$, in meters?`,
        options: [r`$25$`, r`$8$`, r`$12.5$`, r`$10$`],
        correctAnswer: 2,
        explanation: r`From $y = ax(x - 10)$ and $(2, 8)$: $8 = a(2)(-8)$, so $a = -\frac{1}{2}$. At $x = 5$, $y = -\frac{1}{2}(5)(-5) = 12.5$. $25$ assumes a leading coefficient of $-1$. $8$ is the height at $x = 2$, not at the center, and $10$ is the width of the arch.`,
      },
      {
        question: r`A quadratic function has zeros $-2$ and $3$, and its graph passes through $(1, -18)$. Which equation defines it?`,
        options: [r`$y = 3(x + 2)(x - 3)$`, r`$y = (x + 2)(x - 3)$`, r`$y = 3(x - 2)(x + 3)$`, r`$y = -3(x + 2)(x - 3)$`],
        correctAnswer: 0,
        explanation: r`From $y = a(x + 2)(x - 3)$ and $(1, -18)$: $-18 = a(3)(-2)$, so $a = 3$. With $a = 1$ the graph passes through $(1, -6)$ instead. The version with factors $(x - 2)(x + 3)$ has zeros $2$ and $-3$, the wrong signs, and $a = -3$ gives $(1, 18)$.`,
      },
    ],
  },
}
