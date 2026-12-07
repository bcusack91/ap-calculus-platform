import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-quadratics-graphs`: one per card, keyed by the
 * card's exact front text. Moved here with the cards when the topic was cut
 * (scripts/flashcard-checks/move-checks.ts).
 */
export const checks: Record<string, CardCheck> = {
  ["How many times can a line intersect a parabola?"]: {
    question: "The graphs of $y = x^{2} - 4x + 6$ and $y = 2x - 4$ are drawn on the same axes. At how many places do the two graphs cross or touch?",
    options: ["$2$", "$1$", "$0$", "$3$"],
    correctAnswer: 2,
    explanation: "Set them equal and move everything to one side: $x^{2} - 6x + 10 = 0$, whose discriminant is $36 - 40 = -4$. A negative discriminant means the graphs never meet. Two places comes from leaving the $-4$ behind, which gives $36 - 24 = 12$. One place would need a discriminant of exactly zero, and three is impossible because a quadratic has at most two solutions.",
  },
  ["How do you solve a linear-quadratic system?"]: {
    question: "The system $y = x^{2} + x - 7$ and $y = 3x + 1$ has two solutions $(x, y)$. In the solution where $x$ is negative, what is the value of $y$?",
    options: ["$-2$", "$13$", "$7$", "$-5$"],
    correctAnswer: 3,
    explanation: "Set the two equal: $x^{2} - 2x - 8 = 0$, so $(x - 4)(x + 2) = 0$ and $x = 4$ or $x = -2$. The last step is the matching $y$: $3(-2) + 1 = -5$. The value $-2$ stops at $x$ and never finds $y$. The value $13$ is the $y$ that goes with $x = 4$, and $7$ comes from using $x = 2$, a sign slip in the factoring.",
  },
  ["Vertex form of a quadratic?"]: {
    question: "Which statement describes the graph of $y = -2(x + 3)^{2} + 7$?",
    options: ["Vertex $(-3, 7)$, opens down", "Vertex $(3, 7)$, opens down", "Vertex $(-3, 7)$, opens up", "Vertex $(3, -7)$, opens up"],
    correctAnswer: 0,
    explanation: "Write $x + 3$ as $x - (-3)$, so $h = -3$ and $k = 7$, and the negative $a$ means the parabola opens down. A vertex with $x = 3$ reads the sign inside the parentheses without flipping it. The choices that open up ignore the sign of $a = -2$.",
  },
  ["What number completes the square for $x^{2} + bx$?"]: {
    question: "The equation $x^{2} - 12x + 5 = 0$ is rewritten as $(x - 6)^{2} = k$. What is the value of $k$?",
    options: ["$41$", "$36$", "$139$", "$31$"],
    correctAnswer: 3,
    explanation: "Move the $5$ over: $x^{2} - 12x = -5$. Half of $-12$ is $-6$ and its square is $36$, so add $36$ to both sides: $(x - 6)^{2} = 31$. Getting $41$ adds $5$ instead of $-5$, $36$ forgets the constant entirely, and $139$ squares $12$ without halving it first.",
  },
  ["How do you write $y = x^{2} + bx + c$ in vertex form?"]: {
    question: "Which equation is $y = x^{2} + 10x + 18$ written in vertex form?",
    options: ["$y = (x + 5)^{2} + 18$", "$y = (x + 5)^{2} - 7$", "$y = (x + 5)^{2} + 43$", "$y = (x - 5)^{2} - 7$"],
    correctAnswer: 1,
    explanation: "Add and subtract $\\left(\\frac{10}{2}\\right)^{2} = 25$: $y = (x^{2} + 10x + 25) - 25 + 18 = (x + 5)^{2} - 7$. Keeping $+18$ forgets to subtract the $25$ that was added, and $+43$ adds it a second time. Writing $(x - 5)^{2}$ gives a middle term of $-10x$.",
  },
  ["How do you find the minimum or maximum VALUE of a quadratic function, and its range?"]: {
    question: "Which inequality describes every output $y$ that $f(x) = -3(x + 1)^{2} + 8$ can produce?",
    options: ["$y \\geq 8$", "$y \\leq -1$", "$y \\leq 8$", "$y \\geq -3$"],
    correctAnswer: 2,
    explanation: "The vertex is $(-1, 8)$ and $a = -3$ is negative, so the parabola opens down and $8$ is the maximum: the range is $y \\leq 8$. Writing $y \\geq 8$ treats the vertex as a minimum. The other two use $h = -1$ or $a = -3$, neither of which is the $y$-coordinate of the vertex.",
  },
  ["Standard form, factored form, vertex form: what can you read directly from each?"]: {
    question: "The function $f(x) = 2(x - 1)(x - 7)$ can be written in several equivalent forms. Which form shows the minimum value of $f$ as a constant in the expression?",
    options: ["$2(x - 4)^{2} - 18$", "$2x^{2} - 16x + 14$", "$2(x - 1)(x - 7)$", "$2(x^{2} - 8x + 7)$"],
    correctAnswer: 0,
    explanation: "Vertex form shows the vertex $(4, -18)$, so the minimum value $-18$ is visible as the constant. Standard form $2x^{2} - 16x + 14$ shows the $y$-intercept $14$, and the factored form shows the $x$-intercepts $1$ and $7$. The form $2(x^{2} - 8x + 7)$ shows none of these directly.",
  },
  ["Where is the vertex of $y = ax^{2} + bx + c$?"]: {
    question: "At which point does the graph of $y = 3x^{2} + 12x + 7$ turn around?",
    options: ["$(2, 43)$", "$(-4, 7)$", "$(-2, 7)$", "$(-2, -5)$"],
    correctAnswer: 3,
    explanation: "$x = -\\frac{b}{2a} = -\\frac{12}{6} = -2$, and substituting gives $y = 12 - 24 + 7 = -5$. Using $x = 2$ drops the negative sign, and $x = -4$ divides by $a$ instead of $2a$. The point $(-2, 7)$ uses the constant $7$ as the $y$-coordinate instead of substituting.",
  },
  ["How do you find a parabola's axis of symmetry from its two $x$-intercepts?"]: {
    question: "The graph of a quadratic function has $x$-intercepts $-3$ and $9$. What is the $x$-coordinate of its vertex?",
    options: ["$6$", "$3$", "$12$", "$-3$"],
    correctAnswer: 1,
    explanation: "The axis of symmetry is halfway between the intercepts: $\\frac{-3 + 9}{2} = 3$, and the vertex lies on it. The value $6$ is the sum of the intercepts without dividing by $2$ (and also half the distance between them). The value $12$ is the distance between the intercepts, and $-3$ is just one of the intercepts.",
  },
  ["How do you find the $y$-intercept of a quadratic given in vertex form or factored form?"]: {
    question: "What is the $y$-intercept of the graph of $y = -2(x + 1)(x - 4)$?",
    options: ["$-8$", "$-4$", "$8$", "$4$"],
    correctAnswer: 2,
    explanation: "Substitute $x = 0$: $y = -2(1)(-4) = 8$. Getting $-8$ loses one of the two negative signs, and $-4$ multiplies $1$ by $-4$ but leaves out the leading $-2$. The value $4$ is an $x$-intercept, read from the factor $(x - 4)$.",
  },
  ["How do you decide where a quadratic function is positive and where it is negative?"]: {
    question: "For which inputs $x$ does the graph of $f(x) = -(x - 1)(x - 6)$ lie above the $x$-axis?",
    options: ["$1 < x < 6$", "$x < 1$ or $x > 6$", "$-6 < x < -1$", "$x < -6$ or $x > -1$"],
    correctAnswer: 0,
    explanation: "The zeros are $1$ and $6$, and the leading negative sign means the parabola opens down, so it is positive (above the axis) between its zeros: $1 < x < 6$. Choosing $x < 1$ or $x > 6$ would be right for a parabola that opens up. The choices with $-6$ and $-1$ flip the signs of the zeros.",
  },
  ["How do you count the whole numbers that satisfy a quadratic inequality?"]: {
    question: "How many integers $x$ satisfy $(x - 3)(x - 12) \\leq 0$?",
    options: ["$8$", "$9$", "$11$", "$10$"],
    correctAnswer: 3,
    explanation: "The product is zero or negative from $x = 3$ through $x = 12$, and because of $\\leq$ both zeros count: $12 - 3 + 1 = 10$ integers. Counting $8$ leaves out both zeros, which is right only for a strict $<$. Getting $9$ subtracts without adding $1$, and $11$ adds one too many.",
  },
  ["How do you find a parabola's equation from its vertex and one other point?"]: {
    question: "A parabola has vertex $(1, -5)$ and passes through the point $(3, 7)$. Which equation describes it?",
    options: ["$y = 6(x - 1)^{2} - 5$", "$y = 3(x - 1)^{2} - 5$", "$y = 3(x + 1)^{2} - 5$", "$y = (x - 1)^{2} - 5$"],
    correctAnswer: 1,
    explanation: "Substitute the point into $y = a(x - 1)^{2} - 5$: $7 = a(2)^{2} - 5$, so $4a = 12$ and $a = 3$. Getting $a = 6$ forgets to square the $2$. Writing $(x + 1)^{2}$ puts the vertex at $x = -1$, and leaving out $a$ assumes $a = 1$, which gives $y = -1$ at $x = 3$.",
  },
  ["How do you find the points where a line and a parabola intersect?"]: {
    question: "The graphs of $y = x^{2} - 2x - 3$ and $y = 2x + 2$ intersect at two points. Which is the point with a positive $x$-coordinate?",
    options: ["$(5, 0)$", "$(5, 12)$", "$(1, 4)$", "$(-5, -8)$"],
    correctAnswer: 1,
    explanation: "Set them equal: $x^{2} - 4x - 5 = 0$, so $(x - 5)(x + 1) = 0$ and $x = 5$ or $x = -1$. Substituting $x = 5$ into the line gives $y = 12$. The point $(5, 0)$ stops at $x$ and uses $0$ for $y$. The points with $x = 1$ and $x = -5$ flip the signs of the solutions.",
  },
  ["How do you tell how many times a line and a parabola intersect without solving?"]: {
    question: "The line $y = 4x + k$ touches the parabola $y = x^{2} + 1$ at exactly one point. What is the value of $k$?",
    options: ["$3$", "$5$", "$-3$", "$-15$"],
    correctAnswer: 2,
    explanation: "Set them equal: $x^{2} - 4x + (1 - k) = 0$. One point means the discriminant is zero: $16 - 4(1 - k) = 0$, so $1 - k = 4$ and $k = -3$. The value $3$ is a sign slip, $5$ adds $4$ to $1$ instead of solving for $k$, and $-15$ leaves the $4$ out of $4ac$.",
  },
  ["When does a horizontal line $y = c$ meet a parabola at exactly one point?"]: {
    question: "The horizontal line $y = c$ meets the parabola $y = -x^{2} + 6x - 4$ at exactly one point. What is the value of $c$?",
    options: ["$5$", "$3$", "$-4$", "$-5$"],
    correctAnswer: 0,
    explanation: "A horizontal line meets a parabola once only at the vertex. The vertex is at $x = -\\frac{6}{-2} = 3$, where $y = -9 + 18 - 4 = 5$, so $c = 5$. The value $3$ is the vertex's $x$-coordinate, $-4$ is the $y$-intercept, and $-5$ is a sign slip in the substitution.",
  },
}
