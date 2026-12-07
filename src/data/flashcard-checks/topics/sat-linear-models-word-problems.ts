import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-linear-models-word-problems`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`In a linear model $y = mx + b$ built from a situation, what do $m$ and $b$ mean?`]: {
    question: r`The height of a candle, in centimeters, $t$ hours after it is lit is modeled by $h = 24 - 1.5t$. Which statement correctly describes the candle?`,
    options: [r`It starts 24 cm tall and gets 1.5 cm shorter each hour.`, r`It starts 1.5 cm tall and gets 24 cm shorter each hour.`, r`It starts 24 cm tall and gets 1.5 cm taller each hour.`, r`It starts 24 cm tall and burns out after 1.5 hours.`],
    correctAnswer: 0,
    explanation: r`The constant 24 is the height when $t = 0$, and the coefficient $-1.5$ is the change in height for each additional hour, so the candle loses 1.5 cm per hour. Swapping the two numbers mixes up the starting value and the rate, calling the change a gain ignores the negative sign, and 1.5 is a rate, not a burn time (the candle lasts $24 \div 1.5 = 16$ hours).`,
  },
  [r`How do you write a model for a one-time fee plus a fixed amount per unit?`]: {
    question: r`A kayak rental charges a one-time equipment fee of 12 dollars plus 7 dollars for each hour on the water. What is the total cost of a 4-hour rental?`,
    options: [r`76 dollars`, r`55 dollars`, r`40 dollars`, r`28 dollars`],
    correctAnswer: 2,
    explanation: r`The fee is added once and only the hourly rate is multiplied: $12 + 7(4) = 40$ dollars. The answer 76 multiplies the fee by the hours too, $(12 + 7)(4)$; 55 multiplies the fee instead of the rate, $12(4) + 7$; and 28 leaves the fee out.`,
  },
  [r`Two plans each have a fee and a rate. How do you find when they cost the same?`]: {
    question: r`A print shop charges an 18 dollar setup fee plus 0.25 dollars per flyer. A second shop charges a 60 dollar setup fee plus 0.10 dollars per flyer. For how many flyers do the two shops charge the same total?`,
    options: [r`120 flyers`, r`280 flyers`, r`168 flyers`, r`520 flyers`],
    correctAnswer: 1,
    explanation: r`Set the totals equal: $18 + 0.25n = 60 + 0.10n$, so $0.15n = 42$ and $n = 280$. Check: both shops charge 88 dollars. The answer 120 divides 42 by the sum of the rates, 168 divides 42 by 0.25 alone, and 520 adds the two fees before dividing by 0.15.`,
  },
  [r`A flat fee plus a rate is described by two totals (a 2-hour job costs 155 dollars, a 5-hour job costs 320 dollars). How do you find the rate and the fee?`]: {
    question: r`A moving company charges a flat fee plus a fixed hourly rate. A 3-hour move costs 210 dollars and a 7-hour move costs 410 dollars. What is the flat fee?`,
    options: [r`50 dollars`, r`70 dollars`, r`160 dollars`, r`60 dollars`],
    correctAnswer: 3,
    explanation: r`The hourly rate is the slope between the two jobs: $\frac{410 - 210}{7 - 3} = 50$ dollars per hour. The fee is what is left of a total: $210 - 3(50) = 60$ dollars. The answer 50 is the hourly rate, 70 comes from dividing 210 by 3 as if there were no fee, and 160 subtracts only one hour of work from 210.`,
  },
  [r`How do you set up a problem about consecutive integers?`]: {
    question: r`Four lockers in a row are numbered with consecutive odd integers, and the four numbers add to $96$. What is the largest of the four locker numbers?`,
    options: [r`$21$`, r`$25$`, r`$27$`, r`$33$`],
    correctAnswer: 2,
    explanation: r`Consecutive odd integers go up by 2: $x + (x + 2) + (x + 4) + (x + 6) = 96$ gives $4x + 12 = 96$, so $x = 21$ and the numbers are $21, 23, 25, 27$. The largest is $27$. The answer $21$ is the smallest number, $25$ is the third, and $33$ adds the whole $12$ to $21$ instead of $6$.`,
  },
  [r`A length is cut into pieces described in terms of one another. How do you set it up?`]: {
    question: r`A carpenter saws a 64-inch board into three pieces. The second piece is 3 times as long as the first, and the third piece is 4 inches longer than the first. How much longer is the second piece than the third piece?`,
    options: [r`20 inches`, r`12 inches`, r`24 inches`, r`36 inches`],
    correctAnswer: 0,
    explanation: r`Let the first piece be $x$: $x + 3x + (x + 4) = 64$ gives $5x = 60$, so $x = 12$. The pieces are 12, 36 and 16 inches, and the second is $36 - 16 = 20$ inches longer than the third. The answer 12 is the first piece, 36 is the second piece itself, and 24 compares the second piece with the first instead of the third.`,
  },
  [r`A rectangle's perimeter and a relationship between its sides are given. How do you find its area?`]: {
    question: r`It takes 68 inches of trim to go all the way around a rectangular picture frame. The frame's length is 6 inches more than its width. What is the area enclosed by the frame, in square inches?`,
    options: [r`$196$`, r`$280$`, r`$400$`, r`$34$`],
    correctAnswer: 1,
    explanation: r`With width $w$ and length $w + 6$: $2(w + w + 6) = 68$ gives $2w + 6 = 34$, so $w = 14$ and the length is $20$. The area is $14 \times 20 = 280$. The answer $34$ is only the sum of the length and width, $196$ squares the width, and $400$ squares the length.`,
  },
  [r`A job is a fraction done, then a known amount more is done and a larger fraction is done. How do you find the whole?`]: {
    question: r`A file download is $\frac{1}{3}$ complete. After another 84 megabytes arrive, the download is $\frac{4}{5}$ complete. What is the total size of the file?`,
    options: [r`105 megabytes`, r`144 megabytes`, r`252 megabytes`, r`180 megabytes`],
    correctAnswer: 3,
    explanation: r`The 84 megabytes are $\frac{4}{5} - \frac{1}{3} = \frac{7}{15}$ of the file, so the file is $84 \div \frac{7}{15} = 180$ megabytes. The answer 105 treats 84 as $\frac{4}{5}$ of the file, 252 treats 84 as $\frac{1}{3}$ of the file, and 144 is the amount downloaded so far, not the whole file.`,
  },
  [r`Two objects move toward each other. How do you find when they meet?`]: {
    question: r`Two hikers start at the same time from opposite ends of a 36-kilometer trail and walk toward each other. One walks 4 kilometers per hour and the other walks 5 kilometers per hour. After how many hours do they meet?`,
    options: [r`4 hours`, r`7.2 hours`, r`9 hours`, r`36 hours`],
    correctAnswer: 0,
    explanation: r`Walking toward each other, the hikers close the gap at the sum of their speeds: $9t = 36$, so $t = 4$ hours. The answer 36 hours subtracts the speeds, 9 hours uses only the slower hiker's speed, and 7.2 hours uses only the faster hiker's speed.`,
  },
  [r`One quantity is draining and another is filling. How do you find when one is twice the other?`]: {
    question: r`A jug holding 84 ounces of water is emptied at 3 ounces per minute into a pitcher that already holds 6 ounces. After how many minutes does the jug hold exactly twice as much water as the pitcher?`,
    options: [r`12 minutes`, r`13 minutes`, r`8 minutes`, r`18 minutes`],
    correctAnswer: 2,
    explanation: r`The jug holds $84 - 3t$ and the pitcher holds $6 + 3t$, so $84 - 3t = 2(6 + 3t)$ gives $72 = 9t$ and $t = 8$ (the jug holds 60 ounces and the pitcher 30). The answer 12 doubles only the 6 and not the $3t$, 13 is when the two amounts are equal, and 18 is when the pitcher holds twice as much as the jug.`,
  },
  [r`A model gives one quantity (pages, miles) but the question asks for another (minutes, gallons). What is the last step?`]: {
    question: r`A caterer's charge for an event is $C = 6s + 90$ dollars, where $s$ is the number of sandwiches ordered. Sandwiches are delivered on trays of 12. An event's charge was 450 dollars. How many trays were delivered?`,
    options: [r`30 trays`, r`60 trays`, r`720 trays`, r`5 trays`],
    correctAnswer: 3,
    explanation: r`First solve the model for sandwiches: $6s + 90 = 450$ gives $s = 60$. Then convert to trays: $60 \div 12 = 5$. The answer 60 stops at the number of sandwiches, 30 divides 360 by 12 without first dividing by the price of 6 dollars, and 720 multiplies by 12 instead of dividing.`,
  },
  [r`How do you find a linear function's rule from a table of values?`]: {
    question: r`A table for a linear function lists three rows: when $x = 3$, $y = 7$; when $x = 5$, $y = 1$; and when $x = 7$, $y = -5$. Which equation gives the function?`,
    options: [r`$y = 3x - 2$`, r`$y = -3x + 16$`, r`$y = -3x + 7$`, r`$y = -\frac{1}{3}x + 8$`],
    correctAnswer: 1,
    explanation: r`The slope is $\frac{1 - 7}{5 - 3} = -3$, and the row $(3, 7)$ gives $7 = -3(3) + b$, so $b = 16$. The equation $y = 3x - 2$ has the slope's sign flipped, $y = -3x + 7$ uses a $y$-value from the table as the intercept, and the slope $-\frac{1}{3}$ divides the change in $x$ by the change in $y$. Each of those fits at most one row.`,
  },
}
