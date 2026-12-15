import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-quadratic-equations-core-skills`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What does it mean to factor an expression?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Writing $12$ as $3 \cdot 4$ is factoring a number. Which change does the same thing to an expression?`,
        options: [r`Changing $x^{2} + 3x$ into $x(x + 3)$`, r`Changing $x(x + 3)$ into $x^{2} + 3x$`, r`Changing $x^{2} + 3x$ into $3x + x^{2}$`, r`Changing $x^{2} + 2x + x$ into $x^{2} + 3x$`],
        correctAnswer: 0,
        explanation: r`Factoring turns a sum into a multiplication, and $x(x + 3)$ is $x$ times $(x + 3)$. Going from $x(x + 3)$ to $x^{2} + 3x$ is the reverse, called expanding. Swapping the order of the terms, or combining $2x + x$ into $3x$, still leaves a sum.`,
      },
      {
        question: r`A rug has an area of $x^{2} + 9x + 20$ square feet. Jay factors this as $(x + 4)(x + 5)$. What could the two factors stand for?`,
        options: [r`A length and a width that add up to the area`, r`Two smaller areas that add up to the whole area`, r`Two separate rugs that each have the same area`, r`A length and a width that multiply to the area`],
        correctAnswer: 3,
        explanation: r`Factors are things that multiply, and a length times a width gives an area. So $(x + 4)$ and $(x + 5)$ can be the two sides of the rug. The choices about adding up treat the factors as a sum, and neither factor is equal to the whole area by itself.`,
      },
    ],
  },
  [r`For $x^{2} + 5x + 6$, what two numbers are you looking for?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two numbers are needed to factor $x^{2} + 7x + 12$. Which pair works?`,
        options: [r`$3$ and $4$`, r`$2$ and $6$`, r`$1$ and $12$`, r`$2$ and $5$`],
        correctAnswer: 0,
        explanation: r`Look for a product of $12$ and a sum of $7$: $3 \cdot 4 = 12$ and $3 + 4 = 7$. The pairs $2$ and $6$, and $1$ and $12$, have the right product but add to $8$ and $13$. The pair $2$ and $5$ adds to $7$ but multiplies to only $10$.`,
      },
      {
        question: r`Which choice is $x^{2} + 9x + 14$ written as a product of two factors?`,
        options: [r`$(x + 1)(x + 14)$`, r`$(x + 2)(x + 7)$`, r`$(x + 4)(x + 5)$`, r`$(x + 3)(x + 6)$`],
        correctAnswer: 1,
        explanation: r`The numbers $2$ and $7$ multiply to $14$ and add to $9$, so the factors are $(x + 2)(x + 7)$. Using $1$ and $14$ gives a middle term of $15x$. Using $4$ and $5$, or $3$ and $6$, gives $9x$ but the last number comes out as $20$ or $18$.`,
      },
      {
        question: r`Ava is factoring $x^{2} + 11x + 30$. She knows one of her two numbers is $5$. What is the other number?`,
        options: [r`$25$`, r`$6$`, r`$16$`, r`$35$`],
        correctAnswer: 1,
        explanation: r`The two numbers multiply to $30$ and add to $11$. Since $5 \cdot 6 = 30$ and $5 + 6 = 11$, the other number is $6$. The answer $25$ comes from $30 - 5$, $16$ comes from $11 + 5$, and $35$ comes from $30 + 5$.`,
      },
      {
        question: r`The numbers $4$ and $6$ are the right pair for factoring $x^{2} + 10x + c$. What is $c$?`,
        options: [r`$10$`, r`$46$`, r`$20$`, r`$24$`],
        correctAnswer: 3,
        explanation: r`The last number is the product of the pair, so $c = 4 \cdot 6 = 24$. The answer $10$ is the sum, which is already the middle number. The answer $46$ just puts the digits side by side, and $20$ doubles the sum.`,
      },
      {
        question: r`The numbers $2$ and $8$ are the right pair for factoring $x^{2} + bx + 16$. What is $b$?`,
        options: [r`$10$`, r`$16$`, r`$6$`, r`$28$`],
        correctAnswer: 0,
        explanation: r`The middle number is the sum of the pair, so $b = 2 + 8 = 10$. The answer $16$ is the product, which is already the last number. The answer $6$ subtracts instead of adding, and $28$ just puts the digits side by side.`,
      },
      {
        question: r`A rectangular garden has an area of $x^{2} + 12x + 20$ square feet. One side is $(x + 2)$ feet long. How long is the other side?`,
        options: [r`$(x + 18)$ feet`, r`$(x + 14)$ feet`, r`$(x + 10)$ feet`, r`$(x + 22)$ feet`],
        correctAnswer: 2,
        explanation: r`The two numbers multiply to $20$ and add to $12$. One of them is $2$, and $2 \cdot 10 = 20$ with $2 + 10 = 12$, so the other side is $(x + 10)$ feet. The number $18$ comes from $20 - 2$, $14$ comes from $12 + 2$, and $22$ comes from $20 + 2$.`,
      },
    ],
  },
  [r`What is the zero product rule?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which equation is ready for the zero product rule right now, with no extra steps first?`,
        options: [r`$(x - 1)(x + 5) = 6$`, r`$(x - 1) + (x + 5) = 0$`, r`$(x - 1)(x + 5) = 0$`, r`$x^{2} + 4x - 5 = 0$`],
        correctAnswer: 2,
        explanation: r`The rule needs a multiplication on one side and zero on the other, which is exactly $(x - 1)(x + 5) = 0$. In $(x - 1)(x + 5) = 6$ the product is not zero. The equation $(x - 1) + (x + 5) = 0$ is a sum, and $x^{2} + 4x - 5 = 0$ still has to be factored.`,
      },
      {
        question: r`Ana picks two secret numbers and multiplies them. The result is $0$. What must be true about her numbers?`,
        options: [r`At least one of her numbers is $0$`, r`Both of her numbers must be $0$`, r`Her two numbers must be opposites`, r`At least one of them is negative`],
        correctAnswer: 0,
        explanation: r`The only way to multiply and get $0$ is to use a $0$, so at least one number is $0$. They do not both have to be, because $0 \cdot 7 = 0$. Opposites like $3$ and $-3$ add to zero, but they multiply to $-9$, and a negative number does not make a product zero.`,
      },
    ],
  },
  [r`The factor $(x - 4)$ gives which solution?`]: {
    kind: 'calc',
    more: [
      {
        question: r`An equation has $(x + 6)$ as one of its factors. Which solution comes from that factor?`,
        options: [r`$x = -6$`, r`$x = 6$`, r`$x = 0$`, r`$x = -5$`],
        correctAnswer: 0,
        explanation: r`Set $x + 6 = 0$ and subtract $6$ from both sides to get $x = -6$. The answer $x = 6$ forgets that the sign flips and makes the factor $12$. The answer $x = 0$ makes the factor $6$, and $x = -5$ makes it $1$.`,
      },
      {
        question: r`One solution of a factored equation is $x = 8$. Which factor gives that solution?`,
        options: [r`$(x + 8)$`, r`$(x - 8)$`, r`$(8x - 1)$`, r`$(8x + 1)$`],
        correctAnswer: 1,
        explanation: r`Putting $8$ into $(x - 8)$ gives $8 - 8 = 0$, so this factor gives $x = 8$. The factor $(x + 8)$ is zero at $x = -8$. The factors $(8x - 1)$ and $(8x + 1)$ are zero at $\frac{1}{8}$ and $-\frac{1}{8}$, not at $8$.`,
      },
      {
        question: r`Rob wants a factored equation that is true only when $x$ is $2$ or $-3$. Which one should he write?`,
        options: [r`$(x + 2)(x - 3) = 0$`, r`$(x + 2)(x + 3) = 0$`, r`$(x - 2)(x - 3) = 0$`, r`$(x - 2)(x + 3) = 0$`],
        correctAnswer: 3,
        explanation: r`The sign flips each way: $x = 2$ comes from $(x - 2)$ and $x = -3$ comes from $(x + 3)$. The equation $(x + 2)(x - 3) = 0$ flips both solutions to $-2$ and $3$. The other two equations each get one of the two signs wrong.`,
      },
      {
        question: r`What are the solutions of $(x - 5)(x + 1) = 0$?`,
        options: [r`$x = -5$ or $x = 1$`, r`$x = 5$ or $x = -1$`, r`$x = 5$ or $x = 1$`, r`$x = -5$ or $x = -1$`],
        correctAnswer: 1,
        explanation: r`From $x - 5 = 0$ we get $x = 5$, and from $x + 1 = 0$ we get $x = -1$. The answer $x = -5$ or $x = 1$ copies the signs in the parentheses instead of flipping them. The other two choices flip only one of the signs.`,
      },
      {
        question: r`A timer stops when the factor $(t - 12)$ equals zero, where $t$ is the time in minutes. When does the timer stop?`,
        options: [r`After $0$ minutes`, r`After $13$ minutes`, r`After $12$ minutes`, r`After $24$ minutes`],
        correctAnswer: 2,
        explanation: r`Set $t - 12 = 0$ and add $12$ to both sides to get $t = 12$ minutes. Zero minutes would make the factor $-12$, not zero. At $13$ minutes the factor is $1$, and at $24$ minutes it is $12$.`,
      },
      {
        question: r`The factor $(x + k)$ gives the solution $x = -7$. What number is $k$?`,
        options: [r`$7$`, r`$-7$`, r`$0$`, r`$14$`],
        correctAnswer: 0,
        explanation: r`The factor must be zero when $x = -7$, so $-7 + k = 0$ and $k = 7$. Using $k = -7$ would make the factor $(x - 7)$, which gives $x = 7$. Using $k = 0$ gives the solution $0$, and $k = 14$ gives $-14$.`,
      },
    ],
  },
  [r`What is a zero of an equation?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Leo puts $x = 5$ into $x^{2} - 3x - 10 = 0$ and ends up with $0 = 0$. What does this tell him?`,
        options: [r`$5$ is a root of the equation`, r`$0$ is a root of the equation`, r`$5$ is not a root of the equation`, r`The equation does not have a root`],
        correctAnswer: 0,
        explanation: r`The statement $0 = 0$ is true, so $x = 5$ makes the equation true, and that is what a root is. The root is the value put in for $x$, which is $5$, not the $0$ that came out. Getting $0 = 0$ means the test worked, so $5$ is a root and the equation does have one.`,
      },
      {
        question: r`A worksheet says, "Find the roots of the equation." Which instruction asks for the same thing?`,
        options: [r`Find the exponents in the equation`, r`Find the solutions of the equation`, r`Find the constant in the equation`, r`Find the square root of each side`],
        correctAnswer: 1,
        explanation: r`Root, zero and solution all mean a value of $x$ that makes the equation true, so finding the solutions is the same job. Exponents and constants are parts you can read off the equation without solving it. Taking a square root is an operation, and the word root in the worksheet does not mean that.`,
      },
    ],
  },
  [r`How do you factor $x^{2} - 49$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Multiply out $(x - 4)(x + 4)$. Which expression do you get?`,
        options: [r`$x^{2} + 16$`, r`$x^{2} - 16$`, r`$x^{2} - 8$`, r`$x^{2} - 8x$`],
        correctAnswer: 1,
        explanation: r`The middle terms $4x$ and $-4x$ cancel, and $-4 \cdot 4 = -16$, so the result is $x^{2} - 16$. The choice $x^{2} + 16$ loses the minus sign. The choices with $8$ add $4 + 4$ instead of multiplying $4 \cdot 4$.`,
      },
      {
        question: r`A square board measures $x$ by $x$ inches. A $3$ by $3$ inch square is cut out, so $x^{2} - 9$ square inches are left. Which product equals that area?`,
        options: [r`$(x - 3)(x - 3)$`, r`$(x + 3)(x + 3)$`, r`$(x - 9)(x + 9)$`, r`$(x - 3)(x + 3)$`],
        correctAnswer: 3,
        explanation: r`Because $9 = 3 \cdot 3$, the area $x^{2} - 9$ factors as $(x - 3)(x + 3)$. Using the same sign twice leaves a middle term and ends in $+9$. The product $(x - 9)(x + 9)$ uses $9$ without taking its square root, and it equals $x^{2} - 81$.`,
      },
      {
        question: r`The expression $x^{2} - k$ factors as $(x - 10)(x + 10)$. What is the value of $k$?`,
        options: [r`$20$`, r`$10$`, r`$100$`, r`$50$`],
        correctAnswer: 2,
        explanation: r`The last terms multiply to $-10 \cdot 10 = -100$, so $x^{2} - k$ is $x^{2} - 100$ and $k = 100$. The answer $20$ adds $10 + 10$, and $10$ forgets to square the number. The answer $50$ is only half of $10 \cdot 10$.`,
      },
      {
        question: r`One factor of $x^{2} - 64$ is $(x + 8)$. What is the other factor?`,
        options: [r`$(x + 8)$`, r`$(x - 8)$`, r`$(x - 56)$`, r`$(x - 64)$`],
        correctAnswer: 1,
        explanation: r`A difference of squares has one minus and one plus, so $(x + 8)$ pairs with $(x - 8)$. Using $(x + 8)$ again gives $x^{2} + 16x + 64$. The number $56$ comes from $64 - 8$, and $64$ was never square rooted.`,
      },
      {
        question: r`Use the pattern $a^{2} - b^{2} = (a - b)(a + b)$ to find $11^{2} - 9^{2}$ without squaring.`,
        options: [r`$4$`, r`$400$`, r`$40$`, r`$22$`],
        correctAnswer: 2,
        explanation: r`The pattern gives $(11 - 9)(11 + 9) = 2 \cdot 20 = 40$. The answer $4$ squares the difference, $2 \cdot 2$, and $400$ squares the sum, $20 \cdot 20$. The answer $22$ adds $2 + 20$ instead of multiplying.`,
      },
      {
        question: r`Which expression can be factored as a difference of two squares, using whole numbers?`,
        options: [r`$x^{2} + 36$`, r`$x^{2} - 30$`, r`$x^{2} - 36x$`, r`$x^{2} - 36$`],
        correctAnswer: 3,
        explanation: r`In $x^{2} - 36$ both parts are squares with a minus between them, so it is $(x - 6)(x + 6)$. The expression $x^{2} + 36$ is a sum, not a difference. The number $30$ is not a square of a whole number, and $x^{2} - 36x$ is factored by pulling out $x$ instead.`,
      },
    ],
  },
  [r`How do you solve $x^{2} - 5x = 0$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Solve $x^{2} + 3x = 0$ by pulling out the common $x$. What are the solutions?`,
        options: [r`$x = 0$ or $x = -3$`, r`$x = 0$ or $x = 3$`, r`Only $x = -3$`, r`$x = 3$ or $x = -3$`],
        correctAnswer: 0,
        explanation: r`Factoring gives $x(x + 3) = 0$, so $x = 0$ or $x = -3$. The choice $x = 0$ or $x = 3$ forgets to flip the sign. Writing only $x = -3$ loses the solution $0$, and $x = 3$ fails because $9 + 9 = 18$, not $0$.`,
      },
      {
        question: r`Dana divides both sides of $x^{2} - 12x = 0$ by $x$ and gets only $x = 12$. Which solution did she lose?`,
        options: [r`$x = -12$`, r`$x = 1$`, r`$x = 6$`, r`$x = 0$`],
        correctAnswer: 3,
        explanation: r`Factoring gives $x(x - 12) = 0$, so the solutions are $0$ and $12$, and dividing by $x$ threw away $x = 0$. Testing $-12$ gives $144 + 144 = 288$, not $0$. Testing $1$ gives $-11$, and testing $6$ gives $36 - 72 = -36$.`,
      },
      {
        question: r`One solution of $x^{2} - 15x = 0$ is $x = 0$. What is the other solution?`,
        options: [r`$x = -15$`, r`$x = 1$`, r`$x = 14$`, r`$x = 15$`],
        correctAnswer: 3,
        explanation: r`Factor to get $x(x - 15) = 0$. The second factor, $x - 15 = 0$, gives $x = 15$. The answer $x = -15$ keeps the minus sign from the parentheses, $x = 1$ makes the factor $x$ equal to one, and $x = 14$ comes from subtracting $1$ from $15$.`,
      },
      {
        question: r`Which line is a correct first step for solving $x^{2} - 6x = 0$?`,
        options: [r`$x(x + 6) = 0$`, r`$x(x - 6x) = 0$`, r`$x(x - 6) = 0$`, r`$6(x - 1) = 0$`],
        correctAnswer: 2,
        explanation: r`Both terms share one $x$, and $x(x - 6)$ multiplies back to $x^{2} - 6x$. The line $x(x + 6) = 0$ multiplies back to $x^{2} + 6x$. The line $x(x - 6x) = 0$ leaves an extra $x$ in the second term, and $6(x - 1)$ gives $6x - 6$, with no $x^{2}$ at all.`,
      },
      {
        question: r`A toy frog hops. It is on the ground when $t^{2} - 10t = 0$, where $t$ is the time in seconds. At which two times is it on the ground?`,
        options: [r`$1$ and $10$ seconds`, r`$0$ and $10$ seconds`, r`$5$ and $10$ seconds`, r`$0$ and $5$ seconds`],
        correctAnswer: 1,
        explanation: r`Factor to get $t(t - 10) = 0$, so $t = 0$ (the start of the hop) or $t = 10$ (the landing). The factor $t$ gives $0$, not $1$. At $5$ seconds the expression is $25 - 50 = -25$, so the frog is not on the ground then.`,
      },
      {
        question: r`What are the solutions of $2x^{2} - 8x = 0$?`,
        options: [r`$x = 0$ or $x = 8$`, r`$x = 2$ or $x = 4$`, r`$x = 0$ or $x = 4$`, r`$x = 0$ or $x = -4$`],
        correctAnswer: 2,
        explanation: r`Pull out $2x$ to get $2x(x - 4) = 0$, so $x = 0$ or $x = 4$. The solution $8$ forgets to divide $8x$ by $2x$. The solution $2$ reads the number $2$ in front as an answer, and $-4$ forgets that the sign flips.`,
      },
    ],
  },
  [r`How do you solve $x^{2} = 36$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Omar is thinking of a number. When he squares it, he gets $100$. What could his number be?`,
        options: [r`$10$ or $-10$`, r`Only $10$`, r`$50$ or $-50$`, r`Only $-10$`],
        correctAnswer: 0,
        explanation: r`The number satisfies $x^{2} = 100$, and both $10$ and $-10$ square to $100$. Choosing only one of them leaves out a number that also works. The choice $50$ or $-50$ divides by $2$ instead of taking a square root.`,
      },
      {
        question: r`Nia solves $x^{2} = 49$ and writes only $x = 7$. Which solution did she miss?`,
        options: [r`$x = 0$`, r`$x = -7$`, r`$x = 49$`, r`$x = -49$`],
        correctAnswer: 1,
        explanation: r`A negative times a negative is positive, so $(-7) \cdot (-7) = 49$ and $x = -7$ also works. Zero squared is $0$, not $49$. The numbers $49$ and $-49$ were never square rooted, and squaring them gives something far larger than $49$.`,
      },
      {
        question: r`A square garden has an area of $25$ square meters, so its side $x$ satisfies $x^{2} = 25$. How long is each side?`,
        options: [r`$-5$ meters`, r`$12.5$ meters`, r`$10$ meters`, r`$5$ meters`],
        correctAnswer: 3,
        explanation: r`The equation has two solutions, $5$ and $-5$, but a length cannot be negative, so the side is $5$ meters. The answer $12.5$ divides $25$ by $2$. The answer $10$ doubles $5$, and $10 \cdot 10$ would be an area of $100$.`,
      },
      {
        question: r`What are the solutions of $x^{2} - 1 = 8$?`,
        options: [r`Only $x = 3$`, r`$x = 9$ or $x = -9$`, r`$x = 3$ or $x = -3$`, r`$x = 7$ or $x = -7$`],
        correctAnswer: 2,
        explanation: r`Add $1$ to both sides to get $x^{2} = 9$, so $x = 3$ or $x = -3$. Writing only $x = 3$ forgets the negative solution. The answers with $9$ stop before taking the square root, and the answers with $7$ subtract $1$ from $8$ and also skip the square root.`,
      },
      {
        question: r`Putting in $4$ for $x$ makes an equation true, and so does putting in $-4$. Which equation could it be?`,
        options: [r`$x^{2} = 4$`, r`$x^{2} = 8$`, r`$x^{2} = -16$`, r`$x^{2} = 16$`],
        correctAnswer: 3,
        explanation: r`Squaring either solution gives $16$, so the equation is $x^{2} = 16$. The equation $x^{2} = 4$ has solutions $2$ and $-2$. The number $8$ comes from doubling $4$ instead of squaring it, and a square can never equal $-16$.`,
      },
      {
        question: r`Find both solutions of $x^{2} = 144$, then add them together. What is the total?`,
        options: [r`$12$`, r`$24$`, r`$0$`, r`$72$`],
        correctAnswer: 2,
        explanation: r`The solutions are $12$ and $-12$, and $12 + (-12) = 0$. The total $12$ counts only the positive solution. The total $24$ adds $12 + 12$ and misses the negative sign, and $72$ is half of $144$.`,
      },
    ],
  },
}
