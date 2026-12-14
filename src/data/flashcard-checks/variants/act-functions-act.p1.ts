import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-functions-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`If $f(x) = x^2 - 4x + 1$, what is $f(-3)$, and why must the $-3$ go in parentheses?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The temperature, in degrees, $x$ hours after noon is modeled by $T(x) = 30 + 2x - x^2$. What temperature does the model give 3 hours before noon, $T(-3)$?`,
        options: [r`$15$`, r`$33$`, r`$27$`, r`$45$`],
        correctAnswer: 0,
        explanation: r`$T(-3) = 30 + 2(-3) - (-3)^2 = 30 - 6 - 9 = 15$. Turning $-(-3)^2$ into $+9$ gives 33, and turning $2(-3)$ into $+6$ gives 27. Making both sign slips gives $30 + 6 + 9 = 45$.`,
      },
      {
        question: r`If $f(x) = 4x^2 - 2x$, what is the value of $f\left(-\frac{1}{2}\right)$?`,
        options: [r`$0$`, r`$5$`, r`$2$`, r`$-2$`],
        correctAnswer: 2,
        explanation: r`$f\left(-\frac{1}{2}\right) = 4 \cdot \frac{1}{4} - 2\left(-\frac{1}{2}\right) = 1 + 1 = 2$. Writing $-2\left(-\frac{1}{2}\right)$ as $-1$, or the square as $-\frac{1}{4}$, gives 0, and making both slips gives $-2$. Squaring $4 \cdot \left(-\frac{1}{2}\right)$ instead of only the input gives $4 + 1 = 5$.`,
      },
      {
        question: r`For $g(x) = |x - 5| - 2x$, what is $g(-3)$?`,
        options: [r`$4$`, r`$14$`, r`$2$`, r`$-4$`],
        correctAnswer: 1,
        explanation: r`$g(-3) = |-3 - 5| - 2(-3) = |-8| + 6 = 8 + 6 = 14$. Splitting $|-3 - 5|$ into $|-3| - 5 = -2$ gives 4, and writing $-2(-3)$ as $-6$ gives 2. Using $+3$ as the input gives $|-2| - 6 = -4$.`,
      },
      {
        question: r`For $f(x) = x^2 + 3x$, a student types $-5^{2} + 3(-5)$ into a calculator to find $f(-5)$ and gets $-40$. What is the true value of $f(-5)$?`,
        options: [r`$-40$`, r`$40$`, r`$-10$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`Without parentheses the calculator squares only the 5 and then negates it, so it uses $-25$. The true value is $(-5)^2 + 3(-5) = 25 - 15 = 10$. The value $-40$ is the calculator slip itself, 40 also loses the sign of $3(-5)$, and $-10$ keeps the bad square but gets $+15$.`,
      },
      {
        question: r`For $f(x) = 2x^2 - x$, how much greater is $f(-3)$ than $f(3)$?`,
        options: [r`$0$`, r`$-6$`, r`$6$`, r`$36$`],
        correctAnswer: 2,
        explanation: r`$f(-3) = 2(9) - (-3) = 18 + 3 = 21$ and $f(3) = 18 - 3 = 15$, so $f(-3)$ is greater by 6. Assuming a negative input gives the same output, because it is squared, gives 0. Subtracting in the wrong order gives $-6$, and adding the two outputs gives 36.`,
      },
      {
        question: r`Evaluate $r(x) = \frac{x^2 - 1}{x + 4}$ at the input $x = -3$.`,
        options: [r`$8$`, r`$-10$`, r`$\frac{8}{7}$`, r`$-\frac{8}{7}$`],
        correctAnswer: 0,
        explanation: r`$r(-3) = \frac{(-3)^2 - 1}{-3 + 4} = \frac{9 - 1}{1} = 8$. Reading $(-3)^2$ as $-9$ gives $\frac{-10}{1} = -10$. Using $+3$ as the input gives $\frac{8}{7}$, and writing the denominator as $-3 - 4$ gives $-\frac{8}{7}$.`,
      },
    ],
  },
  [r`If $f(x) = x^2 + 2x$, which expression equals $f(x - 3)$, and how can you check a choice?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Doubling the input of $f(x) = x^2 - 3$ gives $f(2x)$. Which expression is that?`,
        options: [r`$2x^2 - 3$`, r`$4x^2 - 3$`, r`$2x^2 - 6$`, r`$4x^2 - 6$`],
        correctAnswer: 1,
        explanation: r`Replace every $x$ with $(2x)$: $(2x)^2 - 3 = 4x^2 - 3$. $2x^2 - 3$ squares only the $x$, not the 2. $2x^2 - 6$ is $2f(x)$, which doubles the output instead of the input, and $4x^2 - 6$ also doubles the constant.`,
      },
      {
        question: r`For $h(x) = 5 - 2x$, simplify $h(3 - x)$.`,
        options: [r`$2x - 1$`, r`$-2x - 1$`, r`$2 - 2x$`, r`$2x - 2$`],
        correctAnswer: 0,
        explanation: r`$h(3 - x) = 5 - 2(3 - x) = 5 - 6 + 2x = 2x - 1$. $-2x - 1$ multiplies the $-2$ into the 3 but not into the $-x$. $2 - 2x$ is $h(x) - 3$, and $2x - 2$ is $3 - h(x)$; both change the output instead of the input.`,
      },
      {
        question: r`Plug $x = 1$ into $f(x + 2)$, where $f(x) = x^2 + 3$. Which number comes out?`,
        options: [r`$6$`, r`$8$`, r`$7$`, r`$12$`],
        correctAnswer: 3,
        explanation: r`When $x = 1$ the input is $1 + 2 = 3$, so $f(3) = 9 + 3 = 12$. Adding 2 to the output, $f(1) + 2$, gives 6. Squaring term by term, $1 + 4 + 3$, gives 8, and putting in the 2 alone gives $f(2) = 7$.`,
      },
      {
        question: r`Replacing each input of $g(x) = 2x^2 + x$ by its opposite gives $g(-x)$. Simplified, what does $g(-x)$ become?`,
        options: [r`$-2x^2 - x$`, r`$2x^2 + x$`, r`$2x^2 - x$`, r`$-2x^2 + x$`],
        correctAnswer: 2,
        explanation: r`Replace every $x$ with $(-x)$: $2(-x)^2 + (-x) = 2x^2 - x$, because a squared negative is positive. $-2x^2 - x$ is $-g(x)$, which negates the output. $-2x^2 + x$ treats $(-x)^2$ as $-x^2$, and $2x^2 + x$ assumes nothing changes.`,
      },
      {
        question: r`Feed the square $x^2$ into $f(x) = 3x + 4$ as its input. Which polynomial comes out as $f(x^2)$?`,
        options: [r`$3x^2 + 4$`, r`$9x^2 + 16$`, r`$9x^2 + 4$`, r`$3x^2 + 16$`],
        correctAnswer: 0,
        explanation: r`The input is $x^2$, so replace $x$ with $x^2$: $3x^2 + 4$. $9x^2 + 16$ squares the output term by term, which answers a different question. $9x^2 + 4$ reads $3x^2$ as $(3x)^2$, and $3x^2 + 16$ squares the constant as well.`,
      },
      {
        question: r`A function satisfies $f(x + 1) = 3x - 2$ for every $x$. What is $f(5)$?`,
        options: [r`$13$`, r`$4$`, r`$10$`, r`$16$`],
        correctAnswer: 2,
        explanation: r`The input $x + 1$ equals 5 when $x = 4$, so $f(5) = 3(4) - 2 = 10$. Putting 5 straight into $3x - 2$ gives 13, and putting in $5 + 1 = 6$ gives 16. The value 4 is the $x$ that makes the input 5, not the output.`,
      },
    ],
  },
  [r`If $g(x) = 3x - 5$ and $g(a) = 16$, what is $a$, and what is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A table lists $f(1) = 6$, $f(2) = 9$, $f(3) = 12$ and $f(4) = 15$. If $f(a) = 12$, what is $f(a + 1)$?`,
        options: [r`$13$`, r`$4$`, r`$15$`, r`$3$`],
        correctAnswer: 2,
        explanation: r`The 12 is an output, and $f(3) = 12$, so $a = 3$ and $f(a + 1) = f(4) = 15$. Adding 1 to the output gives 13. The values 3 and 4 are the inputs $a$ and $a + 1$, not the requested output.`,
      },
      {
        question: r`Renting a kayak for $h$ hours costs $C(h) = 12h + 15$ dollars. One group's rental came to 75 dollars. For how many hours did the group rent the kayak?`,
        options: [r`$915$`, r`$5$`, r`$7.5$`, r`$6.25$`],
        correctAnswer: 1,
        explanation: r`75 dollars is the output, so solve $12h + 15 = 75$: $12h = 60$ and $h = 5$. Using 75 as the input gives $C(75) = 915$. Adding the 15 instead of subtracting it gives $90 \div 12 = 7.5$, and ignoring the 15 gives $75 \div 12 = 6.25$.`,
      },
      {
        question: r`For $f(x) = x^2 + 6$, the equation $f(b) = 42$ holds. Which list gives every possible value of $b$?`,
        options: [r`$6$ only`, r`$-36$ and $36$`, r`$\sqrt{48}$ only`, r`$-6$ and $6$`],
        correctAnswer: 3,
        explanation: r`Set the output equal to 42: $b^2 + 6 = 42$, so $b^2 = 36$ and $b = 6$ or $b = -6$. Writing 6 alone forgets the negative root. Stopping at $b^2 = 36$ gives $\pm 36$, and adding 6 instead of subtracting it gives $b^2 = 48$.`,
      },
      {
        question: r`For $g(x) = \frac{x + 4}{3}$, the input $c$ gives an output of $-2$. What is $c$?`,
        options: [r`$-10$`, r`$\frac{2}{3}$`, r`$-2$`, r`$-\frac{14}{3}$`],
        correctAnswer: 0,
        explanation: r`Solve $\frac{c + 4}{3} = -2$: $c + 4 = -6$, so $c = -10$. Using $-2$ as the input gives $g(-2) = \frac{2}{3}$. Adding 4 to $-6$ instead of subtracting it gives $-2$, and dividing by 3 instead of multiplying gives $-\frac{2}{3} - 4 = -\frac{14}{3}$.`,
      },
      {
        question: r`The rule $f(x) = 7 - 3x$ produces an output of 19 for exactly one input. Which input is it?`,
        options: [r`$4$`, r`$-50$`, r`$-4$`, r`$\frac{26}{3}$`],
        correctAnswer: 2,
        explanation: r`Solve $7 - 3x = 19$: $-3x = 12$, so $x = -4$ (check: $7 + 12 = 19$). Using 19 as the input gives $f(19) = -50$. Dividing 12 by $+3$ gives 4, and adding 7 to 19 instead of subtracting gives $\frac{26}{3}$.`,
      },
      {
        question: r`For $h(x) = 2x + 9$, the output at the input $k$ equals three times $k$, so $h(k) = 3k$. What is $k$?`,
        options: [r`$27$`, r`$3$`, r`$-9$`, r`$9$`],
        correctAnswer: 3,
        explanation: r`$h(k) = 2k + 9$, so $2k + 9 = 3k$ and $k = 9$ (check: $h(9) = 27 = 3 \cdot 9$). The value 27 is the output $h(9)$, not the input. Moving the 9 across without changing its sign gives $2k - 3k = 9$ and $-9$, and 3 comes from dividing 9 by 3.`,
      },
    ],
  },
  [r`Which inputs must be left out of the domain of $\frac{x + 1}{x^2 - 25}$, and of $\sqrt{2x + 10}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The rational function $f(x) = \frac{3}{x^2 + 4x}$ breaks down at certain inputs. Which inputs are they?`,
        options: [r`$0$ and $-4$`, r`$0$ and $4$`, r`$-4$ only`, r`$4$ only`],
        correctAnswer: 0,
        explanation: r`Set the denominator equal to zero: $x^2 + 4x = x(x + 4) = 0$, so $x = 0$ or $x = -4$. The pair 0 and 4 gets the sign of the second factor wrong. Listing $-4$ alone forgets the factor $x$, and 4 alone makes both mistakes.`,
      },
      {
        question: r`What is the smallest integer that can be put into $h(x) = \frac{1}{\sqrt{2x - 8}}$ to give a real output?`,
        options: [r`$4$`, r`$5$`, r`$-4$`, r`$8$`],
        correctAnswer: 1,
        explanation: r`The root sits in the denominator, so its inside must be strictly positive: $2x - 8 > 0$ and $x > 4$, and the smallest integer is 5. The value 4 makes the denominator $\sqrt{0} = 0$. The value $-4$ comes from a sign error, and 8 ignores the coefficient 2.`,
      },
      {
        question: r`One of these inputs gives no real output for $f(x) = \sqrt{x + 1} + \frac{4}{x - 3}$. Which one?`,
        options: [r`$-1$`, r`$0$`, r`$3$`, r`$5$`],
        correctAnswer: 2,
        explanation: r`At $x = 3$ the fraction divides by zero, so $f(3)$ does not exist. At $x = -1$ the root is $\sqrt{0} = 0$, which is allowed, and the fraction is $-1$. At 0 and 5 both pieces are defined, since $x + 1$ is positive and $x - 3$ is not zero.`,
      },
      {
        question: r`Which description gives the full domain of $r(x) = \frac{\sqrt{x}}{x - 4}$?`,
        options: [r`$x \geq 0$, $x \neq 4$`, r`$x > 0$, $x \neq 4$`, r`$x \geq 0$ only`, r`$x \neq 4$ only`],
        correctAnswer: 0,
        explanation: r`Both restrictions must hold: the root needs $x \geq 0$, and the denominator needs $x \neq 4$. Writing $x > 0$ wrongly drops $x = 0$, where $r(0) = 0$ is fine. "$x \geq 0$ only" lets in the division by zero at 4, and "$x \neq 4$ only" lets in negative numbers under the root.`,
      },
      {
        question: r`Count the real inputs that make $f(x) = \frac{x - 5}{x^2 + 9}$ undefined. How many are there?`,
        options: [r`$1$`, r`$2$`, r`$3$`, r`$0$`],
        correctAnswer: 3,
        explanation: r`The denominator $x^2 + 9$ is at least 9 for every real $x$, so it is never zero and nothing is excluded. Counting 1 excludes $x = 5$, but a zero numerator only makes the output 0. Counting 2 treats the denominator as $x^2 - 9$, and 3 makes both mistakes.`,
      },
      {
        question: r`What is the least input in the domain of $g(x) = \sqrt{3x + 18} - 1$?`,
        options: [r`$6$`, r`$-18$`, r`$-\frac{17}{3}$`, r`$-6$`],
        correctAnswer: 3,
        explanation: r`Only the inside of the root is restricted: $3x + 18 \geq 0$, so $x \geq -6$, and $-6$ is allowed because $\sqrt{0} = 0$. The value 6 has the wrong sign, and $-18$ forgets to divide by 3. Requiring the whole output to be at least 0 gives $3x + 18 \geq 1$ and $-\frac{17}{3}$, but outputs may be negative.`,
      },
    ],
  },
  [r`What is the range of $f(x) = x^2 + 3$, and of $h(x) = 4 - |x|$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Over all real inputs, which outputs can $f(x) = 6 - x^2$ produce?`,
        options: [r`$y \leq 6$`, r`$y \geq 6$`, r`$y \geq -6$`, r`$y \leq -6$`],
        correctAnswer: 0,
        explanation: r`Since $x^2 \geq 0$, subtracting it from 6 can only lower the output, so the largest output is 6 (at $x = 0$) and the range is $y \leq 6$. Writing $y \geq 6$ treats $x^2$ as added. The two choices with $-6$ attach the minus sign to the 6 as well.`,
      },
      {
        question: r`A designer graphs $g(x) = 3|x - 1| + 2$ for all real $x$. Which set describes the outputs of $g$?`,
        options: [r`$y \geq 1$`, r`$y \geq 2$`, r`$y \geq 3$`, r`$y \leq 2$`],
        correctAnswer: 1,
        explanation: r`An absolute value is never negative, so $3|x - 1| \geq 0$ and the smallest output is $0 + 2 = 2$, at $x = 1$. The bound 1 is the input where that happens, not an output. The bound 3 is the coefficient, and $y \leq 2$ points the wrong way, because adding a nonnegative amount raises the output.`,
      },
      {
        question: r`What is the smallest output the function $h(x) = (x + 4)^2 - 9$ can produce?`,
        options: [r`$-4$`, r`$7$`, r`$-9$`, r`$0$`],
        correctAnswer: 2,
        explanation: r`The square $(x + 4)^2$ is never negative and equals 0 at $x = -4$, so the least output is $0 - 9 = -9$. The value $-4$ is the input where that happens. The value 7 is $h(0)$, and 0 is the least value of the square alone, before the 9 is subtracted.`,
      },
      {
        question: r`Exactly one of these numbers can never be an output of $f(x) = 10 - 2\sqrt{x}$. Which number is it?`,
        options: [r`$10$`, r`$0$`, r`$-6$`, r`$12$`],
        correctAnswer: 3,
        explanation: r`A square root is never negative, so $2\sqrt{x} \geq 0$ and every output is at most 10; 12 is impossible. The output 10 comes from $x = 0$, the output 0 from $x = 25$, and the output $-6$ from $x = 64$, so those all occur.`,
      },
      {
        question: r`Which inequality gives the range of $k(x) = -|x| - 3$?`,
        options: [r`$y \geq -3$`, r`$y \leq 3$`, r`$y \leq -3$`, r`$y \geq 3$`],
        correctAnswer: 2,
        explanation: r`Since $|x| \geq 0$, the term $-|x|$ is at most 0, so the largest output is $0 - 3 = -3$ and the range is $y \leq -3$. $y \geq -3$ treats the absolute value as added. The two choices with $+3$ lose the sign of the constant.`,
      },
      {
        question: r`A sensor's reading is modeled by $g(x) = \sqrt{x} + 3$ for $x \geq 0$. What is the least reading the model can give?`,
        options: [r`$0$`, r`$3$`, r`$-3$`, r`$9$`],
        correctAnswer: 1,
        explanation: r`The root is never negative and equals 0 at $x = 0$, so the least output is $0 + 3 = 3$. The value 0 is the least input, not the least output. The value $-3$ has the wrong sign, and 9 squares the 3.`,
      },
    ],
  },
  [r`A graph is the line segment from $(-2, 5)$ to $(4, -1)$, endpoints included. What are its domain and range?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Over the restricted inputs $1 \leq x \leq 6$, the rule $h(x) = 10 - 2x$ produces which set of outputs?`,
        options: [r`$1 \leq y \leq 6$`, r`$-2 \leq y \leq 8$`, r`$-2 \leq y \leq 10$`, r`$8 \leq y \leq 22$`],
        correctAnswer: 1,
        explanation: r`The rule is a line, so its outputs run between the endpoint values $h(1) = 8$ and $h(6) = -2$: the range is $-2 \leq y \leq 8$. The interval $1 \leq y \leq 6$ is the domain. Using $h(0) = 10$ gives $-2 \leq y \leq 10$, and adding $2x$ instead of subtracting gives $8 \leq y \leq 22$.`,
      },
      {
        question: r`A tank drains so that it holds $W(t) = 600 - 40t$ gallons $t$ minutes after opening, for $0 \leq t \leq 15$. What is the range of $W$?`,
        options: [r`$0 \leq W \leq 15$`, r`$15 \leq W \leq 600$`, r`$0 \leq W \leq 600$`, r`$560 \leq W \leq 600$`],
        correctAnswer: 2,
        explanation: r`At the endpoints, $W(0) = 600$ and $W(15) = 600 - 600 = 0$, so the range is $0 \leq W \leq 600$. $0 \leq W \leq 15$ uses the times, which form the domain. $15 \leq W \leq 600$ mixes a time with an amount, and $560 \leq W \leq 600$ starts the clock at 1 minute.`,
      },
      {
        question: r`The graph of $y = g(x)$ is two segments, from $(-5, 1)$ to $(0, 7)$ and from $(0, 7)$ to $(4, -3)$, with all endpoints included. What is the range of $g$?`,
        options: [r`$-3 \leq y \leq 1$`, r`$-5 \leq y \leq 4$`, r`$1 \leq y \leq 7$`, r`$-3 \leq y \leq 7$`],
        correctAnswer: 3,
        explanation: r`The range runs from the lowest $y$-value on the graph, $-3$, to the highest, 7, which is at the middle point $(0, 7)$. Using only the two outer endpoints gives $-3 \leq y \leq 1$ and misses the peak. $-5 \leq y \leq 4$ is the domain, and $1 \leq y \leq 7$ covers only the first segment.`,
      },
      {
        question: r`A function is given by $f(x) = 4x + 3$ on the domain $-2 \leq x \leq 3$. What is the greatest output of $f$?`,
        options: [r`$15$`, r`$3$`, r`$-5$`, r`$12$`],
        correctAnswer: 0,
        explanation: r`The line rises, so the greatest output is at the right end: $f(3) = 12 + 3 = 15$. The value 3 is the largest input, not output. $-5$ is the least output, $f(-2)$, and 12 forgets to add the 3.`,
      },
      {
        question: r`The graph of $f$ is the segment from $(-6, -1)$ to $(2, 5)$, endpoints included. Which number belongs to the range of $f$ but not to its domain?`,
        options: [r`$-3$`, r`$0$`, r`$4$`, r`$7$`],
        correctAnswer: 2,
        explanation: r`The domain is $-6 \leq x \leq 2$ and the range is $-1 \leq y \leq 5$. The number 4 lies in the range but is greater than 2, so it is outside the domain. $-3$ is in the domain only, 0 is in both, and 7 is in neither.`,
      },
      {
        question: r`The rule $f(x) = 2x - 1$ is used only for $-3 \leq x \leq 5$. How long is the interval of outputs, from least to greatest?`,
        options: [r`$16$`, r`$8$`, r`$15$`, r`$9$`],
        correctAnswer: 0,
        explanation: r`The outputs run from $f(-3) = -7$ to $f(5) = 9$, an interval of length $9 - (-7) = 16$. The length 8 is the width of the domain. Applying the rule to the domain width gives $2(8) - 1 = 15$, and 9 is only the greatest output.`,
      },
    ],
  },
  [r`Let $f(x) = 2x + 1$ and $g(x) = x^2 - 3$. What is $f(g(4))$, and in what order do you work?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Let $f(x) = x^2 + x$ and $g(x) = x - 3$. Compute $f(g(1))$.`,
        options: [r`$2$`, r`$-1$`, r`$-2$`, r`$-4$`],
        correctAnswer: 0,
        explanation: r`Inside first: $g(1) = -2$, then $f(-2) = 4 - 2 = 2$. The reverse order gives $g(f(1)) = g(2) = -1$. Stopping after the inner step gives $-2$, and multiplying $f(1) \cdot g(1) = 2 \cdot (-2)$ gives $-4$.`,
      },
      {
        question: r`With $h(x) = 3x - 1$ and $k(x) = x^2$, what is $(k \circ h)(2)$?`,
        options: [r`$11$`, r`$25$`, r`$5$`, r`$20$`],
        correctAnswer: 1,
        explanation: r`$(k \circ h)(2) = k(h(2))$: first $h(2) = 5$, then $k(5) = 25$. Applying $k$ first gives $h(k(2)) = h(4) = 11$. Stopping after the inner step gives 5, and multiplying $h(2) \cdot k(2) = 5 \cdot 4$ gives 20.`,
      },
      {
        question: r`For $f(x) = x^2 - 5$, the function is applied twice in a row. What is $f(f(2))$?`,
        options: [r`$-1$`, r`$1$`, r`$11$`, r`$-4$`],
        correctAnswer: 3,
        explanation: r`Inside first: $f(2) = 4 - 5 = -1$, then $f(-1) = 1 - 5 = -4$. Stopping after one step gives $-1$, and squaring that first output gives 1. Doubling the input to get $f(4) = 11$ treats "twice" as multiplication.`,
      },
      {
        question: r`A store takes a 10-dollar coupon off a price, $d(x) = x - 10$, and then adds sales tax, $t(x) = 1.08x$. What is $t(d(60))$, the final price in dollars of a 60-dollar item?`,
        options: [r`$50$`, r`$54.8$`, r`$54$`, r`$64.8$`],
        correctAnswer: 2,
        explanation: r`Inside first: $d(60) = 50$, then $t(50) = 1.08 \cdot 50 = 54$. Taxing first and then taking the coupon gives $d(t(60)) = 64.8 - 10 = 54.8$. Stopping after the coupon gives 50, and taxing the full price gives 64.8.`,
      },
      {
        question: r`A function $g$ is known by its values $g(1) = 4$, $g(2) = 0$, $g(3) = -2$ and $g(4) = 5$, and $f(x) = 2x - 3$. What is $g(f(2))$?`,
        options: [r`$1$`, r`$-3$`, r`$0$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`Inside first: $f(2) = 1$, then look up $g(1) = 4$. Stopping after the inner step gives 1. The reverse order gives $f(g(2)) = f(0) = -3$, and multiplying $f(2) \cdot g(2) = 1 \cdot 0$ gives 0.`,
      },
      {
        question: r`Let $f(x) = x + 5$ and $g(x) = 2x$. For which input $x$ does $f(g(x))$ equal 17?`,
        options: [r`$3.5$`, r`$6$`, r`$12$`, r`$22$`],
        correctAnswer: 1,
        explanation: r`$f(g(x)) = 2x + 5$, so $2x + 5 = 17$ and $x = 6$. Using the reverse order, $g(f(x)) = 2x + 10$, gives 3.5. Undoing only the $+5$ gives 12, and adding 5 to 17 instead of subtracting gives 22.`,
      },
    ],
  },
  [r`With $f(x) = 2x + 1$ and $g(x) = x^2 - 3$, which expression equals $g(f(x))$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Subtracting 4 is the rule $f(x) = x - 4$, and squaring is $g(x) = x^2$. Written out, what polynomial is $g(f(x))$, subtract first and then square?`,
        options: [r`$x^2 - 4x + 16$`, r`$x^2 - 8x + 16$`, r`$x^2 + 16$`, r`$x^2 - 8x - 16$`],
        correctAnswer: 1,
        explanation: r`Put the whole inner rule into $g$: $(x - 4)^2 = x^2 - 8x + 16$. $x^2 - 4x + 16$ forgets to double the middle term. $x^2 + 16$ squares term by term and loses the $-8x$, and $x^2 - 8x - 16$ gets the sign of $(-4)(-4)$ wrong.`,
      },
      {
        question: r`Machine $k(x) = 2x - 5$ feeds its output into machine $h(x) = 3x + 2$. Which single linear rule matches $h(k(x))$?`,
        options: [r`$6x - 1$`, r`$6x - 3$`, r`$5x - 3$`, r`$6x - 13$`],
        correctAnswer: 3,
        explanation: r`$h(k(x)) = 3(2x - 5) + 2 = 6x - 15 + 2 = 6x - 13$. $6x - 1$ is $k(h(x))$, the reverse order. $6x - 3$ multiplies only the $2x$ by 3, and $5x - 3$ adds the two rules instead of composing them.`,
      },
      {
        question: r`Taking a reciprocal is $f(x) = \frac{1}{x}$, and adding 2 is $g(x) = x + 2$. Which formula describes $f(g(x))$, add 2 first and then take the reciprocal?`,
        options: [r`$\frac{1}{x + 2}$`, r`$\frac{1}{x} + 2$`, r`$\frac{x + 2}{x}$`, r`$\frac{1}{x} + \frac{1}{2}$`],
        correctAnswer: 0,
        explanation: r`$f$ takes the reciprocal of its input, and the input is $x + 2$, so $f(g(x)) = \frac{1}{x + 2}$. $\frac{1}{x} + 2$ is $g(f(x))$, the reverse order. $\frac{x + 2}{x}$ multiplies the two rules, and $\frac{1}{x} + \frac{1}{2}$ splits a reciprocal of a sum, which is not allowed.`,
      },
      {
        question: r`Apply $f(x) = x^2 + 1$ to its own output. Which polynomial results when $f(f(x))$ is expanded?`,
        options: [r`$x^4 + 2$`, r`$x^4 + 2x^2 + 1$`, r`$x^4 + 2x^2 + 2$`, r`$2x^2 + 2$`],
        correctAnswer: 2,
        explanation: r`$f(f(x)) = (x^2 + 1)^2 + 1 = x^4 + 2x^2 + 1 + 1 = x^4 + 2x^2 + 2$. $x^4 + 2$ squares term by term and loses the middle term. $x^4 + 2x^2 + 1$ forgets the outer $+1$, and $2x^2 + 2$ adds $f(x)$ to itself instead of composing.`,
      },
      {
        question: r`Let $f(x) = 2x - 1$ and $g(x) = x^2 + x$. A student checks each choice at $x = 1$. Which expression is equal to $g(f(x))$?`,
        options: [r`$2x^2 + 2x - 1$`, r`$4x^2 + 2x$`, r`$4x^2 - 6x + 2$`, r`$4x^2 - 2x$`],
        correctAnswer: 3,
        explanation: r`$g(f(x)) = (2x - 1)^2 + (2x - 1) = 4x^2 - 4x + 1 + 2x - 1 = 4x^2 - 2x$; at $x = 1$, $g(f(1)) = g(1) = 2$ and $4 - 2 = 2$. $2x^2 + 2x - 1$ is $f(g(x))$. $4x^2 + 2x$ squares term by term, and $4x^2 - 6x + 2$ subtracts the inner rule instead of adding it.`,
      },
      {
        question: r`The function $h(x) = (3x + 1)^2$ can be written as $f(g(x))$ with $g(x) = 3x + 1$. What is $f(x)$?`,
        options: [r`$x^2$`, r`$9x^2$`, r`$(x + 1)^2$`, r`$3x^2 + 1$`],
        correctAnswer: 0,
        explanation: r`$g$ is the inside step, so $f$ is whatever is done to $3x + 1$ afterward: squaring. So $f(x) = x^2$, and $f(g(x)) = (3x + 1)^2$. $9x^2$ squares the $3x$ as well, $(x + 1)^2$ drops the 3, and $3x^2 + 1$ moves the square inside $g$.`,
      },
    ],
  },
  [r`If $f(x) = \frac{x + 5}{2}$, what is $f^{-1}(x)$, and what is the fastest way to find just $f^{-1}(4)$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`For $f(x) = x^3 + 1$, which input gives an output of 28? In other words, what is $f^{-1}(28)$?`,
        options: [r`$27$`, r`$3$`, r`$\frac{1}{28}$`, r`$\sqrt{27}$`],
        correctAnswer: 1,
        explanation: r`Set the output to 28: $x^3 + 1 = 28$, so $x^3 = 27$ and $x = 3$ (check: $f(3) = 28$). Stopping at $x^3 = 27$ gives 27. $\frac{1}{28}$ treats the inverse as a reciprocal, and $\sqrt{27}$ takes a square root instead of a cube root.`,
      },
      {
        question: r`To undo $f(x) = \frac{x}{3} + 2$, a student swaps $x$ and $y$ and solves for $y$. Which expression for $f^{-1}(x)$ results?`,
        options: [r`$3x - 2$`, r`$\frac{x - 2}{3}$`, r`$3x - 6$`, r`$\frac{3}{x + 6}$`],
        correctAnswer: 2,
        explanation: r`Swap: $x = \frac{y}{3} + 2$. Subtract 2 and multiply by 3: $y = 3(x - 2) = 3x - 6$ (check: $f(6) = 4$ and $3(4) - 6 = 6$). $3x - 2$ multiplies before subtracting the 2, and $\frac{x - 2}{3}$ divides where it should multiply. $\frac{3}{x + 6}$ is the reciprocal of $f(x) = \frac{x + 6}{3}$.`,
      },
      {
        question: r`Undoing $f$ is the job of $g$, its inverse. Knowing only that $f(6) = -1$, which fact about $g$ follows?`,
        options: [r`$g(6) = -1$`, r`$g(6) = 1$`, r`$g(1) = -6$`, r`$g(-1) = 6$`],
        correctAnswer: 3,
        explanation: r`An inverse trades input and output: $f$ sends 6 to $-1$, so $g$ sends $-1$ back to 6, and $g(-1) = 6$. $g(6) = -1$ repeats $f$ instead of undoing it. $g(6) = 1$ and $g(1) = -6$ change signs, which has nothing to do with inverting.`,
      },
      {
        question: r`For $f(x) = \frac{2}{x - 1}$, which expression gives $f^{-1}(x)$?`,
        options: [r`$\frac{2}{x} + 1$`, r`$\frac{x - 1}{2}$`, r`$\frac{2}{x + 1}$`, r`$\frac{2}{x} - 1$`],
        correctAnswer: 0,
        explanation: r`Swap: $x = \frac{2}{y - 1}$, so $y - 1 = \frac{2}{x}$ and $y = \frac{2}{x} + 1$ (check: $f(3) = 1$ and $\frac{2}{1} + 1 = 3$). $\frac{x - 1}{2}$ is the reciprocal of $f$, not its inverse. $\frac{2}{x + 1}$ only flips a sign, and $\frac{2}{x} - 1$ subtracts the 1 where it should be added.`,
      },
      {
        question: r`Running 7 through $f(x) = 5x + 10$ and then through the inverse $g$ of $f$ produces which number, $g(f(7))$?`,
        options: [r`$45$`, r`$-0.6$`, r`$7$`, r`$\frac{1}{45}$`],
        correctAnswer: 2,
        explanation: r`An inverse undoes $f$, so $g(f(7))$ returns the original input 7: $f(7) = 45$, and $g(45) = \frac{45 - 10}{5} = 7$. Stopping at $f(7)$ gives 45. $-0.6$ is $g(7)$, and $\frac{1}{45}$ treats the inverse as a reciprocal.`,
      },
      {
        question: r`A phone plan costs $C(m) = 0.05m + 15$ dollars for $m$ minutes of calls. What is $C^{-1}(25)$, the number of minutes for a 25-dollar bill?`,
        options: [r`$16.25$`, r`$800$`, r`$500$`, r`$200$`],
        correctAnswer: 3,
        explanation: r`$C^{-1}(25)$ asks which input gives a cost of 25: $0.05m + 15 = 25$, so $0.05m = 10$ and $m = 200$. Using 25 as the input gives $C(25) = 16.25$. Ignoring the 15 gives $25 \div 0.05 = 500$, and adding it gives $40 \div 0.05 = 800$.`,
      },
    ],
  },
  [r`A function is $f(x) = x^2 + 1$ for $x < 2$ and $f(x) = 3x - 4$ for $x \geq 2$. What is $f(2)$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A parking lot charges 8 dollars for up to 3 hours and 3 dollars for each hour after that. How many dollars does it charge for 7 hours?`,
        options: [r`20`, r`29`, r`21`, r`12`],
        correctAnswer: 0,
        explanation: r`Seven hours is more than 3, so the cost is 8 dollars plus 3 dollars for each of the 4 extra hours: $8 + 3(4) = 20$. Charging 3 dollars on all 7 hours on top of the 8 gives 29, and with no base charge gives 21. The value 12 is the extra charge alone.`,
      },
      {
        question: r`A function is $f(x) = 2x + 1$ when $x < 4$ and $f(x) = 10 - x$ when $x \geq 4$. Which number is $f(4)$?`,
        options: [r`$9$`, r`$6$`, r`$15$`, r`$4$`],
        correctAnswer: 1,
        explanation: r`The input 4 meets $x \geq 4$, the condition with "or equal to", so $f(4) = 10 - 4 = 6$. Using the first rule gives $2(4) + 1 = 9$, but that rule needs $x < 4$. Adding both rules gives 15, and 4 is the input, not the output.`,
      },
      {
        question: r`A three-piece rule sets $g(x) = x^2 + 1$ for $x \leq -1$, $g(x) = 3x$ for $-1 < x < 2$, and $g(x) = 8$ for $x \geq 2$. Add up $g(-1) + g(1) + g(5)$.`,
        options: [r`$8$`, r`$20$`, r`$13$`, r`$12$`],
        correctAnswer: 2,
        explanation: r`$-1$ meets $x \leq -1$, so $g(-1) = 2$; 1 is between $-1$ and 2, so $g(1) = 3$; and $g(5) = 8$. The sum is 13. Using $3x$ at $-1$ gives $-3 + 3 + 8 = 8$, using $3x$ at 5 gives $2 + 3 + 15 = 20$, and using $x^2 + 1$ at 1 gives $2 + 2 + 8 = 12$.`,
      },
      {
        question: r`A function is $h(t) = 3$ for $t < 0$, $h(t) = t + 3$ for $0 \leq t \leq 5$, and $h(t) = 2t$ for $t > 5$. By how much does $h(5)$ exceed $h(0)$?`,
        options: [r`$7$`, r`$8$`, r`$11$`, r`$5$`],
        correctAnswer: 3,
        explanation: r`Both 0 and 5 meet $0 \leq t \leq 5$, so $h(0) = 3$ and $h(5) = 8$, and the difference is 5. Using $2t$ at the boundary 5 gives $10 - 3 = 7$. The value 8 is $h(5)$ itself, and 11 adds the outputs instead of subtracting.`,
      },
      {
        question: r`A tax is 10 percent of income up to 10000 dollars plus 20 percent of any income above 10000 dollars. How many dollars of tax are owed on an income of 25000 dollars?`,
        options: [r`5000`, r`4000`, r`2500`, r`6000`],
        correctAnswer: 1,
        explanation: r`The first 10000 dollars is taxed at 10 percent, 1000 dollars, and the 15000 dollars above it at 20 percent, 3000 dollars, for 4000 dollars. Taxing all 25000 dollars at 20 percent gives 5000, and at 10 percent gives 2500. Adding 1000 to 20 percent of the whole income gives 6000.`,
      },
      {
        question: r`A three-piece rule sets $f(x) = -x$ for $x < 0$, $f(x) = x^2$ for $0 \leq x < 3$, and $f(x) = 3x + 1$ for $x \geq 3$. Add $f(-5)$ and $f(3)$.`,
        options: [r`$14$`, r`$5$`, r`$15$`, r`$4$`],
        correctAnswer: 2,
        explanation: r`$-5 < 0$, so $f(-5) = -(-5) = 5$, and 3 meets $x \geq 3$, so $f(3) = 10$; the sum is 15. Using $x^2$ at the boundary 3 gives $5 + 9 = 14$. Writing $f(-5)$ as $-5$ gives $-5 + 10 = 5$, and making both mistakes gives 4.`,
      },
    ],
  },
  [r`For the same piecewise function ($x^2 + 1$ for $x < 2$, $3x - 4$ for $x \geq 2$), how do you solve $f(x) = 17$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A function is $f(x) = x^2 - 4$ for $x \leq 1$ and $f(x) = 2x + 3$ for $x > 1$. Which inputs give an output of 5?`,
        options: [r`$-3$ only`, r`$-3$ and $1$`, r`$-3$ and $3$`, r`$-3$, $1$ and $3$`],
        correctAnswer: 0,
        explanation: r`The first rule gives $x^2 = 9$, so $x = \pm 3$, but only $-3$ meets $x \leq 1$. The second gives $2x + 3 = 5$, so $x = 1$, but that rule needs $x > 1$, so 1 is rejected (in fact $f(1) = -3$). Keeping 3, keeping 1, or keeping both skips the condition check.`,
      },
      {
        question: r`A function is $g(x) = 4 - x$ for $x < 2$ and $g(x) = x^2 - 2$ for $x \geq 2$. How many inputs give an output of 3?`,
        options: [r`$1$`, r`$2$`, r`$3$`, r`$0$`],
        correctAnswer: 1,
        explanation: r`The first rule gives $x = 1$, which meets $x < 2$. The second gives $x^2 = 5$, so $x = \pm\sqrt{5}$; $\sqrt{5} \approx 2.24$ meets $x \geq 2$ but $-\sqrt{5}$ does not. That makes 2 inputs. Keeping $-\sqrt{5}$ gives 3, and solving only the first rule gives 1.`,
      },
      {
        question: r`A bike rental charges 25 dollars for up to 4 hours and 5 dollars for each hour after that. A rider was charged 55 dollars. How many hours was the bike rented?`,
        options: [r`$6$`, r`$11$`, r`$16$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`55 is more than 25, so the second rule applies: $25 + 5(h - 4) = 55$, giving $h - 4 = 6$ and $h = 10$. Stopping at 6 counts only the extra hours. Dividing 55 by 5 gives 11, and adding the 25 instead of subtracting gives $80 \div 5 = 16$.`,
      },
      {
        question: r`A function is $f(x) = x + 6$ for $x < -2$ and $f(x) = x^2$ for $x \geq -2$. How many inputs give an output of 1?`,
        options: [r`$1$`, r`$2$`, r`$3$`, r`$0$`],
        correctAnswer: 2,
        explanation: r`The first rule gives $x = -5$, which meets $x < -2$. The second gives $x = 1$ or $x = -1$, and both meet $x \geq -2$. That makes 3 inputs. Answering 2 rejects $-1$ by mistake or forgets the first rule, and 1 keeps only one root.`,
      },
      {
        question: r`A function is $f(x) = 3x$ for $x < 1$ and $f(x) = x + 4$ for $x \geq 1$. Which inputs give an output of 4?`,
        options: [r`$\frac{4}{3}$ only`, r`$0$ only`, r`$0$ and $\frac{4}{3}$`, r`no solution`],
        correctAnswer: 3,
        explanation: r`The first rule gives $x = \frac{4}{3}$, but that rule needs $x < 1$. The second gives $x = 0$, but that rule needs $x \geq 1$. Both are rejected, so no input gives 4 (the first piece stays below 3 and the second starts at 5). Each other choice keeps an answer that fails its rule's condition.`,
      },
      {
        question: r`A function is $h(x) = x^2 + 2$ for $x > 0$ and $h(x) = -2x$ for $x \leq 0$. What is the product of all inputs that give an output of 6?`,
        options: [r`$-6$`, r`$12$`, r`$6$`, r`$-4$`],
        correctAnswer: 0,
        explanation: r`The first rule gives $x^2 = 4$, and only $x = 2$ meets $x > 0$. The second gives $-2x = 6$, so $x = -3$, which meets $x \leq 0$. The product is $2(-3) = -6$. Keeping $-2$ as well gives 12, solving $-2x = 6$ as $x = 3$ gives 6, and using only the first rule's two roots gives $-4$.`,
      },
    ],
  },
  [r`The highest point on the graph of $y = f(x)$ is $(1, 4)$. What is the maximum value of $f$, and in which values are increasing intervals given?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The minimum value of a function $f$ is $-6$, and it occurs at $x = 2$. Which point must lie on the graph of $y = f(x)$?`,
        options: [r`$(-6, 2)$`, r`$(0, -6)$`, r`$(2, -6)$`, r`$(2, 0)$`],
        correctAnswer: 2,
        explanation: r`A point $(a, b)$ on the graph means $f(a) = b$, and here $f(2) = -6$, so $(2, -6)$ is on the graph. $(-6, 2)$ swaps the input and the output. $(0, -6)$ puts the minimum at the $y$-intercept, and $(2, 0)$ treats $x = 2$ as a zero.`,
      },
      {
        question: r`An upward-opening parabola $y = f(x)$ meets the horizontal axis only at $x = -3$ and $x = 1$. Over which inputs are the outputs negative?`,
        options: [r`$-3 < x < 1$`, r`$x < -3$ or $x > 1$`, r`$x > 1$ only`, r`$x < -3$ only`],
        correctAnswer: 0,
        explanation: r`$f(x) < 0$ where the graph is below the $x$-axis. An upward parabola dips below the axis only between its zeros, so $-3 < x < 1$. Outside the zeros, $x < -3$ or $x > 1$, the graph is above the axis, and each "only" choice names one of those positive pieces.`,
      },
    ],
  },
  [r`The graph of $y = f(x)$ joins $(-4, 2)$, $(-1, -4)$, $(1, 4)$ and $(5, 2)$ with straight segments. How many solutions does $f(x) = 3$ have?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Straight segments join $(-5, -3)$, $(-1, 5)$, $(3, -1)$ and $(6, 2)$ in that order to form the graph of $y = f(x)$. For how many inputs does $f(x)$ equal 4?`,
        options: [r`$1$`, r`$2$`, r`$3$`, r`$4$`],
        correctAnswer: 1,
        explanation: r`Draw $y = 4$. The first piece rises from $-3$ to 5 and passes 4 once, the second falls from 5 to $-1$ and passes it once, and the third rises only from $-1$ to 2, so it never reaches 4. That makes 2. Answering 3 assumes every piece crosses, and 4 counts the listed points.`,
      },
      {
        question: r`An upward parabola $y = f(x)$ bottoms out at its vertex $(2, -5)$. How many solutions does the equation $f(x) = -7$ have?`,
        options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`],
        correctAnswer: 0,
        explanation: r`The vertex is the lowest point, so every output is at least $-5$. The line $y = -7$ lies below the whole graph and never meets it: 0 solutions. Answering 2 assumes every horizontal line crosses a parabola twice, and 1 treats $-7$ as if it were the vertex height.`,
      },
      {
        question: r`A downward parabola $y = f(x)$ tops out at its vertex $(-1, 8)$. How many inputs make $f(x) = 8$?`,
        options: [r`$2$`, r`$0$`, r`$1$`, r`$3$`],
        correctAnswer: 2,
        explanation: r`The line $y = 8$ touches a downward parabola only at its highest point, the vertex, so there is exactly 1 solution, $x = -1$. Answering 2 assumes the line cuts through the curve, as a lower line would. Answering 0 forgets that the vertex itself is on the graph.`,
      },
      {
        question: r`Straight segments join $(0, 1)$, $(3, 7)$, $(6, 4)$ and $(9, 10)$ in that order. For which value of $k$ does $f(x) = k$ have exactly one solution?`,
        options: [r`$4$`, r`$5$`, r`$7$`, r`$9$`],
        correctAnswer: 3,
        explanation: r`The pieces cover heights 1 to 7, 7 to 4, and 4 to 10. Only the last piece reaches 9, so $f(x) = 9$ has one solution. The line $y = 5$ crosses all three pieces, and $y = 4$ and $y = 7$ each meet the graph twice: once at a corner shared by two pieces and once on another piece.`,
      },
      {
        question: r`Straight segments join $(-4, 4)$, $(-2, -1)$, $(1, 3)$, $(4, -2)$ and $(6, 2)$ in that order. For how many inputs does $f(x)$ equal 1?`,
        options: [r`$2$`, r`$3$`, r`$4$`, r`$5$`],
        correctAnswer: 2,
        explanation: r`Each of the four pieces runs from a height above 1 to a height below 1 or the reverse (4 to $-1$, $-1$ to 3, 3 to $-2$, $-2$ to 2), so $y = 1$ crosses each once: 4 solutions. The count 5 is the number of listed points, and 3 is the number of turning points.`,
      },
      {
        question: r`An upward parabola $y = f(x)$ bottoms out at $(0, -4)$. Which values of $k$ give the equation $f(x) = k$ exactly two solutions?`,
        options: [r`$k < -4$`, r`$k > -4$`, r`$k = -4$`, r`$k > 0$`],
        correctAnswer: 1,
        explanation: r`Any horizontal line above the vertex crosses an upward parabola twice, so $k > -4$. A line at $k = -4$ touches only the vertex, once, and a line below it misses the graph. $k > 0$ is too narrow: $k = -2$ also gives two solutions.`,
      },
    ],
  },
  [r`The graph of $y = x^2$ is shifted 3 units right and 2 units down. What is the new equation, and which shifts act opposite to how they look?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Knowing that $(4, 1)$ lies on $y = f(x + 2) + 3$, a student works backward to a point on the original graph $y = f(x)$. Which point is it?`,
        options: [r`$(2, 4)$`, r`$(6, -2)$`, r`$(2, -2)$`, r`$(6, 4)$`],
        correctAnswer: 1,
        explanation: r`At $x = 4$, $f(4 + 2) + 3 = 1$, so $f(6) = -2$ and $(6, -2)$ is on $y = f(x)$. Undoing "left 2, up 3" means right 2 and down 3. $(2, 4)$ applies the shift again instead of undoing it, and the other two undo one move but repeat the other.`,
      },
      {
        question: r`Where is the vertex of the graph of $y = (x + 7)^2 - 3$?`,
        options: [r`$(7, -3)$`, r`$(-7, 3)$`, r`$(-7, -3)$`, r`$(-3, -7)$`],
        correctAnswer: 2,
        explanation: r`This is $y = x^2$ moved left 7, since a change inside acts opposite to how it looks, and down 3, since a change outside acts the way it looks. The vertex moves from $(0, 0)$ to $(-7, -3)$. $(7, -3)$ reads $x + 7$ as right 7, $(-7, 3)$ flips the vertical move, and $(-3, -7)$ swaps the coordinates.`,
      },
      {
        question: r`The zeros of $f$ are $-1$ and 5. The graph of $y = f(x - h)$ has zeros 3 and 9. What is $h$?`,
        options: [r`$-4$`, r`$6$`, r`$4$`, r`$14$`],
        correctAnswer: 2,
        explanation: r`Each zero moved 4 units right, and $f(x - h)$ moves the graph right $h$ units, so $h = 4$ (check: $f(3 - 4) = f(-1) = 0$). $-4$ reads the shift the way it looks. 6 is the gap between the new zeros, and 14 adds a new zero to an old one.`,
      },
      {
        question: r`Sliding the parabola $y = x^2 - 4x$ one unit rightward gives a new parabola. Which equation matches it?`,
        options: [r`$y = x^2 - 2x - 3$`, r`$y = x^2 - 4x - 1$`, r`$y = x^2 - 6x + 1$`, r`$y = x^2 - 6x + 5$`],
        correctAnswer: 3,
        explanation: r`Right 1 replaces every $x$ with $x - 1$: $(x - 1)^2 - 4(x - 1) = x^2 - 2x + 1 - 4x + 4 = x^2 - 6x + 5$. $x^2 - 2x - 3$ uses $x + 1$, a shift left. $x^2 - 4x - 1$ moves the graph down instead, and $x^2 - 6x + 1$ replaces only the first $x$.`,
      },
      {
        question: r`The graph of $y = f(x) + k$ passes through $(2, 9)$, and $f(2) = 4$. What is $k$?`,
        options: [r`$5$`, r`$-5$`, r`$13$`, r`$7$`],
        correctAnswer: 0,
        explanation: r`At $x = 2$, $f(2) + k = 9$, so $4 + k = 9$ and $k = 5$: the graph was moved up 5. $-5$ subtracts in the wrong order, 13 adds the two outputs, and 7 subtracts the input 2 from 9 instead of the output.`,
      },
      {
        question: r`The graph of $y = f(x)$ passes through $(-1, 4)$ and is shifted 6 units to the left. Which point is on the new graph?`,
        options: [r`$(5, 4)$`, r`$(-7, 4)$`, r`$(-1, 10)$`, r`$(-1, -2)$`],
        correctAnswer: 1,
        explanation: r`A shift left subtracts 6 from every $x$-value and leaves the $y$-value alone, so $(-1, 4)$ moves to $(-7, 4)$; the new graph is $y = f(x + 6)$. $(5, 4)$ moves right. $(-1, 10)$ and $(-1, -2)$ move the point up or down, which a horizontal shift never does.`,
      },
    ],
  },
  [r`A function $f$ has zeros at $-1$ and 4 and a maximum value of 6. What are the zeros and the extreme value of $y = -2f(x)$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A function $f$ has zeros at $-2$ and 6 and a maximum value of 5. What is the minimum value of $y = -3f(x)$?`,
        options: [r`$-5$`, r`$15$`, r`$2$`, r`$-15$`],
        correctAnswer: 3,
        explanation: r`Every output is multiplied by $-3$, so the highest output 5 becomes the lowest, $-15$. $-5$ only reflects and forgets the stretch. 15 only stretches and forgets the reflection, and 2 subtracts 3 instead of multiplying.`,
      },
      {
        question: r`The zeros of $f$ are $-3$ and 4. What are the zeros of $y = f(-x)$?`,
        options: [r`$-3$ and $4$`, r`$3$ and $-4$`, r`$3$ and $4$`, r`$-3$ and $-4$`],
        correctAnswer: 1,
        explanation: r`$y = f(-x)$ flips the graph over the $y$-axis, so each zero changes sign: 3 and $-4$ (check: $f(-3) = 0$ when $x = 3$). Keeping $-3$ and 4 describes $y = -f(x)$, whose zeros do not move. The other two pairs change the sign of only one zero.`,
      },
      {
        question: r`Halving every output of $f$ gives $y = \frac{1}{2}f(x)$. If $(6, -8)$ lies on $y = f(x)$, where does that point land?`,
        options: [r`$(3, -8)$`, r`$(6, -16)$`, r`$(6, -4)$`, r`$(3, -4)$`],
        correctAnswer: 2,
        explanation: r`A factor outside $f$ multiplies the $y$-value only: $\frac{1}{2}(-8) = -4$, so the point is $(6, -4)$. $(6, -16)$ doubles instead of halving. $(3, -8)$ and $(3, -4)$ halve the $x$-value, which a vertical shrink never changes.`,
      },
      {
        question: r`The outputs of $f$ fill the interval $1 \leq y \leq 5$. Which interval do the outputs of $y = -f(x)$ fill?`,
        options: [r`$-5 \leq y \leq -1$`, r`$1 \leq y \leq 5$`, r`$-5 \leq y \leq 5$`, r`$-5 \leq y \leq 1$`],
        correctAnswer: 0,
        explanation: r`Reflecting over the $x$-axis negates every output, so 1 becomes $-1$ and 5 becomes $-5$: the range is $-5 \leq y \leq -1$. Keeping $1 \leq y \leq 5$ describes $f(-x)$, which flips sideways. The other two intervals negate only one end.`,
      },
      {
        question: r`The graph of $y = x^2 - 3x + 2$ is reflected over the $y$-axis. Which equation describes the reflected graph?`,
        options: [r`$y = -x^2 + 3x - 2$`, r`$y = -x^2 - 3x + 2$`, r`$y = x^2 - 3x - 2$`, r`$y = x^2 + 3x + 2$`],
        correctAnswer: 3,
        explanation: r`A flip over the $y$-axis is $y = f(-x)$: $(-x)^2 - 3(-x) + 2 = x^2 + 3x + 2$. $-x^2 + 3x - 2$ negates the whole rule, which flips over the $x$-axis. $-x^2 - 3x + 2$ writes $(-x)^2$ as $-x^2$, and $x^2 - 3x - 2$ changes only the constant.`,
      },
      {
        question: r`The maximum value of $f$ is 4, and it occurs at $x = -2$. Which point is the highest point on the graph of $y = 3f(x)$?`,
        options: [r`$(-6, 4)$`, r`$(-2, 7)$`, r`$(-2, 12)$`, r`$(-6, 12)$`],
        correctAnswer: 2,
        explanation: r`A vertical stretch by 3 multiplies each $y$-value by 3 and keeps each $x$-value, so the highest point moves from $(-2, 4)$ to $(-2, 12)$. $(-2, 7)$ adds 3 instead of multiplying. $(-6, 4)$ and $(-6, 12)$ stretch the $x$-value, which only a change inside $f$ would do.`,
      },
    ],
  },
  [r`The point $(1, 3)$ is on $y = f(x)$. Which point is on $y = -2f(x) + 5$, and in what order do the changes act?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Knowing that $(2, 3)$ lies on $y = 2f(x) - 5$, recover the original output. What is $f(2)$?`,
        options: [r`$1$`, r`$-1$`, r`$4$`, r`$11$`],
        correctAnswer: 2,
        explanation: r`At $x = 2$, $2f(2) - 5 = 3$, so $2f(2) = 8$ and $f(2) = 4$: undo the $-5$ first, then the doubling. The value 1 applies the changes to 3 instead of undoing them, $2(3) - 5$. Subtracting 5 instead of adding it back gives $-1$, and 11 is $2(3) + 5$.`,
      },
      {
        question: r`Starting from $y = f(x)$, a student flips the graph across the horizontal axis and afterward slides it 4 units downward. Which equation results?`,
        options: [r`$y = -f(x) - 4$`, r`$y = -f(x) + 4$`, r`$y = f(-x) - 4$`, r`$y = -f(x + 4)$`],
        correctAnswer: 0,
        explanation: r`Reflect first, $y = -f(x)$, then subtract 4 from that result: $y = -f(x) - 4$. $y = -f(x) + 4$ shifts down before reflecting, since $-(f(x) - 4) = -f(x) + 4$. $y = f(-x) - 4$ reflects over the $y$-axis, and $y = -f(x + 4)$ moves the graph left.`,
      },
      {
        question: r`Every $y$-value on the graph of $y = x^2 + 4x$ is halved, and then each result is decreased by 3. Which equation describes the new graph?`,
        options: [r`$y = 0.5x^2 + 4x - 3$`, r`$y = 0.5x^2 + 2x - 1.5$`, r`$y = x^2 + 4x - 1.5$`, r`$y = 0.5x^2 + 2x - 3$`],
        correctAnswer: 3,
        explanation: r`Halve the whole rule, then subtract: $y = 0.5(x^2 + 4x) - 3 = 0.5x^2 + 2x - 3$. Halving only the first term gives $0.5x^2 + 4x - 3$. Subtracting 3 before halving gives $0.5x^2 + 2x - 1.5$, and halving only the 3 gives $x^2 + 4x - 1.5$.`,
      },
      {
        question: r`A curve $y = f(x)$ peaks at $(3, 5)$. After the change to $y = -2f(x) + 4$, where is the bottom of the new curve?`,
        options: [r`$(3, -18)$`, r`$(3, 14)$`, r`$(-3, -6)$`, r`$(3, -6)$`],
        correctAnswer: 3,
        explanation: r`Multiplying by $-2$ turns the highest output into the lowest; multiply first, then add: $-2(5) + 4 = -6$, at the same $x = 3$. $(3, -18)$ adds 4 before multiplying, $-2(9)$. $(3, 14)$ drops the negative sign, and $(-3, -6)$ also flips the $x$-value, which only $f(-x)$ would do.`,
      },
      {
        question: r`Given only that $f(5) = -4$, evaluate the transformed rule $g(x) = 1 - 2f(x)$ at the input 5.`,
        options: [r`$4$`, r`$-7$`, r`$9$`, r`$6$`],
        correctAnswer: 2,
        explanation: r`Multiply first, then add: $g(5) = 1 - 2(-4) = 1 + 8 = 9$. Computing $(1 - 2)(-4)$ works left to right and gives 4. Dropping the sign of $-4$ gives $1 - 8 = -7$, and adding 1 to $-4$ before multiplying by $-2$ gives 6.`,
      },
      {
        question: r`The graph of $y = x^2$ is stretched vertically by a factor of 2 and then shifted 8 units down. What are the $x$-intercepts of the new graph?`,
        options: [r`$\pm 4$`, r`$\pm 2$`, r`$\pm 2\sqrt{2}$`, r`$\pm \sqrt{6}$`],
        correctAnswer: 1,
        explanation: r`Stretch, then shift: $y = 2x^2 - 8$. Setting $2x^2 - 8 = 0$ gives $x^2 = 4$, so $x = \pm 2$. Shifting before stretching gives $2(x^2 - 8)$ and $\pm 2\sqrt{2}$. Reading $x^2 = 4$ as $x = \pm 4$ is a slip, and adding 2 instead of multiplying gives $x^2 = 6$.`,
      },
    ],
  },
}
