import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-exponential-functions-core-skills`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What is the general form of an exponential function?`]: {
    question: r`A video starts with 50 views, and the number of views triples every day. Which equation gives the number of views $y$ after $x$ days?`,
    options: [r`$y = 50 - 3^{x}$`, r`$y = 50 \cdot 3^{x}$`, r`$y = 50 + 3x$`, r`$y = 3 \cdot 50^{x}$`],
    correctAnswer: 1,
    explanation: r`The start is 50, so $a = 50$. Tripling means multiplying by 3 each day, so $b = 3$. The equation $3 \cdot 50^{x}$ swaps the two numbers, $50 + 3x$ adds 3 views a day instead of tripling, and $50 - 3^{x}$ makes the views go down.`,
  },
  [r`What does the base $b$ tell you in $y = a \cdot b^{x}$?`]: {
    question: r`Each equation gives the population of a town, in thousands of people, after $x$ years. Which town is getting smaller?`,
    options: [r`$y = 500 \cdot 0.9^{x}$`, r`$y = 500 \cdot 1.1^{x}$`, r`$y = 90 \cdot 1.5^{x}$`, r`$y = 0.5 \cdot 2^{x}$`],
    correctAnswer: 0,
    explanation: r`A base between 0 and 1 means decay, and 0.9 is the only base below 1. The bases 1.1, 2 and 1.5 are all greater than 1, so those towns grow. The 0.5 in front of $2^{x}$ is only the starting value, so it does not decide growth or decay.`,
  },
  [r`A quantity grows 6 percent each year. What is the growth factor?`]: {
    question: r`The number of students at a school grows 4 percent each year. What number do you multiply by each year?`,
    options: [r`1.04`, r`0.04`, r`1.4`, r`0.96`],
    correctAnswer: 0,
    explanation: r`Keep the whole 1 and add 0.04 for the 4 percent, which gives 1.04. Using 0.04 leaves out the students who were already there. The number 1.4 means 40 percent growth, and 0.96 means losing 4 percent.`,
  },
  [r`A quantity loses 15 percent of its value each year. What is the decay factor?`]: {
    question: r`A laptop loses 30 percent of its value each year. What number do you multiply its value by each year?`,
    options: [r`1.3`, r`0.3`, r`0.07`, r`0.7`],
    correctAnswer: 3,
    explanation: r`Losing 30 percent means keeping 70 percent, so multiply by 0.7. The number 0.3 is the part that is lost. The number 1.3 means the value grows 30 percent, and 0.07 keeps only 7 percent.`,
  },
  [r`What is the difference between linear growth and exponential growth?`]: {
    question: r`Which situation is an example of exponential growth?`,
    options: [r`A runner adds 2 miles to her long run every week`, r`A jar gets 5 more coins added to it every single day`, r`A group of 5 rabbits doubles in number every month`, r`A worker earns 15 dollars for every hour of work`],
    correctAnswer: 2,
    explanation: r`Doubling means multiplying by 2 each month, and multiplying by the same number each step is exponential. The coins, the miles and the pay all add the same amount each step, so they are linear.`,
  },
  [r`What is any number raised to the power $0$?`]: {
    question: r`What is the value of $y = 9 \cdot 4^{x}$ when $x = 0$?`,
    options: [r`1`, r`0`, r`9`, r`36`],
    correctAnswer: 2,
    explanation: r`Any number to the power 0 is 1 (as long as it is not 0 itself), so $4^{0} = 1$ and $y = 9 \times 1 = 9$. Getting 0 treats $4^{0}$ as 0. Getting 1 forgets to multiply by 9, and 36 uses $4^{1}$ instead of $4^{0}$.`,
  },
  [r`A town of 400 people grows 25 percent in one year. What is the new population?`]: {
    question: r`A soccer league has 300 players and grows 10 percent in one year. How many players does it have now?`,
    options: [r`310`, r`330`, r`400`, r`30`],
    correctAnswer: 1,
    explanation: r`Multiply by the growth factor: $300 \times 1.10 = 330$. Getting 310 adds 10 players instead of 10 percent. The 30 is only the number of new players, and 400 adds 100 instead of 30.`,
  },
  [r`What does the exponent mean in $2^{5}$?`]: {
    question: r`Write $3^{4}$ as a repeated multiplication and work it out. What is the result?`,
    options: [r`27`, r`64`, r`12`, r`81`],
    correctAnswer: 3,
    explanation: r`$3^{4} = 3 \times 3 \times 3 \times 3 = 81$. Getting 12 multiplies the base by the exponent. Getting 64 swaps them and finds $4^{3}$, and 27 uses only three 3s instead of four.`,
  },
}
