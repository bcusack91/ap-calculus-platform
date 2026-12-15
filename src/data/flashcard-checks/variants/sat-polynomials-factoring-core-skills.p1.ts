import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-polynomials-factoring-core-skills`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What is the leading coefficient of a polynomial?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Ben says the leading coefficient of $2x - 8x^{3} + 5$ is $8$. How should he correct his answer?`,
        options: [r`It is $2$, since that number is written first`, r`It is $5$, since that number has no $x$ on it`, r`It is $-8$, since the minus sign belongs to it`, r`It is $3$, since that is the largest exponent`],
        correctAnswer: 2,
        explanation: r`Ben found the right term, $-8x^{3}$, but the minus sign is part of the coefficient, so it is $-8$. Being written first does not matter, because the terms can be in any order. The number $5$ is the constant, and $3$ is the exponent, not the number in front.`,
      },
      {
        question: r`Sofia needs a polynomial whose leading coefficient is exactly $1$. Which one should she pick?`,
        options: [r`$x^{3} + 7x - 2$`, r`$7x^{3} + x - 2$`, r`$2x^{3} + x^{2} + 1$`, r`$-x^{3} + x + 1$`],
        correctAnswer: 0,
        explanation: r`When no number is written in front, the coefficient is $1$, so $x^{3}$ in $x^{3} + 7x - 2$ has a leading coefficient of $1$. The other polynomials start with $7x^{3}$, $2x^{3}$ and $-x^{3}$, so their leading coefficients are $7$, $2$ and $-1$. A $1$ on a smaller term does not count.`,
      },
    ],
  },
  [r`What is the degree of a polynomial?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A teacher asks for a polynomial with a degree of $3$. Which one fits?`,
        options: [r`$4x + x^{3}$`, r`$3x^{2} + 1$`, r`$3x + 3$`, r`$x^{4} + 3x^{3}$`],
        correctAnswer: 0,
        explanation: r`In $4x + x^{3}$ the largest exponent is $3$, so the degree is $3$. The polynomials $3x^{2} + 1$ and $3x + 3$ have a $3$ in front, but their largest exponents are $2$ and $1$. In $x^{4} + 3x^{3}$ the largest exponent is $4$.`,
      },
      {
        question: r`Lee adds one more term to $x^{2} + 9x$. The new polynomial has a degree of $5$. Which term did he add?`,
        options: [r`$5x^{2}$`, r`$5x^{3}$`, r`$2x^{5}$`, r`$5x^{4}$`],
        correctAnswer: 2,
        explanation: r`The degree is the largest exponent, so the new term needs an exponent of $5$, as in $2x^{5}$. The terms $5x^{2}$, $5x^{3}$ and $5x^{4}$ have a $5$ in front, but the number in front does not set the degree. They would give degrees of $2$, $3$ and $4$.`,
      },
    ],
  },
  [r`What is the greatest common factor, and when do you use it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Omar wants to factor $2x^{2} + 14x + 24$. What is the best first step?`,
        options: [r`Pull out $2x$, because every term shares it`, r`Pull out $14$, because it is in the middle`, r`Pull out $2$, because every term shares it`, r`Pull out $24$, because it is the biggest`],
        correctAnswer: 2,
        explanation: r`The numbers $2$, $14$ and $24$ all divide by $2$, so pull it out first to get $2(x^{2} + 7x + 12)$. The last term, $24$, has no $x$, so $2x$ is not shared. The numbers $14$ and $24$ do not divide evenly into all three terms.`,
      },
      {
        question: r`Kit factors $8x^{2} + 12x$ and writes $4(2x^{2} + 3x)$. Why is the factoring not finished?`,
        options: [r`Both terms inside still share a $2$`, r`The $4$ outside should have been $8$`, r`The $4$ outside should have been $12$`, r`Both terms inside still share an $x$`],
        correctAnswer: 3,
        explanation: r`Inside the parentheses, $2x^{2}$ and $3x$ both have an $x$, so the greatest common factor was $4x$ and the result is $4x(2x + 3)$. They do not share a $2$, because $3$ is odd. The numbers $8$ and $12$ do not each divide into both terms.`,
      },
    ],
  },
  [r`Factor $5x^{2} + 20x$ completely.`]: {
    kind: 'calc',
    more: [
      {
        question: r`Which choice is $6x^{2} + 18x$ with its greatest common factor pulled out?`,
        options: [r`$6x(x + 18)$`, r`$6(x^{2} + 3x)$`, r`$3x(2x + 6)$`, r`$6x(x + 3)$`],
        correctAnswer: 3,
        explanation: r`The terms share $6x$, and $18x \div 6x = 3$, so the result is $6x(x + 3)$. The choice $6x(x + 18)$ does not divide the second term. In $6(x^{2} + 3x)$ an $x$ is still shared inside, and in $3x(2x + 6)$ a $2$ is still shared inside.`,
      },
      {
        question: r`What is $4x^{2} - 28x$ in fully factored form?`,
        options: [r`$4x(x + 7)$`, r`$4x(x - 28)$`, r`$4x(x - 7)$`, r`$4(x^{2} - 7x)$`],
        correctAnswer: 2,
        explanation: r`Both terms share $4x$, and $-28x \div 4x = -7$, so the answer is $4x(x - 7)$. The choice with $+7$ drops the minus sign, and the one with $-28$ never divides by $4$. The choice $4(x^{2} - 7x)$ still has an $x$ shared inside.`,
      },
      {
        question: r`A stain covers one number: $7x^{2} + \square x = 7x(x + 2)$. What number is under the stain?`,
        options: [r`$2$`, r`$14$`, r`$9$`, r`$49$`],
        correctAnswer: 1,
        explanation: r`Multiply back: $7x \cdot x = 7x^{2}$ and $7x \cdot 2 = 14x$, so the hidden number is $14$. The answer $2$ forgets to multiply by $7$. The answer $9$ adds $7 + 2$, and $49$ multiplies $7$ by itself.`,
      },
      {
        question: r`A rug has an area of $2x^{2} + 16x$ square feet. One side is $2x$ feet long. How long is the other side?`,
        options: [r`$(x + 8)$ feet`, r`$(x + 16)$ feet`, r`$(x + 14)$ feet`, r`$(2x + 8)$ feet`],
        correctAnswer: 0,
        explanation: r`Pulling out $2x$ gives $2x(x + 8)$, so the other side is $(x + 8)$ feet. The number $16$ was not divided by $2$, and $14$ comes from subtracting $16 - 2$. The choice $(2x + 8)$ would multiply to $4x^{2} + 16x$.`,
      },
      {
        question: r`Pia factors $10x^{2} + 30x$ by writing one factor in front of $(x + 3)$. Which factor goes in front?`,
        options: [r`$5x$`, r`$10x$`, r`$30x$`, r`$10x^{2}$`],
        correctAnswer: 1,
        explanation: r`The terms share $10$ and one $x$, and $10x(x + 3)$ multiplies back to $10x^{2} + 30x$. Using $5x$ gives only $5x^{2} + 15x$, and $30x$ gives $30x^{2} + 90x$. Using $10x^{2}$ gives $10x^{3} + 30x^{2}$, which has an extra $x$ in each term.`,
      },
      {
        question: r`Both terms of $9x^{2} + 9x$ are divided by $9x$. Which is the correct factored form?`,
        options: [r`$9x(x + 0)$`, r`$9x(x + 9)$`, r`$9(x^{2} + 1)$`, r`$9x(x + 1)$`],
        correctAnswer: 3,
        explanation: r`Dividing $9x$ by itself leaves $1$, so the result is $9x(x + 1)$. Writing $0$ there would make the second term disappear when you multiply back. The choice with $+9$ gives $81x$ for the second term, and $9(x^{2} + 1)$ gives $9$ with no $x$.`,
      },
    ],
  },
  [r`What is the difference of squares pattern?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Use the difference of squares pattern on $x^{2} - 121$. What do you get?`,
        options: [r`$(x - 11)(x - 11)$`, r`$(x + 11)(x + 11)$`, r`$(x - 1)(x + 121)$`, r`$(x - 11)(x + 11)$`],
        correctAnswer: 3,
        explanation: r`Because $11 \cdot 11 = 121$, the pattern gives $(x - 11)(x + 11)$. Two minus signs or two plus signs make the last term $+121$ and leave a middle term. The product $(x - 1)(x + 121)$ leaves a middle term of $120x$.`,
      },
      {
        question: r`Jo multiplies $(x - 6)(x + 6)$. Which expression should she get?`,
        options: [r`$x^{2} - 36$`, r`$x^{2} + 36$`, r`$x^{2} - 12$`, r`$x^{2} - 12x$`],
        correctAnswer: 0,
        explanation: r`The terms $6x$ and $-6x$ cancel, and $-6 \cdot 6 = -36$, so she gets $x^{2} - 36$. The choice $x^{2} + 36$ loses the minus sign. The choices with $12$ add $6 + 6$ instead of multiplying $6 \cdot 6$.`,
      },
      {
        question: r`In the pattern $x^{2} - n^{2}$, a student gets $(x - 13)(x + 13)$. Which positive number is $n$?`,
        options: [r`$169$`, r`$26$`, r`$13$`, r`$7$`],
        correctAnswer: 2,
        explanation: r`The pattern is $(x - n)(x + n)$, so $n$ is the number in the parentheses, $13$. The number $169$ is $n^{2}$, not $n$. The number $26$ adds $13 + 13$, and $7$ is about half of $13$.`,
      },
      {
        question: r`A shortcut turns $15^{2} - 5^{2}$ into $(15 - 5)(15 + 5)$. What is the value?`,
        options: [r`$100$`, r`$200$`, r`$400$`, r`$30$`],
        correctAnswer: 1,
        explanation: r`The two factors are $10$ and $20$, and $10 \cdot 20 = 200$. This matches $225 - 25$. The answer $100$ squares $15 - 5$, $400$ squares $15 + 5$, and $30$ adds $10 + 20$ instead of multiplying.`,
      },
      {
        question: r`If $(x - 12)$ is one factor of $x^{2} - 144$, what is the matching factor?`,
        options: [r`$(x + 12)$`, r`$(x - 12)$`, r`$(x + 132)$`, r`$(x + 144)$`],
        correctAnswer: 0,
        explanation: r`The pattern always pairs a minus with a plus, so $(x - 12)$ goes with $(x + 12)$. Using $(x - 12)$ twice gives $x^{2} - 24x + 144$. The number $132$ comes from $144 - 12$, and $144$ still needs its square root taken.`,
      },
      {
        question: r`A baker has a square tray of brownies, $x$ by $x$ inches. She cuts out an $8$ by $8$ inch square, leaving $x^{2} - 64$ square inches. Which product equals the area left?`,
        options: [r`$(x - 8)(x - 8)$`, r`$(x + 8)(x + 8)$`, r`$(x - 4)(x + 16)$`, r`$(x - 8)(x + 8)$`],
        correctAnswer: 3,
        explanation: r`Since $64 = 8 \cdot 8$, the area left is $(x - 8)(x + 8)$. Using $(x - 8)(x - 8)$ or $(x + 8)(x + 8)$ gives $+64$ at the end. The product $(x - 4)(x + 16)$ ends in $-64$ but leaves a middle term of $12x$.`,
      },
    ],
  },
  [r`What does it mean that $3$ is a zero of $f(x)$?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A calculator shows that $f(5) = 0$ for a polynomial $f(x)$. Which expression must be a factor of $f(x)$?`,
        options: [r`$(x + 5)$`, r`$(x - 5)$`, r`$(5x - 1)$`, r`$(5x + 1)$`],
        correctAnswer: 1,
        explanation: r`Since $f(5) = 0$, the number $5$ is a zero, and a zero of $5$ comes from the factor $(x - 5)$. The factor $(x + 5)$ would go with a zero of $-5$. The factors $(5x - 1)$ and $(5x + 1)$ go with $\frac{1}{5}$ and $-\frac{1}{5}$.`,
      },
      {
        question: r`Nora puts $4$ into a polynomial $h(x)$ and the output is $6$. What does this show?`,
        options: [r`$4$ is not a zero of $h(x)$`, r`$4$ must be a zero of $h(x)$`, r`$6$ must be a zero of $h(x)$`, r`$(x - 4)$ is a factor of $h(x)$`],
        correctAnswer: 0,
        explanation: r`A zero has to give an output of $0$. Here $h(4) = 6$, so $4$ is not a zero, and that also means $(x - 4)$ is not a factor. The number $6$ is an output, and it tells us nothing about what happens when $6$ is put in.`,
      },
    ],
  },
  [r`How do you check that you factored correctly?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Zoe's factored answer is $2x(x + 9)$. She multiplies it back out to check. If she is right, which expression did she start with?`,
        options: [r`$2x^{2} + 9x$`, r`$2x^{2} + 18x$`, r`$2x^{2} + 18$`, r`$2x^{2} + 11x$`],
        correctAnswer: 1,
        explanation: r`Multiply $2x$ by each term: $2x \cdot x = 2x^{2}$ and $2x \cdot 9 = 18x$, which gives $2x^{2} + 18x$. The choice with $9x$ forgets to multiply $9$ by $2$, and the choice with $18$ drops the $x$. The choice with $11x$ adds $2 + 9$.`,
      },
      {
        question: r`Jon factored $x^{2} + 2x - 15$ and has one minute left to test his answer. Which plan works?`,
        options: [r`Add his factors and compare with the original`, r`Check only that the numbers multiply to $-15$`, r`Multiply his factors and compare with the original`, r`Check only that both factors start with an $x$`],
        correctAnswer: 2,
        explanation: r`Factoring is undone by multiplying, so multiplying back should give $x^{2} + 2x - 15$ exactly. Adding the factors does not undo factoring. Checking only the last number would accept $(x + 3)(x - 5)$, which has the wrong middle term, and many wrong answers have factors that start with $x$.`,
      },
    ],
  },
  [r`What are the zeros of $f(x) = (x - 2)(x + 6)$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A function is written as $g(x) = (x + 3)(x + 9)$. Which two numbers are its zeros?`,
        options: [r`$x = -3$ and $x = -9$`, r`$x = 3$ and $x = 9$`, r`$x = -3$ and $x = 9$`, r`$x = 3$ and $x = -9$`],
        correctAnswer: 0,
        explanation: r`The factor $x + 3$ is zero at $x = -3$, and $x + 9$ is zero at $x = -9$. The answer $3$ and $9$ reads the numbers without flipping the signs. The mixed choices flip only one of them.`,
      },
      {
        question: r`What are the zeros of the function $f(x) = x(x - 7)$?`,
        options: [r`$x = 0$ and $x = -7$`, r`$x = 1$ and $x = 7$`, r`$x = 7$ and $x = -7$`, r`$x = 0$ and $x = 7$`],
        correctAnswer: 3,
        explanation: r`The factor $x$ equals zero at $x = 0$, and $x - 7$ equals zero at $x = 7$. The choice with $0$ and $-7$ forgets to flip the sign. The choice with $1$ misreads the factor $x$, and $-7$ fails because $-7 \cdot (-14) = 98$.`,
      },
      {
        question: r`A function has zeros at $x = 4$ and $x = -5$. Which function could it be?`,
        options: [r`$f(x) = (x + 4)(x - 5)$`, r`$f(x) = (x + 4)(x + 5)$`, r`$f(x) = (x - 4)(x - 5)$`, r`$f(x) = (x - 4)(x + 5)$`],
        correctAnswer: 3,
        explanation: r`A zero of $4$ comes from $(x - 4)$, and a zero of $-5$ comes from $(x + 5)$. The function $(x + 4)(x - 5)$ has zeros of $-4$ and $5$, which are both flipped. The other two each have one zero with the wrong sign.`,
      },
      {
        question: r`Putting $x = 10$ into $f(x) = (x - 10)(x + 2)$ gives an output of $0$. Which other input also gives $0$?`,
        options: [r`$x = 2$`, r`$x = -2$`, r`$x = -10$`, r`$x = 0$`],
        correctAnswer: 1,
        explanation: r`The other factor is $x + 2$, and $x + 2 = 0$ gives $x = -2$. The answer $x = 2$ keeps the plus sign. The answer $x = -10$ comes from flipping the first zero, and $x = 0$ gives $-10 \cdot 2 = -20$, not $0$.`,
      },
      {
        question: r`Find both zeros of $p(x) = (x + 4)(x - 6)$. Which one is larger?`,
        options: [r`$x = 4$`, r`$x = 6$`, r`$x = -4$`, r`$x = -6$`],
        correctAnswer: 1,
        explanation: r`The zeros are $x = -4$ and $x = 6$, and $6$ is the larger one. The number $-4$ is a zero, but it is the smaller one. The numbers $4$ and $-6$ come from copying the signs inside the parentheses.`,
      },
      {
        question: r`A lemonade stand makes a profit of zero when $(n - 20)(n - 50) = 0$, where $n$ is the number of cups sold. Which numbers of cups give zero profit?`,
        options: [r`$0$ and $70$ cups`, r`$20$ and $30$ cups`, r`$20$ and $50$ cups`, r`$30$ and $70$ cups`],
        correctAnswer: 2,
        explanation: r`Setting each factor equal to zero gives $n = 20$ and $n = 50$. The number $70$ adds $20 + 50$, and $30$ subtracts $50 - 20$. Selling $0$ cups gives $(-20)(-50) = 1{,}000$, which is not zero.`,
      },
    ],
  },
}
