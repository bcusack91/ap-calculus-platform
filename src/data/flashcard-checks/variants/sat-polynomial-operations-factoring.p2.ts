import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-polynomial-operations-factoring`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
export const variants: Record<string, CardCheckVariants> = {
  ["What should you always do FIRST when factoring?"]: {
    kind: "calc",
    more: [
      {
        question: "A student is asked to write $3x^{2} - 75$ as a product of factors that cannot be broken down any further. Which product is right?",
        options: ["$3(x - 25)(x + 25)$", "$3(x - 5)(x + 5)$", "$3(x - 5)(x - 5)$", "$(3x - 5)(x + 15)$"],
        correctAnswer: 1,
        explanation: "Take out the common factor first: $3(x^{2} - 25)$, and then $x^{2} - 25 = (x - 5)(x + 5)$. Using $25$ inside the brackets forgets the square root, $(x - 5)(x - 5)$ multiplies to $x^{2} - 10x + 25$, and $(3x - 5)(x + 15)$ has a middle term of $40x$.",
      },
      {
        question: "What is the greatest common factor of the two terms of $12x^{3}y^{2} + 18x^{2}y^{5}$?",
        options: ["$6x^{3}y^{5}$", "$2x^{2}y^{2}$", "$36x^{3}y^{5}$", "$6x^{2}y^{2}$"],
        correctAnswer: 3,
        explanation: "The largest number dividing $12$ and $18$ is $6$, and the lowest power of each variable is shared: $x^{2}$ and $y^{2}$. So the factor is $6x^{2}y^{2}$. Taking the highest powers gives $6x^{3}y^{5}$, $2$ is a common factor but not the greatest, and $36x^{3}y^{5}$ is the least common multiple.",
      },
      {
        question: "Which expression is the complete factorization of $5x^{3} + 15x^{2} - 50x$?",
        options: ["$5x(x + 5)(x - 2)$", "$5x(x - 5)(x + 2)$", "$5(x + 5)(x - 2)$", "$5x(x + 10)(x - 1)$"],
        correctAnswer: 0,
        explanation: "Take out $5x$ first: $5x(x^{2} + 3x - 10)$, and $x^{2} + 3x - 10 = (x + 5)(x - 2)$. With the signs swapped the middle term is $-3x$, the version without $x$ in front has degree $2$, and $(x + 10)(x - 1)$ has a middle term of $9x$.",
      },
      {
        question: "For all values of $x$, $6x^{3} - 9x^{2} + 3x = 3x(ax^{2} + bx + c)$, where $a$, $b$ and $c$ are constants. What is the value of $c$?",
        options: ["$0$", "$3$", "$1$", "$-1$"],
        correctAnswer: 2,
        explanation: "Dividing each term by $3x$ gives $2x^{2} - 3x + 1$, so $c = 1$: the last term $3x$ divided by $3x$ leaves $1$, not nothing. The value $0$ is that slip, $3$ divides by $x$ only, and $-1$ carries a wrong sign.",
      },
      {
        question: "A rectangle has an area of $14x^{2} + 21x$ square units and a width of $7x$ units, where $x > 0$. Which expression is its length, in units?",
        options: ["$2x + 3$", "$2x + 21$", "$7x + 3$", "$2x^{2} + 3$"],
        correctAnswer: 0,
        explanation: "$7x$ is the greatest common factor: $14x^{2} + 21x = 7x(2x + 3)$, so the length is $2x + 3$. The expression $2x + 21$ divides only the first term, $7x + 3$ subtracts $7$ from $14$ where it should divide, and $2x^{2} + 3$ divides the first term by $7$ only.",
      },
      {
        question: "When $10x^{2} - 40$ is factored completely, it has the form $a(x + b)(x - b)$, where $a$ and $b$ are positive integers. What is the value of $a + b$?",
        options: ["$14$", "$50$", "$20$", "$12$"],
        correctAnswer: 3,
        explanation: "Take out $10$ first: $10(x^{2} - 4) = 10(x + 2)(x - 2)$, so $a = 10$, $b = 2$ and $a + b = 12$. The value $14$ uses $b = 4$ with no square root, $50$ adds $10$ and $40$, and $20$ multiplies $a$ by $b$.",
      },
    ],
  },
  ["What is the difference of squares formula?"]: {
    kind: "calc",
    more: [
      {
        question: "Without a calculator, a student rewrites $52^{2} - 48^{2}$ as a product. What is the value of $52^{2} - 48^{2}$?",
        options: ["$16$", "$400$", "$100$", "$200$"],
        correctAnswer: 1,
        explanation: "$52^{2} - 48^{2} = (52 + 48)(52 - 48) = (100)(4) = 400$. The value $16$ squares the difference $4$, $100$ is only the sum, and $200$ doubles the sum where it should be multiplied by $4$.",
      },
      {
        question: "Which product is equal to $9x^{2} - 64y^{2}$ for all values of $x$ and $y$?",
        options: ["$(3x - 8y)(3x - 8y)$", "$(9x - 64y)(x + y)$", "$(3x - 8y)(3x + 8y)$", "$(3x - 32y)(3x + 2y)$"],
        correctAnswer: 2,
        explanation: "$9x^{2} = (3x)^{2}$ and $64y^{2} = (8y)^{2}$, so the expression is $(3x - 8y)(3x + 8y)$. Two equal brackets give a middle term of $-48xy$ and $+64y^{2}$, $(9x - 64y)(x + y)$ does not take square roots, and $(3x - 32y)(3x + 2y)$ has a middle term of $-90xy$.",
      },
      {
        question: "For all values of $x$, $(x + 9)(x - 9) = x^{2} - c$, where $c$ is a constant. What is the value of $c$?",
        options: ["$18$", "$81$", "$9$", "$162$"],
        correctAnswer: 1,
        explanation: "$(x + 9)(x - 9) = x^{2} - 9^{2} = x^{2} - 81$, so $c = 81$. The value $18$ doubles $9$ where it should be squared, $9$ leaves it unsquared, and $162$ doubles the square.",
      },
      {
        question: "Exactly one of these expressions cannot be factored using real numbers. Which one is it?",
        options: ["$x^{2} - 25$", "$25 - x^{2}$", "$25x^{2} - 1$", "$x^{2} + 25$"],
        correctAnswer: 3,
        explanation: "A sum of squares such as $x^{2} + 25$ does not factor over the real numbers. The others are differences of squares: $x^{2} - 25 = (x + 5)(x - 5)$, $25 - x^{2} = (5 + x)(5 - x)$ and $25x^{2} - 1 = (5x + 1)(5x - 1)$.",
      },
      {
        question: "For two numbers $a$ and $b$, $a + b = 9$ and $a - b = 5$. What is the value of $a^{2} - b^{2}$?",
        options: ["$45$", "$14$", "$56$", "$4$"],
        correctAnswer: 0,
        explanation: "$a^{2} - b^{2} = (a + b)(a - b) = (9)(5) = 45$; as a check, $a = 7$ and $b = 2$ give $49 - 4$. The value $14$ adds the two given numbers, $56$ is $9^{2} - 5^{2}$, and $4$ subtracts them.",
      },
      {
        question: "A square of side $6$ centimeters is cut from a square sheet of side $x$ centimeters, where $x > 6$. Which product gives the area, in square centimeters, of the sheet that remains?",
        options: ["$(x - 6)(x - 6)$", "$(x - 36)(x + 1)$", "$(x - 6)(x + 6)$", "$(x - 3)(x + 12)$"],
        correctAnswer: 2,
        explanation: "The remaining area is $x^{2} - 36 = x^{2} - 6^{2} = (x - 6)(x + 6)$. The product $(x - 6)(x - 6)$ equals $x^{2} - 12x + 36$, $(x - 36)(x + 1)$ has a middle term of $-35x$, and $(x - 3)(x + 12)$ has a middle term of $9x$.",
      },
    ],
  },
  ["What is the sum of cubes formula?"]: {
    kind: "calc",
    more: [
      {
        question: "For all values of $x$, $x^{3} + 125 = (x + 5)(x^{2} + bx + 25)$, where $b$ is a constant. What is the value of $b$?",
        options: ["$5$", "$-10$", "$10$", "$-5$"],
        correctAnswer: 3,
        explanation: "With $a = x$ and $b = 5$ in the formula, the second factor is $x^{2} - 5x + 25$, so the constant is $-5$. The value $5$ misses the opposite sign in the middle, and $-10$ and $10$ double the product as in a perfect square.",
      },
      {
        question: "Which product is equal to $8x^{3} + 27$ for all values of $x$?",
        options: ["$(2x + 3)(4x^{2} - 6x + 9)$", "$(2x + 3)(4x^{2} + 6x + 9)$", "$(2x + 3)(4x^{2} - 12x + 9)$", "$(2x + 3)(2x^{2} - 6x + 9)$"],
        correctAnswer: 0,
        explanation: "$8x^{3} + 27 = (2x)^{3} + 3^{3}$, so it equals $(2x + 3)\\left((2x)^{2} - (2x)(3) + 3^{2}\\right) = (2x + 3)(4x^{2} - 6x + 9)$. A middle term of $+6x$ has the wrong sign, $-12x$ doubles the product as in a perfect square, and $2x^{2}$ fails to square the $2$.",
      },
      {
        question: "For two numbers $a$ and $b$, $a + b = 5$ and $a^{2} - ab + b^{2} = 7$. What is the value of $a^{3} + b^{3}$?",
        options: ["$12$", "$35$", "$125$", "$49$"],
        correctAnswer: 1,
        explanation: "$a^{3} + b^{3} = (a + b)(a^{2} - ab + b^{2}) = (5)(7) = 35$; the numbers $2$ and $3$ fit, and $8 + 27 = 35$. The value $12$ adds the two given numbers, $125$ cubes the sum, and $49$ squares the second number.",
      },
      {
        question: "For $x \\neq -10$, the fraction $\\frac{x^{3} + 1000}{x + 10}$ simplifies to which trinomial?",
        options: ["$x^{2} + 10x + 100$", "$x^{2} - 20x + 100$", "$x^{2} - 10x + 100$", "$x^{2} - 100x + 10$"],
        correctAnswer: 2,
        explanation: "$x^{3} + 1000 = (x + 10)(x^{2} - 10x + 100)$, so dividing by $x + 10$ leaves $x^{2} - 10x + 100$. A middle term of $+10x$ has the wrong sign, $-20x$ belongs to the perfect square $(x - 10)^{2}$, and $x^{2} - 100x + 10$ swaps the $10$ and the $100$.",
      },
      {
        question: "The expression $64x^{3} + y^{3}$ is factored as a sum of cubes. Which binomial is one of its factors?",
        options: ["$4x + y$", "$8x + y$", "$64x + y$", "$16x + y$"],
        correctAnswer: 0,
        explanation: "$64x^{3} = (4x)^{3}$, so the expression is $(4x)^{3} + y^{3}$ and the binomial factor is $4x + y$. Using $8x$ takes a square root of $64$ in place of a cube root, $64x$ takes no root at all, and $16x$ is $64x$ divided by $4$.",
      },
      {
        question: "A student writes $x^{3} + 216 = (x + 6)(x^{2} + 6x + 36)$. What correction makes the factorization right?",
        options: ["Change $+6x$ to $-12x$", "Change $x + 6$ to $x - 6$", "Change $+36$ to $-36$", "Change $+6x$ to $-6x$"],
        correctAnswer: 3,
        explanation: "In a sum of cubes the signs go same, opposite, always positive: $(x + 6)(x^{2} - 6x + 36)$. A middle term of $-12x$ belongs to a perfect square, $x - 6$ is the first factor of a difference of cubes, and the last term $36$ is always positive.",
      },
    ],
  },
  ["How do you multiply $(x + a)^3$?"]: {
    kind: "calc",
    more: [
      {
        question: "A student expands $(x + 2)^{3}$ by multiplying $(x + 2)(x + 2)(x + 2)$ step by step. Which polynomial should the student get?",
        options: ["$x^{3} + 3x^{2} + 3x + 8$", "$x^{3} + 2x^{2} + 4x + 8$", "$x^{3} + 6x^{2} + 12x + 8$", "$x^{3} + 6x^{2} + 6x + 8$"],
        correctAnswer: 2,
        explanation: "$(x + 2)^{3} = x^{3} + 3x^{2}(2) + 3x(2^{2}) + 2^{3} = x^{3} + 6x^{2} + 12x + 8$. The version with $3x^{2} + 3x$ leaves out the powers of $2$, the one with $2x^{2} + 4x$ leaves out the coefficients $3$, and $6x$ forgets to square the $2$.",
      },
      {
        question: "When $(x + 5)^{3}$ is expanded and written in standard form, what is the coefficient of the $x^{2}$ term?",
        options: ["$5$", "$15$", "$25$", "$75$"],
        correctAnswer: 1,
        explanation: "The $x^{2}$ term is $3x^{2}a = 3(5)x^{2} = 15x^{2}$. The value $5$ leaves out the $3$, $25$ squares $5$ with no $3$, and $75$ is the coefficient of $x$, which is $3(5^{2})$.",
      },
      {
        question: "The cube of the binomial $x - 3$ is written in standard form. Which polynomial is it?",
        options: ["$x^{3} - 9x^{2} - 27x - 27$", "$x^{3} - 9x^{2} + 27x - 27$", "$x^{3} + 9x^{2} + 27x - 27$", "$x^{3} - 3x^{2} + 9x - 27$"],
        correctAnswer: 1,
        explanation: "With $a = -3$: $x^{3} + 3x^{2}(-3) + 3x(-3)^{2} + (-3)^{3} = x^{3} - 9x^{2} + 27x - 27$. The $x$ term is positive because $(-3)^{2} = 9$, the $x^{2}$ term is negative, and the version with $-3x^{2} + 9x$ leaves out the coefficients $3$.",
      },
      {
        question: "For all values of $x$, $(x + a)^{3} = x^{3} + 18x^{2} + bx + c$, where $a$, $b$ and $c$ are constants. What is the value of $b$?",
        options: ["$36$", "$54$", "$108$", "$216$"],
        correctAnswer: 2,
        explanation: "The $x^{2}$ coefficient is $3a = 18$, so $a = 6$. Then $b = 3a^{2} = 3(36) = 108$. The value $36$ is $a^{2}$ with no $3$, $54$ multiplies $18$ by $3$, and $216$ is $c = a^{3}$.",
      },
      {
        question: "The edge of a cube is increased from $x$ centimeters to $x + 1$ centimeters. Which expression gives the increase in its volume, in cubic centimeters?",
        options: ["$x^{2} + x + 1$", "$3x^{2} + 3x + 3$", "$3x^{2} + x + 1$", "$3x^{2} + 3x + 1$"],
        correctAnswer: 3,
        explanation: "$(x + 1)^{3} - x^{3} = x^{3} + 3x^{2} + 3x + 1 - x^{3} = 3x^{2} + 3x + 1$. The version $x^{2} + x + 1$ leaves out the coefficients $3$, a constant of $3$ should be $1^{3} = 1$, and $3x^{2} + x + 1$ leaves the $3$ off the $x$ term.",
      },
      {
        question: "A student finds $11^{3}$ by expanding $(10 + 1)^{3}$. What is the result?",
        options: ["$1331$", "$1001$", "$1111$", "$1301$"],
        correctAnswer: 0,
        explanation: "$(10 + 1)^{3} = 1000 + 3(100)(1) + 3(10)(1) + 1 = 1000 + 300 + 30 + 1 = 1331$. The value $1001$ keeps only the two cubes, $1111$ uses coefficients of $1$ throughout, and $1301$ leaves out the term $30$.",
      },
    ],
  },
  ["SAT Trap: What is $(a + b)^2$?"]: {
    kind: "calc",
    more: [
      {
        question: "A square has a side length of $x + 7$ units, where $x > 0$. Which expression is its area, in square units?",
        options: ["$x^{2} + 7x + 49$", "$x^{2} + 14x + 14$", "$x^{2} + 14x + 49$", "$x^{2} + 49x + 14$"],
        correctAnswer: 2,
        explanation: "$(x + 7)^{2} = x^{2} + 2(7)x + 7^{2} = x^{2} + 14x + 49$. A middle term of $7x$ forgets to double, a constant of $14$ doubles the $7$ where it should be squared, and $x^{2} + 49x + 14$ swaps the two numbers.",
      },
      {
        question: "When $(5x - 2)^{2}$ is expanded and written in standard form, what is the coefficient of the $x$ term?",
        options: ["$-20$", "$-10$", "$20$", "$-4$"],
        correctAnswer: 0,
        explanation: "The middle term is $-2ab = -2(5x)(2) = -20x$. The value $-10$ forgets to double, $20$ loses the negative sign, and $-4$ is the square of $2$ with a negative sign attached.",
      },
      {
        question: "For two numbers $a$ and $b$, $a + b = 9$ and $ab = 14$. What is the value of $a^{2} + b^{2}$?",
        options: ["$81$", "$53$", "$67$", "$109$"],
        correctAnswer: 1,
        explanation: "$(a + b)^{2} = a^{2} + 2ab + b^{2}$, so $81 = a^{2} + b^{2} + 28$ and $a^{2} + b^{2} = 53$; the numbers $7$ and $2$ fit. The value $81$ treats $(a + b)^{2}$ as $a^{2} + b^{2}$, $67$ subtracts $ab$ only once, and $109$ adds $28$ where it should be subtracted.",
      },
      {
        question: "For all values of $x$, what is left when $x^{2} + 36$ is subtracted from $(x + 6)^{2}$?",
        options: ["$0$", "$6x$", "$36x$", "$12x$"],
        correctAnswer: 3,
        explanation: "$(x + 6)^{2} = x^{2} + 12x + 36$, so subtracting $x^{2} + 36$ leaves the middle term $12x$. An answer of $0$ treats $(x + 6)^{2}$ as $x^{2} + 36$, $6x$ forgets to double, and $36x$ squares the $6$ in the middle term.",
      },
      {
        question: "A student finds $103^{2}$ by expanding $(100 + 3)^{2}$. What is the result?",
        options: ["$10009$", "$10309$", "$10609$", "$10900$"],
        correctAnswer: 2,
        explanation: "$(100 + 3)^{2} = 10000 + 2(100)(3) + 9 = 10000 + 600 + 9 = 10609$. The value $10009$ leaves out the middle term, $10309$ forgets to double it, and $10900$ multiplies $100$ by $9$ for the middle term and drops the final $9$.",
      },
      {
        question: "Multiplying $2x + 3y$ by itself and combining like terms gives which trinomial?",
        options: ["$4x^{2} + 12xy + 9y^{2}$", "$4x^{2} + 6xy + 9y^{2}$", "$2x^{2} + 12xy + 3y^{2}$", "$4x^{2} + 5xy + 9y^{2}$"],
        correctAnswer: 0,
        explanation: "$(2x + 3y)^{2} = (2x)^{2} + 2(2x)(3y) + (3y)^{2} = 4x^{2} + 12xy + 9y^{2}$. A middle term of $6xy$ forgets to double, $2x^{2}$ and $3y^{2}$ do not square the coefficients, and $5xy$ adds $2$ and $3$ where they should be multiplied.",
      },
    ],
  },
  ["What does FOIL stand for?"]: {
    kind: "calc",
    more: [
      {
        question: "Multiplying $(2x + 3)(x - 4)$ and combining like terms gives which trinomial?",
        options: ["$2x^{2} + 5x - 12$", "$2x^{2} - 5x - 12$", "$2x^{2} - 11x - 12$", "$2x^{2} - 5x + 12$"],
        correctAnswer: 1,
        explanation: "First $2x^{2}$, Outer $-8x$, Inner $3x$, Last $-12$: the sum is $2x^{2} - 5x - 12$. A middle term of $+5x$ has the signs of the Outer and Inner products reversed, $-11x$ subtracts both, and $+12$ loses the sign of $3 \\times (-4)$.",
      },
      {
        question: "A student multiplies $(4x - 7)(2x - 3)$ using FOIL. What is the Last product?",
        options: ["$-21$", "$-10$", "$-12x$", "$21$"],
        correctAnswer: 3,
        explanation: "The Last product multiplies the last term of each binomial: $(-7)(-3) = 21$. The value $-21$ loses a negative sign, $-10$ adds $-7$ and $-3$, and $-12x$ is the Outer product $(4x)(-3)$.",
      },
      {
        question: "In FOIL for $(x + 6)(3x - 1)$, the Outer and Inner products are combined into a single term. What is that term?",
        options: ["$19x$", "$-17x$", "$17x$", "$-6x$"],
        correctAnswer: 2,
        explanation: "The Outer product is $(x)(-1) = -x$ and the Inner product is $(6)(3x) = 18x$, which combine to $17x$. The term $19x$ loses the negative sign on the Outer product, $-17x$ reverses both signs, and $-6x$ multiplies $6$ by $-1$, which is the Last product with an $x$ attached.",
      },
      {
        question: "For all values of $x$, $(2x + a)(x - 5) = 2x^{2} - 7x - 15$, where $a$ is a constant. What is the value of $a$?",
        options: ["$-3$", "$-17$", "$5$", "$3$"],
        correctAnswer: 3,
        explanation: "The Outer product is $-10x$ and the Inner product is $ax$, so $a - 10 = -7$ and $a = 3$; the Last product checks: $(3)(-5) = -15$. The value $-3$ has the wrong sign, $-17$ subtracts $10$ where it should be added, and $5$ copies the number in the second binomial.",
      },
      {
        question: "A student multiplies $(5x - 1)(2x + 9)$ using FOIL. Which pair gives the First product and the Last product, in that order?",
        options: ["$10x^{2}$ and $-9$", "$10x^{2}$ and $9$", "$45x$ and $-2x$", "$7x^{2}$ and $-9$"],
        correctAnswer: 0,
        explanation: "First: $(5x)(2x) = 10x^{2}$. Last: $(-1)(9) = -9$. A Last product of $9$ loses the negative sign, $45x$ and $-2x$ are the Outer and Inner products, and $7x^{2}$ adds $5$ and $2$ where they should be multiplied.",
      },
      {
        question: "The four FOIL products of $(x^{2} + 2)(x - 3)$ have no like terms. Which expression is their sum?",
        options: ["$x^{3} + 3x^{2} + 2x - 6$", "$x^{3} - 3x^{2} + 2x - 6$", "$x^{3} - 3x^{2} + 2x + 6$", "$x^{3} - 3x^{2} - 2x - 6$"],
        correctAnswer: 1,
        explanation: "First $x^{3}$, Outer $-3x^{2}$, Inner $2x$, Last $-6$, so the sum is $x^{3} - 3x^{2} + 2x - 6$. The other choices each have one sign wrong: the Outer product is negative, the Inner product is positive, and the Last product is negative.",
      },
    ],
  },
  ["What is the degree of the product of two polynomials, and what is its leading term?"]: {
    kind: "calc",
    more: [
      {
        question: "When $(5x^{4} - 2x)(3x^{2} + 7)$ is multiplied out, what is the highest power of $x$ that appears?",
        options: ["$8$", "$4$", "$15$", "$6$"],
        correctAnswer: 3,
        explanation: "The degrees add: $4 + 2 = 6$, from the product $5x^{4} \\cdot 3x^{2} = 15x^{6}$. The value $8$ multiplies the exponents, $4$ keeps only the larger degree, and $15$ is the leading coefficient.",
      },
      {
        question: "The product $(3x^{2} - 1)(-4x^{3} + x)(2x + 5)$ is written in standard form. What is its leading coefficient?",
        options: ["$-24$", "$24$", "$1$", "$-12$"],
        correctAnswer: 0,
        explanation: "The leading coefficients multiply: $(3)(-4)(2) = -24$. The value $24$ loses the negative sign, $1$ adds the three coefficients, and $-12$ leaves out the factor $2$ from the third binomial.",
      },
      {
        question: "The polynomial $p$ has degree $3$, and the product of $p$ and a polynomial $q$ has degree $8$. What is the degree of $q$?",
        options: ["$11$", "$24$", "$5$", "$8$"],
        correctAnswer: 2,
        explanation: "Degrees add when polynomials are multiplied, so $3 + \\deg q = 8$ and $q$ has degree $5$. The value $11$ adds $3$ and $8$, $24$ multiplies them, and $8$ is the degree of the product.",
      },
      {
        question: "When $(2x^{3} + x)^{2}$ is expanded and written in standard form, what is the first term?",
        options: ["$2x^{6}$", "$4x^{6}$", "$4x^{9}$", "$4x^{5}$"],
        correctAnswer: 1,
        explanation: "The square is $(2x^{3} + x)(2x^{3} + x)$, so the leading term is $2x^{3} \\cdot 2x^{3} = 4x^{6}$: the coefficients multiply and the degrees add. The term $2x^{6}$ does not square the $2$, $4x^{9}$ multiplies the exponents, and $4x^{5}$ adds $3$ and $2$.",
      },
      {
        question: "For a constant $a$, the product $(ax^{2} + 3)(5x^{4} - x)$ has the leading term $-20x^{6}$. What is the value of $a$?",
        options: ["$-4$", "$4$", "$-25$", "$-100$"],
        correctAnswer: 0,
        explanation: "The leading coefficients multiply: $5a = -20$, so $a = -4$. The value $4$ loses the negative sign, $-25$ comes from $a + 5 = -20$, which adds the coefficients, and $-100$ multiplies $-20$ by $5$.",
      },
      {
        question: "The product $(7 - 2x^{3})(x^{2} + 4x^{5})$ is written in standard form, with the highest power first. What is the first term?",
        options: ["$-8x^{15}$", "$-8x^{8}$", "$28x^{5}$", "$7x^{2}$"],
        correctAnswer: 1,
        explanation: "The highest powers are $-2x^{3}$ and $4x^{5}$, even though they are not written first: $(-2x^{3})(4x^{5}) = -8x^{8}$. The term $-8x^{15}$ multiplies the exponents, $28x^{5}$ is $7 \\cdot 4x^{5}$, and $7x^{2}$ multiplies the terms written first.",
      },
    ],
  },
  ["How do you factor a four-term polynomial such as $x^{3} + 2x^{2} + 3x + 6$?"]: {
    kind: "calc",
    more: [
      {
        question: "Pairing the terms of $x^{3} + 5x^{2} + 2x + 10$ and pulling out a shared binomial gives which product?",
        options: ["$(x^{2} + 5)(x + 2)$", "$(x^{2} - 2)(x + 5)$", "$(x^{2} + 2)(x - 5)$", "$(x^{2} + 2)(x + 5)$"],
        correctAnswer: 3,
        explanation: "$x^{2}(x + 5) + 2(x + 5) = (x^{2} + 2)(x + 5)$. The product $(x^{2} + 5)(x + 2)$ expands to $x^{3} + 2x^{2} + 5x + 10$, and the two versions with a minus sign give a constant term of $-10$.",
      },
      {
        question: "To factor $x^{3} - 6x^{2} - 4x + 24$, a student writes it as $x^{2}(\\ldots) - 4(\\ldots)$ with the same binomial in both brackets. Which binomial is it?",
        options: ["$x + 6$", "$x - 4$", "$x - 6$", "$x - 24$"],
        correctAnswer: 2,
        explanation: "$x^{3} - 6x^{2} = x^{2}(x - 6)$ and $-4x + 24 = -4(x - 6)$, so the shared binomial is $x - 6$. Factoring out $+4$ would leave $-x + 6$, not $x + 6$; taking out a negative makes the brackets match. The binomials $x - 4$ and $x - 24$ copy numbers from the expression.",
      },
      {
        question: "Which product is equal to $2x^{3} + 3x^{2} + 8x + 12$ for all values of $x$?",
        options: ["$(x^{2} + 4)(2x + 3)$", "$(x^{2} + 3)(2x + 4)$", "$(2x^{2} + 4)(x + 3)$", "$(x^{2} + 4)(2x - 3)$"],
        correctAnswer: 0,
        explanation: "$x^{2}(2x + 3) + 4(2x + 3) = (x^{2} + 4)(2x + 3)$. The product $(x^{2} + 3)(2x + 4)$ expands to $2x^{3} + 4x^{2} + 6x + 12$, $(2x^{2} + 4)(x + 3)$ expands to $2x^{3} + 6x^{2} + 4x + 12$, and $(x^{2} + 4)(2x - 3)$ ends in $-12$.",
      },
      {
        question: "For a constant $k$, the expression $x^{3} + 7x^{2} + kx + 21$ factors by grouping as $(x^{2} + 3)(x + 7)$. What is the value of $k$?",
        options: ["$7$", "$3$", "$21$", "$10$"],
        correctAnswer: 1,
        explanation: "Expanding $(x^{2} + 3)(x + 7)$ gives $x^{3} + 7x^{2} + 3x + 21$, so $k = 3$: the second pair is $3x + 21 = 3(x + 7)$. The value $7$ copies the number in the binomial, $21$ copies the constant, and $10$ adds $3$ and $7$.",
      },
      {
        question: "Factoring by grouping, what are all the real solutions of $x^{3} - 2x^{2} + 9x - 18 = 0$?",
        options: ["$x = -2$ only", "$x = 2$ and $x = 9$", "$x = 2$ and $x = -9$", "$x = 2$ only"],
        correctAnswer: 3,
        explanation: "$x^{2}(x - 2) + 9(x - 2) = (x^{2} + 9)(x - 2)$. The factor $x - 2$ gives $x = 2$, and $x^{2} + 9$ is never zero for a real $x$. The answer $-2$ has the wrong sign, and neither $9$ nor $-9$ makes $x^{2} + 9$ equal to zero.",
      },
      {
        question: "Which product is equal to $xy + 4x + 5y + 20$ for all values of $x$ and $y$?",
        options: ["$(x + 4)(y + 5)$", "$(x + 20)(y + 1)$", "$(x + 5)(y + 4)$", "$(x + 5)(y - 4)$"],
        correctAnswer: 2,
        explanation: "Group in pairs: $x(y + 4) + 5(y + 4) = (x + 5)(y + 4)$. The product $(x + 4)(y + 5)$ expands to $xy + 5x + 4y + 20$, $(x + 20)(y + 1)$ expands to $xy + x + 20y + 20$, and $(x + 5)(y - 4)$ ends in $-20$.",
      },
    ],
  },
  ["How do you factor a disguised quadratic such as $x^{4} - 5x^{2} + 4$?"]: {
    kind: "calc",
    more: [
      {
        question: "Treating $x^{2}$ as one unit, what are all the real solutions of $x^{4} - 10x^{2} + 9 = 0$?",
        options: ["$x = \\pm 1$ and $x = \\pm 9$", "$x = 1$ and $x = 9$ only", "$x = \\pm 1$ and $x = \\pm 3$", "$x = 1$ and $x = 3$ only"],
        correctAnswer: 2,
        explanation: "With $u = x^{2}$: $u^{2} - 10u + 9 = (u - 1)(u - 9)$, so $x^{2} = 1$ or $x^{2} = 9$, giving $x = \\pm 1$ and $x = \\pm 3$. The answers with $9$ report $u$ in place of $x$, and the answers with positive values only miss the negative square roots.",
      },
      {
        question: "Which expression is $x^{4} - 3x^{2} - 4$ with every factor that has integer coefficients broken down as far as possible?",
        options: ["$(x - 2)(x + 2)(x^{2} - 1)$", "$(x - 1)(x + 1)(x^{2} + 4)$", "$(x - 4)(x + 4)(x^{2} + 1)$", "$(x - 2)(x + 2)(x^{2} + 1)$"],
        correctAnswer: 3,
        explanation: "With $u = x^{2}$: $u^{2} - 3u - 4 = (u - 4)(u + 1)$, which is $(x^{2} - 4)(x^{2} + 1) = (x - 2)(x + 2)(x^{2} + 1)$; a sum of squares does not factor. The choice with $x^{2} - 1$ has a constant of $+4$, the one with $(x - 1)(x + 1)(x^{2} + 4)$ has a middle term of $+3x^{2}$, and $(x - 4)(x + 4)$ uses $4$ with no square root.",
      },
      {
        question: "The substitution $u = x^{2}$ is used to rewrite $x^{4} + 7x^{2} - 18$. Which expression in $u$ results?",
        options: ["$u^{4} + 7u^{2} - 18$", "$u^{2} + 7u - 18$", "$u^{2} + 7u^{2} - 18$", "$2u + 7u - 18$"],
        correctAnswer: 1,
        explanation: "$x^{4} = (x^{2})^{2} = u^{2}$ and $7x^{2} = 7u$, so the expression is $u^{2} + 7u - 18$. Keeping the exponents $4$ and $2$ just renames the variable, $7u^{2}$ replaces $x$ and not $x^{2}$, and $2u$ treats $x^{4}$ as $2x^{2}$.",
      },
      {
        question: "The expression $x^{6} - 9x^{3} + 8$ is a quadratic in $x^{3}$. Treating $x^{3}$ as one unit, which product is it equal to?",
        options: ["$(x^{3} - 1)(x^{3} - 8)$", "$(x^{3} + 1)(x^{3} + 8)$", "$(x^{2} - 1)(x^{2} - 8)$", "$(x^{3} - 1)(x^{3} + 8)$"],
        correctAnswer: 0,
        explanation: "With $u = x^{3}$: $u^{2} - 9u + 8 = (u - 1)(u - 8)$, so the product is $(x^{3} - 1)(x^{3} - 8)$. Two plus signs give a middle term of $+9x^{3}$, the version with $x^{2}$ puts back the wrong power, and mixed signs give a constant of $-8$.",
      },
      {
        question: "How many real solutions does the equation $x^{4} - 5x^{2} - 36 = 0$ have?",
        options: ["$2$", "$4$", "$1$", "$0$"],
        correctAnswer: 0,
        explanation: "With $u = x^{2}$: $(u - 9)(u + 4) = 0$, so $x^{2} = 9$ or $x^{2} = -4$. Only $x^{2} = 9$ has real solutions, $x = 3$ and $x = -3$, so there are $2$. An answer of $4$ counts solutions from $x^{2} = -4$, $1$ forgets the negative root, and $0$ gives up at the negative value of $u$.",
      },
      {
        question: "What is the sum of the positive solutions of $x^{4} - 29x^{2} + 100 = 0$?",
        options: ["$29$", "$7$", "$10$", "$3$"],
        correctAnswer: 1,
        explanation: "With $u = x^{2}$: $(u - 4)(u - 25) = 0$, so $x^{2} = 4$ or $x^{2} = 25$, and the positive solutions are $2$ and $5$, with sum $7$. The value $29$ adds $4$ and $25$, the values of $u$, $10$ multiplies $2$ by $5$, and $3$ subtracts them.",
      },
    ],
  },
}
