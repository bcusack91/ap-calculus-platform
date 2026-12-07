import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for `sat-exponential-radical-equations`, keyed by the card's exact front
 * text. Moved here with the cards when the topic was cut
 * (scripts/flashcard-checks/move-checks.ts).
 */
export const variants: Record<string, CardCheckVariants> = {
  ["How do you solve $4^x = 8$ using same-base method?"]: {
    kind: "calc",
    more: [
      {
        question: "If $9^{x} = 27$, what is the value of $x$?",
        options: ["$\\frac{2}{3}$", "$3$", "$18$", "$\\frac{3}{2}$"],
        correctAnswer: 3,
        explanation: "Write both sides as powers of $3$: $3^{2x} = 3^{3}$, so $2x = 3$ and $x = \\frac{3}{2}$. $\\frac{2}{3}$ inverts the ratio of the exponents, $3$ divides $27$ by $9$, and $18$ subtracts $9$ from $27$.",
      },
      {
        question: "If $25^{x} = 125^{x-1}$, what is the value of $x$?",
        options: ["$3$", "$1$", "$-3$", "$2$"],
        correctAnswer: 0,
        explanation: "With base $5$: $5^{2x} = 5^{3(x-1)}$, so $2x = 3x - 3$ and $x = 3$. $1$ comes from $2x = 3x - 1$ (the $3$ was not distributed), $-3$ is a sign slip, and $2$ comes from adding $3$ to the exponent instead of multiplying.",
      },
      {
        question: "If $16^{x} = \\frac{1}{8}$, what is the value of $x$?",
        options: ["$\\frac{3}{4}$", "$-\\frac{4}{3}$", "$-\\frac{3}{4}$", "$-2$"],
        correctAnswer: 2,
        explanation: "With base $2$: $16^{x} = 2^{4x}$ and $\\frac{1}{8} = 2^{-3}$, so $4x = -3$ and $x = -\\frac{3}{4}$. $\\frac{3}{4}$ drops the negative exponent of the reciprocal, $-\\frac{4}{3}$ inverts the ratio, and $-2$ just divides $16$ by $8$.",
      },
      {
        question: "A fund's value is $27^{d}$ times its starting value after $d$ decades. After how many decades is the fund worth $81$ times its starting value?",
        options: ["$\\frac{3}{4}$", "$3$", "$54$", "$\\frac{4}{3}$"],
        correctAnswer: 3,
        explanation: "Solve $27^{d} = 81$ with base $3$: $3^{3d} = 3^{4}$, so $3d = 4$ and $d = \\frac{4}{3}$. $\\frac{3}{4}$ inverts the exponents, $3$ divides $81$ by $27$, and $54$ subtracts $27$ from $81$.",
      },
      {
        question: "If $2^{3x+1} = 4^{x+3}$, what is the value of $x$?",
        options: ["$5$", "$2$", "$1$", "$7$"],
        correctAnswer: 0,
        explanation: "Rewrite $4^{x+3}$ as $2^{2(x+3)} = 2^{2x+6}$. Then $3x + 1 = 2x + 6$, so $x = 5$. $2$ comes from $2x + 3$ (the $2$ was not distributed), $1$ sets $3x + 1 = x + 3$ without changing the base, and $7$ adds $1$ to $6$ instead of subtracting.",
      },
      {
        question: "If $\\left(\\frac{1}{4}\\right)^{x} = 32$, what is the value of $x$?",
        options: ["$\\frac{5}{2}$", "$-\\frac{2}{5}$", "$-8$", "$-\\frac{5}{2}$"],
        correctAnswer: 3,
        explanation: "With base $2$: $\\frac{1}{4} = 2^{-2}$, so $2^{-2x} = 2^{5}$, giving $-2x = 5$ and $x = -\\frac{5}{2}$. $\\frac{5}{2}$ treats $\\frac{1}{4}$ as $2^{2}$, $-\\frac{2}{5}$ inverts the ratio, and $-8$ divides $32$ by $4$.",
      },
    ],
  },
  ["What is the difference between $(-3)^{2}$ and $-3^{2}$?"]: {
    kind: "calc",
    more: [
      {
        question: "What is the value of $-2^{4} + (-2)^{4}$?",
        options: ["$32$", "$-32$", "$-16$", "$0$"],
        correctAnswer: 3,
        explanation: "$-2^{4} = -(2^{4}) = -16$ and $(-2)^{4} = 16$, so the sum is $0$. $32$ takes both terms as $+16$, $-32$ takes both as $-16$, and $-16$ is the first term alone.",
      },
      {
        question: "If $x = -4$, what is the value of $-x^{2}$?",
        options: ["$-16$", "$16$", "$8$", "$-8$"],
        correctAnswer: 0,
        explanation: "Square first, then attach the negative: $x^{2} = (-4)^{2} = 16$, so $-x^{2} = -16$. $16$ lets the two negatives cancel, which they do not because the exponent acts before the leading sign, and $\\pm 8$ doubles instead of squaring.",
      },
      {
        question: "What is the value of $(-2)^{3} \\cdot (-3)^{2}$?",
        options: ["$72$", "$-36$", "$-72$", "$36$"],
        correctAnswer: 2,
        explanation: "An odd power of a negative base stays negative and an even power is positive: $(-8)(9) = -72$. $72$ makes both powers positive, and $\\pm 36$ multiplies base by exponent ($6 \\cdot 6$) instead of taking powers.",
      },
      {
        question: "The function $f$ is defined by $f(x) = -x^{2} + 10$. What is the value of $f(-3)$?",
        options: ["$1$", "$19$", "$16$", "$4$"],
        correctAnswer: 0,
        explanation: "$f(-3) = -(-3)^{2} + 10 = -9 + 10 = 1$: square first, then apply the leading negative. $19$ takes $-x^{2}$ as $+9$, and $16$ and $4$ double the $3$ instead of squaring it.",
      },
      {
        question: "Which of the following expressions has a value of $16$?",
        options: ["$(-4)^{2}$", "$-4^{2}$", "$-2^{4}$", "$(-2)^{5}$"],
        correctAnswer: 0,
        explanation: "With the negative inside the parentheses, $(-4)^{2} = (-4)(-4) = 16$. Without parentheses the exponent applies to the number only, so $-4^{2}$ and $-2^{4}$ both equal $-16$, and the odd power $(-2)^{5}$ is $-32$.",
      },
      {
        question: "What is the value of $-2^{2} - (-5)^{2}$?",
        options: ["$-21$", "$21$", "$-29$", "$29$"],
        correctAnswer: 2,
        explanation: "$-2^{2} = -4$ and $(-5)^{2} = 25$, so the value is $-4 - 25 = -29$. $-21$ takes $-2^{2}$ as $+4$, $21$ takes $-(-5)^{2}$ as $+25$, and $29$ makes both terms positive.",
      },
    ],
  },
  ["How do you solve an exponential equation whose base is a fraction, such as $\\left(\\frac{1}{2}\\right)^{x} = 4^{x-3}$?"]: {
    kind: "calc",
    more: [
      {
        question: "What value of $x$ satisfies $\\left(\\frac{1}{5}\\right)^{x} = 25^{x-9}$?",
        options: ["$18$", "$6$", "$-6$", "$9$"],
        correctAnswer: 1,
        explanation: "Write both sides in base $5$: $5^{-x} = 5^{2x-18}$, so $-x = 2x - 18$ and $x = 6$. $18$ writes $\\frac{1}{5}$ as $5^{1}$ and solves $x = 2x - 18$, $-6$ has a sign slip in the last step, and $9$ only makes the right-hand exponent zero.",
      },
      {
        question: "If $4^{x} = \\frac{1}{8}$, what is the value of $x$?",
        options: ["$-\\frac{3}{2}$", "$\\frac{3}{2}$", "$-2$", "$-3$"],
        correctAnswer: 0,
        explanation: "In base $2$: $2^{2x} = 2^{-3}$, so $2x = -3$ and $x = -\\frac{3}{2}$. $\\frac{3}{2}$ forgets that a reciprocal is a negative exponent, $-2$ divides $8$ by $4$, and $-3$ is the exponent for base $2$ before dividing by $2$.",
      },
      {
        question: "What value of $x$ satisfies $\\left(\\frac{1}{2}\\right)^{x+1} = 8^{x-3}$?",
        options: ["$5$", "$2$", "$\\frac{5}{2}$", "$-2$"],
        correctAnswer: 1,
        explanation: "In base $2$: $2^{-(x+1)} = 2^{3x-9}$, so $-x - 1 = 3x - 9$, $4x = 8$ and $x = 2$. $5$ leaves out the negative sign and solves $x + 1 = 3x - 9$, $\\frac{5}{2}$ applies the negative to $x$ only ($-x + 1 = 3x - 9$), and $-2$ is a sign slip at the end.",
      },
      {
        question: "If $\\left(\\frac{1}{27}\\right)^{x} = 9^{x+5}$, what is the value of $x$?",
        options: ["$10$", "$2$", "$-2$", "$-10$"],
        correctAnswer: 2,
        explanation: "In base $3$: $3^{-3x} = 3^{2x+10}$, so $-3x = 2x + 10$ and $x = -2$. Check: $27^{2} = 729 = 9^{3}$. $10$ drops the negative and solves $3x = 2x + 10$, $2$ loses the sign at the end, and $-10$ subtracts $2x$ from $-3x$ to get $-x$.",
      },
      {
        question: "What value of $x$ satisfies $7^{3x} = \\left(\\frac{1}{49}\\right)^{x-10}$?",
        options: ["$4$", "$-20$", "$20$", "$-4$"],
        correctAnswer: 0,
        explanation: "$\\frac{1}{49} = 7^{-2}$, so the right side is $7^{-2x+20}$. Then $3x = -2x + 20$ and $x = 4$. $-20$ writes $\\frac{1}{49}$ as $7^{2}$ and solves $3x = 2x - 20$, $20$ applies the negative to only the constant ($3x = 2x + 20$), and $-4$ is a sign slip at the end.",
      },
      {
        question: "If $\\left(\\frac{1}{4}\\right)^{x} = 2^{x-9}$, what is the value of $2^{x}$?",
        options: ["$8$", "$3$", "$\\frac{1}{512}$", "$64$"],
        correctAnswer: 0,
        explanation: "$\\frac{1}{4} = 2^{-2}$, so $-2x = x - 9$ and $x = 3$; then $2^{3} = 8$. $3$ is $x$, not $2^{x}$; $\\frac{1}{512}$ comes from dropping the negative ($2x = x - 9$, $x = -9$); and $64$ is $4^{x}$.",
      },
    ],
  },
  ["If $2^{a} = 5$, how do you find $2^{3a}$ or $2^{a+3}$ without finding $a$?"]: {
    kind: "calc",
    more: [
      {
        question: "If $5^{m} = 3$, what is the value of $5^{2m}$?",
        options: ["$6$", "$28$", "$75$", "$9$"],
        correctAnswer: 3,
        explanation: "A product in the exponent is a power of a power: $5^{2m} = (5^{m})^{2} = 3^{2} = 9$. $6$ doubles $3$, $28$ adds $3 + 25$, and $75$ is $3 \\cdot 25$, the value of $5^{m+2}$.",
      },
      {
        question: "If $2^{n} = 7$, what is the value of $2^{n+2}$?",
        options: ["$49$", "$28$", "$11$", "$14$"],
        correctAnswer: 1,
        explanation: "A sum in the exponent is a product of powers: $2^{n+2} = 2^{n} \\cdot 2^{2} = 7 \\cdot 4 = 28$. $49$ squares $7$, which is $2^{2n}$; $11$ adds $7 + 4$; and $14$ multiplies $7$ by $2$ instead of by $2^{2}$.",
      },
      {
        question: "If $3^{p} = 12$, what is the value of $3^{p-1}$?",
        options: ["$11$", "$4$", "$36$", "$9$"],
        correctAnswer: 1,
        explanation: "A difference in the exponent is a quotient of powers: $3^{p-1} = \\frac{3^{p}}{3} = \\frac{12}{3} = 4$. $11$ subtracts $1$, $36$ multiplies by $3$ (that is $3^{p+1}$), and $9$ subtracts $3$.",
      },
      {
        question: "If $10^{c} = 2$, what is the value of $10^{3c}$?",
        options: ["$6$", "$8$", "$2{,}000$", "$30$"],
        correctAnswer: 1,
        explanation: "$10^{3c} = (10^{c})^{3} = 2^{3} = 8$. $6$ multiplies $2$ by $3$, $2{,}000$ is $2 \\cdot 10^{3}$, the value of $10^{c+3}$, and $30$ multiplies the exponent's $3$ by the base $10$.",
      },
      {
        question: "If $2^{a} = 3$ and $2^{b} = 5$, what is the value of $2^{a+b}$?",
        options: ["$8$", "$30$", "$243$", "$15$"],
        correctAnswer: 3,
        explanation: "$2^{a+b} = 2^{a} \\cdot 2^{b} = 3 \\cdot 5 = 15$. $8$ adds $3 + 5$, $30$ brings in an extra factor of $2$, and $243$ is $3^{5}$, which treats the sum of exponents as a power of a power.",
      },
      {
        question: "If $6^{x} = 12$, what is the value of $6^{2x-1}$?",
        options: ["$143$", "$23$", "$864$", "$24$"],
        correctAnswer: 3,
        explanation: "$6^{2x-1} = \\frac{(6^{x})^{2}}{6} = \\frac{144}{6} = 24$. $143$ squares and then subtracts $1$, $23$ doubles and subtracts $1$, and $864$ multiplies $144$ by $6$, which is $6^{2x+1}$.",
      },
    ],
  },
  ["Both sides of an equation are powers of the same base, but an exponent contains $x^{2}$, as in $3^{x^{2}} \\cdot 3^{5} = (3^{x})^{6}$. What do you do?"]: {
    kind: "calc",
    more: [
      {
        question: "The equation $5^{x^{2}} \\cdot 5^{6} = (5^{x})^{7}$ has two solutions. What is the greater of the two solutions?",
        options: ["$1$", "$7$", "$5$", "$6$"],
        correctAnswer: 3,
        explanation: "Equal bases give $x^{2} + 6 = 7x$, so $x^{2} - 7x + 6 = 0$ and $(x - 1)(x - 6) = 0$. The solutions are $1$ and $6$, and the greater is $6$. $1$ is the smaller solution, $7$ is their sum, and $5$ is their difference.",
      },
      {
        question: "What is the positive solution of $\\frac{3^{x^{2}}}{3^{10}} = (3^{x})^{3}$?",
        options: ["$5$", "$2$", "$10$", "$3$"],
        correctAnswer: 0,
        explanation: "Equal bases give $x^{2} - 10 = 3x$, so $x^{2} - 3x - 10 = 0$ and $(x - 5)(x + 2) = 0$. The positive solution is $5$. $2$ is the other solution with its sign dropped, $10$ is the constant term, and $3$ is the sum of the two solutions.",
      },
      {
        question: "Consider $7^{x^{2}} = (7^{x})^{3} \\cdot 7^{28}$. Setting the exponents equal gives a quadratic whose roots are $p$ and $q$, with $p > q$. What is $p - q$?",
        options: ["$3$", "$28$", "$11$", "$7$"],
        correctAnswer: 2,
        explanation: "Equal bases give $x^{2} = 3x + 28$, so $x^{2} - 3x - 28 = 0$ and $(x - 7)(x + 4) = 0$. The solutions are $7$ and $-4$, which differ by $11$. $3$ is their sum, $7$ is one solution, and $28$ is the constant with no factoring done.",
      },
      {
        question: "A student solves $4^{x^{2}} \\cdot 4^{15} = (4^{x})^{8}$ by writing each side as one power of $4$ and setting the exponents equal. Which quadratic equation results?",
        options: ["$x^{2} + 8x + 15 = 0$", "$15x^{2} - 8x = 0$", "$x^{2} - 8x - 15 = 0$", "$x^{2} - 8x + 15 = 0$"],
        correctAnswer: 3,
        explanation: "The left side is $4^{x^{2}+15}$ (multiplying adds exponents) and the right is $4^{8x}$ (a power of a power multiplies), so $x^{2} + 15 = 8x$, or $x^{2} - 8x + 15 = 0$. $15x^{2} - 8x = 0$ multiplies the exponents on the left, and the other two have a sign slip in moving terms across.",
      },
      {
        question: "What is the sum of the two solutions of $2^{x^{2}} \\cdot 2^{3x} = 2^{18}$?",
        options: ["$3$", "$-18$", "$-3$", "$9$"],
        correctAnswer: 2,
        explanation: "Equal bases give $x^{2} + 3x = 18$, so $x^{2} + 3x - 18 = 0$ and $(x + 6)(x - 3) = 0$. The solutions are $-6$ and $3$, with sum $-3$. $3$ is only the positive solution, $-18$ is the product of the solutions, and $9$ is their difference.",
      },
      {
        question: "The equation $10^{x^{2}} \\cdot 10^{8} = (10^{x})^{9}$ has two solutions. What is the product of the two solutions?",
        options: ["$9$", "$8$", "$7$", "$-8$"],
        correctAnswer: 1,
        explanation: "Equal bases give $x^{2} + 8 = 9x$, so $x^{2} - 9x + 8 = 0$ and $(x - 1)(x - 8) = 0$. The solutions are $1$ and $8$, with product $8$. $9$ is their sum, $7$ is their difference, and $-8$ has a sign slip on the constant.",
      },
    ],
  },
  ["What are the four steps for solving a radical equation such as $\\sqrt{x + 3} = x - 3$?"]: {
    kind: "calc",
    more: [
      {
        question: "Which of the following gives every solution of $\\sqrt{x + 2} = x$?",
        options: ["$-1$ only", "$-1$ and $2$", "$2$ only", "$-2$ and $1$"],
        correctAnswer: 2,
        explanation: "Squaring gives $x + 2 = x^{2}$, so $x^{2} - x - 2 = 0$ and $x = 2$ or $x = -1$. Checking: $x = 2$ gives $\\sqrt{4} = 2$, which works, but $x = -1$ gives $\\sqrt{1} = 1$, not $-1$. Keeping both skips the check, and $-2$ and $1$ come from a sign slip in factoring.",
      },
      {
        question: "What is the solution set of the equation $\\sqrt{3x + 4} = x - 2$?",
        options: ["$0$ only", "$0$ and $7$", "$7$ only", "$-7$ and $0$"],
        correctAnswer: 2,
        explanation: "Squaring gives $3x + 4 = x^{2} - 4x + 4$, so $x^{2} - 7x = 0$ and $x = 0$ or $x = 7$. At $x = 7$ both sides equal $5$. At $x = 0$ the left side is $2$ and the right side is $-2$, so $0$ is extraneous; answers that keep $0$ skip the check.",
      },
      {
        question: "If $x$ satisfies $\\sqrt{x - 1} + 3 = x$, what is the value of $x - 1$?",
        options: ["$1$", "$4$", "$5$", "$2$"],
        correctAnswer: 1,
        explanation: "Isolate the radical: $\\sqrt{x - 1} = x - 3$. Squaring gives $x - 1 = x^{2} - 6x + 9$, so $x^{2} - 7x + 10 = 0$ and $x = 2$ or $x = 5$. Only $x = 5$ checks ($2 + 3 = 5$), so $x - 1 = 4$. $1$ comes from the extraneous $x = 2$, $5$ is $x$ itself, and $2$ is $\\sqrt{x - 1}$.",
      },
      {
        question: "How many real numbers $x$ make the equation $2\\sqrt{x} = x - 3$ true?",
        options: ["Exactly zero", "Exactly one", "Exactly two", "Exactly four"],
        correctAnswer: 1,
        explanation: "Squaring gives $4x = x^{2} - 6x + 9$, so $x^{2} - 10x + 9 = 0$ and $x = 1$ or $x = 9$. At $x = 9$ both sides equal $6$, but at $x = 1$ the left side is $2$ and the right side is $-2$. Only one candidate survives the check, so counting two skips step 4.",
      },
      {
        question: "Which of the following gives every solution of $\\sqrt{4x + 1} = x + 1$?",
        options: ["$0$ only", "$2$ only", "$-2$ and $0$", "$0$ and $2$"],
        correctAnswer: 3,
        explanation: "Squaring gives $4x + 1 = x^{2} + 2x + 1$, so $x^{2} - 2x = 0$ and $x = 0$ or $x = 2$. Checking: $x = 0$ gives $1 = 1$ and $x = 2$ gives $\\sqrt{9} = 3$, so both work. The check does not always remove a candidate, and $-2$ comes from a sign slip.",
      },
      {
        question: "What value of $x$ satisfies the equation $\\sqrt{x + 11} - x = -1$?",
        options: ["$-2$", "$5$", "$2$", "$-5$"],
        correctAnswer: 1,
        explanation: "Isolate the radical: $\\sqrt{x + 11} = x - 1$. Squaring gives $x + 11 = x^{2} - 2x + 1$, so $x^{2} - 3x - 10 = 0$ and $x = 5$ or $x = -2$. At $x = 5$ both sides of the isolated equation are $4$; at $x = -2$ they are $3$ and $-3$, so $-2$ is extraneous. $2$ and $-5$ come from sign slips in factoring.",
      },
    ],
  },
  ["Why can squaring both sides of an equation create an extraneous solution?"]: {
    kind: "concept",
    more: [
      {
        question: "Squaring both sides of $\\sqrt{x} = x - 6$ leads to the candidates $x = 4$ and $x = 9$. Why does $x = 4$ fail the original equation?",
        options: ["It makes the radicand negative, so $\\sqrt{x}$ is undefined.", "It makes both sides negative, which squaring hides.", "It fails the squared equation $x = (x - 6)^{2}$ too.", "It makes the two sides opposites, $2$ and $-2$."],
        correctAnswer: 3,
        explanation: "At $x = 4$ the left side is $\\sqrt{4} = 2$ and the right side is $4 - 6 = -2$. Squaring erases the sign, so $4 = 4$ passes the squared equation even though $2 \\neq -2$. The radicand $4$ is not negative, the left side is positive, and $x = 4$ does satisfy the squared equation.",
      },
      {
        question: "Squaring both sides of which equation produces a candidate that must be extraneous?",
        options: ["$\\sqrt{x + 5} = -3$", "$\\sqrt{x + 5} = 3$", "$\\sqrt{x - 5} = 3$", "$\\sqrt{5 - x} = 3$"],
        correctAnswer: 0,
        explanation: "A square root is never negative, so $\\sqrt{x + 5} = -3$ has no solution; squaring gives $x + 5 = 9$ and the false candidate $x = 4$, where the sides are $3$ and $-3$. In the other three equations the right side is positive, and their candidates ($4$, $14$ and $-4$) all check.",
      },
    ],
  },
  ["How do you solve an equation with two square roots, such as $\\sqrt{x + 7} - \\sqrt{x} = 1$?"]: {
    kind: "calc",
    more: [
      {
        question: "What value of $x$ satisfies $\\sqrt{x + 9} - \\sqrt{x} = 1$?",
        options: ["$16$", "$4$", "$64$", "$25$"],
        correctAnswer: 0,
        explanation: "Write $\\sqrt{x + 9} = 1 + \\sqrt{x}$ and square: $x + 9 = 1 + 2\\sqrt{x} + x$, so $\\sqrt{x} = 4$ and $x = 16$ (check: $5 - 4 = 1$). $4$ is $\\sqrt{x}$, $64$ comes from writing the middle term as $\\sqrt{x}$ instead of $2\\sqrt{x}$, and $25$ is $x + 9$.",
      },
      {
        question: "What value of $x$ satisfies $\\sqrt{x + 24} - \\sqrt{x} = 2$?",
        options: ["$5$", "$49$", "$100$", "$25$"],
        correctAnswer: 3,
        explanation: "Write $\\sqrt{x + 24} = 2 + \\sqrt{x}$ and square: $x + 24 = 4 + 4\\sqrt{x} + x$, so $\\sqrt{x} = 5$ and $x = 25$ (check: $7 - 5 = 2$). $5$ is $\\sqrt{x}$, $49$ is $x + 24$, and $100$ comes from a middle term of $2\\sqrt{x}$ instead of $4\\sqrt{x}$.",
      },
      {
        question: "What value of $x$ satisfies $\\sqrt{x + 5} + \\sqrt{x} = 5$?",
        options: ["$10$", "$4$", "$16$", "$9$"],
        correctAnswer: 1,
        explanation: "Write $\\sqrt{x + 5} = 5 - \\sqrt{x}$ and square: $x + 5 = 25 - 10\\sqrt{x} + x$, so $\\sqrt{x} = 2$ and $x = 4$ (check: $3 + 2 = 5$). $10$ comes from squaring each term alone ($2x + 5 = 25$), $16$ from a middle term of $5\\sqrt{x}$, and $9$ is $x + 5$.",
      },
      {
        question: "What value of $x$ satisfies $\\sqrt{x + 45} - \\sqrt{x} = 3$?",
        options: ["$6$", "$81$", "$144$", "$36$"],
        correctAnswer: 3,
        explanation: "Write $\\sqrt{x + 45} = 3 + \\sqrt{x}$ and square: $x + 45 = 9 + 6\\sqrt{x} + x$, so $\\sqrt{x} = 6$ and $x = 36$ (check: $9 - 6 = 3$). $6$ is $\\sqrt{x}$, $81$ is $x + 45$, and $144$ comes from a middle term of $3\\sqrt{x}$ instead of $6\\sqrt{x}$.",
      },
      {
        question: "If $\\sqrt{x + 15} - \\sqrt{x} = 1$, what is the value of $\\sqrt{x + 15} + \\sqrt{x}$?",
        options: ["$7$", "$8$", "$15$", "$49$"],
        correctAnswer: 2,
        explanation: "Write $\\sqrt{x + 15} = 1 + \\sqrt{x}$ and square: $x + 15 = 1 + 2\\sqrt{x} + x$, so $\\sqrt{x} = 7$ and $x = 49$. Then $\\sqrt{x + 15} = \\sqrt{64} = 8$, and the sum is $8 + 7 = 15$. $7$ and $8$ are the two separate square roots, and $49$ is $x$.",
      },
      {
        question: "To solve $\\sqrt{x + 20} - \\sqrt{x} = 2$, a student rewrites it as $\\sqrt{x + 20} = 2 + \\sqrt{x}$ and squares both sides. Which equation is the correct result?",
        options: ["$x + 20 = 4 + 2\\sqrt{x} + x$", "$x + 20 = 4 - 4\\sqrt{x} + x$", "$x + 20 = 4 + 4\\sqrt{x} + x$", "$x + 20 = 4 + x$"],
        correctAnswer: 2,
        explanation: "$(2 + \\sqrt{x})^{2} = 2^{2} + 2(2)(\\sqrt{x}) + (\\sqrt{x})^{2} = 4 + 4\\sqrt{x} + x$. The version with $2\\sqrt{x}$ forgets to multiply by the $2$ being squared, the version with a minus sign has the wrong sign, and $4 + x$ squares each term alone and drops the middle term.",
      },
    ],
  },
  ["Do you need to check for extraneous solutions after cubing both sides of a cube-root equation?"]: {
    kind: "calc",
    more: [
      {
        question: "What value of $x$ satisfies $\\sqrt[3]{3x + 1} = 4$?",
        options: ["$5$", "$21$", "$63$", "$1$"],
        correctAnswer: 1,
        explanation: "Cube both sides: $3x + 1 = 4^{3} = 64$, so $3x = 63$ and $x = 21$. No check is needed after cubing. $5$ squares instead of cubing ($3x + 1 = 16$), $63$ stops before dividing by $3$, and $1$ never removes the root ($3x + 1 = 4$).",
      },
      {
        question: "Which of the following describes the solutions of $\\sqrt[3]{x + 10} = -3$?",
        options: ["$x = 17$ only", "$x = -37$ only", "$x = -19$ only", "No real solution"],
        correctAnswer: 1,
        explanation: "A cube root can be negative, and cubing keeps the sign: $x + 10 = (-3)^{3} = -27$, so $x = -37$. $17$ uses $+27$, $-19$ uses $-9$ (multiplying by $3$ instead of cubing), and the answer of no real solution applies the square-root rule to a cube root.",
      },
      {
        question: "Which of the following gives every solution of $\\sqrt[3]{x^{2} - 1} = 2$?",
        options: ["$3$ only", "$-3$ only", "No real solution", "$-3$ and $3$"],
        correctAnswer: 3,
        explanation: "Cube both sides: $x^{2} - 1 = 8$, so $x^{2} = 9$ and $x = 3$ or $x = -3$. Cubing cannot create a false solution, so both stand: each gives $\\sqrt[3]{8} = 2$. Keeping only one of them throws away a valid solution for no reason.",
      },
      {
        question: "Which one of these four equations has no real number $x$ that makes it true?",
        options: ["$\\sqrt[3]{x - 4} = -2$", "$\\sqrt{x - 4} = -2$", "$\\sqrt[3]{x + 4} = -2$", "$\\sqrt{x - 4} = 2$"],
        correctAnswer: 1,
        explanation: "A square root is never negative, so $\\sqrt{x - 4} = -2$ has no solution; squaring would give the false candidate $x = 8$. Cube roots can be negative: the two cube-root equations give $x = -4$ and $x = -12$, and $\\sqrt{x - 4} = 2$ gives $x = 8$, which checks.",
      },
      {
        question: "A student cubes both sides of $\\sqrt[3]{7x + 6} = x$, factors, and finds the candidates $x = -2$, $x = -1$ and $x = 3$. How many of these candidates satisfy the original equation?",
        options: ["Exactly three", "Exactly zero", "Exactly one", "Exactly two"],
        correctAnswer: 0,
        explanation: "Cubing keeps the sign, so it cannot create a false solution, and all three work: $\\sqrt[3]{-8} = -2$, $\\sqrt[3]{-1} = -1$ and $\\sqrt[3]{27} = 3$. Throwing out the negative candidates applies the square-root rule to a cube root.",
      },
      {
        question: "The radius $r$, in centimeters, of a droplet is modeled by $r = \\sqrt[3]{m - 9}$, where $m$ is its mass in milligrams. What is the mass, in milligrams, of a droplet with a radius of $4$ centimeters?",
        options: ["$25$", "$73$", "$21$", "$55$"],
        correctAnswer: 1,
        explanation: "Set $\\sqrt[3]{m - 9} = 4$ and cube: $m - 9 = 64$, so $m = 73$. $25$ squares instead of cubing ($16 + 9$), $21$ multiplies by $3$ ($12 + 9$), and $55$ subtracts $9$ from $64$ instead of adding it.",
      },
    ],
  },
  ["In a square-root model such as $t = \\frac{1}{4}\\sqrt{d}$, what happens to $d$ when $t$ is doubled?"]: {
    kind: "calc",
    more: [
      {
        question: "The time $t$, in seconds, for an object to fall $d$ meters is modeled by $t = 0.45\\sqrt{d}$. If the fall time is tripled, the distance fallen is multiplied by what number?",
        options: ["$3$", "$9$", "$6$", "$\\sqrt{3}$"],
        correctAnswer: 1,
        explanation: "Solving for $d$ gives $d = \\left(\\frac{t}{0.45}\\right)^{2}$, so $d$ grows with the square of $t$: tripling $t$ multiplies $d$ by $3^{2} = 9$. $3$ treats the model as linear, $6$ doubles the $3$ instead of squaring it, and $\\sqrt{3}$ applies the root in the wrong direction.",
      },
      {
        question: "The period $T$, in seconds, of a pendulum of length $L$ meters is modeled by $T = 2\\sqrt{L}$. One pendulum has a period of $4$ seconds and another has a period of $6$ seconds. How many meters longer is the second pendulum?",
        options: ["$9$", "$2$", "$1$", "$5$"],
        correctAnswer: 3,
        explanation: "Solve for $L$: $L = \\frac{T^{2}}{4}$. The lengths are $\\frac{16}{4} = 4$ and $\\frac{36}{4} = 9$ meters, a difference of $5$. $9$ is the second length itself, $2$ is the difference of the periods, and $1$ uses $\\frac{T}{2}$ without squaring ($3 - 2$).",
      },
      {
        question: "The speed $s$ of a wave on a string under tension $F$ is modeled by $s = 6\\sqrt{F}$. If the speed is cut in half, the tension is multiplied by what number?",
        options: ["$\\frac{1}{2}$", "$2$", "$\\frac{1}{4}$", "$4$"],
        correctAnswer: 2,
        explanation: "Solving for $F$ gives $F = \\frac{s^{2}}{36}$, so $F$ changes with the square of $s$: halving $s$ multiplies $F$ by $\\left(\\frac{1}{2}\\right)^{2} = \\frac{1}{4}$. $\\frac{1}{2}$ treats the model as linear, and $2$ and $4$ make the tension grow when it must shrink.",
      },
      {
        question: "A model gives $v = 3\\sqrt{d}$, where $v$ is a speed and $d$ is a depth in meters. At one location $v = 15$. At a second location $v$ is twice as great. What is the depth, in meters, at the second location?",
        options: ["$50$", "$100$", "$75$", "$900$"],
        correctAnswer: 1,
        explanation: "At the first location $\\sqrt{d} = 5$, so $d = 25$. Doubling $v$ gives $3\\sqrt{d} = 30$, so $\\sqrt{d} = 10$ and $d = 100$. $50$ doubles the depth instead of multiplying it by $4$, $75$ is how much deeper the second location is, and $900$ squares $30$ without dividing by $3$ first.",
      },
      {
        question: "In the model $t = \\frac{1}{3}\\sqrt{d}$, which equation gives $d$ in terms of $t$?",
        options: ["$d = 9t^{2}$", "$d = 3t^{2}$", "$d = \\frac{t^{2}}{9}$", "$d = 9t$"],
        correctAnswer: 0,
        explanation: "Multiply by $3$ to get $\\sqrt{d} = 3t$, then square both sides: $d = (3t)^{2} = 9t^{2}$. $3t^{2}$ squares $t$ but not the $3$, $\\frac{t^{2}}{9}$ divides by $3$ instead of multiplying, and $9t$ leaves out the square on $t$.",
      },
      {
        question: "A sensor's reading $r$ is related to the power $P$ of a signal by $r = 5\\sqrt{P}$. The reading for signal A is $4$ times the reading for signal B. The power of signal A is how many times the power of signal B?",
        options: ["$4$", "$16$", "$8$", "$2$"],
        correctAnswer: 1,
        explanation: "Solving for $P$ gives $P = \\frac{r^{2}}{25}$, so $P$ grows with the square of $r$: a reading $4$ times as large means a power $4^{2} = 16$ times as large. $4$ treats the model as linear, $8$ doubles the $4$ instead of squaring it, and $2$ takes a square root instead.",
      },
    ],
  },
  ["What is $\\sqrt{x^{2}}$?"]: {
    kind: "calc",
    more: [
      {
        question: "The equation $\\sqrt{(x + 4)^{2}} = 9$ is true for which values of $x$?",
        options: ["$5$ only", "$-5$ and $13$", "$5$ and $13$", "$-13$ and $5$"],
        correctAnswer: 3,
        explanation: "$\\sqrt{(x + 4)^{2}} = |x + 4|$, so $x + 4 = 9$ or $x + 4 = -9$, giving $x = 5$ or $x = -13$. The answer of $5$ only treats the root as $x + 4$ and loses a solution, and the choices with $13$ subtract $4$ with the wrong sign.",
      },
      {
        question: "What is the sum of the solutions of the equation $\\sqrt{(x - 6)^{2}} = 10$?",
        options: ["$12$", "$16$", "$20$", "$-4$"],
        correctAnswer: 0,
        explanation: "$|x - 6| = 10$ gives $x = 16$ or $x = -4$, and $16 + (-4) = 12$. $16$ and $-4$ are each only one of the two solutions, and $20$ adds $16$ and $4$, losing the negative sign.",
      },
      {
        question: "If $x = -7$, what is the value of $\\sqrt{x^{2}} + x$?",
        options: ["$-14$", "$14$", "$-7$", "$0$"],
        correctAnswer: 3,
        explanation: "$\\sqrt{x^{2}} = |x| = 7$, so the value is $7 + (-7) = 0$. $-14$ treats $\\sqrt{x^{2}}$ as $x$ (giving $-7 - 7$), $14$ makes both terms positive, and $-7$ drops the radical term.",
      },
      {
        question: "Suppose $x$ is negative. Which expression always has the same value as $\\sqrt{25x^{2}}$?",
        options: ["$5x$", "$-25x$", "$5x^{2}$", "$-5x$"],
        correctAnswer: 3,
        explanation: "$\\sqrt{25x^{2}} = 5|x|$, and for negative $x$, $|x| = -x$, so the expression is $-5x$, which is positive. $5x$ would be negative, and a square root is never negative. $-25x$ does not take the root of $25$, and $5x^{2}$ does not take the root of $x^{2}$.",
      },
      {
        question: "When $x > 3$, the expression $\\sqrt{(3 - x)^{2}}$ simplifies to which of these?",
        options: ["$x - 3$", "$3 - x$", "$x + 3$", "$-x - 3$"],
        correctAnswer: 0,
        explanation: "$\\sqrt{(3 - x)^{2}} = |3 - x|$. For $x > 3$, $3 - x$ is negative, so its absolute value is $-(3 - x) = x - 3$. $3 - x$ would be negative, which a square root cannot be, and the other two change the $3$ into the wrong sign.",
      },
      {
        question: "What is the least value of $x$ that satisfies $\\sqrt{(2x - 1)^{2}} = 7$?",
        options: ["$-4$", "$3$", "$-3$", "$4$"],
        correctAnswer: 2,
        explanation: "$|2x - 1| = 7$ gives $2x - 1 = 7$, so $x = 4$, or $2x - 1 = -7$, so $x = -3$. The least is $-3$. $4$ is the only solution found when the root is treated as $2x - 1$, and $-4$ and $3$ come from adding $1$ with the wrong sign.",
      },
    ],
  },
  ["Several different bases appear in one expression, such as $\\frac{9^{n+1}}{3^{2n-1}}$. What is the first move?"]: {
    kind: "calc",
    more: [
      {
        question: "For every integer $n$, the expression $\\frac{25^{n+1}}{5^{2n}}$ has the same value. What is that value?",
        options: ["$25$", "$5$", "$125$", "$625$"],
        correctAnswer: 0,
        explanation: "Rewrite $25$ as $5^{2}$: the top is $5^{2n+2}$, so the expression is $5^{(2n+2)-2n} = 5^{2} = 25$. $5$ comes from writing the top as $5^{2n+1}$ (not distributing the $2$), and $125$ and $625$ come from miscounting the leftover exponent.",
      },
      {
        question: "If $8^{x} = 16^{3}$, what is the value of $x$?",
        options: ["$6$", "$4$", "$12$", "$2$"],
        correctAnswer: 1,
        explanation: "Write both sides as powers of $2$: $2^{3x} = (2^{4})^{3} = 2^{12}$, so $3x = 12$ and $x = 4$. $6$ uses $16 \\cdot 3 \\div 8$ on the bases, $12$ stops before dividing by $3$, and $2$ treats $16$ as $8 \\cdot 2$ and ignores the powers.",
      },
      {
        question: "If $27^{2} \\cdot 9^{3} = 3^{k}$, what is the value of $k$?",
        options: ["$5$", "$36$", "$10$", "$12$"],
        correctAnswer: 3,
        explanation: "$27^{2} = (3^{3})^{2} = 3^{6}$ and $9^{3} = (3^{2})^{3} = 3^{6}$, so the product is $3^{6+6} = 3^{12}$. $5$ adds the original exponents without changing the bases, $36$ multiplies the exponents $6 \\cdot 6$ instead of adding, and $10$ adds $3 + 2$ and $2 + 3$ instead of multiplying.",
      },
      {
        question: "For every integer $n$, the expression $\\frac{4^{n+2} \\cdot 2^{n}}{8^{n}}$ has the same value. What is that value?",
        options: ["$4$", "$8$", "$64$", "$16$"],
        correctAnswer: 3,
        explanation: "In base $2$: $4^{n+2} = 2^{2n+4}$ and $8^{n} = 2^{3n}$, so the expression is $2^{(2n+4)+n-3n} = 2^{4} = 16$. $4$ comes from writing $4^{n+2}$ as $2^{2n+2}$ (not distributing the $2$), and $8$ and $64$ come from miscounting the leftover exponent.",
      },
      {
        question: "The expression $16^{x} \\cdot 32$ can be rewritten as a single power of $2$. Which power is it?",
        options: ["$2^{20x}$", "$2^{9x}$", "$2^{4x+5}$", "$2^{4x+32}$"],
        correctAnswer: 2,
        explanation: "$16^{x} = (2^{4})^{x} = 2^{4x}$ and $32 = 2^{5}$, so the product is $2^{4x+5}$. $2^{20x}$ multiplies the exponents, $2^{9x}$ adds $4$ and $5$ before attaching the $x$, and $2^{4x+32}$ uses $32$ itself as an exponent.",
      },
      {
        question: "For every integer $n$, the expression $\\left(\\frac{1}{9}\\right)^{n} \\cdot 3^{2n+1}$ has the same value. What is that value?",
        options: ["$3$", "$9$", "$27$", "$\\frac{1}{3}$"],
        correctAnswer: 0,
        explanation: "Rewrite $\\frac{1}{9}$ as $3^{-2}$: $\\left(3^{-2}\\right)^{n} = 3^{-2n}$, so the expression is $3^{-2n+2n+1} = 3^{1} = 3$. $9$ and $27$ come from miscounting the leftover exponent, and $\\frac{1}{3}$ comes from a sign slip that leaves $3^{-1}$.",
      },
    ],
  },
}
