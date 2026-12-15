import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-linear-equations-inequalities-core-skills`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What happens to an inequality sign when you divide both sides by a negative number?`]: {
    question: r`Maya is solving $-4x < 20$. She divides both sides by $-4$. What should she write next?`,
    options: [r`$x < -5$`, r`$x < 5$`, r`$x > -5$`, r`$x > 5$`],
    correctAnswer: 2,
    explanation: r`Dividing 20 by $-4$ gives $-5$, and dividing by a negative number flips $<$ to $>$, so $x > -5$. Writing $x < -5$ forgets to flip the sign. The answers with 5 lose the negative on the number.`,
  },
  [r`What does it mean to "solve for $x$"?`]: {
    question: r`Four students were asked to solve an equation for $x$. Here is the last line each one wrote. Who is finished?`,
    options: [r`Ray: $x = 9$`, r`Tess: $2x = 18$`, r`Omar: $x - 1 = 8$`, r`Lily: $18 = 2x$`],
    correctAnswer: 0,
    explanation: r`Solving for $x$ means getting $x$ alone on one side, and only $x = 9$ does that. In $2x = 18$ and $18 = 2x$ the $x$ is still multiplied by 2. In $x - 1 = 8$ there is still a 1 to undo.`,
  },
  [r`What is the one rule you must follow when solving an equation?`]: {
    question: r`Leo is solving $x - 6 = 10$. He adds 6 to the left side. What must he do to the right side?`,
    options: [r`Subtract 6, to get 4`, r`Leave it alone, at 10`, r`Add 10, to get 20`, r`Add 6, to get 16`],
    correctAnswer: 3,
    explanation: r`Whatever you do to one side, you must do to the other side too. Leo added 6 on the left, so he adds 6 on the right: $10 + 6 = 16$. Subtracting 6, adding 10 or leaving the side alone would all break the balance.`,
  },
  [r`What is a variable?`]: {
    question: r`A bakery sells $n$ muffins today. The owner will not count them until tonight. What does the letter $n$ stand for?`,
    options: [r`The price of one muffin`, r`The number of muffins sold`, r`The name of the bakery`, r`The number 14, always`],
    correctAnswer: 1,
    explanation: r`A variable is a letter that stands for a number you do not know yet. Here that number is how many muffins were sold. It is not the price or a name, and it is not fixed at 14 just because n is the 14th letter.`,
  },
  [r`In $x + 7 = 12$, how do you get $x$ alone?`]: {
    question: r`A bag had $x$ apples in it. Sam put in 9 more, and now there are 15, so $x + 9 = 15$. What is $x$?`,
    options: [r`$6$`, r`$24$`, r`$9$`, r`$15$`],
    correctAnswer: 0,
    explanation: r`Subtract 9 from both sides: $x = 15 - 9 = 6$. Getting 24 comes from adding 9 instead of subtracting it. The 9 is only the apples Sam added, and 15 is the total after he added them.`,
  },
  [r`In $5x = 20$, how do you get $x$ alone?`]: {
    question: r`Movie tickets cost $x$ dollars each. Three tickets cost 27 dollars, so $3x = 27$. What is $x$?`,
    options: [r`$24$`, r`$30$`, r`$81$`, r`$9$`],
    correctAnswer: 3,
    explanation: r`$3x$ means 3 times $x$, so divide both sides by 3: $x = 27 \div 3 = 9$. Subtracting 3 gives 24 and adding 3 gives 30, but neither one undoes multiplying. Multiplying again gives 81.`,
  },
  [r`What is the first step to solve $2x + 5 = 13$?`]: {
    question: r`Ana wants to solve $3x + 4 = 19$. Which line should she have after a correct first step?`,
    options: [r`$3x = 23$`, r`$3x = 15$`, r`$7x = 19$`, r`$3x = 19$`],
    correctAnswer: 1,
    explanation: r`First undo the $+ 4$ by subtracting 4 from both sides: $3x = 19 - 4 = 15$. Getting 23 comes from adding 4. Writing $7x$ mixes the 3 and the 4, which are not like terms, and $3x = 19$ drops the 4 from one side only.`,
  },
  [r`How do you check that your answer to an equation is right?`]: {
    question: r`Ben solved $2x + 1 = 9$ and got $x = 4$. What should he do to check his answer?`,
    options: [r`Put 9 in for $x$ and see if $2x + 1$ is 4`, r`Put 4 in for $x$ and see if $2x + 1$ is 4`, r`Put 4 in for $x$ and see if $2x + 1$ is 9`, r`Put 1 in for $x$ and see if $2x + 1$ is 3`],
    correctAnswer: 2,
    explanation: r`To check, plug the answer into the original equation and see if both sides match: $2 \times 4 + 1 = 9$, so it works. Plugging in 9 or 1 tests a number that is not his answer. The left side should come out to 9, the right side, not to 4.`,
  },
}
