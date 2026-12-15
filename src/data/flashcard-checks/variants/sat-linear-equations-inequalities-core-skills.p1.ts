import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for `sat-linear-equations-inequalities-core-skills`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What happens to an inequality sign when you divide both sides by a negative number?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the solution of the inequality $-3x > 21$?`,
        options: [r`$x > -7$`, r`$x < -7$`, r`$x < 7$`, r`$x > 7$`],
        correctAnswer: 1,
        explanation: r`Divide both sides by $-3$: $21 \div (-3) = -7$, and the sign flips from $>$ to $<$. So $x < -7$. Keeping $>$ forgets the flip, and the answers with 7 lose the negative sign.`,
      },
      {
        question: r`Only one of these numbers makes $-5x < 30$ true. Which one is it?`,
        options: [r`$-6$`, r`$-8$`, r`$-10$`, r`$-4$`],
        correctAnswer: 3,
        explanation: r`Dividing by $-5$ flips the sign, so $x > -6$, and $-4$ is greater than $-6$. Check: $-5 \times (-4) = 20$, which is less than 30. The number $-6$ gives exactly 30, while $-8$ and $-10$ fit only if you forget to flip.`,
      },
      {
        question: r`The temperature changes by $-2x$ degrees in $x$ hours. The change must stay above $-16$ degrees, so $-2x > -16$. Which values of $x$ work?`,
        options: [r`$x < 8$`, r`$x > 8$`, r`$x < -8$`, r`$x > -8$`],
        correctAnswer: 0,
        explanation: r`Divide both sides by $-2$: $-16 \div (-2) = 8$, and the sign flips, so $x < 8$. Keeping $>$ forgets the flip. The answers with $-8$ miss that a negative divided by a negative is positive.`,
      },
      {
        question: r`Solve $-6x \le 18$ by dividing both sides by $-6$. What do you get?`,
        options: [r`$x \le -3$`, r`$x \ge 3$`, r`$x \ge -3$`, r`$x \le 3$`],
        correctAnswer: 2,
        explanation: r`$18 \div (-6) = -3$, and dividing by a negative flips $\le$ to $\ge$. So $x \ge -3$. Keeping $\le$ forgets the flip, and using 3 loses the negative sign on the number.`,
      },
      {
        question: r`Tom divided both sides of an inequality by $-4$ and correctly got $x > -2$. Which inequality did he start with?`,
        options: [r`$-4x < 8$`, r`$-4x > 8$`, r`$-4x < -8$`, r`$-4x > -8$`],
        correctAnswer: 0,
        explanation: r`Dividing $-4x < 8$ by $-4$ flips the sign and gives $x > -2$. Starting with $-4x > 8$ would give $x < -2$. Starting with $-8$ on the right would give a positive 2 instead of $-2$.`,
      },
      {
        question: r`The numbers that work in $-x < -9$ are found by dividing both sides by $-1$. What is the smallest whole number that works?`,
        options: [r`$9$`, r`$8$`, r`$0$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`Dividing by $-1$ flips the sign: $x > 9$. The smallest whole number greater than 9 is 10. The number 9 is not greater than itself, and 8 or 0 would fit only if the sign had not been flipped.`,
      },
    ],
  },
  [r`What does it mean to "solve for $x$"?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Kim solved an equation for $x$. Her last line is $x = 12$. What does that line tell her?`,
        options: [r`Adding 12 to $x$ makes the equation true`, r`Putting 12 in for $x$ makes the equation true`, r`The equation has 12 different answers`, r`The equation still needs 12 more steps`],
        correctAnswer: 1,
        explanation: r`When $x$ is alone on one side, the other side is its value, so 12 is the number that makes the equation true. It is not a number to add to $x$. It also does not count answers or steps.`,
      },
      {
        question: r`In which of these equations is $x$ already alone on one side?`,
        options: [r`$x + 4 = 7$`, r`$7 = x - 4$`, r`$x = 7 + 4$`, r`$4x = 7 + 1$`],
        correctAnswer: 2,
        explanation: r`In $x = 7 + 4$ there is nothing else on the side with $x$, so you only add to see that $x$ is 11. In $x + 4 = 7$ and $7 = x - 4$ a 4 is still next to $x$. In $4x = 7 + 1$ the $x$ is still multiplied by 4.`,
      },
    ],
  },
  [r`What is the one rule you must follow when solving an equation?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Priya has $4x = 28$. She divides the left side by 4 and writes $x = 28$. What did she do wrong?`,
        options: [r`She changed only one side of the equation`, r`She divided when she should have added 4`, r`She should have divided both sides by 28`, r`She should have put $x$ on the right side`],
        correctAnswer: 0,
        explanation: r`Dividing by 4 was a good choice, but she had to do it to both sides, which gives $x = 7$. Adding 4 or dividing by 28 would not get $x$ alone. It makes no difference which side $x$ is on.`,
      },
      {
        question: r`An equation is like a balanced scale. You take 3 pounds off the left pan. How do you keep the scale balanced?`,
        options: [r`Add 3 pounds to the right pan`, r`Take 6 pounds off the right pan`, r`Leave the right pan as it is`, r`Take 3 pounds off the right pan`],
        correctAnswer: 3,
        explanation: r`The two sides stay equal only if you do the exact same thing to both, so the right pan must lose 3 pounds too. Adding 3 or taking off 6 is a different change. Leaving the right pan alone makes it 3 pounds too heavy.`,
      },
    ],
  },
  [r`What is a variable?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Look at the equation $x + 3 = 11$. Which part of it is the variable?`,
        options: [r`$3$`, r`$11$`, r`$x$`, r`$+$`],
        correctAnswer: 2,
        explanation: r`The variable is the letter, because it stands for a number you do not know yet. The 3 and the 11 are numbers you already know. The plus sign only tells you what to do.`,
      },
      {
        question: r`Jo wants to write an equation about a book, but she does not know how many pages it has. How should she show the number of pages?`,
        options: [r`With the number 0 for now`, r`With a letter, such as $p$`, r`With an equals sign, $=$`, r`With a plus sign, $+$`],
        correctAnswer: 1,
        explanation: r`A variable is a letter that holds the place of a number you do not know yet, so $p$ can stand for the number of pages. Writing 0 would say the book has no pages. The signs $=$ and $+$ do not stand for numbers.`,
      },
    ],
  },
  [r`In $x + 7 = 12$, how do you get $x$ alone?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Nia had $x$ stickers. A friend gave her 12 more, and now she has 20, so $x + 12 = 20$. How many did she start with?`,
        options: [r`$32$`, r`$12$`, r`$20$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`Subtract 12 from both sides: $x = 20 - 12 = 8$. Adding 12 instead gives 32. The 12 is the number her friend gave her, and 20 is how many she has now.`,
      },
      {
        question: r`A hat is on sale for 5 dollars off. It now costs 9 dollars, so $x - 5 = 9$. What was the old price $x$, in dollars?`,
        options: [r`$14$`, r`$4$`, r`$45$`, r`$9$`],
        correctAnswer: 0,
        explanation: r`Undo the $- 5$ by adding 5 to both sides: $x = 9 + 5 = 14$. Subtracting 5 again gives 4. Multiplying gives 45, and 9 is the sale price, not the old price.`,
      },
      {
        question: r`Omar is solving $x + 30 = 100$. He subtracts 30 from both sides. What should he write?`,
        options: [r`$x = 130$`, r`$x = 30$`, r`$x = 70$`, r`$x = 100$`],
        correctAnswer: 2,
        explanation: r`The $+ 30$ on the left is undone, and the right side becomes $100 - 30 = 70$. Getting 130 comes from adding 30 on the right. Writing 30 uses the number he took away, and 100 forgets to change the right side.`,
      },
      {
        question: r`A plant is 6 inches tall. It needs to grow $x$ more inches to be 17 inches tall, so $x + 6 = 17$. What is $x$?`,
        options: [r`$23$`, r`$11$`, r`$17$`, r`$102$`],
        correctAnswer: 1,
        explanation: r`Subtract 6 from both sides: $x = 17 - 6 = 11$. Adding 6 gives 23 and multiplying by 6 gives 102. The 17 is the final height, not the amount of growth.`,
      },
      {
        question: r`A movie and a 10-minute cartoon last 2 hours in all. The movie lasts $x$ minutes, so $x + 10$ equals the total in minutes. What is $x$? (1 hour is 60 minutes.)`,
        options: [r`$110$`, r`$130$`, r`$90$`, r`$120$`],
        correctAnswer: 0,
        explanation: r`Two hours is 120 minutes, so $x + 10 = 120$ and $x = 120 - 10 = 110$. Adding 10 gives 130. Treating 2 hours as 100 minutes gives 90, and 120 forgets to take off the cartoon.`,
      },
      {
        question: r`This morning it was $x$ degrees. It got 7 degrees warmer, and now it is 3 degrees, so $x + 7 = 3$. What is $x$?`,
        options: [r`$4$`, r`$10$`, r`$-4$`, r`$-10$`],
        correctAnswer: 2,
        explanation: r`Subtract 7 from both sides: $x = 3 - 7 = -4$. Getting 4 subtracts in the wrong order. Adding 7 gives 10, and $-10$ adds the numbers and then puts a negative sign on them.`,
      },
    ],
  },
  [r`In $5x = 20$, how do you get $x$ alone?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Six friends split a dinner bill evenly. Each pays $x$ dollars and the bill is 42 dollars, so $6x = 42$. What is $x$?`,
        options: [r`$36$`, r`$7$`, r`$48$`, r`$252$`],
        correctAnswer: 1,
        explanation: r`Divide both sides by 6: $x = 42 \div 6 = 7$. Subtracting 6 gives 36 and adding 6 gives 48, but the 6 is multiplied by $x$, so you must divide. Multiplying by 6 gives 252.`,
      },
      {
        question: r`A bus drives $x$ miles every hour. In 4 hours it drives 200 miles, so $4x = 200$. What is $x$?`,
        options: [r`$196$`, r`$204$`, r`$800$`, r`$50$`],
        correctAnswer: 3,
        explanation: r`Divide both sides by 4: $x = 200 \div 4 = 50$ miles each hour. Subtracting 4 gives 196 and adding 4 gives 204. Multiplying by 4 gives 800, which goes the wrong way.`,
      },
      {
        question: r`Jade is solving $8x = 40$. She divides both sides by 8. What should she write?`,
        options: [r`$x = 32$`, r`$x = 5$`, r`$x = 48$`, r`$x = 40$`],
        correctAnswer: 1,
        explanation: r`The 8 is undone on the left, and the right side becomes $40 \div 8 = 5$. Getting 32 or 48 comes from subtracting or adding 8. Writing 40 divides only the left side.`,
      },
      {
        question: r`A pizza has $x$ slices. Four people share it equally and each gets 3 slices, so $\frac{x}{4} = 3$. What is $x$?`,
        options: [r`$12$`, r`$7$`, r`$1$`, r`$3$`],
        correctAnswer: 0,
        explanation: r`Here $x$ is divided by 4, so do the opposite and multiply both sides by 4: $x = 3 \times 4 = 12$. Adding 4 gives 7 and subtracting gives 1. The 3 is only one person's share.`,
      },
      {
        question: r`Five equal pieces of ribbon are 3 meters long in total. Each piece is $x$ centimeters, so $5x$ equals the total in centimeters. What is $x$? (1 meter is 100 centimeters.)`,
        options: [r`$300$`, r`$295$`, r`$1500$`, r`$60$`],
        correctAnswer: 3,
        explanation: r`Three meters is 300 centimeters, so $5x = 300$ and $x = 300 \div 5 = 60$. The 300 is the length of all five pieces together. Subtracting 5 gives 295, and multiplying by 5 gives 1500.`,
      },
      {
        question: r`What value of $x$ makes the equation $-2x = 18$ true?`,
        options: [r`$9$`, r`$20$`, r`$-9$`, r`$16$`],
        correctAnswer: 2,
        explanation: r`Divide both sides by $-2$: $x = 18 \div (-2) = -9$. Getting 9 loses the negative sign. Adding 2 gives 20 and subtracting 2 gives 16, but $x$ is multiplied, so you must divide.`,
      },
    ],
  },
  [r`What is the first step to solve $2x + 5 = 13$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A taxi charges 3 dollars to start plus 2 dollars a mile. A ride of $x$ miles costs 15 dollars, so $2x + 3 = 15$. What is $x$?`,
        options: [r`$9$`, r`$12$`, r`$6$`, r`$10$`],
        correctAnswer: 2,
        explanation: r`Subtract 3 from both sides to get $2x = 12$, then divide by 2 to get $x = 6$. Adding 3 first gives $2x = 18$ and 9. Stopping at 12 forgets to divide, and 10 subtracts the 2 instead of dividing by it.`,
      },
      {
        question: r`Which line comes from a correct first step in solving $5x - 10 = 25$?`,
        options: [r`$5x = 35$`, r`$5x = 15$`, r`$x - 10 = 5$`, r`$-5x = 25$`],
        correctAnswer: 0,
        explanation: r`Undo the $- 10$ by adding 10 to both sides: $5x = 25 + 10 = 35$. Subtracting 10 on the right gives 15. Writing $x - 10 = 5$ does not divide the 10 by 5, and $-5x$ wrongly joins $5x$ and $-10$.`,
      },
      {
        question: r`Find the value of $x$ that makes $4x + 8 = 20$ true.`,
        options: [r`$7$`, r`$12$`, r`$8$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`Subtract 8 from both sides to get $4x = 12$, then divide by 4 to get $x = 3$. Adding 8 first gives $4x = 28$ and 7. Stopping early gives 12, and subtracting 4 from 12 gives 8.`,
      },
      {
        question: r`Lena buys 3 notebooks for $x$ dollars each and a pen for 2 dollars. She pays 14 dollars, so $3x + 2 = 14$. What does one notebook cost, in dollars?`,
        options: [r`$12$`, r`$4$`, r`$9$`, r`$16$`],
        correctAnswer: 1,
        explanation: r`Subtract 2 for the pen to get $3x = 12$, then divide by 3 to get $x = 4$. The 12 is the cost of all three notebooks. Subtracting 3 from 12 gives 9, and adding 2 to 14 gives 16.`,
      },
      {
        question: r`Kai starts with $6x + 1 = 43$ and correctly gets $6x = 42$. What should he write next?`,
        options: [r`$x = 36$`, r`$x = 48$`, r`$x = 42$`, r`$x = 7$`],
        correctAnswer: 3,
        explanation: r`The $+ 1$ is already gone, so divide both sides by 6: $x = 42 \div 6 = 7$. Subtracting 6 gives 36 and adding 6 gives 48. Writing 42 drops the 6 without dividing the right side.`,
      },
      {
        question: r`What number does $x$ stand for in $2x + 9 = 1$?`,
        options: [r`$4$`, r`$-4$`, r`$5$`, r`$-8$`],
        correctAnswer: 1,
        explanation: r`Subtract 9 from both sides: $2x = 1 - 9 = -8$. Then divide by 2: $x = -4$. Getting 4 loses the negative sign, 5 comes from adding 9 first, and $-8$ forgets to divide by 2.`,
      },
    ],
  },
  [r`How do you check that your answer to an equation is right?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Dana thinks $x = 3$ solves $4x - 2 = 12$. She plugs in 3 and the left side comes out to 10. What does this tell her?`,
        options: [r`Her answer is wrong, since 10 is not 12`, r`Her answer is right, since 10 is near 12`, r`Her answer is right, since 10 is even`, r`Her answer is wrong, since 10 is not 3`],
        correctAnswer: 0,
        explanation: r`The two sides must come out exactly equal, and 10 is not equal to 12, so $x = 3$ is wrong. Being close or being even is not enough. The left side should be compared with 12, the right side, not with 3.`,
      },
      {
        question: r`Zoe solved $3x + 6 = 18$. Her second line was $3x = 24$, and her last line was $x = 8$. Where should she plug in 8 to check her work?`,
        options: [r`Into her second line, $3x = 24$`, r`Into her last line, $x = 8$`, r`Into her first line, $3x + 6 = 18$`, r`Into a new line, $3x = 18$`],
        correctAnswer: 2,
        explanation: r`Always check in the original equation. There, $3 \times 8 + 6 = 30$, not 18, so she finds that she made a mistake. The lines $3x = 24$ and $x = 8$ came after the mistake, so 8 works in them, and $3x = 18$ leaves out the 6.`,
      },
    ],
  },
}
