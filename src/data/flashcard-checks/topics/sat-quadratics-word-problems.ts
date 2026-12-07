import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-quadratics-word-problems`: one per card, keyed by the
 * card's exact front text. Moved here with the cards when the topic was cut
 * (scripts/flashcard-checks/move-checks.ts).
 */
export const checks: Record<string, CardCheck> = {
  ["In the model $h(t) = -16t^{2} + v_0 t + h_0$, what do $h_0$ and $v_0$ represent?"]: {
    question: "A ball's height in feet $t$ seconds after it is thrown is $h(t) = -16t^{2} + 40t + 6$. What does the $6$ represent?",
    options: ["The greatest height that the ball reaches", "The upward speed of the ball when thrown", "The height of the ball when it is thrown", "The time the ball takes to reach the ground"],
    correctAnswer: 2,
    explanation: "At $t = 0$ the model gives $h = 6$, so $6$ is the starting height in feet. The starting upward speed is the coefficient of $t$, which is $40$. The greatest height and the landing time are not any of the three numbers in the model: they have to be calculated.",
  },
  ["For a height model $h(t)$, how do you find the maximum height and the time the object lands?"]: {
    question: "A stone's height in meters $t$ seconds after it is thrown is $h(t) = -5t^{2} + 30t + 35$. How many seconds after it is thrown does the stone hit the ground?",
    options: ["$7$", "$3$", "$6$", "$1$"],
    correctAnswer: 0,
    explanation: "Set $h = 0$ and divide by $-5$: $t^{2} - 6t - 7 = 0$, so $(t - 7)(t + 1) = 0$ and the positive solution is $t = 7$. The value $3$ is the time of the maximum height, $t = -\\frac{b}{2a}$, and $6$ doubles it, which works only for a launch from ground level. The value $1$ is the rejected solution $t = -1$ with its sign dropped.",
  },
  ["Each price increase loses some customers. How do you set up the revenue and find its maximum?"]: {
    question: "A car wash charges 8 dollars and serves 120 customers a day. Each 1 dollar increase in price loses 10 customers a day. What price gives the greatest daily revenue?",
    options: ["2 dollars", "12 dollars", "20 dollars", "10 dollars"],
    correctAnswer: 3,
    explanation: "With $n$ increases, revenue is $(8 + n)(120 - 10n)$, which is zero at $n = -8$ and $n = 12$, so the vertex is at $n = 2$ and the price is $8 + 2 = 10$ dollars. Answering 2 dollars gives $n$ instead of the price. The choices 12 and 20 dollars use the zero $n = 12$, where no customers are left.",
  },
  ["Two numbers have a fixed sum $S$. When is their product greatest? (Same question: a rectangle with a fixed perimeter and the greatest area.)"]: {
    question: "Two positive numbers add to $14$. What is the greatest possible value of their product?",
    options: ["$48$", "$49$", "$28$", "$196$"],
    correctAnswer: 1,
    explanation: "The product $x(14 - x)$ is greatest when the two numbers are equal, $7$ and $7$, giving $49$. The value $48$ comes from $6$ and $8$, which is close but smaller. The value $28$ doubles the sum, and $196$ squares the whole sum instead of half of it.",
  },
  ["A border of uniform width $x$ surrounds an $L$ by $W$ rectangle. What are the outer dimensions?"]: {
    question: "A $5$ foot by $8$ foot rug lies in the middle of a floor, leaving a border of bare floor $2$ feet wide on every side. What is the area of the whole floor, in square feet?",
    options: ["$70$", "$40$", "$108$", "$68$"],
    correctAnswer: 2,
    explanation: "The border adds $2$ feet at both ends of each dimension, so the floor is $(5 + 4)$ by $(8 + 4)$, which is $9 \\cdot 12 = 108$. Getting $70$ adds the width only once to each side: $7 \\cdot 10$. The value $40$ is the rug alone, and $68$ is the area of the border alone.",
  },
  ["A rectangle is fenced on three sides with $F$ feet of fencing; a wall is the fourth side. How do you write its area?"]: {
    question: "A rectangular pen is built against a barn wall using $40$ feet of fencing for the other three sides. Each of the two sides that meet the wall is $8$ feet long. What is the area of the pen, in square feet?",
    options: ["$192$", "$256$", "$96$", "$320$"],
    correctAnswer: 0,
    explanation: "The two sides that meet the wall use $16$ feet, so the side along the wall is $40 - 16 = 24$ feet and the area is $8 \\cdot 24 = 192$. Getting $256$ subtracts only one $8$ foot side from the fencing. The value $96$ fences all four sides, giving an $8$ by $12$ pen, and $320$ multiplies $8$ by all $40$ feet.",
  },
  ["The vertex of a model lands between two whole numbers, but the input must be a whole number. What do you do?"]: {
    question: "A shop's daily profit, in dollars, from running $n$ ovens is $P(n) = -2n^{2} + 9n + 20$, where $n$ must be a whole number. What is the greatest possible daily profit?",
    options: ["$29$", "$30.125$", "$20$", "$30$"],
    correctAnswer: 3,
    explanation: "The vertex is at $n = \\frac{9}{4} = 2.25$, so compare the whole numbers on each side: $P(2) = -8 + 18 + 20 = 30$ and $P(3) = -18 + 27 + 20 = 29$. The greatest is $30$. The value $30.125$ is the profit at $n = 2.25$, which cannot happen, and $20$ is just the constant term, $P(0)$.",
  },
  ["What are the sum and the product of the solutions of $ax^{2} + bx + c = 0$?"]: {
    question: "Without solving, a student adds the two roots of $3x^{2} + 12x - 5 = 0$. What total should the student get?",
    options: ["$4$", "$-12$", "$-\\frac{5}{3}$", "$-4$"],
    correctAnswer: 3,
    explanation: "The sum of the solutions is $-\\frac{b}{a} = -\\frac{12}{3} = -4$. Answering $4$ drops the negative sign, and $-12$ forgets to divide by the leading coefficient. The value $-\\frac{5}{3}$ is $\\frac{c}{a}$, the product of the solutions.",
  },
  ["How do you get $r^{2} + s^{2}$ or $\\frac{1}{r} + \\frac{1}{s}$ from a quadratic without finding its roots $r$ and $s$?"]: {
    question: "The roots of $x^{2} - 6x + 4 = 0$ are $r$ and $s$. Without finding them, what number equals $r^{2} + s^{2}$?",
    options: ["$36$", "$28$", "$32$", "$44$"],
    correctAnswer: 1,
    explanation: "The sum is $r + s = 6$ and the product is $rs = 4$, so $r^{2} + s^{2} = (r + s)^{2} - 2rs = 36 - 8 = 28$. The value $36$ is $(r + s)^{2}$ with nothing subtracted. Getting $32$ subtracts $rs$ only once, and $44$ adds $2rs$ instead of subtracting it.",
  },
  ["You are told $x^{2} + 3x = 7$ and asked for $x^{2} + 3x + 5$. What is the fast move?"]: {
    question: "If $x^{2} - 4x = 9$, what is the value of $3x^{2} - 12x + 2$?",
    options: ["$11$", "$27$", "$29$", "$33$"],
    correctAnswer: 2,
    explanation: "$3x^{2} - 12x$ is $3(x^{2} - 4x) = 3(9) = 27$, and adding $2$ gives $29$. Getting $11$ forgets to multiply the block by $3$, and $27$ forgets the $+2$. The value $33$ multiplies the $2$ by $3$ as well.",
  },
  ["How do you write a quadratic from its two zeros and one other point?"]: {
    question: "A quadratic function has zeros $-1$ and $4$, and its graph passes through $(2, 12)$. Which equation defines it?",
    options: ["$y = -2(x + 1)(x - 4)$", "$y = 2(x + 1)(x - 4)$", "$y = (x + 1)(x - 4)$", "$y = -2(x - 1)(x + 4)$"],
    correctAnswer: 0,
    explanation: "Substitute the point into $y = a(x + 1)(x - 4)$: $12 = a(3)(-2)$, so $a = -2$. With $a = 2$ the graph passes through $(2, -12)$, and assuming $a = 1$ gives $(2, -6)$. The choice with $(x - 1)(x + 4)$ has zeros $1$ and $-4$, the wrong signs.",
  },
}
