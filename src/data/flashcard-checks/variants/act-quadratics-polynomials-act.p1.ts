import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-quadratics-polynomials-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Simplify $(5x^2 - 2x + 3) - (2x^2 - 6x + 4)$. What is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`When $2x^2 - x + 9$ is subtracted from $6x^2 + 4x - 1$, what is the result?`,
        options: [r`$-4x^2 - 5x + 10$`, r`$4x^2 + 5x - 10$`, r`$4x^2 + 3x + 8$`, r`$4x^2 + 5x + 8$`],
        correctAnswer: 1,
        explanation: r`"Subtracted from" puts $6x^2 + 4x - 1$ first, and the minus reaches every term: $6x^2 + 4x - 1 - 2x^2 + x - 9 = 4x^2 + 5x - 10$. Subtracting in the other order gives $-4x^2 - 5x + 10$. Changing only the first sign gives $4x^2 + 3x + 8$, and missing the sign of the 9 gives $4x^2 + 5x + 8$.`,
      },
      {
        question: r`After $(7x^2 - 3x + 2) - (4x^2 - 8x - 5)$ is simplified, what is the coefficient of $x$?`,
        options: [r`$-11$`, r`$11$`, r`$-5$`, r`$5$`],
        correctAnswer: 3,
        explanation: r`The minus sign reaches the $-8x$: $-3x - (-8x) = -3x + 8x = 5x$, so the coefficient is 5. Not distributing the minus gives $-3x - 8x = -11x$. Subtracting in the wrong order gives $-8x + 3x = -5x$, and 11 drops the signs and adds 3 and 8.`,
      },
      {
        question: r`A triangle has a perimeter of $9x^2 + 2x + 10$. Two of its sides are $3x^2 - x + 4$ and $2x^2 + 5x - 1$. Which expression gives the third side?`,
        options: [r`$4x^2 - 2x + 7$`, r`$4x^2 + 6x + 13$`, r`$4x^2 - 2x + 13$`, r`$14x^2 + 6x + 13$`],
        correctAnswer: 0,
        explanation: r`The two known sides add to $5x^2 + 4x + 3$, and subtracting that from the perimeter changes every sign: $9x^2 + 2x + 10 - 5x^2 - 4x - 3 = 4x^2 - 2x + 7$. Changing only the first sign gives $4x^2 + 6x + 13$, and missing the sign of the 3 gives a constant of 13. Adding all three expressions gives $14x^2 + 6x + 13$.`,
      },
      {
        question: r`Distribute and combine: $3(x^2 + 2x) - 2(x^2 - 4x + 1)$ simplifies to what?`,
        options: [r`$x^2 + 2x + 1$`, r`$x^2 + 14x + 2$`, r`$x^2 + 14x - 2$`, r`$x^2 - 2x - 2$`],
        correctAnswer: 2,
        explanation: r`The $-2$ multiplies every term: $3x^2 + 6x - 2x^2 + 8x - 2 = x^2 + 14x - 2$. Multiplying the $-2$ into the first term only gives $x^2 + 2x + 1$. Getting $+2$ at the end misses that $-2 \cdot 1 = -2$, and $-2x$ in the middle comes from writing $-2 \cdot (-4x)$ as $-8x$.`,
      },
      {
        question: r`For all $x$, $(ax^2 + 5x - 3) - (2x^2 + bx + 4) = 6x^2 - 2x - 7$. What is the value of $a + b$?`,
        options: [r`$11$`, r`$15$`, r`$1$`, r`$-3$`],
        correctAnswer: 1,
        explanation: r`Match like terms after distributing the minus: $a - 2 = 6$ gives $a = 8$, and $5 - b = -2$ gives $b = 7$, so $a + b = 15$. Writing the $x$-terms as $5 + b = -2$ gives $b = -7$ and a sum of 1. Using $a = 6 - 2 = 4$ gives 11, and making both slips gives $-3$.`,
      },
      {
        question: r`A board $5x^2 + 2x - 3$ inches long has a piece $x^2 - 4x - 6$ inches long cut off. Which expression gives the length of the piece that is left?`,
        options: [r`$4x^2 + 6x + 3$`, r`$4x^2 - 2x - 9$`, r`$4x^2 + 6x - 9$`, r`$6x^2 - 2x - 9$`],
        correctAnswer: 0,
        explanation: r`Subtract every term of the cut piece: $5x^2 + 2x - 3 - x^2 + 4x + 6 = 4x^2 + 6x + 3$. Changing only the first sign gives $4x^2 - 2x - 9$, and missing the sign of the 6 gives a constant of $-9$. Adding the two lengths gives $6x^2 - 2x - 9$.`,
      },
    ],
  },
  [r`Multiply $(3x - 2)(x + 5)$. How do you multiply a binomial by a longer polynomial such as $(x + 2)(x^2 - 3x + 4)$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the coefficient of $x$ when $(5x - 2)(x - 3)$ is multiplied out?`,
        options: [r`$-13$`, r`$13$`, r`$-17$`, r`$17$`],
        correctAnswer: 2,
        explanation: r`The outer product is $5x \cdot (-3) = -15x$ and the inner product is $-2 \cdot x = -2x$, so the middle term is $-17x$. Taking the inner product as $+2x$ gives $-13$, and taking the outer product as $+15x$ gives 13. Dropping both negatives gives 17.`,
      },
      {
        question: r`Multiplying every term of $x - 1$ by every term of $x^2 + 4x - 2$ gives which polynomial?`,
        options: [r`$x^3 + 3x^2 - 6x + 2$`, r`$x^3 + 4x^2 - 2x + 2$`, r`$x^3 + 5x^2 + 2x + 2$`, r`$x^3 + 3x^2 - 6x - 2$`],
        correctAnswer: 0,
        explanation: r`$x$ times the trinomial is $x^3 + 4x^2 - 2x$, and $-1$ times it is $-x^2 - 4x + 2$; together $x^3 + 3x^2 - 6x + 2$. Multiplying the $-1$ by the last term only gives $x^3 + 4x^2 - 2x + 2$. Using $+1$ instead of $-1$ on the first two terms gives $5x^2$ and $+2x$, and $-2$ at the end misses that $(-1)(-2) = +2$.`,
      },
      {
        question: r`For all $x$, $(x + k)(x - 6) = x^2 - 2x - 24$. What is the value of $k$?`,
        options: [r`$-4$`, r`$8$`, r`$-8$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`The product is $x^2 + (k - 6)x - 6k$. Matching the middle terms, $k - 6 = -2$, so $k = 4$, and the constant checks: $-6(4) = -24$. A sign slip in $-6k = -24$ gives $-4$, writing the middle as $k + 6$ gives $-8$, and reading the middle coefficient as $+2$ gives 8.`,
      },
      {
        question: r`When $(x^2 - 3x + 2)(2x - 5)$ is multiplied out, what is the coefficient of $x^2$?`,
        options: [r`$-5$`, r`$-11$`, r`$1$`, r`$-6$`],
        correctAnswer: 1,
        explanation: r`Two products give $x^2$-terms: $x^2 \cdot (-5) = -5x^2$ and $-3x \cdot 2x = -6x^2$, so the coefficient is $-11$. Taking $-3x \cdot 2x$ as $+6x^2$ gives 1. The values $-5$ and $-6$ each keep only one of the two products.`,
      },
      {
        question: r`Multiply out $(x + 1)(x - 2)(x + 3)$, two factors at a time. Which polynomial results?`,
        options: [r`$x^3 + 2x^2 + 5x - 6$`, r`$x^3 + 2x^2 - 5x + 6$`, r`$x^3 + 2x^2 - 2x - 6$`, r`$x^3 + 2x^2 - 5x - 6$`],
        correctAnswer: 3,
        explanation: r`First $(x + 1)(x - 2) = x^2 - x - 2$. Then $(x^2 - x - 2)(x + 3) = x^3 + 3x^2 - x^2 - 3x - 2x - 6 = x^3 + 2x^2 - 5x - 6$. A sign slip on the $x$-terms gives $+5x$, and $+6$ misses that $1 \cdot (-2) \cdot 3 = -6$. Leaving out the product $-x \cdot 3$ gives $-2x$.`,
      },
      {
        question: r`A box is $x$ inches tall, $x + 4$ inches long and $x - 1$ inches wide. Which expression gives its volume, in cubic inches?`,
        options: [r`$x^3 + 3x^2 - 4$`, r`$x^3 + 5x^2 - 4x$`, r`$x^3 + 3x^2 - 4x$`, r`$x^3 + 3x^2 + 4x$`],
        correctAnswer: 2,
        explanation: r`$(x + 4)(x - 1) = x^2 - x + 4x - 4 = x^2 + 3x - 4$, and multiplying every term by $x$ gives $x^3 + 3x^2 - 4x$. Forgetting to multiply the $-4$ by $x$ gives $x^3 + 3x^2 - 4$. Taking $-x$ as $+x$ gives $5x^2$, and $+4x$ is a sign slip on $4 \cdot (-1)$.`,
      },
    ],
  },
  [r`Expand $(2x - 3)^2$. What is the trap, and how can you check an 'equivalent expression' choice fast?`]: {
    kind: 'calc',
    more: [
      {
        question: r`To test whether a choice equals $(x - 4)^2$, a student puts in $x = 1$. What value must the correct choice give?`,
        options: [r`$9$`, r`$-15$`, r`$17$`, r`$-3$`],
        correctAnswer: 0,
        explanation: r`The original gives $(1 - 4)^2 = (-3)^2 = 9$, so the equivalent choice must also give 9. A choice of $x^2 - 16$ gives $-15$ and $x^2 + 16$ gives 17; both drop the middle term. The value $-3$ forgets to square.`,
      },
      {
        question: r`Expanding $(5 - 2x)^2$ with the pattern $(a - b)^2 = a^2 - 2ab + b^2$ gives which result?`,
        options: [r`$4x^2 + 25$`, r`$4x^2 - 10x + 25$`, r`$4x^2 - 20x + 25$`, r`$4x^2 - 25$`],
        correctAnswer: 2,
        explanation: r`With $a = 5$ and $b = 2x$: $25 - 2(5)(2x) + 4x^2 = 4x^2 - 20x + 25$. Squaring each piece gives $4x^2 + 25$ or, with a sign slip, $4x^2 - 25$, and neither has the middle term. Counting the middle product once gives $-10x$.`,
      },
      {
        question: r`Simplify the difference of two squared binomials, $(x + 3)^2 - (x - 3)^2$, for every real $x$.`,
        options: [r`$0$`, r`$12x$`, r`$18$`, r`$6x$`],
        correctAnswer: 1,
        explanation: r`$(x^2 + 6x + 9) - (x^2 - 6x + 9) = 12x$. Squaring each piece gives $x^2 + 9$ for both, so 0. Writing $(x - 3)^2$ as $x^2 - 9$ gives 18, and counting each middle term once gives $3x - (-3x) = 6x$.`,
      },
      {
        question: r`Once $(4x + 5)^2$ is expanded, what is the coefficient of $x$?`,
        options: [r`20`, r`9`, r`0`, r`40`],
        correctAnswer: 3,
        explanation: r`The middle term of $(a + b)^2$ is $2ab = 2(4x)(5) = 40x$, so the coefficient is 40. Counting the middle product once gives 20. Squaring each piece leaves no $x$-term, so 0, and 9 just adds 4 and 5.`,
      },
      {
        question: r`A square photo has sides of $s$ inches. Each side is trimmed by 3 inches. Which expression gives the area of the trimmed photo, in square inches?`,
        options: [r`$s^2 - 6s + 9$`, r`$s^2 - 9$`, r`$s^2 - 3s + 9$`, r`$s^2 - 6s - 9$`],
        correctAnswer: 0,
        explanation: r`The new side is $s - 3$, and $(s - 3)^2 = s^2 - 6s + 9$. Squaring each piece gives $s^2 - 9$ with no middle term. Counting the middle product once gives $-3s$, and $-9$ at the end misses that $(-3)^2 = +9$.`,
      },
      {
        question: r`With $a = 100$ and $b = 1$, use $(a - b)^2 = a^2 - 2ab + b^2$ to find $99^2$.`,
        options: [r`9,999`, r`9,901`, r`9,801`, r`10,201`],
        correctAnswer: 2,
        explanation: r`$99^2 = 10{,}000 - 2(100)(1) + 1 = 10{,}000 - 200 + 1 = 9{,}801$. Dropping the middle term and subtracting the 1 gives 9,999. Counting the middle term once gives 9,901, and 10,201 is $101^2$, from adding the middle term.`,
      },
    ],
  },
  [r`Factor $2x^3 - 18x$ completely. In what order do you look for factors?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Which of the following cannot be factored using whole numbers?`,
        options: [r`$x^2 - 49$`, r`$4x^2 - 1$`, r`$x^3 - x$`, r`$x^2 + 49$`],
        correctAnswer: 3,
        explanation: r`A sum of squares such as $x^2 + 49$ does not factor. The others do: $x^2 - 49 = (x + 7)(x - 7)$ and $4x^2 - 1 = (2x + 1)(2x - 1)$ are differences of squares, and $x^3 - x$ takes out $x$ first, then factors as $x(x + 1)(x - 1)$.`,
      },
      {
        question: r`Factor $x^4 - 81$ as far as possible using whole numbers.`,
        options: [r`$(x^2 + 9)(x^2 - 9)$`, r`$(x^2 + 9)(x + 3)(x - 3)$`, r`$(x + 3)^2(x - 3)^2$`, r`$(x^2 - 9)(x + 3)(x - 3)$`],
        correctAnswer: 1,
        explanation: r`$x^4 - 81 = (x^2)^2 - 9^2 = (x^2 + 9)(x^2 - 9)$, and $x^2 - 9$ is again a difference of squares, so the result is $(x^2 + 9)(x + 3)(x - 3)$. Stopping at $(x^2 + 9)(x^2 - 9)$ is not complete. $(x + 3)^2(x - 3)^2$ equals $(x^2 - 9)^2$, and so does the choice that starts with $x^2 - 9$; the sum $x^2 + 9$ stays as it is.`,
      },
      {
        question: r`Use $a^2 - b^2 = (a + b)(a - b)$ to find $53^2 - 47^2$.`,
        options: [r`600`, r`36`, r`100`, r`6`],
        correctAnswer: 0,
        explanation: r`$53^2 - 47^2 = (53 + 47)(53 - 47) = 100 \cdot 6 = 600$. The value 36 is $(53 - 47)^2$, which is not the same as the difference of the squares. 100 and 6 are only one of the two factors each.`,
      },
      {
        question: r`Taking out the greatest common factor of $18x^4 - 12x^3 + 6x^2$ leaves which expression in parentheses?`,
        options: [r`$3x^2 - 2x$`, r`$3x^3 - 2x^2 + x$`, r`$3x^2 - 2x + 1$`, r`$3x^2 - 2x + 6$`],
        correctAnswer: 2,
        explanation: r`The greatest common factor is $6x^2$, and dividing each term by it gives $3x^2 - 2x + 1$. Dropping the last term gives $3x^2 - 2x$, but $6x^2 \div 6x^2$ is 1, not 0. Taking out only $6x$ leaves $3x^3 - 2x^2 + x$, and $+6$ forgets to divide the last term.`,
      },
      {
        question: r`The expression $3x^3 - 75x$ is factored completely. Which binomial is one of its factors?`,
        options: [r`$x - 25$`, r`$3x - 5$`, r`$x + 25$`, r`$x + 5$`],
        correctAnswer: 3,
        explanation: r`Common factor first: $3x(x^2 - 25)$, then the difference of squares: $3x(x + 5)(x - 5)$, so $x + 5$ is a factor. The binomials with 25 skip the square root. $3x - 5$ is not a factor: it would make $x = \frac{5}{3}$ a zero, and the zeros are 0, 5 and $-5$.`,
      },
      {
        question: r`When $4x^2 - 36$ is factored completely, what is the result?`,
        options: [r`$(2x + 6)(2x - 6)$`, r`$4(x + 3)(x - 3)$`, r`$4(x - 3)^2$`, r`$4(x + 9)(x - 9)$`],
        correctAnswer: 1,
        explanation: r`Common factor first: $4(x^2 - 9)$, then the difference of squares: $4(x + 3)(x - 3)$. $(2x + 6)(2x - 6)$ multiplies back correctly, but each factor still holds a common 2, so it is not complete. $4(x - 3)^2$ has a middle term, and the 9s skip the square root.`,
      },
    ],
  },
  [r`Factor $x^2 - 3x - 28$. How do the signs of $b$ and $c$ tell you the signs of the two numbers?`]: {
    kind: 'calc',
    more: [
      {
        question: r`To factor $x^2 - 13x + 36$, which pair of numbers do you need?`,
        options: [r`$-4$ and $-9$`, r`$4$ and $9$`, r`$-4$ and $9$`, r`$-3$ and $-12$`],
        correctAnswer: 0,
        explanation: r`A positive $c$ means both numbers take the sign of $b$, here negative: $-4$ and $-9$ multiply to 36 and add to $-13$, so $x^2 - 13x + 36 = (x - 4)(x - 9)$. 4 and 9 add to $+13$, and $-4$ and 9 multiply to $-36$. $-3$ and $-12$ multiply to 36 but add to $-15$.`,
      },
      {
        question: r`The trinomial $x^2 + kx + 12$ factors using whole numbers. Which of these can $k$ NOT be?`,
        options: [r`7`, r`8`, r`13`, r`10`],
        correctAnswer: 3,
        explanation: r`The positive pairs that multiply to 12 are 1 and 12, 2 and 6, and 3 and 4, which add to 13, 8 and 7. No pair adds to 10, so $x^2 + 10x + 12$ does not factor with whole numbers. The other three values are each the sum of one pair.`,
      },
      {
        question: r`A garden has an area of $x^2 - 2x - 35$ square meters and a width of $x + 5$ meters. Which expression gives its length, in meters?`,
        options: [r`$x + 7$`, r`$x - 5$`, r`$x - 7$`, r`$x + 5$`],
        correctAnswer: 2,
        explanation: r`The numbers multiply to $-35$ and add to $-2$, so they are 5 and $-7$: $x^2 - 2x - 35 = (x + 5)(x - 7)$, and the length is $x - 7$. $x + 7$ gives the larger number the wrong sign, and its product with $x + 5$ is $x^2 + 12x + 35$. $x - 5$ and $x + 5$ give constants of $-25$ and 25.`,
      },
      {
        question: r`The trinomial $x^2 + bx - 24$ factors as $(x + 8)(x + m)$. What is the value of $b$?`,
        options: [r`$11$`, r`$5$`, r`$-5$`, r`$-3$`],
        correctAnswer: 1,
        explanation: r`$8m = -24$, so $m = -3$, and $b = 8 + (-3) = 5$. Taking $m = 3$ ignores the negative constant and gives 11. The value $-3$ is $m$ itself, and $-5$ reverses both signs, as in $(x - 8)(x + 3)$.`,
      },
      {
        question: r`Factoring gives $x^2 + 4x - 45 = (x + p)(x + q)$. What is the smaller of $p$ and $q$?`,
        options: [r`$-5$`, r`$-9$`, r`$5$`, r`$-15$`],
        correctAnswer: 0,
        explanation: r`A negative $c$ means different signs, and the larger number takes the sign of $b$, which is positive: $p$ and $q$ are 9 and $-5$, so the smaller is $-5$. Giving the 9 the negative sign makes the middle $-4x$. 5 drops the sign, and $-15$ pairs with 3, which adds to $-12$.`,
      },
      {
        question: r`Which pair of binomials multiplies to $x^2 - 11x + 28$?`,
        options: [r`$(x + 4)(x + 7)$`, r`$(x - 2)(x - 14)$`, r`$(x + 4)(x - 7)$`, r`$(x - 4)(x - 7)$`],
        correctAnswer: 3,
        explanation: r`$c$ is positive and $b$ is negative, so both numbers are negative: $-4$ and $-7$ multiply to 28 and add to $-11$. $(x + 4)(x + 7)$ gives $+11x$. $(x - 2)(x - 14)$ gives $-16x$, and $(x + 4)(x - 7)$ gives a constant of $-28$.`,
      },
    ],
  },
  [r`How do you factor $2x^2 + 7x + 3$, where the first coefficient is not 1?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The trinomial $2x^2 - 5x - 12$ has a first coefficient of 2. Which factorization of it is correct?`,
        options: [r`$(2x - 3)(x + 4)$`, r`$(2x + 3)(x - 4)$`, r`$(2x + 4)(x - 3)$`, r`$(2x - 4)(x + 3)$`],
        correctAnswer: 1,
        explanation: r`$a \cdot c = -24$, and the numbers $-8$ and 3 add to $-5$: $2x^2 - 8x + 3x - 12 = 2x(x - 4) + 3(x - 4) = (2x + 3)(x - 4)$. Multiplying out the others gives middle terms of $+5x$, $-2x$ and $+2x$.`,
      },
      {
        question: r`If $5x^2 - 13x + 6 = (5x - p)(x - q)$, where $p$ and $q$ are positive integers, what is $p$?`,
        options: [r`2`, r`6`, r`3`, r`10`],
        correctAnswer: 2,
        explanation: r`$a \cdot c = 30$, and $-10$ and $-3$ add to $-13$: $5x^2 - 10x - 3x + 6 = 5x(x - 2) - 3(x - 2) = (5x - 3)(x - 2)$, so $p = 3$. With $p = 2$ the product $(5x - 2)(x - 3)$ has $-17x$ in the middle, and $p = 6$ gives $(5x - 6)(x - 1)$ with $-11x$. 10 is one of the split numbers, not $p$.`,
      },
      {
        question: r`When $6x^2 + 4x - 3x - 2$ is grouped as $2x(\ldots) - 1(\ldots)$, what goes in each set of parentheses?`,
        options: [r`$3x + 2$`, r`$3x - 2$`, r`$2x + 1$`, r`$2x - 1$`],
        correctAnswer: 0,
        explanation: r`$2x(3x + 2) = 6x^2 + 4x$ and $-1(3x + 2) = -3x - 2$, so both groups share $3x + 2$ and the trinomial is $(2x - 1)(3x + 2)$. With $3x - 2$ the second group would be $-3x + 2$, the wrong sign. $2x - 1$ is the factor that collects the outside numbers, not the shared one, and $2x + 1$ matches neither group.`,
      },
      {
        question: r`Splitting the middle term of $4x^2 + 4x - 15$ needs two numbers with product $ac$ and sum $b$. Which pair works?`,
        options: [r`$-10$ and $6$`, r`$5$ and $-3$`, r`$12$ and $-5$`, r`$10$ and $-6$`],
        correctAnswer: 3,
        explanation: r`$a \cdot c = 4 \cdot (-15) = -60$, and 10 and $-6$ multiply to $-60$ and add to 4, giving $(2x + 5)(2x - 3)$. $-10$ and 6 add to $-4$. 5 and $-3$ multiply to $-15$, using $c$ instead of $ac$, and 12 and $-5$ add to 7.`,
      },
      {
        question: r`If $3x^2 + 7x - 6 = (3x + m)(x + n)$, what is $m$?`,
        options: [r`$2$`, r`$-2$`, r`$3$`, r`$-3$`],
        correctAnswer: 1,
        explanation: r`$a \cdot c = -18$, and 9 and $-2$ add to 7: $3x^2 + 9x - 2x - 6 = 3x(x + 3) - 2(x + 3) = (3x - 2)(x + 3)$, so $m = -2$. With $m = 2$ the product $(3x + 2)(x - 3)$ has $-7x$ in the middle. 3 is $n$, and $m = -3$ gives $(3x - 3)(x + 2)$ with $+3x$.`,
      },
      {
        question: r`Multiplying out the choices, which product equals $10x^2 - 11x - 6$?`,
        options: [r`$(5x - 2)(2x + 3)$`, r`$(5x + 3)(2x - 2)$`, r`$(5x + 2)(2x - 3)$`, r`$(10x + 3)(x - 2)$`],
        correctAnswer: 2,
        explanation: r`$(5x + 2)(2x - 3) = 10x^2 - 15x + 4x - 6 = 10x^2 - 11x - 6$. $(5x - 2)(2x + 3)$ reverses both signs and gives $+11x$. The other two give middle terms of $-4x$ and $-17x$.`,
      },
    ],
  },
  [r`Solve $x^2 + 2x = 35$ by factoring. What two traps does the method guard against?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The equation $x^2 = 7x + 18$ has one positive root. Moving every term to one side first, find it.`,
        options: [r`2`, r`18`, r`9`, r`25`],
        correctAnswer: 2,
        explanation: r`Zero on one side: $x^2 - 7x - 18 = 0$, so $(x - 9)(x + 2) = 0$ and $x = 9$ or $x = -2$; the positive root is 9. The value 2 is the other root with its sign dropped. Writing $x(x - 7) = 18$ and setting each factor equal to 18 gives 18 and 25.`,
      },
      {
        question: r`What are all the values of $x$ that satisfy $2x^2 + 10x = 0$?`,
        options: [r`$x = 0$ and $x = -5$`, r`$x = -5$ only`, r`$x = 0$ and $x = 5$`, r`$x = 5$ only`],
        correctAnswer: 0,
        explanation: r`One side is already zero, so factor: $2x(x + 5) = 0$, which gives $x = 0$ or $x = -5$. Dividing both sides by $x$ loses the solution 0. The choices with 5 copy the sign from the factor $x + 5$ instead of reversing it.`,
      },
      {
        question: r`The product of two consecutive positive integers is 132. What is the larger of the two integers?`,
        options: [r`11`, r`12`, r`13`, r`66`],
        correctAnswer: 1,
        explanation: r`With $n(n + 1) = 132$, get zero on one side: $n^2 + n - 132 = 0$, so $(n + 12)(n - 11) = 0$ and $n = 11$; the integers are 11 and 12, and the larger is 12. 11 is the smaller one, 13 comes from reading the factor $n + 12$ as a solution and adding 1, and 66 is half of 132.`,
      },
      {
        question: r`For what values of $x$ is $(2x - 3)(x + 4) = 0$?`,
        options: [r`$3$ and $-4$`, r`$-\frac{3}{2}$ and $4$`, r`$\frac{2}{3}$ and $-4$`, r`$\frac{3}{2}$ and $-4$`],
        correctAnswer: 3,
        explanation: r`Set each factor to zero: $2x - 3 = 0$ gives $x = \frac{3}{2}$, and $x + 4 = 0$ gives $x = -4$. The value 3 forgets to divide by 2, and $\frac{2}{3}$ divides the wrong way. $-\frac{3}{2}$ and 4 copy the signs from the factors.`,
      },
      {
        question: r`Move every term to one side and factor to solve $x^2 + 6 = 5x$. What numbers result?`,
        options: [r`$x = 2$ and $x = 3$`, r`$x = -2$ and $x = -3$`, r`$x = 1$ and $x = 6$`, r`$x = -1$ and $x = 6$`],
        correctAnswer: 0,
        explanation: r`Zero on one side: $x^2 - 5x + 6 = 0$, so $(x - 2)(x - 3) = 0$ and $x = 2$ or $x = 3$. $-2$ and $-3$ are the numbers in the factors, whose signs must be reversed. 1 and 6 multiply to 6 but add to 7, and $-1$ and 6 solve $x^2 - 5x - 6 = 0$, which has the wrong constant.`,
      },
      {
        question: r`A number's square is 24 more than twice the number. Which list gives every possible value of the number?`,
        options: [r`$-6$ and $4$`, r`$6$ and $-4$`, r`$12$ and $-2$`, r`$8$ and $-3$`],
        correctAnswer: 1,
        explanation: r`$x^2 = 2x + 24$, so $x^2 - 2x - 24 = 0$, $(x - 6)(x + 4) = 0$, and $x = 6$ or $x = -4$. $-6$ and 4 are the numbers in the factors without their signs reversed. 12 and $-2$, and 8 and $-3$, multiply to $-24$ but add to 10 and 5, not 2.`,
      },
    ],
  },
  [r`Solve $(x - 2)^2 = 49$. What does the square root method need that students forget?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What are all the values of $x$ for which $5x^2 = 180$?`,
        options: [r`$6$ only`, r`$36$ and $-36$`, r`$18$ and $-18$`, r`$6$ and $-6$`],
        correctAnswer: 3,
        explanation: r`Divide by 5: $x^2 = 36$, so $x = 6$ or $x = -6$, because $(-6)^2$ is also 36. Giving only 6 forgets the negative root. 36 and $-36$ stop before taking the square root, and 18 and $-18$ halve 36 instead of taking its root.`,
      },
      {
        question: r`Taking square roots, which pair of $x$-values makes $(2x - 1)^2 = 81$ a true statement?`,
        options: [r`$x = 4$ and $x = -5$`, r`$x = 5$ and $x = -4$`, r`$x = 5$ only`, r`$x = 41$ and $x = -40$`],
        correctAnswer: 1,
        explanation: r`Take both roots: $2x - 1 = 9$ gives $x = 5$, and $2x - 1 = -9$ gives $x = -4$. Giving 5 only forgets the negative root. Moving the 1 with the wrong sign gives 4 and $-5$, and skipping the square root ($2x - 1 = \pm 81$) gives 41 and $-40$.`,
      },
      {
        question: r`If $(x - 4)^2 = 36$, what is the sum of the two possible values of $x$?`,
        options: [r`$0$`, r`$10$`, r`$8$`, r`$-8$`],
        correctAnswer: 2,
        explanation: r`$x - 4 = 6$ or $x - 4 = -6$, so $x = 10$ or $x = -2$, and the sum is 8. Forgetting the shift gives $x = \pm 6$ and a sum of 0. 10 keeps only the positive root, and $-8$ moves the 4 with the wrong sign, which gives $-10$ and 2.`,
      },
      {
        question: r`Half of a number's square, minus 8, equals zero: $\frac{x^2}{2} - 8 = 0$. What could the number be?`,
        options: [r`$\pm 4$`, r`$4$ only`, r`$\pm 2\sqrt{2}$`, r`$\pm 16$`],
        correctAnswer: 0,
        explanation: r`Add 8 and multiply by 2: $x^2 = 16$, so $x = \pm 4$. Giving 4 only forgets the negative root. $\pm 2\sqrt{2}$ comes from dividing 8 by 2 instead of multiplying, and $\pm 16$ stops at $x^2 = 16$.`,
      },
      {
        question: r`Divide first, then take roots: which values of $x$ satisfy $3(x - 5)^2 = 48$?`,
        options: [r`$x = 9$ only`, r`$x = -1$ and $x = -9$`, r`$x = 21$ and $x = -11$`, r`$x = 9$ and $x = 1$`],
        correctAnswer: 3,
        explanation: r`Divide by 3: $(x - 5)^2 = 16$, so $x - 5 = 4$ or $x - 5 = -4$, and $x = 9$ or $x = 1$. Giving 9 only forgets the negative root. Moving the 5 with the wrong sign gives $-1$ and $-9$, and skipping the square root ($x - 5 = \pm 16$) gives 21 and $-11$.`,
      },
      {
        question: r`A square-root equation of the form $(x - h)^2 = k$ should produce the roots $x = 7$ and $x = -1$. Which one is it?`,
        options: [r`$(x + 3)^2 = 16$`, r`$(x - 4)^2 = 9$`, r`$(x - 3)^2 = 16$`, r`$(x - 3)^2 = 4$`],
        correctAnswer: 2,
        explanation: r`$(x - 3)^2 = 16$ gives $x - 3 = 4$ or $x - 3 = -4$, so $x = 7$ or $x = -1$. $(x + 3)^2 = 16$ gives 1 and $-7$, and $(x - 3)^2 = 4$ gives 5 and 1. $(x - 4)^2 = 9$ gives 7 and 1, so it matches only one of the two.`,
      },
    ],
  },
  [r`Use the quadratic formula on $x^2 - 6x + 2 = 0$. What are the two traps?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In $3x^2 + 5x - 1 = 0$, what number goes under the square root in the quadratic formula?`,
        options: [r`37`, r`13`, r`22`, r`28`],
        correctAnswer: 0,
        explanation: r`$b^2 - 4ac = 25 - 4(3)(-1) = 25 + 12 = 37$. Missing the negative $c$ gives $25 - 12 = 13$. Leaving out the 4 gives $25 + 3 = 28$, and making both slips gives 22.`,
      },
      {
        question: r`Which expression gives both roots of $2x^2 + 6x + 3 = 0$?`,
        options: [r`$-3 \pm \sqrt{3}$`, r`$\frac{3 \pm \sqrt{3}}{2}$`, r`$\frac{-3 \pm \sqrt{3}}{2}$`, r`$\frac{-3 \pm 2\sqrt{3}}{2}$`],
        correctAnswer: 2,
        explanation: r`$x = \frac{-6 \pm \sqrt{36 - 24}}{4} = \frac{-6 \pm 2\sqrt{3}}{4} = \frac{-3 \pm \sqrt{3}}{2}$. Dividing by $a = 2$ instead of $2a = 4$ gives $-3 \pm \sqrt{3}$. Using $b$ instead of $-b$ gives the version with $+3$, and reducing only the 6 leaves $2\sqrt{3}$ on top.`,
      },
      {
        question: r`To the nearest tenth, what is the larger solution of $x^2 - 4x - 2 = 0$?`,
        options: [r`$-0.4$`, r`$4.4$`, r`$2.4$`, r`$6.4$`],
        correctAnswer: 1,
        explanation: r`$x = \frac{4 \pm \sqrt{16 + 8}}{2} = \frac{4 \pm 2\sqrt{6}}{2} = 2 \pm \sqrt{6}$, and $2 + \sqrt{6} \approx 2 + 2.449 = 4.4$. $-0.4$ is the smaller solution. 2.4 is $\sqrt{6}$ alone, and 6.4 is $4 + \sqrt{6}$, which halves only the root.`,
      },
      {
        question: r`A student puts $a = 1$, $b = 8$ and $c = 11$ into the quadratic formula. What should the solutions simplify to?`,
        options: [r`$4 \pm \sqrt{5}$`, r`$-4 \pm 2\sqrt{5}$`, r`$-4 \pm \sqrt{10}$`, r`$-4 \pm \sqrt{5}$`],
        correctAnswer: 3,
        explanation: r`$x = \frac{-8 \pm \sqrt{64 - 44}}{2} = \frac{-8 \pm 2\sqrt{5}}{2} = -4 \pm \sqrt{5}$. Using $b$ instead of $-b$ gives $4 \pm \sqrt{5}$. Halving only the $-8$ leaves $2\sqrt{5}$, and halving the 20 inside the root gives $\sqrt{10}$.`,
      },
      {
        question: r`The quadratic formula gives $x = \frac{10 \pm \sqrt{40}}{6}$. Which is the same expression in simplest form?`,
        options: [r`$\frac{5 \pm \sqrt{10}}{3}$`, r`$\frac{5 \pm 2\sqrt{10}}{3}$`, r`$\frac{10 \pm \sqrt{10}}{3}$`, r`$\frac{5 \pm \sqrt{20}}{3}$`],
        correctAnswer: 0,
        explanation: r`$\sqrt{40} = 2\sqrt{10}$, so the top is $10 \pm 2\sqrt{10}$, and dividing the whole top and the 6 by 2 gives $\frac{5 \pm \sqrt{10}}{3}$. Halving only the 10 leaves $2\sqrt{10}$, and halving only the root leaves 10. $\sqrt{20}$ halves the number inside the root, but $\frac{\sqrt{40}}{2}$ is $\sqrt{10}$.`,
      },
      {
        question: r`Running the quadratic formula on which equation produces the roots $x = 3 \pm \sqrt{2}$?`,
        options: [r`$x^2 + 6x + 7 = 0$`, r`$x^2 - 6x - 7 = 0$`, r`$x^2 - 6x + 7 = 0$`, r`$x^2 - 6x + 11 = 0$`],
        correctAnswer: 2,
        explanation: r`For $x^2 - 6x + 7 = 0$: $x = \frac{6 \pm \sqrt{36 - 28}}{2} = \frac{6 \pm 2\sqrt{2}}{2} = 3 \pm \sqrt{2}$. $x^2 + 6x + 7 = 0$ gives $-3 \pm \sqrt{2}$, and $x^2 - 6x - 7 = 0$ gives 7 and $-1$. $x^2 - 6x + 11 = 0$ has a negative discriminant, $36 - 44$, so no real solutions.`,
      },
    ],
  },
  [r`What does the discriminant $b^2 - 4ac$ tell you, and for what $k$ does $x^2 - 10x + k = 0$ have exactly one real solution?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The graph of $y = kx^2 + 8x + 2$ touches the $x$-axis at exactly one point. What is $k$?`,
        options: [r`32`, r`16`, r`4`, r`8`],
        correctAnswer: 3,
        explanation: r`Touching once means the discriminant is zero: $64 - 4(k)(2) = 0$, so $64 = 8k$ and $k = 8$. Leaving out the 4 gives $64 = 2k$ and 32, and leaving out $c$ gives $64 = 4k$ and 16. The value 4 is $8 \div 2$, which is not how the discriminant combines the numbers.`,
      },
      {
        question: r`Checking $b^2 - 4ac$ for each choice, which equation's graph never meets the horizontal axis?`,
        options: [r`$x^2 + 4x - 5 = 0$`, r`$x^2 + 4x + 5 = 0$`, r`$x^2 + 4x + 4 = 0$`, r`$x^2 + 6x + 5 = 0$`],
        correctAnswer: 1,
        explanation: r`For $x^2 + 4x + 5 = 0$ the discriminant is $16 - 20 = -4$, which is negative, so there is no real solution. $x^2 + 4x - 5$ gives $16 + 20 = 36$ and $x^2 + 6x + 5$ gives $36 - 20 = 16$, both positive, so two solutions each. $x^2 + 4x + 4$ gives 0, so one solution.`,
      },
      {
        question: r`The parabola $y = 2x^2 - 3x + c$ crosses the $x$-axis at two distinct points. What is the greatest integer $c$ can be?`,
        options: [r`1`, r`2`, r`9`, r`0`],
        correctAnswer: 0,
        explanation: r`Two real solutions need $9 - 4(2)c > 0$, so $8c < 9$ and $c < 1.125$; the largest integer is 1. Leaving out $a$ gives $c < 2.25$ and 2, and leaving out $4a$ gives $c < 9$. 0 also works, but it is not the largest.`,
      },
      {
        question: r`A ball's height, in feet, $t$ seconds after it is tossed is $h = -16t^2 + 32t + 2$. Setting $h = 20$ gives $-16t^2 + 32t - 18 = 0$. How many times does the ball reach a height of 20 feet?`,
        options: [r`Once`, r`Twice`, r`Never`, r`Three times`],
        correctAnswer: 2,
        explanation: r`The discriminant is $32^2 - 4(-16)(-18) = 1024 - 1152 = -128$, which is negative, so the ball never reaches 20 feet; its highest point is 18 feet at $t = 1$. Once would need a discriminant of zero, and twice a positive one. A quadratic equation never has three solutions.`,
      },
      {
        question: r`A negative coefficient $b$ makes $x^2 + bx + 9 = 0$ a perfect square with a single repeated root. Which number is that root?`,
        options: [r`$-3$`, r`$6$`, r`$-6$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`One solution means $b^2 - 36 = 0$, so $b = -6$, and the equation is $x^2 - 6x + 9 = (x - 3)^2 = 0$, with solution 3. $-3$ is the solution when $b = +6$. The values $-6$ and 6 are $b$ and its size, not the solution.`,
      },
      {
        question: r`In $ax^2 + bx + c = 0$, the numbers $a$ and $c$ have opposite signs. How many real solutions must the equation have?`,
        options: [r`Exactly one`, r`Exactly two`, r`No real ones`, r`It depends on $b$`],
        correctAnswer: 1,
        explanation: r`When $a$ and $c$ have opposite signs, $ac$ is negative, so $-4ac$ is positive and $b^2 - 4ac$ is positive whatever $b$ is. A positive discriminant means exactly two real solutions. One solution needs a discriminant of zero and none needs a negative one, which cannot happen here.`,
      },
    ],
  },
  [r`Without solving, what are the sum and the product of the solutions of $2x^2 - 9x + 4 = 0$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Without finding $c$, use the sum of the roots: if 3 solves $x^2 - 11x + c = 0$, what is the second root?`,
        options: [r`$8$`, r`$-8$`, r`$14$`, r`$24$`],
        correctAnswer: 0,
        explanation: r`The roots add to $-\frac{b}{a} = 11$, so the second root is $11 - 3 = 8$ (and $c = 3 \cdot 8 = 24$). $-8$ uses a sum of $-11$, dropping the negative in $-\frac{b}{a}$. 14 adds 3 to 11 instead of subtracting, and 24 is the value of $c$, not a root.`,
      },
      {
        question: r`Two roots of $2x^2 + bx + 6 = 0$ have a sum of 5. Determine the coefficient $b$.`,
        options: [r`$10$`, r`$-5$`, r`$-2.5$`, r`$-10$`],
        correctAnswer: 3,
        explanation: r`The sum is $-\frac{b}{a} = -\frac{b}{2} = 5$, so $b = -10$. Dropping the negative gives 10. Forgetting to divide by $a$ gives $-5$, and dividing 5 by 2 instead of multiplying gives $-2.5$.`,
      },
      {
        question: r`Which equation has two solutions that add to 6 and multiply to $-16$?`,
        options: [r`$x^2 + 6x - 16 = 0$`, r`$x^2 - 6x + 16 = 0$`, r`$x^2 - 6x - 16 = 0$`, r`$x^2 + 16x - 6 = 0$`],
        correctAnswer: 2,
        explanation: r`With $a = 1$, the sum is $-b = 6$, so $b = -6$, and the product is $c = -16$: $x^2 - 6x - 16 = 0$, whose solutions are 8 and $-2$. $x^2 + 6x - 16$ has a sum of $-6$, and $x^2 - 6x + 16$ has a product of $+16$. $x^2 + 16x - 6$ swaps the roles of the sum and the product.`,
      },
      {
        question: r`The roots of $3x^2 - 12x + k = 0$ have a product of 5. Determine the constant $k$.`,
        options: [r`$5$`, r`$15$`, r`$4$`, r`$-15$`],
        correctAnswer: 1,
        explanation: r`The product is $\frac{c}{a} = \frac{k}{3} = 5$, so $k = 15$. Using 5 forgets to multiply by $a$. 4 is the sum of the solutions, $\frac{12}{3}$, and $-15$ adds a negative sign that the product rule does not have.`,
      },
      {
        question: r`Call the two roots of $x^2 - 5x + 2 = 0$ by the names $r$ and $s$. Without solving, compute $r + s + rs$.`,
        options: [r`$7$`, r`$-3$`, r`$3$`, r`$10$`],
        correctAnswer: 0,
        explanation: r`The sum is $r + s = -\frac{-5}{1} = 5$ and the product is $rs = \frac{2}{1} = 2$, so $r + s + rs = 7$. Taking the sum as $-5$ gives $-3$. 3 subtracts the product instead of adding it, and 10 multiplies the sum by the product.`,
      },
      {
        question: r`A rectangle's length and width, in meters, are the two solutions of $x^2 - 17x + 60 = 0$. What is its perimeter, in meters?`,
        options: [r`17`, r`60`, r`120`, r`34`],
        correctAnswer: 3,
        explanation: r`The length and width add to $-\frac{b}{a} = 17$, so the perimeter is $2 \cdot 17 = 34$ (the sides are 12 and 5). 17 is the sum before doubling. 60 is the product, which is the area, and 120 doubles the area.`,
      },
    ],
  },
  [r`What is the vertex of $y = 2x^2 - 12x + 7$, and how do you read the vertex of $y = (x + 4)^2 - 9$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Where is the highest point of the graph of $y = -2(x - 3)^2 - 4$?`,
        options: [r`$(-3, -4)$`, r`$(3, -4)$`, r`$(3, 4)$`, r`$(-2, -4)$`],
        correctAnswer: 1,
        explanation: r`In $y = a(x - h)^2 + k$ the vertex is $(h, k) = (3, -4)$, and since $a$ is negative it is the highest point. $(-3, -4)$ copies the sign inside the parentheses instead of flipping it. $(3, 4)$ flips the sign of $k$, which is not needed, and $(-2, -4)$ uses $a$ as the $x$-coordinate.`,
      },
      {
        question: r`The function $f(x) = -2x^2 + 8x + 1$ has a largest output. What is that value?`,
        options: [r`2`, r`25`, r`9`, r`1`],
        correctAnswer: 2,
        explanation: r`The vertex is at $x = -\frac{8}{2(-2)} = 2$, and $f(2) = -8 + 16 + 1 = 9$. The value 2 is where the maximum happens, not the maximum. Treating $-2x^2$ as $+8$ gives 25, and 1 is the output at $x = 0$.`,
      },
      {
        question: r`Written in vertex form, $y = x^2 - 6x + 4$ becomes which equation?`,
        options: [r`$y = (x - 3)^2 - 5$`, r`$y = (x + 3)^2 - 5$`, r`$y = (x - 3)^2 + 4$`, r`$y = (x - 6)^2 + 4$`],
        correctAnswer: 0,
        explanation: r`The vertex is at $x = -\frac{-6}{2} = 3$, and $y = 9 - 18 + 4 = -5$, so $y = (x - 3)^2 - 5$; expanding gives back $x^2 - 6x + 9 - 5$. $(x + 3)^2$ puts the vertex at $x = -3$. Keeping the constant 4 as $k$ skips the substitution, and $(x - 6)^2$ uses $-b$ without dividing by $2a$.`,
      },
      {
        question: r`For $y = \frac{1}{2}x^2 - 4x + 3$, what is the $x$-coordinate of the vertex?`,
        options: [r`$8$`, r`$-4$`, r`$2$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`$x = -\frac{b}{2a} = -\frac{-4}{2 \cdot \frac{1}{2}} = \frac{4}{1} = 4$. Dividing by $a$ instead of $2a$ gives 8, and dividing by 2 while ignoring $a$ gives 2. $-4$ drops the negative sign in the formula.`,
      },
      {
        question: r`Reading vertex form: a parabola $y = (x - h)^2 + k$ turns at the point $(-5, 2)$. Compute $h + k$.`,
        options: [r`$7$`, r`$-3$`, r`$3$`, r`$-7$`],
        correctAnswer: 1,
        explanation: r`The vertex is $(h, k)$, so $h = -5$ and $k = 2$, and $h + k = -3$; the equation is $y = (x + 5)^2 + 2$. Flipping the sign of $h$ to 5 gives 7. Flipping the sign of $k$ as well gives 3 or $-7$.`,
      },
      {
        question: r`A parabola has the equation $y = x^2 + 2x - 8$. What is the least value $y$ can take?`,
        options: [r`$-1$`, r`$-5$`, r`$-9$`, r`$-8$`],
        correctAnswer: 2,
        explanation: r`The vertex is at $x = -\frac{2}{2(1)} = -1$, and $y = 1 - 2 - 8 = -9$, the least value. $-1$ is where it happens. Using $x = 1$ gives $1 + 2 - 8 = -5$, and $-8$ is the $y$-intercept.`,
      },
    ],
  },
  [r`Where is the axis of symmetry of $y = (x - 1)(x - 7)$? If a parabola with axis $x = 4$ passes through $(1, 6)$, what other point must it pass through?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The graph of $y = (x + 9)(x - 3)$ is a parabola. Using its zeros, find the lowest $y$-value on the graph.`,
        options: [r`$-3$`, r`$0$`, r`$-36$`, r`$36$`],
        correctAnswer: 2,
        explanation: r`The zeros are $-9$ and 3, so the axis is halfway between them at $x = \frac{-9 + 3}{2} = -3$, and $y = (6)(-6) = -36$. $-3$ is the $x$-coordinate of the vertex, not its height. 0 is the value at a zero, and 36 drops the sign of the product.`,
      },
      {
        question: r`A parabola's lowest point is $(3, -2)$, and it crosses the $x$-axis at $x = -1$. Where else does it cross the $x$-axis?`,
        options: [r`$7$`, r`$4$`, r`$5$`, r`$-7$`],
        correctAnswer: 0,
        explanation: r`The intercepts are mirror images across the axis $x = 3$. $-1$ is 4 units to the left, so the other is 4 units to the right: $x = 7$. 4 is only the distance, 5 adds the $y$-coordinate's size to 3, and $-7$ mirrors across the $y$-axis instead.`,
      },
      {
        question: r`A ball kicked from ground level lands 6 seconds later, and its height is a quadratic function of time. How many seconds after the kick is it highest?`,
        options: [r`6`, r`3`, r`12`, r`1.5`],
        correctAnswer: 1,
        explanation: r`The height is zero at $t = 0$ and $t = 6$, so the highest point is halfway between: $t = 3$. 6 is when it lands, 12 doubles instead of halving, and 1.5 halves twice.`,
      },
      {
        question: r`For $f(x) = x^2 + bx + c$, the values $f(0)$ and $f(8)$ are equal. What is $b$?`,
        options: [r`$8$`, r`$-4$`, r`$4$`, r`$-8$`],
        correctAnswer: 3,
        explanation: r`Equal heights at $x = 0$ and $x = 8$ put the axis halfway, at $x = 4$. Then $-\frac{b}{2} = 4$, so $b = -8$. 4 and $-4$ stop at the axis instead of finding $b$, and 8 drops the negative sign in $-\frac{b}{2a}$.`,
      },
      {
        question: r`A parabola has zeros at $x = 2$ and $x = 10$ and passes through $(4, -24)$. Which other point must be on it?`,
        options: [r`$(8, -24)$`, r`$(16, -24)$`, r`$(-4, -24)$`, r`$(4, 24)$`],
        correctAnswer: 0,
        explanation: r`The axis is halfway between the zeros, at $x = 6$. The point $(4, -24)$ is 2 units to the left, so its mirror image, at the same height, is $(8, -24)$. $(16, -24)$ mirrors across $x = 10$, $(-4, -24)$ across the $y$-axis, and $(4, 24)$ across the $x$-axis.`,
      },
      {
        question: r`A farmer fences three sides of a rectangular pen with 80 meters of fence; a wall is the fourth side. With the two sides that meet the wall $x$ meters long, the area is $A = x(80 - 2x)$. For what $x$ is the area largest?`,
        options: [r`40`, r`20`, r`10`, r`800`],
        correctAnswer: 1,
        explanation: r`The area is zero at $x = 0$ and at $x = 40$, so the maximum is halfway between: $x = 20$. 40 is a zero, where the area is 0. 800 is the largest area, $20 \cdot 40$, not the value of $x$, and 10 halves 20 again.`,
      },
    ],
  },
  [r`A ball's height in feet is $h = -16t^2 + 64t + 5$ after $t$ seconds. How do you find its starting height, its maximum height, and when it lands?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A toy rocket's height, in meters, $t$ seconds after launch is $h = -5t^2 + 40t$. What is the greatest height it reaches, in meters?`,
        options: [r`4`, r`8`, r`240`, r`80`],
        correctAnswer: 3,
        explanation: r`The maximum is at the vertex: $t = -\frac{40}{2(-5)} = 4$, and $h = -5(16) + 160 = 80$. 4 is the time, not the height, and 8 is when it lands. Treating $-5t^2$ as $+80$ gives 240.`,
      },
      {
        question: r`A shop's daily profit, in dollars, when it charges $x$ dollars for a lamp is $P = -2x^2 + 120x - 1000$. What price, in dollars, gives the greatest profit?`,
        options: [r`$60$`, r`$30$`, r`$800$`, r`$-30$`],
        correctAnswer: 1,
        explanation: r`The best price is at the vertex: $x = -\frac{120}{2(-2)} = 30$. 60 divides by $a$ instead of $2a$. 800 is the greatest profit, $-1800 + 3600 - 1000$, which answers a different question, and $-30$ drops a negative sign.`,
      },
      {
        question: r`A stone is dropped from a 144-foot cliff. Its height, in feet, after $t$ seconds is $h = 144 - 16t^2$. How many seconds does it take to reach the ground?`,
        options: [r`9`, r`12`, r`3`, r`128`],
        correctAnswer: 2,
        explanation: r`Landing means $h = 0$: $16t^2 = 144$, so $t^2 = 9$ and $t = 3$, keeping the positive value. 9 stops at $t^2$. 12 is the square root of 144, and 128 is the height after 1 second.`,
      },
      {
        question: r`A ball's height, in meters, is $h = -4.9t^2 + 19.6t + 1.5$, where $t$ is in seconds. After how many seconds is the ball at its highest?`,
        options: [r`2`, r`4`, r`1.5`, r`21.1`],
        correctAnswer: 0,
        explanation: r`The highest point is at the vertex: $t = -\frac{19.6}{2(-4.9)} = 2$. 4 divides by $a$ instead of $2a$. 21.1 is the maximum height, $-19.6 + 39.2 + 1.5$, and 1.5 is the starting height.`,
      },
      {
        question: r`A concert promoter's revenue, in dollars, at a ticket price of $p$ dollars is $R = p(300 - 10p)$. What is the greatest revenue possible, in dollars?`,
        options: [r`15`, r`150`, r`4,500`, r`2,250`],
        correctAnswer: 3,
        explanation: r`The revenue is zero at $p = 0$ and $p = 30$, so the maximum is at $p = 15$, and $R = 15(300 - 150) = 2{,}250$. 15 is the best price, not the revenue, and 150 is the number of tickets sold at that price. 4,500 is $15 \cdot 300$, which leaves out the $-10p$.`,
      },
      {
        question: r`A ball's height, in feet, is $h = -16t^2 + 24t + 40$ after $t$ seconds. How many seconds pass between its highest point and the moment it lands?`,
        options: [r`0.75`, r`2.5`, r`1.75`, r`3.25`],
        correctAnswer: 2,
        explanation: r`The highest point is at the vertex, $t = -\frac{24}{2(-16)} = 0.75$. Landing means $h = 0$: $-8(2t^2 - 3t - 5) = 0$, so $(2t - 5)(t + 1) = 0$ and $t = 2.5$. The time between is $2.5 - 0.75 = 1.75$ seconds. 0.75 and 2.5 are the two times themselves, and 3.25 adds them.`,
      },
    ],
  },
  [r`What are the zeros of $y = x(x - 4)(2x + 3)$, and which quadratic has zeros $-2$ and $5$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Which quadratic function has zeros at $x = \frac{1}{2}$ and $x = -3$?`,
        options: [r`$y = 2x^2 + 5x - 3$`, r`$y = 2x^2 - 5x - 3$`, r`$y = 2x^2 + 5x + 3$`, r`$y = x^2 + 5x - 3$`],
        correctAnswer: 0,
        explanation: r`The zeros give factors $(2x - 1)$ and $(x + 3)$, and $(2x - 1)(x + 3) = 2x^2 + 6x - x - 3 = 2x^2 + 5x - 3$. $2x^2 - 5x - 3 = (2x + 1)(x - 3)$ has zeros $-\frac{1}{2}$ and 3, and $2x^2 + 5x + 3 = (2x + 3)(x + 1)$ has zeros $-\frac{3}{2}$ and $-1$. $x^2 + 5x - 3$ drops the leading 2 and does not factor.`,
      },
      {
        question: r`A cubic function has zeros at $0$, $2$ and $-2$. Which equation could define it?`,
        options: [r`$y = x^3 + 4x$`, r`$y = x^3 - 4$`, r`$y = x^2 - 4$`, r`$y = x^3 - 4x$`],
        correctAnswer: 3,
        explanation: r`The zeros give factors $x$, $(x - 2)$ and $(x + 2)$, and $x(x - 2)(x + 2) = x(x^2 - 4) = x^3 - 4x$. $x^3 + 4x = x(x^2 + 4)$ has only the zero 0. $x^2 - 4$ loses the zero at 0, and $x^3 - 4$ has no zero at 0 or $\pm 2$.`,
      },
      {
        question: r`What is the sum of the zeros of $P(x) = (x + 1)(x - 6)(2x - 4)$?`,
        options: [r`$-7$`, r`$9$`, r`$7$`, r`$3$`],
        correctAnswer: 2,
        explanation: r`Set each factor to zero: the zeros are $-1$, 6 and 2, and their sum is 7. $-7$ copies the signs from the factors. 9 uses 4 from $2x - 4$ instead of dividing by 2, and 3 gives the zero 2 a negative sign.`,
      },
      {
        question: r`A function $f$ crosses the horizontal axis at $(-4, 0)$ and at $(1, 0)$. Which binomial is certainly a factor of $f(x)$?`,
        options: [r`$x - 4$`, r`$x + 4$`, r`$x + 1$`, r`$x + 5$`],
        correctAnswer: 1,
        explanation: r`An $x$-intercept at $(c, 0)$ means $(x - c)$ is a factor, so $-4$ gives $x - (-4) = x + 4$ (and 1 gives $x - 1$). $x - 4$ and $x + 1$ keep the signs of the intercepts instead of reversing them. $x + 5$ uses the distance between the intercepts.`,
      },
      {
        question: r`A cubic with leading coefficient 1 has zeros $-1$, $2$ and $3$. What is its constant term?`,
        options: [r`$6$`, r`$-6$`, r`$4$`, r`$-4$`],
        correctAnswer: 0,
        explanation: r`The polynomial is $(x + 1)(x - 2)(x - 3)$, and its constant term is $1 \cdot (-2) \cdot (-3) = 6$. $-6$ multiplies the zeros themselves, $-1 \cdot 2 \cdot 3$, instead of the numbers in the factors. 4 is the sum of the zeros, and $-4$ is that sum with the wrong sign.`,
      },
      {
        question: r`A quadratic has zeros 3 and 7, and its graph passes through $(5, -8)$. Which equation is it?`,
        options: [r`$y = x^2 - 10x + 21$`, r`$y = 2x^2 + 20x + 42$`, r`$y = -2x^2 + 20x - 42$`, r`$y = 2x^2 - 20x + 42$`],
        correctAnswer: 3,
        explanation: r`The zeros give $y = a(x - 3)(x - 7)$. At $x = 5$: $a(2)(-2) = -4a = -8$, so $a = 2$ and $y = 2(x^2 - 10x + 21) = 2x^2 - 20x + 42$. $x^2 - 10x + 21$ gives $-4$ at $x = 5$, and the version with $-2$ gives $+8$. $2x^2 + 20x + 42$ has zeros $-3$ and $-7$.`,
      },
    ],
  },
  [r`If $(x - 3)$ is a factor of $x^2 + kx - 12$, what is $k$? What is the remainder when $x^3 - 2x + 5$ is divided by $(x - 2)$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The division of $2x^2 + kx - 5$ by $x + 1$ leaves no remainder. What is $k$?`,
        options: [r`$3$`, r`$-3$`, r`$7$`, r`$-7$`],
        correctAnswer: 1,
        explanation: r`No remainder means $x + 1$ is a factor, so $P(-1) = 0$: $2 - k - 5 = 0$ and $k = -3$. Putting in $x = 1$ gives $2 + k - 5 = 0$ and 3. Writing the constant as $+5$ gives 7 with $x = -1$, and $-7$ with $x = 1$.`,
      },
      {
        question: r`Testing values with the remainder rule, which binomial divides $x^3 - 7x + 6$ with no remainder?`,
        options: [r`$x + 1$`, r`$x - 3$`, r`$x + 2$`, r`$x - 2$`],
        correctAnswer: 3,
        explanation: r`$x - 2$ goes with $P(2) = 8 - 14 + 6 = 0$, a remainder of 0, so it is a factor. $x + 1$ goes with $P(-1) = -1 + 7 + 6 = 12$, $x - 3$ with $P(3) = 27 - 21 + 6 = 12$, and $x + 2$ with $P(-2) = -8 + 14 + 6 = 12$, all nonzero.`,
      },
      {
        question: r`Using $P(c)$, find what remains after $P(x) = 2x^3 - x^2 + 4$ is divided by $x + 2$.`,
        options: [r`$-16$`, r`$16$`, r`$-8$`, r`$4$`],
        correctAnswer: 0,
        explanation: r`Dividing by $x + 2 = x - (-2)$ leaves $P(-2) = 2(-8) - 4 + 4 = -16$. Putting in $x = 2$ gives $16 - 4 + 4 = 16$. Treating $-(-2)^2$ as $+4$ gives $-8$, and 4 is only the constant term.`,
      },
      {
        question: r`A quadratic $x^2 + 3x + m$ leaves a remainder of 20 after division by $x - 2$. Solve for the constant $m$.`,
        options: [r`$22$`, r`$-10$`, r`$10$`, r`$30$`],
        correctAnswer: 2,
        explanation: r`The remainder is $P(2) = 4 + 6 + m = 20$, so $m = 10$. Putting in $x = -2$ gives $4 - 6 + m = 20$ and 22. Setting the remainder to 0 instead of 20 gives $-10$, and 30 adds 10 to 20 instead of subtracting.`,
      },
      {
        question: r`A cubic $x^3 + ax^2 + bx + 6$ is divisible by both $x - 2$ and $x + 1$. Using the factor theorem twice, solve for $b$.`,
        options: [r`$-4$`, r`$1$`, r`$-1$`, r`$4$`],
        correctAnswer: 1,
        explanation: r`$P(2) = 0$ gives $8 + 4a + 2b + 6 = 0$, so $2a + b = -7$, and $P(-1) = 0$ gives $-1 + a - b + 6 = 0$, so $a - b = -5$. Adding, $3a = -12$, so $a = -4$ and $b = 1$; check: $x^3 - 4x^2 + x + 6 = (x - 2)(x + 1)(x - 3)$. $-4$ is $a$, not $b$, and $-1$ and 4 come from sign slips.`,
      },
      {
        question: r`No long division is needed: find the remainder after dividing $x^{10} + 2x - 3$ by $x + 1$.`,
        options: [r`$0$`, r`$-6$`, r`$4$`, r`$-4$`],
        correctAnswer: 3,
        explanation: r`The remainder is $P(-1) = (-1)^{10} + 2(-1) - 3 = 1 - 2 - 3 = -4$. Putting in $x = 1$ gives $1 + 2 - 3 = 0$. Treating $(-1)^{10}$ as $-1$ gives $-6$, and 4 has the wrong sign.`,
      },
    ],
  },
}
