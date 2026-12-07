import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-functions-notation-composition`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What is the domain of $f(x) = \sqrt{x - 3}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A graphing program plots $g(x) = \sqrt{2x - 10}$ only at inputs where the output is a real number. For which values of $x$ does the program plot a point?`,
        options: [r`$x \geq -5$`, r`$x \geq 10$`, r`$x \geq 5$`, r`$x \leq 5$`],
        correctAnswer: 2,
        explanation: r`The radicand must be non-negative: $2x - 10 \geq 0$ gives $2x \geq 10$, so $x \geq 5$. $x \geq -5$ has a sign slip, $x \geq 10$ forgets to divide by $2$, and $x \leq 5$ reverses the inequality.`,
      },
      {
        question: r`A student is finding the domain of $h(x) = \sqrt{20 - 4x}$ over the real numbers. What is the greatest value of $x$ in that domain?`,
        options: [r`$5$`, r`$-5$`, r`$20$`, r`$16$`],
        correctAnswer: 0,
        explanation: r`The radicand must be non-negative: $20 - 4x \geq 0$ gives $4x \leq 20$, so $x \leq 5$ and the greatest input is $5$. $-5$ is a sign slip, $20$ forgets to divide by $4$, and $16$ subtracts $4$ instead of dividing by it.`,
      },
      {
        question: r`A sensor reports the reading $r(t) = \sqrt{3t + 12}$ whenever that expression is a real number. What is the smallest value of $t$ for which the sensor reports a reading?`,
        options: [r`$4$`, r`$-12$`, r`$-4$`, r`$0$`],
        correctAnswer: 2,
        explanation: r`The radicand must satisfy $3t + 12 \geq 0$, so $3t \geq -12$ and $t \geq -4$. $4$ drops the negative sign, $-12$ forgets to divide by $3$, and $0$ wrongly assumes the input itself cannot be negative.`,
      },
      {
        question: r`The function $f$ is defined by $f(x) = \sqrt{x - 7}$. How many of the integers from $1$ to $10$, inclusive, are in the domain of $f$?`,
        options: [r`$3$`, r`$6$`, r`$7$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`The domain is $x \geq 7$, so the integers $7$, $8$, $9$ and $10$ work: four of them. $3$ leaves out $7$, where the radicand is $0$ and the square root is still real. $6$ counts the integers below $7$, and $7$ is the boundary value rather than a count.`,
      },
      {
        question: r`A homework problem asks for the domain of $p(x) = \sqrt{6 - x}$ in interval notation. Which interval should the student write?`,
        options: [r`$(-\infty, 6]$`, r`$[6, \infty)$`, r`$(-\infty, -6]$`, r`$[-6, \infty)$`],
        correctAnswer: 0,
        explanation: r`The radicand must satisfy $6 - x \geq 0$, which gives $x \leq 6$, the interval $(-\infty, 6]$. $[6, \infty)$ forgets that $x$ is subtracted, so the inequality points the other way. The two intervals with $-6$ come from a sign slip when solving.`,
      },
      {
        question: r`In the rule $f(x) = \sqrt{5x - c}$, the letter $c$ stands for a constant. A teacher states that the domain of $f$ is $x \geq 4$. What is the value of $c$?`,
        options: [r`$-20$`, r`$9$`, r`$20$`, r`$4$`],
        correctAnswer: 2,
        explanation: r`The domain comes from $5x - c \geq 0$, so $x \geq \frac{c}{5}$. Setting $\frac{c}{5} = 4$ gives $c = 20$. $-20$ has the sign wrong, $9$ adds $5$ and $4$ instead of multiplying, and $4$ is the boundary of the domain, not the constant.`,
      },
    ],
  },
  [r`What is the difference between f(x + 2) and f(x) + 2?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A quiz item gives the rule $f(x) = x^2 + 1$ and asks students to evaluate the notation $f(4 + 2)$. What is its value?`,
        options: [r`$19$`, r`$39$`, r`$17$`, r`$37$`],
        correctAnswer: 3,
        explanation: r`The sum is inside the parentheses, so it is the input: $f(4 + 2) = f(6) = 36 + 1 = 37$. $19$ is $f(4) + 2$, which changes the output instead. $17$ is $f(4)$ alone, and $39$ is $f(6) + 2$, which adds the $2$ twice.`,
      },
      {
        question: r`A worksheet gives $f(x) = 3x - 4$ and builds a second rule by adding to the output: $g(x) = f(x) + 5$. What is the value of $g(2)$?`,
        options: [r`$7$`, r`$17$`, r`$2$`, r`$22$`],
        correctAnswer: 0,
        explanation: r`Here the $5$ is added to the output: $f(2) = 6 - 4 = 2$, so $g(2) = 2 + 5 = 7$. $17$ is $f(2 + 5) = f(7)$, which changes the input instead. $2$ is $f(2)$ with nothing added, and $22$ is $f(7) + 5$.`,
      },
      {
        question: r`A student must rewrite $f(x + 3)$ without function notation, where $f(x) = 4x - 5$. Which expression is equal to $f(x + 3)$?`,
        options: [r`$4x - 2$`, r`$4x + 7$`, r`$4x + 12$`, r`$7x - 5$`],
        correctAnswer: 1,
        explanation: r`Substitute $x + 3$ for the input: $4(x + 3) - 5 = 4x + 12 - 5 = 4x + 7$. $4x - 2$ is $f(x) + 3$, which adds $3$ to the output. $4x + 12$ drops the $-5$, and $7x - 5$ adds the $3$ to the coefficient.`,
      },
      {
        question: r`A cab company charges $F(m) = 3m + 4$ dollars for a ride of $m$ miles. Which expression gives the charge, in dollars, for a ride that is $2$ miles longer than $m$ miles?`,
        options: [r`$3m + 6$`, r`$3m + 10$`, r`$5m + 4$`, r`$3m + 12$`],
        correctAnswer: 1,
        explanation: r`A longer ride changes the input: $F(m + 2) = 3(m + 2) + 4 = 3m + 10$. $3m + 6$ is $F(m) + 2$, a ride of $m$ miles with $2$ dollars added. $5m + 4$ adds $2$ to the rate, and $3m + 12$ changes both the input and the output.`,
      },
      {
        question: r`A puzzle uses the rule $f(x) = 2x + 1$ and shifts the input before the rule is applied. For what value of $x$ does $f(x + 2) = 15$?`,
        options: [r`$6$`, r`$7$`, r`$9$`, r`$5$`],
        correctAnswer: 3,
        explanation: r`$f(x + 2) = 2(x + 2) + 1 = 2x + 5$, and $2x + 5 = 15$ gives $x = 5$. $6$ solves $f(x) + 2 = 15$, which shifts the output. $7$ solves $f(x) = 15$ and stops, and $9$ adds $2$ to that $7$ instead of subtracting.`,
      },
      {
        question: r`A class compares a shifted input with a shifted output for the rule $f(x) = 10x$. For every value of $x$, how much greater is $f(x + 2)$ than $f(x) + 2$?`,
        options: [r`$18$`, r`$0$`, r`$20$`, r`$22$`],
        correctAnswer: 0,
        explanation: r`$f(x + 2) = 10(x + 2) = 10x + 20$, while $f(x) + 2 = 10x + 2$, so the difference is $20 - 2 = 18$. $0$ treats the two expressions as the same thing. $20$ compares $f(x + 2)$ with $f(x)$, and $22$ adds the $2$ instead of subtracting it.`,
      },
    ],
  },
  [r`If f(3) = 7, what is 2f(3)?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A table for the function $f$ shows $f(5) = 8$ and $f(10) = 3$. What is the value of $2f(5)$?`,
        options: [r`$3$`, r`$16$`, r`$6$`, r`$10$`],
        correctAnswer: 1,
        explanation: r`$2f(5)$ doubles the output: $2 \times 8 = 16$. $3$ is $f(10)$, which doubles the input instead. $6$ is $2f(10)$, and $10$ is just $2 \times 5$ with the function never used.`,
      },
      {
        question: r`A calculator stores the rule $f(x) = x^2 + 1$. A student enters the expression $3f(2)$. What number does the calculator return?`,
        options: [r`$37$`, r`$15$`, r`$8$`, r`$13$`],
        correctAnswer: 1,
        explanation: r`First $f(2) = 4 + 1 = 5$, then multiply the output by $3$ to get $15$. $37$ is $f(6)$, which multiplies the input. $8$ adds $3$ to $f(2)$, and $13$ multiplies only the $x^2$ part by $3$.`,
      },
      {
        question: r`A note on a whiteboard reads $5f(2) = 40$ and $f(10) = 4$ for some rule $f$. What is the value of $f(2)$?`,
        options: [r`$4$`, r`$200$`, r`$35$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`$5f(2)$ means $5$ times the output $f(2)$, so $f(2) = 40 \div 5 = 8$. $4$ is $f(10)$, from reading $5f(2)$ as $f(5 \times 2)$. $200$ multiplies by $5$ instead of dividing, and $35$ subtracts $5$.`,
      },
      {
        question: r`The function $C$ gives the shipping cost, in dollars, of one package that weighs $w$ kilograms, with $C(3) = 7$ and $C(6) = 12$. What is the total cost, in dollars, of shipping two separate $3$-kilogram packages?`,
        options: [r`$12$`, r`$14$`, r`$19$`, r`$24$`],
        correctAnswer: 1,
        explanation: r`Two separate packages cost $2C(3) = 2 \times 7 = 14$ dollars. $12$ is $C(6)$, the cost of one $6$-kilogram package, which is a different quantity. $19$ adds $C(3)$ and $C(6)$, and $24$ is $2C(6)$.`,
      },
      {
        question: r`A table for the function $f$ shows $f(4) = 10$ and $f(8) = -6$. What is the value of $\frac{1}{2}f(8)$?`,
        options: [r`$-3$`, r`$10$`, r`$-12$`, r`$5$`],
        correctAnswer: 0,
        explanation: r`Halve the output: $\frac{1}{2} \times (-6) = -3$. $10$ is $f(4)$, which halves the input instead. $-12$ doubles the output, and $5$ is half of $f(4)$.`,
      },
      {
        question: r`A lab notebook records two outputs of a rule $f$: $f(4) = 5$ and $f(8) = 14$. What is the value of $2f(4) - f(8)$?`,
        options: [r`$0$`, r`$-4$`, r`$4$`, r`$9$`],
        correctAnswer: 1,
        explanation: r`$2f(4) = 2 \times 5 = 10$, so $2f(4) - f(8) = 10 - 14 = -4$. $0$ assumes $2f(4)$ is the same as $f(8)$, which it is not. $4$ subtracts in the wrong order, and $9$ is $f(8) - f(4)$.`,
      },
    ],
  },
  [r`If you are told $f(x) = 12$, how do you find $x$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A machine applies the rule $f(x) = 5x - 8$ to each number fed into it. Which number $x$ was fed in if the machine's output is $27$, so that $f(x) = 27$?`,
        options: [r`$127$`, r`$3.8$`, r`$35$`, r`$7$`],
        correctAnswer: 3,
        explanation: r`Set the rule equal to the output: $5x - 8 = 27$, so $5x = 35$ and $x = 7$. $127$ is $f(27)$, which treats $27$ as the input. $3.8$ subtracts $8$ instead of adding it, and $35$ stops before dividing by $5$.`,
      },
      {
        question: r`The function $f$ is defined for all real numbers by $f(x) = x^2 + 6$. How many real values of $x$ satisfy $f(x) = 2$?`,
        options: [r`$1$`, r`$2$`, r`$0$`, r`$4$`],
        correctAnswer: 2,
        explanation: r`Setting $x^2 + 6 = 2$ gives $x^2 = -4$, and no real number has a negative square, so there are no such inputs. $2$ comes from a sign slip that gives $x^2 = 4$ and $x = \pm 2$. $1$ assumes every output has exactly one input, and $4$ is the size of $x^2$ in that slip, not a count.`,
      },
      {
        question: r`In the $xy$-plane, the graph of $y = f(x)$ is a line that passes through $(1, 6)$, $(4, 0)$ and $(6, -4)$. For what value of $x$ does $f(x) = 6$?`,
        options: [r`$1$`, r`$-4$`, r`$6$`, r`$4$`],
        correctAnswer: 0,
        explanation: r`$f(x) = 6$ asks for the input whose output is $6$: find the point with $y$-coordinate $6$, which is $(1, 6)$, so $x = 1$. $-4$ is $f(6)$, from using $6$ as the input. $6$ repeats the output, and $4$ is where the output is $0$.`,
      },
      {
        question: r`A student graphs $f(x) = x^2 - 3x$ and draws the horizontal line $y = 10$ across the graph. What is the greatest value of $x$ for which $f(x) = 10$?`,
        options: [r`$2$`, r`$5$`, r`$70$`, r`$10$`],
        correctAnswer: 1,
        explanation: r`Set $x^2 - 3x = 10$, so $x^2 - 3x - 10 = 0$ and $(x - 5)(x + 2) = 0$. The inputs are $5$ and $-2$, and the greater is $5$. $2$ has the signs of the factors reversed, $70$ is $f(10)$, and $10$ is the output, not an input.`,
      },
      {
        question: r`A garage charges $P(h) = 4h + 6$ dollars to park for $h$ hours. A driver was charged $30$ dollars. For how many hours did the driver park?`,
        options: [r`$126$`, r`$9$`, r`$7.5$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`The $30$ is an output, so solve $4h + 6 = 30$: $4h = 24$ and $h = 6$. $126$ is $P(30)$, which uses $30$ as the hours. $9$ adds the $6$ instead of subtracting it, and $7.5$ ignores the $6$ altogether.`,
      },
      {
        question: r`A cipher $f$ accepts only four inputs: $f(3) = 8$, $f(6) = 3$, $f(8) = 11$ and $f(11) = 6$. For what value of $x$ does $f(x) = 8$?`,
        options: [r`$11$`, r`$8$`, r`$6$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`Look for $8$ among the outputs: $f(3) = 8$, so $x = 3$. $11$ is $f(8)$, from reading $8$ as the input. $8$ repeats the output, and $6$ goes one step too far by evaluating $f(11)$.`,
      },
    ],
  },
  [r`How do you evaluate a composition $f(g(x))$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A two-step number trick uses $f(x) = 3x + 2$ and $g(x) = x - 4$, applying $g$ first and then $f$. What is the value of $f(g(6))$?`,
        options: [r`$16$`, r`$40$`, r`$8$`, r`$22$`],
        correctAnswer: 2,
        explanation: r`Start inside: $g(6) = 2$, then $f(2) = 6 + 2 = 8$. $16$ is $g(f(6)) = g(20)$, the wrong order. $40$ multiplies $f(6)$ by $g(6)$, and $22$ adds them.`,
      },
      {
        question: r`A shop uses $c(p) = p - 10$ for a coupon that takes $10$ dollars off a price of $p$ dollars, and $h(p) = \frac{p}{2}$ for a half-price sale. What is the value of $h(c(50))$?`,
        options: [r`$15$`, r`$25$`, r`$40$`, r`$20$`],
        correctAnswer: 3,
        explanation: r`Work from the inside out: $c(50) = 40$, then $h(40) = 20$. $15$ is $c(h(50))$, which halves first and then takes $10$ off. $25$ is $h(50)$ alone and $40$ is $c(50)$ alone.`,
      },
      {
        question: r`A spreadsheet column applies $g(x) = x + 9$ to each entry, and the next column applies $f(x) = \sqrt{x}$ to that result. For the entry $16$, what is the value of $f(g(16))$?`,
        options: [r`$13$`, r`$25$`, r`$29$`, r`$5$`],
        correctAnswer: 3,
        explanation: r`The inner function goes first: $g(16) = 25$, then $f(25) = \sqrt{25} = 5$. $13$ is $g(f(16)) = 4 + 9$, the outside-in order. $25$ stops after the inner step, and $29$ adds $f(16)$ and $g(16)$.`,
      },
      {
        question: r`A student checks a composition with a negative input, using $f(x) = 5 - x$ and $g(x) = 2x$. What is the value of $f(g(-3))$?`,
        options: [r`$16$`, r`$11$`, r`$-1$`, r`$2$`],
        correctAnswer: 1,
        explanation: r`First $g(-3) = -6$, then $f(-6) = 5 - (-6) = 11$. $16$ is $g(f(-3)) = 2 \times 8$, the wrong order. $-1$ computes $5 - 6$ and loses the negative sign, and $2$ adds $f(-3)$ and $g(-3)$.`,
      },
      {
        question: r`A drone's altitude, in kilometers, $t$ minutes after launch is $A(t) = 3t$. The air temperature, in degrees Celsius, at an altitude of $x$ kilometers is $T(x) = 30 - 2x$. What is the value of $T(A(2))$?`,
        options: [r`$18$`, r`$78$`, r`$26$`, r`$6$`],
        correctAnswer: 0,
        explanation: r`Evaluate the inner function first: $A(2) = 6$, then $T(6) = 30 - 12 = 18$. $78$ is $A(T(2)) = 3 \times 26$, the wrong order. $26$ is $T(2)$ and $6$ is $A(2)$, each only one of the two steps.`,
      },
      {
        question: r`A coding exercise nests two routines, $f(x) = x^2 + 4x$ and $g(x) = x - 6$, so that the result of $g$ is passed to $f$. What is the value of $f(g(4))$?`,
        options: [r`$-4$`, r`$26$`, r`$12$`, r`$-64$`],
        correctAnswer: 0,
        explanation: r`Inside first: $g(4) = -2$, then $f(-2) = 4 - 8 = -4$. $26$ is $g(f(4)) = 32 - 6$, the wrong order. $12$ loses the sign in $4(-2)$, and $-64$ multiplies $f(4)$ by $g(4)$.`,
      },
    ],
  },
  [r`What are the zeros (roots) of a function?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The number $6$ is a zero of the function $f$. Which statement about the graph of $y = f(x)$ in the $xy$-plane must be true?`,
        options: [r`The graph passes through the point $(0, 6)$.`, r`The graph passes through the point $(6, 0)$.`, r`The graph passes through the point $(6, 6)$.`, r`The graph passes through the point $(-6, 0)$.`],
        correctAnswer: 1,
        explanation: r`A zero is an input whose output is $0$, so $f(6) = 0$ and the graph has the $x$-intercept $(6, 0)$. The point $(0, 6)$ would be a $y$-intercept, which says $f(0) = 6$. The points $(6, 6)$ and $(-6, 0)$ do not follow from $f(6) = 0$.`,
      },
      {
        question: r`A table for the function $f$ shows $f(-2) = 0$, $f(0) = 6$, $f(3) = 0$ and $f(6) = -2$. Which values in the table are zeros of $f$?`,
        options: [r`$0$ and $6$`, r`$-2$ and $3$`, r`$6$ and $-2$`, r`$0$ and $3$`],
        correctAnswer: 1,
        explanation: r`Zeros are the inputs whose output is $0$: here $f(-2) = 0$ and $f(3) = 0$. The input $0$ is not a zero, because $f(0) = 6$; that is the $y$-intercept. The input $6$ gives the output $-2$, so it is not a zero either.`,
      },
    ],
  },
  [r`What does $f(3) = 7$ mean?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In the $xy$-plane, the graph of $y = g(x)$ passes through the point $(-2, 5)$. Which equation must be true?`,
        options: [r`$g(5) = -2$`, r`$g(2) = -5$`, r`$g(-2) = 5$`, r`$g(-5) = 2$`],
        correctAnswer: 2,
        explanation: r`A point $(x, y)$ on the graph means the input $x$ gives the output $y$, so $g(-2) = 5$. $g(5) = -2$ swaps the input and the output. The other two equations change the signs of the coordinates.`,
      },
      {
        question: r`The function $P$ gives the total number of pages Maya has read $d$ days after starting a book. After $6$ days she has read $150$ pages. Which equation says this?`,
        options: [r`$P(150) = 6$`, r`$P(6) = 25$`, r`$P(6) = 150$`, r`$P(25) = 6$`],
        correctAnswer: 2,
        explanation: r`The input is the number of days and the output is the total pages, so $P(6) = 150$. $P(150) = 6$ swaps the input and the output. The equations with $25$ use pages per day, which is not what $P$ gives.`,
      },
    ],
  },
  [r`What is the domain of a function?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The function $f$ consists of exactly four ordered pairs: $(-1, 4)$, $(2, 7)$, $(5, 4)$ and $(8, 10)$. Which set is the domain of $f$?`,
        options: [r`$\{-1, 2, 5, 8\}$`, r`$\{4, 7, 10\}$`, r`$\{-1, 4, 7, 10\}$`, r`$\{2, 4, 5, 7\}$`],
        correctAnswer: 0,
        explanation: r`The domain is the set of inputs, the first number of each pair: $-1$, $2$, $5$ and $8$. The set $\{4, 7, 10\}$ holds the outputs, which is the range. The other two sets mix inputs with outputs.`,
      },
      {
        question: r`In the $xy$-plane, the entire graph of $y = f(x)$ is a line segment from $(-3, 1)$ to $(4, 9)$, including both endpoints. What is the domain of $f$?`,
        options: [r`$-3 \leq x \leq 4$`, r`$1 \leq x \leq 9$`, r`$-3 \leq x \leq 9$`, r`$1 \leq x \leq 4$`],
        correctAnswer: 0,
        explanation: r`The domain is the set of inputs, so read the $x$-coordinates the graph covers: from $-3$ to $4$. The interval from $1$ to $9$ uses the $y$-coordinates, which gives the range. The other two intervals mix one $x$-coordinate with one $y$-coordinate.`,
      },
    ],
  },
  [r`What is the range of a function?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The function $f$ is defined only for four inputs: $f(1) = 5$, $f(2) = 9$, $f(3) = 5$ and $f(4) = 2$. Which set is the range of $f$?`,
        options: [r`$\{1, 2, 3, 4\}$`, r`$\{1, 2, 5, 9\}$`, r`$\{3, 5, 9\}$`, r`$\{2, 5, 9\}$`],
        correctAnswer: 3,
        explanation: r`The range is the set of outputs: $5$, $9$, $5$ and $2$, which is the set $\{2, 5, 9\}$. The set $\{1, 2, 3, 4\}$ holds the inputs, which is the domain. The other two sets include an input that is never an output.`,
      },
      {
        question: r`A tank holds $50$ liters of water and drains until empty, so its volume in liters after $t$ minutes is $V(t) = 50 - 5t$ for $0 \leq t \leq 10$. What is the range of $V$?`,
        options: [r`All values from $0$ to $50$`, r`All values from $0$ to $10$`, r`All values from $5$ to $50$`, r`All values from $10$ to $50$`],
        correctAnswer: 0,
        explanation: r`The range is the set of outputs. The volume starts at $V(0) = 50$ and falls steadily to $V(10) = 0$, so it takes every value from $0$ to $50$. The values from $0$ to $10$ are the inputs, which is the domain. The other two choices use $5$ or $10$ as a lowest volume, but the tank empties to $0$.`,
      },
    ],
  },
  [r`How do you find $(f + g)(3)$ or $(f \cdot g)(3)$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A student combines two rules by adding them, where $f(x) = x^2$ and $g(x) = x + 4$. What is the value of the sum notation $(f + g)(3)$?`,
        options: [r`$49$`, r`$16$`, r`$13$`, r`$63$`],
        correctAnswer: 1,
        explanation: r`Evaluate each function at $3$ and add the outputs: $f(3) + g(3) = 9 + 7 = 16$. $49$ is $f(g(3))$ and $13$ is $g(f(3))$, which are compositions. $63$ multiplies the two outputs instead of adding.`,
      },
      {
        question: r`A table shows $f(5) = 2$, $f(-6) = 9$, $g(5) = -6$ and $g(2) = 4$. What is the value of $(f \cdot g)(5)$?`,
        options: [r`$9$`, r`$4$`, r`$-12$`, r`$-4$`],
        correctAnswer: 2,
        explanation: r`Multiply the two outputs at $5$: $f(5) \cdot g(5) = 2 \times (-6) = -12$. $9$ is $f(g(5)) = f(-6)$ and $4$ is $g(f(5)) = g(2)$, which are compositions. $-4$ adds the outputs instead of multiplying.`,
      },
      {
        question: r`A puzzle card states that $(f + g)(2) = 15$ and $f(2) = 6$ for two rules $f$ and $g$. What is the value of $g(2)$?`,
        options: [r`$9$`, r`$21$`, r`$90$`, r`$13$`],
        correctAnswer: 0,
        explanation: r`$(f + g)(2)$ means $f(2) + g(2)$, so $6 + g(2) = 15$ and $g(2) = 9$. $21$ adds $6$ instead of subtracting it. $90$ multiplies $15$ by $6$, and $13$ subtracts the input $2$ rather than the output $f(2)$.`,
      },
      {
        question: r`A homework item uses the product of two rules, $f(x) = 2x + 7$ and $g(x) = x^2$. What is the value of $(f \cdot g)(-2)$?`,
        options: [r`$15$`, r`$9$`, r`$7$`, r`$12$`],
        correctAnswer: 3,
        explanation: r`Evaluate both at $-2$ and multiply: $f(-2) = 3$ and $g(-2) = 4$, so the product is $12$. $15$ is $f(g(-2)) = f(4)$ and $9$ is $g(f(-2)) = g(3)$, which are compositions. $7$ adds the two outputs.`,
      },
      {
        question: r`In thousands of dollars, $R(m)$ is a company's online revenue and $S(m)$ is its store revenue in month $m$. Records show $R(3) = 14$, $S(3) = 8$ and $R(8) = 30$. What is the value of $(R + S)(3)$?`,
        options: [r`$30$`, r`$112$`, r`$22$`, r`$11$`],
        correctAnswer: 2,
        explanation: r`Add the two outputs for month $3$: $R(3) + S(3) = 14 + 8 = 22$. $30$ is $R(S(3)) = R(8)$, a composition, where nothing should be plugged into anything. $112$ multiplies the outputs, and $11$ adds the input $3$ to $S(3)$.`,
      },
      {
        question: r`Two rules have the outputs $f(1) = 3$ and $g(1) = 5$. A student adds the sum $(f + g)(1)$ to the product $(f \cdot g)(1)$. What total does the student get?`,
        options: [r`$16$`, r`$30$`, r`$120$`, r`$23$`],
        correctAnswer: 3,
        explanation: r`$(f + g)(1) = 3 + 5 = 8$ and $(f \cdot g)(1) = 3 \times 5 = 15$, so the total is $8 + 15 = 23$. $16$ treats the product as a second sum, and $30$ treats the sum as a second product. $120$ multiplies $8$ by $15$.`,
      },
    ],
  },
  [r`How do you find $f(g(2))$ when $f$ and $g$ are given as tables?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A table for $f$ shows $f(0) = 4$, $f(2) = 7$, $f(4) = 1$ and $f(7) = 0$. A table for $g$ shows $g(0) = 2$, $g(2) = 4$, $g(4) = 7$ and $g(7) = 2$. What is the value of $f(g(2))$?`,
        options: [r`$7$`, r`$2$`, r`$1$`, r`$4$`],
        correctAnswer: 2,
        explanation: r`Inside first: $g(2) = 4$, then use that output as the input of $f$: $f(4) = 1$. $7$ is $f(2)$, from looking up $f$ first. $2$ is $g(f(2)) = g(7)$, the wrong order, and $4$ stops at $g(2)$.`,
      },
      {
        question: r`A table for $f$ shows $f(1) = 6$, $f(3) = 9$, $f(6) = 3$ and $f(9) = 1$. A table for $g$ shows $g(1) = 3$, $g(3) = 6$, $g(6) = 9$ and $g(9) = 4$. What is the value of $g(f(3))$?`,
        options: [r`$3$`, r`$9$`, r`$4$`, r`$6$`],
        correctAnswer: 2,
        explanation: r`Here $f$ is the inner function: $f(3) = 9$, then $g(9) = 4$. $3$ is $f(g(3)) = f(6)$, which starts with the outer function. $9$ stops at $f(3)$, and $6$ is $g(3)$ alone.`,
      },
      {
        question: r`A table for the function $f$ shows $f(2) = 5$, $f(4) = 10$, $f(5) = 8$ and $f(8) = 2$. What is the value of $f(f(2))$?`,
        options: [r`$5$`, r`$8$`, r`$10$`, r`$25$`],
        correctAnswer: 1,
        explanation: r`Inside first: $f(2) = 5$, then look up $5$ as the new input: $f(5) = 8$. $5$ stops after one lookup. $10$ doubles the input or the output instead of applying $f$ again, and $25$ multiplies $f(2)$ by itself.`,
      },
      {
        question: r`A chart for $g$ lists $g(1) = 4$, $g(2) = 6$, $g(5) = 3$ and $g(6) = 1$. A formula gives the other rule: $f(x) = 3x - 1$. Combining the chart and the formula, what is the value of $f(g(2))$?`,
        options: [r`$3$`, r`$5$`, r`$30$`, r`$17$`],
        correctAnswer: 3,
        explanation: r`Read the inner value from the table: $g(2) = 6$, then $f(6) = 18 - 1 = 17$. $3$ is $g(f(2)) = g(5)$, the wrong order. $5$ is $f(2)$ alone, and $30$ multiplies $f(2)$ by $g(2)$.`,
      },
      {
        question: r`At a school, $L(s)$ is the locker number of student number $s$, and $F(n)$ is the floor of locker number $n$. Tables show $L(12) = 30$, $L(15) = 42$, $F(12) = 1$, $F(15) = 4$, $F(30) = 2$ and $F(42) = 3$. What is the value of $F(L(12))$?`,
        options: [r`$1$`, r`$3$`, r`$4$`, r`$2$`],
        correctAnswer: 3,
        explanation: r`Inside first: $L(12) = 30$, then $F(30) = 2$. $1$ is $F(12)$, from putting the student number straight into the outer table. $3$ is $F(42)$, which uses the locker of student $15$, and $4$ is $F(15)$.`,
      },
      {
        question: r`A table for $f$ shows $f(-2) = 3$, $f(0) = -2$, $f(3) = 5$ and $f(5) = 0$. A table for $g$ shows $g(-2) = 5$, $g(0) = 3$, $g(3) = -2$ and $g(5) = 0$. What is the value of $f(g(3))$?`,
        options: [r`$5$`, r`$3$`, r`$0$`, r`$-2$`],
        correctAnswer: 1,
        explanation: r`Find the inner value first: $g(3) = -2$, then $f(-2) = 3$. $5$ is $f(3)$, from looking up $f$ first. $0$ is $g(f(3)) = g(5)$, the wrong order, and $-2$ stops at $g(3)$.`,
      },
    ],
  },
  [r`$g(x) = f(x - 4) + 2$ and you have a table of values for $f$. How do you solve $g(k) = 9$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A scoreboard rule $f$ accepts only four inputs: $f(1) = 2$, $f(3) = 6$, $f(4) = 9$ and $f(7) = 12$. A second rule shifts it: $g(x) = f(x - 2) + 3$. If $g(k) = 9$, what is the value of $k$?`,
        options: [r`$3$`, r`$5$`, r`$1$`, r`$6$`],
        correctAnswer: 1,
        explanation: r`Undo the outside first: $f(k - 2) + 3 = 9$ gives $f(k - 2) = 6$. The list has $f(3) = 6$, so $k - 2 = 3$ and $k = 5$. $3$ is the input of $f$, not of $g$, and $1$ subtracts $2$ from it instead of adding. $6$ skips the $+3$ and uses $f(4) = 9$.`,
      },
      {
        question: r`A thermostat program $f$ has exactly four stored settings, $f(2) = 3$, $f(6) = 8$, $f(8) = 10$ and $f(11) = 7$, and no other inputs. An engineer writes $g(x) = f(x + 5) - 1$. If $g(k) = 7$, what is the value of $k$?`,
        options: [r`$1$`, r`$6$`, r`$11$`, r`$3$`],
        correctAnswer: 0,
        explanation: r`Undo the outside first: $f(k + 5) - 1 = 7$ gives $f(k + 5) = 8$. The list has $f(6) = 8$, so $k + 5 = 6$ and $k = 1$. $6$ is the input of $f$, not of $g$. $11$ adds $5$ to it instead of subtracting, and $3$ treats the output $8$ as the input $k + 5$.`,
      },
      {
        question: r`A pricing chart $f$ lists exactly four entries, $f(0) = 1$, $f(2) = 5$, $f(5) = 10$ and $f(10) = 12$, and $f$ has no other inputs. A doubled, shifted version is $g(x) = 2f(x - 1)$. If $g(k) = 10$, what is the value of $k$?`,
        options: [r`$2$`, r`$6$`, r`$3$`, r`$1$`],
        correctAnswer: 2,
        explanation: r`Undo the outside first: $2f(k - 1) = 10$ gives $f(k - 1) = 5$. The list has $f(2) = 5$, so $k - 1 = 2$ and $k = 3$. $2$ is the input of $f$, not of $g$. $6$ skips the division by $2$ and uses $f(5) = 10$, and $1$ subtracts $1$ from the input of $f$ instead of adding.`,
      },
      {
        question: r`A tide chart gives three readings of $f$: $f(1) = 5$, $f(4) = 8$ and $f(7) = 2$. A forecaster models a nearby harbor with $g(x) = f(x - 3) + 4$. What is the value of $g(7)$?`,
        options: [r`$6$`, r`$12$`, r`$8$`, r`$2$`],
        correctAnswer: 1,
        explanation: r`Put $7$ into the rule for $g$: $g(7) = f(7 - 3) + 4 = f(4) + 4 = 8 + 4 = 12$. $6$ is $f(7) + 4$, which ignores the shift inside. $8$ is $f(4)$ without the $4$ added, and $2$ is $f(7)$ alone.`,
      },
      {
        question: r`A game uses a rule $f$ with only four allowed inputs: $f(-4) = 1$, $f(-1) = -3$, $f(2) = -5$ and $f(3) = -7$. A bonus level uses $g(x) = f(x - 8) - 2$. If $g(k) = -5$, what is the value of $k$?`,
        options: [r`$-1$`, r`$-9$`, r`$7$`, r`$10$`],
        correctAnswer: 2,
        explanation: r`Undo the outside first: $f(k - 8) - 2 = -5$ gives $f(k - 8) = -3$. Since $f(-1) = -3$, $k - 8 = -1$ and $k = 7$. $-1$ is the input of $f$, not of $g$, and $-9$ subtracts $8$ from it instead of adding. $10$ skips the $-2$ and uses $f(2) = -5$.`,
      },
      {
        question: r`A rule $f$ has exactly four inputs, and two of them share an output: $f(1) = 4$, $f(3) = 7$, $f(6) = 4$ and $f(8) = 11$. Another rule is $g(x) = f(x - 1) + 6$. What is the sum of all values of $k$ for which $g(k) = 10$?`,
        options: [r`$7$`, r`$2$`, r`$5$`, r`$9$`],
        correctAnswer: 3,
        explanation: r`Undo the outside first: $f(k - 1) = 4$. The list has $f(1) = 4$ and $f(6) = 4$, so $k - 1$ is $1$ or $6$, giving $k = 2$ or $k = 7$, with sum $9$. $7$ adds the inputs of $f$ ($1 + 6$) rather than the inputs of $g$. $2$ uses only the first match, and $5$ subtracts $1$ from each input of $f$ instead of adding.`,
      },
    ],
  },
  [r`A linear function has $f(2) = 7$ and $f(5) = 16$. How do you find its equation?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A science class writes a linear rule $f(x) = mx + b$ from two measurements, $f(2) = 9$ and $f(6) = 17$. What is the value of $b$?`,
        options: [r`$13$`, r`$2$`, r`$5$`, r`$9$`],
        correctAnswer: 2,
        explanation: r`The values are the points $(2, 9)$ and $(6, 17)$, so $m = \frac{17 - 9}{6 - 2} = 2$. Then $9 = 2(2) + b$ gives $b = 5$. $13$ adds $4$ to $9$ instead of subtracting, $2$ is the slope, and $9$ is $f(2)$, not $f(0)$.`,
      },
      {
        question: r`A graphing exercise gives a linear function $f$ with $f(-1) = 6$ and $f(3) = -6$ and asks where its line crosses the $x$-axis. For what value of $x$ does $f(x) = 0$?`,
        options: [r`$3$`, r`$-1$`, r`$1$`, r`$-3$`],
        correctAnswer: 2,
        explanation: r`The slope is $\frac{-6 - 6}{3 - (-1)} = -3$, and $6 = -3(-1) + b$ gives $b = 3$, so $f(x) = -3x + 3$. Setting $-3x + 3 = 0$ gives $x = 1$. $3$ is the $y$-intercept $b$, $-3$ is the slope, and $-1$ has a sign slip in the last step.`,
      },
      {
        question: r`A student plots the points given by $f(4) = 5$ and $f(10) = 8$ and draws the line through them. Which equation defines the linear function $f$?`,
        options: [r`$f(x) = \frac{1}{2}x + 3$`, r`$f(x) = 2x - 3$`, r`$f(x) = \frac{1}{2}x + 5$`, r`$f(x) = 2x + 3$`],
        correctAnswer: 0,
        explanation: r`The slope is $\frac{8 - 5}{10 - 4} = \frac{1}{2}$, and $5 = \frac{1}{2}(4) + b$ gives $b = 3$. The rules with slope $2$ divide the change in input by the change in output. The rule ending in $+ 5$ uses the output $f(4)$ as the intercept.`,
      },
      {
        question: r`The height of a burning candle is a linear function of time. Its height is $17$ centimeters after $2$ hours and $9$ centimeters after $6$ hours. What was its height, in centimeters, at time $0$?`,
        options: [r`$21$`, r`$13$`, r`$19$`, r`$17$`],
        correctAnswer: 0,
        explanation: r`The points are $(2, 17)$ and $(6, 9)$, so the slope is $\frac{9 - 17}{6 - 2} = -2$. Then $17 = -2(2) + b$ gives $b = 21$. $13$ uses a slope of $+2$, $19$ goes back only $1$ hour instead of $2$, and $17$ is the height at $2$ hours.`,
      },
      {
        question: r`A plumber's fee is a linear function of the hours worked. A $1$-hour job costs $85$ dollars and a $4$-hour job costs $220$ dollars. By how many dollars does the fee rise for each additional hour?`,
        options: [r`$55$`, r`$45$`, r`$85$`, r`$135$`],
        correctAnswer: 1,
        explanation: r`The points are $(1, 85)$ and $(4, 220)$, so the slope is $\frac{220 - 85}{4 - 1} = \frac{135}{3} = 45$ dollars per hour. $55$ divides $220$ by $4$, which ignores the fixed part of the fee. $85$ is the cost of the first hour, and $135$ is the change over $3$ hours, not $1$.`,
      },
      {
        question: r`An engineer knows that a linear function $f$ has $f(3) = 2$ and $f(7) = 14$ and needs the input that produces an output of $20$. For what value of $k$ does $f(k) = 20$?`,
        options: [r`$9$`, r`$53$`, r`$13$`, r`$6$`],
        correctAnswer: 0,
        explanation: r`The slope is $\frac{14 - 2}{7 - 3} = 3$, and $2 = 3(3) + b$ gives $b = -7$, so $f(x) = 3x - 7$. Solving $3k - 7 = 20$ gives $k = 9$. $53$ is $f(20)$, $13$ is $20 - 7$ with no division, and $6$ divides $20 - 2$ by $3$ without the intercept.`,
      },
    ],
  },
}
