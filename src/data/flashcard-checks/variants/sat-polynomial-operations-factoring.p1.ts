import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for `sat-polynomial-operations-factoring`, keyed by the card's exact front
 * text. Moved here with the cards when the topic was cut
 * (scripts/flashcard-checks/move-checks.ts).
 */
export const variants: Record<string, CardCheckVariants> = {
  ["To factor $x^{2} + bx + c$, what two numbers are you looking for?"]: {
    kind: "calc",
    more: [
      {
        question: "Factoring, what are the solutions of $x^{2} + 9x + 14 = 0$?",
        options: ["$x = 2$ or $x = 7$", "$x = -2$ or $x = 7$", "$x = -2$ or $x = -7$", "$x = -1$ or $x = -14$"],
        correctAnswer: 2,
        explanation: "The numbers $2$ and $7$ multiply to $14$ and add to $9$, so $(x + 2)(x + 7) = 0$ and $x = -2$ or $x = -7$. Giving $2$ and $7$ forgets that the signs flip when each factor is set to zero, mixed signs would multiply to $-14$, and $1$ and $14$ multiply to $14$ but add to $15$.",
      },
      {
        question: "The expression $x^{2} - 11x + 24$ factors as $(x - p)(x - q)$ with $p > q$. What is $p - q$?",
        options: ["$11$", "$2$", "$10$", "$5$"],
        correctAnswer: 3,
        explanation: "The numbers must multiply to $24$ and add to $11$: they are $8$ and $3$, so $p - q = 5$. The value $11$ is their sum, $2$ comes from the pair $6$ and $4$, which adds to $10$, and $10$ comes from the pair $12$ and $2$, which adds to $14$.",
      },
      {
        question: "A rectangle has an area of $x^{2} + 3x - 28$ square units and a width of $x - 4$ units. Which expression is its length?",
        options: ["$x - 7$", "$x + 3$", "$x - 24$", "$x + 7$"],
        correctAnswer: 3,
        explanation: "The two numbers must multiply to $-28$ and add to $3$: they are $-4$ and $7$, so the area is $(x - 4)(x + 7)$ and the length is $x + 7$. With $x - 7$ the product would be $x^{2} - 11x + 28$, $x + 3$ just copies the middle coefficient, and $x - 24$ subtracts where it should divide.",
      },
      {
        question: "The expression $x^{2} + 8x + c$ factors as $(x + 2)(x + m)$. What number is $c$?",
        options: ["$12$", "$16$", "$10$", "$6$"],
        correctAnswer: 0,
        explanation: "The two numbers add to $8$, so $2 + m = 8$ and $m = 6$. They multiply to $c$, so $c = 2 \\times 6 = 12$. The value $16$ multiplies $2$ by $8$, $10$ adds $2$ and $8$, and $6$ is $m$, not $c$.",
      },
      {
        question: "A student factors $x^{2} - 7x - 18$ as $(x - 9)(x + 2)$ and then says the solutions of $x^{2} - 7x - 18 = 0$ are $x = -9$ and $x = 2$. Which statement is true?",
        options: ["The factoring is right, and so are both of the solutions", "The factoring is right, but the solutions are $9$ and $-2$", "The factoring is wrong: it should be $(x + 9)(x - 2)$", "The factoring is wrong: it should be $(x - 6)(x - 3)$"],
        correctAnswer: 1,
        explanation: "$-9$ and $2$ multiply to $-18$ and add to $-7$, so $(x - 9)(x + 2)$ is correct. Setting each factor to zero flips the signs: $x = 9$ or $x = -2$. The product $(x + 9)(x - 2)$ has middle term $+7x$, and $(x - 6)(x - 3)$ has constant $+18$.",
      },
      {
        question: "To factor $x^{2} + bx + 20$, a student correctly uses the numbers $-4$ and $-5$. What number is $b$?",
        options: ["$9$", "$-1$", "$-9$", "$1$"],
        correctAnswer: 2,
        explanation: "The two numbers add to $b$, so $b = -4 + (-5) = -9$, and they multiply to $20$ as required. The value $9$ drops the signs, and $-1$ or $1$ comes from subtracting the numbers instead of adding them.",
      },
    ],
  },
  ["How do you factor $ax^{2} + bx + c$ when $a$ is not $1$?"]: {
    kind: "calc",
    more: [
      {
        question: "To factor $6x^{2} + 11x + 4$ by splitting the middle term, which two numbers replace the $11$?",
        options: ["$4$ and $7$", "$2$ and $12$", "$3$ and $8$", "$5$ and $6$"],
        correctAnswer: 2,
        explanation: "$ac = 24$, and the numbers must multiply to $24$ and add to $11$: $3$ and $8$. The pairs $4$ and $7$ and $5$ and $6$ add to $11$ but multiply to $28$ and $30$, and $2$ and $12$ multiply to $24$ but add to $14$.",
      },
      {
        question: "Which product of binomials is equal to $2x^{2} - 5x - 12$?",
        options: ["$(2x - 3)(x + 4)$", "$(2x - 4)(x + 3)$", "$(2x + 4)(x - 3)$", "$(2x + 3)(x - 4)$"],
        correctAnswer: 3,
        explanation: "$ac = -24$, and $-8$ and $3$ multiply to $-24$ and add to $-5$: $2x^{2} - 8x + 3x - 12 = 2x(x - 4) + 3(x - 4) = (2x + 3)(x - 4)$. Swapping the signs gives a middle term of $+5x$, and the other two products have middle terms $+2x$ and $-2x$.",
      },
      {
        question: "Factoring by grouping, what are the solutions of $3x^{2} - 7x + 2 = 0$?",
        options: ["$x = \\frac{1}{3}$ or $x = 2$", "$x = -\\frac{1}{3}$ or $x = -2$", "$x = 1$ or $x = 6$", "$x = \\frac{1}{2}$ or $x = 3$"],
        correctAnswer: 0,
        explanation: "$ac = 6$, and $-1$ and $-6$ add to $-7$: $3x^{2} - 6x - x + 2 = 3x(x - 2) - (x - 2) = (3x - 1)(x - 2)$, so $x = \\frac{1}{3}$ or $x = 2$. The negative pair forgets the sign flip, $1$ and $6$ are the splitting numbers rather than solutions, and $\\frac{1}{2}$ and $3$ come from swapping $a$ and $c$.",
      },
      {
        question: "The expression $5x^{2} + 13x - 6$ factors as $(5x - 2)(x + k)$. What number is $k$?",
        options: ["$-3$", "$3$", "$15$", "$-2$"],
        correctAnswer: 1,
        explanation: "$ac = -30$, and $15$ and $-2$ add to $13$: $5x^{2} + 15x - 2x - 6 = 5x(x + 3) - 2(x + 3) = (5x - 2)(x + 3)$, so $k = 3$. With $k = -3$ the constant would be $+6$, and $15$ and $-2$ are the numbers that split the middle term, not the constant in the factor.",
      },
      {
        question: "To factor $6x^{2} + x - 2$, the middle term is split to give $6x^{2} - 3x + 4x - 2$. Which line correctly comes next?",
        options: ["$3x(2x - 1) + 2(2x - 1)$", "$3x(2x - 1) + 2(2x + 1)$", "$3x(2x + 1) - 2(2x + 1)$", "$6x(x - 3) + 2(2x - 1)$"],
        correctAnswer: 0,
        explanation: "Group in pairs: $6x^{2} - 3x = 3x(2x - 1)$ and $4x - 2 = 2(2x - 1)$, so the shared binomial is $(2x - 1)$ and the result is $(3x + 2)(2x - 1)$. The line with $2(2x + 1)$ expands to $4x + 2$, the line with $(2x + 1)$ twice expands to $6x^{2} - x - 2$, and $6x(x - 3)$ expands to $6x^{2} - 18x$.",
      },
      {
        question: "The side length $s$ of a tile, in centimeters, satisfies $2s^{2} + 3s - 20 = 0$. Factoring, what is the side length?",
        options: ["$4$", "$5$", "$2.5$", "$8$"],
        correctAnswer: 2,
        explanation: "$ac = -40$, and $8$ and $-5$ add to $3$: $2s^{2} + 8s - 5s - 20 = 2s(s + 4) - 5(s + 4) = (2s - 5)(s + 4)$. The solutions are $\\frac{5}{2} = 2.5$ and $-4$, and a length is positive. The value $4$ forgets the sign flip, $5$ forgets to divide by $2$, and $8$ is a splitting number.",
      },
    ],
  },
  ["How does a difference of squares, $a^{2} - b^{2}$, factor?"]: {
    kind: "calc",
    more: [
      {
        question: "Factoring, which list gives every solution of $25x^{2} - 49 = 0$?",
        options: ["$x = \\frac{5}{7}$ or $x = -\\frac{5}{7}$", "$x = \\frac{7}{5}$ or $x = -\\frac{7}{5}$", "$x = \\frac{49}{25}$ or $x = -\\frac{49}{25}$", "$x = \\frac{7}{5}$ or $x = \\frac{5}{7}$"],
        correctAnswer: 1,
        explanation: "$25x^{2} - 49 = (5x + 7)(5x - 7)$, so $5x = -7$ or $5x = 7$, giving $x = \\pm\\frac{7}{5}$. The fraction $\\frac{5}{7}$ is upside down, and $\\frac{49}{25}$ forgets to take the square roots of $49$ and $25$.",
      },
      {
        question: "Without a calculator, what is the value of $52^{2} - 48^{2}$?",
        options: ["$16$", "$100$", "$400$", "$4$"],
        correctAnswer: 2,
        explanation: "$52^{2} - 48^{2} = (52 + 48)(52 - 48) = 100 \\times 4 = 400$. The value $16$ squares the difference, which is $(52 - 48)^{2}$ and a different expression, while $100$ and $4$ are each only one of the two factors.",
      },
      {
        question: "If $x^{2} - y^{2} = 48$ and $x - y = 4$, what is the value of $x + y$?",
        options: ["$12$", "$44$", "$192$", "$52$"],
        correctAnswer: 0,
        explanation: "$x^{2} - y^{2} = (x + y)(x - y)$, so $48 = (x + y)(4)$ and $x + y = 12$. The value $44$ subtracts $4$ from $48$, $192$ multiplies them, and $52$ adds them, when the factored form calls for division.",
      },
      {
        question: "Which expression is equal to $(2x + 9)(2x - 9)$?",
        options: ["$4x^{2} + 81$", "$2x^{2} - 81$", "$4x^{2} - 18$", "$4x^{2} - 81$"],
        correctAnswer: 3,
        explanation: "$(a + b)(a - b) = a^{2} - b^{2}$ with $a = 2x$ and $b = 9$: $(2x)^{2} - 9^{2} = 4x^{2} - 81$. A sum of squares cannot come from this product, $2x^{2}$ forgets to square the $2$, and $18$ doubles the $9$ instead of squaring it.",
      },
      {
        question: "Which expression is $3x^{2} - 75$ factored completely?",
        options: ["$3(x - 5)(x - 5)$", "$3(x + 25)(x - 25)$", "$3(x + 5)(x - 5)$", "$(3x + 5)(3x - 5)$"],
        correctAnswer: 2,
        explanation: "Take out the common factor first: $3(x^{2} - 25) = 3(x + 5)(x - 5)$. Two factors of $(x - 5)$ give a middle term and $+25$, using $25$ forgets the square root, and $(3x + 5)(3x - 5)$ equals $9x^{2} - 25$.",
      },
      {
        question: "Treating $(x + 3)^{2} - 16$ as a difference of squares, which product is equal to it?",
        options: ["$(x - 7)(x + 1)$", "$(x + 7)(x - 1)$", "$(x + 19)(x - 13)$", "$(x + 7)(x + 1)$"],
        correctAnswer: 1,
        explanation: "With $a = x + 3$ and $b = 4$: $(x + 3 + 4)(x + 3 - 4) = (x + 7)(x - 1)$, which expands to $x^{2} + 6x - 7$. Reversing the signs gives $x^{2} - 6x - 7$, using $16$ instead of its root $4$ gives $(x + 19)(x - 13)$, and $(x + 7)(x + 1)$ expands to $x^{2} + 8x + 7$.",
      },
    ],
  },
  ["How do you recognize and factor a perfect square trinomial?"]: {
    kind: "calc",
    more: [
      {
        question: "The expression $x^{2} - bx + 81$ is a perfect square trinomial, and $b$ is positive. What number is $b$?",
        options: ["$9$", "$81$", "$162$", "$18$"],
        correctAnswer: 3,
        explanation: "$81 = 9^{2}$, and the middle term must be twice the product of the roots: $2(x)(9) = 18x$, so $b = 18$ and the expression is $(x - 9)^{2}$. The value $9$ forgets to double, $81$ copies the constant, and $162$ doubles $81$ instead of its square root.",
      },
      {
        question: "The perfect square trinomial $9x^{2} - 30x + 25$ is rewritten as a product. Which product is it?",
        options: ["$(3x - 5)^{2}$", "$(3x + 5)^{2}$", "$(9x - 5)^{2}$", "$(3x - 5)(3x + 5)$"],
        correctAnswer: 0,
        explanation: "$9x^{2} = (3x)^{2}$, $25 = 5^{2}$, and $2(3x)(5) = 30x$ with a minus sign, so it is $(3x - 5)^{2}$. The plus version has $+30x$, $(9x - 5)^{2}$ forgets to take the root of $9$, and $(3x - 5)(3x + 5)$ is $9x^{2} - 25$ with no middle term.",
      },
      {
        question: "Which list gives every solution of $x^{2} + 12x + 36 = 0$?",
        options: ["$x = -6$ only", "$x = 6$ only", "$x = 6$ or $x = -6$", "$x = -6$ or $x = -12$"],
        correctAnswer: 0,
        explanation: "$36 = \\left(\\frac{12}{2}\\right)^{2}$, so the left side is $(x + 6)^{2}$ and the one repeated solution is $x = -6$. The value $6$ forgets the sign flip, the pair $\\pm 6$ would solve $x^{2} - 36 = 0$, and $-12$ is the middle coefficient with its sign changed, not a solution.",
      },
      {
        question: "The area of a square is $16x^{2} + 40x + 25$ square units, where $x > 0$. Which expression is the length of one side?",
        options: ["$8x + 5$", "$4x + 25$", "$16x + 5$", "$4x + 5$"],
        correctAnswer: 3,
        explanation: "$16x^{2} = (4x)^{2}$, $25 = 5^{2}$, and $2(4x)(5) = 40x$, so the area is $(4x + 5)^{2}$ and the side is $4x + 5$. Using $8x$ halves $16$ instead of taking its square root, $25$ is not rooted, and $16x$ is not rooted either.",
      },
      {
        question: "Three of these expressions are perfect square trinomials. Which one is NOT?",
        options: ["$x^{2} + 10x + 25$", "$x^{2} - 8x + 16$", "$x^{2} + 6x + 36$", "$4x^{2} + 4x + 1$"],
        correctAnswer: 2,
        explanation: "For $x^{2} + 6x + c$ the constant must be $\\left(\\frac{6}{2}\\right)^{2} = 9$, not $36$, so $x^{2} + 6x + 36$ is not a perfect square even though $36$ is a square. The others are $(x + 5)^{2}$, $(x - 4)^{2}$, and $(2x + 1)^{2}$.",
      },
      {
        question: "Without a calculator, what is the value of $x^{2} + 6x + 9$ when $x = 97$?",
        options: ["$9{,}418$", "$10{,}000$", "$8{,}836$", "$10{,}609$"],
        correctAnswer: 1,
        explanation: "$x^{2} + 6x + 9 = (x + 3)^{2}$, so the value is $100^{2} = 10{,}000$. The value $9{,}418$ is $97^{2} + 9$ with the middle term left out, $8{,}836$ is $(x - 3)^{2} = 94^{2}$, and $10{,}609$ is $(x + 6)^{2} = 103^{2}$.",
      },
    ],
  },
}
