import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-quadratics-solving`: one per card, keyed by the
 * card's exact front text. Moved here with the cards when the topic was cut
 * (scripts/flashcard-checks/move-checks.ts).
 */
export const checks: Record<string, CardCheck> = {
  ["Quadratic formula?"]: {
    question: "Which expression gives the solutions of $2x^{2} - 3x - 1 = 0$?",
    options: ["$\\frac{-3 \\pm \\sqrt{17}}{4}$", "$\\frac{3 \\pm \\sqrt{17}}{2}$", "$\\frac{3 \\pm \\sqrt{17}}{4}$", "$\\frac{3 \\pm \\sqrt{1}}{4}$"],
    correctAnswer: 2,
    explanation: "Here $a = 2$, $b = -3$, $c = -1$, so $-b = 3$, $b^{2} - 4ac = 9 + 8 = 17$ and $2a = 4$. Starting with $-3$ forgets that $-b$ is positive when $b$ is negative. A denominator of $2$ drops the leading coefficient, and $\\sqrt{1}$ comes from computing $9 - 8$ instead of $9 + 8$.",
  },
  ["What does the discriminant ($b^2 - 4ac$) tell you?"]: {
    question: "The graph of which function crosses the $x$-axis at two different points?",
    options: ["$y = x^{2} - 6x + 9$", "$y = x^{2} - 6x + 10$", "$y = x^{2} - 6x + 12$", "$y = x^{2} - 6x + 7$"],
    correctAnswer: 3,
    explanation: "The discriminant is $36 - 4c$. With $c = 7$ it is $8$, which is positive, so the graph crosses the $x$-axis twice. With $c = 9$ it is $0$ (the vertex sits on the axis, one point), and with $c = 10$ or $c = 12$ it is negative (the graph never reaches the axis).",
  },
  ["What is the zero product property, and why does it let you solve a factored quadratic?"]: {
    question: "A student is asked to solve $(x - 3)(x + 1) = 12$. Which pair of numbers makes the equation a true statement?",
    options: ["$x = 3$ or $x = -1$", "$x = 15$ or $x = 11$", "$x = -5$ or $x = 3$", "$x = 5$ or $x = -3$"],
    correctAnswer: 3,
    explanation: "The zero product property needs $0$ on one side, so expand first: $x^{2} - 2x - 3 = 12$ becomes $x^{2} - 2x - 15 = 0$, or $(x - 5)(x + 3) = 0$, giving $x = 5$ or $x = -3$. Reading off $3$ and $-1$ treats the $12$ as if it were $0$. Getting $15$ and $11$ sets each factor equal to $12$, and $-5$ and $3$ flips the signs of the correct solutions.",
  },
  ["How do you solve a quadratic with no constant term, such as $3x^{2} = 12x$?"]: {
    question: "Which list gives every number that makes $2x^{2} = -14x$ a true statement?",
    options: ["$x = -7$ only", "$x = 0$ or $x = 7$", "$x = 7$ only", "$x = 0$ or $x = -7$"],
    correctAnswer: 3,
    explanation: "Move everything to one side: $2x^{2} + 14x = 0$, so $2x(x + 7) = 0$ and $x = 0$ or $x = -7$. Dividing both sides by $x$ leaves only $x = -7$ and throws away $x = 0$. The choices with $7$ come from a sign slip when moving $-14x$ across.",
  },
  ["How do you solve an equation of the form $(x - h)^{2} = k$ without expanding?"]: {
    question: "Taking the square root of both sides, which list gives every number that satisfies $(x + 2)^{2} = 25$?",
    options: ["$x = 7$ or $x = -3$", "$x = 3$ or $x = -7$", "$x = 3$ only", "$x = 23$ only"],
    correctAnswer: 1,
    explanation: "Take the square root with both signs: $x + 2 = \\pm 5$, so $x = 3$ or $x = -7$. Listing only $x = 3$ drops the negative root. Getting $7$ and $-3$ adds $2$ instead of subtracting it, and $23$ subtracts $2$ from $25$ without taking the square root.",
  },
  ["When should you use the quadratic formula (or Desmos) instead of factoring?"]: {
    question: "Which expression cannot be factored over the integers, so its zeros need the quadratic formula?",
    options: ["$x^{2} + 6x + 3$", "$x^{2} + 6x + 5$", "$x^{2} + 6x + 8$", "$x^{2} + 6x - 7$"],
    correctAnswer: 0,
    explanation: "For $x^{2} + 6x + 3$ the discriminant is $36 - 12 = 24$, which is not a perfect square, so it will not factor over the integers. The others have discriminants $16$, $4$ and $64$, all perfect squares: they factor as $(x + 1)(x + 5)$, $(x + 2)(x + 4)$ and $(x + 7)(x - 1)$.",
  },
  ["An equation with an unknown constant has \"exactly one real solution.\" What do you do, and what is that solution?"]: {
    question: "The graph of $y = 4x^{2} - 20x + c$ touches the $x$-axis at a single point, its vertex. What number is $c$?",
    options: ["$100$", "$10$", "$25$", "$-25$"],
    correctAnswer: 2,
    explanation: "Touching the axis once means one repeated zero, so set the discriminant to zero: $400 - 16c = 0$, so $c = 25$. Getting $100$ uses $b^{2} - 4c$ and drops the leading coefficient $4$. The value $10$ is only half of $b$, and $-25$ comes from a sign slip in $400 - 16c = 0$.",
  },
  ["An equation with an unknown constant has \"no real solutions.\" How do you find the least integer value of the constant?"]: {
    question: "The graph of $y = 2x^{2} + 4x + c$ never reaches the $x$-axis. What is the smallest integer that $c$ can be?",
    options: ["$3$", "$2$", "$1$", "$5$"],
    correctAnswer: 0,
    explanation: "Never reaching the axis means no real zeros, so the discriminant must be negative: $16 - 8c < 0$, so $c > 2$ and the least integer is $3$. The boundary $c = 2$ makes the discriminant zero, so the graph touches the axis once. The value $1$ reverses the inequality, and $5$ comes from $16 - 4c < 0$, which drops the leading coefficient.",
  },
  ["Before you factor to solve $x^{2} - 3x = 10$, what must you do first?"]: {
    question: "Which list gives every number that makes $x^{2} + 2x = 24$ a true statement?",
    options: ["$x = 24$ or $x = 22$", "$x = 4$ or $x = -6$", "$x = 0$ or $x = -2$", "$x = -4$ or $x = 6$"],
    correctAnswer: 1,
    explanation: "Get $0$ on one side first: $x^{2} + 2x - 24 = 0$, so $(x + 6)(x - 4) = 0$ and $x = 4$ or $x = -6$. Getting $24$ and $22$ writes $x(x + 2) = 24$ and sets each factor equal to $24$. Getting $0$ and $-2$ sets those factors equal to $0$ as if the $24$ were not there, and $-4$ and $6$ flips the signs of the correct solutions.",
  },
  ["How do you solve an equation of the form $ax^{2} - k = 0$, such as $4x^{2} - 25 = 0$?"]: {
    question: "Which choice gives every number that satisfies $9x^{2} - 16 = 0$?",
    options: ["$x = \\frac{4}{3}$ only", "$x = \\pm\\frac{3}{4}$", "$x = \\pm\\frac{4}{3}$", "$x = \\pm\\frac{16}{9}$"],
    correctAnswer: 2,
    explanation: "Isolate the square: $x^{2} = \\frac{16}{9}$, then take square roots with both signs, so $x = \\pm\\frac{4}{3}$. Listing $\\frac{4}{3}$ only drops the negative root, which also satisfies the equation. The value $\\frac{3}{4}$ turns the fraction upside down, and $\\frac{16}{9}$ stops at $x^{2}$ without taking the square root.",
  },
  ["What are $a$, $b$ and $c$ for the quadratic formula when the equation is $3x^{2} = 5x - 1$?"]: {
    question: "The quadratic formula is used to solve $2x^{2} = 9x + 3$. Which expression gives the solutions?",
    options: ["$\\frac{9 \\pm \\sqrt{105}}{4}$", "$\\frac{-9 \\pm \\sqrt{57}}{4}$", "$\\frac{-9 \\pm \\sqrt{105}}{4}$", "$\\frac{9 \\pm \\sqrt{57}}{4}$"],
    correctAnswer: 0,
    explanation: "Write it in standard form first: $2x^{2} - 9x - 3 = 0$, so $a = 2$, $b = -9$, $c = -3$. Then $-b = 9$ and $b^{2} - 4ac = 81 + 24 = 105$. Starting with $-9$ reads $b = 9$ straight off the original equation, and $\\sqrt{57}$ reads $c = 3$ the same way, which gives $81 - 24$.",
  },
}
