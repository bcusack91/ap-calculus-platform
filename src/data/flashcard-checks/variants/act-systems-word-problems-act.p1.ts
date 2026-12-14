import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-systems-word-problems-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Translate "7 less than 4 times a number" and "3 times the sum of a number and 5". What two traps do these phrases set?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A tree's height, in feet, is 3 less than 5 times its age in years. One of these trees is 37 feet tall. How old is it, in years?`,
        options: [r`8`, r`6.8`, r`40`, r`7.4`],
        correctAnswer: 0,
        explanation: r`"3 less than 5 times the age" is $5a - 3$, so $5a - 3 = 37$, $5a = 40$ and $a = 8$. 6.8 writes $5a + 3 = 37$, reading "less than" as addition. 40 is the value of $5a$, one step short, and 7.4 divides 37 by 5 and ignores the 3.`,
      },
      {
        question: r`Lena's savings are 4 times the sum of Omar's savings and 15 dollars. Lena has 180 dollars. How many dollars does Omar have?`,
        options: [r`41.25`, r`45`, r`30`, r`60`],
        correctAnswer: 2,
        explanation: r`"4 times the sum" needs parentheses: $4(o + 15) = 180$, so $o + 15 = 45$ and $o = 30$. 41.25 drops the parentheses ($4o + 15 = 180$). 45 stops at $o + 15$, and 60 adds the 15 to 45 when it should be subtracted.`,
      },
      {
        question: r`A phone's battery level at the end of a test, in percent, is 12 less than half the sum of its starting level, $p$, and 40. Which expression gives the final level?`,
        options: [r`$12 - \frac{p + 40}{2}$`, r`$\frac{p + 40}{2} - 12$`, r`$\frac{p}{2} + 40 - 12$`, r`$\frac{p + 40 - 12}{2}$`],
        correctAnswer: 1,
        explanation: r`"Half the sum of $p$ and 40" is $\frac{p + 40}{2}$, and "12 less than" that subtracts 12 from it: $\frac{p + 40}{2} - 12$. $12 - \frac{p + 40}{2}$ keeps the English order, which "less than" reverses. $\frac{p}{2} + 40 - 12$ halves only the $p$, and $\frac{p + 40 - 12}{2}$ subtracts the 12 before halving.`,
      },
      {
        question: r`The number of students in the band is 5 less than twice the number in the choir. The band has 37 students. How many students are in the choir?`,
        options: [r`16`, r`69`, r`32`, r`21`],
        correctAnswer: 3,
        explanation: r`With $c$ choir students, the band has $2c - 5$, so $2c - 5 = 37$, $2c = 42$ and $c = 21$. 16 writes $2c + 5 = 37$. 69 treats 37 as the choir and computes $2(37) - 5$, and 32 subtracts the 5 instead of adding it and never halves.`,
      },
      {
        question: r`A garden's length is 3 times the difference of its width and 4, all in feet. The length is also 10 feet more than the width. What is the width, in feet?`,
        options: [r`7`, r`11`, r`1`, r`22`],
        correctAnswer: 1,
        explanation: r`"3 times the difference" is $3(w - 4)$, and "10 more than the width" is $w + 10$: $3w - 12 = w + 10$, so $2w = 22$ and $w = 11$. 7 drops the parentheses ($3w - 4 = w + 10$). 1 writes "10 more than" as $w - 10$, and 22 is the value of $2w$.`,
      },
      {
        question: r`A scarf's sale price is 6 dollars less than half of its original price. The sale price is 14 dollars. What was the original price, in dollars?`,
        options: [r`16`, r`20`, r`40`, r`22`],
        correctAnswer: 2,
        explanation: r`The sale price is $\frac{p}{2} - 6$, so $\frac{p}{2} - 6 = 14$, $\frac{p}{2} = 20$ and $p = 40$. 16 writes $\frac{p}{2} + 6 = 14$. 20 stops at half the price, and 22 doubles 14 and then subtracts 6, undoing the steps in the wrong order.`,
      },
    ],
  },
  [r`A van rents for a flat 30 dollars plus 12 dollars per day. Which expression gives the cost for $d$ days, and what is the usual wrong one?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A tutor charges a 10-dollar booking fee plus 15 dollars for each 20 minutes of tutoring. What does a 2-hour session cost, in dollars?`,
        options: [r`100`, r`40`, r`150`, r`90`],
        correctAnswer: 0,
        explanation: r`Two hours hold six 20-minute blocks, so the cost is $10 + 15(6) = 100$ dollars. 40 treats the 15 dollars as an hourly rate ($10 + 30$). 150 charges the booking fee with every block ($25 \times 6$), and 90 leaves out the fee.`,
      },
      {
        question: r`An electrician's bill is a fixed call-out fee plus an hourly rate. A 4-hour job costs 250 dollars and a 7-hour job costs 370 dollars. What is the call-out fee, in dollars?`,
        options: [r`40`, r`62.5`, r`90`, r`120`],
        correctAnswer: 2,
        explanation: r`The 3 extra hours add 120 dollars, so the rate is 40 dollars per hour, and $250 - 4(40) = 90$ dollars is the fee. 40 is the hourly rate and 120 is the cost of the 3 extra hours. 62.5 divides 250 by 4 as if there were no fixed fee.`,
      },
      {
        question: r`A phone call costs 1.20 dollars for the first minute and 0.15 dollars for each additional minute. What does a 21-minute call cost, in dollars?`,
        options: [r`4.35`, r`4.20`, r`28.35`, r`3.15`],
        correctAnswer: 1,
        explanation: r`The first minute is covered by the 1.20 dollars, so the rate applies to $21 - 1 = 20$ minutes: $1.20 + 0.15(20) = 4.20$ dollars. 4.35 charges the rate for all 21 minutes on top of the first. 28.35 adds the two prices and charges 1.35 dollars every minute, and 3.15 leaves out the first-minute charge.`,
      },
      {
        question: r`A carpet cleaner charges a flat 40 dollars plus 0.25 dollars per square foot. A customer's bill is 115 dollars. How many square feet were cleaned?`,
        options: [r`460`, r`620`, r`75`, r`300`],
        correctAnswer: 3,
        explanation: r`$40 + 0.25s = 115$, so $0.25s = 75$ and $s = 300$ square feet. 460 divides the whole 115 by 0.25 and ignores the flat charge, and 620 adds the 40 instead of subtracting it. 75 is the number of dollars spent on area, not the area.`,
      },
      {
        question: r`A scooter rental costs 18 dollars plus 7 dollars per hour. How many dollars more does a 5-hour rental cost than a 2-hour rental?`,
        options: [r`21`, r`39`, r`53`, r`75`],
        correctAnswer: 0,
        explanation: r`The flat 18 dollars is paid once in both rentals, so only the 3 extra hours differ: $3 \times 7 = 21$ dollars. 39 adds the flat fee to the difference, 53 is the whole cost of the 5-hour rental, and 75 charges the flat fee every hour, $25 \times 3$.`,
      },
      {
        question: r`A dog groomer charges 75 dollars for the first hour plus 30 dollars for each additional half hour. What is the charge, in dollars, for a 3-hour appointment?`,
        options: [r`255`, r`135`, r`195`, r`165`],
        correctAnswer: 2,
        explanation: r`After the first hour there are 2 more hours, which is 4 half hours: $75 + 30(4) = 195$ dollars. 255 charges all 6 half hours on top of the first-hour price. 135 treats the half-hour rate as hourly for the 2 extra hours, and 165 charges it for all 3 hours.`,
      },
    ],
  },
  [r`Ana is 4 times as old as her son. In 6 years she will be 3 times as old as he is then. What equation do you write, and what is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A coach's and a player's ages add to 52. Six years ago, the coach was 4 times as old as the player was then. How old is the player now?`,
        options: [r`14`, r`8`, r`10.4`, r`38`],
        correctAnswer: 0,
        explanation: r`The coach is $52 - p$. Six years ago both were 6 younger: $46 - p = 4(p - 6)$, so $46 - p = 4p - 24$, $70 = 5p$ and $p = 14$. Check: 32 is 4 times 8. 38 is the coach's age and 8 is the player's age six years ago. 10.4 ignores the 6 years and solves $52 - p = 4p$.`,
      },
      {
        question: r`Jen is 40 years old and her nephew is 10. In how many years will Jen be exactly 3 times as old as her nephew?`,
        options: [r`10`, r`15`, r`5`, r`30`],
        correctAnswer: 2,
        explanation: r`Add the same $x$ years to both: $40 + x = 3(10 + x)$, so $40 + x = 30 + 3x$, $10 = 2x$ and $x = 5$. Then they are 45 and 15. 15 is the nephew's age at that time, 30 is the age gap, and 10 is $40 - 30$ before dividing by 2.`,
      },
      {
        question: r`A father's and son's ages add to 50. In 5 years, the father will be 3 times as old as the son will be then. How old is the son now?`,
        options: [r`15`, r`40`, r`12.5`, r`10`],
        correctAnswer: 3,
        explanation: r`The father is $50 - s$. In 5 years: $55 - s = 3(s + 5)$, so $55 - s = 3s + 15$, $40 = 4s$ and $s = 10$. Check: 45 is 3 times 15. 40 is the father's age and 15 is the son's age in 5 years. 12.5 ignores the 5 years and solves $50 - s = 3s$.`,
      },
      {
        question: r`Sam is 10 years older than Kai. Eight years ago, Sam was twice as old as Kai was then. How old is Kai now?`,
        options: [r`26`, r`18`, r`28`, r`10`],
        correctAnswer: 1,
        explanation: r`Eight years ago Kai was $k - 8$ and Sam was $k + 2$: $k + 2 = 2(k - 8)$, so $k + 2 = 2k - 16$ and $k = 18$. 28 is Sam's age. 26 subtracts the 8 years from Kai only, $k + 10 = 2(k - 8)$, and 10 ignores the 8 years, $k + 10 = 2k$.`,
      },
      {
        question: r`Bea is 37. In 3 years, she will be 4 times as old as her brother will be then. How old is her brother now?`,
        options: [r`7`, r`10`, r`9.25`, r`11.5`],
        correctAnswer: 0,
        explanation: r`In 3 years Bea is 40 and her brother is $b + 3$: $40 = 4(b + 3)$, so $b + 3 = 10$ and $b = 7$. 10 adds the 3 years to Bea only ($40 = 4b$), which is the brother's future age. 9.25 ignores the 3 years ($37 = 4b$), and 11.5 subtracts them instead ($34 = 4(b - 3)$).`,
      },
      {
        question: r`Three years ago, the ages of two sisters added to 21. The older sister is 5 years older than the younger. How old is the older sister now?`,
        options: [r`13`, r`11`, r`16`, r`14.5`],
        correctAnswer: 2,
        explanation: r`Three years ago the sisters were $o - 3$ and $o - 8$: $2o - 11 = 21$, so $2o = 32$ and $o = 16$. Check: they are 16 and 11 now, and were 13 and 8. 11 is the younger sister. 14.5 subtracts the 3 years from one sister only, and 13 ignores the 3 years.`,
      },
    ],
  },
  [r`How do you write three consecutive integers, and three consecutive odd (or even) integers?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A book lies open to two facing pages whose page numbers add to 145. What is the number on the right-hand (higher-numbered) page?`,
        options: [r`72`, r`73`, r`72.5`, r`73.5`],
        correctAnswer: 1,
        explanation: r`Facing pages are consecutive integers, $n$ and $n + 1$: $2n + 1 = 145$, so $n = 72$ and the higher page is 73. 72 is the left page. 72.5 halves 145 and stops, and 73.5 spaces the pages 2 apart, which only consecutive odd or even numbers are.`,
      },
      {
        question: r`Three houses in a row have consecutive even house numbers that add to 402. What is the smallest of the three house numbers?`,
        options: [r`132`, r`133`, r`134`, r`136`],
        correctAnswer: 0,
        explanation: r`Consecutive even integers are $n$, $n + 2$ and $n + 4$: $3n + 6 = 402$, so $n = 132$. 134 and 136 are the middle and largest numbers. 133 spaces the numbers 1 apart ($3n + 3 = 402$), and it is odd, so it cannot be right.`,
      },
      {
        question: r`Five consecutive integers add up to 85. What is the middle one of the five?`,
        options: [r`15`, r`19`, r`13`, r`17`],
        correctAnswer: 3,
        explanation: r`Write them as $n$ through $n + 4$: $5n + 10 = 85$, so $n = 15$ and the middle is $n + 2 = 17$ (also $85 \div 5$). 15 and 19 are the smallest and largest. 13 spaces the integers 2 apart ($5n + 20 = 85$) and reports the smallest.`,
      },
      {
        question: r`Three runners wear consecutive odd bib numbers. The two lowest bib numbers add up to 21 more than the highest bib number. What is the highest bib number?`,
        options: [r`23`, r`24`, r`27`, r`25`],
        correctAnswer: 2,
        explanation: r`Odd integers are 2 apart: $n + (n + 2) = (n + 4) + 21$, so $2n + 2 = n + 25$ and $n = 23$. The integers are 23, 25 and 27. 23 and 25 are the smallest and middle ones. 24 spaces them 1 apart ($n + n + 1 = n + 2 + 21$ gives 22, 23, 24), and 24 is even.`,
      },
      {
        question: r`Three lockers have consecutive odd locker numbers. Tripling the lowest locker number gives 14 more than the highest locker number. What is the lowest locker number?`,
        options: [r`9`, r`8`, r`11`, r`13`],
        correctAnswer: 0,
        explanation: r`The integers are $n$, $n + 2$ and $n + 4$: $3n = (n + 4) + 14$, so $2n = 18$ and $n = 9$. Check: 27 is 14 more than 13. 11 and 13 are the middle and largest. 8 spaces the integers 1 apart ($3n = n + 2 + 14$), which gives an even number.`,
      },
      {
        question: r`The side lengths of a triangle, in centimeters, are three consecutive integers, and its perimeter is 57 centimeters. How long is the longest side?`,
        options: [r`18`, r`19`, r`21`, r`20`],
        correctAnswer: 3,
        explanation: r`The sides are $n$, $n + 1$ and $n + 2$: $3n + 3 = 57$, so $n = 18$ and the longest side is 20. 18 and 19 are the other two sides (19 is also $57 \div 3$). 21 spaces the sides 2 apart, giving 17, 19 and 21.`,
      },
    ],
  },
  [r`A 20% cocoa mix and a 60% cocoa mix make 10 pounds of a 30% blend. What equation finds $x$, the pounds of the 20% mix?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A 40-pound bag of trail mix is 15% raisins by weight. How many pounds of raisins must be added so that the mix is 20% raisins?`,
        options: [r`2.5`, r`2`, r`8`, r`10`],
        correctAnswer: 0,
        explanation: r`The bag holds $0.15(40) = 6$ pounds of raisins. Raisins are 100% raisin, so $6 + x = 0.20(40 + x)$, $0.80x = 2$ and $x = 2.5$. 2 keeps the total at 40 pounds, and 8 is 20% of 40. 10 divides the 2-pound gap by 0.20 instead of 0.80.`,
      },
      {
        question: r`A jeweler melts an alloy that is 10% silver with one that is 35% silver to make 50 grams of alloy that is 20% silver. How many grams of the 35% alloy are used?`,
        options: [r`30`, r`25`, r`20`, r`40`],
        correctAnswer: 2,
        explanation: r`With $y$ grams of 35% alloy, the rest is $50 - y$: $0.10(50 - y) + 0.35y = 0.20(50)$, so $5 + 0.25y = 10$ and $y = 20$. 30 is the amount of 10% alloy. 25 splits the batch evenly, which gives 22.5% silver, and 40 leaves out the 5 grams of silver in the 10% alloy.`,
      },
      {
        question: r`How many cups of milk that is 1% fat must be mixed with 3 cups of cream that is 36% fat to make a mixture that is 8% fat?`,
        options: [r`15`, r`12`, r`10.5`, r`3`],
        correctAnswer: 1,
        explanation: r`The total is $x + 3$ cups: $0.01x + 0.36(3) = 0.08(x + 3)$, so $0.01x + 1.08 = 0.08x + 0.24$, $0.84 = 0.07x$ and $x = 12$. 15 is the total amount of mixture. 10.5 divides 0.84 by 0.08 instead of 0.07, and 3 cups of each would be 18.5% fat.`,
      },
      {
        question: r`Six liters of a drink that is 30% juice are mixed with 4 liters of a drink that is 80% juice. What percent of the mixture is juice?`,
        options: [r`55%`, r`5%`, r`60%`, r`50%`],
        correctAnswer: 3,
        explanation: r`Juice: $0.30(6) + 0.80(4) = 1.8 + 3.2 = 5$ liters out of 10, which is 50%. 55% averages the two percents without weighting by amount. 60% attaches each percent to the other amount, and 5% is the liters of juice, not a percent.`,
      },
      {
        question: r`Eight liters of a 25% solution are mixed with 2 liters of a second solution, giving 10 liters that are 34% solute. What is the strength of the second solution?`,
        options: [r`70%`, r`43%`, r`36%`, r`30%`],
        correctAnswer: 0,
        explanation: r`$0.25(8) + 2s = 0.34(10)$, so $2 + 2s = 3.4$, $s = 0.70$, or 70%. 43% assumes a plain average, $2(34) - 25$. 36% uses 8 liters as the final total, and 30% would give only $\frac{2 + 0.6}{10} = 26\%$.`,
      },
      {
        question: r`How many pounds of a mix that is 60% peanuts must be combined with 6 pounds of a mix that is 30% peanuts to make a mix that is 40% peanuts?`,
        options: [r`9`, r`6`, r`12`, r`3`],
        correctAnswer: 3,
        explanation: r`$0.60x + 0.30(6) = 0.40(x + 6)$, so $0.60x + 1.8 = 0.40x + 2.4$, $0.20x = 0.6$ and $x = 3$. 9 is the total mix. 6 pounds of each would make 45% peanuts, and 12 reverses the 1-to-2 ratio of the two mixes.`,
      },
    ],
  },
  [r`If $y = 3x - 2$ and $2x + y = 13$, which method is fastest, and what are its two traps?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Given $x = 2y + 3$ and $5y - x = 9$, substitute for $x$ and find $y$.`,
        options: [r`4`, r`11`, r`2`, r`7`],
        correctAnswer: 0,
        explanation: r`$5y - (2y + 3) = 9$ gives $3y - 3 = 9$, so $y = 4$ (and $x = 11$). 11 is $x$, not $y$. Dropping the parentheses gives $3y + 3 = 9$, so $y = 2$ and $x = 7$: the minus sign never reached the 3.`,
      },
      {
        question: r`Substitution solves the system $y = 2x + 1$ and $3x - 2y = -7$. What is the value of $x$?`,
        options: [r`11`, r`6`, r`5`, r`9`],
        correctAnswer: 2,
        explanation: r`$3x - 2(2x + 1) = -7$ gives $-x - 2 = -7$, so $x = 5$ (and $y = 11$). 11 is $y$. 6 multiplies only the $2x$ by 2, giving $-x - 1 = -7$, and 9 writes $-2(2x + 1)$ as $-4x + 2$.`,
      },
      {
        question: r`If $x = 3y$ and $2x + 5y = 33$, what is the value of $x + y$?`,
        options: [r`3`, r`9`, r`6`, r`12`],
        correctAnswer: 3,
        explanation: r`Substitute: $2(3y) + 5y = 33$, so $11y = 33$, $y = 3$ and $x = 9$, which makes $x + y = 12$. 3 and 9 are $y$ and $x$ alone, each a planted answer to a question not asked. 6 is $x - y$.`,
      },
      {
        question: r`The variables in $a = 2b - 5$ and $3b - a = 9$ are linked by substitution. What is $a$?`,
        options: [r`4`, r`3`, r`14`, r`23`],
        correctAnswer: 1,
        explanation: r`$3b - (2b - 5) = 9$ gives $b + 5 = 9$, so $b = 4$ and $a = 2(4) - 5 = 3$. 4 is $b$. Writing $3b - 2b - 5$ loses the sign change on the 5 and gives $b = 14$, which makes $a = 23$.`,
      },
      {
        question: r`At a fair, a game ticket costs 3 dollars less than a ride ticket. Three ride tickets and 2 game tickets cost 34 dollars. What does a ride ticket cost, in dollars?`,
        options: [r`5`, r`8`, r`7.4`, r`5.6`],
        correctAnswer: 1,
        explanation: r`With $g = r - 3$: $3r + 2(r - 3) = 34$, so $5r - 6 = 34$ and $r = 8$. 5 is the game ticket. 7.4 multiplies only the $r$ by 2 ($5r - 3 = 34$), and 5.6 writes $2(r - 3)$ as $2r + 6$.`,
      },
      {
        question: r`Both equations of the system $y = 13 - x$ and $y = 2x - 8$ already have $y$ alone. What is the value of $x$?`,
        options: [r`$6$`, r`$21$`, r`$7$`, r`$-7$`],
        correctAnswer: 2,
        explanation: r`Set the two expressions for $y$ equal: $13 - x = 2x - 8$, so $21 = 3x$ and $x = 7$ (and $y = 6$). 6 is $y$. 21 drops the minus sign on $x$ ($13 + x = 2x - 8$), and $-7$ loses the sign when dividing $-3x = -21$.`,
      },
    ],
  },
  [r`Solve $3x + 4y = 10$ and $2x - y = 14$ by elimination. What must you do before adding, and when do you subtract instead?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The $x$-terms already match in $2x + 5y = 16$ and $2x - 3y = 0$. Eliminating them, what is $y$?`,
        options: [r`8`, r`3`, r`2`, r`16`],
        correctAnswer: 2,
        explanation: r`The $x$-terms have the same sign, so subtract: $5y - (-3y) = 8y$ and $16 - 0 = 16$, so $y = 2$ (and $x = 3$). 3 is $x$. 8 writes $5y - (-3y)$ as $2y$, and 16 is the value of $8y$, one step short.`,
      },
      {
        question: r`To solve $5x - 4y = 11$ and $3x + 2y = 11$, a student doubles the second equation and adds. What is $x$?`,
        options: [r`2`, r`1`, r`33`, r`3`],
        correctAnswer: 3,
        explanation: r`Doubling every term gives $6x + 4y = 22$, and adding the first equation gives $11x = 33$, so $x = 3$ (and $y = 1$). 2 doubles the left side but leaves the 11 on the right, so $11x = 22$. 1 is $y$, and 33 is $11x$.`,
      },
      {
        question: r`Using elimination on $3x + 2y = 22$ and $5x + 2y = 30$, what is the value of $x$?`,
        options: [r`$5$`, r`$4$`, r`$6.5$`, r`$-4$`],
        correctAnswer: 1,
        explanation: r`The $y$-terms have the same sign, so subtract: $2x = 8$ and $x = 4$ (then $y = 5$). 6.5 adds the equations and drops the $y$-terms anyway, $8x = 52$. $-4$ subtracts in one order on the left and the other order on the right, and 5 is $y$.`,
      },
      {
        question: r`Scale $4x - 3y = 1$ by 3 and $6x + 5y = 49$ by 2, then eliminate $x$. What is $y$?`,
        options: [r`$-5$`, r`$4$`, r`$95$`, r`$5$`],
        correctAnswer: 3,
        explanation: r`Scaling every term gives $12x - 9y = 3$ and $12x + 10y = 98$. Subtracting the first from the second gives $19y = 95$, so $y = 5$ (and $x = 4$). $-5$ subtracts the right sides in the opposite order, 95 stops at $19y$, and 4 is $x$.`,
      },
      {
        question: r`For the system $2x + 3y = 7$ and $4x - y = 28$, triple the second equation and add. What is $x$?`,
        options: [r`$6.5$`, r`$2.5$`, r`$-2$`, r`$91$`],
        correctAnswer: 0,
        explanation: r`Tripling every term gives $12x - 3y = 84$, and adding $2x + 3y = 7$ gives $14x = 91$, so $x = 6.5$ (and $y = -2$). 2.5 triples the left side but leaves 28 on the right, so $14x = 35$. $-2$ is $y$, and 91 is $14x$.`,
      },
      {
        question: r`The $y$-terms of $3x - 4y = 10$ and $2x - 4y = 2$ are identical. What is the value of $x$?`,
        options: [r`$8$`, r`$-8$`, r`$12$`, r`$3.5$`],
        correctAnswer: 0,
        explanation: r`Same sign, so subtract: $(3x - 2x) + (-4y + 4y) = 10 - 2$, so $x = 8$ (and $y = 3.5$). $-8$ subtracts in opposite orders on the two sides. 12 subtracts the left sides but adds the right sides, and 3.5 is $y$.`,
      },
    ],
  },
  [r`The choices are ordered pairs, or a system's solution $(x, y)$ is given. What must that pair do, and what is the planted wrong answer?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The point $(4, -1)$ lies on both lines $kx + 2y = 14$ and $x - y = 5$. What is $k$?`,
        options: [r`$4$`, r`$3$`, r`$-6$`, r`$3.5$`],
        correctAnswer: 0,
        explanation: r`Substitute $x = 4$ and $y = -1$: $4k - 2 = 14$, so $k = 4$. (The second line checks: $4 + 1 = 5$.) 3 uses $+1$ for $y$, $-6$ swaps the coordinates and solves $-k + 8 = 14$, and 3.5 divides 14 by 4 and ignores the $2y$.`,
      },
      {
        question: r`Testing each choice in both equations of $2x - y = 1$ and $x + y = 8$, which pair survives?`,
        options: [r`$(1, 1)$`, r`$(5, 3)$`, r`$(4, 7)$`, r`$(3, 5)$`],
        correctAnswer: 3,
        explanation: r`$(3, 5)$ gives $6 - 5 = 1$ and $3 + 5 = 8$, so it satisfies both. $(1, 1)$ and $(4, 7)$ fit the first equation but give sums of 2 and 11. $(5, 3)$ fits the second equation but gives $10 - 3 = 7$ in the first.`,
      },
      {
        question: r`Plugging the solution $(2, b)$ into each of $3x + y = 11$ and $x - 2y = c$ pins down both unknown numbers. Find $c$.`,
        options: [r`$5$`, r`$12$`, r`$-8$`, r`$0$`],
        correctAnswer: 2,
        explanation: r`The solution makes both equations true. The first gives $6 + b = 11$, so $b = 5$, and the second gives $c = 2 - 2(5) = -8$. 5 is $b$, not $c$. 12 adds the $2y$ term instead of subtracting it, and 0 computes $(2 - 2) \times 5$.`,
      },
      {
        question: r`A student claims that $(1, 4)$ solves the system $3x + 2y = 11$ and $x + y = 6$. What does checking the pair show?`,
        options: [r`It fits only the first equation`, r`It fits only the second equation`, r`It fits both equations`, r`It fits neither equation`],
        correctAnswer: 0,
        explanation: r`In the first equation $3 + 8 = 11$, which is true. In the second, $1 + 4 = 5$, not 6, so the pair is not a solution of the system. A pair that fits one equation is exactly the planted wrong answer that checking only one equation would accept.`,
      },
      {
        question: r`The lines $y = 2x + b$ and $y = -x + 7$ meet at the point whose $x$-coordinate is 2. What is $b$?`,
        options: [r`$-2$`, r`$1$`, r`$3$`, r`$9$`],
        correctAnswer: 1,
        explanation: r`At $x = 2$ the second line gives $y = 5$, and the meeting point lies on both lines, so $5 = 2(2) + b$ and $b = 1$. $-2$ uses 2 as the $y$-value. 3 is $7 - 4$, which skips finding $y$, and 9 adds the 4 instead of subtracting it.`,
      },
      {
        question: r`For which value of $m$ is the pair $(m, 2m)$ a solution of both $x + y = 9$ and $4x - y = 6$?`,
        options: [r`6`, r`4.5`, r`3`, r`1.5`],
        correctAnswer: 2,
        explanation: r`The first equation gives $m + 2m = 9$, so $m = 3$, and the second checks: $12 - 6 = 6$. 6 is $2m$, the $y$-value. 4.5 treats $y$ as $m$ in the first equation, and 1.5 divides 6 by 4 and ignores the $-y$.`,
      },
    ],
  },
  [r`If $3x + 2y = 19$ and $2x + 3y = 16$, how do you find $x + y$ without solving for $x$ or $y$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Given $5x + 3y = 29$ and $3x + 5y = 27$, a student wants $4x + 4y$ without finding $x$ or $y$. What is it?`,
        options: [r`56`, r`7`, r`28`, r`2`],
        correctAnswer: 2,
        explanation: r`Adding the equations gives $8x + 8y = 56$, and halving gives $4x + 4y = 28$. 56 is $8x + 8y$ and 7 is $x + y$, neither of which was asked. 2 comes from subtracting, $2x - 2y = 2$.`,
      },
      {
        question: r`Combine $6a - b = 20$ and $2a + b = 12$ to find the value of $4a$.`,
        options: [r`32`, r`4`, r`8`, r`16`],
        correctAnswer: 3,
        explanation: r`Adding the equations cancels $b$: $8a = 32$, so $4a = 16$. 32 is $8a$, and 4 is $a$ alone. 8 subtracts the right sides, $20 - 12$, but subtracting leaves $4a - 2b$, which still contains $b$.`,
      },
      {
        question: r`From $x + 3y = 10$ and $3x + 5y = 22$, find the value of $x + 2y$.`,
        options: [r`32`, r`8`, r`16`, r`6`],
        correctAnswer: 1,
        explanation: r`Adding gives $4x + 8y = 32$, and dividing by 4 gives $x + 2y = 8$ (check: $x = 4$ and $y = 2$). 32 stops before dividing, and 16 divides by 2 instead of 4. 6 is $x + y$, which comes from subtracting: $2x + 2y = 12$.`,
      },
      {
        question: r`Ivy's and Jo's test scores satisfy $2i + j = 170$ and $i + 2j = 160$. What is the mean of their two scores?`,
        options: [r`55`, r`110`, r`165`, r`10`],
        correctAnswer: 0,
        explanation: r`Adding gives $3i + 3j = 330$, so $i + j = 110$ and the mean is $110 \div 2 = 55$. 110 is the sum, not the mean, and 165 halves 330 without first dividing by 3. 10 is $i - j$, from subtracting the equations.`,
      },
      {
        question: r`If $5x + 2y = 31$ and $2x + 5y = 22$, what is the value of $6x - 6y$?`,
        options: [r`9`, r`3`, r`53`, r`18`],
        correctAnswer: 3,
        explanation: r`Subtracting gives $3x - 3y = 9$, and doubling gives $6x - 6y = 18$. 9 is $3x - 3y$ and 3 is $x - y$, each a step short or a step off. 53 adds the right sides, which builds $7x + 7y$, not a difference.`,
      },
      {
        question: r`If $a - 2b = 3$ and $2a + b = 11$, what is the value of $3a - b$?`,
        options: [r`14`, r`8`, r`5`, r`16`],
        correctAnswer: 0,
        explanation: r`Adding the equations gives $3a - b = 14$ in one step (check: $a = 5$, $b = 1$). 8 comes from subtracting the right sides, $11 - 3$, which gives $a + 3b$, not $3a - b$. 5 is $a$ alone, and 16 is $3a + b$.`,
      },
    ],
  },
  [r`How do you decide whether a system such as $2x - 3y = 5$ and $6x - 9y = 20$ has one, no, or infinitely many solutions?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The equations $6x - 4y = 10$ and $kx - 2y = 5$ describe the same line. What is $k$?`,
        options: [r`$3$`, r`$6$`, r`$12$`, r`$-3$`],
        correctAnswer: 0,
        explanation: r`Doubling the second equation gives $2kx - 4y = 10$, which matches the first when $2k = 6$, so $k = 3$. 6 copies the coefficient without scaling, 12 doubles 6 instead of halving it, and $-3$ changes the sign.`,
      },
      {
        question: r`A student rewrites $6x - 2y = 8$ to compare it with $y = 3x - 4$. How many solutions does this system have?`,
        options: [r`No solutions`, r`One solution`, r`Infinitely many`, r`Two solutions`],
        correctAnswer: 2,
        explanation: r`Solving $6x - 2y = 8$ for $y$ gives $y = 3x - 4$, the same line: same slope and same intercept, so every point on it works. No solutions would need the same slope with a different intercept. One solution needs different slopes, and two lines never share exactly two points.`,
      },
      {
        question: r`Graphed, $4x + 6y = c$ and $2x + 3y = 7$ turn out to be one and the same line. Which number is $c$?`,
        options: [r`7`, r`14`, r`3.5`, r`28`],
        correctAnswer: 1,
        explanation: r`Doubling $2x + 3y = 7$ gives $4x + 6y = 14$, and the equations are identical only when $c = 14$. With $c = 7$ the left sides match but the right sides differ, so there would be no solution. 3.5 halves instead of doubling, and 28 doubles twice.`,
      },
      {
        question: r`The lines $ax + 3y = 4$ and $2x - y = 5$ never meet. What is $a$?`,
        options: [r`$6$`, r`$2$`, r`$-3$`, r`$-6$`],
        correctAnswer: 3,
        explanation: r`Lines that never meet give no solution. Multiplying $2x - y = 5$ by $-3$ gives $-6x + 3y = -15$, so the left sides match when $a = -6$, and $4 \neq -15$. 6 drops the negative sign, 2 copies the coefficient, and $-3$ is the multiplier, not the coefficient.`,
      },
      {
        question: r`Rewrite $4x - 6y = 12$ in slope-intercept form and compare it with $y = \frac{2}{3}x + 1$. How many solutions does the system of the two equations have?`,
        options: [r`One solution`, r`Two solutions`, r`Infinitely many`, r`No solutions`],
        correctAnswer: 3,
        explanation: r`Solving $4x - 6y = 12$ for $y$ gives $y = \frac{2}{3}x - 2$: the same slope as the first line with a different intercept, so the lines are parallel and never meet. Infinitely many would need the same intercept too, and one solution needs different slopes.`,
      },
      {
        question: r`Each choice pairs $2x - y = 4$ with a second equation. Which system has exactly one solution?`,
        options: [r`$2x - y = 4$ and $4x - 2y = 8$`, r`$2x - y = 4$ and $4x - 2y = 3$`, r`$2x - y = 4$ and $4x + 2y = 8$`, r`$2x - y = 4$ and $-4x + 2y = 1$`],
        correctAnswer: 2,
        explanation: r`Doubling $2x - y = 4$ gives $4x - 2y = 8$, so $4x + 2y = 8$ cannot be matched and that system has exactly one solution. $4x - 2y = 8$ is the same line (infinitely many). $4x - 2y = 3$ and $-4x + 2y = 1$ match the left side, or its negative, with a different right side, so they have none.`,
      },
    ],
  },
  [r`While solving a system, every variable cancels and you are left with $0 = 0$, or with $0 = 5$. What does each result mean?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Substituting $y = 4x - 3$ into $8x - 2y = 6$, a student gets $6 = 6$ and writes "$x = 6$." What is the correct conclusion?`,
        options: [r`There is no solution`, r`The solution has $x = 6$`, r`Infinitely many solutions`, r`The solution is $(0, 0)$`],
        correctAnswer: 2,
        explanation: r`$8x - 2(4x - 3) = 6$ simplifies to $6 = 6$, a true statement with no variable left, so every point on the line works. The 6 is not a value of $x$, and $(0, 0)$ does not even satisfy $y = 4x - 3$. A false statement would have meant no solution.`,
      },
      {
        question: r`Line one has slope 3 and $y$-intercept 2. Line two has slope 3 and $y$-intercept $-5$. What is true of the system of the two lines?`,
        options: [r`Infinitely many: the slopes match`, r`One solution: the intercepts differ`, r`One solution, at $x = 0$`, r`No solution: the lines are parallel`],
        correctAnswer: 3,
        explanation: r`The same slope with a different intercept makes parallel lines, and setting $3x + 2 = 3x - 5$ leaves the false statement $2 = -5$, so there is no solution. Matching slopes give infinitely many only when the intercepts also match. Different intercepts alone never produce one solution.`,
      },
    ],
  },
  [r`A food truck sold 90 tacos and burritos; tacos cost 3 dollars, burritos 7 dollars, and sales were 390 dollars. What two equations find the burritos, and what shortcut works?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A 30-question test has questions worth either 2 or 5 points, for 102 points in all. How many 5-point questions are on the test?`,
        options: [r`14`, r`16`, r`8.4`, r`15`],
        correctAnswer: 0,
        explanation: r`If all 30 were worth 2 points the total would be 60; each 5-point question adds 3 more, so $42 \div 3 = 14$. Check: $16(2) + 14(5) = 102$. 16 is the number of 2-point questions, 8.4 divides 42 by 5 instead of 3, and 15 splits the questions evenly.`,
      },
      {
        question: r`A bakery sold 75 boxes of cookies, small boxes at 2 dollars and large boxes at 5 dollars, for 240 dollars. How many large boxes did it sell?`,
        options: [r`45`, r`30`, r`18`, r`48`],
        correctAnswer: 1,
        explanation: r`With $s + l = 75$ and $2s + 5l = 240$: all small boxes would bring 150 dollars, and each large box adds 3 more, so $90 \div 3 = 30$. 45 is the number of small boxes. 18 divides 90 by 5, and 48 divides the whole 240 by 5.`,
      },
      {
        question: r`A lot held 60 vehicles, all cars and motorcycles. Parking cost 8 dollars per car and 3 dollars per motorcycle, and the fees totaled 405 dollars. How many cars were parked?`,
        options: [r`15`, r`30`, r`75`, r`45`],
        correctAnswer: 3,
        explanation: r`With $c + m = 60$ and $8c + 3m = 405$, substitute $m = 60 - c$: $180 + 5c = 405$, so $c = 45$. 15 is the number of motorcycles and 30 splits the lot evenly. 75 divides the 225-dollar gap by 3 instead of by the 5-dollar difference.`,
      },
      {
        question: r`A student bought 20 items, pens at 1.50 dollars and markers at 2.25 dollars, and spent 39 dollars. How many markers did the student buy?`,
        options: [r`8`, r`4`, r`12`, r`6`],
        correctAnswer: 2,
        explanation: r`All pens would cost 30 dollars; each marker adds 0.75 dollars, so $9 \div 0.75 = 12$. Check: $8(1.50) + 12(2.25) = 12 + 27 = 39$. 8 is the number of pens, and 4 and 6 divide the 9-dollar gap by one item's full price instead of the difference.`,
      },
      {
        question: r`A theater sold 200 tickets at 15 or 25 dollars each and took in 3,800 dollars. How many more 15-dollar tickets than 25-dollar tickets were sold?`,
        options: [r`40`, r`80`, r`120`, r`32`],
        correctAnswer: 0,
        explanation: r`All 15-dollar tickets would bring 3,000; each 25-dollar ticket adds 10, so there were $800 \div 10 = 80$ of them and 120 of the others, a difference of 40. 80 and 120 are the two counts, not what was asked. 32 divides 800 by 25 instead of 10.`,
      },
      {
        question: r`Twenty-five coins, all dimes and quarters, are worth 4.75 dollars in all. How many of the coins are quarters?`,
        options: [r`10`, r`9`, r`19`, r`15`],
        correctAnswer: 3,
        explanation: r`Work in cents. All dimes would be 250 cents; each quarter adds 15 more, so $225 \div 15 = 15$ quarters. Check: $10(10) + 15(25) = 475$. 10 is the number of dimes, 9 divides 225 by 25, and 19 divides 475 by 25 as if every coin were a quarter.`,
      },
    ],
  },
  [r`A question asks which system models a count-and-value situation. What do the correct equations look like, and what are the usual wrong patterns?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A game gives 4 points per goal and takes away 3 points per foul. A team had 26 goals and fouls combined and finished with 55 points. Which system models $g$ goals and $f$ fouls?`,
        options: [r`$g + f = 26$ and $4g + 3f = 55$`, r`$g + f = 26$ and $4g - 3f = 55$`, r`$g + f = 55$ and $4g - 3f = 26$`, r`$g - f = 26$ and $4g - 3f = 55$`],
        correctAnswer: 1,
        explanation: r`The count uses plain variables, $g + f = 26$, and a lost value is negative, so the points are $4g - 3f = 55$. $4g + 3f$ adds the fouls' points instead of taking them away. $g + f = 55$ swaps the two totals, and $g - f = 26$ is not a count.`,
      },
      {
        question: r`A grocer mixes almonds at 8 dollars per pound with raisins at 3 dollars per pound to make 15 pounds of a mix worth 6 dollars per pound. Which system models $a$ pounds of almonds and $r$ pounds of raisins?`,
        options: [r`$a + r = 15$ and $8a + 3r = 6$`, r`$a + r = 90$ and $8a + 3r = 15$`, r`$a + r = 15$ and $11(a + r) = 90$`, r`$a + r = 15$ and $8a + 3r = 90$`],
        correctAnswer: 3,
        explanation: r`Pounds add up, $a + r = 15$, and pounds times price add up to total pounds times the mix's price: $8a + 3r = 6(15) = 90$. Writing 6 on the right uses the price per pound as a total. $a + r = 90$ swaps the totals, and $11(a + r)$ adds the two prices.`,
      },
    ],
  },
  [r`The sum of two numbers is 40 and their difference is 14. What is the fastest route to the larger number, and how do you write "the larger is 4 less than 3 times the smaller"?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A laptop and its case cost 1,150 dollars together, and the laptop costs 950 dollars more than the case. What does the case cost, in dollars?`,
        options: [r`100`, r`200`, r`1,050`, r`575`],
        correctAnswer: 0,
        explanation: r`With $l + c = 1150$ and $l - c = 950$, subtracting gives $2c = 200$, so the case is 100 dollars. 1,050 is the laptop. 200 is $2c$, one step short, and 575 splits the total evenly, which ignores the difference.`,
      },
      {
        question: r`A class has 3 more than twice as many girls as boys, and 13 more girls than boys. How many students are in the class?`,
        options: [r`23`, r`10`, r`33`, r`27`],
        correctAnswer: 2,
        explanation: r`$g = 2b + 3$ is ready to substitute into $g - b = 13$: $b + 3 = 13$, so $b = 10$, $g = 23$, and there are 33 students. 23 and 10 are the girls and boys alone. 27 writes "3 more than twice" as $2(b + 3)$, which gives 7 boys and 20 girls.`,
      },
      {
        question: r`A jar has 3 times as many red marbles as blue marbles, and 34 more red marbles than blue. How many marbles are in the jar?`,
        options: [r`17`, r`51`, r`136`, r`68`],
        correctAnswer: 3,
        explanation: r`$r = 3b$ substitutes into $r - b = 34$: $2b = 34$, so $b = 17$, $r = 51$, and the total is 68. 17 and 51 count only one color. 136 multiplies the difference by 4 instead of the number of blue marbles.`,
      },
      {
        question: r`A 45-foot rope is cut into two pieces, and the longer piece is twice as long as the shorter. How long is the longer piece, in feet?`,
        options: [r`15`, r`30`, r`22.5`, r`90`],
        correctAnswer: 1,
        explanation: r`$L = 2s$ substitutes into $L + s = 45$: $3s = 45$, so $s = 15$ and $L = 30$. 15 is the shorter piece. 22.5 cuts the rope in half, and 90 doubles the whole rope.`,
      },
      {
        question: r`Two stacks of books differ by 9 books, and twice the taller stack's count is 5 more than 3 times the shorter stack's count. How many books are in the taller stack?`,
        options: [r`22`, r`13`, r`32`, r`35`],
        correctAnswer: 0,
        explanation: r`Write $L = s + 9$ and substitute into $2L = 3s + 5$: $2s + 18 = 3s + 5$, so $s = 13$ and $L = 22$. 13 is the shorter stack and 35 is the total. 32 writes "5 more than" as $3s - 5$, which gives $s = 23$.`,
      },
      {
        question: r`A shipment holds 64 boxes, some large and some small, with 12 more small boxes than large ones. How many small boxes are there?`,
        options: [r`26`, r`52`, r`32`, r`38`],
        correctAnswer: 3,
        explanation: r`With $s + l = 64$ and $s - l = 12$, adding gives $2s = 76$, so $s = 38$. 26 is the number of large boxes. 52 subtracts 12 from 64 and stops without halving, and 32 splits the boxes evenly.`,
      },
    ],
  },
  [r`Company A charges 50 dollars plus 15 dollars per hour, and Company B charges 20 dollars plus 21 dollars per hour. When do they cost the same, and what is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Taxi Ace charges 12 dollars plus 2 dollars per mile, and Taxi Bolt charges 3 dollars plus 3 dollars per mile. For what trip length, in miles, do they charge the same?`,
        options: [r`9`, r`4.5`, r`3`, r`1.8`],
        correctAnswer: 0,
        explanation: r`$12 + 2m = 3 + 3m$, so $m = 9$; both charge 30 dollars. 4.5 and 3 divide the 9-dollar gap in fixed fees by one company's rate. 1.8 divides it by $2 + 3$, adding the rates when they should be subtracted.`,
      },
      {
        question: r`Plan P costs 30 dollars plus 0.20 dollars per text, and Plan Q costs 18 dollars plus 0.35 dollars per text. What is the monthly cost, in dollars, when the two plans cost the same?`,
        options: [r`80`, r`46`, r`58`, r`12`],
        correctAnswer: 1,
        explanation: r`The plans match when $30 + 0.20t = 18 + 0.35t$, so $12 = 0.15t$ and $t = 80$ texts; the cost is then $30 + 16 = 46$ dollars. 80 is the number of texts, not the cost. 58 mixes the plans, $30 + 0.35(80)$, and 12 is only the gap in fixed fees.`,
      },
      {
        question: r`Rental A costs 40 dollars plus 0.30 dollars per mile, and Rental B costs 25 dollars plus 0.50 dollars per mile. For trips longer than how many miles does Rental A cost less?`,
        options: [r`50`, r`30`, r`18.75`, r`75`],
        correctAnswer: 3,
        explanation: r`The costs match when $15 = 0.20m$, at 75 miles. Past that point Rental A, with the lower rate, wins. 50 and 30 divide the 15-dollar gap by one rental's rate, and 18.75 divides by $0.30 + 0.50$, adding the rates.`,
      },
      {
        question: r`Company A charges 50 dollars plus 15 dollars per hour. Company B charges a fixed fee plus 25 dollars per hour, and the two cost the same for a 4-hour job. What is Company B's fixed fee, in dollars?`,
        options: [r`110`, r`40`, r`10`, r`60`],
        correctAnswer: 2,
        explanation: r`At 4 hours Company A costs $50 + 60 = 110$ dollars, so $F + 25(4) = 110$ and $F = 10$. 110 is the matching total, not the fee. 40 is the rate gap over 4 hours, and 60 adds one hour's 10-dollar rate gap to 50 instead of taking away four hours' worth.`,
      },
      {
        question: r`Candle A is 30 cm tall and burns 2 cm per hour. Candle B is 20 cm tall and burns 0.75 cm per hour. After how many hours are they the same height?`,
        options: [r`8`, r`5`, r`13.3`, r`3.6`],
        correctAnswer: 0,
        explanation: r`$30 - 2h = 20 - 0.75h$, so $10 = 1.25h$ and $h = 8$; both are 14 cm. 5 and 13.3 divide the 10-cm gap by one candle's rate, and 3.6 divides it by $2 + 0.75$, adding the rates when they should be subtracted.`,
      },
      {
        question: r`Eli has 200 dollars and saves 15 dollars a week. Fay has 80 dollars and saves 35 dollars a week. After how many weeks will they have the same amount?`,
        options: [r`8`, r`6`, r`2.4`, r`3.4`],
        correctAnswer: 1,
        explanation: r`$200 + 15w = 80 + 35w$, so $120 = 20w$ and $w = 6$; both then have 290 dollars. 8 and 3.4 divide the 120-dollar gap by one person's weekly savings, and 2.4 divides by $15 + 35$, adding the rates.`,
      },
    ],
  },
  [r`Three notebooks and 2 pens cost 13.50 dollars, and 1 notebook and 4 pens cost 9.50 dollars. How do you find the cost of one notebook, and when does adding the equations finish faster?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two hot dogs and 3 sodas cost 13 dollars, and 2 hot dogs and 1 soda cost 9 dollars. What does one hot dog cost, in dollars?`,
        options: [r`3.50`, r`2.00`, r`4.50`, r`5.50`],
        correctAnswer: 0,
        explanation: r`The hot-dog terms already match, so subtract: $2s = 4$ and a soda is 2.00 dollars. Then $2h + 2 = 9$, so a hot dog is 3.50 dollars. 2.00 is the soda, 4.50 halves 9 as if the soda were free, and 5.50 is one of each.`,
      },
      {
        question: r`Five pencils and 2 erasers cost 2.30 dollars, and 3 pencils and 4 erasers cost 2.50 dollars. What does one eraser cost, in dollars?`,
        options: [r`0.30`, r`0.40`, r`0.70`, r`0.60`],
        correctAnswer: 1,
        explanation: r`Double the first: $10p + 4e = 4.60$. Subtract the second: $7p = 2.10$, so $p = 0.30$, and $2e = 2.30 - 1.50 = 0.80$ gives $e = 0.40$. 0.30 is the pencil, 0.70 is one of each, and 0.60 adds the equations and divides 4.80 by 8, though the sum is $8p + 6e$.`,
      },
      {
        question: r`Two shirts and 5 hats cost 81 dollars, and 4 shirts and 1 hat cost 63 dollars. What do 2 shirts and 2 hats cost together, in dollars?`,
        options: [r`24`, r`144`, r`72`, r`48`],
        correctAnswer: 3,
        explanation: r`Adding gives 6 shirts and 6 hats for 144 dollars, so 1 of each is 24 and 2 of each is 48 (check: shirts 13, hats 11). 24 is one of each, not two. 144 is six of each, and 72 halves 144, which is three of each.`,
      },
      {
        question: r`Three bagels and 2 juices cost 12.00 dollars, and 5 bagels and 3 juices cost 19.25 dollars. What does one juice cost, in dollars?`,
        options: [r`2.50`, r`4.75`, r`7.25`, r`2.25`],
        correctAnswer: 3,
        explanation: r`Multiply the first by 5 and the second by 3: $15b + 10j = 60$ and $15b + 9j = 57.75$. Subtracting gives $j = 2.25$, and then $b = 2.50$. 2.50 is the bagel, 4.75 is one of each, and 7.25 is $19.25 - 12$, the price of 2 bagels and 1 juice.`,
      },
      {
        question: r`Four large boxes and 1 small box weigh 38 pounds, and 1 large box and 3 small boxes weigh 26 pounds. How much does one small box weigh, in pounds?`,
        options: [r`6`, r`8`, r`14`, r`6.4`],
        correctAnswer: 0,
        explanation: r`Triple the first: $12L + 3S = 114$. Subtract the second: $11L = 88$, so $L = 8$, and $4(8) + S = 38$ gives $S = 6$. 8 is the large box and 14 is one of each. 6.4 adds the equations and divides 64 by 10, though the sum is $5L + 4S$.`,
      },
      {
        question: r`Two floor tickets and 3 balcony tickets cost 210 dollars, and 3 floor tickets and 2 balcony tickets cost 240 dollars. What does one floor ticket cost, in dollars?`,
        options: [r`30`, r`60`, r`90`, r`45`],
        correctAnswer: 1,
        explanation: r`Adding gives $5f + 5b = 450$, so $f + b = 90$; subtracting gives $f - b = 30$. Adding those, $2f = 120$ and a floor ticket is 60 dollars. 30 is the balcony ticket, 90 is one of each, and 45 splits 90 evenly.`,
      },
    ],
  },
}
