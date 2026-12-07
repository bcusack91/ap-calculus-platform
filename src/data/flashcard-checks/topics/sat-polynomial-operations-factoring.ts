import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-polynomial-operations-factoring`: one per card, keyed by the
 * card's exact front text. Moved here with the cards when the topic was cut
 * (scripts/flashcard-checks/move-checks.ts).
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What should you always do FIRST when factoring?`]: {
    question: r`The first step in factoring $8x^{4} - 12x^{3} + 20x^{2}$ is to pull out its greatest common factor. Which expression shows that step done correctly?`,
    options: [r`$2x^{2}(4x^{2} - 6x + 10)$`, r`$4x(2x^{3} - 3x^{2} + 5x)$`, r`$4x^{2}(2x^{2} - 3x + 20)$`, r`$4x^{2}(2x^{2} - 3x + 5)$`],
    correctAnswer: 3,
    explanation: r`The largest number dividing $8$, $12$ and $20$ is $4$, and the lowest power of $x$ is $x^{2}$, so the greatest common factor is $4x^{2}$ and the result is $4x^{2}(2x^{2} - 3x + 5)$. Pulling out only $2x^{2}$ or only $4x$ leaves a common factor inside the parentheses. The version ending in $20$ did not divide the last term by $4$.`,
  },
  [r`What is the difference of squares formula?`]: {
    question: r`For two numbers $x$ and $y$, $x^{2} - y^{2} = 48$ and $x - y = 4$. What is the value of $x + y$?`,
    options: [r`$12$`, r`$44$`, r`$52$`, r`$192$`],
    correctAnswer: 0,
    explanation: r`Because $x^{2} - y^{2} = (x + y)(x - y)$, we have $48 = (x + y)(4)$, so $x + y = 12$. $44$ subtracts $4$ from $48$ and $52$ adds it, treating the factors as if they were added. $192$ multiplies $48$ by $4$ when the step needed is division.`,
  },
  [r`What is the sum of cubes formula?`]: {
    question: r`Which expression is equivalent to $27x^{3} + 1$ for all values of $x$?`,
    options: [r`$(3x + 1)(9x^{2} + 3x + 1)$`, r`$(3x + 1)(3x^{2} - 3x + 1)$`, r`$(3x + 1)(9x^{2} - 3x + 1)$`, r`$(3x + 1)(9x^{2} - 6x + 1)$`],
    correctAnswer: 2,
    explanation: r`With $a = 3x$ and $b = 1$, $a^{3} + b^{3} = (a + b)(a^{2} - ab + b^{2}) = (3x + 1)(9x^{2} - 3x + 1)$. A middle term of $+3x$ has the wrong sign (the second factor takes the opposite sign). $3x^{2}$ forgets to square the $3$, and $-6x$ uses the middle term of a squared binomial, $2ab$, where the formula has $ab$.`,
  },
  [r`How do you multiply $(x + a)^3$?`]: {
    question: r`When $(x + 4)^{3}$ is expanded and written in standard form, what is the coefficient of the $x$ term?`,
    options: [r`$12$`, r`$16$`, r`$64$`, r`$48$`],
    correctAnswer: 3,
    explanation: r`$(x + a)^{3} = x^{3} + 3ax^{2} + 3a^{2}x + a^{3}$, so the $x$ term is $3(4^{2})x = 48x$. $12$ is $3a$, the coefficient of $x^{2}$. $16$ is $a^{2}$ without the $3$ from the pattern $1, 3, 3, 1$, and $64$ is the constant term $a^{3}$.`,
  },
  [r`SAT Trap: What is $(a + b)^2$?`]: {
    question: r`For all values of $x$ and $y$, $(3x - 4y)^{2} = 9x^{2} + kxy + 16y^{2}$, where $k$ is a constant. What is the value of $k$?`,
    options: [r`$-12$`, r`$-24$`, r`$12$`, r`$24$`],
    correctAnswer: 1,
    explanation: r`The middle term of $(a - b)^{2}$ is $-2ab$, so here it is $-2(3x)(4y) = -24xy$ and $k = -24$. $-12$ is the product $(3)(4)$ without the doubling. $24$ and $12$ drop the negative sign that comes from the subtraction inside the parentheses.`,
  },
  [r`What does FOIL stand for?`]: {
    question: r`A student multiplies $(3x - 2)(x + 5)$ using FOIL. Which pair gives the Outer product and the Inner product, in that order?`,
    options: [r`$15x$ and $-2x$`, r`$3x^{2}$ and $-10$`, r`$15x$ and $2x$`, r`$5x$ and $-2x$`],
    correctAnswer: 0,
    explanation: r`The outer terms are $3x$ and $5$, giving $15x$; the inner terms are $-2$ and $x$, giving $-2x$. $3x^{2}$ and $-10$ are the First and Last products. $2x$ drops the negative sign on the $2$, and $5x$ leaves out the coefficient $3$ of the outer term.`,
  },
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
  [r`What is the degree of the product of two polynomials, and what is its leading term?`]: {
    question: r`When $(4x^{3} - x + 2)(-2x^{4} + 5x)$ is multiplied out and written in standard form, what is the first term?`,
    options: [r`$-8x^{12}$`, r`$2x^{7}$`, r`$2x^{12}$`, r`$-8x^{7}$`],
    correctAnswer: 3,
    explanation: r`The leading terms multiply: $(4x^{3})(-2x^{4}) = -8x^{7}$, because the coefficients multiply and the degrees add. An exponent of $12$ multiplies the degrees $3$ and $4$ when they should be added. A coefficient of $2$ adds $4$ and $-2$ when they should be multiplied.`,
  },
  [r`How do you factor a four-term polynomial such as $x^{3} + 2x^{2} + 3x + 6$?`]: {
    question: r`Grouping the terms of $x^{3} - 4x^{2} - 3x + 12$ in pairs leads to which factored form?`,
    options: [r`$(x^{2} + 3)(x - 4)$`, r`$(x^{2} - 3)(x + 4)$`, r`$(x^{2} - 3)(x - 4)$`, r`$(x^{2} - 4)(x - 3)$`],
    correctAnswer: 2,
    explanation: r`$x^{2}(x - 4) - 3(x - 4) = (x^{2} - 3)(x - 4)$: a $-3$ must be factored from the second pair so that both binomials are $(x - 4)$. $(x^{2} + 3)(x - 4)$ factors out $+3$ and gets $+3x - 12$ for the last two terms. $(x^{2} - 3)(x + 4)$ gives $+4x^{2}$, and $(x^{2} - 4)(x - 3)$ swaps the $3$ and the $4$, giving $-3x^{2} - 4x$.`,
  },
  [r`How do you factor a disguised quadratic such as $x^{4} - 5x^{2} + 4$?`]: {
    question: r`Which is the completely factored form, with integer coefficients, of $x^{4} - 13x^{2} + 36$?`,
    options: [r`$(x^{2} - 4)(x^{2} - 9)$`, r`$(x - 4)(x + 4)(x - 9)(x + 9)$`, r`$(x - 1)(x + 1)(x - 6)(x + 6)$`, r`$(x - 2)(x + 2)(x - 3)(x + 3)$`],
    correctAnswer: 3,
    explanation: r`With $u = x^{2}$: $u^{2} - 13u + 36 = (u - 4)(u - 9)$, so the expression is $(x^{2} - 4)(x^{2} - 9)$, and each difference of squares factors again to give $(x - 2)(x + 2)(x - 3)(x + 3)$. Stopping at $(x^{2} - 4)(x^{2} - 9)$ is not completely factored. The factors with $4$ and $9$ treat the values of $u$ as values of $x$, and the factors with $1$ and $6$ multiply to $x^{4} - 37x^{2} + 36$.`,
  },
}
