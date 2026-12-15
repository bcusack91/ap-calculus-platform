import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-quadratic-equations-core-skills`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What does it mean to factor an expression?`]: {
    question: r`Mia starts with $x^{2} + 7x + 10$. Which line shows it in factored form?`,
    options: [r`$x(x + 7) + 10$`, r`$(x + 2)(x + 5)$`, r`$(x^{2} + 7x) + 10$`, r`$x^{2} + 2x + 5x + 10$`],
    correctAnswer: 1,
    explanation: r`Factored form is one multiplication, and $(x + 2)(x + 5)$ is two parentheses multiplied together. The lines $x(x + 7) + 10$, $(x^{2} + 7x) + 10$ and $x^{2} + 2x + 5x + 10$ all equal the same expression, but each one still ends by adding $10$.`,
  },
  [r`For $x^{2} + 5x + 6$, what two numbers are you looking for?`]: {
    question: r`Tom is factoring $x^{2} + 8x + 15$. Which pair of numbers should he use?`,
    options: [r`$3$ and $5$`, r`$1$ and $15$`, r`$4$ and $4$`, r`$2$ and $6$`],
    correctAnswer: 0,
    explanation: r`The pair must multiply to $15$ and add to $8$: $3 \cdot 5 = 15$ and $3 + 5 = 8$. The pair $1$ and $15$ multiplies to $15$ but adds to $16$. The pairs $4$ and $4$, and $2$ and $6$, add to $8$ but do not multiply to $15$.`,
  },
  [r`What is the zero product rule?`]: {
    question: r`Sam has the equation $(x + 2)(x + 9) = 0$. Which line can he write next?`,
    options: [r`$x + 2 = 9$ or $x + 9 = 2$`, r`$x + 2 = 1$ or $x + 9 = 1$`, r`$x + 2 = 0$ or $x + 9 = 0$`, r`$x + 2 = x + 9$, so $2 = 9$`],
    correctAnswer: 2,
    explanation: r`The product is zero, so one of the factors has to be zero: $x + 2 = 0$ or $x + 9 = 0$. Setting the factors equal to $9$ and $2$, or to $1$, does not make the product zero. Nothing in the equation says the two factors are equal to each other.`,
  },
  [r`The factor $(x - 4)$ gives which solution?`]: {
    question: r`Kim sets the factor $(x - 9)$ equal to zero. What does she get for $x$?`,
    options: [r`$x = -9$`, r`$x = 0$`, r`$x = 10$`, r`$x = 9$`],
    correctAnswer: 3,
    explanation: r`Solving $x - 9 = 0$ means adding $9$ to both sides, so $x = 9$. The answer $x = -9$ copies the sign from inside the parentheses. The answer $x = 0$ makes the factor $-9$, and $x = 10$ makes the factor $1$ instead of $0$.`,
  },
  [r`What is a zero of an equation?`]: {
    question: r`Try each number in $x^{2} - 6x + 8 = 0$. Which one is a zero of the equation?`,
    options: [r`$2$`, r`$0$`, r`$6$`, r`$8$`],
    correctAnswer: 0,
    explanation: r`A zero makes the equation true, and $2$ does: $4 - 12 + 8 = 0$. Putting in $0$ or $6$ gives $8$, and putting in $8$ gives $64 - 48 + 8 = 24$. The numbers $6$ and $8$ appear in the equation, but that does not make them zeros.`,
  },
  [r`How do you factor $x^{2} - 49$?`]: {
    question: r`Which product is equal to $x^{2} - 81$?`,
    options: [r`$(x - 9)(x - 9)$`, r`$(x + 9)(x + 9)$`, r`$(x - 9)(x + 9)$`, r`$(x - 1)(x + 81)$`],
    correctAnswer: 2,
    explanation: r`Since $81 = 9 \cdot 9$, the pattern gives $(x - 9)(x + 9)$, and the middle terms $9x$ and $-9x$ cancel. Using $(x - 9)(x - 9)$ or $(x + 9)(x + 9)$ leaves a middle term and ends in $+81$. The product $(x - 1)(x + 81)$ leaves a middle term of $80x$.`,
  },
  [r`How do you solve $x^{2} - 5x = 0$?`]: {
    question: r`What are all the solutions of $x^{2} - 8x = 0$?`,
    options: [r`Only $x = 8$`, r`$x = 0$ or $x = -8$`, r`$x = 8$ or $x = -8$`, r`$x = 0$ or $x = 8$`],
    correctAnswer: 3,
    explanation: r`Factor out $x$ to get $x(x - 8) = 0$, so $x = 0$ or $x = 8$. Writing only $x = 8$ comes from dividing by $x$, which loses the zero. The choice with $0$ and $-8$ gets the sign wrong, and $8$ or $-8$ treats the equation like $x^{2} = 64$.`,
  },
  [r`How do you solve $x^{2} = 36$?`]: {
    question: r`What are all the solutions of $x^{2} = 64$?`,
    options: [r`Only $x = 8$`, r`$x = 8$ or $x = -8$`, r`$x = 32$ or $x = -32$`, r`$x = 4$ or $x = -4$`],
    correctAnswer: 1,
    explanation: r`Both $8 \cdot 8$ and $(-8) \cdot (-8)$ equal $64$, so there are two solutions. Writing only $x = 8$ forgets the negative one. The answers with $32$ divide $64$ by $2$, and $4$ is wrong because $4 \cdot 4$ is only $16$.`,
  },
}
