import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-polynomial-operations-factoring`: one per card, keyed by the
 * card's exact front text. Moved here with the cards when the topic was cut
 * (scripts/flashcard-checks/move-checks.ts).
 */
export const checks: Record<string, CardCheck> = {
  ["To factor $x^{2} + bx + c$, what two numbers are you looking for?"]: {
    question: "To factor $x^{2} - 2x - 15$, which two numbers do you need?",
    options: ["$-3$ and $5$", "$3$ and $-5$", "$-3$ and $-5$", "$3$ and $5$"],
    correctAnswer: 1,
    explanation: "The numbers must multiply to $-15$ and add to $-2$: $3 \\cdot (-5) = -15$ and $3 + (-5) = -2$. The pair $-3$ and $5$ multiplies correctly but adds to $+2$. The pairs with matching signs multiply to $+15$, not $-15$.",
  },
  ["How do you factor $ax^{2} + bx + c$ when $a$ is not $1$?"]: {
    question: "Splitting the middle term of $3x^{2} + 10x + 8$ and then grouping gives which product of binomials?",
    options: ["$(3x + 2)(x + 4)$", "$(3x + 4)(x + 2)$", "$(3x + 8)(x + 1)$", "$(3x + 1)(x + 8)$"],
    correctAnswer: 1,
    explanation: "Here $ac = 24$, and $4$ and $6$ multiply to $24$ and add to $10$: $3x^{2} + 4x + 6x + 8 = x(3x + 4) + 2(3x + 4) = (3x + 4)(x + 2)$. The other products all start with $3x^{2}$ and end with $8$, but their middle terms are $14x$, $11x$ and $25x$.",
  },
  ["How does a difference of squares, $a^{2} - b^{2}$, factor?"]: {
    question: "The expression $9x^{2} - 16$ is a difference of squares. Which product of binomials is equal to it?",
    options: ["$(3x + 4)(3x - 4)$", "$(3x - 4)(3x - 4)$", "$(9x + 4)(9x - 4)$", "$(3x + 16)(3x - 16)$"],
    correctAnswer: 0,
    explanation: "$9x^{2} = (3x)^{2}$ and $16 = 4^{2}$, so the difference of squares factors as $(3x + 4)(3x - 4)$. Using $(3x - 4)$ twice gives a middle term $-24x$ and a constant of $+16$. The other two forget to take the square root of $9$ or of $16$.",
  },
  ["How do you recognize and factor a perfect square trinomial?"]: {
    question: "Which expression is a perfect square trinomial?",
    options: ["$4x^{2} + 6x + 9$", "$4x^{2} + 12x - 9$", "$4x^{2} + 12x + 9$", "$4x^{2} + 13x + 9$"],
    correctAnswer: 2,
    explanation: "The roots of the first and last terms are $2x$ and $3$, and twice their product is $12x$, so $4x^{2} + 12x + 9 = (2x + 3)^{2}$. A middle term of $6x$ is the product without the doubling. A last term of $-9$ is not a square, and $13x$ is not twice the product.",
  },
}
