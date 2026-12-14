import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-numbers-fractions-percents-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`How do you test whether a number such as 91 is prime, and what is the only even prime?`]: {
    question: r`To decide whether 221 is prime, a student divides by the primes up to its square root. What is the smallest prime factor of 221?`,
    options: [r`$7$`, r`$11$`, r`$13$`, r`$17$`],
    correctAnswer: 2,
    explanation: r`The square root of 221 is just under 15, so test 2, 3, 5, 7, 11 and 13. Only 13 divides it: $221 = 13 \times 17$, so 221 is not prime. 7 and 11 leave remainders ($7 \times 31 = 217$ and $11 \times 20 = 220$), and 17 is a factor but not the smallest one.`,
  },
  [r`With $24 = 2^3 \times 3$ and $60 = 2^2 \times 3 \times 5$, what are the GCF and the LCM, and which one does an equal-groups problem want?`]: {
    question: r`Using prime factorizations, what is the least common multiple of 36 and 90?`,
    options: [r`$180$`, r`$18$`, r`$540$`, r`$3{,}240$`],
    correctAnswer: 0,
    explanation: r`$36 = 2^2 \times 3^2$ and $90 = 2 \times 3^2 \times 5$. The LCM takes every prime at its highest power: $2^2 \times 3^2 \times 5 = 180$. 18 is the GCF (shared primes, lowest powers), 540 adds the powers of 3 to get $3^3$, and 3,240 is the product $36 \times 90$, a common multiple but not the least.`,
  },
  [r`How many positive integers less than 100 are multiples of both 6 and 8?`]: {
    question: r`What is the smallest number greater than 100 that is a multiple of both 10 and 15?`,
    options: [r`$105$`, r`$110$`, r`$150$`, r`$120$`],
    correctAnswer: 3,
    explanation: r`Every common multiple of 10 and 15 is a multiple of their LCM, 30: 30, 60, 90, 120, and so on. The first one past 100 is 120. 150 uses the product $10 \times 15$ as if it were the LCM, 110 is a multiple of 10 only, and 105 is a multiple of 15 only.`,
  },
  [r`If $n$ is odd, which of $n^2$, $3n$, $n + 4$ and $7n + 1$ must be even?`]: {
    question: r`The product of two whole numbers $x$ and $y$ is odd. Which expression has an even value for every such pair?`,
    options: [r`$x + 2y$`, r`$x + y$`, r`$xy + 2$`, r`$x^2y$`],
    correctAnswer: 1,
    explanation: r`A product is odd only when both factors are odd, so $x$ and $y$ are both odd, and odd + odd is even (test $x = 3$, $y = 5$: the sum is 8). $x + 2y$ and $xy + 2$ are each an odd number plus an even number, so they are odd. $x^2y$ is a product of odd numbers, so it is odd too.`,
  },
  [r`What is $30 - 18 \div 3 \times 2 + 4$, and what is the order-of-operations trap?`]: {
    question: r`Following the order of operations, what is the value of $48 \div (2 + 6) \times 3 - 2^2$?`,
    options: [r`$-2$`, r`$14$`, r`$38$`, r`$256$`],
    correctAnswer: 1,
    explanation: r`Parentheses first: $2 + 6 = 8$. Then the exponent, $2^2 = 4$. Divide and multiply left to right: $48 \div 8 = 6$ and $6 \times 3 = 18$, so $18 - 4 = 14$. $-2$ multiplies $8 \times 3$ before dividing, 38 ignores the parentheses, and 256 subtracts before squaring, $(18 - 2)^2$.`,
  },
  [r`What does $|a - b|$ mean on a number line, and which numbers are 5 units from $-2$?`]: {
    question: r`On a number line, point $P$ is at $-8$ and point $Q$ is at 5. What is the distance between $P$ and $Q$?`,
    options: [r`$-13$`, r`$-3$`, r`$3$`, r`$13$`],
    correctAnswer: 3,
    explanation: r`The distance is $|-8 - 5| = |-13| = 13$: 8 units to reach 0 and 5 more to reach $Q$. 3 comes from $-8 + 5$, which adds where it should subtract. $-13$ and $-3$ are negative, but a distance is an absolute value and is never negative.`,
  },
  [r`How do you add $\frac{5}{6} + \frac{3}{8}$, and how do you subtract mixed numbers such as $3\frac{1}{4} - 1\frac{2}{3}$?`]: {
    question: r`What is the value of $\frac{2}{3} + \frac{5}{8} - \frac{1}{4}$?`,
    options: [r`$1\frac{1}{24}$`, r`$\frac{6}{7}$`, r`$1\frac{7}{24}$`, r`$\frac{1}{4}$`],
    correctAnswer: 0,
    explanation: r`With the common denominator 24: $\frac{16}{24} + \frac{15}{24} - \frac{6}{24} = \frac{25}{24} = 1\frac{1}{24}$. $\frac{6}{7}$ works straight across, $\frac{2 + 5 - 1}{3 + 8 - 4}$. $1\frac{7}{24}$ adds all three fractions, and $\frac{1}{4}$ changes each denominator to 24 without scaling the numerators.`,
  },
  [r`A ribbon $5\frac{1}{4}$ yards long is cut into pieces $\frac{3}{8}$ yard long. Which operation finds the number of pieces, and how is it done?`]: {
    question: r`A bag holds $5\frac{1}{2}$ pounds of birdseed, and each feeder takes $\frac{3}{4}$ pound. How many feeders can be filled completely?`,
    options: [r`$8$`, r`$4$`, r`$7$`, r`$6$`],
    correctAnswer: 2,
    explanation: r`"How many fit" means divide: $\frac{11}{2} \div \frac{3}{4} = \frac{11}{2} \times \frac{4}{3} = \frac{44}{6} = 7\frac{1}{3}$, so 7 feeders are filled completely. 8 rounds up, but the eighth feeder would get only a third of what it needs. 4 multiplies the amounts ($\frac{33}{8}$) instead of flipping the divisor, and 6 drops the half pound.`,
  },
  [r`Dev reads $\frac{2}{5}$ of a book, then $\frac{1}{3}$ of the remaining pages, and 80 pages are left. How long is the book?`]: {
    question: r`A warehouse holds 600 boxes. One quarter of them are shipped on Monday, and two thirds of the boxes still there are shipped on Tuesday. How many boxes are shipped on Tuesday?`,
    options: [r`$400$`, r`$150$`, r`$50$`, r`$300$`],
    correctAnswer: 3,
    explanation: r`After Monday, $\frac{3}{4} \times 600 = 450$ boxes remain, and Tuesday ships $\frac{2}{3}$ of those: 300 boxes. 400 takes $\frac{2}{3}$ of all 600, but the fraction is of the remainder. 150 is what is left after Tuesday, and 50 is what would be left if both fractions were of the whole.`,
  },
  [r`Order $\frac{4}{7}$, $0.56$, $\frac{5}{9}$ and $0.6$ from least to greatest. What is the reliable method?`]: {
    question: r`Which of the following numbers lies between $\frac{2}{7}$ and $\frac{1}{3}$ on the number line?`,
    options: [r`$0.285$`, r`$0.31$`, r`$0.34$`, r`$0.335$`],
    correctAnswer: 1,
    explanation: r`To four places, $\frac{2}{7} \approx 0.2857$ and $\frac{1}{3} \approx 0.3333$, and only 0.3100 falls between them. 0.2850 is just below $\frac{2}{7}$ and 0.3350 is just above $\frac{1}{3}$, which shows only when every number has the same number of places. 0.34 is also above $\frac{1}{3}$.`,
  },
  [r`$\frac{1}{7} = 0.142857142857...$, with the block 142857 repeating. What is the 20th digit after the decimal point?`]: {
    question: r`The decimal form of $\frac{4}{27}$ is $0.148148148...$, with the block 148 repeating. What is the sum of the first 20 digits after the decimal point?`,
    options: [r`$78$`, r`$79$`, r`$83$`, r`$91$`],
    correctAnswer: 2,
    explanation: r`The block 148 has 3 digits with sum 13, and $20 \div 3 = 6$ remainder 2. Six full blocks give $6 \times 13 = 78$, and the remainder adds the first two digits of the next block, $1 + 4$, for 83. 78 ignores the remainder, 79 adds only one extra digit, and 91 counts a seventh full block.`,
  },
  [r`Translate "42 is 30% of what number?" into an equation. What is the number, and what is the trap?`]: {
    question: r`In a parking lot, 18 cars are red, and the red cars make up 12% of all the cars in the lot. How many cars are in the lot?`,
    options: [r`$150$`, r`$2.16$`, r`$1.5$`, r`$216$`],
    correctAnswer: 0,
    explanation: r`Translate: $18 = 0.12x$, so $x = 18 \div 0.12 = 150$ cars. 2.16 multiplies $18 \times 0.12$, but the whole follows "of" and must be larger than the part. 216 multiplies by 12 instead of dividing by 0.12, and 1.5 divides 18 by 12 without converting the percent.`,
  },
  [r`An 80-dollar coat is 25% off, and a 6% tax is charged on the sale price. What is the total, and how do percent changes made one after another combine?`]: {
    question: r`A town's population grew by 10% in one year and by another 10% the next year. By what percent did the population grow over the two years?`,
    options: [r`$20\%$`, r`$10\%$`, r`$21\%$`, r`$121\%$`],
    correctAnswer: 2,
    explanation: r`Each 10% rise multiplies by 1.10: $1.10 \times 1.10 = 1.21$, so the population grew 21%. 20% adds the two percents, but the second 10% is taken of a larger population. 121% is the final population as a percent of the start, not the growth, and 10% counts only one year.`,
  },
  [r`A club has 200 members, and 70% are students. 20% of the students and 50% of the other members ran a race. What percent of all members ran?`]: {
    question: r`A survey reached 120 adults and 80 teenagers. Of these, 25% of the adults and 60% of the teenagers said they read comics. What percent of all 200 people said they read comics?`,
    options: [r`$39\%$`, r`$42.5\%$`, r`$85\%$`, r`$35\%$`],
    correctAnswer: 0,
    explanation: r`Find the counts: $0.25 \times 120 = 30$ adults and $0.60 \times 80 = 48$ teenagers, so 78 of 200 people, which is 39%. 42.5% averages the two percents, which works only when the groups are the same size. 85% adds the percents, and 35% subtracts them.`,
  },
  [r`A price rises from 60 dollars to 75 dollars, then falls back to 60 dollars. What are the two percent changes, and why do they differ?`]: {
    question: r`Store A sells a game for 40 dollars, and Store B sells the same game for 50 dollars. Which statement is true?`,
    options: [r`B's price is 20% more than A's`, r`A's price is 20% less than B's`, r`A's price is 25% less than B's`, r`B's price is 10% more than A's`],
    correctAnswer: 1,
    explanation: r`The base is the price you compare against. A's price is 10 dollars below B's, and $\frac{10}{50} = 20\%$, so A's price is 20% less than B's. Measured from A, the same 10 dollars is $\frac{10}{40} = 25\%$, so B's price is 25% more than A's: not 20% or 10% more, and A's price is not 25% less.`,
  },
  [r`After a 15% discount, a bike costs 340 dollars. What was the original price, and what is the trap?`]: {
    question: r`After a 25% raise, a worker earns 20 dollars per hour. What was the worker's hourly pay, in dollars, before the raise?`,
    options: [r`$15$`, r`$25$`, r`$19.75$`, r`$16$`],
    correctAnswer: 3,
    explanation: r`The new pay is 125% of the old pay: $1.25x = 20$, so $x = 20 \div 1.25 = 16$ dollars. 15 takes 25% of the new pay off, but the raise was 25% of the old pay. 25 multiplies by the multiplier instead of dividing, and 19.75 subtracts a quarter of a dollar instead of undoing a percent.`,
  },
}
