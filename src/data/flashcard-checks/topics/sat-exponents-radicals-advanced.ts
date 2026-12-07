import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-exponents-radicals-advanced`: one
 * per card, keyed by the card's exact front text. Each asks the student to use
 * the card's idea in a new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`An exponential equation has unequal bases, such as $4$ and $8$, or $9$ and $27$ and $81$. What is the first move, and what two errors are planted?`]: {
    question: r`If $4^{2x+1} = 8^{x+5}$, what is the value of $x$?`,
    options: [r`$4$`, r`$1$`, r`$13$`, r`$-14$`],
    correctAnswer: 2,
    explanation: r`Write both sides as powers of $2$: $2^{4x+2} = 2^{3x+15}$, so $4x + 2 = 3x + 15$ and $x = 13$. Equating the original exponents, $2x + 1 = x + 5$, gives $4$. Converting only the left side gives $4x + 2 = x + 5$ and $x = 1$, and converting only the right side gives $2x + 1 = 3x + 15$ and $x = -14$.`,
  },
  [r`A stem has a reciprocal base, such as $\left(\frac{1}{2}\right)^{3x} = 4^{x-5}$.`]: {
    question: r`If $\left(\frac{1}{5}\right)^{x+1} = 125^{x-3}$, what is the value of $\left(\frac{1}{5}\right)^{x+1}$?`,
    options: [r`$\frac{1}{125}$`, r`$15{,}625$`, r`$\frac{1}{25}$`, r`$125$`],
    correctAnswer: 0,
    explanation: r`The reciprocal is a negative exponent: $5^{-(x+1)} = 5^{3x-9}$, so $-x - 1 = 3x - 9$ and $x = 2$. The left side is then $\left(\frac{1}{5}\right)^{3} = \frac{1}{125}$. Dropping the minus sign gives $x + 1 = 3x - 9$, $x = 5$, and a right side worth $125^{2} = 15{,}625$. The value $\frac{1}{25}$ is $\left(\frac{1}{5}\right)^{x}$, which leaves out the $+1$ in the exponent, and $125$ comes from losing the negative exponent when evaluating.`,
  },
  [r`An equation of powers of one base has $x^{2}$ in an exponent, and the question asks about its TWO solutions`]: {
    question: r`The equation $\frac{5^{x^{2}}}{5^{12}} = \left(5^{x}\right)^{4}$ is true for exactly two real numbers $x$. How much do those two numbers add up to?`,
    options: [r`$-12$`, r`$6$`, r`$8$`, r`$4$`],
    correctAnswer: 3,
    explanation: r`Each side is one power of $5$: $5^{x^{2}-12} = 5^{4x}$, so $x^{2} - 4x - 12 = 0$ and $(x - 6)(x + 2) = 0$. The solutions are $6$ and $-2$, and their sum is $4$. The value $-12$ is their product, $8$ is their positive difference, and $6$ is only one of the solutions.`,
  },
  [r`Powers of the same base are ADDED or SUBTRACTED, as in $5^{x+1} - 5^{x} = 100$.`]: {
    question: r`If $4^{x+2} - 4^{x} = 240$, what is the value of $4^{x+1}$?`,
    options: [r`$16$`, r`$64$`, r`$2$`, r`$256$`],
    correctAnswer: 1,
    explanation: r`Factor: $4^{x}(4^{2} - 1) = 15 \cdot 4^{x} = 240$, so $4^{x} = 16$ and $4^{x+1} = 4 \cdot 16 = 64$. The value $16$ is $4^{x}$ and $2$ is $x$, both steps on the way. The value $256$ is $4^{x+2}$, a different power from the one requested.`,
  },
  [r`An expression with powers of one base in the top and bottom is said to have the same value "for any integer $n$"`]: {
    question: r`The expression $\frac{3^{n+2} + 3^{n}}{3^{n-1}}$ equals one fixed number no matter which integer $n$ is chosen. Which number is it?`,
    options: [r`$30$`, r`$10$`, r`$27$`, r`$28$`],
    correctAnswer: 0,
    explanation: r`The top is $3^{n}(9 + 1) = 10 \cdot 3^{n}$ and the bottom is $\frac{3^{n}}{3}$, so the value is $10 \cdot 3 = 30$. Stopping at $10$ forgets the $3$ left over from the bottom. Dividing the leading powers alone gives $3^{3} = 27$, and adding $1$ for the second term to that gives $28$.`,
  },
  [r`A quantity is proportional to a rational power of another, and the input is multiplied by some factor`]: {
    question: r`The orbital period $T$ of a satellite is proportional to $a^{3/2}$, where $a$ is the radius of its orbit. If $a$ is multiplied by $64$, by what factor is $T$ multiplied?`,
    options: [r`$16$`, r`$96$`, r`$512$`, r`$8$`],
    correctAnswer: 2,
    explanation: r`Put the exponent on the factor: $64^{3/2} = \left(\sqrt{64}\right)^{3} = 8^{3} = 512$. The inverted exponent gives $64^{2/3} = 16$. Multiplying $64$ by $\frac{3}{2}$ gives $96$, which treats the exponent as a coefficient, and $8$ takes the square root but never cubes it.`,
  },
  [r`A power model $P = kw^{3/2}$ with one known pair of values; asked for $P$ at a new $w$`]: {
    question: r`The power output $P$, in watts, of a small turbine is modeled by $P = kw^{3/2}$, where $w$ is the wind speed and $k$ is a constant. When $w = 16$, $P = 640$. What is $P$ when $w = 25$?`,
    options: [r`$10$`, r`$800$`, r`$1{,}000$`, r`$1{,}250$`],
    correctAnswer: 3,
    explanation: r`Since $16^{3/2} = 4^{3} = 64$, $k = \frac{640}{64} = 10$. Then $25^{3/2} = 5^{3} = 125$, so $P = 10 \cdot 125 = 1{,}250$. The value $10$ is only $k$. Treating $P$ as directly proportional to $w$ gives $640 \cdot \frac{25}{16} = 1{,}000$, and using a plain square root gives $k = 160$ and $160 \cdot 5 = 800$.`,
  },
  [r`Solving leaves a NEGATIVE fractional exponent, such as $b^{-1/2} = \frac{4}{3}$`]: {
    question: r`A number $c$ is greater than zero and satisfies $6c^{-1/3} = 4$. Which of the following is $c$?`,
    options: [r`$\frac{8}{27}$`, r`$\frac{27}{8}$`, r`$\frac{3}{2}$`, r`$\frac{2}{3}$`],
    correctAnswer: 1,
    explanation: r`Divide by $6$: $c^{-1/3} = \frac{2}{3}$. Take the reciprocal to get $c^{1/3} = \frac{3}{2}$, then cube: $c = \frac{27}{8}$. Cubing $\frac{2}{3}$ without the reciprocal ignores the negative sign and gives $\frac{8}{27}$. The values $\frac{2}{3}$ and $\frac{3}{2}$ are $c^{-1/3}$ and $c^{1/3}$, not $c$.`,
  },
  [r`A system of two equations with powers, such as $x^{3} = 5y$ and $y = 20x$, with $x$ and $y$ positive`]: {
    question: r`Both $x$ and $y$ are greater than zero, and they satisfy $x^{3} = 3y$ together with $y = 12x$. Which of the following equals $y$?`,
    options: [r`$6$`, r`$36$`, r`$72$`, r`$12$`],
    correctAnswer: 2,
    explanation: r`Substitute: $x^{3} = 3(12x) = 36x$. Because $x$ is positive, divide by $x$ to get $x^{2} = 36$ and $x = 6$, so $y = 12 \cdot 6 = 72$. The value $6$ is $x$ and $36$ is $x^{2}$, both passed on the way. The value $12$ is only the coefficient in the second equation.`,
  },
  [r`You solved a radical equation by squaring both sides and got two solutions. Why is checking not optional here?`]: {
    question: r`A student squares both sides of $\sqrt{x + 10} = x - 2$ and solves. Adding up every real number that truly makes the original equation true gives which total?`,
    options: [r`$6$`, r`$5$`, r`$-1$`, r`$-6$`],
    correctAnswer: 0,
    explanation: r`Squaring gives $x + 10 = x^{2} - 4x + 4$, so $x^{2} - 5x - 6 = 0$ and $x = 6$ or $x = -1$. At $x = 6$ both sides equal $4$. At $x = -1$ the left side is $3$ and the right side is $-3$, so $-1$ is extraneous and the sum is just $6$. The value $5$ adds both roots without checking, $-1$ is the extraneous root, and $-6$ is the product of the two roots.`,
  },
  [r`An equation with two square roots, where the question asks for the value of one of the RADICALS`]: {
    question: r`If $\sqrt{x + 21} + \sqrt{x} = 7$, what is the value of $\sqrt{x + 21}$?`,
    options: [r`$2$`, r`$4$`, r`$25$`, r`$5$`],
    correctAnswer: 3,
    explanation: r`Isolate and square: $x + 21 = \left(7 - \sqrt{x}\right)^{2} = 49 - 14\sqrt{x} + x$, so $14\sqrt{x} = 28$ and $\sqrt{x} = 2$. Then $x = 4$ and $\sqrt{x + 21} = \sqrt{25} = 5$. The values $2$, $4$ and $25$ are $\sqrt{x}$, $x$ and the radicand $x + 21$, all passed on the way.`,
  },
  [r`A square-root model links two quantities; one is multiplied (doubled, tripled) and the question asks how many MORE of the other`]: {
    question: r`The period $T$ of a pendulum, in seconds, and its length $L$, in meters, are related by $T = 2\sqrt{L}$. One pendulum has a period of $4$ seconds. A second pendulum has three times that period. How many MORE meters long is the second pendulum than the first?`,
    options: [r`$36$`, r`$32$`, r`$8$`, r`$12$`],
    correctAnswer: 1,
    explanation: r`The first pendulum has $4 = 2\sqrt{L}$, so $L = 4$. The second has $12 = 2\sqrt{L}$, so $\sqrt{L} = 6$ and $L = 36$, which is $36 - 4 = 32$ meters more. The value $36$ is the new length, not the difference. The value $12$ triples the length instead of multiplying it by $3^{2}$, and $8$ is the difference that tripling would give.`,
  },
  [r`An expression like $\left(\frac{125a^{-9}}{64b^{6}}\right)^{-2/3}$: what are the four steps, each with its own distractor?`]: {
    question: r`Assume $x > 0$ and $y > 0$. The expression $\left(\frac{16x^{-8}}{81y^{12}}\right)^{-3/4}$ simplifies to which fraction?`,
    options: [
      r`$\frac{8x^{6}y^{9}}{27}$`,
      r`$\frac{27x^{6}y^{9}}{8}$`,
      r`$\frac{27y^{9}}{8x^{6}}$`,
      r`$\frac{81x^{6}y^{9}}{16}$`,
    ],
    correctAnswer: 1,
    explanation: r`The negative outer exponent flips the fraction, and $x^{-8}$ moves to the top: $\left(\frac{81x^{8}y^{12}}{16}\right)^{3/4}$. Then $81^{3/4} = 27$, $16^{3/4} = 8$, and the exponents become $6$ and $9$. The choice with $\frac{8}{27}$ never flips the coefficient, the choice with $x^{6}$ in the bottom never moves $x^{-8}$, and the choice with $\frac{81}{16}$ does not apply the exponent to the coefficient.`,
  },
  [r`You see a product and quotient of different roots of $x$, set equal to $x^{k}$.`]: {
    question: r`For $x > 0$, $\frac{\sqrt[4]{x^{3}} \cdot \sqrt{x}}{\sqrt[3]{x}} = x^{k}$. What is the value of $k$?`,
    options: [r`$\frac{19}{12}$`, r`$\frac{7}{12}$`, r`$\frac{9}{8}$`, r`$\frac{11}{12}$`],
    correctAnswer: 3,
    explanation: r`As exponents, $k = \frac{3}{4} + \frac{1}{2} - \frac{1}{3} = \frac{9 + 6 - 4}{12} = \frac{11}{12}$. Adding the $\frac{1}{3}$ that should be subtracted gives $\frac{19}{12}$. Subtracting the $\frac{1}{2}$ and adding the $\frac{1}{3}$ gives $\frac{7}{12}$, and multiplying and dividing the exponents themselves gives $\frac{9}{8}$.`,
  },
  [r`A nested radical, such as $\sqrt{5\sqrt[3]{5\sqrt{5}}}$, set equal to a single power.`]: {
    question: r`If $\sqrt[3]{2\sqrt{2\sqrt[3]{2}}} = 2^{k}$, what is the value of $k$?`,
    options: [r`$\frac{5}{9}$`, r`$\frac{2}{3}$`, r`$\frac{5}{3}$`, r`$\frac{1}{18}$`],
    correctAnswer: 0,
    explanation: r`From the inside out: $\sqrt[3]{2} = 2^{1/3}$, times $2$ is $2^{4/3}$, the square root is $2^{2/3}$, times $2$ is $2^{5/3}$, and the cube root is $2^{5/9}$. The values $\frac{2}{3}$ and $\frac{5}{3}$ are exponents from the middle layers, before the last root is applied. The value $\frac{1}{18}$ only multiplies the three indices and ignores the factors of $2$.`,
  },
  [r`A cube root (or higher root) of a product of a number and variables, to be written in simplest radical form`]: {
    question: r`Given $a > 0$ and $b > 0$, how is $\sqrt[3]{128a^{10}b^{5}}$ written once every perfect cube has been taken out of the radical?`,
    options: [
      r`$8a^{3}b\sqrt[3]{2ab^{2}}$`,
      r`$8a^{5}b^{2}\sqrt[3]{2b}$`,
      r`$4a^{3}b\sqrt[3]{2ab^{2}}$`,
      r`$4a^{3}b^{2}\sqrt[3]{2ab}$`,
    ],
    correctAnswer: 2,
    explanation: r`Split into perfect cubes: $128 = 64 \cdot 2$, $a^{10} = a^{9} \cdot a$ and $b^{5} = b^{3} \cdot b^{2}$, so $4a^{3}b$ comes out and $2ab^{2}$ stays. A coefficient of $8$ takes the square root of $64$ instead of the cube root. The form with $a^{5}b^{2}$ outside treats the whole index as $2$, and the form $4a^{3}b^{2}\sqrt[3]{2ab}$ takes out two factors of $b$ when only $b^{3}$ leaves, as a single $b$.`,
  },
  [r`After rationalizing with a conjugate, what is the most-missed step?`]: {
    question: r`Rationalizing the denominator of $\frac{12}{\sqrt{11} + 3}$ produces which expression?`,
    options: [
      r`$6\sqrt{11} - 18$`,
      r`$12\sqrt{11} - 36$`,
      r`$6\sqrt{11} - 36$`,
      r`$\frac{3\sqrt{11} - 9}{5}$`,
    ],
    correctAnswer: 0,
    explanation: r`Multiply top and bottom by $\sqrt{11} - 3$: the bottom is $11 - 9 = 2$ and the top is $12\sqrt{11} - 36$, and dividing BOTH terms by $2$ gives $6\sqrt{11} - 18$. Leaving $12\sqrt{11} - 36$ skips the division, and $6\sqrt{11} - 36$ divides only the first term. The fraction over $5$ comes from a bottom of $11 + 9 = 20$, adding where the conjugate product subtracts.`,
  },
  [r`A difference (or sum) of two fractions whose denominators are conjugates, such as $\frac{1}{\sqrt{10} - 3}$ and $\frac{1}{\sqrt{10} + 3}$`]: {
    question: r`What is the value of $\frac{4}{\sqrt{13} - 3} - \frac{4}{\sqrt{13} + 3}$?`,
    options: [r`$0$`, r`$2\sqrt{13}$`, r`$6$`, r`$-6$`],
    correctAnswer: 2,
    explanation: r`Each denominator rationalizes to $13 - 9 = 4$, so the fractions are $\sqrt{13} + 3$ and $\sqrt{13} - 3$. Their difference is $(\sqrt{13} + 3) - (\sqrt{13} - 3) = 6$. The value $0$ assumes the two fractions are equal, $2\sqrt{13}$ adds them instead of subtracting, and $-6$ subtracts in the wrong order.`,
  },
  [r`A sum of radicals with different radicands, sometimes divided by another radical`]: {
    question: r`What is the value of $\frac{\sqrt{50} + \sqrt{98} - \sqrt{8}}{\sqrt{2}}$?`,
    options: [r`$\sqrt{70}$`, r`$10$`, r`$70$`, r`$10\sqrt{2}$`],
    correctAnswer: 1,
    explanation: r`Simplify each radical first: $5\sqrt{2} + 7\sqrt{2} - 2\sqrt{2} = 10\sqrt{2}$, and dividing by $\sqrt{2}$ leaves $10$. Combining under one sign gives $\sqrt{140}$ and then $\sqrt{70}$, an illegal move, and $70$ is that same answer with the radical dropped. Stopping at $10\sqrt{2}$ forgets the division.`,
  },
  [r`The most common wrong answer in this entire topic: what is it, and what is the countermeasure?`]: {
    question: r`A number $x$ is greater than zero with $x^{3/2} = 64$, and a second number is defined by $y = x^{1/2} + 5$. Which of the following is $y$?`,
    options: [r`$16$`, r`$4$`, r`$21$`, r`$9$`],
    correctAnswer: 3,
    explanation: r`The requested symbol is $y$. From $x^{3/2} = 64$, $x^{1/2} = \sqrt[3]{64} = 4$, so $y = 4 + 5 = 9$. The value $4$ is $x^{1/2}$ and $16$ is $x$: both are correct numbers but not the one asked for. The value $21$ adds $5$ to $x$ instead of to $x^{1/2}$.`,
  },
  [r`A scientific-notation item converts a rate per day to a rate per second, or meters to kilometers.`]: {
    question: r`A river carries $4.32 \times 10^{7}$ liters of water past a gauge each day at a constant rate. One day is $8.64 \times 10^{4}$ seconds. What is the rate in liters per SECOND?`,
    options: [
      r`$5.0 \times 10^{2}$`,
      r`$3.0 \times 10^{4}$`,
      r`$1.8 \times 10^{6}$`,
      r`$5.0 \times 10^{11}$`,
    ],
    correctAnswer: 0,
    explanation: r`Divide by the seconds in a day: $\frac{4.32 \times 10^{7}}{8.64 \times 10^{4}} = 0.5 \times 10^{3} = 5.0 \times 10^{2}$. Dividing by $1{,}440$ minutes gives $3.0 \times 10^{4}$, the per-minute rate, and dividing by $24$ hours gives $1.8 \times 10^{6}$, the per-hour rate. The value $5.0 \times 10^{11}$ adds the exponents when division subtracts them.`,
  },
  [r`How many tiny objects make up a larger mass, when the two masses are given in DIFFERENT units`]: {
    question: r`One dust particle has a mass of $4 \times 10^{-7}$ grams. How many such particles have a combined mass of $6$ milligrams?`,
    options: [
      r`$1.5 \times 10^{7}$`,
      r`$1.5 \times 10^{10}$`,
      r`$1.5 \times 10^{4}$`,
      r`$1.5 \times 10^{-10}$`,
    ],
    correctAnswer: 2,
    explanation: r`Convert first: $6$ milligrams is $6 \times 10^{-3}$ grams. Then $\frac{6 \times 10^{-3}}{4 \times 10^{-7}} = 1.5 \times 10^{-3+7} = 1.5 \times 10^{4}$. Dividing $6$ with no conversion gives $1.5 \times 10^{7}$, and converting the wrong way, to $6 \times 10^{3}$, gives $1.5 \times 10^{10}$. The value $1.5 \times 10^{-10}$ subtracts $7$ from the exponent when dividing by $10^{-7}$ adds it.`,
  },
  [r`A square is described by its DIAGONAL and the question asks for its perimeter or area`]: {
    question: r`A square tile measures $6$ centimeters from one corner straight across to the opposite corner. How far is it around the edge of the tile, in centimeters?`,
    options: [r`$3\sqrt{2}$`, r`$12\sqrt{2}$`, r`$18$`, r`$24$`],
    correctAnswer: 1,
    explanation: r`The side is $\frac{6}{\sqrt{2}} = 3\sqrt{2}$, so the perimeter is $4 \cdot 3\sqrt{2} = 12\sqrt{2}$. The value $3\sqrt{2}$ is one side only, and $18$ is the area, $\left(3\sqrt{2}\right)^{2}$. The value $24$ treats the diagonal as the side.`,
  },
}
