import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for `sat-systems-linear-equations-core-skills`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`How do you check the solution to a system?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Marcus is checking $(2, 6)$ for the system $x + y = 8$ and $y = 3x$. He finds that $2 + 6 = 8$ is true. What should he do next?`,
        options: [r`Put $(6, 2)$ into $x + y = 8$ as well`, r`Put $(2, 6)$ into $y = 3x$ as well`, r`Put $(2, 6)$ into $x + y = 8$ again`, r`Stop, because one check is enough`],
        correctAnswer: 1,
        explanation: r`The pair must make both equations true, so he still has to test $y = 3x$. There, $6 = 3 \times 2$ is true, so the pair passes. Testing the first equation again or stopping early says nothing about the second one, and $(6, 2)$ is a different point.`,
      },
      {
        question: r`Jen plugs a pair into both equations of a system. The first gives $10 = 10$. The second gives $7 = 5$. What does this mean?`,
        options: [r`The pair is the solution`, r`The pair is half the solution`, r`The pair should be added up`, r`The pair is not the solution`],
        correctAnswer: 3,
        explanation: r`The line $7 = 5$ is false, so the pair fails the second equation and is not the solution. Working in just one equation is not enough. There is no such thing as half a solution, and adding the numbers does not check anything.`,
      },
    ],
  },
  [r`What is a system of equations?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Gina says that $x$ is 3 in the first equation of a system and 5 in the second equation. What is wrong with that?`,
        options: [r`$x$ must be larger in the first equation`, r`$x$ must be zero in one of the equations`, r`$x$ must be the same number in both equations`, r`$x$ must be an even number in both equations`],
        correctAnswer: 2,
        explanation: r`The two equations in a system are true at the same time and share the same $x$ and $y$. So $x$ cannot be 3 in one and 5 in the other. There is no rule that $x$ must be larger, zero or even.`,
      },
      {
        question: r`A taco costs $x$ dollars and a drink costs $y$ dollars. Two orders give the system $x + y = 7$ and $2x + y = 11$. What must be true?`,
        options: [r`The same two prices fit both orders`, r`Each order has its own two prices`, r`Both orders cost the same amount`, r`Both orders have just one taco`],
        correctAnswer: 0,
        explanation: r`In a system, $x$ and $y$ mean the same thing in both equations, so one taco price and one drink price must fit both orders. The orders cost 7 and 11 dollars, so the totals differ. The $2x$ shows that the second order has two tacos.`,
      },
    ],
  },
  [r`What does the solution to a system look like?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The two lines of a system cross at the point $(2, 7)$. What does this tell you?`,
        options: [r`$x = 7$ and $y = 2$ make both equations true`, r`$x = 2$ and $y = 7$ make only one equation true`, r`$x = 2$ makes one true and $y = 7$ the other`, r`$x = 2$ and $y = 7$ make both equations true`],
        correctAnswer: 3,
        explanation: r`The crossing point is on both lines, so its pair makes both equations true. The first number is $x$, so $x = 2$ and $y = 7$, not the other way around. The pair works together as one solution for both equations, not just one of them.`,
      },
      {
        question: r`Ana solved a system with $x$ and $y$. For her answer she wrote only $x = 4$. What is missing?`,
        options: [r`A second value of $x$ to go with it`, r`The value of $y$ that goes with it`, r`The sum of the two equations`, r`The name of the first equation`],
        correctAnswer: 1,
        explanation: r`The solution of a system is a point $(x, y)$, so she needs both numbers. She has $x$ and must still find $y$. A crossing point has just one $x$ value, and the sum of the equations is a step, not part of the answer.`,
      },
    ],
  },
  [r`When should you use substitution?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A system has $y = 3x$ and $x + y = 8$. Which line shows the first equation put correctly into the second?`,
        options: [r`$x + 3x = 8$`, r`$3x + y = 8$`, r`$x + 3 = 8$`, r`$3x + 3x = 8$`],
        correctAnswer: 0,
        explanation: r`Since $y$ is the same as $3x$, take out $y$ and write $3x$ in its place: $x + 3x = 8$. Writing $3x + y$ replaces the $x$ instead. Writing only 3 leaves out the $x$, and $3x + 3x$ replaces both letters.`,
      },
      {
        question: r`Pat has the system $y = 4$ and $2x + y = 10$. Why is substitution a good choice?`,
        options: [r`The two equations are exactly the same`, r`The first equation already gives $x$`, r`The first equation already gives $y$`, r`The second equation has no $y$ in it`],
        correctAnswer: 2,
        explanation: r`Substitution is easy when one equation already tells you a variable, and $y = 4$ does that. You put 4 in for $y$ in the other equation. The first equation says nothing about $x$, the second one does have a $y$, and the two are not the same.`,
      },
    ],
  },
  [r`When should you add the two equations together?`]: {
    kind: 'concept',
    more: [
      {
        question: r`You add $3x + y = 10$ and $x - y = 2$ straight down. What happens?`,
        options: [r`The $x$ terms cancel, leaving $2y = 12$`, r`The $y$ terms cancel, leaving $4x = 12$`, r`The $y$ terms cancel, leaving $2x = 8$`, r`No terms cancel, leaving $4x + 2y = 12$`],
        correctAnswer: 1,
        explanation: r`The $+y$ and $-y$ add to 0, the $x$ terms add to $4x$, and $10 + 2 = 12$. The $x$ terms do not cancel because both are positive. Getting $2x = 8$ subtracts instead of adding, and $4x + 2y$ misses the minus sign on $y$.`,
      },
      {
        question: r`One equation in a system is $x + y = 12$. Which second equation makes the $y$ terms cancel when you add?`,
        options: [r`$2x + y = 6$`, r`$2x + 3y = 6$`, r`$2x - y = 6$`, r`$x + 2y = 6$`],
        correctAnswer: 2,
        explanation: r`The first equation has $+y$, so the second one needs $-y$ for them to add to 0. Adding $2x + y = 6$ would give $2y$. Adding $3y$ gives $4y$, and adding $2y$ gives $3y$, so nothing cancels.`,
      },
    ],
  },
  [r`If $x + y = 10$ and $x - y = 4$, what is the first step?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A system is $x + y = 12$ and $x - y = 2$. You add the equations straight down. What do you get?`,
        options: [r`$2x = 10$`, r`$2y = 14$`, r`$x = 14$`, r`$2x = 14$`],
        correctAnswer: 3,
        explanation: r`The $y$ terms cancel, $x + x = 2x$, and $12 + 2 = 14$, so $2x = 14$. Getting 10 subtracts the right sides. The $y$ terms are the ones that cancel, so $2y$ is wrong, and $x = 14$ forgets that there are two $x$ terms.`,
      },
      {
        question: r`Ana has $x$ cards and Ben has $y$ cards. Together they have 30, so $x + y = 30$. Ana has 10 more, so $x - y = 10$. How many cards does Ana have?`,
        options: [r`$20$`, r`$10$`, r`$40$`, r`$15$`],
        correctAnswer: 0,
        explanation: r`Add the equations: $2x = 40$, so $x = 20$. The 10 is how many Ben has. Stopping at 40 forgets to divide by 2, and 15 splits the 30 evenly, which leaves out that Ana has more.`,
      },
      {
        question: r`A mom is $x$ years old and her son is $y$ years old. Their ages give $x + y = 40$ and $x - y = 24$. How old is the son?`,
        options: [r`$32$`, r`$16$`, r`$8$`, r`$64$`],
        correctAnswer: 2,
        explanation: r`Add the equations: $2x = 64$, so $x = 32$. Then $32 + y = 40$, so $y = 8$. The 32 is the mom's age, 64 is $2x$, and 16 comes from subtracting 24 from 40 without dividing by 2.`,
      },
      {
        question: r`Add the equations $2x + y = 11$ and $x - y = 4$ straight down. What is the value of $x$?`,
        options: [r`$15$`, r`$5$`, r`$7$`, r`$1$`],
        correctAnswer: 1,
        explanation: r`Adding gives $3x = 15$, so $x = 5$. Stopping at 15 forgets to divide by 3. Subtracting 4 from 11 gives 7, and 1 is the value of $y$.`,
      },
      {
        question: r`The second equation of a system is $x - y = 8$. Adding it to the first equation gives $2x = 18$. If the first equation is $x + y = k$, what is $k$?`,
        options: [r`$26$`, r`$9$`, r`$18$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`The right sides were added, so $k + 8 = 18$ and $k = 10$. Adding 8 to 18 gives 26, which goes the wrong way. The 9 is the value of $x$, and 18 is the total after adding.`,
      },
      {
        question: r`A 2-meter rope is cut into two pieces, $x$ and $y$ centimeters long. The longer piece $x$ is 40 centimeters longer than $y$. How long is $x$, in centimeters? (1 meter is 100 centimeters.)`,
        options: [r`$120$`, r`$240$`, r`$160$`, r`$80$`],
        correctAnswer: 0,
        explanation: r`The rope is 200 centimeters, so $x + y = 200$ and $x - y = 40$. Adding gives $2x = 240$, so $x = 120$. Stopping at 240 forgets to divide by 2, 160 is $200 - 40$, and 80 is the shorter piece.`,
      },
    ],
  },
  [r`After you find $x$, how do you find $y$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In a system, you find that $x = 10$. One of the equations is $x - y = 4$. What is $y$?`,
        options: [r`$14$`, r`$-6$`, r`$6$`, r`$4$`],
        correctAnswer: 2,
        explanation: r`Put 10 in for $x$: $10 - y = 4$, so $y = 6$, because $10 - 6 = 4$. Adding 4 to 10 gives 14. Getting $-6$ loses track of the minus sign on $y$, and 4 is just the right side of the equation.`,
      },
      {
        question: r`Mo solves a system and gets $x = 5$. He puts it into $2x + y = 13$. What is $y$?`,
        options: [r`$8$`, r`$3$`, r`$23$`, r`$10$`],
        correctAnswer: 1,
        explanation: r`Put 5 in for $x$: $2 \times 5 + y = 13$, so $10 + y = 13$ and $y = 3$. Getting 8 forgets to multiply 5 by 2. Adding 10 to 13 gives 23, and 10 is only the value of $2x$.`,
      },
      {
        question: r`A system has the equation $y = 4x$, and you already know that $x = 3$. What is $y$?`,
        options: [r`$12$`, r`$7$`, r`$43$`, r`$1$`],
        correctAnswer: 0,
        explanation: r`Put 3 in for $x$: $y = 4 \times 3 = 12$. Adding gives 7 and subtracting gives 1, but $4x$ means 4 times $x$. Writing the digits next to each other gives 43, which is not multiplying.`,
      },
      {
        question: r`A class of 25 students has $x$ walkers and $y$ bus riders, so $x + y = 25$. You solve and find $x = 9$. How many students ride the bus?`,
        options: [r`$34$`, r`$9$`, r`$25$`, r`$16$`],
        correctAnswer: 3,
        explanation: r`Put 9 in for $x$: $9 + y = 25$, so $y = 25 - 9 = 16$. Adding 9 to 25 gives 34. The 9 is the number of walkers, and 25 is the whole class.`,
      },
      {
        question: r`You know that $x = 2$ in a system. Use the equation $3x + 2y = 16$ to find $y$.`,
        options: [r`$10$`, r`$5$`, r`$11$`, r`$7$`],
        correctAnswer: 1,
        explanation: r`Put 2 in for $x$: $6 + 2y = 16$, so $2y = 10$ and $y = 5$. Stopping at 10 forgets to divide by 2. Getting 11 subtracts 3 and 2 from 16, and 7 forgets to multiply the 2 by 3.`,
      },
      {
        question: r`Solving a system gives $x = 8$. One of the equations is $x + y = 5$. What is $y$?`,
        options: [r`$3$`, r`$13$`, r`$-3$`, r`$-13$`],
        correctAnswer: 2,
        explanation: r`Put 8 in for $x$: $8 + y = 5$, so $y = 5 - 8 = -3$. Getting 3 subtracts in the wrong order. Adding 8 and 5 gives 13, and $-13$ adds them and then puts on a negative sign.`,
      },
    ],
  },
  [r`In the point $(5, 2)$, which number is $x$?`]: {
    kind: 'concept',
    more: [
      {
        question: r`On a game map, the point $(x, y)$ means walk $x$ steps east, then $y$ steps north. How do you get from $(0, 0)$ to $(2, 7)$?`,
        options: [r`7 steps east, then 2 steps north`, r`2 steps east, then 2 steps north`, r`9 steps east, then 0 steps north`, r`2 steps east, then 7 steps north`],
        correctAnswer: 3,
        explanation: r`The first number is $x$, so go 2 steps east, and the second number is $y$, so go 7 steps north. Going 7 east and 2 north switches the numbers. Using 2 twice ignores the 7, and 9 comes from adding the numbers.`,
      },
      {
        question: r`Al solved a system. He found $y = 6$ first, and then $x = 1$. Which point should he write?`,
        options: [r`$(1, 6)$`, r`$(6, 1)$`, r`$(6, 6)$`, r`$(1, 1)$`],
        correctAnswer: 0,
        explanation: r`In a point, $x$ is always written first, so the answer is $(1, 6)$. It does not matter that he found $y$ first, which is the mistake behind $(6, 1)$. The points $(6, 6)$ and $(1, 1)$ each use one number twice.`,
      },
    ],
  },
}
