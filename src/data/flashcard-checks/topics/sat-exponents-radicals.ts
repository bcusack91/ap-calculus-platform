import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-exponents-radicals`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What are the five key exponent rules?`]: {
    question: r`For $x \neq 0$, the expression $\frac{x^{7} \cdot x^{-2}}{(x^{2})^{3}}$ can be written as $x^{k}$. What is the value of $k$?`,
    options: [r`$0$`, r`$1$`, r`$-1$`, r`$-20$`],
    correctAnswer: 2,
    explanation: r`The top is $x^{7 + (-2)} = x^{5}$ and the bottom is $x^{2 \cdot 3} = x^{6}$, so the quotient is $x^{5 - 6} = x^{-1}$. Getting $0$ adds $2 + 3$ in the power of a power, $1$ subtracts in the wrong order, and $-20$ multiplies $7$ by $-2$ where the exponents should be added.`,
  },
  [r`How do you convert between radical and exponential notation?`]: {
    question: r`For $y > 0$, the radical $\sqrt[5]{y^{3}}$ is rewritten with a fractional exponent. Which power of $y$ is it?`,
    options: [r`$y^{3/5}$`, r`$y^{5/3}$`, r`$y^{15}$`, r`$y^{2}$`],
    correctAnswer: 0,
    explanation: r`The index of the radical is the denominator and the power inside is the numerator, so $\sqrt[5]{y^{3}} = y^{3/5}$. The answer $y^{5/3}$ swaps the index and the power, $y^{15}$ multiplies them, and $y^{2}$ subtracts them.`,
  },
  [r`What does $x^{-3}$ equal?`]: {
    question: r`A recipe scales an amount by the factor $5 \cdot 2^{-3}$. What is the value of this factor?`,
    options: [r`$-40$`, r`$-\frac{5}{8}$`, r`$-30$`, r`$\frac{5}{8}$`],
    correctAnswer: 3,
    explanation: r`A negative exponent is a reciprocal, so $2^{-3} = \frac{1}{8}$ and the factor is $\frac{5}{8}$. The value $-40$ treats $2^{-3}$ as $-8$, $-\frac{5}{8}$ takes the reciprocal but also attaches a negative sign, and $-30$ multiplies $2$ by $-3$.`,
  },
  [r`How do you solve $4^x = 8$ using same-base method?`]: {
    question: r`A student rewrites both sides of $8^{x} = 32$ as powers of $2$. What value of $x$ does the student find?`,
    options: [r`$\frac{3}{5}$`, r`$\frac{5}{3}$`, r`$4$`, r`$2$`],
    correctAnswer: 1,
    explanation: r`Since $8 = 2^{3}$ and $32 = 2^{5}$, the equation is $2^{3x} = 2^{5}$, so $3x = 5$ and $x = \frac{5}{3}$. The value $\frac{3}{5}$ divides the exponents the wrong way round, $4$ divides $32$ by $8$, and $2$ subtracts the exponents $5 - 3$.`,
  },
  [r`How do you rationalize the denominator of $\frac{5}{\sqrt{3}}$?`]: {
    question: r`Which of the following is equal to $\frac{12}{\sqrt{6}}$ and has no radical in the denominator?`,
    options: [r`$12\sqrt{6}$`, r`$2\sqrt{6}$`, r`$\frac{\sqrt{6}}{2}$`, r`$72\sqrt{6}$`],
    correctAnswer: 1,
    explanation: r`Multiplying top and bottom by $\sqrt{6}$ gives $\frac{12\sqrt{6}}{6} = 2\sqrt{6}$. The answer $12\sqrt{6}$ multiplies the top only and forgets the $6$ now in the denominator, $\frac{\sqrt{6}}{2}$ is the reciprocal of the correct value, and $72\sqrt{6}$ multiplies by the $6$ where it should divide.`,
  },
  [r`What is $\sqrt{a} \cdot \sqrt{b}$ equal to?`]: {
    question: r`A rectangle has a length of $\sqrt{3}$ meters and a width of $\sqrt{12}$ meters. What is its area, in square meters?`,
    options: [r`$36$`, r`$\sqrt{15}$`, r`$18$`, r`$6$`],
    correctAnswer: 3,
    explanation: r`The product of square roots is the square root of the product: $\sqrt{3} \cdot \sqrt{12} = \sqrt{36} = 6$. The value $36$ multiplies the radicands and forgets the root, $\sqrt{15}$ adds the radicands, and $18$ halves $36$ where a square root is needed.`,
  },
  [r`Simplify $(x^2y^3)^4$.`]: {
    question: r`A square has a side length of $a^{3}b^{5}$, where $a$ and $b$ are positive. Which expression gives the area of the square?`,
    options: [r`$a^{6}b^{10}$`, r`$a^{5}b^{7}$`, r`$a^{9}b^{25}$`, r`$a^{6}b^{5}$`],
    correctAnswer: 0,
    explanation: r`The area is $(a^{3}b^{5})^{2}$, and the outside exponent multiplies each inside exponent: $a^{6}b^{10}$. The answer $a^{5}b^{7}$ adds $2$ to each exponent, $a^{9}b^{25}$ squares the exponents themselves, and $a^{6}b^{5}$ applies the square to the first factor only.`,
  },
  [r`How do you evaluate a fraction raised to a negative exponent, such as $\left(\frac{2}{5}\right)^{-3}$?`]: {
    question: r`What is the value of $\left(\frac{3}{4}\right)^{-2}$?`,
    options: [r`$\frac{9}{16}$`, r`$-\frac{9}{16}$`, r`$\frac{16}{9}$`, r`$-\frac{3}{2}$`],
    correctAnswer: 2,
    explanation: r`Flip the fraction and make the exponent positive: $\left(\frac{4}{3}\right)^{2} = \frac{16}{9}$. The value $\frac{9}{16}$ squares without flipping, $-\frac{9}{16}$ reads the negative exponent as a negative sign, and $-\frac{3}{2}$ multiplies the fraction by $-2$.`,
  },
  [r`Does an exponent distribute over a sum? What is $(x + y)^{2}$?`]: {
    question: r`Two numbers $x$ and $y$ have a sum of $7$ and a product of $10$. What is the value of $x^{2} + y^{2}$?`,
    options: [r`$49$`, r`$69$`, r`$39$`, r`$29$`],
    correctAnswer: 3,
    explanation: r`Since $(x + y)^{2} = x^{2} + 2xy + y^{2}$, we get $49 = x^{2} + y^{2} + 20$, so $x^{2} + y^{2} = 29$. The value $49$ assumes the square distributes over the sum, $69$ adds the $2xy$ term where it should be subtracted, and $39$ uses $xy$ in place of $2xy$.`,
  },
  [r`What is the difference between $(-3)^{2}$ and $-3^{2}$?`]: {
    question: r`What is the value of $-5^{2} + (-2)^{3}$?`,
    options: [r`$-33$`, r`$17$`, r`$33$`, r`$-17$`],
    correctAnswer: 0,
    explanation: r`In $-5^{2}$ the exponent applies to $5$ only, giving $-25$, and an odd power of a negative base stays negative, so $(-2)^{3} = -8$; the total is $-33$. The value $17$ reads $-5^{2}$ as $25$, $33$ makes both terms positive, and $-17$ makes $(-2)^{3}$ positive.`,
  },
  [r`Powers of the same base are ADDED, as in $2^{x+2} + 2^{x}$. How do you combine them?`]: {
    question: r`If $5^{x+1} + 5^{x} = 150$, what is the value of $5^{x-1}$?`,
    options: [r`$2$`, r`$5$`, r`$25$`, r`$125$`],
    correctAnswer: 1,
    explanation: r`Factoring gives $5^{x}(5 + 1) = 150$, so $5^{x} = 25$ and $5^{x-1} = \frac{25}{5} = 5$. The value $25$ is $5^{x}$ and $2$ is $x$, neither of which is what is asked, and $125$ is $5^{x+1}$, which multiplies by $5$ where it should divide.`,
  },
  [r`How do you simplify a quotient such as $\frac{5^{n+1} - 5^{n}}{5^{n-1}}$ that should not depend on $n$?`]: {
    question: r`For every integer $n$, the expression $\frac{3^{n+2} + 3^{n}}{3^{n-1}}$ has the same value. What is that value?`,
    options: [r`$10$`, r`$27$`, r`$30$`, r`$90$`],
    correctAnswer: 2,
    explanation: r`The top factors as $3^{n}(9 + 1) = 10 \cdot 3^{n}$ and the bottom is $\frac{3^{n}}{3}$, so the value is $10 \cdot 3 = 30$. The value $10$ forgets the $3$ that comes from the bottom, $27$ divides only the first term of the top, and $90$ treats the bottom as $\frac{3^{n}}{9}$.`,
  },
  [r`What is $8^{2/3}$?`]: {
    question: r`What is the value of $81^{3/4}$?`,
    options: [r`$27$`, r`$3$`, r`$108$`, r`$9$`],
    correctAnswer: 0,
    explanation: r`The denominator is the root and the numerator is the power: $\sqrt[4]{81} = 3$ and $3^{3} = 27$. The value $3$ stops after the fourth root, $9$ takes a square root where a fourth root is needed, and $108$ multiplies $81$ by $\frac{4}{3}$.`,
  },
  [r`How do you simplify $\sqrt{50}$?`]: {
    question: r`A square garden has an area of $72$ square feet. What is the length of one side, in feet, in simplest radical form?`,
    options: [r`$2\sqrt{6}$`, r`$36\sqrt{2}$`, r`$6\sqrt{12}$`, r`$6\sqrt{2}$`],
    correctAnswer: 3,
    explanation: r`The side is $\sqrt{72} = \sqrt{36 \cdot 2} = 6\sqrt{2}$. The answer $36\sqrt{2}$ pulls out $36$ without taking its root, $6\sqrt{12}$ splits $72$ as $6 \cdot 12$ and moves the $6$ outside unchanged, and $2\sqrt{6}$ swaps the two numbers.`,
  },
  [r`How do you rationalize a denominator with two terms, such as $\frac{2}{3 + \sqrt{2}}$?`]: {
    question: r`Which of the following is equal to $\frac{10}{4 + \sqrt{6}}$?`,
    options: [r`$40 - 10\sqrt{6}$`, r`$4 + \sqrt{6}$`, r`$4 - \sqrt{6}$`, r`$40 - \sqrt{6}$`],
    correctAnswer: 2,
    explanation: r`Multiply top and bottom by the conjugate $4 - \sqrt{6}$: the bottom becomes $16 - 6 = 10$, and $\frac{10(4 - \sqrt{6})}{10} = 4 - \sqrt{6}$. The answer $40 - 10\sqrt{6}$ forgets the new denominator, $4 + \sqrt{6}$ is the original denominator and not the conjugate, and $40 - \sqrt{6}$ divides only the last term of the top by $10$.`,
  },
  [r`How do you write $\frac{1}{\sqrt{x}}$ and $x\sqrt{x}$ as single powers of $x$?`]: {
    question: r`For $x > 0$, the quotient $\frac{\sqrt{x}}{x^{2}}$ can be written as a single power of $x$. Which power is it?`,
    options: [r`$x^{3/2}$`, r`$x^{-3/2}$`, r`$x^{5/2}$`, r`$x^{1/4}$`],
    correctAnswer: 1,
    explanation: r`Write the radical as $x^{1/2}$ and subtract exponents for a quotient: $x^{1/2 - 2} = x^{-3/2}$. The answer $x^{3/2}$ subtracts in the wrong order, $x^{5/2}$ adds the exponents as if multiplying, and $x^{1/4}$ divides one exponent by the other.`,
  },
  [r`How do you apply a fractional exponent to a term with a coefficient, such as $(32x^{10})^{2/5}$?`]: {
    question: r`A student applies the outer exponent to each factor of $(16x^{12})^{3/4}$, where $x > 0$. What is the simplified result?`,
    options: [r`$16x^{9}$`, r`$12x^{9}$`, r`$8x^{16}$`, r`$8x^{9}$`],
    correctAnswer: 3,
    explanation: r`The exponent applies to the coefficient and to the variable: $16^{3/4} = 2^{3} = 8$ and $(x^{12})^{3/4} = x^{9}$. The answer $16x^{9}$ leaves the coefficient untouched, $12x^{9}$ multiplies $16$ by $\frac{3}{4}$, and $8x^{16}$ multiplies the exponent $12$ by $\frac{4}{3}$.`,
  },
  [r`How do you simplify a cube root with variables, such as $\sqrt[3]{40a^{5}}$?`]: {
    question: r`With every perfect cube pulled out of the radical, what does $\sqrt[3]{24a^{7}}$ become?`,
    options: [r`$2a^{2}\sqrt[3]{3a}$`, r`$2a^{3}\sqrt[3]{3a}$`, r`$8a^{2}\sqrt[3]{3a}$`, r`$2a^{2}\sqrt[3]{6a}$`],
    correctAnswer: 0,
    explanation: r`Pull out perfect cubes: $24 = 8 \cdot 3$ and $a^{7} = a^{6} \cdot a$, so the result is $2a^{2}\sqrt[3]{3a}$. Taking out $a^{3}$ halves the exponent $6$ as for a square root, taking out $8$ forgets to take its cube root, and $2a^{2}\sqrt[3]{6a}$ splits $24$ as $4 \cdot 6$ and takes a square root of $4$.`,
  },
  [r`How do you simplify a radical inside a radical, such as $\sqrt{3\sqrt[3]{3}}$?`]: {
    question: r`For $x > 0$, working from the inside out, what single power of $x$ equals $\sqrt[3]{x\sqrt{x}}$?`,
    options: [r`$x^{1/6}$`, r`$x^{3/2}$`, r`$x^{1/2}$`, r`$x^{9/2}$`],
    correctAnswer: 2,
    explanation: r`Inside, $x \cdot x^{1/2} = x^{3/2}$, and the cube root divides the exponent by $3$: $x^{1/2}$. The answer $x^{1/6}$ leaves out the factor of $x$ in front of the inner root, $x^{3/2}$ stops before the cube root, and $x^{9/2}$ multiplies by $3$ where it should divide.`,
  },
  [r`You reach $y^{-1/2} = 3$ while solving. What is $y$?`]: {
    question: r`While solving a problem, a student reaches the line $w^{-1/2} = 5$, where $w > 0$. What number is $w$?`,
    options: [r`$25$`, r`$0.04$`, r`$-25$`, r`$0.2$`],
    correctAnswer: 1,
    explanation: r`The negative exponent is a reciprocal, so $w^{1/2} = \frac{1}{5}$, and squaring gives $w = \frac{1}{25} = 0.04$. The value $25$ ignores the negative sign in the exponent, $-25$ turns it into a negative number, and $0.2$ takes the reciprocal but never squares.`,
  },
  [r`What are the two requirements for a number written in scientific notation, $a \times 10^{n}$?`]: {
    question: r`Which of the following shows $0.0048$ written correctly in scientific notation?`,
    options: [r`$4.8 \times 10^{-3}$`, r`$48 \times 10^{-4}$`, r`$4.8 \times 10^{3}$`, r`$0.48 \times 10^{-2}$`],
    correctAnswer: 0,
    explanation: r`The front number must be at least $1$ and less than $10$, and a small number needs a negative exponent: $4.8 \times 10^{-3}$. The forms with $48$ and $0.48$ have the right value but a front number outside that range, and $4.8 \times 10^{3}$ is $4{,}800$.`,
  },
  [r`How do you multiply or divide two numbers in scientific notation?`]: {
    question: r`A printer makes $5 \times 10^{4}$ labels per hour, and each label uses $6 \times 10^{-7}$ liters of ink. How many liters of ink does the printer use per hour?`,
    options: [r`$3 \times 10^{-4}$`, r`$3 \times 10^{-27}$`, r`$1.1 \times 10^{-2}$`, r`$3 \times 10^{-2}$`],
    correctAnswer: 3,
    explanation: r`Multiply the front numbers and add the exponents: $30 \times 10^{-3}$, and moving the decimal one place left raises the exponent to give $3 \times 10^{-2}$. The answer $3 \times 10^{-4}$ lowers the exponent in that last step, $3 \times 10^{-27}$ multiplies the exponents, and $1.1 \times 10^{-2}$ adds the front numbers.`,
  },
  [r`How do you add or subtract numbers in scientific notation?`]: {
    question: r`One town has $6.2 \times 10^{5}$ residents and a nearby town has $3 \times 10^{4}$ residents. What is the total number of residents in the two towns?`,
    options: [r`$9.2 \times 10^{5}$`, r`$6.5 \times 10^{5}$`, r`$9.2 \times 10^{9}$`, r`$6.23 \times 10^{5}$`],
    correctAnswer: 1,
    explanation: r`Match the exponents first: $3 \times 10^{4} = 0.3 \times 10^{5}$, so the total is $6.5 \times 10^{5}$. The answer $9.2 \times 10^{5}$ adds $6.2 + 3$ without matching the powers, $9.2 \times 10^{9}$ also adds the exponents, and $6.23 \times 10^{5}$ shifts the decimal two places where one is needed.`,
  },
  [r`A scientific-notation question gives a rate per hour and asks for the rate per second (or gives grams and asks about kilograms). What comes first?`]: {
    question: r`A pump moves $7.2 \times 10^{6}$ liters of water per hour at a steady rate. There are $60$ minutes in an hour and $60$ seconds in a minute. How many liters does it move per second?`,
    options: [r`$1.2 \times 10^{5}$`, r`$2 \times 10^{9}$`, r`$2 \times 10^{3}$`, r`$2.6 \times 10^{10}$`],
    correctAnswer: 2,
    explanation: r`One hour is $3.6 \times 10^{3}$ seconds, and $\frac{7.2 \times 10^{6}}{3.6 \times 10^{3}} = 2 \times 10^{3}$. The answer $1.2 \times 10^{5}$ is the rate per minute, $2 \times 10^{9}$ adds the exponents where they should be subtracted, and $2.6 \times 10^{10}$ multiplies by the number of seconds.`,
  },
  [r`How do you solve an exponential equation whose base is a fraction, such as $\left(\frac{1}{2}\right)^{x} = 4^{x-3}$?`]: {
    question: r`What value of $x$ satisfies $\left(\frac{1}{4}\right)^{x} = 8^{x-5}$?`,
    options: [r`$3$`, r`$15$`, r`$1$`, r`$-3$`],
    correctAnswer: 0,
    explanation: r`With base $2$: $\frac{1}{4} = 2^{-2}$ and $8 = 2^{3}$, so $-2x = 3x - 15$ and $x = 3$. The value $15$ writes $\frac{1}{4}$ as $2^{2}$ with no negative sign, $1$ does not multiply the $-5$ by $3$, and $-3$ is a sign slip in the last step.`,
  },
  [r`If $2^{a} = 5$, how do you find $2^{3a}$ or $2^{a+3}$ without finding $a$?`]: {
    question: r`If $3^{k} = 4$, what is the value of $3^{2k+1}$?`,
    options: [r`$24$`, r`$19$`, r`$9$`, r`$48$`],
    correctAnswer: 3,
    explanation: r`Split the exponent: $3^{2k+1} = (3^{k})^{2} \cdot 3 = 16 \cdot 3 = 48$. The value $24$ doubles $4$ where it should be squared, $19$ adds the $3$ where it should multiply, and $9$ computes $2 \cdot 4 + 1$ as if the exponent rules applied to the value itself.`,
  },
  [r`Both sides of an equation are powers of the same base, but an exponent contains $x^{2}$, as in $3^{x^{2}} \cdot 3^{5} = (3^{x})^{6}$. What do you do?`]: {
    question: r`The equation $\frac{2^{x^{2}}}{2^{8}} = (2^{x})^{2}$ has two solutions. What is the sum of the two solutions?`,
    options: [r`$4$`, r`$2$`, r`$-8$`, r`$6$`],
    correctAnswer: 1,
    explanation: r`Setting exponents equal gives $x^{2} - 8 = 2x$, so $x^{2} - 2x - 8 = 0$ and $x = 4$ or $x = -2$; the sum is $2$. The value $4$ is one solution alone, $-8$ is the product of the solutions, and $6$ is the distance between them.`,
  },
  [r`What are the growth factor and the decay factor for a percent change each period?`]: {
    question: r`A club has $400$ members, and the membership falls by $25\%$ each year. How many members does the club have after $2$ years?`,
    options: [r`$200$`, r`$25$`, r`$225$`, r`$625$`],
    correctAnswer: 2,
    explanation: r`A $25\%$ loss is a factor of $0.75$ each year, so $400(0.75)^{2} = 400 \cdot \frac{9}{16} = 225$. The value $200$ subtracts $100$ members twice as if the loss were linear, $25$ uses $0.25$ as the factor, and $625$ uses the growth factor $1.25$.`,
  },
  [r`A quantity doubles every $k$ hours, or has a half-life of $k$ years. How do you find the amount after time $t$?`]: {
    question: r`A medicine has a half-life of $6$ hours in the body. If $240$ milligrams are present now, how many milligrams remain after $18$ hours?`,
    options: [r`$80$`, r`$40$`, r`$120$`, r`$30$`],
    correctAnswer: 3,
    explanation: r`There are $18 \div 6 = 3$ half-lives, so the amount is $240\left(\frac{1}{2}\right)^{3} = 30$. The value $80$ divides by the number of half-lives, $40$ divides by the half-life of $6$, and $120$ halves the amount only once.`,
  },
  [r`What are the four steps for solving a radical equation such as $\sqrt{x + 3} = x - 3$?`]: {
    question: r`Which of the following gives every solution of $\sqrt{2x + 1} + 1 = x$?`,
    options: [r`$4$ only`, r`$0$ only`, r`$0$ and $4$`, r`$-4$ and $0$`],
    correctAnswer: 0,
    explanation: r`Isolate the radical, $\sqrt{2x + 1} = x - 1$, then square: $2x + 1 = x^{2} - 2x + 1$, so $x = 0$ or $x = 4$. Checking in the original, $x = 4$ gives $3 + 1 = 4$, but $x = 0$ gives $2 = 0$, so $0$ is extraneous. Keeping both skips the check, and $-4$ comes from a sign slip when factoring $x^{2} - 4x$.`,
  },
  [r`Why can squaring both sides of an equation create an extraneous solution?`]: {
    question: r`Squaring both sides of $\sqrt{x + 6} = -x$ leads to the candidates $x = 3$ and $x = -2$. Which statement about the original equation is correct?`,
    options: [r`Only $x = 3$ is a solution, since a solution cannot be negative.`, r`Both are solutions, since each one satisfies the squared equation.`, r`Only $x = -2$ is a solution, since $x = 3$ makes the right side $-3$.`, r`Neither is a solution, since a square root cannot equal $-x$.`],
    correctAnswer: 2,
    explanation: r`At $x = 3$ the left side is $\sqrt{9} = 3$ and the right side is $-3$: the sides are opposites, which squaring hides, so $3$ is extraneous. At $x = -2$ both sides equal $2$. The test is the sign of the other SIDE, not the sign of $x$, so rejecting $-2$ is wrong, and passing the squared equation is not enough.`,
  },
  [r`How do you solve an equation with two square roots, such as $\sqrt{x + 7} - \sqrt{x} = 1$?`]: {
    question: r`What value of $x$ satisfies $\sqrt{x + 16} - \sqrt{x} = 2$?`,
    options: [r`$3$`, r`$9$`, r`$36$`, r`$25$`],
    correctAnswer: 1,
    explanation: r`Write $\sqrt{x + 16} = 2 + \sqrt{x}$ and square: $x + 16 = 4 + 4\sqrt{x} + x$, so $\sqrt{x} = 3$ and $x = 9$. The value $3$ is $\sqrt{x}$, $36$ uses a middle term of $2\sqrt{x}$ where $4\sqrt{x}$ is correct, and $25$ is the value of $x + 16$.`,
  },
  [r`Do you need to check for extraneous solutions after cubing both sides of a cube-root equation?`]: {
    question: r`Which of the following describes the solutions of $\sqrt[3]{x - 5} = -2$?`,
    options: [r`$x = -3$ only`, r`$x = 13$ only`, r`$x = -1$ only`, r`No real solution`],
    correctAnswer: 0,
    explanation: r`Cubing keeps the sign: $x - 5 = (-2)^{3} = -8$, so $x = -3$, and no check is needed. Saying there is no solution applies the square-root rule to a cube root, which CAN be negative. The value $13$ cubes $-2$ to get $8$, and $-1$ multiplies $-2$ by $3$.`,
  },
  [r`In a square-root model such as $t = \frac{1}{4}\sqrt{d}$, what happens to $d$ when $t$ is doubled?`]: {
    question: r`From a height of $h$ meters, the distance to the horizon is modeled by $D = 4\sqrt{h}$ kilometers. An observer who can see $12$ kilometers climbs until the distance is $24$ kilometers. How many meters higher is the observer?`,
    options: [r`$36$`, r`$9$`, r`$18$`, r`$27$`],
    correctAnswer: 3,
    explanation: r`Solving for $h$ gives $h = \frac{D^{2}}{16}$: the heights are $\frac{144}{16} = 9$ and $\frac{576}{16} = 36$, so the climb is $27$ meters. The value $36$ is the new height, not the increase. The value $9$ doubles the height to $18$ and subtracts, and $18$ is that doubled height; doubling $D$ multiplies $h$ by $4$.`,
  },
  [r`Can you add $\sqrt{2} + \sqrt{8}$ by adding under one radical?`]: {
    question: r`Which of the following is equal to $\sqrt{12} + \sqrt{27}$?`,
    options: [r`$\sqrt{39}$`, r`$5\sqrt{3}$`, r`$13\sqrt{3}$`, r`$5\sqrt{6}$`],
    correctAnswer: 1,
    explanation: r`Simplify each radical first: $2\sqrt{3} + 3\sqrt{3} = 5\sqrt{3}$. The answer $\sqrt{39}$ adds under one radical, $13\sqrt{3}$ pulls out $4$ and $9$ without taking their roots, and $5\sqrt{6}$ adds the radicands $3 + 3$ when combining like radicals.`,
  },
  [r`What happens when you multiply conjugates, such as $(3 + \sqrt{5})(3 - \sqrt{5})$?`]: {
    question: r`A rectangle has side lengths of $6 + \sqrt{11}$ and $6 - \sqrt{11}$ centimeters. What is its area, in square centimeters?`,
    options: [r`$47$`, r`$12$`, r`$25$`, r`$36$`],
    correctAnswer: 2,
    explanation: r`The sides are conjugates, so the product is $6^{2} - (\sqrt{11})^{2} = 36 - 11 = 25$. The value $47$ adds $11$ where it should be subtracted, $12$ adds the two side lengths, and $36$ drops the radical part altogether.`,
  },
  [r`How do you square a binomial that contains a radical, such as $(2\sqrt{3} + 1)^{2}$?`]: {
    question: r`The expression $(3\sqrt{2} - 1)^{2}$ can be written as $a + b\sqrt{2}$, where $a$ and $b$ are integers. What is the value of $b$?`,
    options: [r`$-6$`, r`$0$`, r`$-3$`, r`$6$`],
    correctAnswer: 0,
    explanation: r`Expanding gives $(3\sqrt{2})^{2} - 2(3\sqrt{2})(1) + 1 = 19 - 6\sqrt{2}$, so $b = -6$. A value of $0$ squares each term alone and drops the middle term, $-3$ forgets to double the middle term, and $6$ loses its negative sign.`,
  },
  [r`A quantity follows a power model $E = ks^{3/2}$. You know one pair of values. How do you find $E$ for a new $s$?`]: {
    question: r`The mass $M$, in grams, of a crystal with a width of $w$ millimeters is modeled by $M = kw^{3/2}$, where $k$ is a constant. A crystal $9$ millimeters wide has a mass of $54$ grams. What is the mass, in grams, of a crystal $25$ millimeters wide?`,
    options: [r`$150$`, r`$250$`, r`$75$`, r`$2$`],
    correctAnswer: 1,
    explanation: r`Since $9^{3/2} = 27$, $k = \frac{54}{27} = 2$; then $25^{3/2} = 125$ and $M = 2 \cdot 125 = 250$. The value $150$ scales $54$ by $\frac{25}{9}$ as a simple proportion, $75$ multiplies $25$ by $\frac{3}{2}$ where a power is needed, and $2$ is the constant $k$.`,
  },
  [r`$A$ is proportional to $m^{2/3}$. If $m$ is multiplied by $8$, what happens to $A$?`]: {
    question: r`For moons of one planet, the orbital period $T$ is proportional to $r^{3/2}$, where $r$ is the orbit's radius. One moon's orbit has $4$ times the radius of another's. Its period is how many times as long?`,
    options: [r`$6$`, r`$64$`, r`$4^{2/3}$`, r`$8$`],
    correctAnswer: 3,
    explanation: r`The exponent goes on the factor: $4^{3/2} = (\sqrt{4})^{3} = 8$. The value $6$ multiplies $4$ by $\frac{3}{2}$, $64$ cubes $4$ and never takes the square root, and $4^{2/3}$ inverts the exponent.`,
  },
  [r`What is the length of the diagonal of a square with side $s$?`]: {
    question: r`The diagonal of a square is $6$ inches long. What is the area of the square, in square inches?`,
    options: [r`$36$`, r`$9$`, r`$18$`, r`$72$`],
    correctAnswer: 2,
    explanation: r`The diagonal is $s\sqrt{2}$, so $s = \frac{6}{\sqrt{2}} = 3\sqrt{2}$ and the area is $s^{2} = 18$. The value $36$ treats the diagonal as the side, $72$ multiplies by $\sqrt{2}$ to get a side of $6\sqrt{2}$, and $9$ uses a side of $3$.`,
  },
  [r`What is $\sqrt{x^{2}}$?`]: {
    question: r`The equation $\sqrt{(x - 2)^{2}} = 5$ is true for which values of $x$?`,
    options: [r`$7$ only`, r`$-3$ and $7$`, r`$3$ and $7$`, r`$-7$ and $3$`],
    correctAnswer: 1,
    explanation: r`Since $\sqrt{(x - 2)^{2}} = |x - 2|$, the equation is $|x - 2| = 5$, so $x - 2 = 5$ or $x - 2 = -5$: $x = 7$ or $x = -3$. Answering $7$ only treats the root as $x - 2$ and loses a solution. The pair $-7$ and $3$ solves $|x + 2| = 5$, and $3$ in place of $-3$ is a sign slip.`,
  },
  [r`Several different bases appear in one expression, such as $\frac{9^{n+1}}{3^{2n-1}}$. What is the first move?`]: {
    question: r`For every integer $n$, the expression $\frac{8^{n} \cdot 4}{2^{3n-1}}$ has the same value. What is that value?`,
    options: [r`$8$`, r`$2$`, r`$4$`, r`$16$`],
    correctAnswer: 0,
    explanation: r`Write everything with base $2$: the top is $2^{3n} \cdot 2^{2} = 2^{3n+2}$, and $2^{(3n+2)-(3n-1)} = 2^{3} = 8$. The value $2$ subtracts $1$ where the exponent should gain $1$, $4$ ignores the $-1$ in the bottom exponent, and $16$ writes $4$ as $2^{3}$.`,
  },
}
