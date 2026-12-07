import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-function-transformations-graphs`:
 * one per card, keyed by the card's exact front text. Each asks the student to
 * use the card's idea in a new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What does the graph of $y = |x|$ look like?`]: {
    question: r`A point moves along the graph of $y = |x|$ from the point where $x = -6$ to the point where $x = -2$. What happens to its $y$-coordinate?`,
    options: [r`It increases by $4$`, r`It decreases by $4$`, r`It increases by $8$`, r`It decreases by $8$`],
    correctAnswer: 1,
    explanation: r`On the left side of the V the slope is $-1$, so $y$ falls as $x$ rises: $|-6| = 6$ and $|-2| = 2$, a drop of $4$. "Increases by $4$" uses the right side's slope of $+1$. The answers with $8$ add $6$ and $2$ instead of finding the change between them.`,
  },
  [r`How do you tell how many solutions $f(x) = k$ has from a graph of $f$?`]: {
    question: r`The graph of $y = f(x)$ is a parabola that opens DOWNWARD and has its vertex at $(3, 7)$. How many solutions does the equation $f(x) = 4$ have?`,
    options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`],
    correctAnswer: 2,
    explanation: r`The horizontal line $y = 4$ lies below the highest point $(3, 7)$ of a parabola that opens downward, so it crosses the graph twice: $2$ solutions. Zero is the count for a line below the vertex of a parabola that opens UP. One happens only for the line through the vertex, $y = 7$, and $3$ is the vertex's $x$-coordinate, not a count.`,
  },
  [r`How does $f(x - h)$ transform the graph of $f(x)$?`]: {
    question: r`The graph of $y = f(x)$ crosses the $x$-axis only at $(5, 0)$. The function $g$ is defined by $g(x) = f(x + 4)$. Where does the graph of $y = g(x)$ cross the $x$-axis?`,
    options: [r`$(1, 0)$`, r`$(9, 0)$`, r`$(5, 4)$`, r`$(5, -4)$`],
    correctAnswer: 0,
    explanation: r`Adding $4$ inside the function shifts the graph LEFT $4$, so the crossing moves from $x = 5$ to $x = 1$. Check: $g(1) = f(5) = 0$. $(9, 0)$ shifts right, following the sign instead of reversing it. The points with $x = 5$ treat the inside change as a vertical shift, and they are not on the $x$-axis at all.`,
  },
  [r`How does $f(x) + k$ transform the graph of $f(x)$?`]: {
    question: r`A function $f$ has a minimum value of $-2$, which occurs at $x = 3$. The function $g$ is defined by $g(x) = f(x) - 5$. What is the minimum value of $g$, and where does it occur?`,
    options: [r`$3$, at $x = 3$`, r`$-2$, at $x = 8$`, r`$-2$, at $x = -2$`, r`$-7$, at $x = 3$`],
    correctAnswer: 3,
    explanation: r`Subtracting $5$ outside the function lowers every $y$-value by $5$ and leaves the $x$-values alone, so the minimum is $-2 - 5 = -7$, still at $x = 3$. A minimum of $3$ shifts the graph up instead of down. The answers that keep $-2$ and move $x$ to $8$ or $-2$ treat the outside change as a sideways shift.`,
  },
  [r`What do $-f(x)$ and $f(-x)$ do to the graph of $f$?`]: {
    question: r`The point $(-4, 6)$ is on the graph of $y = f(x)$. Which point must be on the graph of $y = f(-x)$?`,
    options: [r`$(-4, -6)$`, r`$(4, -6)$`, r`$(4, 6)$`, r`$(6, -4)$`],
    correctAnswer: 2,
    explanation: r`A negative inside the function reflects the graph across the $y$-axis, so only the $x$-value changes sign: $(4, 6)$. Check: at $x = 4$, $f(-4) = 6$. $(-4, -6)$ is the reflection across the $x$-axis, which belongs to $-f(x)$. $(4, -6)$ changes both signs, and $(6, -4)$ swaps the coordinates.`,
  },
  [r`What does $a \cdot f(x)$ do to a graph, and what does $f(bx)$ do?`]: {
    question: r`The point $(12, 8)$ is on the graph of $y = f(x)$. Which point must be on the graph of $y = f(4x)$?`,
    options: [r`$(3, 8)$`, r`$(48, 8)$`, r`$(12, 32)$`, r`$(12, 2)$`],
    correctAnswer: 0,
    explanation: r`Multiplying $x$ by $4$ inside the function divides every $x$-value by $4$ and leaves $y$ alone: $(3, 8)$. Check: at $x = 3$, $f(4 \cdot 3) = f(12) = 8$. $(48, 8)$ multiplies $x$ by $4$ instead of dividing. $(12, 32)$ is the point for $4f(x)$, and $(12, 2)$ divides the $y$-value.`,
  },
  [r`The point $(2, 5)$ is on $y = f(x)$. Where is it on $y = 3f(x - 4) + 1$?`]: {
    question: r`The point $(-1, 4)$ is on the graph of $y = f(x)$. Which point must be on the graph of $y = 2f(x + 3) - 5$?`,
    options: [r`$(2, 3)$`, r`$(-4, 3)$`, r`$(-4, -2)$`, r`$(2, -2)$`],
    correctAnswer: 1,
    explanation: r`Inside, $x + 3$ shifts left $3$: $x = -1 - 3 = -4$. Outside, multiply first and then subtract: $2 \times 4 = 8$, then $8 - 5 = 3$, giving $(-4, 3)$. The points with $x = 2$ shift right instead of left. The points with $y = -2$ subtract $5$ before doubling: $2(4 - 5) = -2$.`,
  },
  [r`Where is the vertex of $y = a|x - h| + k$, and which way does the V open?`]: {
    question: r`The function $f$ is defined by $f(x) = -2|x + 3| + 8$. Which statement about $f$ is true?`,
    options: [
      r`It has a minimum of $8$ at $x = 3$`,
      r`It has a maximum of $8$ at $x = 3$`,
      r`It has a minimum of $8$ at $x = -3$`,
      r`It has a maximum of $8$ at $x = -3$`,
    ],
    correctAnswer: 3,
    explanation: r`Writing $x + 3$ as $x - (-3)$ puts the vertex at $(-3, 8)$, and the negative coefficient $-2$ makes the V open down, so $8$ is the greatest value. The answers with $x = 3$ copy the sign inside the bars without reversing it. The answers that call $8$ a minimum ignore the negative in front, which flips the V.`,
  },
  [r`How do you evaluate a piecewise function, especially at the boundary value?`]: {
    question: r`The function $f$ is defined by $f(x) = 10 - x$ when $x \leq -2$ and $f(x) = x^{2} + 1$ when $x > -2$. What is the value of $f(-2)$?`,
    options: [r`$12$`, r`$5$`, r`$8$`, r`$17$`],
    correctAnswer: 0,
    explanation: r`The input $-2$ satisfies $x \leq -2$, not $x > -2$, so use the first rule: $10 - (-2) = 12$. The value $5$ comes from the other rule, $(-2)^{2} + 1$, which does not include the boundary. The value $8$ drops the double negative ($10 - 2$), and $17$ adds the results of both rules.`,
  },
  [r`A price is a base amount up to a cutoff, then a rate for each unit after it. How do you write the cost past the cutoff, and how do you work backward from a bill?`]: {
    question: r`A shop rents a kayak for 14 dollars for the first 2 hours and 6 dollars for each hour after that. What is the cost of a 9-hour rental?`,
    options: [r`42 dollars`, r`54 dollars`, r`56 dollars`, r`68 dollars`],
    correctAnswer: 2,
    explanation: r`Only the hours past the cutoff are charged at the rate: $9 - 2 = 7$ extra hours, so the cost is $14 + 6(7) = 56$ dollars. The 68 dollar answer charges the rate on all 9 hours on top of the base. The 42 dollar answer leaves out the base, and 54 dollars is $6 \times 9$ with no base at all.`,
  },
  [r`A charge is "for each hour or part of an hour." How do you count the hours?`]: {
    question: r`A store rents a floor sander for 7 dollars for each hour or part of an hour, with a maximum charge of 40 dollars per day. A customer returns the sander 4 hours 30 minutes after renting it on the same day. What is the charge?`,
    options: [r`28.00 dollars`, r`35.00 dollars`, r`31.50 dollars`, r`40.00 dollars`],
    correctAnswer: 1,
    explanation: r`A part of an hour counts as a whole hour, so 4 hours 30 minutes is billed as $5$ hours: $5 \times 7 = 35$ dollars, which is under the 40 dollar maximum. The 28 dollar answer rounds down to $4$ hours. The 31.50 dollar answer bills exactly $4.5$ hours, and 40 dollars applies the maximum even though the computed charge is smaller.`,
  },
  [r`How do you find the average rate of change of $f$ from $x = a$ to $x = b$?`]: {
    question: r`A tank holds $80$ liters of water $3$ minutes after a drain is opened and $44$ liters $12$ minutes after it is opened. What is the average rate of change of the amount of water, in liters per minute, over that time?`,
    options: [r`$4$`, r`$-4$`, r`$-36$`, r`$-9$`],
    correctAnswer: 1,
    explanation: r`Change in amount over change in time: $\frac{44 - 80}{12 - 3} = \frac{-36}{9} = -4$ liters per minute. Positive $4$ subtracts in the wrong order on top only, losing the sign of a falling amount. $-36$ is the total change, not divided by the $9$ minutes, and $-9$ is only the change in time with a negative sign attached.`,
  },
  [r`From a graph, how do you tell where a function is increasing or decreasing, and where it is positive or negative?`]: {
    question: r`The graph of $y = f(x)$ is made of two line segments: one from $(-4, 6)$ down to $(2, -3)$, crossing the $x$-axis at $(0, 0)$, and one from $(2, -3)$ up to $(5, 3)$. On which interval is $f$ both positive and decreasing?`,
    options: [r`$0 < x < 2$`, r`$2 < x < 5$`, r`$-4 < x < 2$`, r`$-4 < x < 0$`],
    correctAnswer: 3,
    explanation: r`The graph falls from $x = -4$ to $x = 2$ and is above the $x$-axis only until it crosses at $x = 0$, so it is positive and decreasing for $-4 < x < 0$. On $0 < x < 2$ it is still falling but below the axis. $-4 < x < 2$ is everywhere it decreases, including the negative part, and on $2 < x < 5$ the graph rises.`,
  },
}
