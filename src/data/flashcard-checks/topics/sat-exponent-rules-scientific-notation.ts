import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-exponent-rules-scientific-notation`: one per card, keyed by the
 * card's exact front text. Moved here with the cards when the topic was cut
 * (scripts/flashcard-checks/move-checks.ts).
 */
export const checks: Record<string, CardCheck> = {
  ["What are the five key exponent rules?"]: {
    question: "For $x \\neq 0$, the expression $\\frac{x^{7} \\cdot x^{-2}}{(x^{2})^{3}}$ can be written as $x^{k}$. What is the value of $k$?",
    options: ["$0$", "$1$", "$-1$", "$-20$"],
    correctAnswer: 2,
    explanation: "The top is $x^{7 + (-2)} = x^{5}$ and the bottom is $x^{2 \\cdot 3} = x^{6}$, so the quotient is $x^{5 - 6} = x^{-1}$. Getting $0$ adds $2 + 3$ in the power of a power, $1$ subtracts in the wrong order, and $-20$ multiplies $7$ by $-2$ where the exponents should be added.",
  },
  ["What does $x^{-3}$ equal?"]: {
    question: "A recipe scales an amount by the factor $5 \\cdot 2^{-3}$. What is the value of this factor?",
    options: ["$-40$", "$-\\frac{5}{8}$", "$-30$", "$\\frac{5}{8}$"],
    correctAnswer: 3,
    explanation: "A negative exponent is a reciprocal, so $2^{-3} = \\frac{1}{8}$ and the factor is $\\frac{5}{8}$. The value $-40$ treats $2^{-3}$ as $-8$, $-\\frac{5}{8}$ takes the reciprocal but also attaches a negative sign, and $-30$ multiplies $2$ by $-3$.",
  },
  ["Simplify $(x^2y^3)^4$."]: {
    question: "A square has a side length of $a^{3}b^{5}$, where $a$ and $b$ are positive. Which expression gives the area of the square?",
    options: ["$a^{6}b^{10}$", "$a^{5}b^{7}$", "$a^{9}b^{25}$", "$a^{6}b^{5}$"],
    correctAnswer: 0,
    explanation: "The area is $(a^{3}b^{5})^{2}$, and the outside exponent multiplies each inside exponent: $a^{6}b^{10}$. The answer $a^{5}b^{7}$ adds $2$ to each exponent, $a^{9}b^{25}$ squares the exponents themselves, and $a^{6}b^{5}$ applies the square to the first factor only.",
  },
  ["How do you evaluate a fraction raised to a negative exponent, such as $\\left(\\frac{2}{5}\\right)^{-3}$?"]: {
    question: "What is the value of $\\left(\\frac{3}{4}\\right)^{-2}$?",
    options: ["$\\frac{9}{16}$", "$-\\frac{9}{16}$", "$\\frac{16}{9}$", "$-\\frac{3}{2}$"],
    correctAnswer: 2,
    explanation: "Flip the fraction and make the exponent positive: $\\left(\\frac{4}{3}\\right)^{2} = \\frac{16}{9}$. The value $\\frac{9}{16}$ squares without flipping, $-\\frac{9}{16}$ reads the negative exponent as a negative sign, and $-\\frac{3}{2}$ multiplies the fraction by $-2$.",
  },
  ["Does an exponent distribute over a sum? What is $(x + y)^{2}$?"]: {
    question: "Two numbers $x$ and $y$ have a sum of $7$ and a product of $10$. What is the value of $x^{2} + y^{2}$?",
    options: ["$49$", "$69$", "$39$", "$29$"],
    correctAnswer: 3,
    explanation: "Since $(x + y)^{2} = x^{2} + 2xy + y^{2}$, we get $49 = x^{2} + y^{2} + 20$, so $x^{2} + y^{2} = 29$. The value $49$ assumes the square distributes over the sum, $69$ adds the $2xy$ term where it should be subtracted, and $39$ uses $xy$ in place of $2xy$.",
  },
  ["Powers of the same base are ADDED, as in $2^{x+2} + 2^{x}$. How do you combine them?"]: {
    question: "If $5^{x+1} + 5^{x} = 150$, what is the value of $5^{x-1}$?",
    options: ["$2$", "$5$", "$25$", "$125$"],
    correctAnswer: 1,
    explanation: "Factoring gives $5^{x}(5 + 1) = 150$, so $5^{x} = 25$ and $5^{x-1} = \\frac{25}{5} = 5$. The value $25$ is $5^{x}$ and $2$ is $x$, neither of which is what is asked, and $125$ is $5^{x+1}$, which multiplies by $5$ where it should divide.",
  },
  ["How do you simplify a quotient such as $\\frac{5^{n+1} - 5^{n}}{5^{n-1}}$ that should not depend on $n$?"]: {
    question: "For every integer $n$, the expression $\\frac{3^{n+2} + 3^{n}}{3^{n-1}}$ has the same value. What is that value?",
    options: ["$10$", "$27$", "$30$", "$90$"],
    correctAnswer: 2,
    explanation: "The top factors as $3^{n}(9 + 1) = 10 \\cdot 3^{n}$ and the bottom is $\\frac{3^{n}}{3}$, so the value is $10 \\cdot 3 = 30$. The value $10$ forgets the $3$ that comes from the bottom, $27$ divides only the first term of the top, and $90$ treats the bottom as $\\frac{3^{n}}{9}$.",
  },
  ["What are the two requirements for a number written in scientific notation, $a \\times 10^{n}$?"]: {
    question: "Which of the following shows $0.0048$ written correctly in scientific notation?",
    options: ["$4.8 \\times 10^{-3}$", "$48 \\times 10^{-4}$", "$4.8 \\times 10^{3}$", "$0.48 \\times 10^{-2}$"],
    correctAnswer: 0,
    explanation: "The front number must be at least $1$ and less than $10$, and a small number needs a negative exponent: $4.8 \\times 10^{-3}$. The forms with $48$ and $0.48$ have the right value but a front number outside that range, and $4.8 \\times 10^{3}$ is $4{,}800$.",
  },
  ["How do you multiply or divide two numbers in scientific notation?"]: {
    question: "A printer makes $5 \\times 10^{4}$ labels per hour, and each label uses $6 \\times 10^{-7}$ liters of ink. How many liters of ink does the printer use per hour?",
    options: ["$3 \\times 10^{-4}$", "$3 \\times 10^{-27}$", "$1.1 \\times 10^{-2}$", "$3 \\times 10^{-2}$"],
    correctAnswer: 3,
    explanation: "Multiply the front numbers and add the exponents: $30 \\times 10^{-3}$, and moving the decimal one place left raises the exponent to give $3 \\times 10^{-2}$. The answer $3 \\times 10^{-4}$ lowers the exponent in that last step, $3 \\times 10^{-27}$ multiplies the exponents, and $1.1 \\times 10^{-2}$ adds the front numbers.",
  },
  ["How do you add or subtract numbers in scientific notation?"]: {
    question: "One town has $6.2 \\times 10^{5}$ residents and a nearby town has $3 \\times 10^{4}$ residents. What is the total number of residents in the two towns?",
    options: ["$9.2 \\times 10^{5}$", "$6.5 \\times 10^{5}$", "$9.2 \\times 10^{9}$", "$6.23 \\times 10^{5}$"],
    correctAnswer: 1,
    explanation: "Match the exponents first: $3 \\times 10^{4} = 0.3 \\times 10^{5}$, so the total is $6.5 \\times 10^{5}$. The answer $9.2 \\times 10^{5}$ adds $6.2 + 3$ without matching the powers, $9.2 \\times 10^{9}$ also adds the exponents, and $6.23 \\times 10^{5}$ shifts the decimal two places where one is needed.",
  },
  ["A scientific-notation question gives a rate per hour and asks for the rate per second (or gives grams and asks about kilograms). What comes first?"]: {
    question: "A pump moves $7.2 \\times 10^{6}$ liters of water per hour at a steady rate. There are $60$ minutes in an hour and $60$ seconds in a minute. How many liters does it move per second?",
    options: ["$1.2 \\times 10^{5}$", "$2 \\times 10^{9}$", "$2 \\times 10^{3}$", "$2.6 \\times 10^{10}$"],
    correctAnswer: 2,
    explanation: "One hour is $3.6 \\times 10^{3}$ seconds, and $\\frac{7.2 \\times 10^{6}}{3.6 \\times 10^{3}} = 2 \\times 10^{3}$. The answer $1.2 \\times 10^{5}$ is the rate per minute, $2 \\times 10^{9}$ adds the exponents where they should be subtracted, and $2.6 \\times 10^{10}$ multiplies by the number of seconds.",
  },
}
