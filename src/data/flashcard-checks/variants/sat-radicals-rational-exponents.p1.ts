import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for `sat-radicals-rational-exponents`, keyed by the card's exact front
 * text. Moved here with the cards when the topic was cut
 * (scripts/flashcard-checks/move-checks.ts).
 */
export const variants: Record<string, CardCheckVariants> = {
  ["How do you convert between radical and exponential notation?"]: {
    kind: "calc",
    more: [
      {
        question: "For $x > 0$, which radical is equivalent to $x^{4/7}$?",
        options: ["$\\sqrt[4]{x^{7}}$", "$\\sqrt[7]{x^{4}}$", "$\\sqrt[3]{x^{4}}$", "$\\sqrt[28]{x}$"],
        correctAnswer: 1,
        explanation: "The denominator of the exponent is the index and the numerator is the power, so $x^{4/7} = \\sqrt[7]{x^{4}}$. The fourth root of $x^{7}$ swaps the two, the cube root comes from subtracting $7 - 4$, and the index $28$ comes from multiplying them.",
      },
      {
        question: "For $a > 0$, $\\sqrt[4]{a^{6}} = a^{k}$. What is the value of $k$?",
        options: ["$\\frac{2}{3}$", "$24$", "$\\frac{3}{2}$", "$2$"],
        correctAnswer: 2,
        explanation: "The index $4$ becomes the denominator: $\\sqrt[4]{a^{6}} = a^{6/4} = a^{3/2}$. The value $\\frac{2}{3}$ puts the index on top, $24$ multiplies $4$ by $6$, and $2$ subtracts $6 - 4$.",
      },
      {
        question: "For $x > 0$, $\\sqrt{x} \\cdot \\sqrt[3]{x} = x^{k}$. What is the value of $k$?",
        options: ["$\\frac{5}{6}$", "$\\frac{1}{6}$", "$\\frac{2}{5}$", "$\\frac{6}{5}$"],
        correctAnswer: 0,
        explanation: "Write each radical as a power: $x^{1/2} \\cdot x^{1/3} = x^{1/2 + 1/3} = x^{5/6}$. The value $\\frac{1}{6}$ multiplies the exponents, $\\frac{2}{5}$ adds tops and bottoms separately, and $\\frac{6}{5}$ is the correct fraction turned upside down.",
      },
      {
        question: "What is the value of $\\sqrt[3]{2^{12}}$?",
        options: ["$16$", "$512$", "$64$", "$4$"],
        correctAnswer: 0,
        explanation: "$\\sqrt[3]{2^{12}} = 2^{12/3} = 2^{4} = 16$. $512$ is $2^{9}$, from subtracting the index, $64$ is $2^{6}$, from using a square root, and $4$ is the new exponent rather than the value.",
      },
      {
        question: "For $x > 0$, which power of $x$ is equivalent to $\\frac{1}{\\sqrt[3]{x^{2}}}$?",
        options: ["$x^{-3/2}$", "$x^{2/3}$", "$x^{3/2}$", "$x^{-2/3}$"],
        correctAnswer: 3,
        explanation: "$\\sqrt[3]{x^{2}} = x^{2/3}$ because the index is the denominator, and the reciprocal makes the exponent negative: $x^{-2/3}$. The exponents with $\\frac{3}{2}$ put the index on top, and the positive exponents ignore the reciprocal.",
      },
      {
        question: "A square has an area of $t^{7}$ square inches, where $t > 0$. Which expression gives the side length of the square, in inches?",
        options: ["$t^{2/7}$", "$t^{14}$", "$t^{5}$", "$t^{7/2}$"],
        correctAnswer: 3,
        explanation: "The side is $\\sqrt{t^{7}}$, and a square root has index $2$, so it equals $t^{7/2}$. $t^{2/7}$ puts the index on top, $t^{14}$ multiplies by $2$ instead of dividing, and $t^{5}$ subtracts $2$.",
      },
    ],
  },
  ["How do you rationalize the denominator of $\\frac{5}{\\sqrt{3}}$?"]: {
    kind: "calc",
    more: [
      {
        question: "Which of the following is equal to $\\frac{10}{\\sqrt{5}}$ and has a rational denominator?",
        options: ["$10\\sqrt{5}$", "$5\\sqrt{2}$", "$2\\sqrt{5}$", "$2\\sqrt{10}$"],
        correctAnswer: 2,
        explanation: "Multiply top and bottom by $\\sqrt{5}$: $\\frac{10\\sqrt{5}}{5} = 2\\sqrt{5}$. $10\\sqrt{5}$ multiplies the top but never divides by $5$, $5\\sqrt{2}$ swaps the two numbers, and $2\\sqrt{10}$ leaves the $10$ under the radical.",
      },
      {
        question: "When the denominator is rationalized, $\\frac{6}{\\sqrt{2}}$ can be written as $k\\sqrt{2}$. What is the value of $k$?",
        options: ["$6$", "$12$", "$4$", "$3$"],
        correctAnswer: 3,
        explanation: "$\\frac{6}{\\sqrt{2}} \\cdot \\frac{\\sqrt{2}}{\\sqrt{2}} = \\frac{6\\sqrt{2}}{2} = 3\\sqrt{2}$, so $k = 3$. $6$ forgets to divide by the new denominator $2$, $12$ multiplies by $2$ instead, and $4$ subtracts $2$ from $6$.",
      },
      {
        question: "Which of the following is equal to $\\frac{3}{\\sqrt{7}}$?",
        options: ["$\\frac{3\\sqrt{7}}{49}$", "$\\frac{3\\sqrt{7}}{7}$", "$\\frac{\\sqrt{21}}{7}$", "$\\frac{7\\sqrt{3}}{3}$"],
        correctAnswer: 1,
        explanation: "Multiply top and bottom by $\\sqrt{7}$: the top is $3\\sqrt{7}$ and the bottom is $\\sqrt{7} \\cdot \\sqrt{7} = 7$. A denominator of $49$ squares $7$ instead of $\\sqrt{7}$, $\\sqrt{21}$ pulls the $3$ under the radical, and $\\frac{7\\sqrt{3}}{3}$ swaps the roles of $3$ and $7$.",
      },
      {
        question: "What is $\\frac{4}{\\sqrt{8}}$ written in simplest form with no radical in the denominator?",
        options: ["$2\\sqrt{2}$", "$4\\sqrt{2}$", "$\\sqrt{2}$", "$8\\sqrt{2}$"],
        correctAnswer: 2,
        explanation: "Multiply top and bottom by $\\sqrt{8}$: $\\frac{4\\sqrt{8}}{8} = \\frac{\\sqrt{8}}{2} = \\frac{2\\sqrt{2}}{2} = \\sqrt{2}$. $2\\sqrt{2}$ is $\\sqrt{8}$ without the division by $2$, and $8\\sqrt{2}$ is $4\\sqrt{8}$ without the division by $8$; $4\\sqrt{2}$ only halves that.",
      },
      {
        question: "A rectangle has an area of $15$ square centimeters and a width of $\\sqrt{5}$ centimeters. What is its length, in centimeters?",
        options: ["$3\\sqrt{5}$", "$15\\sqrt{5}$", "$5\\sqrt{3}$", "$\\sqrt{10}$"],
        correctAnswer: 0,
        explanation: "Length is area over width: $\\frac{15}{\\sqrt{5}} = \\frac{15\\sqrt{5}}{5} = 3\\sqrt{5}$. $15\\sqrt{5}$ multiplies by $\\sqrt{5}$ without dividing by $5$, $5\\sqrt{3}$ swaps the numbers, and $\\sqrt{10}$ subtracts $5$ from $15$.",
      },
      {
        question: "Which of the following is equal to $\\frac{9}{2\\sqrt{3}}$?",
        options: ["$\\frac{9\\sqrt{3}}{2}$", "$\\frac{3\\sqrt{3}}{4}$", "$\\frac{3\\sqrt{3}}{2}$", "$\\frac{2\\sqrt{3}}{3}$"],
        correctAnswer: 2,
        explanation: "Multiply top and bottom by $\\sqrt{3}$: $\\frac{9\\sqrt{3}}{2 \\cdot 3} = \\frac{9\\sqrt{3}}{6} = \\frac{3\\sqrt{3}}{2}$. $\\frac{9\\sqrt{3}}{2}$ leaves out the $3$ made by $\\sqrt{3} \\cdot \\sqrt{3}$, $\\frac{3\\sqrt{3}}{4}$ uses a denominator of $12$, and $\\frac{2\\sqrt{3}}{3}$ is upside down.",
      },
    ],
  },
  ["What is $\\sqrt{a} \\cdot \\sqrt{b}$ equal to?"]: {
    kind: "calc",
    more: [
      {
        question: "What is the value of $\\sqrt{2} \\cdot \\sqrt{32}$?",
        options: ["$64$", "$8$", "$16$", "$\\sqrt{34}$"],
        correctAnswer: 1,
        explanation: "Multiply under one radical: $\\sqrt{2 \\cdot 32} = \\sqrt{64} = 8$. $64$ forgets to take the root, $16$ halves $32$ instead, and $\\sqrt{34}$ adds the radicands, which is not a rule.",
      },
      {
        question: "What is the value of $\\frac{\\sqrt{75}}{\\sqrt{3}}$?",
        options: ["$25$", "$\\sqrt{72}$", "$5\\sqrt{3}$", "$5$"],
        correctAnswer: 3,
        explanation: "Divide under one radical: $\\sqrt{\\frac{75}{3}} = \\sqrt{25} = 5$. $25$ forgets the root, $\\sqrt{72}$ subtracts the radicands, and $5\\sqrt{3}$ simplifies $\\sqrt{75}$ but never divides by $\\sqrt{3}$.",
      },
      {
        question: "Which of the following is equal to $\\sqrt{6} \\cdot \\sqrt{10}$?",
        options: ["$4\\sqrt{15}$", "$2\\sqrt{15}$", "$60$", "$4$"],
        correctAnswer: 1,
        explanation: "$\\sqrt{6} \\cdot \\sqrt{10} = \\sqrt{60} = \\sqrt{4 \\cdot 15} = 2\\sqrt{15}$. $4\\sqrt{15}$ pulls out $4$ without taking its root, $60$ drops the radical, and $4$ is $\\sqrt{16}$ from adding the radicands.",
      },
      {
        question: "If $\\sqrt{5} \\cdot \\sqrt{k} = 10$, where $k > 0$, what is the value of $k$?",
        options: ["$20$", "$2$", "$4$", "$95$"],
        correctAnswer: 0,
        explanation: "$\\sqrt{5k} = 10$, so $5k = 100$ and $k = 20$. $2$ sets $5k = 10$ without squaring, $4$ squares $\\frac{10}{5}$, and $95$ comes from adding the radicands to get $5 + k = 100$.",
      },
      {
        question: "A right triangle has legs of length $\\sqrt{10}$ and $\\sqrt{40}$ meters. What is its area, in square meters?",
        options: ["$20$", "$10$", "$200$", "$25$"],
        correctAnswer: 1,
        explanation: "Area is $\\frac{1}{2} \\cdot \\sqrt{10} \\cdot \\sqrt{40} = \\frac{1}{2}\\sqrt{400} = \\frac{1}{2}(20) = 10$. $20$ leaves out the $\\frac{1}{2}$, $200$ halves $400$ without taking the root, and $25$ halves the sum $10 + 40$.",
      },
      {
        question: "What is the value of $3\\sqrt{2} \\cdot 4\\sqrt{8}$?",
        options: ["$192$", "$48$", "$28$", "$12\\sqrt{10}$"],
        correctAnswer: 1,
        explanation: "Multiply the outside numbers and the radicands: $12\\sqrt{16} = 12 \\cdot 4 = 48$. $192$ multiplies by $16$ without the root, $28$ adds $3 + 4$ before multiplying by $4$, and $12\\sqrt{10}$ adds the radicands.",
      },
    ],
  },
  ["What is $8^{2/3}$?"]: {
    kind: "calc",
    more: [
      {
        question: "What is the value of $27^{2/3}$?",
        options: ["$18$", "$9$", "$6$", "$3$"],
        correctAnswer: 1,
        explanation: "Root first, then power: $\\sqrt[3]{27} = 3$ and $3^{2} = 9$. $18$ multiplies $27$ by $\\frac{2}{3}$, $6$ doubles the root instead of squaring it, and $3$ stops at the cube root.",
      },
      {
        question: "What is the value of $32^{3/5}$?",
        options: ["$2$", "$6$", "$4$", "$8$"],
        correctAnswer: 3,
        explanation: "The denominator is the root: $\\sqrt[5]{32} = 2$, and the numerator is the power: $2^{3} = 8$. $2$ stops at the root, $6$ multiplies the root by $3$, and $4$ squares the root instead of cubing it.",
      },
      {
        question: "What is the value of $25^{3/2}$?",
        options: ["$125$", "$15$", "$75$", "$5$"],
        correctAnswer: 0,
        explanation: "$\\sqrt{25} = 5$ and $5^{3} = 125$. $15$ multiplies the root by $3$ instead of cubing, $75$ multiplies $25$ by $3$ and never takes the root, and $5$ stops at the root.",
      },
      {
        question: "What is the value of $4^{5/2}$?",
        options: ["$10$", "$20$", "$1024$", "$32$"],
        correctAnswer: 3,
        explanation: "$\\sqrt{4} = 2$ and $2^{5} = 32$. $10$ multiplies $4$ by $\\frac{5}{2}$, $20$ multiplies $4$ by $5$, and $1024$ is $4^{5}$ with the square root never taken.",
      },
      {
        question: "A cube has a volume of $125$ cubic inches, so the area of one face is $125^{2/3}$ square inches. What is the area of one face, in square inches?",
        options: ["$25$", "$5$", "$10$", "$250$"],
        correctAnswer: 0,
        explanation: "$\\sqrt[3]{125} = 5$ is the edge, and $5^{2} = 25$ is the area of a face. $5$ stops at the cube root, $10$ doubles it instead of squaring, and $250$ doubles $125$ without taking any root.",
      },
      {
        question: "If $x^{3/4} = 8$ and $x > 0$, what is the value of $x$?",
        options: ["$6$", "$16$", "$4$", "$2$"],
        correctAnswer: 1,
        explanation: "Raise both sides to the $\\frac{4}{3}$ power: $x = 8^{4/3} = \\left(\\sqrt[3]{8}\\right)^{4} = 2^{4} = 16$. Check: $16^{3/4} = 2^{3} = 8$. $6$ multiplies $8$ by $\\frac{3}{4}$, $2$ stops at the cube root, and $4$ only squares it.",
      },
    ],
  },
  ["How do you simplify $\\sqrt{50}$?"]: {
    kind: "calc",
    more: [
      {
        question: "A student simplifies $\\sqrt{48}$ by pulling out the largest perfect-square factor. What is the result?",
        options: ["$4\\sqrt{3}$", "$16\\sqrt{3}$", "$8\\sqrt{6}$", "$2\\sqrt{24}$"],
        correctAnswer: 0,
        explanation: "The largest perfect-square factor of $48$ is $16$: $\\sqrt{16 \\cdot 3} = 4\\sqrt{3}$. $16\\sqrt{3}$ pulls out $16$ without taking its root, and $8\\sqrt{6}$ and $2\\sqrt{24}$ split $48$ into factors but take no root at all.",
      },
      {
        question: "The number $\\sqrt{98}$ can be written as $k\\sqrt{2}$, where $k$ is an integer. What is the value of $k$?",
        options: ["$49$", "$7$", "$14$", "$96$"],
        correctAnswer: 1,
        explanation: "$\\sqrt{98} = \\sqrt{49 \\cdot 2} = 7\\sqrt{2}$, so $k = 7$. $49$ is the perfect-square factor before its root is taken, $14$ doubles the $7$, and $96$ subtracts $2$ from $98$.",
      },
      {
        question: "Fully simplified, $\\sqrt{180}$ equals which of the following?",
        options: ["$36\\sqrt{5}$", "$5\\sqrt{6}$", "$18\\sqrt{10}$", "$6\\sqrt{5}$"],
        correctAnswer: 3,
        explanation: "The largest perfect-square factor of $180$ is $36$: $\\sqrt{36 \\cdot 5} = 6\\sqrt{5}$. $36\\sqrt{5}$ does not take the root of $36$, $5\\sqrt{6}$ swaps the numbers, and $18\\sqrt{10}$ splits $180$ as $18 \\cdot 10$ with no root taken.",
      },
      {
        question: "The hypotenuse $c$ of a right triangle with legs of $4$ and $8$ feet satisfies $c^{2} = 80$. What is $c$, in feet, in simplest radical form?",
        options: ["$16\\sqrt{5}$", "$2\\sqrt{10}$", "$4\\sqrt{5}$", "$8\\sqrt{10}$"],
        correctAnswer: 2,
        explanation: "$c = \\sqrt{80} = \\sqrt{16 \\cdot 5} = 4\\sqrt{5}$. $16\\sqrt{5}$ does not take the root of $16$, $8\\sqrt{10}$ splits $80$ as $8 \\cdot 10$ with no root taken, and $2\\sqrt{10}$ is $\\sqrt{40}$, from halving $80$.",
      },
      {
        question: "Each term of $\\sqrt{12} + \\sqrt{27}$ is simplified and the like terms are combined. What is the result?",
        options: ["$5\\sqrt{3}$", "$13\\sqrt{3}$", "$5\\sqrt{6}$", "$\\sqrt{39}$"],
        correctAnswer: 0,
        explanation: "Simplify each: $\\sqrt{4 \\cdot 3} = 2\\sqrt{3}$ and $\\sqrt{9 \\cdot 3} = 3\\sqrt{3}$, which add to $5\\sqrt{3}$. $13\\sqrt{3}$ adds $4 + 9$ without taking roots, $5\\sqrt{6}$ also adds the radicands, and $\\sqrt{39}$ adds $12 + 27$ under one radical.",
      },
      {
        question: "If $\\sqrt{n} = 3\\sqrt{7}$, what is the value of $n$?",
        options: ["$21$", "$63$", "$147$", "$441$"],
        correctAnswer: 1,
        explanation: "The $3$ outside came from a factor of $3^{2} = 9$ inside, so $n = 9 \\cdot 7 = 63$. $21$ puts the $3$ back unsquared, $147$ squares the $7$ instead of the $3$, and $441$ squares both.",
      },
    ],
  },
  ["How do you rationalize a denominator with two terms, such as $\\frac{2}{3 + \\sqrt{2}}$?"]: {
    kind: "calc",
    more: [
      {
        question: "Which of the following is equal to $\\frac{6}{3 - \\sqrt{3}}$?",
        options: ["$3 - \\sqrt{3}$", "$18 + 6\\sqrt{3}$", "$3 + \\sqrt{3}$", "$3 + 6\\sqrt{3}$"],
        correctAnswer: 2,
        explanation: "Multiply top and bottom by the conjugate $3 + \\sqrt{3}$: the bottom is $9 - 3 = 6$ and the top is $6(3 + \\sqrt{3})$, so the result is $3 + \\sqrt{3}$. $3 - \\sqrt{3}$ keeps the wrong sign, $18 + 6\\sqrt{3}$ forgets the new denominator, and $3 + 6\\sqrt{3}$ divides only one term of the top by $6$.",
      },
      {
        question: "A fraction is written as $\\frac{4}{\\sqrt{5} + 1}$. After the denominator is rationalized and the result is fully reduced, what is the fraction equal to?",
        options: ["$\\sqrt{5} + 1$", "$\\sqrt{5} - 1$", "$4\\sqrt{5} - 4$", "$\\sqrt{5} - 4$"],
        correctAnswer: 1,
        explanation: "The conjugate is $\\sqrt{5} - 1$, and the bottom becomes $5 - 1 = 4$. The top is $4(\\sqrt{5} - 1)$, and dividing every term by $4$ leaves $\\sqrt{5} - 1$. $4\\sqrt{5} - 4$ leaves out the denominator, $\\sqrt{5} - 4$ divides only the first term, and $\\sqrt{5} + 1$ has the sign of the original denominator.",
      },
      {
        question: "Which of the following is equal to $\\frac{3}{5 - \\sqrt{2}}$ with a rational denominator?",
        options: ["$\\frac{15 - 3\\sqrt{2}}{23}$", "$\\frac{15 + 3\\sqrt{2}}{27}$", "$\\frac{15 + 3\\sqrt{2}}{23}$", "$\\frac{15 + 3\\sqrt{2}}{3}$"],
        correctAnswer: 2,
        explanation: "Multiply top and bottom by $5 + \\sqrt{2}$. The bottom is $5^{2} - (\\sqrt{2})^{2} = 25 - 2 = 23$ and the top is $15 + 3\\sqrt{2}$. A denominator of $27$ adds the squares, a denominator of $3$ uses $5 - 2$ without squaring the $5$, and $15 - 3\\sqrt{2}$ multiplies by the original denominator instead of its conjugate.",
      },
      {
        question: "To rationalize $\\frac{7}{6 + \\sqrt{11}}$, the top and bottom are multiplied by the conjugate of the denominator. What is the new denominator?",
        options: ["$47$", "$14$", "$-25$", "$25$"],
        correctAnswer: 3,
        explanation: "$(6 + \\sqrt{11})(6 - \\sqrt{11}) = 6^{2} - (\\sqrt{11})^{2} = 36 - 11 = 25$. Adding the squares gives $47$, doubling $11$ instead of squaring its root gives $36 - 22 = 14$, and subtracting in the wrong order gives $-25$.",
      },
      {
        question: "A rectangle has an area of $14$ square meters and a width of $3 + \\sqrt{2}$ meters. What is its length, in meters?",
        options: ["$6 - 2\\sqrt{2}$", "$6 + 2\\sqrt{2}$", "$42 - 14\\sqrt{2}$", "$6 - \\sqrt{2}$"],
        correctAnswer: 0,
        explanation: "Length is $\\frac{14}{3 + \\sqrt{2}}$. Multiplying top and bottom by $3 - \\sqrt{2}$ gives $\\frac{14(3 - \\sqrt{2})}{9 - 2} = 2(3 - \\sqrt{2}) = 6 - 2\\sqrt{2}$. $42 - 14\\sqrt{2}$ never divides by $7$, $6 - \\sqrt{2}$ divides only the first term by $7$, and $6 + 2\\sqrt{2}$ uses the wrong sign.",
      },
      {
        question: "Which of the following is equal to $\\frac{\\sqrt{3}}{2 - \\sqrt{3}}$?",
        options: ["$2\\sqrt{3} - 3$", "$2\\sqrt{3} + 9$", "$\\frac{2\\sqrt{3} + 3}{7}$", "$2\\sqrt{3} + 3$"],
        correctAnswer: 3,
        explanation: "Multiply top and bottom by $2 + \\sqrt{3}$. The bottom is $4 - 3 = 1$ and the top is $\\sqrt{3}(2 + \\sqrt{3}) = 2\\sqrt{3} + 3$. $2\\sqrt{3} - 3$ multiplies by $2 - \\sqrt{3}$, $2\\sqrt{3} + 9$ takes $\\sqrt{3} \\cdot \\sqrt{3}$ as $9$, and a denominator of $7$ adds $4 + 3$ instead of subtracting.",
      },
    ],
  },
  ["How do you write $\\frac{1}{\\sqrt{x}}$ and $x\\sqrt{x}$ as single powers of $x$?"]: {
    kind: "calc",
    more: [
      {
        question: "For $x > 0$, which single power of $x$ is equal to $x^{2}\\sqrt{x}$?",
        options: ["$x^{5/2}$", "$x^{1}$", "$x^{3/2}$", "$x^{4}$"],
        correctAnswer: 0,
        explanation: "$\\sqrt{x} = x^{1/2}$, and multiplying adds exponents: $2 + \\frac{1}{2} = \\frac{5}{2}$. $x^{1}$ multiplies the exponents, $x^{3/2}$ subtracts them, and $x^{4}$ divides $2$ by $\\frac{1}{2}$.",
      },
      {
        question: "For $x > 0$, the expression $\\frac{x^{3}}{\\sqrt[4]{x}}$ is rewritten as one power of $x$. What is the result?",
        options: ["$x^{11/4}$", "$x^{13/4}$", "$x^{3/4}$", "$x^{12}$"],
        correctAnswer: 0,
        explanation: "$\\sqrt[4]{x} = x^{1/4}$, and dividing subtracts exponents: $3 - \\frac{1}{4} = \\frac{11}{4}$. $x^{13/4}$ adds the exponents, $x^{3/4}$ multiplies them, and $x^{12}$ divides $3$ by $\\frac{1}{4}$.",
      },
      {
        question: "For $x > 0$, which of the following is equal to $\\frac{x}{\\sqrt[3]{x}}$?",
        options: ["$x^{4/3}$", "$x^{3}$", "$x^{2/3}$", "$x^{-2/3}$"],
        correctAnswer: 2,
        explanation: "$\\sqrt[3]{x} = x^{1/3}$, so the quotient is $x^{1 - 1/3} = x^{2/3}$. $x^{4/3}$ adds the exponents as if multiplying, $x^{-2/3}$ subtracts in the wrong order, and $x^{3}$ divides $1$ by $\\frac{1}{3}$.",
      },
      {
        question: "For $x > 0$, $\\frac{1}{x^{2}\\sqrt{x}} = x^{k}$ for a constant $k$. What is the value of $k$?",
        options: ["$\\frac{5}{2}$", "$-\\frac{3}{2}$", "$-\\frac{5}{2}$", "$-1$"],
        correctAnswer: 2,
        explanation: "The denominator is $x^{2} \\cdot x^{1/2} = x^{5/2}$, and a power in the denominator takes a negative exponent, so $k = -\\frac{5}{2}$. $\\frac{5}{2}$ forgets the reciprocal, $-\\frac{3}{2}$ subtracts $\\frac{1}{2}$ from $2$, and $-1$ multiplies $2$ by $\\frac{1}{2}$.",
      },
      {
        question: "For $x > 0$, the product $\\sqrt{x} \\cdot \\sqrt[3]{x}$ can be written as a single power of $x$. Which power is it?",
        options: ["$x^{5/6}$", "$x^{1/6}$", "$x^{2/5}$", "$x^{1/5}$"],
        correctAnswer: 0,
        explanation: "The product is $x^{1/2} \\cdot x^{1/3}$, and $\\frac{1}{2} + \\frac{1}{3} = \\frac{5}{6}$. $x^{1/6}$ multiplies the exponents, $x^{2/5}$ adds tops and bottoms separately, and $x^{1/5}$ adds the two root indexes.",
      },
      {
        question: "For $x > 0$, which of the following expressions is equal to $x^{-4/3}$?",
        options: ["$\\frac{\\sqrt[3]{x}}{x}$", "$\\frac{1}{\\sqrt[4]{x^{3}}}$", "$\\frac{1}{x\\sqrt[3]{x}}$", "$-x\\sqrt[3]{x}$"],
        correctAnswer: 2,
        explanation: "$x\\sqrt[3]{x} = x^{1 + 1/3} = x^{4/3}$, and its reciprocal is $x^{-4/3}$. $\\frac{\\sqrt[3]{x}}{x}$ is $x^{1/3 - 1} = x^{-2/3}$, $\\frac{1}{\\sqrt[4]{x^{3}}}$ is $x^{-3/4}$, and $-x\\sqrt[3]{x}$ treats the negative exponent as a negative sign.",
      },
    ],
  },
  ["How do you apply a fractional exponent to a term with a coefficient, such as $(32x^{10})^{2/5}$?"]: {
    kind: "calc",
    more: [
      {
        question: "For $x > 0$, which of the following is equal to $(27x^{6})^{2/3}$?",
        options: ["$27x^{4}$", "$18x^{4}$", "$9x^{4}$", "$9x^{9}$"],
        correctAnswer: 2,
        explanation: "$27^{2/3} = (\\sqrt[3]{27})^{2} = 3^{2} = 9$ and $(x^{6})^{2/3} = x^{4}$, so the result is $9x^{4}$. $27x^{4}$ leaves the coefficient alone, $18x^{4}$ multiplies $27$ by $\\frac{2}{3}$, and $9x^{9}$ multiplies the exponent $6$ by $\\frac{3}{2}$.",
      },
      {
        question: "For $y > 0$, the expression $(81y^{8})^{3/4}$ is simplified. What is the result?",
        options: ["$81y^{6}$", "$27y^{6}$", "$\\frac{243}{4}y^{6}$", "$9y^{6}$"],
        correctAnswer: 1,
        explanation: "$81^{3/4} = (\\sqrt[4]{81})^{3} = 3^{3} = 27$ and $(y^{8})^{3/4} = y^{6}$. $81y^{6}$ never applies the exponent to the coefficient, $\\frac{243}{4}y^{6}$ multiplies $81$ by $\\frac{3}{4}$, and $9y^{6}$ only takes a square root of $81$.",
      },
      {
        question: "For $x > 0$, which of the following is equal to $(25x^{4})^{-1/2}$?",
        options: ["$-5x^{2}$", "$\\frac{1}{5x^{2}}$", "$\\frac{25}{x^{2}}$", "$\\frac{1}{5x^{8}}$"],
        correctAnswer: 1,
        explanation: "The negative exponent is a reciprocal: $\\frac{1}{(25x^{4})^{1/2}} = \\frac{1}{5x^{2}}$. $-5x^{2}$ turns the negative exponent into a negative sign, $\\frac{25}{x^{2}}$ leaves the coefficient $25$ untouched, and $\\frac{1}{5x^{8}}$ divides the exponent $4$ by $\\frac{1}{2}$.",
      },
      {
        question: "For positive $a$ and $b$, which of the following is equal to $(8a^{3}b^{6})^{4/3}$?",
        options: ["$8a^{4}b^{8}$", "$32a^{4}b^{8}$", "$16a^{4}b^{8}$", "$16a^{4}b^{6}$"],
        correctAnswer: 2,
        explanation: "$8^{4/3} = (\\sqrt[3]{8})^{4} = 2^{4} = 16$, $(a^{3})^{4/3} = a^{4}$ and $(b^{6})^{4/3} = b^{8}$. A coefficient of $8$ is left untouched, $32$ comes from $8 \\cdot 4$, and $b^{6}$ means the exponent was never applied to $b$.",
      },
      {
        question: "For $x > 0$, $(cx^{6})^{3/2} = 64x^{9}$, where $c$ is a positive constant. What is the value of $c$?",
        options: ["$64$", "$16$", "$512$", "$\\frac{128}{3}$"],
        correctAnswer: 1,
        explanation: "The exponent applies to $c$ too, so $c^{3/2} = 64$ and $c = 64^{2/3} = (\\sqrt[3]{64})^{2} = 16$. Check: $16^{3/2} = 4^{3} = 64$. $64$ assumes the coefficient is unchanged, $512$ is $64^{3/2}$, and $\\frac{128}{3}$ multiplies $64$ by $\\frac{2}{3}$.",
      },
      {
        question: "For $x > 0$, the side of a square is $(4x^{6})^{5/2}$ units long. Which of the following is equal to this length?",
        options: ["$4x^{15}$", "$32x^{15}$", "$10x^{15}$", "$1024x^{15}$"],
        correctAnswer: 1,
        explanation: "$4^{5/2} = (\\sqrt{4})^{5} = 2^{5} = 32$ and $(x^{6})^{5/2} = x^{15}$. $4x^{15}$ leaves the coefficient alone, $10x^{15}$ multiplies $4$ by $\\frac{5}{2}$, and $1024x^{15}$ raises $4$ to the fifth power without taking the square root.",
      },
    ],
  },
  ["How do you simplify a cube root with variables, such as $\\sqrt[3]{40a^{5}}$?"]: {
    kind: "calc",
    more: [
      {
        question: "For $x > 0$, with every perfect cube pulled out, what does $\\sqrt[3]{16x^{4}}$ become?",
        options: ["$2x^{2}\\sqrt[3]{2}$", "$8x\\sqrt[3]{2x}$", "$2x\\sqrt[3]{2x}$", "$4x\\sqrt[3]{x}$"],
        correctAnswer: 2,
        explanation: "$16 = 8 \\cdot 2$ and $x^{4} = x^{3} \\cdot x$, so $2x$ comes out and $2x$ stays inside. $2x^{2}\\sqrt[3]{2}$ halves the exponent as for a square root, $8x\\sqrt[3]{2x}$ brings out $8$ instead of its cube root, and $4x\\sqrt[3]{x}$ takes the square root of $16$.",
      },
      {
        question: "For $b > 0$, which of the following is the simplified form of $\\sqrt[3]{81b^{8}}$?",
        options: ["$27b^{2}\\sqrt[3]{3b^{2}}$", "$3b^{4}\\sqrt[3]{3}$", "$3b^{2}\\sqrt[3]{9b^{2}}$", "$3b^{2}\\sqrt[3]{3b^{2}}$"],
        correctAnswer: 3,
        explanation: "$81 = 27 \\cdot 3$ and $b^{8} = b^{6} \\cdot b^{2}$, so $\\sqrt[3]{27b^{6}} = 3b^{2}$ comes out and $3b^{2}$ stays. A coefficient of $27$ forgets to take the cube root, $b^{4}$ outside halves the exponent as for a square root, and $9b^{2}$ inside splits $81$ wrongly.",
      },
      {
        question: "For $m > 0$, the expression $\\sqrt[3]{250m^{10}}$ is written in simplest radical form. What is the result?",
        options: ["$5m^{5}\\sqrt[3]{2}$", "$125m^{3}\\sqrt[3]{2m}$", "$5m^{3}\\sqrt[3]{2m}$", "$5m^{3}\\sqrt[3]{10m}$"],
        correctAnswer: 2,
        explanation: "$250 = 125 \\cdot 2$ and $m^{10} = m^{9} \\cdot m$, so $5m^{3}$ comes out and $2m$ stays inside. $m^{5}$ outside halves the exponent as for a square root, $125$ outside forgets the cube root, and $10m$ inside splits $250$ as $25 \\cdot 10$.",
      },
      {
        question: "For $y > 0$, $\\sqrt[3]{ky^{5}}$ simplifies to $2y\\sqrt[3]{7y^{2}}$, where $k$ is a positive integer. What is the value of $k$?",
        options: ["$56$", "$14$", "$28$", "$42$"],
        correctAnswer: 0,
        explanation: "Moving $2y$ back inside a cube root cubes it: $2^{3} \\cdot 7 = 56$, and $y^{3} \\cdot y^{2} = y^{5}$ checks. $14$ puts the $2$ back without cubing, $28$ squares it as for a square root, and $42$ multiplies $2$ by $3$ instead of cubing.",
      },
      {
        question: "For positive $p$ and $q$, which of the following is equal to $\\sqrt[3]{32p^{6}q^{4}}$?",
        options: ["$2p^{3}q^{2}\\sqrt[3]{4}$", "$2p^{2}q\\sqrt[3]{4q}$", "$8p^{2}q\\sqrt[3]{4q}$", "$4p^{2}q\\sqrt[3]{2q}$"],
        correctAnswer: 1,
        explanation: "$32 = 8 \\cdot 4$, $p^{6} = (p^{2})^{3}$ and $q^{4} = q^{3} \\cdot q$, so $2p^{2}q$ comes out and $4q$ stays. $2p^{3}q^{2}\\sqrt[3]{4}$ halves the exponents as for a square root, a coefficient of $8$ skips the cube root, and a coefficient of $4$ takes the square root of $16$.",
      },
      {
        question: "A student rewrites $\\sqrt[3]{108a^{11}}$, where $a > 0$, by taking every perfect cube outside the radical. What should the student get?",
        options: ["$3a^{3}\\sqrt[3]{4a^{2}}$", "$3a^{5}\\sqrt[3]{4a}$", "$27a^{3}\\sqrt[3]{4a^{2}}$", "$6a^{3}\\sqrt[3]{3a^{2}}$"],
        correctAnswer: 0,
        explanation: "$108 = 27 \\cdot 4$ and $a^{11} = a^{9} \\cdot a^{2}$, so $3a^{3}$ comes out and $4a^{2}$ stays. $a^{5}$ outside takes exponents out in pairs, a coefficient of $27$ forgets the cube root, and a coefficient of $6$ pulls out the square factor $36$.",
      },
    ],
  },
  ["How do you simplify a radical inside a radical, such as $\\sqrt{3\\sqrt[3]{3}}$?"]: {
    kind: "calc",
    more: [
      {
        question: "Which single power of $5$ is equal to $\\sqrt{5\\sqrt{5}}$?",
        options: ["$5^{3/4}$", "$5^{1/4}$", "$5^{3/2}$", "$5^{1}$"],
        correctAnswer: 0,
        explanation: "Inside, $5 \\cdot 5^{1/2} = 5^{3/2}$; the outer square root halves the exponent to $\\frac{3}{4}$. $5^{1/4}$ only multiplies the two halves, $5^{3/2}$ forgets the outer root, and $5^{1}$ adds $\\frac{1}{2} + \\frac{1}{2}$.",
      },
      {
        question: "The number $\\sqrt[3]{2\\sqrt[3]{2}}$ can be written as $2^{k}$. What single power of $2$ is it?",
        options: ["$2^{4/9}$", "$2^{1/9}$", "$2^{4/3}$", "$2^{2/3}$"],
        correctAnswer: 0,
        explanation: "Inside, $2 \\cdot 2^{1/3} = 2^{4/3}$; the outer cube root divides the exponent by $3$, giving $2^{4/9}$. $2^{1/9}$ leaves out the factor of $2$ under the outer root, $2^{4/3}$ stops before the outer root, and $2^{2/3}$ adds $\\frac{1}{3} + \\frac{1}{3}$.",
      },
      {
        question: "For $x > 0$, which single power of $x$ is equal to $\\sqrt[4]{x\\sqrt{x}}$?",
        options: ["$x^{1/8}$", "$x^{3/2}$", "$x^{3/8}$", "$x^{6}$"],
        correctAnswer: 2,
        explanation: "Inside, $x \\cdot x^{1/2} = x^{3/2}$; the fourth root divides the exponent by $4$: $\\frac{3}{2} \\div 4 = \\frac{3}{8}$. $x^{1/8}$ ignores the factor of $x$, $x^{3/2}$ stops before the outer root, and $x^{6}$ multiplies by $4$ instead of dividing.",
      },
      {
        question: "For $x > 0$, the expression $\\sqrt{x^{3}\\sqrt{x}}$ is written as one power of $x$. What is it?",
        options: ["$x^{3/4}$", "$x^{7/4}$", "$x^{7/2}$", "$x^{5/4}$"],
        correctAnswer: 1,
        explanation: "Inside, $x^{3} \\cdot x^{1/2} = x^{7/2}$; the outer square root halves it to $x^{7/4}$. $x^{3/4}$ multiplies $3$ by both halves, $x^{7/2}$ forgets the outer root, and $x^{5/4}$ applies both roots to $x^{3}$ but only the outer root to the inner $x$.",
      },
      {
        question: "What is the value of $\\sqrt{27\\sqrt[3]{27}}$?",
        options: ["$81$", "$3\\sqrt{3}$", "$3$", "$9$"],
        correctAnswer: 3,
        explanation: "From the inside out: $\\sqrt[3]{27} = 3$, then $27 \\cdot 3 = 81$, and $\\sqrt{81} = 9$. With exponents, $27^{4/3 \\cdot 1/2} = 27^{2/3} = 9$. $81$ stops before the outer root, $3\\sqrt{3}$ is $\\sqrt{27}$ with the inner radical dropped, and $3$ is only the inner cube root.",
      },
      {
        question: "For $a > 0$, $\\sqrt[3]{a^{2}\\sqrt{a}} = a^{k}$. What is the value of $k$?",
        options: ["$\\frac{5}{6}$", "$\\frac{1}{3}$", "$\\frac{5}{2}$", "$\\frac{15}{2}$"],
        correctAnswer: 0,
        explanation: "Inside, $a^{2} \\cdot a^{1/2} = a^{5/2}$; the cube root divides by $3$, so $k = \\frac{5}{6}$. $\\frac{1}{3}$ multiplies $2 \\cdot \\frac{1}{2} \\cdot \\frac{1}{3}$, $\\frac{5}{2}$ stops before the cube root, and $\\frac{15}{2}$ multiplies by $3$ instead of dividing.",
      },
    ],
  },
  ["You reach $y^{-1/2} = 3$ while solving. What is $y$?"]: {
    kind: "calc",
    more: [
      {
        question: "An equation simplifies to $y^{-1/2} = 4$, where $y > 0$. What is the value of $y$?",
        options: ["$16$", "$-16$", "$\\frac{1}{4}$", "$\\frac{1}{16}$"],
        correctAnswer: 3,
        explanation: "The negative exponent is a reciprocal: $y^{1/2} = \\frac{1}{4}$, and squaring gives $y = \\frac{1}{16}$. $16$ ignores the negative sign in the exponent, $-16$ turns it into a negative number, and $\\frac{1}{4}$ stops before squaring.",
      },
      {
        question: "If $t^{-1/3} = 2$, what is the value of $t$?",
        options: ["$8$", "$-8$", "$\\frac{1}{8}$", "$\\frac{1}{6}$"],
        correctAnswer: 2,
        explanation: "Take the reciprocal first: $t^{1/3} = \\frac{1}{2}$. Cubing gives $t = \\frac{1}{8}$. $8$ ignores the negative exponent, $-8$ treats it as a negative sign, and $\\frac{1}{6}$ multiplies $2$ by $3$ instead of cubing.",
      },
      {
        question: "A student reaches $y^{-1/2} = \\frac{1}{6}$ while solving, where $y > 0$. What is $y$?",
        options: ["$\\frac{1}{36}$", "$12$", "$\\frac{1}{12}$", "$36$"],
        correctAnswer: 3,
        explanation: "The reciprocal of both sides gives $y^{1/2} = 6$, and squaring gives $y = 36$. $\\frac{1}{36}$ squares without taking the reciprocal, and $12$ and $\\frac{1}{12}$ double instead of squaring.",
      },
      {
        question: "If $3m^{-1/2} = 21$ and $m > 0$, what is the value of $m$?",
        options: ["$\\frac{1}{49}$", "$49$", "$\\frac{1}{7}$", "$\\frac{1}{441}$"],
        correctAnswer: 0,
        explanation: "Divide by $3$: $m^{-1/2} = 7$, so $m^{1/2} = \\frac{1}{7}$ and $m = \\frac{1}{49}$. $49$ ignores the negative exponent, $\\frac{1}{7}$ stops before squaring, and $\\frac{1}{441}$ never divides by the coefficient $3$.",
      },
      {
        question: "While isolating a variable, a student reaches the line $x^{-3/2} = 8$, where $x > 0$. Which number is $x$?",
        options: ["$4$", "$\\frac{1}{64}$", "$\\frac{1}{2}$", "$\\frac{1}{4}$"],
        correctAnswer: 3,
        explanation: "The reciprocal gives $x^{3/2} = \\frac{1}{8}$. Raise both sides to the $\\frac{2}{3}$ power: $x = \\left(\\sqrt[3]{\\frac{1}{8}}\\right)^{2} = \\frac{1}{4}$. $4$ ignores the negative exponent, $\\frac{1}{2}$ takes the cube root but never squares, and $\\frac{1}{64}$ squares $\\frac{1}{8}$ without the cube root.",
      },
      {
        question: "If $p^{-1/2} = 10$ and $p > 0$, what is the value of $300p$?",
        options: ["$30{,}000$", "$30$", "$3$", "$3{,}000$"],
        correctAnswer: 2,
        explanation: "$p^{1/2} = \\frac{1}{10}$, so $p = \\frac{1}{100}$ and $300p = 3$. $30{,}000$ uses $p = 100$ from ignoring the negative exponent, $30$ uses $p = \\frac{1}{10}$ without squaring, and $3{,}000$ uses $p = 10$.",
      },
    ],
  },
  ["Can you add $\\sqrt{2} + \\sqrt{8}$ by adding under one radical?"]: {
    kind: "calc",
    more: [
      {
        question: "Which of the following is equal to $\\sqrt{20} + \\sqrt{45}$?",
        options: ["$5\\sqrt{5}$", "$\\sqrt{65}$", "$13\\sqrt{5}$", "$5\\sqrt{10}$"],
        correctAnswer: 0,
        explanation: "Simplify each radical first: $\\sqrt{20} = 2\\sqrt{5}$ and $\\sqrt{45} = 3\\sqrt{5}$, so the sum is $5\\sqrt{5}$. $\\sqrt{65}$ adds under one radical, $13\\sqrt{5}$ adds the perfect squares $4 + 9$ without taking their roots, and $5\\sqrt{10}$ also adds the radicands.",
      },
      {
        question: "Which of the following is equal to $\\sqrt{75} - \\sqrt{48}$?",
        options: ["$\\sqrt{27}$", "$9\\sqrt{3}$", "$\\sqrt{3}$", "$3$"],
        correctAnswer: 2,
        explanation: "$\\sqrt{75} = 5\\sqrt{3}$ and $\\sqrt{48} = 4\\sqrt{3}$, so the difference is $5\\sqrt{3} - 4\\sqrt{3} = \\sqrt{3}$. $\\sqrt{27}$ subtracts under one radical, $9\\sqrt{3}$ subtracts the perfect squares $25 - 16$ without taking their roots, and $3$ drops the radical.",
      },
      {
        question: "A board is cut into two pieces with lengths of $\\sqrt{50}$ feet and $\\sqrt{18}$ feet. What was the length of the board, in feet?",
        options: ["$\\sqrt{68}$", "$34\\sqrt{2}$", "$8\\sqrt{2}$", "$8$"],
        correctAnswer: 2,
        explanation: "$\\sqrt{50} = 5\\sqrt{2}$ and $\\sqrt{18} = 3\\sqrt{2}$, so the total is $8\\sqrt{2}$ feet. $\\sqrt{68}$ adds under one radical, $34\\sqrt{2}$ adds the perfect squares $25 + 9$ without taking their roots, and $8$ drops the $\\sqrt{2}$.",
      },
      {
        question: "Which of the following is equal to $\\sqrt{8} + \\sqrt{32} - \\sqrt{2}$?",
        options: ["$\\sqrt{38}$", "$5\\sqrt{2}$", "$7\\sqrt{2}$", "$6\\sqrt{2}$"],
        correctAnswer: 1,
        explanation: "$\\sqrt{8} = 2\\sqrt{2}$ and $\\sqrt{32} = 4\\sqrt{2}$, so the expression is $2\\sqrt{2} + 4\\sqrt{2} - \\sqrt{2} = 5\\sqrt{2}$. $\\sqrt{38}$ combines the radicands under one radical, $7\\sqrt{2}$ adds the last term instead of subtracting it, and $6\\sqrt{2}$ leaves the last term out.",
      },
      {
        question: "A rectangle has a length of $\\sqrt{63}$ meters and a width of $\\sqrt{28}$ meters. What is its perimeter, in meters?",
        options: ["$2\\sqrt{91}$", "$5\\sqrt{7}$", "$26\\sqrt{7}$", "$10\\sqrt{7}$"],
        correctAnswer: 3,
        explanation: "$\\sqrt{63} = 3\\sqrt{7}$ and $\\sqrt{28} = 2\\sqrt{7}$, so length plus width is $5\\sqrt{7}$ and the perimeter is $2 \\cdot 5\\sqrt{7} = 10\\sqrt{7}$. $2\\sqrt{91}$ adds under one radical, $5\\sqrt{7}$ is only half the perimeter, and $26\\sqrt{7}$ uses $9 + 4$ without taking roots.",
      },
      {
        question: "If $\\sqrt{3} + \\sqrt{48} = \\sqrt{k}$, what is the value of $k$?",
        options: ["$51$", "$15$", "$25$", "$75$"],
        correctAnswer: 3,
        explanation: "$\\sqrt{48} = 4\\sqrt{3}$, so the sum is $5\\sqrt{3} = \\sqrt{25 \\cdot 3} = \\sqrt{75}$ and $k = 75$. $51$ adds under one radical ($3 + 48$), $15$ multiplies $5$ by $3$ without squaring the $5$, and $25$ squares the $5$ but drops the $3$.",
      },
    ],
  },
  ["What happens when you multiply conjugates, such as $(3 + \\sqrt{5})(3 - \\sqrt{5})$?"]: {
    kind: "calc",
    more: [
      {
        question: "What is the value of $(7 + \\sqrt{13})(7 - \\sqrt{13})$?",
        options: ["$62$", "$14$", "$36$", "$49$"],
        correctAnswer: 2,
        explanation: "Conjugates multiply to $a^{2} - b$: $7^{2} - 13 = 49 - 13 = 36$. $62$ adds $13$ instead of subtracting, $14$ adds the two factors instead of multiplying them, and $49$ forgets to subtract the $13$.",
      },
      {
        question: "What is the value of $(\\sqrt{10} + 3)(\\sqrt{10} - 3)$?",
        options: ["$19$", "$7$", "$1$", "$91$"],
        correctAnswer: 2,
        explanation: "This is a difference of squares: $(\\sqrt{10})^{2} - 3^{2} = 10 - 9 = 1$. $19$ adds the squares, $7$ subtracts $3$ without squaring it, and $91$ squares $10$ again ($100 - 9$) instead of squaring $\\sqrt{10}$.",
      },
      {
        question: "What is the value of $(2\\sqrt{3} + 5)(2\\sqrt{3} - 5)$?",
        options: ["$13$", "$-19$", "$37$", "$-13$"],
        correctAnswer: 3,
        explanation: "The product is $(2\\sqrt{3})^{2} - 5^{2} = 12 - 25 = -13$. $13$ subtracts in the wrong order, $-19$ squares $2\\sqrt{3}$ as $6$ (not squaring the $2$), and $37$ adds the squares instead of subtracting.",
      },
      {
        question: "The product $(8 + \\sqrt{b})(8 - \\sqrt{b})$ equals $50$. Which number is $b$?",
        options: ["$14$", "$114$", "$7$", "$196$"],
        correctAnswer: 0,
        explanation: "The product is $8^{2} - b = 64 - b$. Setting $64 - b = 50$ gives $b = 14$. $114$ adds $64$ and $50$ instead of subtracting, $7$ comes from subtracting $2b$, and $196$ squares $14$ as though the product were $64 - \\sqrt{b}$.",
      },
      {
        question: "What is the value of $(\\sqrt{11} + \\sqrt{6})(\\sqrt{11} - \\sqrt{6})$?",
        options: ["$5$", "$17$", "$\\sqrt{5}$", "$85$"],
        correctAnswer: 0,
        explanation: "The middle terms cancel, leaving $(\\sqrt{11})^{2} - (\\sqrt{6})^{2} = 11 - 6 = 5$. $17$ adds instead of subtracting, $\\sqrt{5}$ keeps a radical that the squaring has already removed, and $85$ squares $11$ and $6$ themselves ($121 - 36$).",
      },
      {
        question: "Which of the following is equal to $\\frac{2}{\\sqrt{6} - 2}$?",
        options: ["$\\sqrt{6} - 2$", "$2\\sqrt{6} + 4$", "$\\frac{\\sqrt{6} + 2}{5}$", "$\\sqrt{6} + 2$"],
        correctAnswer: 3,
        explanation: "Multiply top and bottom by the conjugate $\\sqrt{6} + 2$: the denominator becomes $6 - 4 = 2$, so the fraction is $\\frac{2(\\sqrt{6} + 2)}{2} = \\sqrt{6} + 2$. $2\\sqrt{6} + 4$ is only the new numerator, $\\frac{\\sqrt{6} + 2}{5}$ uses a denominator of $6 + 4$, and $\\sqrt{6} - 2$ is the original denominator.",
      },
    ],
  },
  ["How do you square a binomial that contains a radical, such as $(2\\sqrt{3} + 1)^{2}$?"]: {
    kind: "calc",
    more: [
      {
        question: "The expression $(\\sqrt{5} + 2)^{2}$ can be written as $a + b\\sqrt{5}$, where $a$ and $b$ are integers. What is the value of $a + b$?",
        options: ["$9$", "$11$", "$13$", "$7$"],
        correctAnswer: 2,
        explanation: "$(\\sqrt{5} + 2)^{2} = 5 + 2(\\sqrt{5})(2) + 4 = 9 + 4\\sqrt{5}$, so $a + b = 9 + 4 = 13$. $9$ squares each term alone and drops the middle term, $11$ uses a middle term of $2\\sqrt{5}$, and $7$ is $5 + 2$ with nothing squared.",
      },
      {
        question: "Which of the following is equal to $(3\\sqrt{2} + 2)^{2}$?",
        options: ["$22 + 6\\sqrt{2}$", "$10 + 12\\sqrt{2}$", "$40 + 12\\sqrt{2}$", "$22 + 12\\sqrt{2}$"],
        correctAnswer: 3,
        explanation: "$(3\\sqrt{2})^{2} + 2(3\\sqrt{2})(2) + 2^{2} = 18 + 12\\sqrt{2} + 4 = 22 + 12\\sqrt{2}$. $22 + 6\\sqrt{2}$ forgets to double the middle term, $10 + 12\\sqrt{2}$ squares $3\\sqrt{2}$ as $6$, and $40 + 12\\sqrt{2}$ squares it as $36$.",
      },
      {
        question: "A square has a side length of $\\sqrt{7} - 1$ meters. What is the area of the square, in square meters?",
        options: ["$8 - \\sqrt{7}$", "$6 - 2\\sqrt{7}$", "$8 - 2\\sqrt{7}$", "$8 + 2\\sqrt{7}$"],
        correctAnswer: 2,
        explanation: "$(\\sqrt{7} - 1)^{2} = 7 - 2(\\sqrt{7})(1) + 1 = 8 - 2\\sqrt{7}$. $8 - \\sqrt{7}$ forgets to double the middle term, $6 - 2\\sqrt{7}$ subtracts the final $1$ instead of adding it, and $8 + 2\\sqrt{7}$ has the wrong sign on the middle term.",
      },
      {
        question: "Which of the following is equal to $(\\sqrt{6} + \\sqrt{2})^{2}$?",
        options: ["$8 + 2\\sqrt{3}$", "$8 + 4\\sqrt{3}$", "$8 + 2\\sqrt{6}$", "$8 + 4\\sqrt{6}$"],
        correctAnswer: 1,
        explanation: "$6 + 2\\sqrt{6}\\sqrt{2} + 2 = 8 + 2\\sqrt{12} = 8 + 4\\sqrt{3}$, because $\\sqrt{12} = 2\\sqrt{3}$. $8 + 2\\sqrt{3}$ forgets to double the middle term, and the choices with $\\sqrt{6}$ do not multiply $\\sqrt{6}$ by $\\sqrt{2}$ correctly.",
      },
      {
        question: "The expression $(2\\sqrt{5} - 3)^{2}$ can be written as $a + b\\sqrt{5}$, where $a$ and $b$ are integers. What is the value of $a$?",
        options: ["$29$", "$19$", "$11$", "$109$"],
        correctAnswer: 0,
        explanation: "$(2\\sqrt{5})^{2} - 2(2\\sqrt{5})(3) + 3^{2} = 20 - 12\\sqrt{5} + 9$, so $a = 20 + 9 = 29$. $19$ squares $2\\sqrt{5}$ as $10$, $11$ subtracts the $9$ instead of adding it, and $109$ squares $2\\sqrt{5}$ as $100$.",
      },
      {
        question: "For a positive integer $k$, $(\\sqrt{3} + k)^{2} = 19 + 8\\sqrt{3}$. What is the value of $k$?",
        options: ["$8$", "$16$", "$2$", "$4$"],
        correctAnswer: 3,
        explanation: "$(\\sqrt{3} + k)^{2} = 3 + 2k\\sqrt{3} + k^{2}$. Matching the radical terms gives $2k = 8$, so $k = 4$, and $3 + 16 = 19$ confirms it. $8$ forgets the $2$ in the middle term, $16$ is $k^{2}$, and $2$ halves twice.",
      },
    ],
  },
  ["A quantity follows a power model $E = ks^{3/2}$. You know one pair of values. How do you find $E$ for a new $s$?"]: {
    kind: "calc",
    more: [
      {
        question: "The power $P$, in watts, of a turbine in wind of speed $v$ is modeled by $P = kv^{3/2}$, where $k$ is a constant. The power is $192$ watts when $v = 16$. What is the power, in watts, when $v = 4$?",
        options: ["$3$", "$48$", "$24$", "$12$"],
        correctAnswer: 2,
        explanation: "Find $k$ first: $16^{3/2} = 64$, so $64k = 192$ and $k = 3$. At $v = 4$, $4^{3/2} = 8$, so $P = 3 \\cdot 8 = 24$. $3$ is the constant $k$, $48$ comes from simple proportion (one fourth of $192$), and $12$ is $k \\cdot v$ without the exponent.",
      },
      {
        question: "The length $L$ of a crack after $t$ days is modeled by $L = kt^{3/2}$, where $k$ is a constant. If $L = 135$ when $t = 9$, what is the value of $k$?",
        options: ["$15$", "$10$", "$5$", "$45$"],
        correctAnswer: 2,
        explanation: "$9^{3/2} = (\\sqrt{9})^{3} = 27$, so $27k = 135$ and $k = 5$. $15$ divides by $9$ and ignores the exponent, $10$ multiplies $9$ by $\\frac{3}{2}$ instead of raising it to that power, and $45$ divides by $\\sqrt{9} = 3$ only.",
      },
      {
        question: "A quantity follows the model $E = ks^{3/2}$, where $k$ is a constant and $s$ is positive. When $s = 4$, $E = 16$. For what value of $s$ is $E = 54$?",
        options: ["$13.5$", "$27$", "$3$", "$9$"],
        correctAnswer: 3,
        explanation: "$4^{3/2} = 8$, so $8k = 16$ and $k = 2$. Then $2s^{3/2} = 54$ gives $s^{3/2} = 27$, so $\\sqrt{s} = 3$ and $s = 9$. $13.5$ comes from simple proportion, $27$ is $s^{3/2}$, and $3$ is $\\sqrt{s}$.",
      },
      {
        question: "The metabolic rate $R$ of an animal of mass $m$ kilograms is modeled by $R = km^{2/3}$, where $k$ is a constant. An animal with a mass of $8$ kilograms has $R = 20$. What is $R$ for an animal with a mass of $27$ kilograms?",
        options: ["$5$", "$45$", "$67.5$", "$90$"],
        correctAnswer: 1,
        explanation: "$8^{2/3} = 4$, so $4k = 20$ and $k = 5$. For $m = 27$, $27^{2/3} = 9$, so $R = 5 \\cdot 9 = 45$. $5$ is the constant $k$, $67.5$ comes from simple proportion ($20 \\cdot \\frac{27}{8}$), and $90$ uses $27 \\cdot \\frac{2}{3}$ in place of $27^{2/3}$.",
      },
      {
        question: "The cost $C$ of a job with $n$ parts is modeled by $C = kn^{3/2}$, where $k$ is a constant. A job with $25$ parts has a cost of $250$. What is the cost of a job with $100$ parts?",
        options: ["$1{,}000$", "$2$", "$2{,}000$", "$300$"],
        correctAnswer: 2,
        explanation: "$25^{3/2} = 125$, so $125k = 250$ and $k = 2$. For $n = 100$, $100^{3/2} = 1{,}000$, so $C = 2{,}000$. $1{,}000$ comes from simple proportion ($4$ times $250$), $2$ is the constant $k$, and $300$ uses $100 \\cdot \\frac{3}{2}$ in place of $100^{3/2}$.",
      },
      {
        question: "The weight $W$ of a beam of height $h$ is modeled by $W = kh^{3/2}$, where $k$ is a constant. When $h = 9$, $W = 9$. What is $W$ when $h = 36$?",
        options: ["$72$", "$36$", "$\\frac{1}{3}$", "$216$"],
        correctAnswer: 0,
        explanation: "$9^{3/2} = 27$, so $27k = 9$ and $k = \\frac{1}{3}$. For $h = 36$, $36^{3/2} = 6^{3} = 216$, so $W = \\frac{216}{3} = 72$. $36$ comes from simple proportion, $\\frac{1}{3}$ is the constant $k$, and $216$ forgets to multiply by $k$.",
      },
    ],
  },
  ["$A$ is proportional to $m^{2/3}$. If $m$ is multiplied by $8$, what happens to $A$?"]: {
    kind: "calc",
    more: [
      {
        question: "The surface area $A$ of a cell is proportional to $m^{2/3}$, where $m$ is its mass. If the mass is multiplied by $27$, the surface area is multiplied by what number?",
        options: ["$9$", "$18$", "$27^{3/2}$", "$3$"],
        correctAnswer: 0,
        explanation: "The exponent goes on the factor: $27^{2/3} = (\\sqrt[3]{27})^{2} = 3^{2} = 9$. $18$ multiplies $27$ by $\\frac{2}{3}$, $27^{3/2}$ inverts the exponent, and $3$ takes the cube root but forgets to square.",
      },
      {
        question: "A quantity $y$ is proportional to $x^{3/2}$ for positive $x$. If $x$ is multiplied by $9$, then $y$ is multiplied by what number?",
        options: ["$13.5$", "$27$", "$9^{2/3}$", "$3$"],
        correctAnswer: 1,
        explanation: "The exponent goes on the factor: $9^{3/2} = (\\sqrt{9})^{3} = 27$. $13.5$ multiplies $9$ by $\\frac{3}{2}$, $9^{2/3}$ inverts the exponent, and $3$ takes the square root but forgets to cube.",
      },
      {
        question: "The pressure $P$ in a model is proportional to $d^{3/2}$, where $d$ is a positive depth. If $d$ is multiplied by $7$, then $P$ is multiplied by what number?",
        options: ["$7^{3/2}$", "$7^{2/3}$", "$\\frac{21}{2}$", "$7$"],
        correctAnswer: 0,
        explanation: "Replacing $d$ with $7d$ gives $(7d)^{3/2} = 7^{3/2} \\cdot d^{3/2}$, so $P$ is multiplied by $7^{3/2}$. $7^{2/3}$ inverts the exponent, $\\frac{21}{2}$ multiplies $7$ by $\\frac{3}{2}$, and $7$ treats the relationship as simple proportion.",
      },
      {
        question: "A quantity $Q$ is proportional to $w^{2/3}$ for positive $w$. If $Q$ is multiplied by $16$, then $w$ has been multiplied by what number?",
        options: ["$24$", "$64$", "$4$", "$16^{2/3}$"],
        correctAnswer: 1,
        explanation: "If $w$ is multiplied by $f$, then $Q$ is multiplied by $f^{2/3}$. Setting $f^{2/3} = 16$ gives $f = 16^{3/2} = 4^{3} = 64$ (check: $64^{2/3} = 16$). $24$ multiplies $16$ by $\\frac{3}{2}$, $4$ takes only a square root, and $16^{2/3}$ applies the exponent in the wrong direction.",
      },
      {
        question: "An animal's metabolic rate $B$ is proportional to $M^{3/4}$, where $M$ is its mass. One animal has $\\frac{1}{16}$ the mass of another. Its metabolic rate is what fraction of the other's?",
        options: ["$\\frac{3}{64}$", "$\\frac{1}{16}$", "$\\frac{1}{2}$", "$\\frac{1}{8}$"],
        correctAnswer: 3,
        explanation: "The exponent goes on the factor: $\\left(\\frac{1}{16}\\right)^{3/4} = \\left(\\frac{1}{2}\\right)^{3} = \\frac{1}{8}$. $\\frac{3}{64}$ multiplies $\\frac{1}{16}$ by $\\frac{3}{4}$, $\\frac{1}{16}$ treats the relationship as simple proportion, and $\\frac{1}{2}$ takes the fourth root but forgets to cube.",
      },
      {
        question: "The force $F$ on a sail is proportional to $v^{5/2}$, where $v$ is the wind speed. If the wind speed is multiplied by $4$, the force is multiplied by what number?",
        options: ["$10$", "$4^{2/5}$", "$32$", "$16$"],
        correctAnswer: 2,
        explanation: "The exponent goes on the factor: $4^{5/2} = (\\sqrt{4})^{5} = 2^{5} = 32$. $10$ multiplies $4$ by $\\frac{5}{2}$, $4^{2/5}$ inverts the exponent, and $16$ uses an exponent of $2$ instead of $\\frac{5}{2}$.",
      },
    ],
  },
  ["What is the length of the diagonal of a square with side $s$?"]: {
    kind: "calc",
    more: [
      {
        question: "A square floor tile has sides $9$ inches long. A straight line is scored from one corner to the opposite corner. How long is the line, in inches?",
        options: ["$9\\sqrt{2}$", "$18$", "$9\\sqrt{3}$", "$\\frac{9\\sqrt{2}}{2}$"],
        correctAnswer: 0,
        explanation: "The diagonal of a square with side $s$ is $s\\sqrt{2}$, so the line is $9\\sqrt{2}$ inches ($9^{2} + 9^{2} = 162 = 81 \\cdot 2$). $18$ adds the two sides, $9\\sqrt{3}$ uses the wrong radical, and $\\frac{9\\sqrt{2}}{2}$ divides by $\\sqrt{2}$ instead of multiplying.",
      },
      {
        question: "The diagonal of a square is $8$ centimeters long. What is the side length of the square, in centimeters?",
        options: ["$4\\sqrt{2}$", "$8\\sqrt{2}$", "$4$", "$2\\sqrt{2}$"],
        correctAnswer: 0,
        explanation: "The diagonal is $s\\sqrt{2} = 8$, so $s = \\frac{8}{\\sqrt{2}} = 4\\sqrt{2}$ (check: $4\\sqrt{2} \\cdot \\sqrt{2} = 8$). $8\\sqrt{2}$ multiplies by $\\sqrt{2}$ instead of dividing, $4$ divides by $2$, and $2\\sqrt{2}$ divides by $2$ and by $\\sqrt{2}$.",
      },
      {
        question: "The diagonal of a square is $5\\sqrt{2}$ meters long. What is the area of the square, in square meters?",
        options: ["$50$", "$20$", "$25$", "$100$"],
        correctAnswer: 2,
        explanation: "A diagonal of $s\\sqrt{2} = 5\\sqrt{2}$ means a side of $5$, so the area is $5^{2} = 25$. $50$ squares the diagonal instead of the side, $20$ is the perimeter, and $100$ doubles the squared diagonal instead of halving it.",
      },
      {
        question: "A square has an area of $32$ square feet. What is the length of its diagonal, in feet?",
        options: ["$8$", "$4\\sqrt{2}$", "$16$", "$8\\sqrt{2}$"],
        correctAnswer: 0,
        explanation: "The side is $\\sqrt{32} = 4\\sqrt{2}$, so the diagonal is $4\\sqrt{2} \\cdot \\sqrt{2} = 8$. (Also, the diagonal squared is $2s^{2} = 64$.) $4\\sqrt{2}$ is the side, $16$ is half the area, and $8\\sqrt{2}$ multiplies by $\\sqrt{2}$ one time too many.",
      },
      {
        question: "A square has a perimeter of $20$ inches. What is the length of its diagonal, in inches?",
        options: ["$20\\sqrt{2}$", "$10$", "$5\\sqrt{2}$", "$5$"],
        correctAnswer: 2,
        explanation: "The side is $20 \\div 4 = 5$, so the diagonal is $5\\sqrt{2}$. $20\\sqrt{2}$ uses the perimeter in place of the side, $10$ adds two sides, and $5$ is the side itself.",
      },
      {
        question: "A square garden has a straight path $14$ meters long joining two opposite corners. How many meters of fencing are needed to enclose the garden?",
        options: ["$56$", "$28\\sqrt{2}$", "$28$", "$14\\sqrt{2}$"],
        correctAnswer: 1,
        explanation: "The side is $\\frac{14}{\\sqrt{2}} = 7\\sqrt{2}$, so the perimeter is $4 \\cdot 7\\sqrt{2} = 28\\sqrt{2}$. $56$ uses the diagonal as the side, $28$ uses a side of $7$ (dividing by $2$ instead of $\\sqrt{2}$), and $14\\sqrt{2}$ is only two sides.",
      },
    ],
  },
}
