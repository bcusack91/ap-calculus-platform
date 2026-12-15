import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-systems-linear-equations-core-skills`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`How do you check the solution to a system?`]: {
    question: r`Tia thinks $(3, 1)$ solves the system $x + y = 4$ and $x - y = 1$. She plugs it into both equations. What does she find?`,
    options: [r`It works in the second equation only`, r`It works in both of the equations`, r`It works in the first equation only`, r`It works in neither of the equations`],
    correctAnswer: 2,
    explanation: r`In the first equation, $3 + 1 = 4$, which is true. In the second, $3 - 1 = 2$, not 1, so it fails. The solution of a system must make both equations true, so $(3, 1)$ is not the solution.`,
  },
  [r`What is a system of equations?`]: {
    question: r`Two numbers add up to 12. The same two numbers have a difference of 2. Which system shows this?`,
    options: [r`$x + y = 2$ and $x - y = 12$`, r`$x + y = 12$ and $x - y = 2$`, r`$x + y = 12$ and $a - b = 2$`, r`$x - y = 12$ and $x - y = 2$`],
    correctAnswer: 1,
    explanation: r`Both facts are about the same two numbers, so both equations use the same $x$ and $y$: one adds to 12 and one subtracts to 2. Swapping the 12 and the 2 changes the facts. Using $a$ and $b$ brings in new numbers, and subtracting twice loses the sum.`,
  },
  [r`What does the solution to a system look like?`]: {
    question: r`Eve buys $x$ apples and $y$ pears. She buys 9 pieces of fruit, so $x + y = 9$, and 6 are apples, so $x = 6$. Which point $(x, y)$ fits both facts?`,
    options: [r`$(3, 6)$`, r`$(6, 9)$`, r`$(5, 4)$`, r`$(6, 3)$`],
    correctAnswer: 3,
    explanation: r`The solution is the one pair that makes both equations true: $x$ is 6, and $6 + 3 = 9$. The point $(3, 6)$ has the numbers switched. The point $(6, 9)$ works only in $x = 6$, and $(5, 4)$ works only in $x + y = 9$.`,
  },
  [r`When should you use substitution?`]: {
    question: r`Which system is ready for substitution right away, with no other steps first?`,
    options: [r`$y = 2x$ and $x + y = 12$`, r`$x + y = 8$ and $x - y = 2$`, r`$2x + y = 9$ and $x - y = 3$`, r`$3x + y = 7$ and $x - y = 1$`],
    correctAnswer: 0,
    explanation: r`The equation $y = 2x$ already says what $y$ is, so you can put $2x$ in place of $y$ in the other equation. In the other systems no variable is alone yet. They each have $+y$ and $-y$, so adding them is the quicker way.`,
  },
  [r`When should you add the two equations together?`]: {
    question: r`In which system do the $y$ terms cancel when you add the two equations straight down?`,
    options: [r`$x + y = 9$ and $2x + y = 14$`, r`$x - y = 5$ and $3x - y = 19$`, r`$x + y = 5$ and $x + 2y = 9$`, r`$x + y = 9$ and $x - y = 5$`],
    correctAnswer: 3,
    explanation: r`Adding cancels $y$ when one equation has $+y$ and the other has $-y$, because $y - y = 0$. If both have $+y$ or both have $-y$, adding gives $2y$ or $-2y$ instead. Adding $y$ and $2y$ gives $3y$.`,
  },
  [r`If $x + y = 10$ and $x - y = 4$, what is the first step?`]: {
    question: r`A team played 20 games. It won $x$ and lost $y$, so $x + y = 20$. It won 6 more than it lost, so $x - y = 6$. How many games did it win?`,
    options: [r`$26$`, r`$13$`, r`$14$`, r`$7$`],
    correctAnswer: 1,
    explanation: r`Add the equations straight down: $2x = 26$, so $x = 13$. Stopping at 26 forgets to divide by 2. Subtracting 6 from 20 gives 14, and 7 is the number of losses.`,
  },
  [r`After you find $x$, how do you find $y$?`]: {
    question: r`You are solving a system and find that $x = 4$. One of the equations is $x + y = 11$. What is $y$?`,
    options: [r`$7$`, r`$15$`, r`$4$`, r`$44$`],
    correctAnswer: 0,
    explanation: r`Put 4 in for $x$: $4 + y = 11$, so $y = 11 - 4 = 7$. Adding 4 to 11 gives 15 and multiplying gives 44. The 4 is the value of $x$, not $y$.`,
  },
  [r`In the point $(5, 2)$, which number is $x$?`]: {
    question: r`In a ticket problem, $x$ is the number of adult tickets and $y$ is the number of child tickets. The solution is $(8, 3)$. How many adult tickets were sold?`,
    options: [r`$3$`, r`$11$`, r`$8$`, r`$24$`],
    correctAnswer: 2,
    explanation: r`The first number in a point is always $x$, and $x$ is the number of adult tickets, so the answer is 8. The 3 is $y$, the child tickets. Adding gives 11, which is all the tickets, and multiplying gives 24.`,
  },
}
