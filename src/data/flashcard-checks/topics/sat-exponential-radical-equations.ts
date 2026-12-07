import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-exponential-radical-equations`: one per card, keyed by the
 * card's exact front text. Moved here with the cards when the topic was cut
 * (scripts/flashcard-checks/move-checks.ts).
 */
export const checks: Record<string, CardCheck> = {
  ["How do you solve $4^x = 8$ using same-base method?"]: {
    question: "A student rewrites both sides of $8^{x} = 32$ as powers of $2$. What value of $x$ does the student find?",
    options: ["$\\frac{3}{5}$", "$\\frac{5}{3}$", "$4$", "$2$"],
    correctAnswer: 1,
    explanation: "Since $8 = 2^{3}$ and $32 = 2^{5}$, the equation is $2^{3x} = 2^{5}$, so $3x = 5$ and $x = \\frac{5}{3}$. The value $\\frac{3}{5}$ divides the exponents the wrong way round, $4$ divides $32$ by $8$, and $2$ subtracts the exponents $5 - 3$.",
  },
  ["When solving a radical equation, why must you check your solutions?"]: {
    question: "Squaring both sides of $\\sqrt{5x + 6} = x$ gives $x^{2} - 5x - 6 = 0$. What is the sum of all values of $x$ that satisfy the original equation?",
    options: ["$5$", "$-1$", "$6$", "$-5$"],
    correctAnswer: 2,
    explanation: "The squared equation factors as $(x - 6)(x + 1) = 0$, so the candidates are $6$ and $-1$. In the original, $x = 6$ gives $\\sqrt{36} = 6$, which is true, but $x = -1$ gives $\\sqrt{1} = -1$, which is false, so the only solution is $6$. The value $5$ adds both candidates without checking, $-1$ keeps the extraneous one, and $-5$ adds candidates with their signs flipped.",
  },
  ["What is the difference between $(-3)^{2}$ and $-3^{2}$?"]: {
    question: "What is the value of $-5^{2} + (-2)^{3}$?",
    options: ["$-33$", "$17$", "$33$", "$-17$"],
    correctAnswer: 0,
    explanation: "In $-5^{2}$ the exponent applies to $5$ only, giving $-25$, and an odd power of a negative base stays negative, so $(-2)^{3} = -8$; the total is $-33$. The value $17$ reads $-5^{2}$ as $25$, $33$ makes both terms positive, and $-17$ makes $(-2)^{3}$ positive.",
  },
  ["How do you solve an exponential equation whose base is a fraction, such as $\\left(\\frac{1}{2}\\right)^{x} = 4^{x-3}$?"]: {
    question: "What value of $x$ satisfies $\\left(\\frac{1}{4}\\right)^{x} = 8^{x-5}$?",
    options: ["$3$", "$15$", "$1$", "$-3$"],
    correctAnswer: 0,
    explanation: "With base $2$: $\\frac{1}{4} = 2^{-2}$ and $8 = 2^{3}$, so $-2x = 3x - 15$ and $x = 3$. The value $15$ writes $\\frac{1}{4}$ as $2^{2}$ with no negative sign, $1$ does not multiply the $-5$ by $3$, and $-3$ is a sign slip in the last step.",
  },
  ["If $2^{a} = 5$, how do you find $2^{3a}$ or $2^{a+3}$ without finding $a$?"]: {
    question: "If $3^{k} = 4$, what is the value of $3^{2k+1}$?",
    options: ["$24$", "$19$", "$9$", "$48$"],
    correctAnswer: 3,
    explanation: "Split the exponent: $3^{2k+1} = (3^{k})^{2} \\cdot 3 = 16 \\cdot 3 = 48$. The value $24$ doubles $4$ where it should be squared, $19$ adds the $3$ where it should multiply, and $9$ computes $2 \\cdot 4 + 1$ as if the exponent rules applied to the value itself.",
  },
  ["Both sides of an equation are powers of the same base, but an exponent contains $x^{2}$, as in $3^{x^{2}} \\cdot 3^{5} = (3^{x})^{6}$. What do you do?"]: {
    question: "The equation $\\frac{2^{x^{2}}}{2^{8}} = (2^{x})^{2}$ has two solutions. What is the sum of the two solutions?",
    options: ["$4$", "$2$", "$-8$", "$6$"],
    correctAnswer: 1,
    explanation: "Setting exponents equal gives $x^{2} - 8 = 2x$, so $x^{2} - 2x - 8 = 0$ and $x = 4$ or $x = -2$; the sum is $2$. The value $4$ is one solution alone, $-8$ is the product of the solutions, and $6$ is the distance between them.",
  },
  ["What are the four steps for solving a radical equation such as $\\sqrt{x + 3} = x - 3$?"]: {
    question: "Which of the following gives every solution of $\\sqrt{2x + 1} + 1 = x$?",
    options: ["$4$ only", "$0$ only", "$0$ and $4$", "$-4$ and $0$"],
    correctAnswer: 0,
    explanation: "Isolate the radical, $\\sqrt{2x + 1} = x - 1$, then square: $2x + 1 = x^{2} - 2x + 1$, so $x = 0$ or $x = 4$. Checking in the original, $x = 4$ gives $3 + 1 = 4$, but $x = 0$ gives $2 = 0$, so $0$ is extraneous. Keeping both skips the check, and $-4$ comes from a sign slip when factoring $x^{2} - 4x$.",
  },
  ["Why can squaring both sides of an equation create an extraneous solution?"]: {
    question: "Squaring both sides of $\\sqrt{x + 6} = -x$ leads to the candidates $x = 3$ and $x = -2$. Which statement about the original equation is correct?",
    options: ["Only $x = 3$ is a solution, since a solution cannot be negative.", "Both are solutions, since each one satisfies the squared equation.", "Only $x = -2$ is a solution, since $x = 3$ makes the right side $-3$.", "Neither is a solution, since a square root cannot equal $-x$."],
    correctAnswer: 2,
    explanation: "At $x = 3$ the left side is $\\sqrt{9} = 3$ and the right side is $-3$: the sides are opposites, which squaring hides, so $3$ is extraneous. At $x = -2$ both sides equal $2$. The test is the sign of the other SIDE, not the sign of $x$, so rejecting $-2$ is wrong, and passing the squared equation is not enough.",
  },
  ["How do you solve an equation with two square roots, such as $\\sqrt{x + 7} - \\sqrt{x} = 1$?"]: {
    question: "What value of $x$ satisfies $\\sqrt{x + 16} - \\sqrt{x} = 2$?",
    options: ["$3$", "$9$", "$36$", "$25$"],
    correctAnswer: 1,
    explanation: "Write $\\sqrt{x + 16} = 2 + \\sqrt{x}$ and square: $x + 16 = 4 + 4\\sqrt{x} + x$, so $\\sqrt{x} = 3$ and $x = 9$. The value $3$ is $\\sqrt{x}$, $36$ uses a middle term of $2\\sqrt{x}$ where $4\\sqrt{x}$ is correct, and $25$ is the value of $x + 16$.",
  },
  ["Do you need to check for extraneous solutions after cubing both sides of a cube-root equation?"]: {
    question: "Which of the following describes the solutions of $\\sqrt[3]{x - 5} = -2$?",
    options: ["$x = -3$ only", "$x = 13$ only", "$x = -1$ only", "No real solution"],
    correctAnswer: 0,
    explanation: "Cubing keeps the sign: $x - 5 = (-2)^{3} = -8$, so $x = -3$, and no check is needed. Saying there is no solution applies the square-root rule to a cube root, which CAN be negative. The value $13$ cubes $-2$ to get $8$, and $-1$ multiplies $-2$ by $3$.",
  },
  ["In a square-root model such as $t = \\frac{1}{4}\\sqrt{d}$, what happens to $d$ when $t$ is doubled?"]: {
    question: "From a height of $h$ meters, the distance to the horizon is modeled by $D = 4\\sqrt{h}$ kilometers. An observer who can see $12$ kilometers climbs until the distance is $24$ kilometers. How many meters higher is the observer?",
    options: ["$36$", "$9$", "$18$", "$27$"],
    correctAnswer: 3,
    explanation: "Solving for $h$ gives $h = \\frac{D^{2}}{16}$: the heights are $\\frac{144}{16} = 9$ and $\\frac{576}{16} = 36$, so the climb is $27$ meters. The value $36$ is the new height, not the increase. The value $9$ doubles the height to $18$ and subtracts, and $18$ is that doubled height; doubling $D$ multiplies $h$ by $4$.",
  },
  ["What is $\\sqrt{x^{2}}$?"]: {
    question: "The equation $\\sqrt{(x - 2)^{2}} = 5$ is true for which values of $x$?",
    options: ["$7$ only", "$-3$ and $7$", "$3$ and $7$", "$-7$ and $3$"],
    correctAnswer: 1,
    explanation: "Since $\\sqrt{(x - 2)^{2}} = |x - 2|$, the equation is $|x - 2| = 5$, so $x - 2 = 5$ or $x - 2 = -5$: $x = 7$ or $x = -3$. Answering $7$ only treats the root as $x - 2$ and loses a solution. The pair $-7$ and $3$ solves $|x + 2| = 5$, and $3$ in place of $-3$ is a sign slip.",
  },
  ["Several different bases appear in one expression, such as $\\frac{9^{n+1}}{3^{2n-1}}$. What is the first move?"]: {
    question: "For every integer $n$, the expression $\\frac{8^{n} \\cdot 4}{2^{3n-1}}$ has the same value. What is that value?",
    options: ["$8$", "$2$", "$4$", "$16$"],
    correctAnswer: 0,
    explanation: "Write everything with base $2$: the top is $2^{3n} \\cdot 2^{2} = 2^{3n+2}$, and $2^{(3n+2)-(3n-1)} = 2^{3} = 8$. The value $2$ subtracts $1$ where the exponent should gain $1$, $4$ ignores the $-1$ in the bottom exponent, and $16$ writes $4$ as $2^{3}$.",
  },
}
