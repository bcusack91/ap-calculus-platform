import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-exponents-radicals-core-skills`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What does the exponent in $2^{5}$ tell you to do?`]: {
    question: r`Work out $3^{4}$ by multiplying it out. What is its value?`,
    options: [r`$12$`, r`$64$`, r`$81$`, r`$27$`],
    correctAnswer: 2,
    explanation: r`The exponent $4$ means four $3$'s multiplied: $3 \cdot 3 \cdot 3 \cdot 3 = 81$. The answer $12$ multiplies $3 \cdot 4$. The answer $64$ swaps the numbers and finds $4^{3}$, and $27$ uses only three $3$'s.`,
  },
  [r`When you MULTIPLY two powers with the same base, what do you do with the exponents?`]: {
    question: r`Write $y^{2} \cdot y^{6}$ as a single power of $y$.`,
    options: [r`$y^{12}$`, r`$2y^{8}$`, r`$y^{8}$`, r`$y^{4}$`],
    correctAnswer: 2,
    explanation: r`The bases match, so add the exponents: $2 + 6 = 8$, which gives $y^{8}$. The answer $y^{12}$ multiplies the exponents, and $y^{4}$ subtracts them. The answer $2y^{8}$ adds the two bases together, but the base stays the same.`,
  },
  [r`When you DIVIDE two powers with the same base, what do you do with the exponents?`]: {
    question: r`Write $\frac{y^{10}}{y^{2}}$ as a single power of $y$.`,
    options: [r`$y^{8}$`, r`$y^{5}$`, r`$y^{12}$`, r`$y^{20}$`],
    correctAnswer: 0,
    explanation: r`The bases match, so subtract the exponents: $10 - 2 = 8$, which gives $y^{8}$. The answer $y^{5}$ divides $10$ by $2$. The answer $y^{12}$ adds the exponents, and $y^{20}$ multiplies them.`,
  },
  [r`When a power is raised to another power, like $(x^{3})^{2}$, what do you do with the exponents?`]: {
    question: r`Write $(y^{4})^{3}$ as a single power of $y$.`,
    options: [r`$y^{7}$`, r`$y^{64}$`, r`$3y^{4}$`, r`$y^{12}$`],
    correctAnswer: 3,
    explanation: r`This means $y^{4} \cdot y^{4} \cdot y^{4}$, so multiply the exponents: $4 \cdot 3 = 12$. The answer $y^{7}$ adds $4 + 3$. The answer $y^{64}$ finds $4^{3}$, and $3y^{4}$ treats the outside exponent as a number in front.`,
  },
  [r`What is any number raised to the zero power?`]: {
    question: r`Work out $8^{0}$ first, then add. What is $5 + 8^{0}$?`,
    options: [r`$5$`, r`$6$`, r`$13$`, r`$0$`],
    correctAnswer: 1,
    explanation: r`Any number (other than zero) to the zero power is $1$, so $5 + 1 = 6$. The answer $5$ treats $8^{0}$ as $0$. The answer $13$ treats $8^{0}$ as $8$, and $0$ lets the zero wipe out the whole problem.`,
  },
  [r`What does a negative exponent mean, as in $3^{-2}$?`]: {
    question: r`Write $2^{-3}$ as a number without an exponent.`,
    options: [r`$-\frac{1}{8}$`, r`$\frac{1}{8}$`, r`$\frac{1}{6}$`, r`$-8$`],
    correctAnswer: 1,
    explanation: r`The negative exponent means one over $2^{3}$, and $2^{3} = 8$, so the value is $\frac{1}{8}$. The answers $-8$ and $-\frac{1}{8}$ wrongly make the number negative. The answer $\frac{1}{6}$ multiplies $2 \cdot 3$ instead of finding $2 \cdot 2 \cdot 2$.`,
  },
  [r`What does the exponent $\frac{1}{2}$ mean, as in $x^{1/2}$?`]: {
    question: r`The exponent in $25^{1/2}$ tells you which root to take. What is the value?`,
    options: [r`$12.5$`, r`$50$`, r`$24.5$`, r`$5$`],
    correctAnswer: 3,
    explanation: r`The exponent $\frac{1}{2}$ means square root, and $5 \cdot 5 = 25$, so the value is $5$. The answer $12.5$ multiplies $25$ by $\frac{1}{2}$. The answer $50$ doubles $25$, and $24.5$ subtracts $\frac{1}{2}$.`,
  },
  [r`What does a square root ask you to find?`]: {
    question: r`A square rug covers $64$ square feet. Its side length is $\sqrt{64}$ feet. How long is each side?`,
    options: [r`$8$ feet`, r`$32$ feet`, r`$16$ feet`, r`$4$ feet`],
    correctAnswer: 0,
    explanation: r`Look for the number that times itself gives $64$: $8 \cdot 8 = 64$, so each side is $8$ feet. The answer $32$ divides $64$ by $2$, and $16$ divides it by $4$. The answer $4$ is too small, because $4 \cdot 4$ is only $16$.`,
  },
}
