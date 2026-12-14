import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-functions-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`If $f(x) = x^2 - 4x + 1$, what is $f(-3)$, and why must the $-3$ go in parentheses?`]: {
    question: r`If $k(x) = x^3 + 2x^2 - 6$, what is the value of $k(-2)$?`,
    options: [r`$10$`, r`$-22$`, r`$-6$`, r`$2$`],
    correctAnswer: 2,
    explanation: r`With the input in parentheses, $k(-2) = (-2)^3 + 2(-2)^2 - 6 = -8 + 8 - 6 = -6$. Taking $(-2)^3$ as $+8$ gives 10, and taking $(-2)^2$ as $-4$ gives $-8 - 8 - 6 = -22$. Squaring $2 \cdot (-2)$ instead of only $-2$ gives $-8 + 16 - 6 = 2$.`,
  },
  [r`If $f(x) = x^2 + 2x$, which expression equals $f(x - 3)$, and how can you check a choice?`]: {
    question: r`Let $g(x) = 3x - x^2$. Written as a polynomial in $x$, what is $g(x + 1)$?`,
    options: [r`$-x^2 + x + 2$`, r`$-x^2 + 3x + 1$`, r`$-x^2 + 3x + 2$`, r`$-x^2 + 5x + 4$`],
    correctAnswer: 0,
    explanation: r`Replace every $x$ with $(x + 1)$: $3(x + 1) - (x + 1)^2 = 3x + 3 - x^2 - 2x - 1 = -x^2 + x + 2$ (check: $g(2) = 2$, and the answer gives 2 at $x = 1$). $-x^2 + 3x + 1$ is $g(x) + 1$, $-x^2 + 3x + 2$ squares term by term, and $-x^2 + 5x + 4$ subtracts only the $x^2$ of the square.`,
  },
  [r`If $g(x) = 3x - 5$ and $g(a) = 16$, what is $a$, and what is the trap?`]: {
    question: r`A plumber's bill for a job lasting $h$ hours is $P(h) = 40h + 30$ dollars. One bill came to 190 dollars. How many hours did that job last?`,
    options: [r`$7630$`, r`$5.5$`, r`$4.75$`, r`$4$`],
    correctAnswer: 3,
    explanation: r`The 190 dollars is the output, so solve $40h + 30 = 190$: $40h = 160$ and $h = 4$. Using 190 as the input gives $P(190) = 7630$. Adding the 30 instead of subtracting it gives $220 \div 40 = 5.5$, and ignoring the 30 altogether gives $190 \div 40 = 4.75$.`,
  },
  [r`Which inputs must be left out of the domain of $\frac{x + 1}{x^2 - 25}$, and of $\sqrt{2x + 10}$?`]: {
    question: r`Only one of these four inputs gives a real output for $f(x) = \frac{\sqrt{x + 3}}{x - 2}$. Which input is it?`,
    options: [r`$-5$`, r`$-3$`, r`$2$`, r`$-4$`],
    correctAnswer: 1,
    explanation: r`At $x = -3$ the root is $\sqrt{0} = 0$ and the denominator is $-5$, so $f(-3) = 0$, a real output. The inputs $-4$ and $-5$ put a negative number under the root. The input 2 makes the denominator zero, even though the root is fine there.`,
  },
  [r`What is the range of $f(x) = x^2 + 3$, and of $h(x) = 4 - |x|$?`]: {
    question: r`A student graphs $g(x) = 2\sqrt{x} - 7$ for every $x \geq 0$. Which set describes all of the outputs of $g$?`,
    options: [r`$y \leq -7$`, r`$y \geq -7$`, r`$y \geq 0$`, r`$y \geq 7$`],
    correctAnswer: 1,
    explanation: r`A square root is never negative, so $2\sqrt{x} \geq 0$ and the smallest output is $0 - 7 = -7$, at $x = 0$; the range is $y \geq -7$. Writing $y \leq -7$ flips the direction, and $y \geq 0$ describes the root alone (or the domain), not the output. $y \geq 7$ loses the minus sign.`,
  },
  [r`A graph is the line segment from $(-2, 5)$ to $(4, -1)$, endpoints included. What are its domain and range?`]: {
    question: r`The graph of $y = f(x)$ is the line segment joining $(3, -6)$ and $(-1, 2)$, with both endpoints included. What is the domain of $f$?`,
    options: [r`$-6 \leq x \leq 2$`, r`$-1 \leq x \leq 2$`, r`$-6 \leq x \leq 3$`, r`$-1 \leq x \leq 3$`],
    correctAnswer: 3,
    explanation: r`The domain is how far the graph reaches left to right, so it uses the $x$-coordinates, $-1$ and 3: $-1 \leq x \leq 3$. The interval from $-6$ to 2 uses the $y$-coordinates, which give the range. The other two intervals each mix one $x$-coordinate with one $y$-coordinate.`,
  },
  [r`Let $f(x) = 2x + 1$ and $g(x) = x^2 - 3$. What is $f(g(4))$, and in what order do you work?`]: {
    question: r`Two functions are known only by these values: $f(1) = 4$, $f(2) = 3$, $f(3) = 1$, $f(4) = 2$, and $g(1) = 2$, $g(2) = 4$, $g(3) = 1$, $g(4) = 3$. What is $g(f(2))$?`,
    options: [r`$1$`, r`$3$`, r`$2$`, r`$12$`],
    correctAnswer: 0,
    explanation: r`Work from the inside: $f(2) = 3$, then $g(3) = 1$. Stopping after the inner step gives 3. Going in the wrong order gives $f(g(2)) = f(4) = 2$, and multiplying $f(2) \cdot g(2) = 3 \cdot 4$ gives 12.`,
  },
  [r`With $f(x) = 2x + 1$ and $g(x) = x^2 - 3$, which expression equals $g(f(x))$?`]: {
    question: r`Let $p(x) = x^2 + 4$ and $q(x) = 3 - x$. Which expression is equivalent to $p(q(x))$?`,
    options: [r`$x^2 + 13$`, r`$-x^2 - 1$`, r`$x^2 - 6x + 13$`, r`$x^2 + 6x + 13$`],
    correctAnswer: 2,
    explanation: r`Substitute the whole inner rule: $p(q(x)) = (3 - x)^2 + 4 = 9 - 6x + x^2 + 4 = x^2 - 6x + 13$ (check at $x = 1$: $p(2) = 8$, and $1 - 6 + 13 = 8$). $x^2 + 13$ squares term by term and loses the $-6x$, $x^2 + 6x + 13$ gets the middle sign wrong, and $-x^2 - 1$ is $q(p(x))$, the reverse order.`,
  },
  [r`If $f(x) = \frac{x + 5}{2}$, what is $f^{-1}(x)$, and what is the fastest way to find just $f^{-1}(4)$?`]: {
    question: r`To undo $f(x) = 5 - 2x$, a student swaps $x$ and $y$ and solves. Which expression for $f^{-1}(x)$ results?`,
    options: [r`$\frac{x - 5}{2}$`, r`$\frac{1}{5 - 2x}$`, r`$5 - \frac{x}{2}$`, r`$\frac{5 - x}{2}$`],
    correctAnswer: 3,
    explanation: r`Swap and solve: $x = 5 - 2y$ gives $2y = 5 - x$, so $f^{-1}(x) = \frac{5 - x}{2}$ (check: $f(1) = 3$ and $\frac{5 - 3}{2} = 1$). $\frac{1}{5 - 2x}$ is the reciprocal, not the inverse. $\frac{x - 5}{2}$ loses track of the negative on $2y$, and $5 - \frac{x}{2}$ divides only the $x$ by 2.`,
  },
  [r`A function is $f(x) = x^2 + 1$ for $x < 2$ and $f(x) = 3x - 4$ for $x \geq 2$. What is $f(2)$?`]: {
    question: r`A rule gives $f(x) = 4 - x$ when $x \leq 3$ and $f(x) = x^2 - 5$ when $x > 3$. Compute the sum $f(3) + f(4)$.`,
    options: [r`$12$`, r`$15$`, r`$1$`, r`$4$`],
    correctAnswer: 0,
    explanation: r`The input 3 meets $x \leq 3$, so $f(3) = 4 - 3 = 1$, and 4 meets $x > 3$, so $f(4) = 16 - 5 = 11$; the sum is 12. Putting the boundary 3 into the second rule gives $4 + 11 = 15$. Using the first rule for both inputs gives $1 + 0 = 1$, and swapping the rules for both gives $4 + 0 = 4$.`,
  },
  [r`For the same piecewise function ($x^2 + 1$ for $x < 2$, $3x - 4$ for $x \geq 2$), how do you solve $f(x) = 17$?`]: {
    question: r`A rule gives $f(x) = 2x + 6$ when $x < 0$ and $f(x) = x^2 - 3$ when $x \geq 0$. Add together every input $x$ that produces an output of 1. What total results?`,
    options: [r`$0$`, r`$2$`, r`$-0.5$`, r`$-2.5$`],
    correctAnswer: 2,
    explanation: r`The first rule gives $2x + 6 = 1$, so $x = -2.5$, which fits $x < 0$. The second gives $x^2 = 4$, so $x = 2$ or $-2$, and only 2 fits $x \geq 0$. The sum is $-2.5 + 2 = -0.5$. Keeping $-2$ as well gives $-2.5$, keeping only the second rule's two roots gives 0, and keeping 2 alone gives 2.`,
  },
  [r`The highest point on the graph of $y = f(x)$ is $(1, 4)$. What is the maximum value of $f$, and in which values are increasing intervals given?`]: {
    question: r`The graph of $y = h(x)$ rises in a straight line from $(-3, -2)$ to its highest point $(2, 5)$, then falls in a straight line to $(6, 1)$. Which statement about $h$ is true?`,
    options: [r`The maximum value of $h$ is 2.`, r`$h$ is increasing for $-3 < x < 2$.`, r`$h$ is increasing for $-2 < x < 5$.`, r`$h$ is decreasing for $1 < x < 5$.`],
    correctAnswer: 1,
    explanation: r`The graph rises while $x$ runs from $-3$ to 2, so $h$ is increasing for $-3 < x < 2$. The maximum value is the $y$-value 5, not the $x$-value 2. The intervals from $-2$ to 5 and from 1 to 5 are built from $y$-values, but increasing and decreasing intervals are given in $x$-values.`,
  },
  [r`The graph of $y = f(x)$ joins $(-4, 2)$, $(-1, -4)$, $(1, 4)$ and $(5, 2)$ with straight segments. How many solutions does $f(x) = 3$ have?`]: {
    question: r`A graph of $y = f(x)$ starts at $(-3, 0)$, climbs straight to $(0, 6)$, drops straight to $(2, 2)$, then climbs straight to $(5, 5)$. For how many values of $x$ is $f(x) = 4$?`,
    options: [r`$1$`, r`$2$`, r`$3$`, r`$4$`],
    correctAnswer: 2,
    explanation: r`Draw the horizontal line $y = 4$. The climb from 0 to 6 passes 4 once, the drop from 6 to 2 passes it once, and the climb from 2 to 5 passes it once, so there are 3 solutions. Counting only the first two pieces gives 2, counting only the first gives 1, and 4 is the number of listed points.`,
  },
  [r`The graph of $y = x^2$ is shifted 3 units right and 2 units down. What is the new equation, and which shifts act opposite to how they look?`]: {
    question: r`The graph of $y = |x|$ is moved so that its vertex goes from $(0, 0)$ to $(-4, 3)$, with no other change. Which equation describes the moved graph?`,
    options: [r`$y = |x + 4| + 3$`, r`$y = |x - 4| + 3$`, r`$y = |x + 3| - 4$`, r`$y = |x - 3| + 4$`],
    correctAnswer: 0,
    explanation: r`The vertex moves left 4 and up 3. Left 4 is a change inside the bars that looks opposite, $x + 4$, and up 3 is added outside: $y = |x + 4| + 3$. $|x - 4| + 3$ moves the graph right instead of left, and the two equations with 3 inside the bars swap the horizontal and vertical amounts.`,
  },
  [r`A function $f$ has zeros at $-1$ and 4 and a maximum value of 6. What are the zeros and the extreme value of $y = -2f(x)$?`]: {
    question: r`A point $(5, -2)$ lies on the graph of $y = f(x)$. When the graph is replaced by $y = f(-x)$, where does that point land?`,
    options: [r`$(5, 2)$`, r`$(-5, 2)$`, r`$(-2, 5)$`, r`$(-5, -2)$`],
    correctAnswer: 3,
    explanation: r`$y = f(-x)$ flips the graph over the $y$-axis, sending $(x, y)$ to $(-x, y)$: at $x = -5$, $f(-(-5)) = f(5) = -2$, so $(-5, -2)$ is on it. $(5, 2)$ is the flip over the $x$-axis, which belongs to $-f(x)$. $(-5, 2)$ changes both signs, and $(-2, 5)$ swaps the coordinates.`,
  },
  [r`The point $(1, 3)$ is on $y = f(x)$. Which point is on $y = -2f(x) + 5$, and in what order do the changes act?`]: {
    question: r`Every output of $y = x^2 - 1$ is tripled, and then 2 is added to each result. Which equation gives the new graph?`,
    options: [r`$y = 3x^2 + 3$`, r`$y = 3x^2 - 1$`, r`$y = 3x^2 + 1$`, r`$y = 9x^2 + 1$`],
    correctAnswer: 1,
    explanation: r`Multiply the whole rule first, then add: $y = 3(x^2 - 1) + 2 = 3x^2 - 3 + 2 = 3x^2 - 1$. Adding 2 before tripling gives $3(x^2 + 1) = 3x^2 + 3$. Tripling only the $x^2$ term gives $3x^2 - 1 + 2 = 3x^2 + 1$, and $9x^2 + 1$ comes from replacing $x$ with $3x$, which is a horizontal change.`,
  },
}
