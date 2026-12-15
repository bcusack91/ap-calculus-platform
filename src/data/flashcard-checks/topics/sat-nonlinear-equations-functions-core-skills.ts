import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-nonlinear-equations-functions-core-skills`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What does the notation $f(3)$ tell you to do?`]: {
    question: r`For $f(x) = x^{2} - 6x$, which line shows $f(7)$ set up correctly?`,
    options: [r`$7(x^{2} - 6x)$`, r`$7^{2} - 6(7)$`, r`$x^{2} - 6x = 7$`, r`$7^{2} - 6x$`],
    correctAnswer: 1,
    explanation: r`The notation $f(7)$ says to replace every $x$ with 7, which gives $7^{2} - 6(7)$. The line $7^{2} - 6x$ leaves one $x$ unchanged. The other two multiply the rule by 7 or set the rule equal to 7, and neither one is what $f(7)$ means.`,
  },
  [r`What is $(-3)^{2}$, and why?`]: {
    question: r`What is the value of $(-6)^{2}$? Work it out by hand.`,
    options: [r`$36$`, r`$-12$`, r`$12$`, r`$-36$`],
    correctAnswer: 0,
    explanation: r`$(-6) \times (-6) = 36$, because a negative times a negative is positive. Getting $-36$ keeps the negative sign by mistake. Getting $-12$ or 12 multiplies by 2 instead of multiplying $-6$ by itself.`,
  },
  [r`What do the bars in $|x|$ mean?`]: {
    question: r`The surface of a lake is at 0 feet, and a diver is at $-20$ feet. What does $|-20|$ tell you?`,
    options: [r`The diver is at the surface of the lake`, r`The diver is 20 feet above the surface`, r`The diver is $-20$ feet from the surface`, r`The diver is 20 feet from the surface`],
    correctAnswer: 3,
    explanation: r`Absolute value is the distance from zero, and $-20$ is 20 away from 0. It does not say which side of zero the diver is on, so it does not mean above the surface. The diver is not at 0, and a distance can never be negative.`,
  },
  [r`If $g(x) = 5x - 2$, what is $g(3)$?`]: {
    question: r`In a video game, collecting $x$ coins gives a score of $g(x) = 4x - 3$ points. What is the score for 5 coins?`,
    options: [r`8`, r`6`, r`42`, r`17`],
    correctAnswer: 3,
    explanation: r`Put in 5: $4(5) - 3 = 20 - 3 = 17$. Subtracting first gives $4 \times 2 = 8$. Adding 4 and 5 instead of multiplying gives 6. Writing $4x$ as 45 gives 42, but $4x$ means 4 times $x$.`,
  },
  [r`How does the graph of $f(x) + 3$ compare to the graph of $f(x)$?`]: {
    question: r`The point $(2, 5)$ is on the graph of $f(x)$. Which point must be on the graph of $f(x) + 4$?`,
    options: [r`$(2, 9)$`, r`$(6, 9)$`, r`$(2, 1)$`, r`$(6, 5)$`],
    correctAnswer: 0,
    explanation: r`Adding 4 outside the function adds 4 to every output, so the point moves straight up from $(2, 5)$ to $(2, 9)$. The point $(6, 5)$ moves right instead. The point $(2, 1)$ moves down, and $(6, 9)$ moves both right and up.`,
  },
  [r`Where is the vertex of $f(x) = (x - h)^{2} + k$?`]: {
    question: r`The shape of a valley is given by $f(x) = (x - 4)^{2} + 7$. At which point is the bottom of the valley?`,
    options: [r`$(7, 4)$`, r`$(4, -7)$`, r`$(4, 7)$`, r`$(-4, 7)$`],
    correctAnswer: 2,
    explanation: r`The bottom is the vertex $(h, k)$. Here $h = 4$ and $k = 7$, so it is at $(4, 7)$. The point $(-4, 7)$ takes the minus sign as part of $h$. The point $(7, 4)$ swaps the numbers, and $(4, -7)$ changes the sign of $k$.`,
  },
  [r`How do you find where $f(x) = \frac{1}{x - 6}$ is undefined?`]: {
    question: r`For which value of $x$ does the rule $f(x) = \frac{5}{x - 8}$ give no answer?`,
    options: [r`$5$`, r`$8$`, r`$-8$`, r`$0$`],
    correctAnswer: 1,
    explanation: r`You cannot divide by zero, so set the bottom to zero: $x - 8 = 0$, so $x = 8$. With $x = -8$ the bottom is $-16$. With $x = 0$ it is $-8$, and with $x = 5$ it is $-3$, so all three of those give an answer.`,
  },
  [r`When evaluating $f(4) = 4^{2} + 5$, which operation comes first?`]: {
    question: r`A square garden is 5 feet on each side, with an extra 6 square feet beside it. The total area is $5^{2} + 6$ square feet. How many square feet is that?`,
    options: [r`61`, r`121`, r`31`, r`16`],
    correctAnswer: 2,
    explanation: r`The exponent comes first: $5^{2} = 25$, then $25 + 6 = 31$. Getting 16 uses $5 \times 2$ instead of $5 \times 5$. Getting 121 adds first and squares 11, and 61 squares the 6 as well.`,
  },
}
