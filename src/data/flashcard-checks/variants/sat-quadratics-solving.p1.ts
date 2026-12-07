import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for `sat-quadratics-solving`, keyed by the card's exact front
 * text. Moved here with the cards when the topic was cut
 * (scripts/flashcard-checks/move-checks.ts).
 */
export const variants: Record<string, CardCheckVariants> = {
  ["Quadratic formula?"]: {
    kind: "calc",
    more: [
      {
        question: "Applying the quadratic formula to $x^{2} + 6x + 2 = 0$ gives which pair of exact roots?",
        options: ["$x = 3 \\pm \\sqrt{7}$", "$x = -3 \\pm 2\\sqrt{7}$", "$x = -3 \\pm \\sqrt{7}$", "$x = -3 \\pm \\sqrt{11}$"],
        correctAnswer: 2,
        explanation: "With $a = 1$, $b = 6$, $c = 2$: $x = \\frac{-6 \\pm \\sqrt{36 - 8}}{2} = \\frac{-6 \\pm 2\\sqrt{7}}{2} = -3 \\pm \\sqrt{7}$. Starting with $3$ forgets the minus sign on $-b$, keeping $2\\sqrt{7}$ divides only the $-6$ by $2$, and $\\sqrt{11}$ comes from adding $4ac$ instead of subtracting it.",
      },
      {
        question: "The width $w$ of a shelf, in meters, satisfies $2w^{2} + 5w - 3 = 0$. Using the quadratic formula, what is the width?",
        options: ["$0.5$", "$3$", "$1$", "$2$"],
        correctAnswer: 0,
        explanation: "$w = \\frac{-5 \\pm \\sqrt{25 + 24}}{4} = \\frac{-5 \\pm 7}{4}$, which is $\\frac{1}{2}$ or $-3$, and a width must be positive, so $w = 0.5$. The value $3$ uses $+5$ in place of $-b$, the value $1$ divides by $a$ instead of $2a$, and $2$ is the numerator $-5 + 7$ with no division at all.",
      },
      {
        question: "The solutions of $3x^{2} - 4x - 2 = 0$ can be written as $\\frac{2 \\pm \\sqrt{n}}{3}$. What number is $n$?",
        options: ["$40$", "$20$", "$22$", "$10$"],
        correctAnswer: 3,
        explanation: "$x = \\frac{4 \\pm \\sqrt{16 + 24}}{6} = \\frac{4 \\pm \\sqrt{40}}{6} = \\frac{4 \\pm 2\\sqrt{10}}{6} = \\frac{2 \\pm \\sqrt{10}}{3}$, so $n = 10$. The value $40$ is the radicand before simplifying, $20$ halves the radicand instead of taking the factor $2$ out of the root, and $22$ leaves the $4$ out of $4ac$.",
      },
      {
        question: "On a number line, how far apart are the two roots of $x^{2} - 5x + 3 = 0$?",
        options: ["$\\frac{\\sqrt{13}}{2}$", "$\\sqrt{13}$", "$\\sqrt{37}$", "$5$"],
        correctAnswer: 1,
        explanation: "The solutions are $\\frac{5 \\pm \\sqrt{25 - 12}}{2} = \\frac{5 \\pm \\sqrt{13}}{2}$. Subtracting them leaves $\\frac{2\\sqrt{13}}{2} = \\sqrt{13}$. Half of that is only the distance from the middle to one solution, $\\sqrt{37}$ adds $4ac$ instead of subtracting it, and $5$ is the sum of the solutions.",
      },
      {
        question: "A tossed ball lands at the positive time $t$, in seconds, that satisfies $t^{2} - 4t - 1 = 0$. What is that time?",
        options: ["$-2 + \\sqrt{5}$", "$2 + \\sqrt{5}$", "$4 + 2\\sqrt{5}$", "$2 + \\sqrt{3}$"],
        correctAnswer: 1,
        explanation: "$t = \\frac{4 \\pm \\sqrt{16 + 4}}{2} = \\frac{4 \\pm 2\\sqrt{5}}{2} = 2 \\pm \\sqrt{5}$, and the positive one is $2 + \\sqrt{5}$. Starting with $-2$ forgets that $-b$ is $+4$, the value $4 + 2\\sqrt{5}$ skips the division by $2a$, and $\\sqrt{3}$ comes from $16 - 4$ under the root.",
      },
      {
        question: "Which expression gives the solutions of $2x^{2} = 7x - 4$?",
        options: ["$\\frac{-7 \\pm \\sqrt{17}}{4}$", "$\\frac{-7 \\pm \\sqrt{81}}{4}$", "$\\frac{7 \\pm \\sqrt{17}}{2}$", "$\\frac{7 \\pm \\sqrt{17}}{4}$"],
        correctAnswer: 3,
        explanation: "First write it as $2x^{2} - 7x + 4 = 0$, so $a = 2$, $b = -7$, $c = 4$: $x = \\frac{7 \\pm \\sqrt{49 - 32}}{4} = \\frac{7 \\pm \\sqrt{17}}{4}$. A leading $-7$ forgets that $-b$ is positive here, $\\sqrt{81}$ reads $b = 7$ and $c = -4$ off the equation without moving the terms, and a denominator of $2$ uses $a$ instead of $2a$.",
      },
    ],
  },
  ["What does the discriminant ($b^2 - 4ac$) tell you?"]: {
    kind: "calc",
    more: [
      {
        question: "What is the discriminant of $3x^{2} - 5x + 4 = 0$, and what does it say about the equation?",
        options: ["$-23$, so no real solutions", "$73$, so two real solutions", "$-23$, so one real solution", "$13$, so two real solutions"],
        correctAnswer: 0,
        explanation: "$b^{2} - 4ac = 25 - 48 = -23$, and a negative discriminant means no real solutions. The value $73$ adds $4ac$, the value $13$ leaves out the $4$, and a negative discriminant never means one solution: that is what a discriminant of zero means.",
      },
      {
        question: "The graph of which function has its vertex on the $x$-axis?",
        options: ["$y = 4x^{2} - 12x + 8$", "$y = 4x^{2} - 12x + 9$", "$y = 4x^{2} - 12x + 10$", "$y = 4x^{2} + 12x - 9$"],
        correctAnswer: 1,
        explanation: "The vertex sits on the $x$-axis when the discriminant is zero: $144 - 4(4)(9) = 0$. With $c = 8$ the discriminant is $16$, so the graph crosses twice. With $c = 10$ it is $-16$, so the graph never reaches the axis. With $c = -9$ it is $144 + 144 = 288$, two crossings again.",
      },
      {
        question: "At how many points does the line $y = x + 1$ meet the parabola $y = x^{2} - 3x + 2$?",
        options: ["At exactly one point", "At no points at all", "At exactly three points", "At exactly two points"],
        correctAnswer: 3,
        explanation: "Setting them equal gives $x^{2} - 4x + 1 = 0$, whose discriminant is $16 - 4 = 12$. A positive discriminant means two real solutions, so two points. One point would need a discriminant of zero, no points a negative one, and a line can never meet a parabola three times.",
      },
      {
        question: "A ball's height, in meters, $t$ seconds after it is thrown is $h = -5t^{2} + 20t + 2$. How many times is the ball exactly $25$ meters high?",
        options: ["Once, because the discriminant is $0$", "Twice, because the discriminant is $860$", "Never, because the discriminant is $-60$", "Twice, because the discriminant is $440$"],
        correctAnswer: 2,
        explanation: "Set $-5t^{2} + 20t + 2 = 25$ and move everything to one side: $5t^{2} - 20t + 23 = 0$. The discriminant is $400 - 460 = -60$, so there is no such time. The value $860$ adds $4ac$, $440$ uses the equation before the $25$ is moved over, and zero would need $400 = 4ac$.",
      },
      {
        question: "A student rewrites $x^{2} + 9 = 6x$ in standard form and computes the discriminant. How many real solutions should the student conclude the equation has?",
        options: ["Exactly two, since $b^{2} - 4ac = 72$", "Exactly one, since $b^{2} - 4ac = 0$", "None, since $b^{2} - 4ac = -36$", "Exactly two, since $b^{2} - 4ac = 36$"],
        correctAnswer: 1,
        explanation: "In standard form it is $x^{2} - 6x + 9 = 0$, so $b^{2} - 4ac = 36 - 36 = 0$: one repeated real solution, $x = 3$. The value $72$ adds $4ac$, the value $-36$ takes $b = 0$ from the left side without moving the $6x$, and $36$ is $b^{2}$ alone.",
      },
      {
        question: "A shop's daily profit, in hundreds of dollars, when it charges $x$ dollars per cake is $P = -x^{2} + 8x - 11$. For how many prices $x$ is the profit exactly zero?",
        options: ["Two, since $b^{2} - 4ac$ is positive", "One, since $b^{2} - 4ac$ is zero", "None, since $b^{2} - 4ac$ is negative", "One, since the parabola opens down"],
        correctAnswer: 0,
        explanation: "$b^{2} - 4ac = 64 - 4(-1)(-11) = 64 - 44 = 20$, which is positive, so $P = 0$ at two values of $x$. Zero or a negative value comes from an arithmetic slip with the two negative signs, and the direction a parabola opens does not fix how many times it crosses the axis.",
      },
    ],
  },
  ["What is the zero product property, and why does it let you solve a factored quadratic?"]: {
    kind: "calc",
    more: [
      {
        question: "Setting each factor equal to zero, which numbers make $(3x - 2)(x + 6) = 0$ a true statement?",
        options: ["$x = 2$ or $x = -6$", "$x = \\frac{2}{3}$ or $x = -6$", "$x = -\\frac{2}{3}$ or $x = 6$", "$x = \\frac{3}{2}$ or $x = -6$"],
        correctAnswer: 1,
        explanation: "Set each factor to zero: $3x - 2 = 0$ gives $x = \\frac{2}{3}$, and $x + 6 = 0$ gives $x = -6$. The value $2$ forgets to divide by $3$, the pair $-\\frac{2}{3}$ and $6$ just reads the signs off the factors, and $\\frac{3}{2}$ divides the wrong way round.",
      },
      {
        question: "A student must solve $(x + 2)(x - 5) = 8$. Which plan is valid?",
        options: ["Set $x + 2 = 8$ and $x - 5 = 8$, then solve each one", "Set $x + 2 = 0$ and $x - 5 = 0$, then solve each one", "Set $x + 2 = 4$ and $x - 5 = 2$, then solve each one", "Expand, subtract $8$, then factor $x^{2} - 3x - 18$"],
        correctAnswer: 3,
        explanation: "The zero product property needs a zero on the other side. Expanding gives $x^{2} - 3x - 10 = 8$, so $x^{2} - 3x - 18 = 0$, which factors as $(x - 6)(x + 3)$. Setting the factors to $8$, to $0$, or to a factor pair of $8$ is not justified, because many pairs of numbers multiply to $8$.",
      },
      {
        question: "Which list gives every solution of $5(x - 1)(x + 9) = 0$?",
        options: ["$x = -1$ or $x = 9$", "$x = 5$, $x = 1$, or $x = -9$", "$x = 0$, $x = 1$, or $x = -9$", "$x = 1$ or $x = -9$"],
        correctAnswer: 3,
        explanation: "The constant factor $5$ is never zero, so only $x - 1 = 0$ or $x + 9 = 0$ can make the product zero: $x = 1$ or $x = -9$. The pair $-1$ and $9$ keeps the signs seen in the factors, and adding $5$ or $0$ to the list treats the constant factor as if it contained $x$.",
      },
      {
        question: "A parabola crosses the $x$-axis at $x = 4$ and at $x = -\\frac{3}{2}$. Which factored equation could produce exactly those two crossings?",
        options: ["$(x + 4)(2x - 3) = 0$", "$(x - 4)(2x + 3) = 0$", "$(x - 4)(3x + 2) = 0$", "$(x - 4)(2x - 3) = 0$"],
        correctAnswer: 1,
        explanation: "$x - 4 = 0$ gives $x = 4$, and $2x + 3 = 0$ gives $x = -\\frac{3}{2}$. The version with $(x + 4)(2x - 3)$ has both signs reversed, $(3x + 2)$ gives $-\\frac{2}{3}$, and $(2x - 3)$ gives $+\\frac{3}{2}$.",
      },
      {
        question: "The height of a ball, in meters, $t$ seconds after it is kicked is $h = 5t(4 - t)$. At which times is the height zero?",
        options: ["$t = 5$ and $t = 4$", "$t = 0$ and $t = -4$", "$t = 0$ and $t = 4$", "$t = 5$ and $t = -4$"],
        correctAnswer: 2,
        explanation: "The product is zero when $5t = 0$ or $4 - t = 0$, so $t = 0$ or $t = 4$. The factor $5t$ is zero at $t = 0$, not at $t = 5$, and $4 - t = 0$ gives $t = 4$, not $-4$.",
      },
      {
        question: "If $(x - 2)(x + 8) = 0$ and $x > 0$, what is the value of $x + 8$?",
        options: ["$10$", "$0$", "$16$", "$6$"],
        correctAnswer: 0,
        explanation: "The solutions are $x = 2$ and $x = -8$, and only $x = 2$ is positive, so $x + 8 = 10$. The value $0$ belongs to the solution $x = -8$, which is not allowed here, $16$ takes $x = 8$, and $6$ takes $x = -2$.",
      },
    ],
  },
  ["How do you solve a quadratic with no constant term, such as $3x^{2} = 12x$?"]: {
    kind: "calc",
    more: [
      {
        question: "To solve $4x^{2} = 36x$, a student divides both sides by $4x$ and reports $x = 9$. What is wrong with this work?",
        options: ["It loses the solution $x = -9$", "The answer should be $x = 36$", "It loses the solution $x = 0$", "Nothing: $x = 9$ is the only one"],
        correctAnswer: 2,
        explanation: "Dividing by $x$ throws away $x = 0$. Factoring instead gives $4x^{2} - 36x = 0$, so $4x(x - 9) = 0$ and $x = 0$ or $x = 9$. The value $-9$ does not work, since $4(81) \\ne 36(-9)$, and $36$ does not work either.",
      },
      {
        question: "What is the nonzero solution of $6x^{2} - 15x = 0$?",
        options: ["$\\frac{5}{2}$", "$-\\frac{5}{2}$", "$\\frac{2}{5}$", "$5$"],
        correctAnswer: 0,
        explanation: "Factor out $3x$: $3x(2x - 5) = 0$, so $x = 0$ or $2x = 5$, giving $x = \\frac{5}{2}$. The negative value has the wrong sign, $\\frac{2}{5}$ is upside down, and $5$ forgets to divide by $2$.",
      },
      {
        question: "The area of a square, in square centimeters, equals $5$ times its perimeter, in centimeters. If the side is $s$ centimeters, then $s^{2} = 20s$. What is the side length?",
        options: ["$5$", "$10$", "$25$", "$20$"],
        correctAnswer: 3,
        explanation: "$s^{2} - 20s = 0$ factors as $s(s - 20) = 0$, so $s = 0$ or $s = 20$, and a real square needs $s = 20$. Check: area $400$ and perimeter $80$, and $5 \\times 80 = 400$. The values $5$, $10$ and $25$ do not satisfy $s^{2} = 20s$.",
      },
      {
        question: "A parabola with no constant term in its equation crosses the $x$-axis at the origin and at $x = -6$. Which equation fits?",
        options: ["$x^{2} - 6x = 0$", "$x^{2} + 6x = 0$", "$x^{2} - 36 = 0$", "$x^{2} + 6 = 0$"],
        correctAnswer: 1,
        explanation: "$x^{2} + 6x = x(x + 6)$, which is zero at $x = 0$ and $x = -6$. The equation $x^{2} - 6x = 0$ gives $0$ and $6$, $x^{2} - 36 = 0$ gives $6$ and $-6$, and $x^{2} + 6 = 0$ has no real solutions.",
      },
      {
        question: "Which list gives every solution of $x(x - 2) = 5x$?",
        options: ["$x = 0$ or $x = 2$", "$x = 0$ or $x = 7$", "$x = 7$ only", "$x = 0$ or $x = 3$"],
        correctAnswer: 1,
        explanation: "Expand and move everything to one side: $x^{2} - 2x - 5x = 0$, so $x^{2} - 7x = 0$ and $x(x - 7) = 0$, giving $x = 0$ or $x = 7$. The pair $0$ and $2$ treats the right side as zero, $7$ alone comes from dividing both sides by $x$, and $3$ subtracts $2$ from $5$ instead of adding.",
      },
      {
        question: "If $3x^{2} = 2x$ and $x$ is not zero, what is the value of $9x$?",
        options: ["$18$", "$-6$", "$\\frac{2}{3}$", "$6$"],
        correctAnswer: 3,
        explanation: "$3x^{2} - 2x = 0$ factors as $x(3x - 2) = 0$, and since $x \\ne 0$, $x = \\frac{2}{3}$, so $9x = 6$. The value $18$ takes $x = 2$ without dividing by $3$, $-6$ has the wrong sign, and $\\frac{2}{3}$ is $x$ itself, not $9x$.",
      },
    ],
  },
  ["How do you solve an equation of the form $(x - h)^{2} = k$ without expanding?"]: {
    kind: "calc",
    more: [
      {
        question: "Which list gives every solution of $(x - 4)^{2} = 7$?",
        options: ["$x = 4 \\pm \\sqrt{7}$", "$x = -4 \\pm \\sqrt{7}$", "$x = 4 + \\sqrt{7}$ only", "$x = 4 \\pm 7$"],
        correctAnswer: 0,
        explanation: "Take the square root of both sides with both signs: $x - 4 = \\pm\\sqrt{7}$, so $x = 4 \\pm \\sqrt{7}$. Starting from $-4$ moves the $4$ across with the wrong sign, keeping only the plus sign loses a solution, and $4 \\pm 7$ forgets to take the root of $7$.",
      },
      {
        question: "Which list gives every solution of $3(x + 1)^{2} = 48$?",
        options: ["$x = 5$ or $x = -3$", "$x = 3$ only", "$x = 3$ or $x = -5$", "$x = 15$ or $x = -17$"],
        correctAnswer: 2,
        explanation: "Divide by $3$ first: $(x + 1)^{2} = 16$, so $x + 1 = \\pm 4$ and $x = 3$ or $x = -5$. The pair $5$ and $-3$ adds $1$ instead of subtracting it, $3$ alone drops the negative root, and $15$ and $-17$ use $\\pm 16$ without taking the square root.",
      },
      {
        question: "The two numbers that satisfy $(x - 9)^{2} = 30$ are added together. What is the total?",
        options: ["$9$", "$0$", "$2\\sqrt{30}$", "$18$"],
        correctAnswer: 3,
        explanation: "The solutions are $9 + \\sqrt{30}$ and $9 - \\sqrt{30}$. Adding them cancels the roots and leaves $18$. The value $9$ is only the midpoint, $0$ would be the sum for $x^{2} = 30$, and $2\\sqrt{30}$ is the difference of the solutions.",
      },
      {
        question: "A square garden has sides of $x + 3$ meters and an area of $49$ square meters. What is $x$?",
        options: ["$10$", "$46$", "$4$", "$7$"],
        correctAnswer: 2,
        explanation: "$(x + 3)^{2} = 49$ gives $x + 3 = \\pm 7$. A side length is positive, so $x + 3 = 7$ and $x = 4$. The value $10$ adds $3$ instead of subtracting, $46$ subtracts $3$ from $49$ without taking the root, and $7$ is the side length, not $x$.",
      },
      {
        question: "Which list gives every solution of $(2x - 1)^{2} = 9$?",
        options: ["$x = 4$ or $x = -2$", "$x = 2$ or $x = -1$", "$x = 1$ or $x = -2$", "$x = 5$ or $x = -4$"],
        correctAnswer: 1,
        explanation: "$2x - 1 = \\pm 3$, so $2x = 4$ or $2x = -2$, giving $x = 2$ or $x = -1$. The pair $4$ and $-2$ forgets to divide by $2$, the pair $1$ and $-2$ subtracts $1$ instead of adding it, and $5$ and $-4$ use $\\pm 9$ without taking the square root.",
      },
      {
        question: "The graph of $y = (x - 2)^{2} - 36$ crosses the $x$-axis at two points. How far apart are those points?",
        options: ["$12$", "$6$", "$4$", "$8$"],
        correctAnswer: 0,
        explanation: "Set $y = 0$: $(x - 2)^{2} = 36$, so $x = 2 \\pm 6$, which is $8$ or $-4$. The distance between them is $8 - (-4) = 12$. The value $6$ is the distance from the axis of symmetry to one crossing, $4$ adds the two solutions, and $8$ is just the larger solution.",
      },
    ],
  },
  ["When should you use the quadratic formula (or Desmos) instead of factoring?"]: {
    kind: "concept",
    more: [
      {
        question: "For $3x^{2} - 2x - 4 = 0$, the discriminant is $4 + 48 = 52$. What is the best way to get the exact solutions?",
        options: ["Use the quadratic formula, since $52$ is not a perfect square", "Factor over the integers, since the value $52$ is positive", "Factor over the integers, since $52$ is an even number", "Stop, since a discriminant of $52$ means no real solutions"],
        correctAnswer: 0,
        explanation: "A quadratic factors over the integers only when its discriminant is a perfect square, and $52$ is not one, so go straight to the formula (or a graph). Being positive only says there are two real solutions, being even says nothing about factoring, and \"no real solutions\" needs a negative discriminant.",
      },
      {
        question: "Which expression CAN be factored over the integers, so the quadratic formula is not needed?",
        options: ["$2x^{2} + 7x + 4$", "$2x^{2} + 7x + 5$", "$2x^{2} + 7x + 2$", "$2x^{2} + 7x + 1$"],
        correctAnswer: 1,
        explanation: "Check each discriminant $49 - 8c$. For $c = 5$ it is $9$, a perfect square, and the expression factors as $(2x + 5)(x + 1)$. For $c = 4$, $2$ and $1$ it is $17$, $33$ and $41$, none of them perfect squares, so those need the formula.",
      },
    ],
  },
  ["An equation with an unknown constant has \"exactly one real solution.\" What do you do, and what is that solution?"]: {
    kind: "calc",
    more: [
      {
        question: "The parabola $y = 2x^{2} + kx + 8$, with $k > 0$, has a double root. What number is $k$?",
        options: ["$64$", "$16$", "$4$", "$8$"],
        correctAnswer: 3,
        explanation: "Set the discriminant to zero: $k^{2} - 4(2)(8) = 0$, so $k^{2} = 64$ and the positive value is $k = 8$. The value $64$ is $k^{2}$, not $k$, $16$ is $ac$ with no square root taken, and $4$ comes from $k^{2} = ac$ with the $4$ left out.",
      },
      {
        question: "For a certain constant $c$, the quadratic $x^{2} - 14x + c$ has a single repeated root. What is that root?",
        options: ["$49$", "$-7$", "$7$", "$14$"],
        correctAnswer: 2,
        explanation: "A repeated root means the discriminant is zero, and the root is then $x = -\\frac{b}{2a} = \\frac{14}{2} = 7$. The value $49$ is the constant $c$ that makes the discriminant zero, not the solution, $-7$ has the wrong sign, and $14$ forgets to divide by $2a$.",
      },
      {
        question: "The horizontal line $y = k$ meets the parabola $y = x^{2} - 6x + 14$ at a single point. What number is $k$?",
        options: ["$9$", "$5$", "$23$", "$-5$"],
        correctAnswer: 1,
        explanation: "Set them equal and write it in standard form: $x^{2} - 6x + (14 - k) = 0$. Setting the discriminant to zero gives $36 - 4(14 - k) = 0$, so $14 - k = 9$ and $k = 5$. The value $9$ is the constant term needed, not $k$, $23$ adds $9$ to $14$, and $-5$ subtracts in the wrong order.",
      },
      {
        question: "For a nonzero constant $k$, the function $f(x) = kx^{2} + 12x + 9$ has only a single zero. What number is $k$?",
        options: ["$4$", "$16$", "$36$", "$-4$"],
        correctAnswer: 0,
        explanation: "Set the discriminant to zero: $144 - 4(k)(9) = 0$, so $36k = 144$ and $k = 4$. The value $16$ divides $144$ by $9$ and forgets the $4$, $36$ is the coefficient of $k$, and $-4$ makes the discriminant $288$, which gives two zeros.",
      },
      {
        question: "The line $y = 2x + k$ touches the parabola $y = x^{2}$ at exactly one point. What number is $k$?",
        options: ["$1$", "$4$", "$-1$", "$-4$"],
        correctAnswer: 2,
        explanation: "Set them equal: $x^{2} - 2x - k = 0$. One point means a zero discriminant: $4 + 4k = 0$, so $k = -1$. The value $1$ loses the sign of $c = -k$, and $4$ or $-4$ comes from stopping at $b^{2} = 4$ without solving for $k$.",
      },
      {
        question: "The quadratic $3x^{2} - 12x + c$ has a double root. What are $c$ and the root?",
        options: ["$c = 12$ and $x = -2$", "$c = 48$ and $x = 2$", "$c = 36$ and $x = 6$", "$c = 12$ and $x = 2$"],
        correctAnswer: 3,
        explanation: "$144 - 12c = 0$ gives $c = 12$, and the solution is $x = -\\frac{b}{2a} = \\frac{12}{6} = 2$. The value $x = -2$ drops the minus sign in $-b$, $c = 48$ divides $144$ by $3$ and forgets the $4$, and $c = 36$ with $x = 6$ ignores the leading coefficient.",
      },
    ],
  },
  ["An equation with an unknown constant has \"no real solutions.\" How do you find the least integer value of the constant?"]: {
    kind: "calc",
    more: [
      {
        question: "The graphs of $y = x^{2} + c$ and $y = 8x$ never meet. What is the smallest integer that $c$ can be?",
        options: ["$16$", "$15$", "$65$", "$17$"],
        correctAnswer: 3,
        explanation: "Setting them equal gives $x^{2} - 8x + c = 0$, and never meeting means no real solutions: $64 - 4c < 0$, so $c > 16$ and the smallest integer is $17$. The value $16$ is the boundary, which gives one real solution, $15$ steps the wrong way, and $65$ leaves the $4$ out of $4ac$.",
      },
      {
        question: "The equation $5x^{2} + 10x + c = 0$ has no real solutions. Which inequality describes every possible $c$?",
        options: ["$c > 5$", "$c < 5$", "$c \\ge 5$", "$c > 25$"],
        correctAnswer: 0,
        explanation: "The discriminant must be negative: $100 - 20c < 0$, so $c > 5$. Reversing the inequality gives two real solutions, including $c = 5$ allows a zero discriminant, which is one real solution, and $c > 25$ leaves out the leading coefficient $5$.",
      },
      {
        question: "The parabola $y = -x^{2} + 6x + c$ lies entirely below the $x$-axis. What is the greatest integer that $c$ can be?",
        options: ["$-9$", "$-10$", "$-8$", "$9$"],
        correctAnswer: 1,
        explanation: "The graph never reaches the axis, so the discriminant must be negative: $36 - 4(-1)(c) = 36 + 4c < 0$, so $c < -9$ and the greatest integer is $-10$. The value $-9$ is the boundary, which gives one real solution, $-8$ steps the wrong way, and $9$ loses the sign of $a = -1$.",
      },
      {
        question: "The quadratic $x^{2} + bx + 16$ is positive for every real number $x$. What is the greatest integer that $b$ can be?",
        options: ["$8$", "$3$", "$7$", "$63$"],
        correctAnswer: 2,
        explanation: "Always positive means the graph never reaches the $x$-axis, so the discriminant must be negative: $b^{2} - 64 < 0$, so $-8 < b < 8$ and the greatest integer is $7$. The value $8$ is the boundary, where there is one real solution, $3$ comes from $b^{2} < 16$ with the $4$ left out, and $63$ forgets to take the square root.",
      },
      {
        question: "The function $f(x) = ax^{2} - 8x + 2$ has no real zeros. What is the smallest whole number that $a$ can be?",
        options: ["$8$", "$7$", "$9$", "$33$"],
        correctAnswer: 2,
        explanation: "The discriminant must be negative: $64 - 8a < 0$, so $a > 8$ and the smallest integer is $9$. The value $8$ is the boundary, where the discriminant is zero and there is one real solution, $7$ steps the wrong way, and $33$ leaves the $4$ out of $4ac$.",
      },
      {
        question: "For which listed $c$ does the graph of $y = 4x^{2} + 4x + c$ stay off the $x$-axis entirely?",
        options: ["$c = 1$", "$c = 0$", "$c = -3$", "$c = 2$"],
        correctAnswer: 3,
        explanation: "Staying off the axis means no real zeros, so the discriminant must be negative: $16 - 16c < 0$, so $c > 1$, and only $c = 2$ qualifies. With $c = 1$ the discriminant is zero, which is one real solution, and with $c = 0$ or $c = -3$ it is positive, which is two.",
      },
    ],
  },
}
