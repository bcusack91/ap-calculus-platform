import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-radicals-rational-exponents`: one per card, keyed by the
 * card's exact front text. Moved here with the cards when the topic was cut
 * (scripts/flashcard-checks/move-checks.ts).
 */
export const checks: Record<string, CardCheck> = {
  ["How do you convert between radical and exponential notation?"]: {
    question: "For $y > 0$, the radical $\\sqrt[5]{y^{3}}$ is rewritten with a fractional exponent. Which power of $y$ is it?",
    options: ["$y^{3/5}$", "$y^{5/3}$", "$y^{15}$", "$y^{2}$"],
    correctAnswer: 0,
    explanation: "The index of the radical is the denominator and the power inside is the numerator, so $\\sqrt[5]{y^{3}} = y^{3/5}$. The answer $y^{5/3}$ swaps the index and the power, $y^{15}$ multiplies them, and $y^{2}$ subtracts them.",
  },
  ["How do you rationalize the denominator of $\\frac{5}{\\sqrt{3}}$?"]: {
    question: "Which of the following is equal to $\\frac{12}{\\sqrt{6}}$ and has no radical in the denominator?",
    options: ["$12\\sqrt{6}$", "$2\\sqrt{6}$", "$\\frac{\\sqrt{6}}{2}$", "$72\\sqrt{6}$"],
    correctAnswer: 1,
    explanation: "Multiplying top and bottom by $\\sqrt{6}$ gives $\\frac{12\\sqrt{6}}{6} = 2\\sqrt{6}$. The answer $12\\sqrt{6}$ multiplies the top only and forgets the $6$ now in the denominator, $\\frac{\\sqrt{6}}{2}$ is the reciprocal of the correct value, and $72\\sqrt{6}$ multiplies by the $6$ where it should divide.",
  },
  ["What is $\\sqrt{a} \\cdot \\sqrt{b}$ equal to?"]: {
    question: "A rectangle has a length of $\\sqrt{3}$ meters and a width of $\\sqrt{12}$ meters. What is its area, in square meters?",
    options: ["$36$", "$\\sqrt{15}$", "$18$", "$6$"],
    correctAnswer: 3,
    explanation: "The product of square roots is the square root of the product: $\\sqrt{3} \\cdot \\sqrt{12} = \\sqrt{36} = 6$. The value $36$ multiplies the radicands and forgets the root, $\\sqrt{15}$ adds the radicands, and $18$ halves $36$ where a square root is needed.",
  },
  ["What is $8^{2/3}$?"]: {
    question: "What is the value of $81^{3/4}$?",
    options: ["$27$", "$3$", "$108$", "$9$"],
    correctAnswer: 0,
    explanation: "The denominator is the root and the numerator is the power: $\\sqrt[4]{81} = 3$ and $3^{3} = 27$. The value $3$ stops after the fourth root, $9$ takes a square root where a fourth root is needed, and $108$ multiplies $81$ by $\\frac{4}{3}$.",
  },
  ["How do you simplify $\\sqrt{50}$?"]: {
    question: "A square garden has an area of $72$ square feet. What is the length of one side, in feet, in simplest radical form?",
    options: ["$2\\sqrt{6}$", "$36\\sqrt{2}$", "$6\\sqrt{12}$", "$6\\sqrt{2}$"],
    correctAnswer: 3,
    explanation: "The side is $\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt{2}$. The answer $36\\sqrt{2}$ pulls out $36$ without taking its root, $6\\sqrt{12}$ splits $72$ as $6 \\cdot 12$ and moves the $6$ outside unchanged, and $2\\sqrt{6}$ swaps the two numbers.",
  },
  ["How do you rationalize a denominator with two terms, such as $\\frac{2}{3 + \\sqrt{2}}$?"]: {
    question: "Which of the following is equal to $\\frac{10}{4 + \\sqrt{6}}$?",
    options: ["$40 - 10\\sqrt{6}$", "$4 + \\sqrt{6}$", "$4 - \\sqrt{6}$", "$40 - \\sqrt{6}$"],
    correctAnswer: 2,
    explanation: "Multiply top and bottom by the conjugate $4 - \\sqrt{6}$: the bottom becomes $16 - 6 = 10$, and $\\frac{10(4 - \\sqrt{6})}{10} = 4 - \\sqrt{6}$. The answer $40 - 10\\sqrt{6}$ forgets the new denominator, $4 + \\sqrt{6}$ is the original denominator and not the conjugate, and $40 - \\sqrt{6}$ divides only the last term of the top by $10$.",
  },
  ["How do you write $\\frac{1}{\\sqrt{x}}$ and $x\\sqrt{x}$ as single powers of $x$?"]: {
    question: "For $x > 0$, the quotient $\\frac{\\sqrt{x}}{x^{2}}$ can be written as a single power of $x$. Which power is it?",
    options: ["$x^{3/2}$", "$x^{-3/2}$", "$x^{5/2}$", "$x^{1/4}$"],
    correctAnswer: 1,
    explanation: "Write the radical as $x^{1/2}$ and subtract exponents for a quotient: $x^{1/2 - 2} = x^{-3/2}$. The answer $x^{3/2}$ subtracts in the wrong order, $x^{5/2}$ adds the exponents as if multiplying, and $x^{1/4}$ divides one exponent by the other.",
  },
  ["How do you apply a fractional exponent to a term with a coefficient, such as $(32x^{10})^{2/5}$?"]: {
    question: "A student applies the outer exponent to each factor of $(16x^{12})^{3/4}$, where $x > 0$. What is the simplified result?",
    options: ["$16x^{9}$", "$12x^{9}$", "$8x^{16}$", "$8x^{9}$"],
    correctAnswer: 3,
    explanation: "The exponent applies to the coefficient and to the variable: $16^{3/4} = 2^{3} = 8$ and $(x^{12})^{3/4} = x^{9}$. The answer $16x^{9}$ leaves the coefficient untouched, $12x^{9}$ multiplies $16$ by $\\frac{3}{4}$, and $8x^{16}$ multiplies the exponent $12$ by $\\frac{4}{3}$.",
  },
  ["How do you simplify a cube root with variables, such as $\\sqrt[3]{40a^{5}}$?"]: {
    question: "With every perfect cube pulled out of the radical, what does $\\sqrt[3]{24a^{7}}$ become?",
    options: ["$2a^{2}\\sqrt[3]{3a}$", "$2a^{3}\\sqrt[3]{3a}$", "$8a^{2}\\sqrt[3]{3a}$", "$2a^{2}\\sqrt[3]{6a}$"],
    correctAnswer: 0,
    explanation: "Pull out perfect cubes: $24 = 8 \\cdot 3$ and $a^{7} = a^{6} \\cdot a$, so the result is $2a^{2}\\sqrt[3]{3a}$. Taking out $a^{3}$ halves the exponent $6$ as for a square root, taking out $8$ forgets to take its cube root, and $2a^{2}\\sqrt[3]{6a}$ splits $24$ as $4 \\cdot 6$ and takes a square root of $4$.",
  },
  ["How do you simplify a radical inside a radical, such as $\\sqrt{3\\sqrt[3]{3}}$?"]: {
    question: "For $x > 0$, working from the inside out, what single power of $x$ equals $\\sqrt[3]{x\\sqrt{x}}$?",
    options: ["$x^{1/6}$", "$x^{3/2}$", "$x^{1/2}$", "$x^{9/2}$"],
    correctAnswer: 2,
    explanation: "Inside, $x \\cdot x^{1/2} = x^{3/2}$, and the cube root divides the exponent by $3$: $x^{1/2}$. The answer $x^{1/6}$ leaves out the factor of $x$ in front of the inner root, $x^{3/2}$ stops before the cube root, and $x^{9/2}$ multiplies by $3$ where it should divide.",
  },
  ["You reach $y^{-1/2} = 3$ while solving. What is $y$?"]: {
    question: "While solving a problem, a student reaches the line $w^{-1/2} = 5$, where $w > 0$. What number is $w$?",
    options: ["$25$", "$0.04$", "$-25$", "$0.2$"],
    correctAnswer: 1,
    explanation: "The negative exponent is a reciprocal, so $w^{1/2} = \\frac{1}{5}$, and squaring gives $w = \\frac{1}{25} = 0.04$. The value $25$ ignores the negative sign in the exponent, $-25$ turns it into a negative number, and $0.2$ takes the reciprocal but never squares.",
  },
  ["Can you add $\\sqrt{2} + \\sqrt{8}$ by adding under one radical?"]: {
    question: "Which of the following is equal to $\\sqrt{12} + \\sqrt{27}$?",
    options: ["$\\sqrt{39}$", "$5\\sqrt{3}$", "$13\\sqrt{3}$", "$5\\sqrt{6}$"],
    correctAnswer: 1,
    explanation: "Simplify each radical first: $2\\sqrt{3} + 3\\sqrt{3} = 5\\sqrt{3}$. The answer $\\sqrt{39}$ adds under one radical, $13\\sqrt{3}$ pulls out $4$ and $9$ without taking their roots, and $5\\sqrt{6}$ adds the radicands $3 + 3$ when combining like radicals.",
  },
  ["What happens when you multiply conjugates, such as $(3 + \\sqrt{5})(3 - \\sqrt{5})$?"]: {
    question: "A rectangle has side lengths of $6 + \\sqrt{11}$ and $6 - \\sqrt{11}$ centimeters. What is its area, in square centimeters?",
    options: ["$47$", "$12$", "$25$", "$36$"],
    correctAnswer: 2,
    explanation: "The sides are conjugates, so the product is $6^{2} - (\\sqrt{11})^{2} = 36 - 11 = 25$. The value $47$ adds $11$ where it should be subtracted, $12$ adds the two side lengths, and $36$ drops the radical part altogether.",
  },
  ["How do you square a binomial that contains a radical, such as $(2\\sqrt{3} + 1)^{2}$?"]: {
    question: "The expression $(3\\sqrt{2} - 1)^{2}$ can be written as $a + b\\sqrt{2}$, where $a$ and $b$ are integers. What is the value of $b$?",
    options: ["$-6$", "$0$", "$-3$", "$6$"],
    correctAnswer: 0,
    explanation: "Expanding gives $(3\\sqrt{2})^{2} - 2(3\\sqrt{2})(1) + 1 = 19 - 6\\sqrt{2}$, so $b = -6$. A value of $0$ squares each term alone and drops the middle term, $-3$ forgets to double the middle term, and $6$ loses its negative sign.",
  },
  ["A quantity follows a power model $E = ks^{3/2}$. You know one pair of values. How do you find $E$ for a new $s$?"]: {
    question: "The mass $M$, in grams, of a crystal with a width of $w$ millimeters is modeled by $M = kw^{3/2}$, where $k$ is a constant. A crystal $9$ millimeters wide has a mass of $54$ grams. What is the mass, in grams, of a crystal $25$ millimeters wide?",
    options: ["$150$", "$250$", "$75$", "$2$"],
    correctAnswer: 1,
    explanation: "Since $9^{3/2} = 27$, $k = \\frac{54}{27} = 2$; then $25^{3/2} = 125$ and $M = 2 \\cdot 125 = 250$. The value $150$ scales $54$ by $\\frac{25}{9}$ as a simple proportion, $75$ multiplies $25$ by $\\frac{3}{2}$ where a power is needed, and $2$ is the constant $k$.",
  },
  ["$A$ is proportional to $m^{2/3}$. If $m$ is multiplied by $8$, what happens to $A$?"]: {
    question: "For moons of one planet, the orbital period $T$ is proportional to $r^{3/2}$, where $r$ is the orbit's radius. One moon's orbit has $4$ times the radius of another's. Its period is how many times as long?",
    options: ["$6$", "$64$", "$4^{2/3}$", "$8$"],
    correctAnswer: 3,
    explanation: "The exponent goes on the factor: $4^{3/2} = (\\sqrt{4})^{3} = 8$. The value $6$ multiplies $4$ by $\\frac{3}{2}$, $64$ cubes $4$ and never takes the square root, and $4^{2/3}$ inverts the exponent.",
  },
  ["What is the length of the diagonal of a square with side $s$?"]: {
    question: "The diagonal of a square is $6$ inches long. What is the area of the square, in square inches?",
    options: ["$36$", "$9$", "$18$", "$72$"],
    correctAnswer: 2,
    explanation: "The diagonal is $s\\sqrt{2}$, so $s = \\frac{6}{\\sqrt{2}} = 3\\sqrt{2}$ and the area is $s^{2} = 18$. The value $36$ treats the diagonal as the side, $72$ multiplies by $\\sqrt{2}$ to get a side of $6\\sqrt{2}$, and $9$ uses a side of $3$.",
  },
}
