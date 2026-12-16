/**
 * Practice Test 6, Math Module 2, HARDER route, as served from form version 6
 * on: the first 14 items are the original module's, and positions 15-22 are
 * new, at the level of the last questions of the real harder module. The
 * original positions 15-22 (math-module-2-harder.ts) were standard one- and
 * two-step questions; attempts taken before version 6 still rebuild and grade
 * with them.
 *
 * FROZEN once a version 6 attempt exists: a change needs a new form version.
 */
import type { SatFormV5Item } from './types'
import { SAT_V5_MATH_MODULE_2_HARDER } from './math-module-2-harder'

export const SAT_V5_MATH_MODULE_2_HARDER_V6_NEW: SatFormV5Item[] = [
  {
    id: "sat-v5-m2h-23",
    question: "$px + 6y = 15$\n\n$4x + (p + 5)y = 20$\n\nIn the given system of equations, $p$ is a constant. If the system has no solution, what is the value of $p$?",
    options: ["$-8$", "$-3$", "$3$", "$8$"],
    correctIndex: 0,
    explanation: "For no solution the lines are parallel but not the same. Parallel lines need $\\frac{p}{4} = \\frac{6}{p + 5}$, so $p(p + 5) = 24$, or $(p + 8)(p - 3) = 0$. If $p = 3$, the equations are $3x + 6y = 15$ and $4x + 8y = 20$, which are both $x + 2y = 5$: infinitely many solutions. If $p = -8$, they are $-8x + 6y = 15$ and $4x - 3y = 20$. Multiplying the second by $-2$ gives $-8x + 6y = -40$, so the lines are parallel and different. The value is $-8$.",
    optionExplanations: [
      "Correct. The lines have the same slope but different intercepts when $p = -8$.",
      "This factors $p^2 + 5p - 24$ with the signs reversed.",
      "When $p = 3$ the two equations describe the same line, so there are infinitely many solutions.",
      "This reads the factor $p + 8$ as giving the solution 8.",
    ],
    difficulty: "hard",
    domain: "algebra",
    skill: "linear",
    topicSlug: "sat-systems-linear-equations",
  },
  {
    id: "sat-v5-m2h-24",
    question: "The quadratic function $f$ has a maximum value of 36. In the $xy$-plane, the graph of $y = f(x)$ passes through the points $(-2, 4)$ and $(14, 4)$. What is the value of $f(0)$?",
    options: [],
    correctIndex: -1,
    gridIn: { correctAnswer: 18, acceptableAnswers: [18], tolerance: 0 },
    explanation: "The points $(-2, 4)$ and $(14, 4)$ have the same $y$-coordinate, so the axis of symmetry is halfway between them, at $x = 6$. Then $f(x) = a(x - 6)^2 + 36$. From $f(14) = 4$, $64a = -32$ and $a = -\\frac{1}{2}$. So $f(0) = -\\frac{1}{2}(36) + 36 = 18$.",
    difficulty: "hard",
    domain: "advanced",
    skill: "advanced",
    topicSlug: "sat-quadratic-equations",
  },
  {
    id: "sat-v5-m2h-25",
    question: "A store raises the price of a jacket by 25%. Later it lowers the new price by $r$%, and then lowers the price again by the same $r$%. The final price is 20% less than the price before any of the changes. What is the value of $r$?",
    options: [],
    correctIndex: -1,
    gridIn: { correctAnswer: 20, acceptableAnswers: [20], tolerance: 0 },
    explanation: "Let the original price be 1. The final price is $1.25\\left(1 - \\frac{r}{100}\\right)^2 = 0.8$, so $\\left(1 - \\frac{r}{100}\\right)^2 = 0.64$ and $1 - \\frac{r}{100} = 0.8$. Then $r = 20$. Adding and subtracting the percents does not work, because each change applies to a different price.",
    difficulty: "hard",
    domain: "problem-solving",
    skill: "data",
    topicSlug: "sat-ratios-proportions-percents",
  },
  {
    id: "sat-v5-m2h-26",
    question: "In triangle $ABC$, angle $B$ is a right angle. Point $D$ lies on side $AC$ so that $BD$ is perpendicular to $AC$. If $AB = 15$ and $BD = 12$, what is the perimeter of triangle $ABC$?",
    options: [],
    correctIndex: -1,
    gridIn: { correctAnswer: 60, acceptableAnswers: [60], tolerance: 0 },
    explanation: "In right triangle $ABD$, $AD = \\sqrt{15^2 - 12^2} = 9$. Triangles $ABD$ and $ACB$ share angle $A$ and each has a right angle, so they are similar: $\\frac{AB}{AC} = \\frac{AD}{AB}$. Then $AC = \\frac{15^2}{9} = 25$, and $BC = \\sqrt{25^2 - 15^2} = 20$. The perimeter is $15 + 20 + 25 = 60$.",
    difficulty: "hard",
    domain: "geometry",
    skill: "geometry",
    topicSlug: "sat-geometry-trigonometry",
  },
  {
    id: "sat-v5-m2h-27",
    question: "In the $xy$-plane, line $\\ell$ passes through the points $(2k, k)$ and $(-k, 7k)$, where $k$ is a positive constant. Line $m$ is perpendicular to line $\\ell$ and crosses the $y$-axis at $(0, -3k)$. What is the $x$-coordinate of the point where the two lines intersect, in terms of $k$?",
    options: ["$\\frac{4k}{5}$", "$\\frac{8k}{5}$", "$\\frac{16k}{5}$", "$\\frac{16k}{3}$"],
    correctIndex: 2,
    explanation: "The slope of line $\\ell$ is $\\frac{7k - k}{-k - 2k} = -2$, so $y = -2(x - 2k) + k = -2x + 5k$. Line $m$ has slope $\\frac{1}{2}$, so $y = \\frac{1}{2}x - 3k$. Setting these equal, $\\frac{5}{2}x = 8k$ and $x = \\frac{16k}{5}$.",
    optionExplanations: [
      "This uses $3k$ instead of $-3k$ as the $y$-intercept of line $m$.",
      "This uses $k$ as the $y$-intercept of line $\\ell$. The value $k$ is its height at $x = 2k$, not at $x = 0$.",
      "Correct. The lines $y = -2x + 5k$ and $y = \\frac{1}{2}x - 3k$ meet where $\\frac{5}{2}x = 8k$.",
      "This uses $-\\frac{1}{2}$ as the slope of line $m$. A perpendicular slope is the opposite reciprocal of $-2$, which is $\\frac{1}{2}$.",
    ],
    difficulty: "hard",
    domain: "algebra",
    skill: "linear",
    topicSlug: "sat-linear-inequalities-graphs",
  },
  {
    id: "sat-v5-m2h-28",
    question: "The equation $\\sqrt{2x + 11} = x - k$, where $k$ is a constant, has the solution $x = 7$. Squaring both sides of the equation gives a quadratic equation with two solutions. Which value is a solution to the quadratic equation but NOT to the original equation?",
    options: ["$-7$", "$-1$", "$1$", "$2$"],
    correctIndex: 1,
    explanation: "At $x = 7$, $\\sqrt{25} = 7 - k$, so $k = 2$. Squaring $\\sqrt{2x + 11} = x - 2$ gives $2x + 11 = x^2 - 4x + 4$, or $x^2 - 6x - 7 = 0$, which factors as $(x - 7)(x + 1) = 0$. At $x = -1$ the left side of the original equation is 3 and the right side is $-3$, so $-1$ is the extra value.",
    optionExplanations: [
      "This reads the factor $x - 7$ as giving the solution $-7$.",
      "Correct. At $x = -1$ the two sides are 3 and $-3$, which are equal only after squaring.",
      "This reads the factor $x + 1$ as giving the solution 1.",
      "This is the value of $k$, not a solution to the quadratic equation.",
    ],
    difficulty: "hard",
    domain: "advanced",
    skill: "advanced",
    topicSlug: "sat-exponents-radicals",
  },
  {
    id: "sat-v5-m2h-29",
    question: "The graph of $kx + 3y = 24$ in the $xy$-plane, where $k$ is a positive constant, is shifted up 2 units. The resulting line and the two axes enclose a triangle with an area of 50 square units. What is the value of $k$?",
    options: ["$\\frac{27}{25}$", "$\\frac{48}{25}$", "$3$", "$6$"],
    correctIndex: 2,
    explanation: "The original line is $y = -\\frac{k}{3}x + 8$, so the shifted line is $y = -\\frac{k}{3}x + 10$. Its $y$-intercept is 10 and its $x$-intercept is $\\frac{30}{k}$. The area is $\\frac{1}{2} \\cdot 10 \\cdot \\frac{30}{k} = \\frac{150}{k}$. Setting $\\frac{150}{k} = 50$ gives $k = 3$.",
    optionExplanations: [
      "This shifts the line down 2 units instead of up.",
      "This uses the original line and leaves out the shift.",
      "Correct. The shifted line has intercepts 10 and $\\frac{30}{k}$, so the area is $\\frac{150}{k}$.",
      "This leaves out the $\\frac{1}{2}$ in the area of a triangle.",
    ],
    difficulty: "hard",
    domain: "algebra",
    skill: "linear",
    topicSlug: "sat-linear-inequalities-graphs",
  },
  {
    id: "sat-v5-m2h-30",
    question: "The function $f$ is defined by $f(x) = p \\cdot q^x$, where $p$ and $q$ are positive constants. If $f(3) = 12$ and $f(7) = 27$, what is the value of $f(5)$?",
    options: ["$13.5$", "$15.75$", "$18$", "$19.5$"],
    correctIndex: 2,
    explanation: "Going from $x = 3$ to $x = 7$ multiplies the output by $q^4 = \\frac{27}{12} = \\frac{9}{4}$. Going from $x = 3$ to $x = 5$ multiplies it by $q^2 = \\sqrt{\\frac{9}{4}} = \\frac{3}{2}$. So $f(5) = 12 \\cdot \\frac{3}{2} = 18$.",
    optionExplanations: [
      "This halves the factor $\\frac{9}{4}$ instead of taking its square root.",
      "This adds one fourth of the difference $27 - 12$ to 12, as if the function were linear and $x$ had risen by 1.",
      "Correct. Two steps multiply the output by $q^2 = \\frac{3}{2}$.",
      "This is the average of 12 and 27. It would be right for a linear function, but an exponential function grows by equal factors.",
    ],
    difficulty: "hard",
    domain: "advanced",
    skill: "advanced",
    topicSlug: "sat-exponential-functions",
  },
]

/** The module as served: 22 items, same blueprint and grid-in quota as before. */
export const SAT_V5_MATH_MODULE_2_HARDER_V6: SatFormV5Item[] = [
  ...SAT_V5_MATH_MODULE_2_HARDER.slice(0, 14),
  ...SAT_V5_MATH_MODULE_2_HARDER_V6_NEW,
]
