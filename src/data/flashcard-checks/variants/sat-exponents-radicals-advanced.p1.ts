import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-exponents-radicals-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`An exponential equation has unequal bases, such as $4$ and $8$, or $9$ and $27$ and $81$. What is the first move, and what two errors are planted?`]: {
    kind: 'calc',
    more: [
      {
        question: r`If $4^{x+5} = 8^{x+1}$, what is the value of $x$?`,
        options: [r`$-9$`, r`$7$`, r`$1$`, r`$4$`],
        correctAnswer: 1,
        explanation: r`Write both sides with base $2$: $2^{2(x+5)} = 2^{3(x+1)}$, so $2x + 10 = 3x + 3$ and $x = 7$. Converting only the left side gives $2x + 10 = x + 1$ and $-9$; converting only the right gives $x + 5 = 3x + 3$ and $1$. The value $4$ comes from not distributing: $2x + 5 = 3x + 1$.`,
      },
      {
        question: r`If $9^{x} \cdot 27^{2} = 81^{x-1}$, what is the value of $x$?`,
        options: [r`$2$`, r`$3$`, r`$5$`, r`$9$`],
        correctAnswer: 2,
        explanation: r`With base $3$ everywhere: $3^{2x} \cdot 3^{6} = 3^{4(x-1)}$, so $2x + 6 = 4x - 4$ and $x = 5$. Leaving the left side unconverted gives $x + 2 = 4x - 4$ and $2$; leaving $27$ unconverted gives $2x + 2 = 4x - 4$ and $3$. Treating $81$ as $3^{3}$ gives $2x + 6 = 3x - 3$ and $9$.`,
      },
      {
        question: r`If $8^{x} = 4^{x+3}$, what is the value of $2^{x}$?`,
        options: [r`$6$`, r`$64$`, r`$8$`, r`$\frac{1}{64}$`],
        correctAnswer: 1,
        explanation: r`In base $2$ the equation is $2^{3x} = 2^{2x+6}$, so $3x = 2x + 6$, $x = 6$, and $2^{x} = 2^{6} = 64$. Stopping at $x$ gives $6$. Not distributing the $2$ gives $3x = 2x + 3$, $x = 3$ and $2^{3} = 8$; converting only the right side gives $x = 2x + 6$, $x = -6$ and $\frac{1}{64}$.`,
      },
      {
        question: r`The equation $4^{x+k} = 8^{x}$, where $k$ is a constant, has the solution $x = 4$. What is the value of $k$?`,
        options: [r`$2$`, r`$0$`, r`$-2$`, r`$8$`],
        correctAnswer: 0,
        explanation: r`In base $2$: $2^{2(x+k)} = 2^{3x}$, so $2(4 + k) = 12$ and $k = 2$. Equating the original exponents gives $4 + k = 4$ and $0$. Converting only the left side gives $2(4 + k) = 4$ and $-2$; converting only the right side gives $4 + k = 12$ and $8$.`,
      },
      {
        question: r`If $16^{x+2} = 64^{x-2}$, what is the value of $x$?`,
        options: [r`$-6$`, r`$10$`, r`$4$`, r`$6$`],
        correctAnswer: 1,
        explanation: r`Both are powers of $4$ (or of $2$): $4^{2(x+2)} = 4^{3(x-2)}$, so $2x + 4 = 3x - 6$ and $x = 10$. Converting only the left side gives $2x + 4 = x - 2$ and $-6$; converting only the right gives $x + 2 = 3x - 6$ and $4$. The value $6$ comes from writing $64$ as $2^{8}$ instead of $2^{6}$.`,
      },
      {
        question: r`In the $xy$-plane, the graphs of $y = 9^{x+3}$ and $y = 27^{x-1}$ cross at exactly one point. What is the $x$-coordinate of that point?`,
        options: [r`$-7$`, r`$3$`, r`$4$`, r`$9$`],
        correctAnswer: 3,
        explanation: r`Set them equal in base $3$: $3^{2(x+3)} = 3^{3(x-1)}$, so $2x + 6 = 3x - 3$ and $x = 9$. Converting only the left side gives $2x + 6 = x - 1$ and $-7$; converting only the right side gives $x + 3 = 3x - 3$ and $3$. Not distributing gives $2x + 3 = 3x - 1$ and $4$.`,
      },
    ],
  },
  [r`A stem has a reciprocal base, such as $\left(\frac{1}{2}\right)^{3x} = 4^{x-5}$.`]: {
    kind: 'calc',
    more: [
      {
        question: r`If $\left(\frac{1}{2}\right)^{x} = 8^{x-4}$, what is the value of $8^{x-4}$?`,
        options: [r`$64$`, r`$\frac{1}{64}$`, r`$3$`, r`$\frac{1}{8}$`],
        correctAnswer: 3,
        explanation: r`Write $\left(\frac{1}{2}\right)^{x} = 2^{-x}$ and $8^{x-4} = 2^{3x-12}$, so $-x = 3x - 12$, $x = 3$, and $8^{3-4} = \frac{1}{8}$. Stopping at $x$ gives $3$. Dropping the minus sign gives $x = 6$, which makes the right side $64$ and the left side $\frac{1}{64}$.`,
      },
      {
        question: r`If $\left(\frac{1}{3}\right)^{x-6} = 9^{x}$, what is the value of $x$?`,
        options: [r`$2$`, r`$-6$`, r`$-2$`, r`$3$`],
        correctAnswer: 0,
        explanation: r`The left side is $3^{-(x-6)} = 3^{-x+6}$ and the right side is $3^{2x}$, so $-x + 6 = 2x$ and $x = 2$. Dropping the minus sign gives $x - 6 = 2x$ and $-6$. Negating only the $x$ gives $-x - 6 = 2x$ and $-2$; leaving $9$ unconverted gives $-x + 6 = x$ and $3$.`,
      },
      {
        question: r`If $\left(\frac{1}{4}\right)^{x} = 2^{x+6}$, what is the value of $2^{x+6}$?`,
        options: [r`$16$`, r`$4{,}096$`, r`$-2$`, r`$4$`],
        correctAnswer: 0,
        explanation: r`Since $\frac{1}{4} = 2^{-2}$, the equation is $2^{-2x} = 2^{x+6}$, so $-2x = x + 6$ and $x = -2$. Then $2^{x+6} = 2^{4} = 16$. Dropping the minus sign gives $x = 6$ and $2^{12} = 4{,}096$; $-2$ is $x$ itself and $4$ is only the exponent $x + 6$.`,
      },
      {
        question: r`If $\left(\frac{1}{9}\right)^{x} = 27^{x-5}$, what is the value of $x$?`,
        options: [r`$15$`, r`$1$`, r`$3$`, r`$-3$`],
        correctAnswer: 2,
        explanation: r`Write $\frac{1}{9} = 3^{-2}$ and $27 = 3^{3}$: $-2x = 3x - 15$, so $5x = 15$ and $x = 3$. Dropping the minus sign gives $2x = 3x - 15$ and $15$. Not distributing the $3$ gives $-2x = 3x - 5$ and $1$; $-3$ is a sign slip in the last step.`,
      },
      {
        question: r`If $\left(\frac{1}{10}\right)^{x} = 1{,}000^{x-8}$, what is the value of $x$?`,
        options: [r`$6$`, r`$12$`, r`$2$`, r`$-12$`],
        correctAnswer: 0,
        explanation: r`The left side is $10^{-x}$ and the right side is $10^{3x-24}$, so $-x = 3x - 24$ and $x = 6$. Dropping the minus sign gives $x = 3x - 24$ and $12$. Not distributing the $3$ gives $-x = 3x - 8$ and $2$; $-12$ combines the dropped sign with a sign slip.`,
      },
      {
        question: r`The equation $\left(\frac{1}{2}\right)^{3x} = 4^{x-k}$, where $k$ is a constant, has the solution $x = 2$. What is the value of $k$?`,
        options: [r`$5$`, r`$-1$`, r`$8$`, r`$1$`],
        correctAnswer: 0,
        explanation: r`In base $2$: $-3x = 2(x - k)$. At $x = 2$ this is $-6 = 4 - 2k$, so $k = 5$. Dropping the minus sign gives $6 = 4 - 2k$ and $-1$, and $1$ is that answer with its sign changed. Leaving $4$ unconverted gives $-6 = 2 - k$ and $8$.`,
      },
    ],
  },
  [r`An equation of powers of one base has $x^{2}$ in an exponent, and the question asks about its TWO solutions`]: {
    kind: 'calc',
    more: [
      {
        question: r`Exactly two real numbers $x$ make $3^{x^{2}-15} = \left(3^{x}\right)^{2}$ true. How far apart are those two numbers on the number line?`,
        options: [r`$2$`, r`$-15$`, r`$5$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`The right side is $3^{2x}$, so $x^{2} - 15 = 2x$, or $(x - 5)(x + 3) = 0$, giving $x = 5$ and $x = -3$. Their positive difference is $5 - (-3) = 8$. The sum is $2$, the product is $-15$, and $5$ is just one of the solutions.`,
      },
      {
        question: r`Exactly two real numbers $x$ satisfy $\left(2^{x}\right)^{7} = 2^{x^{2}} \cdot 2^{10}$. What is the product of those two numbers?`,
        options: [r`$7$`, r`$3$`, r`$10$`, r`$-10$`],
        correctAnswer: 2,
        explanation: r`Each side is one power of $2$: $2^{7x} = 2^{x^{2}+10}$, so $x^{2} - 7x + 10 = 0$ and $x = 2$ or $x = 5$. The product is $10$. The sum is $7$ and the positive difference is $3$; $-10$ comes from a sign error in the constant term.`,
      },
      {
        question: r`The equation $\left(7^{x}\right)^{x} = 7^{3x} \cdot 7^{10}$ is true for exactly two real values of $x$. What do those two values add up to?`,
        options: [r`$3$`, r`$-10$`, r`$7$`, r`$-3$`],
        correctAnswer: 0,
        explanation: r`The left side is $7^{x^{2}}$ and the right side is $7^{3x+10}$, so $x^{2} - 3x - 10 = 0$, giving $x = 5$ and $x = -2$. They add to $3$. The product is $-10$, the positive difference is $7$, and $-3$ has the sign of the sum reversed.`,
      },
      {
        question: r`Two real numbers satisfy $6^{x^{2}} \cdot 6^{x} = 6^{12}$. What is their product?`,
        options: [r`$-1$`, r`$7$`, r`$-12$`, r`$12$`],
        correctAnswer: 2,
        explanation: r`Adding exponents on the left gives $x^{2} + x = 12$, so $(x + 4)(x - 3) = 0$ and the solutions are $-4$ and $3$. Their product is $-12$. The sum is $-1$ and the positive difference is $7$; $12$ ignores that one solution is negative.`,
      },
      {
        question: r`The equation $\frac{5^{x^{2}}}{5^{5x}} = 5^{6}$ has two real solutions. What is the greater of the two?`,
        options: [r`$6$`, r`$5$`, r`$7$`, r`$1$`],
        correctAnswer: 0,
        explanation: r`Subtracting exponents gives $x^{2} - 5x = 6$, so $(x - 6)(x + 1) = 0$ and the solutions are $6$ and $-1$. The greater one is $6$. The sum of the solutions is $5$ and their positive difference is $7$; $1$ comes from factoring with the signs reversed.`,
      },
      {
        question: r`Exactly two real numbers $x$ make $\left(11^{x}\right)^{x+8} = 11^{9}$ true. What is the sum of those two numbers?`,
        options: [r`$8$`, r`$-9$`, r`$-8$`, r`$10$`],
        correctAnswer: 2,
        explanation: r`Multiplying exponents gives $x^{2} + 8x = 9$, so $(x + 9)(x - 1) = 0$ and the solutions are $-9$ and $1$. Their sum is $-8$. The value $8$ has the wrong sign, $-9$ is the product (and one solution), and $10$ is the positive difference.`,
      },
    ],
  },
  [r`Powers of the same base are ADDED or SUBTRACTED, as in $5^{x+1} - 5^{x} = 100$.`]: {
    kind: 'calc',
    more: [
      {
        question: r`If $2^{x+3} - 2^{x} = 56$, what is the value of $2^{x+2}$?`,
        options: [r`$3$`, r`$8$`, r`$32$`, r`$16$`],
        correctAnswer: 2,
        explanation: r`Factor: $2^{x}(2^{3} - 1) = 7 \cdot 2^{x} = 56$, so $2^{x} = 8$. Then $2^{x+2} = 4 \cdot 8 = 32$. The value $8$ is $2^{x}$, $3$ is $x$, and $16$ is $2^{x+1}$, one power short.`,
      },
      {
        question: r`If $5^{x+1} + 5^{x} = 150$, what is the value of $5^{x-1}$?`,
        options: [r`$25$`, r`$5$`, r`$2$`, r`$125$`],
        correctAnswer: 1,
        explanation: r`Factor: $5^{x}(5 + 1) = 6 \cdot 5^{x} = 150$, so $5^{x} = 25$. Then $5^{x-1} = 25 \div 5 = 5$. The value $25$ is $5^{x}$, $2$ is $x$, and $125$ is $5^{x+1}$, which multiplies by $5$ instead of dividing.`,
      },
      {
        question: r`If $3^{x+2} - 3^{x+1} = 54$, what is the value of $x$?`,
        options: [r`$9$`, r`$27$`, r`$2$`, r`$6$`],
        correctAnswer: 2,
        explanation: r`Factor out $3^{x}$: $3^{x}(9 - 3) = 6 \cdot 3^{x} = 54$, so $3^{x} = 9$ and $x = 2$. The value $9$ is $3^{x}$, not $x$, and $27$ is $3^{x+1}$. The $6$ is only the number left in the parentheses after factoring.`,
      },
      {
        question: r`If $2^{x+4} + 2^{x+1} = 72$, what is the value of $2^{x+5}$?`,
        options: [r`$4$`, r`$128$`, r`$2$`, r`$64$`],
        correctAnswer: 1,
        explanation: r`Factor: $2^{x}(16 + 2) = 18 \cdot 2^{x} = 72$, so $2^{x} = 4$. Then $2^{x+5} = 32 \cdot 4 = 128$. The value $4$ is $2^{x}$ and $2$ is $x$; $64$ is $2^{x+4}$, one power short.`,
      },
      {
        question: r`If $10^{x+1} - 10^{x} = 9{,}000$, what is the value of $10^{x-2}$?`,
        options: [r`$1{,}000$`, r`$3$`, r`$100$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`Factor: $10^{x}(10 - 1) = 9 \cdot 10^{x} = 9{,}000$, so $10^{x} = 1{,}000$. Then $10^{x-2} = 1{,}000 \div 100 = 10$. The value $1{,}000$ is $10^{x}$, $3$ is $x$, and $100$ is $10^{x-1}$.`,
      },
      {
        question: r`If $6^{x+1} + 6^{x} = 252$, what is the value of $6^{x+1}$?`,
        options: [r`$36$`, r`$2$`, r`$1{,}296$`, r`$216$`],
        correctAnswer: 3,
        explanation: r`Factor: $6^{x}(6 + 1) = 7 \cdot 6^{x} = 252$, so $6^{x} = 36$. Then $6^{x+1} = 6 \cdot 36 = 216$. The value $36$ is $6^{x}$, $2$ is $x$, and $1{,}296$ is $6^{x+2}$, one power too many.`,
      },
    ],
  },
  [r`An expression with powers of one base in the top and bottom is said to have the same value "for any integer $n$"`]: {
    kind: 'calc',
    more: [
      {
        question: r`For every integer $n$, the expression $\frac{5^{n+1} - 5^{n}}{5^{n-1}}$ has the same value. What is that value?`,
        options: [r`$4$`, r`$20$`, r`$25$`, r`$24$`],
        correctAnswer: 1,
        explanation: r`The top is $5^{n}(5 - 1) = 4 \cdot 5^{n}$ and the bottom is $\frac{5^{n}}{5}$, so the value is $4 \cdot 5 = 20$. The value $4$ forgets the $5$ left over from the bottom. Dividing only the leading powers gives $5^{2} = 25$, and $24$ treats the second term as $1$.`,
      },
      {
        question: r`Whatever integer $n$ is substituted, the fraction $\frac{2^{n+4} + 2^{n+1}}{2^{n+2}}$ simplifies to one constant. What is that constant?`,
        options: [r`$18$`, r`$4$`, r`$72$`, r`$4.5$`],
        correctAnswer: 3,
        explanation: r`The top is $2^{n}(16 + 2) = 18 \cdot 2^{n}$ and the bottom is $4 \cdot 2^{n}$, so the value is $\frac{18}{4} = 4.5$. The value $18$ forgets the $4$ in the bottom and $72$ multiplies by it instead of dividing. Dividing the leading powers alone gives $2^{2} = 4$.`,
      },
      {
        question: r`For every integer $n$, $3^{n+3} - 3^{n+1} = k \cdot 3^{n}$, where $k$ is a constant. What is the value of $k$?`,
        options: [r`$24$`, r`$27$`, r`$9$`, r`$8$`],
        correctAnswer: 0,
        explanation: r`Factor out $3^{n}$: $3^{n}(3^{3} - 3^{1}) = 3^{n}(27 - 3) = 24 \cdot 3^{n}$, so $k = 24$. The value $27$ keeps only the leading power. Subtracting the exponents as if the powers were divided gives $3^{2} = 9$, and $8$ factors out $3^{n+1}$ instead of $3^{n}$.`,
      },
      {
        question: r`The expression $\frac{4^{n+2} - 4^{n}}{4^{n-1}}$ does not depend on the integer $n$. What is its value?`,
        options: [r`$15$`, r`$64$`, r`$3.75$`, r`$60$`],
        correctAnswer: 3,
        explanation: r`The top is $4^{n}(16 - 1) = 15 \cdot 4^{n}$ and the bottom is $\frac{4^{n}}{4}$, so the value is $15 \cdot 4 = 60$. The value $15$ forgets the $4$ from the bottom and $3.75$ divides by it instead of multiplying. Dividing the leading powers alone gives $4^{3} = 64$.`,
      },
      {
        question: r`The quotient $\frac{3^{n+1} + 3^{n}}{3^{n} - 3^{n-1}}$ takes a single fixed value for all integers $n$. Which of the following is it?`,
        options: [r`$2$`, r`$3$`, r`$6$`, r`$9$`],
        correctAnswer: 2,
        explanation: r`The top is $3^{n}(3 + 1) = 4 \cdot 3^{n}$. The bottom is $3^{n-1}(3 - 1) = 2 \cdot 3^{n-1}$. The ratio is $\frac{4}{2} \cdot 3 = 6$. The value $2$ forgets the factor of $3$ left from the powers, $3$ divides the leading powers alone, and $9$ divides the first power by the last.`,
      },
      {
        question: r`A value is computed as $\frac{10^{n+2} + 10^{n+1}}{10^{n-1}}$ and comes out the same for every integer $n$. What is it?`,
        options: [r`$1{,}100$`, r`$110$`, r`$1{,}000$`, r`$11$`],
        correctAnswer: 0,
        explanation: r`The top is $10^{n}(100 + 10) = 110 \cdot 10^{n}$ and the bottom is $\frac{10^{n}}{10}$, so the value is $110 \cdot 10 = 1{,}100$. The value $110$ forgets the $10$ from the bottom and $11$ divides by it instead. Dividing the leading powers alone gives $10^{3} = 1{,}000$.`,
      },
    ],
  },
  [r`A quantity is proportional to a rational power of another, and the input is multiplied by some factor`]: {
    kind: 'calc',
    more: [
      {
        question: r`The heat a certain animal loses per hour is proportional to $m^{2/3}$, where $m$ is its mass. If $m$ is multiplied by $729$, by what factor is the heat loss multiplied?`,
        options: [r`$19{,}683$`, r`$81$`, r`$9$`, r`$486$`],
        correctAnswer: 1,
        explanation: r`Put the exponent on the factor: $729^{2/3} = \left(\sqrt[3]{729}\right)^{2} = 9^{2} = 81$. Stopping after the cube root gives $9$. The inverted exponent gives $729^{3/2} = 27^{3} = 19{,}683$, and $486$ multiplies $729$ by $\frac{2}{3}$ instead of raising it to that power.`,
      },
      {
        question: r`The flow rate over a spillway is proportional to $h^{3/2}$, where $h$ is the water height above the crest. If $h$ is multiplied by $9$, by what factor is the flow rate multiplied?`,
        options: [r`$13.5$`, r`$3$`, r`$27$`, r`$81$`],
        correctAnswer: 2,
        explanation: r`The factor is $9^{3/2} = \left(\sqrt{9}\right)^{3} = 3^{3} = 27$. Stopping after the square root gives $3$. Multiplying $9$ by $\frac{3}{2}$ gives $13.5$, and $81$ squares the factor instead of using the exponent $\frac{3}{2}$.`,
      },
      {
        question: r`A quantity $E$ is proportional to $r^{5/2}$. If $r$ is multiplied by $4$, by what factor is $E$ multiplied?`,
        options: [r`$10$`, r`$32$`, r`$2$`, r`$1{,}024$`],
        correctAnswer: 1,
        explanation: r`The factor is $4^{5/2} = \left(\sqrt{4}\right)^{5} = 2^{5} = 32$. Stopping after the root gives $2$, and skipping the root gives $4^{5} = 1{,}024$. Multiplying $4$ by $\frac{5}{2}$ gives $10$, which treats the exponent as a coefficient.`,
      },
      {
        question: r`A quantity $y$ is proportional to $x^{2/3}$, with $x$ positive. If $y$ is to be multiplied by $25$, by what factor must $x$ be multiplied?`,
        options: [r`$5$`, r`$37.5$`, r`$625$`, r`$125$`],
        correctAnswer: 3,
        explanation: r`If $x$ is multiplied by $f$, then $y$ is multiplied by $f^{2/3}$. Setting $f^{2/3} = 25$ gives $f = 25^{3/2} = 5^{3} = 125$. Stopping at the square root gives $5$, squaring gives $625$, and $37.5$ multiplies $25$ by $\frac{3}{2}$.`,
      },
      {
        question: r`A rate $R$ is proportional to $M^{3/4}$. If $M$ is multiplied by $\frac{1}{81}$, by what factor is $R$ multiplied?`,
        options: [r`$\frac{1}{27}$`, r`$\frac{1}{3}$`, r`$\frac{1}{108}$`, r`$27$`],
        correctAnswer: 0,
        explanation: r`The factor is $\left(\frac{1}{81}\right)^{3/4}$: the fourth root of $\frac{1}{81}$ is $\frac{1}{3}$, and its cube is $\frac{1}{27}$. Stopping after the root gives $\frac{1}{3}$. The value $\frac{1}{108}$ divides by $81 \cdot \frac{4}{3}$, and $27$ makes $R$ grow when $M$ shrinks.`,
      },
      {
        question: r`The power needed to move a certain object through a fluid is proportional to $v^{4/3}$, where $v$ is its speed. If $v$ is multiplied by $8$, by what factor is the power multiplied?`,
        options: [r`$2$`, r`$4{,}096$`, r`$16$`, r`$\frac{32}{3}$`],
        correctAnswer: 2,
        explanation: r`The factor is $8^{4/3} = \left(\sqrt[3]{8}\right)^{4} = 2^{4} = 16$. Stopping after the cube root gives $2$, and skipping the root gives $8^{4} = 4{,}096$. The value $\frac{32}{3}$ multiplies $8$ by $\frac{4}{3}$ instead of raising it to that power.`,
      },
    ],
  },
  [r`A power model $P = kw^{3/2}$ with one known pair of values; asked for $P$ at a new $w$`]: {
    kind: 'calc',
    more: [
      {
        question: r`The energy $E$, in joules, stored in a certain spring-like device is modeled by $E = kd^{3/2}$, where $d$ is the compression in millimeters and $k$ is a constant. When $d = 9$, $E = 135$. What is $E$ when $d = 16$?`,
        options: [r`$5$`, r`$240$`, r`$320$`, r`$180$`],
        correctAnswer: 2,
        explanation: r`At $d = 9$, $9^{3/2} = 27$, so $k = \frac{135}{27} = 5$. At $d = 16$, $16^{3/2} = 64$, so $E = 5 \cdot 64 = 320$. The value $5$ is $k$ itself. Treating $E$ as directly proportional to $d$ gives $135 \cdot \frac{16}{9} = 240$, and using a plain square root gives $45 \cdot 4 = 180$.`,
      },
      {
        question: r`The drying time $T$, in minutes, of a coating is modeled by $T = kh^{3/2}$, where $h$ is its thickness in millimeters and $k$ is a constant. When $h = 4$, $T = 56$. What is $T$ when $h = 9$?`,
        options: [r`$7$`, r`$126$`, r`$84$`, r`$189$`],
        correctAnswer: 3,
        explanation: r`At $h = 4$, $4^{3/2} = 8$, so $k = \frac{56}{8} = 7$. At $h = 9$, $9^{3/2} = 27$, so $T = 7 \cdot 27 = 189$. The value $7$ is $k$ itself. Direct proportion gives $56 \cdot \frac{9}{4} = 126$, and a plain square root gives $28 \cdot 3 = 84$.`,
      },
      {
        question: r`The cost $C$, in dollars, of polishing a lens is modeled by $C = kr^{3/2}$, where $r$ is its radius in millimeters and $k$ is a constant. A lens with $r = 25$ costs $250$ dollars. What is $C$ for a lens with $r = 4$?`,
        options: [r`$2$`, r`$40$`, r`$100$`, r`$16$`],
        correctAnswer: 3,
        explanation: r`At $r = 25$, $25^{3/2} = 125$, so $k = \frac{250}{125} = 2$. At $r = 4$, $4^{3/2} = 8$, so $C = 2 \cdot 8 = 16$. The value $2$ is $k$ itself. Direct proportion gives $250 \cdot \frac{4}{25} = 40$, and a plain square root gives $50 \cdot 2 = 100$.`,
      },
      {
        question: r`The signal strength $S$ of a transmitter is modeled by $S = kp^{3/2}$, where $p$ is the power setting and $k$ is a constant. At $p = 100$, $S = 3{,}000$. What is $S$ at $p = 4$?`,
        options: [r`$24$`, r`$3$`, r`$120$`, r`$600$`],
        correctAnswer: 0,
        explanation: r`At $p = 100$, $100^{3/2} = 1{,}000$, so $k = 3$. At $p = 4$, $4^{3/2} = 8$, so $S = 3 \cdot 8 = 24$. The value $3$ is $k$ itself. Direct proportion gives $3{,}000 \cdot \frac{4}{100} = 120$, and a plain square root gives $300 \cdot 2 = 600$.`,
      },
      {
        question: r`A model gives the output $P$ of a pump as $P = kw^{3/2}$, where $w$ is a positive setting and $k$ is a constant. When $w = 9$, $P = 54$. At what value of $w$ is $P = 250$?`,
        options: [r`$25$`, r`$125$`, r`$2$`, r`$5$`],
        correctAnswer: 0,
        explanation: r`At $w = 9$, $9^{3/2} = 27$, so $k = 2$. Then $2w^{3/2} = 250$ gives $w^{3/2} = 125$, so $w^{1/2} = 5$ and $w = 25$. The value $125$ is $w^{3/2}$ and $5$ is $\sqrt{w}$, both stops along the way; $2$ is $k$ itself.`,
      },
      {
        question: r`The mass $M$, in grams, of a crystal is modeled by $M = kt^{3/2}$, where $t$ is the growing time in hours and $k$ is a constant. After $36$ hours, $M = 108$. What is $M$ after $16$ hours?`,
        options: [r`$0.5$`, r`$32$`, r`$48$`, r`$72$`],
        correctAnswer: 1,
        explanation: r`At $t = 36$, $36^{3/2} = 216$, so $k = \frac{108}{216} = 0.5$. At $t = 16$, $16^{3/2} = 64$, so $M = 0.5 \cdot 64 = 32$. The value $0.5$ is $k$ itself. Direct proportion gives $108 \cdot \frac{16}{36} = 48$, and a plain square root gives $18 \cdot 4 = 72$.`,
      },
    ],
  },
  [r`Solving leaves a NEGATIVE fractional exponent, such as $b^{-1/2} = \frac{4}{3}$`]: {
    kind: 'calc',
    more: [
      {
        question: r`If $b > 0$ and $b^{-1/2} = \frac{5}{2}$, which of the following is equal to $b$?`,
        options: [r`$\frac{4}{25}$`, r`$\frac{25}{4}$`, r`$\frac{2}{5}$`, r`$\frac{5}{2}$`],
        correctAnswer: 0,
        explanation: r`Take the reciprocal first: $b^{1/2} = \frac{2}{5}$. Squaring gives $b = \frac{4}{25}$. Ignoring the negative sign gives $\frac{25}{4}$. The value $\frac{2}{5}$ is $b^{1/2}$, a stop along the way, and $\frac{5}{2}$ is just the given $b^{-1/2}$.`,
      },
      {
        question: r`Given that $c > 0$ and $3c^{-1/2} = 12$, what is $c$?`,
        options: [r`$16$`, r`$\frac{1}{16}$`, r`$\frac{1}{4}$`, r`$4$`],
        correctAnswer: 1,
        explanation: r`Divide by $3$: $c^{-1/2} = 4$. Take the reciprocal: $c^{1/2} = \frac{1}{4}$, so $c = \frac{1}{16}$. Ignoring the negative sign gives $16$. The values $4$ and $\frac{1}{4}$ are $c^{-1/2}$ and $c^{1/2}$, the two stops along the way.`,
      },
      {
        question: r`The equation $x^{-2/3} = 9$ holds for some $x > 0$. What is $x$?`,
        options: [r`$\frac{1}{27}$`, r`$27$`, r`$\frac{1}{3}$`, r`$\frac{1}{9}$`],
        correctAnswer: 0,
        explanation: r`Take the reciprocal: $x^{2/3} = \frac{1}{9}$. Since $x$ is positive, $x^{1/3} = \frac{1}{3}$, so $x = \frac{1}{27}$. Ignoring the negative sign gives $27$. The values $\frac{1}{9}$ and $\frac{1}{3}$ are $x^{2/3}$ and $x^{1/3}$, stops along the way.`,
      },
      {
        question: r`If $y > 0$ and $10y^{-1/3} = 5$, what does $y$ equal?`,
        options: [r`$\frac{1}{8}$`, r`$8$`, r`$2$`, r`$\frac{1}{2}$`],
        correctAnswer: 1,
        explanation: r`Divide by $10$: $y^{-1/3} = \frac{1}{2}$. Take the reciprocal: $y^{1/3} = 2$, so $y = 2^{3} = 8$. Ignoring the negative sign gives $\frac{1}{8}$. The values $\frac{1}{2}$ and $2$ are $y^{-1/3}$ and $y^{1/3}$, the two stops along the way.`,
      },
      {
        question: r`The time $t$, in minutes, to finish a job with $n$ machines is modeled by $t = 40n^{-1/2}$. For what value of $n$ is $t = 8$?`,
        options: [r`$\frac{1}{25}$`, r`$5$`, r`$25$`, r`$\frac{1}{5}$`],
        correctAnswer: 2,
        explanation: r`Divide by $40$: $n^{-1/2} = \frac{1}{5}$. Take the reciprocal: $n^{1/2} = 5$, so $n = 25$. Ignoring the negative sign gives $\frac{1}{25}$. The values $\frac{1}{5}$ and $5$ are $n^{-1/2}$ and $n^{1/2}$, the two stops along the way.`,
      },
      {
        question: r`Solve $b^{-3/2} = 8$ for $b$, given that $b > 0$.`,
        options: [r`$\frac{1}{4}$`, r`$4$`, r`$\frac{1}{2}$`, r`$\frac{1}{8}$`],
        correctAnswer: 0,
        explanation: r`Take the reciprocal: $b^{3/2} = \frac{1}{8}$. The cube root gives $b^{1/2} = \frac{1}{2}$, and squaring gives $b = \frac{1}{4}$. Ignoring the negative sign gives $4$. The values $\frac{1}{8}$ and $\frac{1}{2}$ are $b^{3/2}$ and $b^{1/2}$, stops along the way.`,
      },
    ],
  },
  [r`A system of two equations with powers, such as $x^{3} = 5y$ and $y = 20x$, with $x$ and $y$ positive`]: {
    kind: 'calc',
    more: [
      {
        question: r`If $x > 0$, $y > 0$, $x^{3} = 2y$, and $y = 18x$, which of the following equals $y$?`,
        options: [r`$6$`, r`$36$`, r`$18$`, r`$108$`],
        correctAnswer: 3,
        explanation: r`Substitute: $x^{3} = 2(18x) = 36x$. Since $x$ is positive, divide by $x$: $x^{2} = 36$ and $x = 6$. Then $y = 18 \cdot 6 = 108$. The value $6$ is $x$, the other variable, and $36$ is $x^{2}$; $18$ is only the coefficient in $y = 18x$.`,
      },
      {
        question: r`The system $x^{3} = 7y$ and $y = 7x$ has one solution with $x > 0$ and $y > 0$. What is $x$ in that solution?`,
        options: [r`$49$`, r`$14$`, r`$343$`, r`$7$`],
        correctAnswer: 3,
        explanation: r`Substitute: $x^{3} = 7(7x) = 49x$. Since $x$ is positive, divide by $x$: $x^{2} = 49$ and $x = 7$. The value $49$ is $x^{2}$ (and also $y$), not $x$. The value $343$ is $x^{3}$, and $14$ adds the two sevens instead of multiplying them.`,
      },
      {
        question: r`Given $x > 0$ and $y > 0$ with $x^{3} = 4y$ and $y = 4x$, what is $x + y$ equal to?`,
        options: [r`$4$`, r`$20$`, r`$16$`, r`$64$`],
        correctAnswer: 1,
        explanation: r`Substitute: $x^{3} = 16x$. Since $x$ is positive, $x^{2} = 16$ and $x = 4$, so $y = 4 \cdot 4 = 16$ and $x + y = 20$. The values $4$ and $16$ are $x$ and $y$ on their own, and $64$ is their product (also $x^{3}$).`,
      },
      {
        question: r`A point $(x, y)$ with $x > 0$ lies on both the curve $y = 2x^{3}$ and the line $y = 50x$. What is its $y$-coordinate?`,
        options: [r`$250$`, r`$5$`, r`$25$`, r`$50$`],
        correctAnswer: 0,
        explanation: r`Set them equal: $2x^{3} = 50x$. Since $x$ is positive, divide by $2x$: $x^{2} = 25$ and $x = 5$. Then $y = 50 \cdot 5 = 250$. The value $5$ is the $x$-coordinate, the other variable, and $25$ is $x^{2}$; $50$ is only the slope of the line.`,
      },
      {
        question: r`Suppose $x > 0$ and $y > 0$, with $y^{2} = 27x$ and $y = 3x$. Solve the system for $x$.`,
        options: [r`$9$`, r`$81$`, r`$27$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`Substitute $y = 3x$: $9x^{2} = 27x$. Since $x$ is positive, divide by $9x$: $x = 3$. The value $9$ is $y$, the other variable, and $81$ is $y^{2}$. The value $27$ is only the coefficient in the first equation.`,
      },
      {
        question: r`When $x > 0$, $y > 0$, $x^{3} = 6y$, and $y = 24x$ all hold, what must $y$ be?`,
        options: [r`$288$`, r`$12$`, r`$144$`, r`$24$`],
        correctAnswer: 0,
        explanation: r`Substitute: $x^{3} = 6(24x) = 144x$. Since $x$ is positive, $x^{2} = 144$ and $x = 12$. Then $y = 24 \cdot 12 = 288$. The value $12$ is $x$, the other variable, and $144$ is $x^{2}$; $24$ is only the coefficient in $y = 24x$.`,
      },
    ],
  },
  [r`You solved a radical equation by squaring both sides and got two solutions. Why is checking not optional here?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Squaring both sides of $\sqrt{x + 6} = x$ leads to two candidate values of $x$. What is the sum of all real solutions of the ORIGINAL equation?`,
        options: [r`$1$`, r`$-2$`, r`$3$`, r`$-6$`],
        correctAnswer: 2,
        explanation: r`Squaring gives $x^{2} - x - 6 = 0$, so $x = 3$ or $x = -2$. Check: $\sqrt{9} = 3$ works, but $\sqrt{4} = 2$ is not $-2$, so $-2$ is extraneous and the sum is $3$. The value $1$ is the unchecked sum $3 + (-2)$, and $-6$ is the product of the candidates.`,
      },
      {
        question: r`The equation $\sqrt{3x + 1} = x - 3$ is solved by squaring both sides. Once each candidate is checked, what do the real solutions add up to?`,
        options: [r`$9$`, r`$1$`, r`$7$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`Squaring gives $3x + 1 = x^{2} - 6x + 9$, so $x^{2} - 9x + 8 = 0$ and $x = 8$ or $x = 1$. Check: at $x = 8$, $\sqrt{25} = 5 = 8 - 3$; at $x = 1$, $\sqrt{4} = 2$ but $1 - 3 = -2$. Only $8$ survives. The unchecked sum is $9$, $1$ is the extraneous value, and $7$ is the difference.`,
      },
      {
        question: r`A student squares both sides of $\sqrt{4x - 3} = x$, finds two candidates, and checks each in the original equation. What is the sum of the values that pass the check?`,
        options: [r`$3$`, r`$4$`, r`$1$`, r`$2$`],
        correctAnswer: 1,
        explanation: r`Squaring gives $x^{2} - 4x + 3 = 0$, so $x = 1$ or $x = 3$. Check: $\sqrt{1} = 1$ and $\sqrt{9} = 3$, so both pass and the sum is $4$. The values $3$ and $1$ each come from wrongly discarding one candidate; checking decides, not a guess. The value $2$ is their difference.`,
      },
      {
        question: r`Squaring both sides of $\sqrt{2x + 3} = x$ produces two candidate values. Which candidate does NOT satisfy the original equation?`,
        options: [r`$3$`, r`$2$`, r`$-1$`, r`$-3$`],
        correctAnswer: 2,
        explanation: r`Squaring gives $x^{2} - 2x - 3 = 0$, so $x = 3$ or $x = -1$. At $x = -1$ the left side is $\sqrt{1} = 1$ but the right side is $-1$; a principal square root is never negative, so $-1$ is extraneous. The value $3$ is the true solution ($\sqrt{9} = 3$), $2$ is the sum, and $-3$ is the product.`,
      },
      {
        question: r`What is the sum of all real solutions of $\sqrt{x + 12} + x = 0$?`,
        options: [r`$4$`, r`$-3$`, r`$1$`, r`$-12$`],
        correctAnswer: 1,
        explanation: r`Isolate the root: $\sqrt{x + 12} = -x$. Squaring gives $x^{2} - x - 12 = 0$, so $x = 4$ or $x = -3$. At $x = -3$, $\sqrt{9} = 3 = -(-3)$, which works; at $x = 4$, $\sqrt{16} = 4$ is not $-4$. The only solution is $-3$. The unchecked sum is $1$, and $-12$ is the product.`,
      },
      {
        question: r`A student solves $\sqrt{x - 1} = 3 - x$ by squaring both sides and reports that the solutions add up to $7$. What is the correct sum of the solutions of the original equation?`,
        options: [r`$7$`, r`$2$`, r`$5$`, r`$10$`],
        correctAnswer: 1,
        explanation: r`Squaring gives $x - 1 = 9 - 6x + x^{2}$, so $x^{2} - 7x + 10 = 0$ and $x = 2$ or $x = 5$. Check: at $x = 2$, $\sqrt{1} = 1 = 3 - 2$; at $x = 5$, $\sqrt{4} = 2$ but $3 - 5 = -2$. Only $2$ is a solution. The value $7$ is the unchecked sum, $5$ is extraneous, and $10$ is the product.`,
      },
    ],
  },
  [r`An equation with two square roots, where the question asks for the value of one of the RADICALS`]: {
    kind: 'calc',
    more: [
      {
        question: r`If $\sqrt{x + 32} + \sqrt{x} = 8$, what is the value of $\sqrt{x + 32}$?`,
        options: [r`$2$`, r`$4$`, r`$6$`, r`$36$`],
        correctAnswer: 2,
        explanation: r`Isolate and square: $x + 32 = 64 - 16\sqrt{x} + x$, so $\sqrt{x} = 2$ and $x = 4$. Then $\sqrt{x + 32} = \sqrt{36} = 6$. The value $2$ is $\sqrt{x}$, $4$ is $x$, and $36$ is the radicand $x + 32$, all stops along the way.`,
      },
      {
        question: r`If $\sqrt{x + 33} - \sqrt{x} = 3$, what is the value of $\sqrt{x + 33}$?`,
        options: [r`$4$`, r`$16$`, r`$49$`, r`$7$`],
        correctAnswer: 3,
        explanation: r`Write $\sqrt{x + 33} = 3 + \sqrt{x}$ and square: $x + 33 = 9 + 6\sqrt{x} + x$, so $\sqrt{x} = 4$ and $x = 16$. Then $\sqrt{x + 33} = \sqrt{49} = 7$. The value $4$ is $\sqrt{x}$, $16$ is $x$, and $49$ is the radicand.`,
      },
      {
        question: r`If $\sqrt{x + 40} + \sqrt{x} = 10$, what is the value of $\sqrt{x}$?`,
        options: [r`$7$`, r`$3$`, r`$9$`, r`$49$`],
        correctAnswer: 1,
        explanation: r`Isolate and square: $x + 40 = 100 - 20\sqrt{x} + x$, so $20\sqrt{x} = 60$ and $\sqrt{x} = 3$. The value $9$ is $x$ itself. The value $7$ is the other radical, $\sqrt{x + 40} = \sqrt{49}$, and $49$ is its radicand.`,
      },
      {
        question: r`If $\sqrt{x - 20} + \sqrt{x} = 10$, what is the value of $\sqrt{x - 20}$?`,
        options: [r`$4$`, r`$6$`, r`$36$`, r`$16$`],
        correctAnswer: 0,
        explanation: r`Isolate and square: $x - 20 = 100 - 20\sqrt{x} + x$, so $20\sqrt{x} = 120$, $\sqrt{x} = 6$ and $x = 36$. Then $\sqrt{x - 20} = \sqrt{16} = 4$. The value $6$ is $\sqrt{x}$, $36$ is $x$, and $16$ is the radicand $x - 20$.`,
      },
      {
        question: r`If $\sqrt{x + 39} - \sqrt{x} = 3$, what is the value of $\sqrt{x + 39}$?`,
        options: [r`$5$`, r`$25$`, r`$8$`, r`$64$`],
        correctAnswer: 2,
        explanation: r`Write $\sqrt{x + 39} = 3 + \sqrt{x}$ and square: $x + 39 = 9 + 6\sqrt{x} + x$, so $\sqrt{x} = 5$ and $x = 25$. Then $\sqrt{x + 39} = \sqrt{64} = 8$. The value $5$ is $\sqrt{x}$, $25$ is $x$, and $64$ is the radicand.`,
      },
      {
        question: r`If $\sqrt{x + 19} + \sqrt{x} = 19$, what is the value of $\sqrt{x + 19}$?`,
        options: [r`$9$`, r`$81$`, r`$10$`, r`$100$`],
        correctAnswer: 2,
        explanation: r`Isolate and square: $x + 19 = 361 - 38\sqrt{x} + x$, so $38\sqrt{x} = 342$, $\sqrt{x} = 9$ and $x = 81$. Then $\sqrt{x + 19} = \sqrt{100} = 10$. The value $9$ is $\sqrt{x}$, $81$ is $x$, and $100$ is the radicand $x + 19$.`,
      },
    ],
  },
  [r`A square-root model links two quantities; one is multiplied (doubled, tripled) and the question asks how many MORE of the other`]: {
    kind: 'calc',
    more: [
      {
        question: r`The speed $v$ of a wave, in meters per second, and the water depth $d$, in meters, are related by $v = 3\sqrt{d}$. At one location the wave speed is $12$ meters per second. At a second location the speed is twice as great. How many MORE meters deep is the water at the second location?`,
        options: [r`$64$`, r`$16$`, r`$32$`, r`$48$`],
        correctAnswer: 3,
        explanation: r`At the first location $\sqrt{d} = 4$, so $d = 16$. Doubling the speed gives $24 = 3\sqrt{d}$, so $\sqrt{d} = 8$ and $d = 64$. The difference is $64 - 16 = 48$. The value $64$ is the new depth itself, $16$ comes from doubling the depth ($32 - 16$), and $32$ is that doubled depth.`,
      },
      {
        question: r`The time $t$, in seconds, for an object to fall $d$ feet is modeled by $t = \frac{1}{4}\sqrt{d}$. One object falls for $2$ seconds. A second object falls for three times as long. How many MORE feet does the second object fall than the first?`,
        options: [r`$576$`, r`$128$`, r`$512$`, r`$192$`],
        correctAnswer: 2,
        explanation: r`For the first object $\sqrt{d} = 8$, so $d = 64$. For the second, $6 = \frac{1}{4}\sqrt{d}$ gives $\sqrt{d} = 24$ and $d = 576$. The difference is $576 - 64 = 512$. The value $576$ is the new distance itself. Tripling the distance gives $192$, and $128$ is $192 - 64$.`,
      },
      {
        question: r`The range $r$, in meters, of a sensor and its power $p$, in watts, are related by $r = 5\sqrt{p}$. One sensor has a range of $10$ meters. A second sensor has four times that range. How many MORE watts does the second sensor use than the first?`,
        options: [r`$64$`, r`$60$`, r`$12$`, r`$16$`],
        correctAnswer: 1,
        explanation: r`For the first sensor $\sqrt{p} = 2$, so $p = 4$. For the second, $40 = 5\sqrt{p}$ gives $\sqrt{p} = 8$ and $p = 64$. The difference is $64 - 4 = 60$. The value $64$ is the new power itself. Multiplying the power by $4$ gives $16$, and $12$ is $16 - 4$.`,
      },
      {
        question: r`Weekly revenue $R$, in thousands of dollars, and advertising spending $a$, in thousands of dollars, are related by $R = 6\sqrt{a}$. A store spends $25$ thousand dollars on advertising, then quadruples that spending. How many MORE thousands of dollars of revenue does the model predict?`,
        options: [r`$60$`, r`$90$`, r`$120$`, r`$30$`],
        correctAnswer: 3,
        explanation: r`At $a = 25$, $R = 6 \cdot 5 = 30$. At $a = 100$, $R = 6 \cdot 10 = 60$, so the increase is $60 - 30 = 30$. The quantity under the root grew by $4$, so $R$ only doubled. The value $60$ is the new revenue itself; quadrupling the revenue gives $120$, and $90$ is $120 - 30$.`,
      },
      {
        question: r`The speed $v$ of a cart at the bottom of a ramp, in feet per second, and the ramp's length $L$, in feet, are related by $v = \sqrt{20L}$. On one ramp the cart reaches $10$ feet per second. On a second ramp it reaches double that speed. How many MORE feet long is the second ramp?`,
        options: [r`$20$`, r`$15$`, r`$5$`, r`$10$`],
        correctAnswer: 1,
        explanation: r`On the first ramp $100 = 20L$, so $L = 5$. On the second, $20^{2} = 400 = 20L$, so $L = 20$. The difference is $20 - 5 = 15$. The value $20$ is the new length itself. Doubling the length gives $10$, and $5$ is $10 - 5$.`,
      },
      {
        question: r`The time $t$, in minutes, to drain a tank filled to a height of $h$ meters is modeled by $t = 6\sqrt{h}$. A tank takes $18$ minutes to drain. A second fill takes half that time to drain. How many FEWER meters high is the second fill than the first?`,
        options: [r`$2.25$`, r`$4.5$`, r`$1.5$`, r`$6.75$`],
        correctAnswer: 3,
        explanation: r`For the first fill $\sqrt{h} = 3$, so $h = 9$. For the second, $9 = 6\sqrt{h}$ gives $\sqrt{h} = 1.5$ and $h = 2.25$. The difference is $9 - 2.25 = 6.75$. The value $2.25$ is the new height itself, $1.5$ is $\sqrt{h}$, and $4.5$ comes from halving the height instead of quartering it.`,
      },
    ],
  },
}
