import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-math-pacing-strategy-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`First pass on ACT Math: you have read a question twice, or spent about 90 seconds, and still have no plan. What do you do?`]: {
    question: r`On a first pass through a 45-question math test, Dev has spent 90 seconds on question 14 and still has no plan for solving it. Which move is best?`,
    options: [r`Leave 14 blank and come back to it later`, r`Keep working 14 until it is fully solved`, r`Bubble a guess, circle 14 and go on to 15`, r`Skip to question 45 and work backward`],
    correctAnswer: 2,
    explanation: r`After two reads or about 90 seconds with no plan, bubble a guess, circle the number and move on; the second pass brings Dev back if time allows. Leaving 14 blank risks never returning to it, and a wrong answer costs nothing. Grinding on 14 spends time the easier questions need, and working backward from 45 starts with the hardest questions.`,
  },
  [r`ACT Math gives 45 questions in 50 minutes. About how long is that per question, and which question should you have reached by minutes 19, 31 and 43?`]: {
    question: r`On a 45-question, 50-minute math test, Kai has just finished question 22 when minute 31 begins. Using the pacing checkpoints, how many questions behind pace is Kai?`,
    options: [r`8`, r`9`, r`18`, r`23`],
    correctAnswer: 0,
    explanation: r`The checkpoint for minute 31 is question 30, and $30 - 22 = 8$, so Kai is 8 questions behind. 9 subtracts 22 from 31, mixing minutes with question numbers. 18 measures against question 40, the checkpoint for minute 43, and 23 is the number of questions left in the whole test.`,
  },
  [r`A rectangle problem asks for the area, and the width and length you find on the way are both answer choices. How do you avoid the partial answer?`]: {
    question: r`Ben and Ali sold 84 raffle tickets in all, and Ben sold 3 times as many as Ali. How many more tickets did Ben sell than Ali?`,
    options: [r`21`, r`42`, r`63`, r`28`],
    correctAnswer: 1,
    explanation: r`Ali sold $\frac{84}{4} = 21$ and Ben sold $3 \times 21 = 63$, and "how many more" asks for the difference: $63 - 21 = 42$. 21 and 63 are the two amounts found on the way, correct numbers that answer a different question. 28 divides 84 by 3 instead of by the 4 equal parts.`,
  },
  [r`The question gives $3x + 1 = 13$ and asks for the value of $3x - 5$. Do you solve for $x$?`]: {
    question: r`Without solving for $n$, use the equation $2(n + 5) = 26$ to find the value of $4n + 20$.`,
    options: [r`8`, r`13`, r`104`, r`52`],
    correctAnswer: 3,
    explanation: r`$4n + 20 = 4(n + 5)$, and $n + 5 = 13$, so $4n + 20 = 52$ without finding $n$. 8 is $n$ itself and 13 is $n + 5$, both stops short of the expression asked for. 104 multiplies 26 by 4, treating 26 as the value of $n + 5$.`,
  },
  [r`1 yard = 3 feet. How many square feet are in 1 square yard, and how many cubic feet are in 1 cubic yard?`]: {
    question: r`A wall is 12 feet long and 9 feet high. One quart of paint covers 4 square yards. How many quarts are needed to cover the wall once? (1 yard = 3 feet)`,
    options: [r`3`, r`9`, r`27`, r`12`],
    correctAnswer: 0,
    explanation: r`The wall is $12 \times 9 = 108$ square feet, and 1 square yard is $3^2 = 9$ square feet, so it is 12 square yards, which needs $12 \div 4 = 3$ quarts. 9 divides by 3, the length factor, and 27 never converts the square feet. 12 is the area in square yards, a partial answer.`,
  },
  [r`A question asks which choice is NOT a solution (or uses EXCEPT or LEAST). How do you work it, and what is the trap?`]: {
    question: r`Each of the following is a possible value of $n$ if $n^2 < 30$ EXCEPT:`,
    options: [r`$-5$`, r`$0$`, r`$5$`, r`$6$`],
    correctAnswer: 3,
    explanation: r`Test every choice: $(-5)^2 = 25$, $0^2 = 0$ and $5^2 = 25$ are all less than 30, but $6^2 = 36$ is not, so 6 is the exception. Picking $-5$, 0 or 5 answers the question as if the EXCEPT were missing, which is what happens when you stop at the first choice that works.`,
  },
  [r`The choices are plain numbers and the question asks for one value, such as how many adult tickets were sold. What is the backsolving method?`]: {
    question: r`The choices for the number of large boxes in a shipment are 6, 9, 12 and 15. Testing 9 gives a total weight below the one stated, and each extra large box raises the total weight. Which choices are still possible?`,
    options: [r`6 only`, r`6 and 12 only`, r`12 and 15 only`, r`15 only`],
    correctAnswer: 2,
    explanation: r`9 fails because the total is too low, and more large boxes raise the total, so the answer must be bigger than 9: 12 or 15 are left. 6 would make the total even lower, so it goes out with 9. Keeping only 15 skips a choice that has not yet been tested.`,
  },
  [r`The choices are solution sets for an equation with a square root, such as $\sqrt{x + 12} = x$. Why test each value in the original equation?`]: {
    question: r`Ravi solves $\sqrt{x + 10} = x - 2$ by squaring both sides and gets $x = 6$ or $x = -1$. Which statement about the original equation is correct?`,
    options: [r`Neither 6 nor $-1$ is a solution`, r`Only 6 is a solution`, r`Only $-1$ is a solution`, r`Both 6 and $-1$ are solutions`],
    correctAnswer: 1,
    explanation: r`Test each value in the original: $x = 6$ gives $\sqrt{16} = 4$ and $6 - 2 = 4$, a match, but $x = -1$ gives $\sqrt{9} = 3$ on the left and $-3$ on the right. So $-1$ is extraneous, created by squaring. Keeping both skips the check, keeping only $-1$ drops the true root, and rejecting both ignores that 6 works.`,
  },
  [r`The choices contain variables, or the question says 'in terms of'. How do you plug in numbers, and which numbers do you avoid?`]: {
    question: r`Maya plugs in $x = 2$ and $y = 3$ on an "in terms of" question and gets a target of 12. Two of the four answer choices also give 12. What should she do next?`,
    options: [r`Choose the simpler of the two choices`, r`Choose the first of the two that matched`, r`Solve the whole problem with algebra`, r`Pick new numbers and test only those two`],
    correctAnswer: 3,
    explanation: r`When two choices hit the target, the numbers could not tell them apart, so pick new numbers, work out the new target and retest only those two. Choosing the simpler or the first match is a guess between two live choices. Switching to algebra throws away the work and the time already spent.`,
  },
  [r`A price is raised 20% and then cut 20%. What is the overall change, and what number do you start with?`]: {
    question: r`A town's population grew 10% in one year and then another 10% the next year. By what percent did the population grow over the two years?`,
    options: [r`20%`, r`21%`, r`11%`, r`121%`],
    correctAnswer: 1,
    explanation: r`Start at 100: a 10% rise gives 110, and 10% of 110 is 11, so the population ends at 121, a 21% increase. 20% adds the two percents, ignoring that the second rise is taken of the larger number. 121% is the final population as a percent of the start, not the increase, and 11% is the second year's growth alone.`,
  },
  [r`If $0 < x < 1$, which is greatest: $x$, $x^2$, $x^3$ or $\sqrt{x}$? How do you decide fast?`]: {
    question: r`If $a$ and $b$ are integers and $a^2 = b^2$, which of the following must be true?`,
    options: [r`$|a| = |b|$`, r`$a = b$`, r`$a > 0$`, r`$a + b = 0$`],
    correctAnswer: 0,
    explanation: r`Try a negative to break each choice: $a = 2$, $b = -2$ satisfies $a^2 = b^2$ but breaks $a = b$, and $a = -2$, $b = 2$ breaks $a > 0$. $a = b = 2$ breaks $a + b = 0$. Only $|a| = |b|$ survives every test, since equal squares mean equal distances from zero.`,
  },
  [r`The choices are 2, 20, 200 and 2,000. What do you do before you compute?`]: {
    question: r`A school orders 48 boxes of printer paper at 31.75 dollars per box. Which of the following is closest to the total cost, in dollars?`,
    options: [r`150`, r`15,000`, r`1,500`, r`150,000`],
    correctAnswer: 2,
    explanation: r`Round first: about 50 boxes at about 30 dollars is $50 \times 30 = 1{,}500$ dollars (exactly 1,524 dollars). The choices are far apart, so the estimate settles the question. 150, 15,000 and 150,000 have the right digits with the place value off, and the estimate rules all three out.`,
  },
  [r`You type $8 + 12 \div 7 - 2$ for $\frac{8 + 12}{7 - 2}$, type $-3^2$ for $(-3)^2$, and get about $-39.5$ for $40 \sin 30^{\circ}$. What fixes each?`]: {
    question: r`To evaluate $\frac{18 - 6}{2 + 4}$, Noor types $18 - 6 \div 2 + 4$ into a calculator. What is the correct value of the fraction?`,
    options: [r`19`, r`2`, r`17`, r`10`],
    correctAnswer: 1,
    explanation: r`With parentheses, $(18 - 6) \div (2 + 4) = 12 \div 6 = 2$. Noor's entry divides only the 6 by 2 and gives $18 - 3 + 4 = 19$. 17 puts parentheses around the denominator only, $18 - 6 \div 6$, and 10 puts them around the numerator only, $12 \div 2 + 4$.`,
  },
  [r`Your answer is $\sqrt{48}$ but the choices are in simplest radical form, or a question asks for a maximum height. How can the calculator settle it?`]: {
    question: r`Omar's work ends with $\frac{6}{\sqrt{3}}$, but every answer choice is written in simplest radical form. Which choice matches his result?`,
    options: [r`$3\sqrt{2}$`, r`$\sqrt{2}$`, r`$2\sqrt{3}$`, r`$6\sqrt{3}$`],
    correctAnswer: 2,
    explanation: r`As a decimal, $6 \div 1.732 \approx 3.46$, and $2\sqrt{3} \approx 3.46$ is the only match (by hand, $\frac{6\sqrt{3}}{3} = 2\sqrt{3}$). $3\sqrt{2} \approx 4.24$ swaps the 2 and the 3, and $\sqrt{2} \approx 1.41$ takes the root of $\frac{6}{3}$. $6\sqrt{3} \approx 10.39$ multiplies by $\sqrt{3}$ instead of dividing.`,
  },
  [r`A word or geometry problem gives no figure, or a ladder's base slides out. What do you draw, and what do you never do with a given figure?`]: {
    question: r`A closed rectangular box is 3 inches wide, 4 inches long and 12 inches tall. What is the length, in inches, of a straight rod running from one bottom corner to the opposite top corner?`,
    options: [r`5`, r`19`, r`12.6`, r`13`],
    correctAnswer: 3,
    explanation: r`Sketch the box and label it. The diagonal of the floor is $\sqrt{9 + 16} = 5$, and the rod is the hypotenuse of a right triangle with legs 5 and 12: $\sqrt{25 + 144} = 13$. 5 is the floor diagonal, a partial answer, 19 adds the three edges, and 12.6 uses only the 4 and the 12, the diagonal of one side face.`,
  },
  [r`Of 40 students, 22 play a sport, 15 are in band and 6 do both. How many do neither, and what is the trap?`]: {
    question: r`At a camp of 60 children, 35 swim, 28 hike and 12 do neither activity. How many children both swim and hike?`,
    options: [r`15`, r`3`, r`48`, r`51`],
    correctAnswer: 0,
    explanation: r`Draw two overlapping circles in a box of 60: $60 - 12 = 48$ children are in at least one circle, and $35 + 28 = 63$ counts the overlap twice, so the overlap is $63 - 48 = 15$. 3 is $63 - 60$, which forgets the 12 outside both circles. 48 is the at-least-one count, and 51 is $63 - 12$.`,
  },
}
