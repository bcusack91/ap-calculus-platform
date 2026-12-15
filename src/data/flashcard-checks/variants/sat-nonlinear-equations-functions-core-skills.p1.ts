import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-nonlinear-equations-functions-core-skills`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What does the notation $f(3)$ tell you to do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Nia sees $f(6)$ and starts to write $6 \times f$. What should she do instead?`,
        options: [r`Put 6 in place of $x$ in the rule`, r`Add 6 to the end of the rule`, r`Set the whole rule equal to 6`, r`Multiply the whole rule by 6`],
        correctAnswer: 0,
        explanation: r`The 6 in the parentheses is the input, so it takes the place of $x$ everywhere in the rule. It is not added to the rule or multiplied by it. Setting the rule equal to 6 would make 6 the output, not the input.`,
      },
      {
        question: r`You replace every $x$ in the rule for $f$ with $-2$ and do the arithmetic. Which notation asks for this?`,
        options: [r`$f(x) - 2$`, r`$f(-2)$`, r`$f(x) = -2$`, r`$-2f(x)$`],
        correctAnswer: 1,
        explanation: r`The number inside the parentheses is the one that replaces $x$, so the notation is $f(-2)$. Writing $f(x) - 2$ subtracts 2 from the output. Writing $-2f(x)$ multiplies the output, and $f(x) = -2$ says the output is $-2$.`,
      },
    ],
  },
  [r`What is $(-3)^{2}$, and why?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the value of $x^{2} + 1$ when $x = -4$?`,
        options: [r`$-15$`, r`$-7$`, r`$17$`, r`$9$`],
        correctAnswer: 2,
        explanation: r`$(-4)^{2} = (-4) \times (-4) = 16$, and $16 + 1 = 17$. Getting $-15$ treats the square as $-16$. Getting $-7$ uses $-4 \times 2 = -8$, and 9 uses 8, but squaring is not multiplying by 2.`,
      },
      {
        question: r`What is the value of $(-5)^{2} - 5$?`,
        options: [r`$5$`, r`$-30$`, r`$-15$`, r`$20$`],
        correctAnswer: 3,
        explanation: r`$(-5)^{2} = (-5) \times (-5) = 25$, and $25 - 5 = 20$. Getting $-30$ treats the square as $-25$. Getting $-15$ uses $-5 \times 2 = -10$, and 5 uses 10, but squaring means multiplying the number by itself.`,
      },
      {
        question: r`A negative number times itself is 64. What is the number?`,
        options: [r`$-8$`, r`$8$`, r`$-32$`, r`$32$`],
        correctAnswer: 0,
        explanation: r`$(-8) \times (-8) = 64$, because a negative times a negative is positive. The number 8 also squares to 64, but it is not negative. The numbers $-32$ and 32 come from cutting 64 in half, which is not the same as undoing a square.`,
      },
      {
        question: r`What is the value of $(-2)^{2} + (-3)^{2}$?`,
        options: [r`$-10$`, r`$-13$`, r`$13$`, r`$25$`],
        correctAnswer: 2,
        explanation: r`$(-2)^{2} = 4$ and $(-3)^{2} = 9$, so the sum is 13. Getting $-13$ keeps both squares negative. Getting $-10$ doubles each number instead of squaring, and 25 adds first and then squares $-5$.`,
      },
      {
        question: r`Start with $-1$. Square it, then multiply the result by 7. What do you get?`,
        options: [r`$-14$`, r`$-7$`, r`$14$`, r`$7$`],
        correctAnswer: 3,
        explanation: r`$(-1) \times (-1) = 1$, and $1 \times 7 = 7$. Getting $-7$ treats the square of $-1$ as $-1$. Getting $-14$ or 14 multiplies $-1$ by 2 instead of by itself.`,
      },
      {
        question: r`In a card game, your score is the number on your card squared. Your card says $-10$. What is your score?`,
        options: [r`$20$`, r`$100$`, r`$-20$`, r`$-100$`],
        correctAnswer: 1,
        explanation: r`$(-10) \times (-10) = 100$, because a negative times a negative is positive. Getting $-100$ keeps the negative sign by mistake. Getting $-20$ or 20 multiplies by 2 instead of multiplying $-10$ by itself.`,
      },
    ],
  },
  [r`What do the bars in $|x|$ mean?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Someone works out $|x|$ for a mystery number $x$. Which result is impossible?`,
        options: [r`$-4$`, r`$4$`, r`$\frac{1}{4}$`, r`$0$`],
        correctAnswer: 0,
        explanation: r`Absolute value is a distance from zero, so it can never be negative, and $-4$ is impossible. The result 0 happens when $x = 0$. The results 4 and $\frac{1}{4}$ are positive distances, so both are fine.`,
      },
      {
        question: r`Two different numbers on a number line both have an absolute value of 7. Which two numbers are they?`,
        options: [r`$0$ and $7$`, r`$3$ and $4$`, r`$-7$ and $7$`, r`$-7$ and $0$`],
        correctAnswer: 2,
        explanation: r`Both $-7$ and 7 are exactly 7 units from zero, one on each side. The number 0 is zero units from zero, so it cannot be in the pair. The numbers 3 and 4 add up to 7, but their own distances from zero are 3 and 4.`,
      },
    ],
  },
  [r`If $g(x) = 5x - 2$, what is $g(3)$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Find the output of $g(x) = 7x - 5$ when the input is 2.`,
        options: [r`$-21$`, r`$4$`, r`$67$`, r`$9$`],
        correctAnswer: 3,
        explanation: r`Put in 2: $7(2) - 5 = 14 - 5 = 9$. Adding 7 and 2 instead of multiplying gives 4. Writing $7x$ as 72 gives 67. Subtracting first gives $7 \times (-3) = -21$.`,
      },
      {
        question: r`A lemonade stand makes a profit of $p(c) = 3c - 6$ dollars when it sells $c$ cups. What is the profit for 10 cups, in dollars?`,
        options: [r`12`, r`24`, r`7`, r`30`],
        correctAnswer: 1,
        explanation: r`Put in 10: $3(10) - 6 = 30 - 6 = 24$. Subtracting first gives $3 \times 4 = 12$. Adding 3 and 10 instead of multiplying gives 7. Stopping at 30 forgets to subtract the 6.`,
      },
      {
        question: r`The rule $g(x) = 2x - 1$ gives an output of 15. What was the input?`,
        options: [r`8`, r`7`, r`16`, r`29`],
        correctAnswer: 0,
        explanation: r`The output is 15, so $2x - 1 = 15$, which means $2x = 16$ and $x = 8$. Using 15 as the input gives 29. Subtracting 1 instead of adding it gives 7. Stopping at 16 forgets to divide by 2.`,
      },
      {
        question: r`If $g(x) = 8x - 3$, what is the output when the input is zero?`,
        options: [r`$3$`, r`$0$`, r`$5$`, r`$-3$`],
        correctAnswer: 3,
        explanation: r`Put in 0: $8(0) - 3 = 0 - 3 = -3$. Getting 5 treats $8(0)$ as 8. Getting 0 forgets to subtract the 3, and getting 3 loses the negative sign.`,
      },
      {
        question: r`A rule is $g(x) = 6x - k$, and $g(2) = 5$. What is the value of $k$?`,
        options: [r`12`, r`7`, r`17`, r`3`],
        correctAnswer: 1,
        explanation: r`Put in 2: $6(2) - k = 5$, so $12 - k = 5$ and $k = 7$. The 12 is only the $6x$ part. Getting 17 adds 5 to 12 instead of subtracting, and 3 comes from adding 6 and 2 instead of multiplying.`,
      },
      {
        question: r`For $g(x) = 10x - 4$, how much does the output go up when the input changes from 1 to 3?`,
        options: [r`2`, r`10`, r`20`, r`26`],
        correctAnswer: 2,
        explanation: r`$g(1) = 10 - 4 = 6$ and $g(3) = 30 - 4 = 26$, so the output goes up by 20. The 2 is the change in the input. The 10 is the change for only one step, and 26 is $g(3)$ itself.`,
      },
    ],
  },
  [r`How does the graph of $f(x) + 3$ compare to the graph of $f(x)$?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The lowest point of the graph of $f(x)$ is at a height of 6. You want to slide the graph straight down so the lowest point is at a height of 1. What should you graph?`,
        options: [r`$f(x + 5)$`, r`$f(x - 5)$`, r`$f(x) + 5$`, r`$f(x) - 5$`],
        correctAnswer: 3,
        explanation: r`Going from 6 to 1 is down 5, and subtracting on the outside moves a graph down, so graph $f(x) - 5$. Adding 5 outside moves the graph up. Putting the 5 inside the parentheses moves the graph left or right, not down.`,
      },
      {
        question: r`The graph of $f(x)$ shows the cost of a meal with $x$ side dishes. The restaurant adds a 2 dollar fee to every meal. How does the graph change?`,
        options: [r`It moves right 2 units`, r`It moves down 2 units`, r`It moves up 2 units`, r`It gets twice as steep`],
        correctAnswer: 2,
        explanation: r`Every cost goes up by 2, so the new graph is $f(x) + 2$, the same graph moved up 2 units. Moving right would change the number of side dishes. Moving down would make meals cheaper, and a steeper graph would mean multiplying the costs, not adding to them.`,
      },
    ],
  },
  [r`Where is the vertex of $f(x) = (x - h)^{2} + k$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A U-shaped graph has the equation $f(x) = (x + 3)^{2} + 1$. What is its vertex?`,
        options: [r`$(1, -3)$`, r`$(-3, 1)$`, r`$(3, 1)$`, r`$(3, -1)$`],
        correctAnswer: 1,
        explanation: r`The form is $(x - h)^{2} + k$, and $x + 3$ is the same as $x - (-3)$, so $h = -3$ and $k = 1$. The point $(3, 1)$ misses the sign change inside the parentheses. The point $(3, -1)$ has both signs wrong, and $(1, -3)$ swaps the two numbers.`,
      },
      {
        question: r`Where is the lowest point of the graph of $f(x) = (x - 6)^{2} - 2$?`,
        options: [r`$(6, -2)$`, r`$(-6, -2)$`, r`$(6, 2)$`, r`$(-2, 6)$`],
        correctAnswer: 0,
        explanation: r`Here $h = 6$ and $k = -2$, so the lowest point is $(6, -2)$. The point $(-6, -2)$ takes the minus sign inside the parentheses as part of $h$. The point $(6, 2)$ drops the sign of $k$, and $(-2, 6)$ swaps the two numbers.`,
      },
      {
        question: r`A U-shaped graph has its lowest point at $(2, 9)$. Which equation could it be?`,
        options: [r`$f(x) = (x - 9)^{2} + 2$`, r`$f(x) = (x - 2)^{2} + 9$`, r`$f(x) = (x + 2)^{2} + 9$`, r`$f(x) = (x + 2)^{2} - 9$`],
        correctAnswer: 1,
        explanation: r`The vertex is $(h, k) = (2, 9)$, so the equation is $(x - 2)^{2} + 9$. The equation $(x + 2)^{2} + 9$ has its vertex at $(-2, 9)$. The equation $(x - 9)^{2} + 2$ swaps the numbers, and $(x + 2)^{2} - 9$ has its vertex at $(-2, -9)$.`,
      },
      {
        question: r`The height of a skate ramp, in feet, is $h(x) = (x - 5)^{2} + 3$. What is the lowest height of the ramp, in feet?`,
        options: [r`3`, r`8`, r`5`, r`28`],
        correctAnswer: 0,
        explanation: r`The vertex is $(5, 3)$, so the lowest height is 3 feet, which happens at $x = 5$. The 5 is where the low point is, not how high it is. The 8 adds 5 and 3, and 28 is the height at $x = 0$.`,
      },
      {
        question: r`For what value of $x$ does $f(x) = (x - 8)^{2} + 4$ reach its lowest value?`,
        options: [r`$4$`, r`$-8$`, r`$8$`, r`$12$`],
        correctAnswer: 2,
        explanation: r`The vertex is $(8, 4)$, so the lowest value happens at $x = 8$, where the squared part is 0. The 4 is the lowest value itself, not the $x$ that gives it. Getting $-8$ takes the minus sign as part of $h$, and 12 adds 8 and 4.`,
      },
      {
        question: r`The equation $f(x) = (x - 9)^{2}$ has nothing added at the end. Where is the lowest point of its graph?`,
        options: [r`$(-9, 0)$`, r`$(9, 9)$`, r`$(0, 9)$`, r`$(9, 0)$`],
        correctAnswer: 3,
        explanation: r`With nothing added, $k = 0$, and $h = 9$, so the vertex is $(9, 0)$. The point $(0, 9)$ swaps the two numbers. The point $(-9, 0)$ takes the minus sign as part of $h$, and $(9, 9)$ uses 9 for both numbers.`,
      },
    ],
  },
  [r`How do you find where $f(x) = \frac{1}{x - 6}$ is undefined?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Which value of $x$ makes $f(x) = \frac{1}{x + 2}$ undefined?`,
        options: [r`$-2$`, r`$0$`, r`$2$`, r`$-1$`],
        correctAnswer: 0,
        explanation: r`Set the bottom to zero: $x + 2 = 0$, so $x = -2$. Choosing 2 forgets to change the sign, since $2 + 2 = 4$. Choosing 0 makes the bottom 2, and $-1$ makes the bottom 1, so both of those give an answer.`,
      },
      {
        question: r`You share 12 slices of pizza equally among $x$ people, so each person gets $f(x) = \frac{12}{x}$ slices. Which value of $x$ makes the rule undefined?`,
        options: [r`1`, r`0`, r`12`, r`6`],
        correctAnswer: 1,
        explanation: r`The bottom is just $x$, so the rule is undefined when $x = 0$. You cannot divide by zero. With 1 person each gets 12 slices, with 6 people each gets 2, and with 12 people each gets 1, so those all work.`,
      },
      {
        question: r`Which value of $x$ makes $f(x) = \frac{4}{2x - 10}$ undefined?`,
        options: [r`$7$`, r`$-5$`, r`$5$`, r`$10$`],
        correctAnswer: 2,
        explanation: r`Set the bottom to zero: $2x - 10 = 0$, so $2x = 10$ and $x = 5$. Choosing 10 forgets to divide by 2. Choosing $-5$ has the wrong sign, and 7 sets the bottom equal to the top number, 4, instead of zero.`,
      },
      {
        question: r`Which of these functions is undefined at $x = 3$?`,
        options: [r`$f(x) = \frac{3}{x}$`, r`$f(x) = \frac{x - 3}{5}$`, r`$f(x) = \frac{1}{x + 3}$`, r`$f(x) = \frac{1}{x - 3}$`],
        correctAnswer: 3,
        explanation: r`At $x = 3$ the bottom of $\frac{1}{x - 3}$ is $3 - 3 = 0$, so it is undefined. The bottom of $\frac{1}{x + 3}$ is 6, and $\frac{3}{x}$ is 1. In $\frac{x - 3}{5}$ the top is zero, not the bottom, so its value is simply 0.`,
      },
      {
        question: r`The function $f(x) = \frac{1}{x - c}$ is undefined when $x = 12$. What is the value of $c$?`,
        options: [r`$0$`, r`$-12$`, r`$12$`, r`$13$`],
        correctAnswer: 2,
        explanation: r`The bottom must be zero when $x = 12$, so $12 - c = 0$ and $c = 12$. With $c = -12$ the bottom is $12 + 12 = 24$. With $c = 0$ it is 12, and with $c = 13$ it is $-1$, so those are all defined.`,
      },
      {
        question: r`Which value of $x$ makes $f(x) = \frac{x - 2}{x - 9}$ undefined?`,
        options: [r`$9$`, r`$-9$`, r`$0$`, r`$2$`],
        correctAnswer: 0,
        explanation: r`Only the bottom matters: $x - 9 = 0$, so $x = 9$. At $x = 2$ the top is zero, which makes the function equal 0, not undefined. At $x = -9$ the bottom is $-18$, and at $x = 0$ it is $-9$, so both are fine.`,
      },
    ],
  },
  [r`When evaluating $f(4) = 4^{2} + 5$, which operation comes first?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the value of $2 \cdot 3^{2}$?`,
        options: [r`11`, r`12`, r`36`, r`18`],
        correctAnswer: 3,
        explanation: r`The exponent comes before multiplying: $3^{2} = 9$, then $2 \times 9 = 18$. Getting 36 multiplies first and squares 6. Getting 12 uses $3 \times 2$ instead of $3 \times 3$, and 11 adds 2 and 9 instead of multiplying.`,
      },
      {
        question: r`What is the value of $20 - 4^{2}$?`,
        options: [r`12`, r`4`, r`256`, r`36`],
        correctAnswer: 1,
        explanation: r`The exponent comes first: $4^{2} = 16$, then $20 - 16 = 4$. Getting 256 subtracts first and squares 16. Getting 12 uses $4 \times 2 = 8$, and 36 adds 16 instead of subtracting it.`,
      },
      {
        question: r`A machine turns $x$ into $3x^{2} + 1$. What comes out when you put in 3?`,
        options: [r`28`, r`82`, r`10`, r`19`],
        correctAnswer: 0,
        explanation: r`Square first: $3^{2} = 9$, then $3 \times 9 = 27$, then $27 + 1 = 28$. Getting 82 multiplies first and squares 9. Getting 19 uses $3 \times 2$ for the square, and 10 forgets to multiply by the 3 in front.`,
      },
      {
        question: r`A square rug and a 4 square foot mat cover 40 square feet together, so $x^{2} + 4 = 40$. How long is each side $x$ of the rug, in feet?`,
        options: [r`36`, r`18`, r`44`, r`6`],
        correctAnswer: 3,
        explanation: r`Take away 4 to get $x^{2} = 36$, and $6 \times 6 = 36$, so each side is 6 feet. Check: $6^{2} + 4 = 36 + 4 = 40$. Getting 18 halves 36, 36 is the area of the rug, and 44 adds 4 instead of taking it away.`,
      },
      {
        question: r`Ravi works out $1 + 3^{2}$ and gets 16 because he added first. What should he get?`,
        options: [r`9`, r`7`, r`10`, r`6`],
        correctAnswer: 2,
        explanation: r`The exponent comes first: $3^{2} = 9$, then $1 + 9 = 10$. Getting 7 uses $3 \times 2 = 6$ for the square. Stopping at 9 forgets the 1, and 6 just adds $1 + 3 + 2$.`,
      },
      {
        question: r`What is the output of the rule $f(x) = x^{2} + x$ when the input is 10?`,
        options: [r`200`, r`110`, r`400`, r`30`],
        correctAnswer: 1,
        explanation: r`The exponent comes first: $10^{2} = 100$, then $100 + 10 = 110$. Getting 30 uses $10 \times 2 = 20$ for the square. Getting 400 adds first and squares 20, and 200 squares both tens before adding.`,
      },
    ],
  },
}
