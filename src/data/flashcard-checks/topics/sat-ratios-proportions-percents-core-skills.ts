import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-ratios-proportions-percents-core-skills`: one per card,
 * keyed by the card's exact front text. Each asks the student to use the card's
 * idea in a new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What is a ratio?`]: {
    question: r`A bowl holds 4 apples and 7 bananas. What is the ratio of bananas to apples?`,
    options: [r`7 to 4`, r`7 to 11`, r`4 to 7`, r`4 to 11`],
    correctAnswer: 0,
    explanation: r`The order of the words gives the order of the numbers. Bananas come first, so the ratio is 7 to 4. Writing 4 to 7 compares apples to bananas. The answers with 11 compare one fruit to all the fruit in the bowl.`,
  },
  [r`How do you simplify the ratio 6 to 9?`]: {
    question: r`A drawer holds 8 pens and 20 pencils. What is the ratio of pens to pencils in simplest form?`,
    options: [r`4 to 10`, r`8 to 12`, r`2 to 5`, r`5 to 2`],
    correctAnswer: 2,
    explanation: r`The ratio is 8 to 20. Divide both numbers by 4 to get 2 to 5. Writing 5 to 2 reverses the order. Writing 4 to 10 only divides by 2, so it can still be made simpler. Writing 8 to 12 subtracts 8 from 20.`,
  },
  [r`What is a proportion?`]: {
    question: r`A proportion says that two ratios are equal. Which of these proportions is true?`,
    options: [r`$\frac{1}{4} = \frac{3}{6}$`, r`$\frac{1}{4} = \frac{3}{12}$`, r`$\frac{1}{4} = \frac{12}{3}$`, r`$\frac{1}{4} = \frac{4}{7}$`],
    correctAnswer: 1,
    explanation: r`Multiply the top and bottom of $\frac{1}{4}$ by 3 to get $\frac{3}{12}$, so those two are equal. The fraction $\frac{3}{6}$ is one half, and $\frac{12}{3}$ is 4 because it is upside down. The fraction $\frac{4}{7}$ comes from adding 3 to the top and bottom, which changes the ratio.`,
  },
  [r`What does percent mean?`]: {
    question: r`A phone battery is at 40 percent. Which decimal means the same thing?`,
    options: [r`0.40`, r`4.00`, r`40.0`, r`0.04`],
    correctAnswer: 0,
    explanation: r`Percent means out of one hundred, so 40 percent is $40 \div 100 = 0.40$. Writing 0.04 moves the decimal point too far, and that is 4 percent. Writing 4.00 moves it only one place, and 40.0 does not change it at all.`,
  },
  [r`How do you find 20 percent of 60?`]: {
    question: r`A small theater has 80 seats, and 30 percent of them are full. How many seats are full?`,
    options: [r`240`, r`24`, r`56`, r`50`],
    correctAnswer: 1,
    explanation: r`"Of" means multiply: $0.30 \times 80 = 24$. Answering 50 subtracts 30 from 80. Answering 56 counts the empty seats, and 240 uses 3 instead of 0.30 for 30 percent.`,
  },
  [r`A 50 dollar jacket is 10 percent off. What are the two steps to find the sale price?`]: {
    question: r`A 40 dollar backpack is 30 percent off. What is the sale price?`,
    options: [r`52 dollars`, r`10 dollars`, r`12 dollars`, r`28 dollars`],
    correctAnswer: 3,
    explanation: r`First find the discount: 30 percent of 40 is 12 dollars. Then subtract: 40 minus 12 is 28 dollars. Answering 12 stops at the discount. Answering 10 subtracts 30 dollars instead of 30 percent, and 52 adds the discount.`,
  },
  [r`What is the most common mistake when setting up a proportion?`]: {
    question: r`Three pens cost 6 dollars. You want the cost $x$, in dollars, of 8 pens. Which proportion is set up correctly?`,
    options: [r`$\frac{3}{8} = \frac{x}{6}$`, r`$\frac{6}{3} = \frac{8}{x}$`, r`$\frac{3}{6} = \frac{8}{x}$`, r`$\frac{3}{6} = \frac{x}{8}$`],
    correctAnswer: 2,
    explanation: r`In $\frac{3}{6} = \frac{8}{x}$ pens are on top and dollars are on the bottom on both sides. Two of the wrong setups flip one side, so pens on one side line up with dollars on the other. In $\frac{3}{8} = \frac{x}{6}$ the left side starts with the first group of pens, but the right side starts with the second cost, so one side is flipped there too.`,
  },
  [r`What are the shortcuts for 50 percent and 10 percent of a number?`]: {
    question: r`There are 36 students in a room, and 50 percent of them wear glasses. How many wear glasses?`,
    options: [r`3.6`, r`72`, r`14`, r`18`],
    correctAnswer: 3,
    explanation: r`Fifty percent is half, so divide by 2: $36 \div 2 = 18$. Answering 3.6 uses the shortcut for 10 percent. Answering 14 subtracts 36 from 50, and 72 multiplies by 2 instead of dividing.`,
  },
}
