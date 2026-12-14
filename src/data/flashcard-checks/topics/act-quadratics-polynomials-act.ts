import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-quadratics-polynomials-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Simplify $(5x^2 - 2x + 3) - (2x^2 - 6x + 4)$. What is the trap?`]: {
    question: r`A company's revenue is $4x^2 + 3x - 2$ dollars and its cost is $x^2 - 5x + 6$ dollars. Profit is revenue minus cost. Which expression gives the profit?`,
    options: [r`$3x^2 - 2x + 4$`, r`$3x^2 + 8x + 4$`, r`$3x^2 + 8x - 8$`, r`$5x^2 - 2x + 4$`],
    correctAnswer: 2,
    explanation: r`The minus sign reaches every term of the cost: $4x^2 + 3x - 2 - x^2 + 5x - 6 = 3x^2 + 8x - 8$. Changing only the first sign gives $3x^2 - 2x + 4$, and changing the first two signs but not the 6 gives $3x^2 + 8x + 4$. Adding revenue and cost gives $5x^2 - 2x + 4$.`,
  },
  [r`Multiply $(3x - 2)(x + 5)$. How do you multiply a binomial by a longer polynomial such as $(x + 2)(x^2 - 3x + 4)$?`]: {
    question: r`A shipment has $2x + 3$ crates, and each crate holds $4x - 1$ bottles. Which expression gives the total number of bottles?`,
    options: [r`$8x^2 + 10x - 3$`, r`$8x^2 - 10x - 3$`, r`$8x^2 + 14x - 3$`, r`$8x^2 - 3$`],
    correctAnswer: 0,
    explanation: r`Multiply every term by every term: $8x^2 - 2x + 12x - 3 = 8x^2 + 10x - 3$. Reversing the signs of the two middle products gives $-10x$, and adding $12x + 2x$ instead of $12x - 2x$ gives $14x$. Multiplying only the first terms and the last terms gives $8x^2 - 3$ with no middle term.`,
  },
  [r`Expand $(2x - 3)^2$. What is the trap, and how can you check an 'equivalent expression' choice fast?`]: {
    question: r`A square patio has sides of $x + 6$ feet. Which expression gives the area of the patio, in square feet?`,
    options: [r`$x^2 + 36$`, r`$x^2 + 6x + 36$`, r`$x^2 + 12x + 12$`, r`$x^2 + 12x + 36$`],
    correctAnswer: 3,
    explanation: r`The area is $(x + 6)^2 = x^2 + 2(6)x + 36 = x^2 + 12x + 36$. Squaring each piece gives $x^2 + 36$, which has no middle term. Counting the middle product once gives $6x$, and doubling the 6 instead of squaring it gives a constant of 12.`,
  },
  [r`Factor $2x^3 - 18x$ completely. In what order do you look for factors?`]: {
    question: r`A student factors $50x^2 - 8$ and stops at $2(25x^2 - 4)$. What is the complete factorization?`,
    options: [r`$2(5x - 2)^2$`, r`$2(5x + 2)(5x - 2)$`, r`$2(5x + 4)(5x - 4)$`, r`$2(25x + 2)(x - 2)$`],
    correctAnswer: 1,
    explanation: r`After the common factor 2, the two terms $25x^2 - 4 = (5x)^2 - 2^2$ form a difference of squares: $2(5x + 2)(5x - 2)$. $2(5x - 2)^2$ would give a middle term of $-40x$. Using 4 instead of its square root gives $2(5x + 4)(5x - 4) = 50x^2 - 32$, and $2(25x + 2)(x - 2)$ has a middle term.`,
  },
  [r`Factor $x^2 - 3x - 28$. How do the signs of $b$ and $c$ tell you the signs of the two numbers?`]: {
    question: r`In $x^2 + 5x - 36$, the constant is negative and the middle coefficient is positive. Which factored form is correct?`,
    options: [r`$(x + 9)(x - 4)$`, r`$(x - 9)(x + 4)$`, r`$(x + 12)(x - 3)$`, r`$(x + 6)(x - 6)$`],
    correctAnswer: 0,
    explanation: r`A negative $c$ means the numbers have different signs, and the larger one takes the sign of $b$, so the numbers are $+9$ and $-4$: they multiply to $-36$ and add to 5. $(x - 9)(x + 4)$ gives the larger number the wrong sign, so its middle term is $-5x$. The pair 12 and $-3$ adds to 9, and $(x + 6)(x - 6)$ has no middle term.`,
  },
  [r`How do you factor $2x^2 + 7x + 3$, where the first coefficient is not 1?`]: {
    question: r`To factor $3x^2 + 11x + 6$ by splitting the middle term, which two terms should replace $11x$?`,
    options: [r`$6x + 5x$`, r`$3x + 8x$`, r`$9x + 2x$`, r`$10x + 1x$`],
    correctAnswer: 2,
    explanation: r`The two numbers must multiply to $a \cdot c = 3 \cdot 6 = 18$ and add to 11, so they are 9 and 2: $3x^2 + 9x + 2x + 6 = 3x(x + 3) + 2(x + 3) = (3x + 2)(x + 3)$. The other pairs also add to 11, but their products are 30, 24 and 10, not 18, so the grouping will not work.`,
  },
  [r`Solve $x^2 + 2x = 35$ by factoring. What two traps does the method guard against?`]: {
    question: r`A student solves $x^2 - 3x = 40$ by writing $x(x - 3) = 40$ and setting each factor equal to 40. What are the correct solutions?`,
    options: [r`$x = -8$ and $x = 5$`, r`$x = 8$ and $x = -5$`, r`$x = 40$ and $x = 43$`, r`$x = 0$ and $x = 3$`],
    correctAnswer: 1,
    explanation: r`Zero must be on one side first: $x^2 - 3x - 40 = 0$, so $(x - 8)(x + 5) = 0$ and $x = 8$ or $x = -5$. Reading the numbers in the factors as the solutions gives $-8$ and 5. Setting each factor of $x(x - 3)$ equal to 40 gives 40 and 43, and setting them equal to 0 without moving the 40 gives 0 and 3.`,
  },
  [r`Solve $(x - 2)^2 = 49$. What does the square root method need that students forget?`]: {
    question: r`Taking square roots of both sides, what are all the solutions of $(x + 3)^2 = 25$?`,
    options: [r`$x = 2$ only`, r`$x = -2$ and $x = 8$`, r`$x = 22$ and $x = -28$`, r`$x = 2$ and $x = -8$`],
    correctAnswer: 3,
    explanation: r`Both roots count: $x + 3 = 5$ gives $x = 2$, and $x + 3 = -5$ gives $x = -8$. Giving only 2 forgets the negative root. Moving the 3 with the wrong sign gives $-2$ and 8, and skipping the square root ($x + 3 = \pm 25$) gives 22 and $-28$.`,
  },
  [r`Use the quadratic formula on $x^2 - 6x + 2 = 0$. What are the two traps?`]: {
    question: r`The equation $x^2 - 2x - 4 = 0$ does not factor with whole numbers. Using the quadratic formula, what are its solutions?`,
    options: [r`$1 \pm \sqrt{5}$`, r`$-1 \pm \sqrt{5}$`, r`$1 \pm 2\sqrt{5}$`, r`$2 \pm \sqrt{5}$`],
    correctAnswer: 0,
    explanation: r`With $a = 1$, $b = -2$ and $c = -4$: $x = \frac{2 \pm \sqrt{4 + 16}}{2} = \frac{2 \pm 2\sqrt{5}}{2} = 1 \pm \sqrt{5}$. Using $b$ instead of $-b$ gives $-1 \pm \sqrt{5}$. Halving only the 2 leaves $1 \pm 2\sqrt{5}$, and halving only the root leaves $2 \pm \sqrt{5}$.`,
  },
  [r`What does the discriminant $b^2 - 4ac$ tell you, and for what $k$ does $x^2 - 10x + k = 0$ have exactly one real solution?`]: {
    question: r`Without graphing, how many times does the graph of $y = 4x^2 - 12x + 9$ meet the $x$-axis?`,
    options: [r`Twice`, r`Never`, r`Exactly once`, r`Three times`],
    correctAnswer: 2,
    explanation: r`The discriminant is $(-12)^2 - 4(4)(9) = 144 - 144 = 0$, so the graph touches the $x$-axis exactly once, at its vertex. A positive discriminant would mean twice and a negative one never. A quadratic can never meet the axis three times.`,
  },
  [r`Without solving, what are the sum and the product of the solutions of $2x^2 - 9x + 4 = 0$?`]: {
    question: r`The equation $4x^2 - 7x - 12 = 0$ has two roots. Without finding them, what do the roots multiply to?`,
    options: [r`$3$`, r`$-12$`, r`$1.75$`, r`$-3$`],
    correctAnswer: 3,
    explanation: r`The solutions multiply to $\frac{c}{a} = \frac{-12}{4} = -3$. Dropping the sign gives 3, and forgetting to divide by $a$ gives $-12$. The value 1.75 is $-\frac{b}{a} = \frac{7}{4}$, the sum of the solutions, not the product.`,
  },
  [r`What is the vertex of $y = 2x^2 - 12x + 7$, and how do you read the vertex of $y = (x + 4)^2 - 9$?`]: {
    question: r`The graph of $y = 3x^2 + 12x + 5$ has a lowest point. What is the $y$-coordinate of that point?`,
    options: [r`$-2$`, r`$-7$`, r`$5$`, r`$41$`],
    correctAnswer: 1,
    explanation: r`The vertex is at $x = -\frac{12}{2(3)} = -2$, and $y = 3(4) - 24 + 5 = -7$. The value $-2$ is where the lowest point happens, not its height. 5 is the $y$-intercept, and 41 comes from using $x = 2$: $12 + 24 + 5$.`,
  },
  [r`Where is the axis of symmetry of $y = (x - 1)(x - 7)$? If a parabola with axis $x = 4$ passes through $(1, 6)$, what other point must it pass through?`]: {
    question: r`The points $(-2, 7)$ and $(6, 7)$ both lie on the graph of a quadratic function. Which vertical line is the graph symmetric about?`,
    options: [r`$x = 4$`, r`$x = 8$`, r`$x = 7$`, r`$x = 2$`],
    correctAnswer: 3,
    explanation: r`Two points at the same height are mirror images, so the axis is halfway between them: $x = \frac{-2 + 6}{2} = 2$. The value 4 is half the distance between the points, which still has to be added to $-2$. 8 is the full distance, and 7 is the shared height, not an $x$-value.`,
  },
  [r`A ball's height in feet is $h = -16t^2 + 64t + 5$ after $t$ seconds. How do you find its starting height, its maximum height, and when it lands?`]: {
    question: r`A diver's height above the water, in meters, $t$ seconds after jumping is $h = -5t^2 + 10t + 40$. How many seconds after jumping does the diver reach the water?`,
    options: [r`4`, r`1`, r`40`, r`45`],
    correctAnswer: 0,
    explanation: r`Set $h = 0$: $-5(t^2 - 2t - 8) = 0$, so $(t - 4)(t + 2) = 0$ and $t = 4$ (time cannot be $-2$). The value 1 is when the diver is highest, and 45 is that maximum height. 40 is the starting height, the value at $t = 0$.`,
  },
  [r`What are the zeros of $y = x(x - 4)(2x + 3)$, and which quadratic has zeros $-2$ and $5$?`]: {
    question: r`At which $x$-values does the graph of $y = 2x(x + 5)(3x - 1)$ cross the $x$-axis?`,
    options: [r`$-5$ and $\frac{1}{3}$ only`, r`$0$, $-5$ and $\frac{1}{3}$`, r`$0$, $5$ and $-\frac{1}{3}$`, r`$0$, $-5$ and $3$`],
    correctAnswer: 1,
    explanation: r`Set each factor to zero: $2x = 0$ gives 0, $x + 5 = 0$ gives $-5$, and $3x - 1 = 0$ gives $\frac{1}{3}$. Leaving out 0 skips the lone factor $x$. Copying the signs from the factors gives 5 and $-\frac{1}{3}$, and 3 forgets to divide by the 3 in $3x - 1$.`,
  },
  [r`If $(x - 3)$ is a factor of $x^2 + kx - 12$, what is $k$? What is the remainder when $x^3 - 2x + 5$ is divided by $(x - 2)$?`]: {
    question: r`Without long division, find what is left over when $x^3 + 2x^2 - 5x + 7$ is divided by $x - 1$.`,
    options: [r`$13$`, r`$7$`, r`$5$`, r`$-5$`],
    correctAnswer: 2,
    explanation: r`The remainder on dividing by $x - 1$ is $P(1) = 1 + 2 - 5 + 7 = 5$. Putting in $x = -1$ instead gives $-1 + 2 + 5 + 7 = 13$. The value 7 is only the constant term, and $-5$ is the right value with the sign flipped.`,
  },
}
