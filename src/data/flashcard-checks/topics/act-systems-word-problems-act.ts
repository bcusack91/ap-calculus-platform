import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-systems-word-problems-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Translate "7 less than 4 times a number" and "3 times the sum of a number and 5". What two traps do these phrases set?`]: {
    question: r`In a game, a player's final score is 6 less than 4 times the sum of the round-one points, $r$, and a bonus of 2. Which expression gives the final score?`,
    options: [r`$6 - 4(r + 2)$`, r`$4r + 2 - 6$`, r`$4(r + 2) - 6$`, r`$4(r + 2 - 6)$`],
    correctAnswer: 2,
    explanation: r`"4 times the sum of $r$ and 2" needs parentheses, $4(r + 2)$, and "6 less than" that subtracts 6 from it: $4(r + 2) - 6$. $6 - 4(r + 2)$ keeps the English order, which "less than" reverses. $4r + 2 - 6$ multiplies only the $r$, and $4(r + 2 - 6)$ subtracts the 6 before multiplying.`,
  },
  [r`A van rents for a flat 30 dollars plus 12 dollars per day. Which expression gives the cost for $d$ days, and what is the usual wrong one?`]: {
    question: r`A bowling alley charges 9 dollars for the first game and 6 dollars for each game after that. Which expression gives the cost, in dollars, of bowling $g$ games?`,
    options: [r`$9 + 6(g - 1)$`, r`$9 + 6g$`, r`$15(g - 1)$`, r`$6 + 9(g - 1)$`],
    correctAnswer: 0,
    explanation: r`The 9 dollars covers the first game, so the 6-dollar rate applies to the other $g - 1$ games: $9 + 6(g - 1)$. Test 3 games: $9 + 12 = 21$ dollars. $9 + 6g$ charges the first game twice, $15(g - 1)$ adds the two prices as a rate, and $6 + 9(g - 1)$ swaps the two prices.`,
  },
  [r`Ana is 4 times as old as her son. In 6 years she will be 3 times as old as he is then. What equation do you write, and what is the trap?`]: {
    question: r`Mia is 14 years older than Leo. In 8 years, Mia will be twice as old as Leo will be then. How old is Leo now?`,
    options: [r`14`, r`22`, r`20`, r`6`],
    correctAnswer: 3,
    explanation: r`Let Leo be $L$ now, so Mia is $L + 14$. In 8 years both are 8 older: $L + 22 = 2(L + 8)$, so $L + 22 = 2L + 16$ and $L = 6$. 20 is Mia's age, not Leo's. 22 adds the 8 years to Mia only ($L + 22 = 2L$), and 14 ignores the 8 years entirely ($L + 14 = 2L$).`,
  },
  [r`How do you write three consecutive integers, and three consecutive odd (or even) integers?`]: {
    question: r`The largest of three consecutive odd integers is 7 less than twice the smallest. What is the middle integer?`,
    options: [r`11`, r`13`, r`10`, r`15`],
    correctAnswer: 1,
    explanation: r`Odd integers are 2 apart: $n$, $n + 2$, $n + 4$. Then $n + 4 = 2n - 7$, so $n = 11$ and the integers are 11, 13 and 15, making the middle one 13. 11 and 15 are the smallest and largest. 10 spaces the integers 1 apart ($n + 2 = 2n - 7$ gives $n = 9$), which cannot be right because 10 is even.`,
  },
  [r`A 20% cocoa mix and a 60% cocoa mix make 10 pounds of a 30% blend. What equation finds $x$, the pounds of the 20% mix?`]: {
    question: r`A chemist has 30 milliliters of a 50% acid solution. How many milliliters of water must be added to dilute it to a 20% acid solution?`,
    options: [r`45`, r`75`, r`12`, r`30`],
    correctAnswer: 0,
    explanation: r`Water is 0% acid, so the acid stays at $0.50(30) = 15$ mL while the total becomes $30 + x$: $15 = 0.20(30 + x)$, so $30 + x = 75$ and $x = 45$. 75 is the final total, not the water added. 12 is $30 \times \frac{20}{50}$, and 30 doubles the volume, which gives 25% acid, not 20%.`,
  },
  [r`If $y = 3x - 2$ and $2x + y = 13$, which method is fastest, and what are its two traps?`]: {
    question: r`A student substitutes $y = 4x - 6$ into $7x - y = 15$. Done correctly, what value of $y$ results?`,
    options: [r`3`, r`7`, r`6`, r`22`],
    correctAnswer: 2,
    explanation: r`With parentheses, $7x - (4x - 6) = 15$ gives $3x + 6 = 15$, so $x = 3$ and $y = 4(3) - 6 = 6$. 3 is $x$, not $y$. Dropping the parentheses gives $3x - 6 = 15$, so $x = 7$ (the value 7) and $y = 22$: the minus sign never reached the $-6$.`,
  },
  [r`Solve $3x + 4y = 10$ and $2x - y = 14$ by elimination. What must you do before adding, and when do you subtract instead?`]: {
    question: r`To eliminate $x$ from $4x + 3y = 5$ and $3x + 2y = 4$, both equations are scaled so that each $x$-term becomes $12x$. What is $y$?`,
    options: [r`$2$`, r`$1$`, r`$-11$`, r`$-1$`],
    correctAnswer: 3,
    explanation: r`Multiply every term: $12x + 9y = 15$ and $12x + 8y = 16$. The $x$-terms have the same sign, so subtract: $y = -1$ (and $x = 2$). 2 is $x$. 1 comes from scaling the left sides but leaving 5 and 4 unchanged, and $-11$ scales the second equation fully but leaves the 5 in the first.`,
  },
  [r`The choices are ordered pairs, or a system's solution $(x, y)$ is given. What must that pair do, and what is the planted wrong answer?`]: {
    question: r`Four students each report an ordered pair as the solution of the system $x + 2y = 7$ and $3x - y = 7$. Which reported pair is correct?`,
    options: [r`$(1, 3)$`, r`$(3, 2)$`, r`$(2, -1)$`, r`$(4, 5)$`],
    correctAnswer: 1,
    explanation: r`The pair $(3, 2)$ works in both: $3 + 4 = 7$ and $9 - 2 = 7$. The pair $(1, 3)$ fits only the first equation ($3 - 3 = 0$ in the second). The pairs $(2, -1)$ and $(4, 5)$ fit only the second equation, giving 0 and 14 in the first.`,
  },
  [r`If $3x + 2y = 19$ and $2x + 3y = 16$, how do you find $x + y$ without solving for $x$ or $y$?`]: {
    question: r`Given $2x + 7y = 30$ and $4x + 5y = 24$, find $x + 2y$ in as few steps as possible. What is it?`,
    options: [r`$27$`, r`$9$`, r`$4$`, r`$-3$`],
    correctAnswer: 1,
    explanation: r`Adding the equations gives $6x + 12y = 54$, and dividing by 6 gives $x + 2y = 9$. Check: $x = 1$ and $y = 4$ solve the system, and $1 + 8 = 9$. 27 divides 54 by 2 instead of 6, 4 is $y$ alone, and $-3$ is $x - y$, from subtracting.`,
  },
  [r`How do you decide whether a system such as $2x - 3y = 5$ and $6x - 9y = 20$ has one, no, or infinitely many solutions?`]: {
    question: r`Each choice pairs two linear equations. Which of these systems has no solution?`,
    options: [r`$x + 2y = 3$ and $2x + 4y = 6$`, r`$x + 2y = 3$ and $2x + y = 6$`, r`$x + 2y = 3$ and $4x + 2y = 6$`, r`$x + 2y = 3$ and $2x + 4y = 9$`],
    correctAnswer: 3,
    explanation: r`Doubling $x + 2y = 3$ gives $2x + 4y = 6$. Against $2x + 4y = 9$ the left sides match and the right sides differ, so no pair works. Against $2x + 4y = 6$ the equations are identical, so there are infinitely many solutions. In the other two systems the left sides cannot be made to match, so each has exactly one solution.`,
  },
  [r`While solving a system, every variable cancels and you are left with $0 = 0$, or with $0 = 5$. What does each result mean?`]: {
    question: r`Solving $3x - 2y = 7$ and $-6x + 4y = -4$, a student doubles the first equation and adds it to the second. What results, and what does it mean?`,
    options: [r`$0 = 10$, so no solution`, r`$0 = 10$, so infinitely many`, r`$0 = 0$, so infinitely many`, r`$0 = 10$, so $x = 0$`],
    correctAnswer: 0,
    explanation: r`Doubling gives $6x - 4y = 14$, and adding $-6x + 4y = -4$ cancels both variables and leaves $0 = 10$. A false statement means no pair works, so the system has no solution. Infinitely many solutions needs a true statement such as $0 = 0$, which would need the right side to be $-14$, and the cancellation does not mean $x = 0$.`,
  },
  [r`A food truck sold 90 tacos and burritos; tacos cost 3 dollars, burritos 7 dollars, and sales were 390 dollars. What two equations find the burritos, and what shortcut works?`]: {
    question: r`A campground rented 30 sites in one night: tent sites at 10 dollars and RV sites at 25 dollars, for 450 dollars in all. How many RV sites were rented?`,
    options: [r`20`, r`6`, r`10`, r`15`],
    correctAnswer: 2,
    explanation: r`With $t + v = 30$ and $10t + 25v = 450$: if all 30 were tent sites the total would be 300 dollars, and each RV site adds 15 dollars more, so $150 \div 15 = 10$. Check: $200 + 250 = 450$. 20 is the number of tent sites, 6 divides the 150 by 25 instead of the 15-dollar gap, and 15 splits the sites evenly.`,
  },
  [r`A question asks which system models a count-and-value situation. What do the correct equations look like, and what are the usual wrong patterns?`]: {
    question: r`A jar holds 40 coins, all nickels and quarters, worth 6.00 dollars in all. With $n$ nickels and $q$ quarters, which system models the jar?`,
    options: [r`$n + q = 40$ and $5n + 25q = 6$`, r`$n + q = 600$ and $5n + 25q = 40$`, r`$n + q = 40$ and $5n + 25q = 600$`, r`$n + q = 40$ and $25n + 5q = 600$`],
    correctAnswer: 2,
    explanation: r`Count the coins with plain variables, $n + q = 40$, and write the value in one unit, cents: $5n + 25q = 600$. Writing 6 on the right mixes cents with dollars. $n + q = 600$ swaps the two totals, and $25n + 5q$ attaches each coin's value to the wrong letter.`,
  },
  [r`The sum of two numbers is 40 and their difference is 14. What is the fastest route to the larger number, and how do you write "the larger is 4 less than 3 times the smaller"?`]: {
    question: r`An 86-inch board is cut into two pieces, and one piece is 18 inches longer than the other. How long, in inches, is the longer piece?`,
    options: [r`52`, r`34`, r`68`, r`43`],
    correctAnswer: 0,
    explanation: r`Write $x + y = 86$ and $x - y = 18$, then add: $2x = 104$, so the longer piece is 52 inches. 34 is the shorter piece. 68 subtracts 18 from 86 and stops without halving, and 43 cuts the board evenly, which ignores the 18-inch difference.`,
  },
  [r`Company A charges 50 dollars plus 15 dollars per hour, and Company B charges 20 dollars plus 21 dollars per hour. When do they cost the same, and what is the trap?`]: {
    question: r`Studio X charges 120 dollars plus 30 dollars per hour, and Studio Y charges 60 dollars plus 45 dollars per hour. A band books 6 hours. Which statement is true?`,
    options: [r`Studio Y costs 30 dollars less`, r`Studio X costs 30 dollars less`, r`The two studios cost the same`, r`Studio Y costs 60 dollars less`],
    correctAnswer: 1,
    explanation: r`The costs match when $120 + 30h = 60 + 45h$, so $60 = 15h$ and $h = 4$. Past 4 hours the lower rate wins: at 6 hours X costs 300 dollars and Y costs 330 dollars. Picking Y assumes the lower fixed fee stays cheaper, 60 less compares only the fees, and the costs are equal only at 4 hours.`,
  },
  [r`Three notebooks and 2 pens cost 13.50 dollars, and 1 notebook and 4 pens cost 9.50 dollars. How do you find the cost of one notebook, and when does adding the equations finish faster?`]: {
    question: r`At a café, 4 muffins with 3 coffees come to 17 dollars, and 2 muffins with 5 coffees come to 19 dollars. How much does a single coffee cost, in dollars?`,
    options: [r`2.00`, r`5.00`, r`4.50`, r`3.00`],
    correctAnswer: 3,
    explanation: r`Write $4m + 3c = 17$ and $2m + 5c = 19$. Doubling the second gives $4m + 10c = 38$, and subtracting the first leaves $7c = 21$, so $c = 3$ (and $m = 2$). 2.00 is a muffin, 5.00 is one of each, and 4.50 adds the equations ($6m + 8c = 36$) and divides by 8 as if there were no muffins.`,
  },
}
