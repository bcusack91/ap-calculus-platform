import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for `sat-exponent-rules-scientific-notation`, keyed by the card's exact front
 * text. Moved here with the cards when the topic was cut
 * (scripts/flashcard-checks/move-checks.ts).
 */
export const variants: Record<string, CardCheckVariants> = {
  ["What are the five key exponent rules?"]: {
    kind: "calc",
    more: [
      {
        question: "For $a \\neq 0$, the expression $\\frac{(a^{3})^{4}}{a^{5} \\cdot a^{2}}$ can be written as $a^{k}$. What is the value of $k$?",
        options: ["$0$", "$5$", "$2$", "$19$"],
        correctAnswer: 1,
        explanation: "The power rule gives $(a^{3})^{4} = a^{12}$ and the product rule gives $a^{5} \\cdot a^{2} = a^{7}$, so the quotient is $a^{12-7} = a^{5}$. A result of $0$ adds $3 + 4$ on top, $2$ multiplies $5 \\cdot 2$ on the bottom, and $19$ adds every exponent.",
      },
      {
        question: "What is the value of $\\frac{2^{9} \\cdot 2^{-4}}{2^{3}}$?",
        options: ["$256$", "$1024$", "$4$", "$2$"],
        correctAnswer: 2,
        explanation: "Add exponents for the product and subtract for the quotient: $9 + (-4) - 3 = 2$, so the value is $2^{2} = 4$. $256$ adds the bottom exponent instead of subtracting it, $1024$ treats $-4$ as $+4$, and $2$ is the exponent, not the value.",
      },
      {
        question: "What is the value of $\\left(3^{0} + 3^{-2}\\right) \\cdot 3^{2}$?",
        options: ["$1$", "$-72$", "$9$", "$10$"],
        correctAnswer: 3,
        explanation: "$3^{0} = 1$ and $3^{-2} = \\frac{1}{9}$, so the product is $\\left(1 + \\frac{1}{9}\\right) \\cdot 9 = 9 + 1 = 10$. $1$ comes from taking $3^{0}$ as $0$, $-72$ from taking $3^{-2}$ as $-9$, and $9$ from dropping the $3^{-2}$ term.",
      },
      {
        question: "For $m > 1$, $(m^{2})^{k} \\cdot m^{6} = m^{20}$. What is the value of $k$?",
        options: ["$7$", "$12$", "$14$", "$13$"],
        correctAnswer: 0,
        explanation: "The power rule gives $m^{2k}$ and the product rule adds $6$, so $2k + 6 = 20$ and $k = 7$. $12$ adds the exponents $2 + k + 6$ instead of multiplying $2$ by $k$, $14$ stops at $2k = 14$, and $13$ adds $6$ to $20$ instead of subtracting it.",
      },
      {
        question: "A drive that stores $2^{40}$ bytes is divided into equal blocks of $2^{12}$ bytes each. How many blocks does the drive hold?",
        options: ["$2^{52}$", "$2^{480}$", "$2^{28}$", "$1^{28}$"],
        correctAnswer: 2,
        explanation: "The number of blocks is $\\frac{2^{40}}{2^{12}} = 2^{40-12} = 2^{28}$, because a quotient of like bases subtracts exponents. $2^{52}$ adds the exponents, $2^{480}$ multiplies them, and $1^{28}$ wrongly divides the bases as well.",
      },
      {
        question: "For nonzero $x$ and $y$, which expression is equivalent to $\\frac{6x^{5}y^{0}}{2x^{2}}$?",
        options: ["$3x^{7}$", "$4x^{3}$", "$3x^{3}$", "$3x^{3}y$"],
        correctAnswer: 2,
        explanation: "Since $y^{0} = 1$, the expression is $\\frac{6x^{5}}{2x^{2}} = 3x^{5-2} = 3x^{3}$. $3x^{7}$ adds the exponents, $4x^{3}$ subtracts the coefficients instead of dividing them, and $3x^{3}y$ treats $y^{0}$ as $y$.",
      },
    ],
  },
  ["What does $x^{-3}$ equal?"]: {
    kind: "calc",
    more: [
      {
        question: "What is the value of $2^{-2} + 2^{-3}$?",
        options: ["$-\\frac{3}{8}$", "$\\frac{1}{32}$", "$\\frac{3}{8}$", "$-12$"],
        correctAnswer: 2,
        explanation: "Each negative exponent is a reciprocal: $\\frac{1}{4} + \\frac{1}{8} = \\frac{3}{8}$. The negative results treat the exponent as making the value negative ($-4 - 8 = -12$), and $\\frac{1}{32}$ adds the exponents as if the powers were multiplied.",
      },
      {
        question: "If $x = 10$, what is the value of $3x^{-2}$?",
        options: ["$\\frac{3}{100}$", "$\\frac{1}{900}$", "$-300$", "$-\\frac{3}{100}$"],
        correctAnswer: 0,
        explanation: "The exponent applies to $x$ only, so $3x^{-2} = \\frac{3}{x^{2}} = \\frac{3}{100}$. $\\frac{1}{900}$ applies the exponent to $3x$, and both negative values come from thinking a negative exponent makes the result negative.",
      },
      {
        question: "For $x \\neq 0$, which expression is equivalent to $\\frac{7}{x^{4}}$?",
        options: ["$-7x^{4}$", "$7x^{1/4}$", "$7x^{-4}$", "$7^{-4}x$"],
        correctAnswer: 2,
        explanation: "A power in the denominator is a negative exponent: $\\frac{7}{x^{4}} = 7 \\cdot x^{-4}$. $-7x^{4}$ turns the reciprocal into a negative sign, $7x^{1/4}$ confuses a reciprocal with a root, and $7^{-4}x$ puts the exponent on the wrong factor.",
      },
      {
        question: "The brightness of a lamp at a distance of $d$ meters is modeled by $B = 180d^{-2}$. What is $B$ when $d = 3$?",
        options: ["$30$", "$-1620$", "$-1080$", "$20$"],
        correctAnswer: 3,
        explanation: "$d^{-2} = \\frac{1}{d^{2}} = \\frac{1}{9}$, so $B = \\frac{180}{9} = 20$. $30$ divides by $3 \\cdot 2$ instead of $3^{2}$, $-1620$ computes $-180 \\cdot 9$, and $-1080$ multiplies $180$ by $3 \\cdot (-2)$.",
      },
      {
        question: "A quantity is given by $y = kx^{-3}$, where $k$ is a positive constant and $x > 0$. If $x$ is doubled, $y$ is multiplied by what factor?",
        options: ["$\\frac{1}{6}$", "$-8$", "$8$", "$\\frac{1}{8}$"],
        correctAnswer: 3,
        explanation: "Replacing $x$ with $2x$ multiplies $y$ by $2^{-3} = \\frac{1}{2^{3}} = \\frac{1}{8}$. $8$ ignores the reciprocal, $-8$ turns the negative exponent into a negative sign, and $\\frac{1}{6}$ multiplies $2$ by $3$ instead of cubing.",
      },
      {
        question: "What is the value of $(-2)^{-3}$?",
        options: ["$-\\frac{1}{8}$", "$\\frac{1}{8}$", "$8$", "$-8$"],
        correctAnswer: 0,
        explanation: "The negative exponent means reciprocal: $(-2)^{-3} = \\frac{1}{(-2)^{3}} = \\frac{1}{-8} = -\\frac{1}{8}$. The sign comes from the odd power of the negative base, not from the exponent. $\\frac{1}{8}$ loses that sign, and $8$ and $-8$ skip the reciprocal.",
      },
    ],
  },
  ["Simplify $(x^2y^3)^4$."]: {
    kind: "calc",
    more: [
      {
        question: "For positive $x$ and $y$ with $x \\neq 1$, $(x^{k}y^{2})^{5} = x^{20}y^{10}$. What is the value of $k$?",
        options: ["$15$", "$100$", "$4$", "$25$"],
        correctAnswer: 2,
        explanation: "The outside exponent multiplies each inside exponent, so $5k = 20$ and $k = 4$. $15$ comes from adding ($k + 5 = 20$), $100$ multiplies $20$ by $5$, and $25$ adds $5$ to $20$.",
      },
      {
        question: "A cube has an edge length of $3p^{2}q^{4}$, where $p$ and $q$ are positive. Which expression gives the volume of the cube?",
        options: ["$9p^{6}q^{12}$", "$27p^{5}q^{7}$", "$3p^{6}q^{12}$", "$27p^{6}q^{12}$"],
        correctAnswer: 3,
        explanation: "Volume is $(3p^{2}q^{4})^{3} = 3^{3}p^{2 \\cdot 3}q^{4 \\cdot 3} = 27p^{6}q^{12}$. A coefficient of $9$ multiplies $3$ by $3$ instead of cubing, a coefficient of $3$ leaves it uncubed, and $27p^{5}q^{7}$ adds $3$ to each exponent.",
      },
      {
        question: "For $y \\neq 0$, which expression is equivalent to $\\left(\\frac{x^{3}}{y^{2}}\\right)^{4}$?",
        options: ["$\\frac{x^{7}}{y^{6}}$", "$\\frac{x^{12}}{y^{8}}$", "$\\frac{x^{12}}{y^{2}}$", "$\\frac{x^{81}}{y^{16}}$"],
        correctAnswer: 1,
        explanation: "The outside exponent multiplies each inside exponent, top and bottom: $x^{3 \\cdot 4}$ over $y^{2 \\cdot 4}$. $\\frac{x^{7}}{y^{6}}$ adds $4$, $\\frac{x^{12}}{y^{2}}$ leaves the denominator alone, and $\\frac{x^{81}}{y^{16}}$ raises each exponent to the fourth power.",
      },
      {
        question: "Which expression is equivalent to $(-2a^{2}b)^{3}$?",
        options: ["$-6a^{6}b^{3}$", "$-2a^{6}b^{3}$", "$-8a^{6}b^{3}$", "$-8a^{5}b^{4}$"],
        correctAnswer: 2,
        explanation: "Cube every factor: $(-2)^{3} = -8$, $(a^{2})^{3} = a^{6}$, and $b^{3}$. A coefficient of $-6$ multiplies $-2$ by $3$, a coefficient of $-2$ leaves it uncubed, and $a^{5}b^{4}$ adds $3$ to the exponents instead of multiplying.",
      },
      {
        question: "If $x^{2}y^{3} = 5$, what is the value of $x^{6}y^{9}$?",
        options: ["$15$", "$125$", "$25$", "$243$"],
        correctAnswer: 1,
        explanation: "$x^{6}y^{9} = (x^{2}y^{3})^{3} = 5^{3} = 125$, because cubing multiplies each exponent by $3$. $15$ multiplies $5$ by $3$, $25$ squares instead of cubing, and $243$ is $3^{5}$ with the base and exponent swapped.",
      },
      {
        question: "Which expression is equivalent to $(5x^{4}y)^{2}$?",
        options: ["$10x^{8}y^{2}$", "$25x^{8}y^{2}$", "$25x^{6}y^{2}$", "$25x^{16}y$"],
        correctAnswer: 1,
        explanation: "Square every factor: $5^{2} = 25$, $(x^{4})^{2} = x^{8}$, and $y^{2}$. $10x^{8}y^{2}$ doubles the $5$ instead of squaring it, $25x^{6}y^{2}$ adds $2$ to the exponent of $x$, and $25x^{16}y$ squares the exponent $4$ and leaves $y$ unsquared.",
      },
    ],
  },
  ["How do you evaluate a fraction raised to a negative exponent, such as $\\left(\\frac{2}{5}\\right)^{-3}$?"]: {
    kind: "calc",
    more: [
      {
        question: "What is the value of $\\left(\\frac{2}{3}\\right)^{-3}$?",
        options: ["$\\frac{8}{27}$", "$\\frac{27}{8}$", "$-\\frac{8}{27}$", "$-2$"],
        correctAnswer: 1,
        explanation: "Flip the fraction and make the exponent positive: $\\left(\\frac{3}{2}\\right)^{3} = \\frac{27}{8}$. $\\frac{8}{27}$ cubes without flipping, $-\\frac{8}{27}$ also makes the result negative, and $-2$ multiplies $\\frac{2}{3}$ by $-3$.",
      },
      {
        question: "A scale drawing uses the factor $\\left(\\frac{1}{5}\\right)^{-2}$. What is the value of this factor?",
        options: ["$\\frac{1}{25}$", "$25$", "$-25$", "$-\\frac{2}{5}$"],
        correctAnswer: 1,
        explanation: "Flip the fraction and make the exponent positive: $\\left(\\frac{5}{1}\\right)^{2} = 25$. $\\frac{1}{25}$ squares without flipping, $-25$ adds a negative sign that a negative exponent never gives, and $-\\frac{2}{5}$ multiplies by $-2$.",
      },
      {
        question: "What is the value of $\\frac{12}{2^{-2}}$?",
        options: ["$3$", "$-3$", "$-48$", "$48$"],
        correctAnswer: 3,
        explanation: "A negative exponent moves the factor across the fraction bar: $\\frac{12}{2^{-2}} = 12 \\cdot 2^{2} = 48$. $3$ leaves $2^{2}$ in the denominator, and the negative values wrongly read $2^{-2}$ as $-4$ or attach a negative sign.",
      },
      {
        question: "For nonzero $x$ and $y$, which expression is equivalent to $\\frac{x^{-2}}{y^{-5}}$?",
        options: ["$\\frac{x^{2}}{y^{5}}$", "$-\\frac{x^{2}}{y^{5}}$", "$\\frac{1}{x^{2}y^{5}}$", "$\\frac{y^{5}}{x^{2}}$"],
        correctAnswer: 3,
        explanation: "Each factor with a negative exponent crosses the fraction bar: $x^{-2}$ moves down as $x^{2}$ and $y^{-5}$ moves up as $y^{5}$. $\\frac{x^{2}}{y^{5}}$ only drops the signs, the negative version adds a sign, and $\\frac{1}{x^{2}y^{5}}$ moves only $x$.",
      },
      {
        question: "What is the value of $50 \\cdot \\left(\\frac{5}{2}\\right)^{-2}$?",
        options: ["$-8$", "$-250$", "$8$", "$20$"],
        correctAnswer: 2,
        explanation: "$\\left(\\frac{5}{2}\\right)^{-2} = \\left(\\frac{2}{5}\\right)^{2} = \\frac{4}{25}$, and $50 \\cdot \\frac{4}{25} = 8$. $-8$ adds a negative sign, $-250$ multiplies $\\frac{5}{2}$ by $-2$, and $20$ flips the fraction but never squares it.",
      },
      {
        question: "If $\\left(\\frac{a}{3}\\right)^{-2} = \\frac{9}{49}$ and $a > 0$, what is the value of $a$?",
        options: ["$49$", "$\\frac{9}{7}$", "$7$", "$\\frac{1}{7}$"],
        correctAnswer: 2,
        explanation: "Flip the fraction: $\\left(\\frac{3}{a}\\right)^{2} = \\frac{9}{a^{2}} = \\frac{9}{49}$, so $a^{2} = 49$ and $a = 7$. $49$ forgets the square root, $\\frac{9}{7}$ comes from squaring without flipping ($\\frac{a^{2}}{9} = \\frac{9}{49}$), and $\\frac{1}{7}$ flips the answer too.",
      },
    ],
  },
  ["Does an exponent distribute over a sum? What is $(x + y)^{2}$?"]: {
    kind: "calc",
    more: [
      {
        question: "The expression $(x + 5)^{2}$ is rewritten as $x^{2} + bx + 25$. What is the value of $b$?",
        options: ["$0$", "$10$", "$5$", "$25$"],
        correctAnswer: 1,
        explanation: "$(x + 5)^{2} = x^{2} + 2(5)x + 25$, so $b = 10$. $0$ distributes the exponent over the sum and loses the middle term, $5$ forgets to double it, and $25$ repeats the constant.",
      },
      {
        question: "Two numbers $a$ and $b$ satisfy $a + b = 6$ and $a^{2} + b^{2} = 20$. What is the value of $ab$?",
        options: ["$16$", "$28$", "$8$", "$13$"],
        correctAnswer: 2,
        explanation: "$(a + b)^{2} = a^{2} + 2ab + b^{2}$, so $36 = 20 + 2ab$ and $ab = 8$. $16$ forgets to halve $2ab$, $28$ adds $36 + 20$ before halving, and $13$ never squares the $6$.",
      },
      {
        question: "Which expression is equivalent to $(3x)^{2} + (x + 3)^{2}$?",
        options: ["$10x^{2} + 6x + 9$", "$4x^{2} + 6x + 9$", "$10x^{2} + 9$", "$10x^{2} + 3x + 9$"],
        correctAnswer: 0,
        explanation: "The exponent distributes over the product, $(3x)^{2} = 9x^{2}$, but the sum needs a middle term: $(x + 3)^{2} = x^{2} + 6x + 9$. The total is $10x^{2} + 6x + 9$. $4x^{2}$ leaves the $3$ unsquared, and the others drop or halve the $6x$.",
      },
      {
        question: "Each side of a square of side $x$ centimeters is lengthened by $4$ centimeters. By how many square centimeters does the area increase?",
        options: ["$4x + 16$", "$8x + 16$", "$8x + 4$", "$2x + 16$"],
        correctAnswer: 1,
        explanation: "The new area is $(x + 4)^{2} = x^{2} + 8x + 16$, so the increase over $x^{2}$ is $8x + 16$. The middle term is $2 \\cdot 4 \\cdot x$: the versions with $4x$ or $2x$ get it wrong, and $8x + 4$ leaves the $4$ unsquared.",
      },
      {
        question: "If $(2x + 3)^{2} = ax^{2} + bx + c$ for all $x$, what is the value of $a + b + c$?",
        options: ["$13$", "$19$", "$17$", "$25$"],
        correctAnswer: 3,
        explanation: "$(2x + 3)^{2} = 4x^{2} + 12x + 9$, so $a + b + c = 4 + 12 + 9 = 25$. $13$ has no middle term, $19$ uses $6x$ without doubling, and $17$ leaves $2$ and $3$ unsquared.",
      },
      {
        question: "Two numbers $x$ and $y$ satisfy $x - y = 4$ and $xy = 6$. What is the value of $x^{2} + y^{2}$?",
        options: ["$28$", "$16$", "$4$", "$22$"],
        correctAnswer: 0,
        explanation: "$(x - y)^{2} = x^{2} - 2xy + y^{2}$, so $16 = x^{2} + y^{2} - 12$ and $x^{2} + y^{2} = 28$. $16$ treats $(x - y)^{2}$ as the answer with no middle term, $4$ subtracts $12$ instead of adding, and $22$ adds $xy$ only once.",
      },
    ],
  },
  ["Powers of the same base are ADDED, as in $2^{x+2} + 2^{x}$. How do you combine them?"]: {
    kind: "calc",
    more: [
      {
        question: "If $2^{x+3} + 2^{x} = 72$, what is the value of $x$?",
        options: ["$8$", "$6$", "$9$", "$3$"],
        correctAnswer: 3,
        explanation: "Factor out $2^{x}$: $2^{x}(2^{3} + 1) = 9 \\cdot 2^{x} = 72$, so $2^{x} = 8$ and $x = 3$. $8$ is $2^{x}$, not $x$, $6$ is $x + 3$, and $9$ is the factor in front of $2^{x}$.",
      },
      {
        question: "For every value of $x$, $3^{x+2} - 3^{x} = k \\cdot 3^{x}$. What is the value of $k$?",
        options: ["$9$", "$8$", "$2$", "$6$"],
        correctAnswer: 1,
        explanation: "Factor out $3^{x}$: $3^{x}(3^{2} - 1) = 8 \\cdot 3^{x}$, so $k = 8$. $9$ forgets the $-1$ left by the second term, $2$ subtracts the exponents, and $6$ takes $3^{2}$ as $3 \\cdot 2$.",
      },
      {
        question: "If $2^{x+1} + 2^{x} = 48$, what is the value of $2^{x+2}$?",
        options: ["$16$", "$32$", "$64$", "$6$"],
        correctAnswer: 2,
        explanation: "$2^{x}(2 + 1) = 3 \\cdot 2^{x} = 48$, so $2^{x} = 16$ and $2^{x+2} = 4 \\cdot 16 = 64$. $16$ stops at $2^{x}$, $32$ is $2^{x+1}$, and $6$ is the exponent $x + 2$.",
      },
      {
        question: "If $4^{x+1} + 4^{x} = 80$, what is the value of $4^{x-1}$?",
        options: ["$16$", "$2$", "$4$", "$20$"],
        correctAnswer: 2,
        explanation: "$4^{x}(4 + 1) = 5 \\cdot 4^{x} = 80$, so $4^{x} = 16$ and $4^{x-1} = \\frac{16}{4} = 4$. $16$ stops at $4^{x}$, $2$ is the value of $x$, and $20$ divides $80$ by $4$ instead of $5$.",
      },
      {
        question: "For every integer $n$, which expression is equivalent to $3^{n+1} + 3^{n+1} + 3^{n+1}$?",
        options: ["$3^{3n+3}$", "$9^{n+1}$", "$27^{n+1}$", "$3^{n+2}$"],
        correctAnswer: 3,
        explanation: "Three equal terms give $3 \\cdot 3^{n+1} = 3^{n+2}$; exponents add only in this multiplication. $3^{3n+3}$ adds the exponents of added powers, and $9^{n+1}$ and $27^{n+1}$ combine the bases instead.",
      },
      {
        question: "If $10^{x+2} - 10^{x} = 9900$, what is the value of $10^{x+1}$?",
        options: ["$100$", "$990$", "$110$", "$1000$"],
        correctAnswer: 3,
        explanation: "$10^{x}(10^{2} - 1) = 99 \\cdot 10^{x} = 9900$, so $10^{x} = 100$ and $10^{x+1} = 1000$. $100$ stops at $10^{x}$, $990$ just divides $9900$ by $10$, and $110$ uses a factor of $90$ instead of $99$.",
      },
    ],
  },
  ["How do you simplify a quotient such as $\\frac{5^{n+1} - 5^{n}}{5^{n-1}}$ that should not depend on $n$?"]: {
    kind: "calc",
    more: [
      {
        question: "For every integer $n$, what is the value of $\\frac{2^{n+2} + 2^{n}}{2^{n-1}}$?",
        options: ["$5$", "$\\frac{5}{2}$", "$10$", "$6$"],
        correctAnswer: 2,
        explanation: "The top is $2^{n}(4 + 1) = 5 \\cdot 2^{n}$ and the bottom is $\\frac{2^{n}}{2}$, so the value is $5 \\cdot 2 = 10$. $5$ forgets the $2$ from the bottom, $\\frac{5}{2}$ divides by it instead of multiplying, and $6$ takes the top factor as $2^{2} + 2$.",
      },
      {
        question: "For every integer $n$, the expression $\\frac{4^{n+1} - 4^{n}}{4^{n-1}}$ equals the same constant. What is the constant?",
        options: ["$12$", "$3$", "$16$", "$\\frac{3}{4}$"],
        correctAnswer: 0,
        explanation: "The top is $4^{n}(4 - 1) = 3 \\cdot 4^{n}$ and the bottom is $\\frac{4^{n}}{4}$, so the value is $3 \\cdot 4 = 12$. $3$ forgets the $4$ from the bottom, $\\frac{3}{4}$ divides by it, and $16$ forgets the $-1$ in the top factor.",
      },
      {
        question: "For every integer $n$, what is the value of $\\frac{3^{n+1} + 3^{n}}{3^{n+2}}$?",
        options: ["$36$", "$\\frac{4}{9}$", "$4$", "$\\frac{4}{3}$"],
        correctAnswer: 1,
        explanation: "The top is $3^{n}(3 + 1) = 4 \\cdot 3^{n}$ and the bottom is $9 \\cdot 3^{n}$, so the value is $\\frac{4}{9}$. $36$ multiplies by $9$ instead of dividing, $4$ ignores the $9$ from the bottom, and $\\frac{4}{3}$ uses $3$ in place of $3^{2}$.",
      },
      {
        question: "For every integer $n$, what is the value of $\\frac{10^{n+1} - 10^{n}}{10^{n-2}}$?",
        options: ["$900$", "$90$", "$9$", "$0.09$"],
        correctAnswer: 0,
        explanation: "The top is $10^{n}(10 - 1) = 9 \\cdot 10^{n}$ and the bottom is $\\frac{10^{n}}{100}$, so the value is $9 \\cdot 100 = 900$. $9$ forgets the $100$ from the bottom, $90$ uses $10$ instead of $10^{2}$, and $0.09$ divides by $100$.",
      },
      {
        question: "For every integer $n$, what is the value of $\\frac{3^{n+3} - 3^{n+1}}{3^{n}}$?",
        options: ["$9$", "$24$", "$8$", "$72$"],
        correctAnswer: 1,
        explanation: "The top is $3^{n}(3^{3} - 3) = 24 \\cdot 3^{n}$, and dividing by $3^{n}$ leaves $24$. $9$ subtracts the exponents of the two top terms to get $3^{2}$, $8$ divides by an extra $3$, and $72$ multiplies by an extra $3$.",
      },
      {
        question: "For a certain integer $k$, $\\frac{2^{n+k} + 2^{n}}{2^{n-1}} = 18$ for every integer $n$. What is the value of $k$?",
        options: ["$3$", "$8$", "$9$", "$4$"],
        correctAnswer: 0,
        explanation: "The top is $2^{n}(2^{k} + 1)$ and the bottom is $\\frac{2^{n}}{2}$, so $2(2^{k} + 1) = 18$, giving $2^{k} = 8$ and $k = 3$. $8$ is $2^{k}$, $9$ is $2^{k} + 1$, and $4$ comes from subtracting the $2$ from $18$ to get $2^{k} = 16$.",
      },
    ],
  },
  ["What are the two requirements for a number written in scientific notation, $a \\times 10^{n}$?"]: {
    kind: "calc",
    more: [
      {
        question: "A stadium sold $620{,}000$ tickets in one season. Which of the following shows that number in scientific notation?",
        options: ["$62 \\times 10^{4}$", "$6.2 \\times 10^{-5}$", "$6.2 \\times 10^{5}$", "$6.2 \\times 10^{6}$"],
        correctAnswer: 2,
        explanation: "The decimal point moves $5$ places to leave $6.2$, and a large number has a positive exponent. $62 \\times 10^{4}$ has the right value but its front number is not below $10$, $6.2 \\times 10^{-5}$ is a tiny number, and $6.2 \\times 10^{6}$ counts one place too many.",
      },
      {
        question: "Which of the following numbers is NOT written correctly in scientific notation?",
        options: ["$3.0 \\times 10^{8}$", "$9.99 \\times 10^{-2}$", "$1.0 \\times 10^{-7}$", "$12.5 \\times 10^{3}$"],
        correctAnswer: 3,
        explanation: "The front number must be at least $1$ and less than $10$, and $12.5$ is not; it should be $1.25 \\times 10^{4}$. The other three have front numbers $3.0$, $9.99$ and $1.0$, all in range, and integer exponents; a negative exponent is allowed.",
      },
      {
        question: "A thread is $0.000075$ meters thick. Which of the following shows this thickness in scientific notation?",
        options: ["$7.5 \\times 10^{-4}$", "$75 \\times 10^{-6}$", "$7.5 \\times 10^{5}$", "$7.5 \\times 10^{-5}$"],
        correctAnswer: 3,
        explanation: "The decimal point moves $5$ places right to leave $7.5$, and a small number has a negative exponent. $7.5 \\times 10^{-4}$ counts only the zeros after the point, $75 \\times 10^{-6}$ has a front number that is not below $10$, and $7.5 \\times 10^{5}$ is a large number.",
      },
      {
        question: "A calculation ends with $0.36 \\times 10^{5}$. Which of the following is the same number in proper scientific notation?",
        options: ["$3.6 \\times 10^{6}$", "$3.6 \\times 10^{4}$", "$36 \\times 10^{3}$", "$3.6 \\times 10^{-4}$"],
        correctAnswer: 1,
        explanation: "Making the front number $10$ times larger ($0.36$ to $3.6$) means lowering the exponent by one: $3.6 \\times 10^{4} = 36{,}000$. $3.6 \\times 10^{6}$ moves the exponent the wrong way, $36 \\times 10^{3}$ has a front number of $10$ or more, and $3.6 \\times 10^{-4}$ changes the sign of the exponent.",
      },
      {
        question: "A measurement is recorded as $450 \\times 10^{-6}$ meters. Which of the following is the same length in proper scientific notation?",
        options: ["$4.5 \\times 10^{-4}$", "$4.5 \\times 10^{-8}$", "$4.5 \\times 10^{-6}$", "$45 \\times 10^{-5}$"],
        correctAnswer: 0,
        explanation: "$450 = 4.5 \\times 10^{2}$, so the number is $4.5 \\times 10^{-6 + 2} = 4.5 \\times 10^{-4}$. $4.5 \\times 10^{-8}$ moves the exponent the wrong way, $4.5 \\times 10^{-6}$ changes the front number without changing the exponent, and $45 \\times 10^{-5}$ still has a front number of $10$ or more.",
      },
      {
        question: "The distance $93{,}000{,}000$ miles is written in scientific notation as $9.3 \\times 10^{n}$. What is the value of $n$?",
        options: ["$7$", "$6$", "$8$", "$-7$"],
        correctAnswer: 0,
        explanation: "The decimal point moves $7$ places left to leave $9.3$, so $n = 7$ ($10^{7}$ is ten million, and $9.3$ of them is $93$ million). $6$ counts only the zeros, $8$ counts every digit, and $-7$ would describe a number far below $1$.",
      },
    ],
  },
  ["How do you multiply or divide two numbers in scientific notation?"]: {
    kind: "calc",
    more: [
      {
        question: "A machine stamps $2.5 \\times 10^{3}$ sheets per day, and each sheet holds $6 \\times 10^{4}$ dots. How many dots does the machine stamp per day?",
        options: ["$1.5 \\times 10^{6}$", "$1.5 \\times 10^{8}$", "$1.5 \\times 10^{13}$", "$8.5 \\times 10^{7}$"],
        correctAnswer: 1,
        explanation: "$2.5 \\times 6 = 15$ and $10^{3} \\cdot 10^{4} = 10^{7}$, so the product is $15 \\times 10^{7} = 1.5 \\times 10^{8}$. $1.5 \\times 10^{6}$ lowers the exponent when the decimal moves left, $1.5 \\times 10^{13}$ multiplies the exponents, and $8.5 \\times 10^{7}$ adds the front numbers.",
      },
      {
        question: "A chain of $6 \\times 10^{3}$ stores earns a total of $3 \\times 10^{8}$ dollars in a year. What is the average amount earned per store, in dollars?",
        options: ["$5 \\times 10^{5}$", "$5 \\times 10^{6}$", "$5 \\times 10^{4}$", "$2 \\times 10^{-5}$"],
        correctAnswer: 2,
        explanation: "$\\frac{3}{6} = 0.5$ and $10^{8 - 3} = 10^{5}$, so the quotient is $0.5 \\times 10^{5} = 5 \\times 10^{4}$. $5 \\times 10^{5}$ changes $0.5$ to $5$ without lowering the exponent, $5 \\times 10^{6}$ raises it instead, and $2 \\times 10^{-5}$ divides the stores by the dollars.",
      },
      {
        question: "A drop of dye has a volume of $8 \\times 10^{-3}$ liters, and pigment makes up a fraction $5 \\times 10^{-4}$ of that volume. How many liters of pigment are in the drop?",
        options: ["$4 \\times 10^{-8}$", "$4 \\times 10^{13}$", "$1.3 \\times 10^{-6}$", "$4 \\times 10^{-6}$"],
        correctAnswer: 3,
        explanation: "$8 \\times 5 = 40$ and $10^{-3} \\cdot 10^{-4} = 10^{-7}$, so the product is $40 \\times 10^{-7} = 4 \\times 10^{-6}$. $4 \\times 10^{-8}$ moves the exponent the wrong way, $4 \\times 10^{13}$ multiplies the exponents to get $12$, and $1.3 \\times 10^{-6}$ adds $8 + 5$.",
      },
      {
        question: "A tank holds $9 \\times 10^{5}$ liters of a solution that is poured into vials of $4.5 \\times 10^{-2}$ liters each. How many vials can be filled?",
        options: ["$2 \\times 10^{3}$", "$2 \\times 10^{-7}$", "$4.5 \\times 10^{7}$", "$2 \\times 10^{7}$"],
        correctAnswer: 3,
        explanation: "$\\frac{9}{4.5} = 2$ and the exponents subtract: $5 - (-2) = 7$, so $2 \\times 10^{7}$ vials. $2 \\times 10^{3}$ computes $5 - 2$ and loses the negative sign, $2 \\times 10^{-7}$ subtracts in the wrong order, and $4.5 \\times 10^{7}$ subtracts the front numbers.",
      },
      {
        question: "A rectangular chip measures $4 \\times 10^{-3}$ meters by $7 \\times 10^{-2}$ meters. What is its area, in square meters?",
        options: ["$2.8 \\times 10^{-4}$", "$2.8 \\times 10^{-6}$", "$1.1 \\times 10^{-4}$", "$2.8 \\times 10^{7}$"],
        correctAnswer: 0,
        explanation: "$4 \\times 7 = 28$ and $10^{-3} \\cdot 10^{-2} = 10^{-5}$, so the area is $28 \\times 10^{-5} = 2.8 \\times 10^{-4}$. $2.8 \\times 10^{-6}$ lowers the exponent instead of raising it, $1.1 \\times 10^{-4}$ adds $4 + 7$, and $2.8 \\times 10^{7}$ multiplies the exponents to get $6$.",
      },
      {
        question: "A drive stores $1.2 \\times 10^{10}$ bytes in files of $4 \\times 10^{6}$ bytes each, with no space left over. How many files are on the drive?",
        options: ["$3 \\times 10^{4}$", "$3 \\times 10^{5}$", "$4.8 \\times 10^{16}$", "$3 \\times 10^{3}$"],
        correctAnswer: 3,
        explanation: "$\\frac{1.2}{4} = 0.3$ and $10^{10 - 6} = 10^{4}$, so the quotient is $0.3 \\times 10^{4} = 3 \\times 10^{3}$. $3 \\times 10^{4}$ changes $0.3$ to $3$ without lowering the exponent, $3 \\times 10^{5}$ raises it instead, and $4.8 \\times 10^{16}$ multiplies the two numbers.",
      },
    ],
  },
  ["How do you add or subtract numbers in scientific notation?"]: {
    kind: "calc",
    more: [
      {
        question: "A warehouse holds $4.8 \\times 10^{6}$ boxes, and a shipment adds $5 \\times 10^{5}$ more. How many boxes does it hold now?",
        options: ["$5.3 \\times 10^{6}$", "$9.8 \\times 10^{6}$", "$9.8 \\times 10^{11}$", "$4.85 \\times 10^{6}$"],
        correctAnswer: 0,
        explanation: "Match the exponents: $5 \\times 10^{5} = 0.5 \\times 10^{6}$, and $4.8 + 0.5 = 5.3$. $9.8 \\times 10^{6}$ adds $4.8 + 5$ directly, $9.8 \\times 10^{11}$ also adds the exponents, and $4.85 \\times 10^{6}$ shifts the decimal one place too far.",
      },
      {
        question: "A reservoir holds $7.5 \\times 10^{4}$ liters of water, and $5 \\times 10^{3}$ liters are drained. How many liters remain?",
        options: ["$2.5 \\times 10^{4}$", "$7 \\times 10^{4}$", "$2.5 \\times 10^{1}$", "$7.45 \\times 10^{4}$"],
        correctAnswer: 1,
        explanation: "$5 \\times 10^{3} = 0.5 \\times 10^{4}$, and $7.5 - 0.5 = 7$, so the result is $7 \\times 10^{4}$ ($75{,}000 - 5{,}000 = 70{,}000$). $2.5 \\times 10^{4}$ subtracts $7.5 - 5$ directly, $2.5 \\times 10^{1}$ also subtracts the exponents, and $7.45 \\times 10^{4}$ rewrites the second number as $0.05 \\times 10^{4}$.",
      },
      {
        question: "One wire is $2 \\times 10^{-3}$ meters thick and its coating adds $4 \\times 10^{-4}$ meters. What is the total thickness, in meters?",
        options: ["$6 \\times 10^{-4}$", "$6 \\times 10^{-7}$", "$2.4 \\times 10^{-3}$", "$2.04 \\times 10^{-3}$"],
        correctAnswer: 2,
        explanation: "$4 \\times 10^{-4} = 0.4 \\times 10^{-3}$, and $2 + 0.4 = 2.4$, so the total is $2.4 \\times 10^{-3}$ ($0.002 + 0.0004$). $6 \\times 10^{-4}$ adds $2 + 4$ directly, $6 \\times 10^{-7}$ also adds the exponents, and $2.04 \\times 10^{-3}$ shifts the decimal one place too far.",
      },
      {
        question: "A city of $9.6 \\times 10^{7}$ people gains $8 \\times 10^{6}$ more. What is the new population, in scientific notation?",
        options: ["$1.76 \\times 10^{8}$", "$1.04 \\times 10^{8}$", "$1.04 \\times 10^{6}$", "$9.68 \\times 10^{7}$"],
        correctAnswer: 1,
        explanation: "$8 \\times 10^{6} = 0.8 \\times 10^{7}$, and $9.6 + 0.8 = 10.4$. Then $10.4 \\times 10^{7} = 1.04 \\times 10^{8}$. $1.76 \\times 10^{8}$ adds $9.6 + 8$ directly, $1.04 \\times 10^{6}$ lowers the exponent when the decimal moves left, and $9.68 \\times 10^{7}$ uses $0.08$ instead of $0.8$.",
      },
      {
        question: "A film is $3.2 \\times 10^{-5}$ meters thick. Polishing removes $2 \\times 10^{-6}$ meters. What thickness remains, in meters?",
        options: ["$1.2 \\times 10^{-5}$", "$1.2 \\times 10^{1}$", "$3.18 \\times 10^{-5}$", "$3 \\times 10^{-5}$"],
        correctAnswer: 3,
        explanation: "$2 \\times 10^{-6} = 0.2 \\times 10^{-5}$, and $3.2 - 0.2 = 3$, so $3 \\times 10^{-5}$ meters remain. $1.2 \\times 10^{-5}$ subtracts $3.2 - 2$ directly, $1.2 \\times 10^{1}$ also subtracts the exponents, and $3.18 \\times 10^{-5}$ uses $0.02$ instead of $0.2$.",
      },
      {
        question: "A student wants to add $5.4 \\times 10^{6} + 3 \\times 10^{4}$ by matching the exponents first. Which rewriting of the sum is correct?",
        options: ["$5.4 \\times 10^{6} + 0.03 \\times 10^{6}$", "$5.4 \\times 10^{6} + 0.3 \\times 10^{6}$", "$5.4 \\times 10^{6} + 300 \\times 10^{6}$", "$5.4 \\times 10^{6} + 30 \\times 10^{6}$"],
        correctAnswer: 0,
        explanation: "Raising the exponent from $4$ to $6$ means moving the decimal two places left: $3 \\times 10^{4} = 0.03 \\times 10^{6}$ (both are $30{,}000$). $0.3 \\times 10^{6}$ moves it only one place, and $300 \\times 10^{6}$ and $30 \\times 10^{6}$ move it right, which makes the number larger.",
      },
    ],
  },
  ["A scientific-notation question gives a rate per hour and asks for the rate per second (or gives grams and asks about kilograms). What comes first?"]: {
    kind: "calc",
    more: [
      {
        question: "A factory makes $1.8 \\times 10^{5}$ bolts per hour at a steady rate. There are $3.6 \\times 10^{3}$ seconds in an hour. How many bolts does it make per second?",
        options: ["$3 \\times 10^{3}$", "$5 \\times 10^{1}$", "$6.48 \\times 10^{8}$", "$5 \\times 10^{2}$"],
        correctAnswer: 1,
        explanation: "Per second is per hour divided by the seconds in an hour: $\\frac{1.8 \\times 10^{5}}{3.6 \\times 10^{3}} = 0.5 \\times 10^{2} = 5 \\times 10^{1}$. $3 \\times 10^{3}$ is the rate per minute, $6.48 \\times 10^{8}$ multiplies instead of dividing, and $5 \\times 10^{2}$ changes $0.5$ to $5$ without lowering the exponent.",
      },
      {
        question: "A bag holds $4.5 \\times 10^{-2}$ kilograms of sand, and one grain has a mass of $1.5 \\times 10^{-3}$ grams. One kilogram is $10^{3}$ grams. About how many grains are in the bag?",
        options: ["$3 \\times 10^{4}$", "$3 \\times 10^{1}$", "$3 \\times 10^{-2}$", "$3 \\times 10^{7}$"],
        correctAnswer: 0,
        explanation: "Convert first: $4.5 \\times 10^{-2}$ kilograms is $4.5 \\times 10^{1}$ grams. Then $\\frac{4.5 \\times 10^{1}}{1.5 \\times 10^{-3}} = 3 \\times 10^{4}$. $3 \\times 10^{1}$ divides with no conversion, $3 \\times 10^{-2}$ divides by $10^{3}$ instead of multiplying, and $3 \\times 10^{7}$ converts twice.",
      },
      {
        question: "A pump delivers $8 \\times 10^{-2}$ liters of fluid per second at a steady rate. There are $3.6 \\times 10^{3}$ seconds in an hour. How many liters does it deliver per hour?",
        options: ["$4.8 \\times 10^{0}$", "$2.2 \\times 10^{-5}$", "$2.88 \\times 10^{2}$", "$2.88 \\times 10^{0}$"],
        correctAnswer: 2,
        explanation: "An hour has more seconds, so multiply: $(8 \\times 10^{-2})(3.6 \\times 10^{3}) = 28.8 \\times 10^{1} = 2.88 \\times 10^{2}$. $4.8 \\times 10^{0}$ is the amount per minute, $2.2 \\times 10^{-5}$ divides instead of multiplying, and $2.88 \\times 10^{0}$ lowers the exponent when the decimal moves left.",
      },
      {
        question: "A motor turns $9 \\times 10^{4}$ times per minute. A minute is $60$ seconds. How many times does the motor turn per second?",
        options: ["$1.5 \\times 10^{3}$", "$5.4 \\times 10^{6}$", "$2.5 \\times 10^{1}$", "$1.5 \\times 10^{4}$"],
        correctAnswer: 0,
        explanation: "$\\frac{9 \\times 10^{4}}{6 \\times 10^{1}} = 1.5 \\times 10^{3}$, or $90{,}000 \\div 60 = 1{,}500$. $5.4 \\times 10^{6}$ multiplies by $60$, $2.5 \\times 10^{1}$ divides by $3{,}600$ as if the rate were per hour, and $1.5 \\times 10^{4}$ drops the power of ten in $60$.",
      },
      {
        question: "A probe travels at a steady $1.5 \\times 10^{4}$ meters per second. One kilometer is $10^{3}$ meters. How many kilometers does the probe travel in $2 \\times 10^{2}$ seconds?",
        options: ["$3 \\times 10^{6}$", "$3 \\times 10^{3}$", "$3 \\times 10^{9}$", "$7.5 \\times 10^{1}$"],
        correctAnswer: 1,
        explanation: "Distance is $(1.5 \\times 10^{4})(2 \\times 10^{2}) = 3 \\times 10^{6}$ meters, and dividing by $10^{3}$ gives $3 \\times 10^{3}$ kilometers. $3 \\times 10^{6}$ is the distance in meters, $3 \\times 10^{9}$ multiplies by $10^{3}$, and $7.5 \\times 10^{1}$ divides the speed by the time.",
      },
      {
        question: "A river carries $2.5 \\times 10^{2}$ cubic meters of water past a bridge each second. One day is $8.64 \\times 10^{4}$ seconds. How many cubic meters pass the bridge in one day?",
        options: ["$9 \\times 10^{5}$", "$1.5 \\times 10^{4}$", "$2.16 \\times 10^{7}$", "$2.16 \\times 10^{5}$"],
        correctAnswer: 2,
        explanation: "$(2.5 \\times 10^{2})(8.64 \\times 10^{4}) = 21.6 \\times 10^{6} = 2.16 \\times 10^{7}$. $9 \\times 10^{5}$ is the amount in one hour ($3.6 \\times 10^{3}$ seconds), $1.5 \\times 10^{4}$ is the amount in one minute, and $2.16 \\times 10^{5}$ lowers the exponent when the decimal moves left.",
      },
    ],
  },
}
