import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-polynomials-factoring-core-skills`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What is the leading coefficient of a polynomial?`]: {
    question: r`Rosa writes the terms of a polynomial out of order: $6x + 4x^{5} - 9$. Which number is its leading coefficient?`,
    options: [r`$6$`, r`$4$`, r`$5$`, r`$-9$`],
    correctAnswer: 1,
    explanation: r`The largest exponent is $5$, and the number on that term is $4$. The number $6$ is written first, but its term has an exponent of only $1$. The number $5$ is the exponent itself, and $-9$ is the term with no $x$.`,
  },
  [r`What is the degree of a polynomial?`]: {
    question: r`The terms of $5x + 2x^{6} - 3x^{4}$ are not in order. What is the degree of this polynomial?`,
    options: [r`$5$`, r`$2$`, r`$6$`, r`$11$`],
    correctAnswer: 2,
    explanation: r`The degree is the largest exponent on $x$, and the exponents here are $1$, $6$ and $4$, so the degree is $6$. The number $5$ is the first coefficient, and $2$ is the coefficient on the largest term. The number $11$ adds all three exponents.`,
  },
  [r`What is the greatest common factor, and when do you use it?`]: {
    question: r`What is the greatest common factor of $6x^{3}$ and $9x^{2}$?`,
    options: [r`$3x^{3}$`, r`$18x^{3}$`, r`$3x$`, r`$3x^{2}$`],
    correctAnswer: 3,
    explanation: r`The biggest number that goes into $6$ and $9$ is $3$, and both terms share $x^{2}$, so the answer is $3x^{2}$. The term $9x^{2}$ does not have three $x$'s, so $x^{3}$ is too many. The factor $3x$ is shared but is not the greatest, and $18x^{3}$ is a multiple, not a factor.`,
  },
  [r`Factor $5x^{2} + 20x$ completely.`]: {
    question: r`Pull out everything the terms of $3x^{2} + 15x$ share. Which result is fully factored?`,
    options: [r`$3x(x + 5)$`, r`$3x(x + 15)$`, r`$3(x^{2} + 5x)$`, r`$x(3x + 15)$`],
    correctAnswer: 0,
    explanation: r`Both terms share $3$ and $x$, so pull out $3x$ to get $3x(x + 5)$. The choice $3x(x + 15)$ forgets to divide $15$ by $3$. The choices $3(x^{2} + 5x)$ and $x(3x + 15)$ are equal to the original, but each still has a common factor left inside.`,
  },
  [r`What is the difference of squares pattern?`]: {
    question: r`Which product gives exactly $x^{2} - 4$ when you multiply it out?`,
    options: [r`$(x - 2)(x - 2)$`, r`$(x - 4)(x + 4)$`, r`$(x - 2)(x + 2)$`, r`$(x - 1)(x + 4)$`],
    correctAnswer: 2,
    explanation: r`Since $4 = 2 \cdot 2$, the pattern gives $(x - 2)(x + 2)$. The product $(x - 2)(x - 2)$ is $x^{2} - 4x + 4$, and $(x - 4)(x + 4)$ is $x^{2} - 16$. The product $(x - 1)(x + 4)$ ends in $-4$ but leaves a middle term of $3x$.`,
  },
  [r`What does it mean that $3$ is a zero of $f(x)$?`]: {
    question: r`The number $7$ is a zero of $g(x)$. Which statement must be true?`,
    options: [r`$g(0) = 7$`, r`$g(7) = 0$`, r`$g(7) = 7$`, r`$g(-7) = 0$`],
    correctAnswer: 1,
    explanation: r`A zero is an input that makes the output zero, so putting in $7$ gives $g(7) = 0$. The statement $g(0) = 7$ swaps the input and the output. The statement $g(7) = 7$ gives the wrong output, and $g(-7) = 0$ would be about $-7$, which we know nothing about.`,
  },
  [r`How do you check that you factored correctly?`]: {
    question: r`Eli factors $x^{2} + 7x + 12$ as $(x + 2)(x + 6)$. He multiplies back and gets $x^{2} + 8x + 12$. What does this tell him?`,
    options: [r`His factors are wrong, since the middle terms differ`, r`His factors are right, since the last terms match`, r`His factors are right, since the first terms match`, r`His factors are wrong, since the last terms differ`],
    correctAnswer: 0,
    explanation: r`Multiplying back must give the whole original, and $8x$ is not $7x$, so the factors are wrong. The correct factors are $(x + 3)(x + 4)$. Matching only the first or last term is not enough, and the last terms do match here, so they are not the problem.`,
  },
  [r`What are the zeros of $f(x) = (x - 2)(x + 6)$?`]: {
    question: r`Kai sets each factor of $f(x) = (x - 1)(x + 8)$ equal to zero. Which zeros does he find?`,
    options: [r`$x = -1$ and $x = 8$`, r`$x = 1$ and $x = 8$`, r`$x = -1$ and $x = -8$`, r`$x = 1$ and $x = -8$`],
    correctAnswer: 3,
    explanation: r`Setting $x - 1 = 0$ gives $x = 1$, and setting $x + 8 = 0$ gives $x = -8$. The answer $-1$ and $8$ copies the signs from the parentheses. The other two choices get only one of the signs right.`,
  },
}
