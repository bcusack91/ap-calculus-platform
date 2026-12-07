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
}
