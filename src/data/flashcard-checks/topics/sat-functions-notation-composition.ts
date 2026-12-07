import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-functions-notation-composition`:
 * one per card, keyed by the card's exact front text. Each asks the student to
 * use the card's idea in a new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What is the domain of $f(x) = \sqrt{x - 3}$?`]: {
    question: r`A student types inputs into a calculator programmed with $h(x) = \sqrt{18 - 3x}$. Which of these inputs makes the calculator show an error, because $h(x)$ is not a real number?`,
    options: [r`$-6$`, r`$0$`, r`$6$`, r`$7$`],
    correctAnswer: 3,
    explanation: r`The radicand must be at least zero: $18 - 3x \geq 0$ gives $x \leq 6$. At $x = 7$ the radicand is $18 - 21 = -3$, so there is no real output. At $x = 6$ the radicand is exactly $0$, which is allowed, and $-6$ and $0$ give the positive radicands $36$ and $18$. Choosing $-6$ comes from assuming a negative input is never allowed.`,
  },
  [r`What is the difference between f(x + 2) and f(x) + 2?`]: {
    question: r`A list of readings shows $f(5) = 11$ and $f(8) = 20$. A student compares shifting the input with shifting the output by building $g(x) = f(x + 3)$ and $h(x) = f(x) + 3$. What does $g(5) - h(5)$ equal?`,
    options: [r`$0$`, r`$6$`, r`$9$`, r`$-6$`],
    correctAnswer: 1,
    explanation: r`$g(5) = f(5 + 3) = f(8) = 20$, because the $3$ is added to the input. $h(5) = f(5) + 3 = 11 + 3 = 14$, because the $3$ is added to the output. The difference is $20 - 14 = 6$. An answer of $0$ treats the two functions as the same, $9$ forgets to add $3$ to $f(5)$, and $-6$ subtracts in the wrong order.`,
  },
  [r`If f(3) = 7, what is 2f(3)?`]: {
    question: r`A spreadsheet stores two outputs of a rule $f$: $f(4) = 9$ and $f(12) = 30$. A cell contains the expression $3f(4)$. What number does that cell display?`,
    options: [r`$27$`, r`$30$`, r`$12$`, r`$36$`],
    correctAnswer: 0,
    explanation: r`$3f(4)$ means three times the output $f(4)$, so it is $3 \times 9 = 27$. An answer of $30$ multiplies the input instead and reads off $f(12)$. An answer of $12$ is only $3 \times 4$, the input times three, and $36$ multiplies the input $12$ by three.`,
  },
  [r`If you are told $f(x) = 12$, how do you find $x$?`]: {
    question: r`A lookup rule $f$ accepts only five inputs: $f(-2) = 5$, $f(0) = 3$, $f(1) = -1$, $f(4) = 5$ and $f(5) = 9$. A student collects every $x$ with $f(x) = 5$ and adds them together. What total does the student get?`,
    options: [r`$9$`, r`$4$`, r`$2$`, r`$-2$`],
    correctAnswer: 2,
    explanation: r`$f(x) = 5$ asks for the inputs whose output is $5$. The output $5$ appears twice, at $x = -2$ and at $x = 4$, so the sum is $-2 + 4 = 2$. An answer of $9$ evaluates $f(5)$ instead of working backwards from the output. Answers of $4$ or $-2$ stop after finding only one of the two inputs.`,
  },
  [r`How do you evaluate a composition $f(g(x))$?`]: {
    question: r`A program chains two rules: $g(x) = x^2 + 1$ squares a number and adds one, and $f(x) = 10 - x$ subtracts a number from ten. What does the program return for $f(g(3))$?`,
    options: [r`$50$`, r`$0$`, r`$70$`, r`$10$`],
    correctAnswer: 1,
    explanation: r`Work from the inside out: $g(3) = 3^2 + 1 = 10$, then $f(10) = 10 - 10 = 0$. An answer of $50$ does the functions in the wrong order, $g(f(3)) = g(7)$. An answer of $70$ multiplies $f(3) = 7$ by $g(3) = 10$, and $10$ stops after the inside step.`,
  },
  [r`What are the zeros (roots) of a function?`]: {
    question: r`In the $xy$-plane, the graph of $y = f(x)$ is a parabola that crosses the $x$-axis at $(-4, 0)$ and $(2, 0)$, crosses the $y$-axis at $(0, -8)$, and has its vertex at $(-1, -9)$. Which pair of statements gives the zeros of $f$?`,
    options: [
      r`$f(-4) = 0$ and $f(2) = 0$`,
      r`$f(0) = -4$ and $f(0) = 2$`,
      r`$f(0) = 0$ and $f(-8) = 0$`,
      r`$f(-1) = 0$ and $f(-9) = 0$`,
    ],
    correctAnswer: 0,
    explanation: r`Zeros are the inputs whose output is $0$, which are the $x$-intercepts: $x = -4$ and $x = 2$. Writing $f(0) = -4$ and $f(0) = 2$ swaps input and output. The pair using $0$ and $-8$ comes from the $y$-intercept, where the input is $0$, not the output. The pair using $-1$ and $-9$ comes from the vertex, which is not on the $x$-axis.`,
  },
  [r`What does $f(3) = 7$ mean?`]: {
    question: r`The function $h$ gives the height, in meters, of a weather balloon $t$ minutes after it is released. Which is the best interpretation of $h(4) = 90$?`,
    options: [
      r`At $90$ minutes after release, the balloon is $4$ meters high.`,
      r`The balloon rises $90$ meters during every $4$ minutes of flight.`,
      r`At $4$ minutes after release, the balloon is $90$ meters high.`,
      r`The balloon rises $4$ meters during every $90$ minutes of flight.`,
    ],
    correctAnswer: 2,
    explanation: r`In $h(4) = 90$ the number in the parentheses is the input, $4$ minutes, and the number after the equals sign is the output, a height of $90$ meters. The statement with $90$ minutes and $4$ meters swaps input and output. The two statements about rising "every" so many minutes describe a rate, but one value of a function gives a single point, $(4, 90)$, and says nothing about how fast the height changes.`,
  },
  [r`What is the domain of a function?`]: {
    question: r`A theater sells tickets for $15$ dollars each, and one order must contain at least $1$ ticket and at most $8$ tickets. The function $C(n) = 15n$ gives the cost, in dollars, of an order of $n$ tickets. What is the domain of $C$ in this situation?`,
    options: [
      r`The whole numbers from $15$ to $120$`,
      r`The multiples of $15$ from $15$ to $120$`,
      r`The whole numbers from $8$ to $120$`,
      r`The whole numbers from $1$ to $8$`,
    ],
    correctAnswer: 3,
    explanation: r`The domain is the set of allowed inputs, and the input here is the number of tickets $n$, which can be any whole number from $1$ to $8$. The multiples of $15$ from $15$ to $120$ are the possible costs, so that is the set of outputs, not inputs. The whole numbers from $15$ to $120$ also describe costs, and the choice running from $8$ to $120$ mixes the largest input with the largest output.`,
  },
  [r`What is the range of a function?`]: {
    question: r`The function $f$ is defined for all real numbers $x$ by $f(x) = 6 - x^2$. Which of these numbers is NOT in the range of $f$?`,
    options: [r`$7$`, r`$6$`, r`$0$`, r`$-10$`],
    correctAnswer: 0,
    explanation: r`The range is the set of outputs. Since $x^2 \geq 0$, the output $6 - x^2$ is never more than $6$, so $7$ cannot be produced: it would need $x^2 = -1$. The value $6$ is produced at $x = 0$, the value $0$ at $x^2 = 6$, and $-10$ at $x = 4$ because $6 - 16 = -10$. Ruling out $-10$ comes from thinking outputs cannot be negative.`,
  },
  [r`How do you find $(f + g)(3)$ or $(f \cdot g)(3)$?`]: {
    question: r`A worksheet lists a few outputs of two rules: $f(2) = 5$, $f(4) = 1$, $g(2) = 4$ and $g(5) = 7$. What does the product notation $(f \cdot g)(2)$ equal?`,
    options: [r`$1$`, r`$9$`, r`$20$`, r`$7$`],
    correctAnswer: 2,
    explanation: r`$(f \cdot g)(2)$ is the product of the two outputs at $2$: $f(2) \cdot g(2) = 5 \cdot 4 = 20$. An answer of $1$ treats the dot as composition, $f(g(2)) = f(4)$, and $7$ is the other composition, $g(f(2)) = g(5)$. An answer of $9$ adds the outputs, which is $(f + g)(2)$.`,
  },
  [r`How do you find $f(g(2))$ when $f$ and $g$ are given as tables?`]: {
    question: r`Two charts hang side by side. The chart for $f$ shows $f(2) = 8$, $f(4) = 6$, $f(6) = 2$ and $f(8) = 4$. The chart for $g$ shows $g(2) = 8$, $g(4) = 2$, $g(6) = 4$ and $g(8) = 6$. Reading the charts, what is $f(g(6))$?`,
    options: [r`$8$`, r`$2$`, r`$4$`, r`$6$`],
    correctAnswer: 3,
    explanation: r`Start inside: the chart for $g$ gives $g(6) = 4$. Use that output as the input of $f$: $f(4) = 6$. An answer of $4$ stops after the inside step. An answer of $2$ looks up $f(6)$ first and stops, and $8$ continues that wrong order to $g(f(6)) = g(2)$.`,
  },
  [r`$g(x) = f(x - 4) + 2$ and you have a table of values for $f$. How do you solve $g(k) = 9$?`]: {
    question: r`The function $f$ is increasing, and a table shows $f(2) = 4$, $f(5) = 11$, $f(8) = 13$ and $f(11) = 16$. The function $g$ is defined by $g(x) = f(x + 3) - 5$. If $g(k) = 6$, what is the value of $k$?`,
    options: [r`$5$`, r`$2$`, r`$8$`, r`$11$`],
    correctAnswer: 1,
    explanation: r`Undo the outside first: $f(k + 3) - 5 = 6$ gives $f(k + 3) = 11$. The table shows $f(5) = 11$, so $k + 3 = 5$ and $k = 2$. An answer of $5$ is the input of $f$, not of $g$. An answer of $8$ adds $3$ instead of subtracting it, and $11$ is the output of $f$ found in the middle step.`,
  },
  [r`A linear function has $f(2) = 7$ and $f(5) = 16$. How do you find its equation?`]: {
    question: r`A straight-line model $f$ fits two readings exactly: $f(-2) = 11$ and $f(4) = -1$. Which rule matches the model?`,
    options: [
      r`$f(x) = -2x + 7$`,
      r`$f(x) = 2x + 15$`,
      r`$f(x) = -2x + 15$`,
      r`$f(x) = -\frac{1}{2}x + 10$`,
    ],
    correctAnswer: 0,
    explanation: r`The values are the points $(-2, 11)$ and $(4, -1)$, so the slope is $\frac{-1 - 11}{4 - (-2)} = \frac{-12}{6} = -2$. Then $11 = -2(-2) + b$ gives $b = 7$, and the check $-2(4) + 7 = -1$ works. A slope of $2$ drops the sign, a slope of $-\frac{1}{2}$ divides the change in $x$ by the change in $y$, and $-2x + 15$ comes from computing $-2(-2)$ as $-4$.`,
  },
}
