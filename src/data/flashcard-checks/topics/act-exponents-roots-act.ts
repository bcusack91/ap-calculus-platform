import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-exponents-roots-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`For powers of the same base, when do you add, subtract, or multiply the exponents? Simplify $x^3 \cdot x^5$, $\frac{x^9}{x^4}$ and $(x^3)^4$.`]: {
    question: r`For nonzero $y$, a student simplifies $\frac{y^{10} \cdot y^{2}}{(y^{3})^{2}}$ to a single power of $y$. Which expression is the result?`,
    options: [r`$y^{7}$`, r`$y^{14}$`, r`$y^{6}$`, r`$y^{2}$`],
    correctAnswer: 2,
    explanation: r`The numerator adds exponents, $y^{12}$, and the power of a power multiplies, $(y^3)^2 = y^6$. Dividing subtracts: $y^{12-6} = y^6$. $y^{7}$ adds $3 + 2$ in the denominator, $y^{14}$ multiplies $10 \cdot 2$ in the numerator, and $y^{2}$ divides 12 by 6 instead of subtracting.`,
  },
  [r`Simplify $(2x^3)^4$. What happens to the coefficient, and which two wrong answers should you avoid?`]: {
    question: r`A cube has edges of length $5m^4$ centimeters. Which expression gives the volume of the cube, in cubic centimeters?`,
    options: [r`$125m^{12}$`, r`$5m^{12}$`, r`$15m^{12}$`, r`$125m^{7}$`],
    correctAnswer: 0,
    explanation: r`The volume is $(5m^4)^3$, and the outside power goes to every factor: $5^3 = 125$ and $(m^4)^3 = m^{12}$, so $125m^{12}$. $5m^{12}$ leaves the 5 out of the power, and $15m^{12}$ multiplies 5 by 3 instead of cubing it. $125m^{7}$ adds the exponents 4 and 3 instead of multiplying them.`,
  },
  [r`How do you simplify $\frac{9^5}{3^4}$, and how do you find $k$ if $(x^k)^3 \cdot x^2 = x^{20}$ for all $x$?`]: {
    question: r`If $9^{x} = 27^{4}$, what is the value of $x$?`,
    options: [r`$4$`, r`$12$`, r`$\frac{7}{2}$`, r`$6$`],
    correctAnswer: 3,
    explanation: r`Write both sides with base 3: $9^x = 3^{2x}$ and $27^4 = (3^3)^4 = 3^{12}$. Setting the exponents equal gives $2x = 12$, so $x = 6$. The value 4 compares exponents before matching the bases, 12 forgets that $9 = 3^2$ on the left, and $\frac{7}{2}$ adds $3 + 4$ instead of multiplying on the right.`,
  },
  [r`What is $2^5 + 2^5$ as a single power of 2? Can $x^3 + x^5$ or $x^3 + x^3$ be combined?`]: {
    question: r`Adding four copies of $4^{7}$, as in $4^{7} + 4^{7} + 4^{7} + 4^{7}$, gives what number, written as one power?`,
    options: [r`$16^{7}$`, r`$4^{8}$`, r`$4^{28}$`, r`$16^{28}$`],
    correctAnswer: 1,
    explanation: r`The sum is four copies of $4^7$, which is $4 \cdot 4^7 = 4^{1+7} = 4^8$. $4^{28}$ treats the four terms as if they were multiplied, and $16^{7}$ adds the bases. $16^{28}$ makes both mistakes at once.`,
  },
  [r`What is $4^{-2}$, and how do you rewrite $\frac{x^{-3}}{y^{-2}}$ and $5x^{-2}$ with positive exponents?`]: {
    question: r`For nonzero $a$ and $b$, which of the following is equivalent to $\frac{6a^{-4}b}{b^{-3}}$ written with positive exponents only?`,
    options: [r`$\frac{b^{4}}{6a^{4}}$`, r`$\frac{6b^{4}}{a^{4}}$`, r`$\frac{6}{a^{4}b^{2}}$`, r`$6a^{4}b^{4}$`],
    correctAnswer: 1,
    explanation: r`Only the factors with negative exponents cross the bar: $a^{-4}$ moves down as $a^4$, and $b^{-3}$ moves up as $b^3$, joining $b$ to make $b^4$. The 6 has no negative exponent, so it stays on top: $\frac{6b^4}{a^4}$. $\frac{b^{4}}{6a^{4}}$ moves the 6 too, $\frac{6}{a^{4}b^{2}}$ adds $1 + (-3)$ instead of subtracting, and $6a^{4}b^{4}$ drops the negative sign on $a$ without moving it.`,
  },
  [r`What are $(-3)^2$ and $-3^2$, and when is a power of a negative base negative?`]: {
    question: r`What is the value of $-5^{2} - (-5)^{2}$?`,
    options: [r`$0$`, r`$50$`, r`$-20$`, r`$-50$`],
    correctAnswer: 3,
    explanation: r`Without parentheses the exponent belongs only to the 5, so $-5^2 = -25$, while $(-5)^2 = 25$ because the power is even. The value is $-25 - 25 = -50$. The answer 0 reads $-5^2$ as 25, 50 also reads $(-5)^2$ as $-25$, and $-20$ multiplies by 2 instead of squaring.`,
  },
  [r`Simplify $\sqrt{72}$, and $\sqrt{18x^6y^3}$ for positive $x$ and $y$. What do you pull out of the radical?`]: {
    question: r`Rewriting $\sqrt{180}$ as $a\sqrt{b}$, with $a$ and $b$ positive integers and $b$ as small as possible, gives what value of $a + b$?`,
    options: [r`$11$`, r`$23$`, r`$41$`, r`$47$`],
    correctAnswer: 0,
    explanation: r`The largest perfect-square factor of 180 is 36, so $\sqrt{180} = 6\sqrt{5}$ and $a + b = 11$. The sum 23 stops at $3\sqrt{20}$, which still has a square factor inside, and 47 stops at $2\sqrt{45}$. The sum 41 pulls out 36 itself instead of its root 6.`,
  },
  [r`Simplify $\sqrt{48} + \sqrt{27} - \sqrt{3}$ and $(2\sqrt{6})(5\sqrt{3})$. When can radicals be added, and how are they multiplied?`]: {
    question: r`Multiplying $3\sqrt{10}$ by $2\sqrt{5}$ and simplifying fully gives which value?`,
    options: [r`$6\sqrt{15}$`, r`$5\sqrt{50}$`, r`$30\sqrt{2}$`, r`$150\sqrt{2}$`],
    correctAnswer: 2,
    explanation: r`Outside times outside and inside times inside: $6\sqrt{50}$. Then simplify, $\sqrt{50} = 5\sqrt{2}$, so the product is $30\sqrt{2}$. $6\sqrt{15}$ adds the insides, and $5\sqrt{50}$ adds the outsides. $150\sqrt{2}$ pulls 25 out of $\sqrt{50}$ instead of its root 5.`,
  },
  [r`A square has sides of length $\sqrt{12} + \sqrt{3}$ inches. What is its area, and which two steps avoid the traps?`]: {
    question: r`Each edge of a square tile measures $\sqrt{45} - \sqrt{5}$ centimeters. How many square centimeters does the tile cover?`,
    options: [r`$40$`, r`$4$`, r`$10$`, r`$20$`],
    correctAnswer: 3,
    explanation: r`Simplify first: $\sqrt{45} = 3\sqrt{5}$, so the side is $3\sqrt{5} - \sqrt{5} = 2\sqrt{5}$. Square both parts: $(2\sqrt{5})^2 = 4 \cdot 5 = 20$. The answer 40 squares each term separately ($45 - 5$), 4 squares only the 2, and 10 squares only the $\sqrt{5}$, giving $2 \cdot 5$.`,
  },
  [r`What does $x^{m/n}$ mean? Evaluate $27^{2/3}$ and $16^{-3/4}$.`]: {
    question: r`What is the value of $81^{3/4}$?`,
    options: [r`$60.75$`, r`$27$`, r`$729$`, r`$\frac{1}{27}$`],
    correctAnswer: 1,
    explanation: r`The denominator 4 is the root and the numerator 3 is the power: $\sqrt[4]{81} = 3$ and $3^3 = 27$. $60.75$ multiplies 81 by $\frac{3}{4}$, and 729 takes a square root (9) instead of a fourth root before cubing. $\frac{1}{27}$ takes a reciprocal, which only a negative exponent calls for.`,
  },
  [r`For positive $x$, $\sqrt[4]{x^3} \cdot \sqrt{x} = x^k$. How do you find $k$, and how do you solve $x^{2/3} = 9$?`]: {
    question: r`Rewrite $\frac{y^{2}}{\sqrt[3]{y}}$, where $y > 0$, as one power of $y$. Which power results?`,
    options: [r`$y^{7/3}$`, r`$y^{6}$`, r`$y^{5/3}$`, r`$y^{2/3}$`],
    correctAnswer: 2,
    explanation: r`Rewrite the radical as a power, $\sqrt[3]{y} = y^{1/3}$, and subtract exponents to divide: $2 - \frac{1}{3} = \frac{5}{3}$. $y^{7/3}$ adds the exponents as if multiplying. $y^{6}$ divides 2 by $\frac{1}{3}$, and $y^{2/3}$ multiplies 2 by $\frac{1}{3}$.`,
  },
  [r`Between which two integers is $\sqrt{70}$, and how do you compare $3\sqrt{5}$ with $4\sqrt{3}$ without a calculator?`]: {
    question: r`Without a calculator, rank $3\sqrt{6}$, $5\sqrt{2}$, $2\sqrt{13}$ and $\sqrt{53}$ by size. Which one comes out on top?`,
    options: [r`$3\sqrt{6}$`, r`$5\sqrt{2}$`, r`$2\sqrt{13}$`, r`$\sqrt{53}$`],
    correctAnswer: 0,
    explanation: r`Square each one: $3\sqrt{6}$ gives $9 \cdot 6 = 54$, $5\sqrt{2}$ gives 50, $2\sqrt{13}$ gives 52, and $\sqrt{53}$ gives 53, so $3\sqrt{6}$ is greatest. $5\sqrt{2}$ has the largest number outside and $\sqrt{53}$ the largest number inside, but neither alone decides the size. $2\sqrt{13}$ squares to 52, just short.`,
  },
  [r`Write 149,600,000 and 0.00052 in scientific notation. What do you count, and what is the trap?`]: {
    question: r`A virus particle is 0.00000012 meter across. When this width is written as $1.2 \times 10^{n}$ meters, what is $n$?`,
    options: [r`$-7$`, r`$-6$`, r`$-8$`, r`$7$`],
    correctAnswer: 0,
    explanation: r`The decimal point moves 7 places right to sit after the 1, and the number is less than 1, so $n = -7$. $-6$ counts the six zeros after the decimal point instead of the moves, and $-8$ counts every digit after it. $7$ would describe 12,000,000, a large number.`,
  },
  [r`Which is greater, $2 \times 10^7$ or $9 \times 10^6$? How do you compare numbers in scientific notation?`]: {
    question: r`Four estimates of the trees in a national forest are listed, not all in proper scientific notation. Which estimate is the largest?`,
    options: [r`$0.58 \times 10^{7}$`, r`$59 \times 10^{5}$`, r`$6.1 \times 10^{6}$`, r`$95 \times 10^{4}$`],
    correctAnswer: 2,
    explanation: r`Fix each front number first: $5.8 \times 10^6$, $5.9 \times 10^6$, $6.1 \times 10^6$ and $9.5 \times 10^5$. Three now share the exponent 6, and 6.1 is the largest of their front numbers. $0.58 \times 10^{7}$ only looks largest because of its exponent, $95 \times 10^{4}$ only because of its front number, and $59 \times 10^{5}$ is 5,900,000, just short of 6,100,000.`,
  },
  [r`Compute $(3 \times 10^4)(5 \times 10^7)$ and $\frac{8.4 \times 10^9}{2 \times 10^3}$ in scientific notation. What final step is easy to forget?`]: {
    question: r`A cell is $8 \times 10^{-6}$ meter wide. If $2.5 \times 10^{4}$ of these cells were laid end to end in a row, how long would the row be, in meters?`,
    options: [r`$2 \times 10^{-2}$`, r`$2 \times 10^{-1}$`, r`$2 \times 10^{-3}$`, r`$2 \times 10^{-23}$`],
    correctAnswer: 1,
    explanation: r`Multiply the front numbers and add the exponents: $8 \cdot 2.5 = 20$ and $10^{-6+4} = 10^{-2}$, giving $20 \times 10^{-2} = 2 \times 10^{-1}$ meter. $2 \times 10^{-2}$ changes 20 to 2 without raising the exponent, and $2 \times 10^{-3}$ lowers it instead. $2 \times 10^{-23}$ multiplies the exponents.`,
  },
  [r`Compute $4.2 \times 10^6 + 3 \times 10^5$. What must be true before you add the front numbers?`]: {
    question: r`A reservoir held $7.4 \times 10^{8}$ liters of water and then lost $6 \times 10^{7}$ liters in a drought. How many liters were left?`,
    options: [r`$1.4 \times 10^{8}$`, r`$7.34 \times 10^{8}$`, r`$1.4 \times 10^{1}$`, r`$6.8 \times 10^{8}$`],
    correctAnswer: 3,
    explanation: r`Match the powers of ten first: $6 \times 10^7 = 0.6 \times 10^8$, so $7.4 - 0.6 = 6.8$ and the answer is $6.8 \times 10^8$. $1.4 \times 10^{8}$ subtracts the front numbers without matching the exponents, and $1.4 \times 10^{1}$ also subtracts the exponents. $7.34 \times 10^{8}$ shifts the 6 one place too far.`,
  },
}
