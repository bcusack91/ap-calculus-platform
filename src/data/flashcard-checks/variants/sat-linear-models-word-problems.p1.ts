import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-linear-models-word-problems`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`In a linear model $y = mx + b$ built from a situation, what do $m$ and $b$ mean?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A plumber's bill for a job that takes $h$ hours is modeled by $C = 65h + 40$ dollars. Which change to the plumber's pricing would change the $40$ in the model but leave the $65$ alone?`,
        options: [r`The plumber raises the charge for each hour.`, r`The plumber takes more hours to do the job.`, r`The plumber raises the one-time visit fee.`, r`The plumber takes fewer hours to do the job.`],
        correctAnswer: 2,
        explanation: r`The $40$ is the value of $C$ when $h = 0$, so it is the one-time visit fee, and only a change to that fee changes it. The charge for each hour is the $65$, the rate of change. Taking more or fewer hours changes the input $h$, not either number in the model.`,
      },
      {
        question: r`A tank holds 180 liters of water and loses 6 liters every minute. The volume left after $t$ minutes is written as $V = mt + b$. What are $m$ and $b$?`,
        options: [r`$m = -6$ and $b = 180$`, r`$m = 6$ and $b = 180$`, r`$m = 180$ and $b = -6$`, r`$m = -30$ and $b = 180$`],
        correctAnswer: 0,
        explanation: r`$b$ is the amount when $t = 0$, which is 180 liters, and $m$ is the change in volume for each minute, which is $-6$ because the tank is losing water. $m = 6$ would describe a tank that is filling. Swapping the two numbers mixes up the rate and the starting value, and $-30$ uses the 30 minutes it takes to empty, which is not a rate.`,
      },
    ],
  },
  [r`How do you write a model for a one-time fee plus a fixed amount per unit?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A bowling alley charges 8 dollars once for shoe rental plus 4 dollars for each game. A bowler's total was 36 dollars. How many games did the bowler play?`,
        options: [r`9 games`, r`11 games`, r`3 games`, r`7 games`],
        correctAnswer: 3,
        explanation: r`The total is $8 + 4n = 36$, so $4n = 28$ and $n = 7$. Dividing 36 by 4 without removing the fee gives 9, and adding the fee before dividing gives 11. Dividing 36 by $8 + 4$ gives 3, which treats the fee as if it were charged for every game.`,
      },
      {
        question: r`A streaming service charges an activation fee once and then 11 dollars each month. After 6 months a customer has paid 91 dollars in all. How much is the activation fee?`,
        options: [r`80 dollars`, r`25 dollars`, r`66 dollars`, r`157 dollars`],
        correctAnswer: 1,
        explanation: r`Six months of service cost $6 \times 11 = 66$ dollars, so the fee is $91 - 66 = 25$ dollars. 66 dollars is the monthly part, not the fee. 80 dollars subtracts only one month, and 157 dollars adds the monthly part instead of subtracting it.`,
      },
      {
        question: r`A tutor charges a 20 dollar materials fee once plus a fixed amount for each session. A student paid 300 dollars in all for 8 sessions. How much does the tutor charge for each session?`,
        options: [r`37.50 dollars`, r`35 dollars`, r`40 dollars`, r`280 dollars`],
        correctAnswer: 1,
        explanation: r`Take off the fee first: $300 - 20 = 280$ dollars for 8 sessions, which is 35 dollars each. 37.50 dollars divides the whole 300 by 8 and so spreads the fee over the sessions. 40 dollars adds the fee before dividing, and 280 dollars is the cost of all 8 sessions together.`,
      },
      {
        question: r`A climbing gym charges a 25 dollar membership fee once and then 9 dollars for each visit. What is the total cost for a member who makes 12 visits?`,
        options: [r`408 dollars`, r`309 dollars`, r`108 dollars`, r`133 dollars`],
        correctAnswer: 3,
        explanation: r`The total is $25 + 9(12) = 25 + 108 = 133$ dollars. 408 dollars multiplies the fee by 12 as well, $(25 + 9)(12)$, but the fee is paid once. 309 dollars multiplies the fee instead of the rate, and 108 dollars leaves the fee out.`,
      },
      {
        question: r`A bike shop charges a 15 dollar fitting fee once plus 6 dollars for each hour of a rental. How much more does a 9-hour rental cost than a 4-hour rental?`,
        options: [r`30 dollars`, r`45 dollars`, r`69 dollars`, r`105 dollars`],
        correctAnswer: 0,
        explanation: r`Both rentals include the same 15 dollar fee, so the difference is only the 5 extra hours: $5 \times 6 = 30$ dollars. 45 dollars adds the fee again to the difference. 69 dollars is the whole cost of the 9-hour rental, and 105 dollars multiplies $15 + 6$ by 5.`,
      },
      {
        question: r`A scooter rental charges 2 dollars to unlock the scooter plus 0.30 dollars for each minute of riding. What is the total cost of a ride that lasts half an hour?`,
        options: [r`2.15 dollars`, r`9 dollars`, r`11 dollars`, r`69 dollars`],
        correctAnswer: 2,
        explanation: r`Half an hour is 30 minutes, so the cost is $2 + 0.30(30) = 2 + 9 = 11$ dollars. 2.15 dollars uses $0.5$ for the time without changing hours to minutes. 9 dollars leaves out the unlock charge, and 69 dollars multiplies the unlock charge by 30 too.`,
      },
    ],
  },
  [r`Two plans each have a fee and a rate. How do you find when they cost the same?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Music studio A charges a 100 dollar registration fee plus 15 dollars per lesson. Studio B charges a 30 dollar registration fee plus 25 dollars per lesson. For how many lessons are the two totals the same?`,
        options: [r`7 lessons`, r`13 lessons`, r`1.75 lessons`, r`3.25 lessons`],
        correctAnswer: 0,
        explanation: r`Set the totals equal: $100 + 15n = 30 + 25n$ gives $70 = 10n$, so $n = 7$. Adding the fees instead of subtracting them gives $130 \div 10 = 13$. Adding the two rates gives $70 \div 40 = 1.75$, and making both mistakes gives $3.25$.`,
      },
      {
        question: r`Truck rental X charges a 40 dollar fee plus 0.50 dollars per mile. Truck rental Y charges a 25 dollar fee plus 0.80 dollars per mile. At the distance where the two cost the same, what does each rental cost?`,
        options: [r`50 dollars`, r`15 dollars`, r`65 dollars`, r`130 dollars`],
        correctAnswer: 2,
        explanation: r`$40 + 0.50m = 25 + 0.80m$ gives $15 = 0.30m$, so $m = 50$ miles, and the cost is $40 + 0.50(50) = 65$ dollars. 50 is the number of miles, not the cost. 15 dollars is only the gap between the fees, and 130 dollars is the two rentals added together.`,
      },
      {
        question: r`Gym A charges a 10 dollar sign-up fee plus 25 dollars per month. Gym B charges a 70 dollar sign-up fee plus 10 dollars per month. After how many months has a member of Gym A paid exactly 30 dollars MORE in total than a member of Gym B?`,
        options: [r`4 months`, r`6 months`, r`2 months`, r`9 months`],
        correctAnswer: 1,
        explanation: r`Set the difference equal to 30: $(10 + 25m) - (70 + 10m) = 30$ gives $15m - 60 = 30$, so $m = 6$. Setting the totals equal gives 4 months, when the two have paid the same. 2 months divides 30 by 15 and ignores the 60 dollar gap in fees, and 9 months divides 90 by Gym B's rate alone.`,
      },
      {
        question: r`Two phone plans cost the same in a month with 300 minutes of calls. Plan A charges a 20 dollar fee plus 0.05 dollars per minute. Plan B charges a fee plus 0.03 dollars per minute. What is Plan B's fee?`,
        options: [r`35 dollars`, r`14 dollars`, r`44 dollars`, r`26 dollars`],
        correctAnswer: 3,
        explanation: r`Plan A costs $20 + 0.05(300) = 35$ dollars. Plan B's minutes cost $0.03(300) = 9$ dollars, so its fee is $35 - 9 = 26$ dollars. 35 dollars is Plan A's whole total, 44 dollars adds the 9 instead of subtracting it, and 14 dollars moves the 6 dollar gap in minute charges the wrong way from 20.`,
      },
      {
        question: r`Two caterers charge the same total for a party of 40 guests. The first charges a 200 dollar fee plus 12 dollars per guest. The second charges an 80 dollar fee plus a fixed amount per guest. What does the second caterer charge per guest?`,
        options: [r`17 dollars`, r`9 dollars`, r`19 dollars`, r`15 dollars`],
        correctAnswer: 3,
        explanation: r`The first caterer's total is $200 + 12(40) = 680$ dollars. For the second, $80 + 40r = 680$ gives $40r = 600$, so $r = 15$. 17 dollars divides 680 by 40 without removing the 80 dollar fee, and 19 dollars adds that fee. 9 dollars moves the 3 dollar gap the wrong way from 12.`,
      },
      {
        question: r`Delivery service P charges an 8 dollar fee plus 2 dollars per kilometer. Service Q charges a 20 dollar fee plus 1.50 dollars per kilometer. For a trip 10 kilometers LONGER than the distance at which they cost the same, how much more does P cost than Q?`,
        options: [r`12 dollars`, r`5 dollars`, r`17 dollars`, r`20 dollars`],
        correctAnswer: 1,
        explanation: r`They cost the same at $8 + 2d = 20 + 1.5d$, so $d = 24$ kilometers. Past that point P gains $2 - 1.50 = 0.50$ dollars on Q each kilometer, so 10 more kilometers makes P cost 5 dollars more (at 34 kilometers, 76 against 71). 12 dollars is the gap in fees, 17 dollars adds that gap again, and 20 dollars uses P's full rate.`,
      },
    ],
  },
  [r`A flat fee plus a rate is described by two totals (a 2-hour job costs 155 dollars, a 5-hour job costs 320 dollars). How do you find the rate and the fee?`]: {
    kind: 'calc',
    more: [
      {
        question: r`An electrician charges a flat fee plus a fixed hourly rate. A 2-hour job costs 130 dollars and a 6-hour job costs 310 dollars. What is the hourly rate?`,
        options: [r`55 dollars per hour`, r`65 dollars per hour`, r`45 dollars per hour`, r`180 dollars per hour`],
        correctAnswer: 2,
        explanation: r`The rate is the slope: $\frac{310 - 130}{6 - 2} = \frac{180}{4} = 45$ dollars per hour. 180 is the difference in cost before dividing by the 4 extra hours. 65 divides 130 by 2 and 55 divides the two costs added by the two times added, and both of those hide the flat fee inside the rate.`,
      },
      {
        question: r`A canoe rental charges a flat fee plus a fixed amount per hour. A 3-hour rental costs 47 dollars and an 8-hour rental costs 97 dollars. What does a 5-hour rental cost?`,
        options: [r`67 dollars`, r`50 dollars`, r`72 dollars`, r`95 dollars`],
        correctAnswer: 0,
        explanation: r`The rate is $\frac{97 - 47}{8 - 3} = 10$ dollars per hour and the fee is $47 - 3(10) = 17$ dollars, so 5 hours cost $17 + 50 = 67$ dollars. 50 dollars leaves out the fee. 72 dollars is halfway between the two given costs, but 5 hours is not halfway between 3 and 8, and 95 dollars swaps the fee and the rate.`,
      },
      {
        question: r`A caterer charges a flat fee plus a fixed amount per guest. A dinner for 20 guests costs 370 dollars and a dinner for 50 guests costs 820 dollars. What is the flat fee?`,
        options: [r`15 dollars`, r`355 dollars`, r`70 dollars`, r`450 dollars`],
        correctAnswer: 2,
        explanation: r`The rate is $\frac{820 - 370}{50 - 20} = \frac{450}{30} = 15$ dollars per guest, so the fee is $370 - 20(15) = 70$ dollars. 15 dollars is the rate per guest, not the fee. 450 dollars is the difference between the two totals, and 355 dollars subtracts the rate for one guest instead of 20.`,
      },
      {
        question: r`A pottery studio charges a flat firing fee plus a fixed amount per piece. Firing 3 pieces costs 120 dollars and firing 8 pieces costs 220 dollars. A customer paid 300 dollars. How many pieces did the customer have fired?`,
        options: [r`12 pieces`, r`15 pieces`, r`18 pieces`, r`7.5 pieces`],
        correctAnswer: 0,
        explanation: r`The rate is $\frac{220 - 120}{8 - 3} = 20$ dollars per piece and the fee is $120 - 3(20) = 60$ dollars. Then $60 + 20n = 300$ gives $n = 12$. 15 pieces ignores the fee and 18 pieces adds it instead of subtracting. 7.5 pieces uses $120 \div 3 = 40$ dollars per piece, which wrongly counts the fee in the rate.`,
      },
      {
        question: r`A landscaper charges a flat fee plus a fixed hourly rate. A 4-hour job costs 190 dollars and a 7-hour job costs 295 dollars. How much more does a 12-hour job cost than a 9-hour job?`,
        options: [r`35 dollars`, r`155 dollars`, r`142.50 dollars`, r`105 dollars`],
        correctAnswer: 3,
        explanation: r`The rate is $\frac{295 - 190}{7 - 4} = 35$ dollars per hour. Both jobs include the same flat fee, so 3 extra hours add $3 \times 35 = 105$ dollars. 35 dollars is one hour only. 155 dollars adds the 50 dollar fee again, and 142.50 dollars uses $190 \div 4$ as the rate.`,
      },
      {
        question: r`A photographer charges a flat fee plus a fixed hourly rate. A 2-hour shoot costs 260 dollars and a 5-hour shoot costs 500 dollars. What does a 4-hour shoot cost?`,
        options: [r`520 dollars`, r`420 dollars`, r`320 dollars`, r`400 dollars`],
        correctAnswer: 1,
        explanation: r`The rate is $\frac{500 - 260}{5 - 2} = 80$ dollars per hour and the fee is $260 - 2(80) = 100$ dollars, so 4 hours cost $100 + 320 = 420$ dollars. 520 dollars doubles the 2-hour cost, which charges the fee twice. 320 dollars leaves the fee out, and 400 dollars takes four fifths of the 5-hour cost.`,
      },
    ],
  },
  [r`How do you set up a problem about consecutive integers?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Three pages in a row of a book have page numbers that add to $114$. What is the largest of the three page numbers?`,
        options: [r`$38$`, r`$39$`, r`$37$`, r`$40$`],
        correctAnswer: 1,
        explanation: r`Call the pages $x$, $x + 1$, $x + 2$. Then $3x + 3 = 114$, so $x = 37$ and the pages are $37$, $38$, $39$. $37$ is the smallest page and $38$ is the middle one ($114 \div 3$). $40$ would need the pages $38$, $39$, $40$, which add to $117$.`,
      },
      {
        question: r`Three consecutive even integers add to $150$. What is the smallest of the three?`,
        options: [r`$49$`, r`$50$`, r`$52$`, r`$48$`],
        correctAnswer: 3,
        explanation: r`Even integers go up by 2: $x + (x + 2) + (x + 4) = 150$ gives $3x + 6 = 150$, so $x = 48$. $49$ comes from stepping by 1 ($3x + 3 = 150$) and is not even. $50$ is the middle integer and $52$ is the largest.`,
      },
      {
        question: r`Five houses in a row on one side of a street are numbered with consecutive odd integers, and the five numbers add to $85$. What is the largest of the five house numbers?`,
        options: [r`$21$`, r`$19$`, r`$17$`, r`$13$`],
        correctAnswer: 0,
        explanation: r`$x + (x + 2) + (x + 4) + (x + 6) + (x + 8) = 85$ gives $5x + 20 = 85$, so $x = 13$ and the numbers are $13$, $15$, $17$, $19$, $21$. $13$ is the smallest and $17$ is the middle one. $19$ comes from stepping by 1 instead of 2, which gives $15$ through $19$.`,
      },
      {
        question: r`Two consecutive integers are chosen. The larger integer plus twice the smaller integer equals $76$. What is the larger integer?`,
        options: [r`$25$`, r`$38$`, r`$26$`, r`$51$`],
        correctAnswer: 2,
        explanation: r`Call them $x$ and $x + 1$. Then $(x + 1) + 2x = 76$ gives $3x = 75$, so $x = 25$ and the larger is $26$. $25$ is the smaller integer. $38$ is half of $76$, and $51$ is $2(25) + 1$, which is not one of the two integers.`,
      },
      {
        question: r`Three raffle tickets are numbered with consecutive even integers. The smallest and the largest of the three numbers add to $68$. What is the largest ticket number?`,
        options: [r`$36$`, r`$34$`, r`$32$`, r`$35$`],
        correctAnswer: 0,
        explanation: r`The numbers are $x$, $x + 2$, $x + 4$, so $x + (x + 4) = 68$ gives $x = 32$ and the largest is $36$. $32$ is the smallest ticket and $34$ is the middle one. $35$ comes from stepping by 1, where $2x + 2 = 68$ gives $33$, $34$, $35$, and those are not all even.`,
      },
      {
        question: r`Four seats in a row are numbered with consecutive integers, and the four seat numbers add to $106$. What is the sum of the smallest and the largest of the four seat numbers?`,
        options: [r`$51$`, r`$55$`, r`$53$`, r`$28$`],
        correctAnswer: 2,
        explanation: r`$x + (x + 1) + (x + 2) + (x + 3) = 106$ gives $4x + 6 = 106$, so $x = 25$ and the seats are $25$, $26$, $27$, $28$. The smallest plus the largest is $25 + 28 = 53$. $51$ adds the two smallest seats and $55$ adds the two largest. $28$ is the largest seat alone.`,
      },
    ],
  },
  [r`A length is cut into pieces described in terms of one another. How do you set it up?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A florist uses all of a 90-centimeter ribbon to tie three bows. The second bow takes 10 centimeters more ribbon than the first, and the third bow takes twice as much ribbon as the first. How much ribbon goes into the bow that takes the most?`,
        options: [r`20 centimeters`, r`40 centimeters`, r`30 centimeters`, r`45 centimeters`],
        correctAnswer: 1,
        explanation: r`With the first bow $x$: $x + (x + 10) + 2x = 90$ gives $4x = 80$, so $x = 20$ and the bows take 20, 30 and 40 centimeters. The most is 40. 20 centimeters is the first bow $x$ and 30 centimeters is the second. 45 centimeters is just half of the ribbon.`,
      },
      {
        question: r`A 54-meter wire is cut into two pieces. One piece is 6 meters shorter than 3 times the other. How much longer is the longer piece than the shorter piece?`,
        options: [r`15 meters`, r`39 meters`, r`30 meters`, r`24 meters`],
        correctAnswer: 3,
        explanation: r`With the shorter piece $x$: $x + (3x - 6) = 54$ gives $4x = 60$, so $x = 15$ and the other piece is 39 meters. The difference is $39 - 15 = 24$ meters. 15 meters and 39 meters are the two pieces themselves, and 30 meters is $2x$, which forgets the 6 meters.`,
      },
      {
        question: r`A 150-inch pipe is cut into three pieces. The second piece is twice as long as the first, and the third piece is three times as long as the first. How much longer is the longest piece than the shortest piece?`,
        options: [r`25 inches`, r`75 inches`, r`30 inches`, r`50 inches`],
        correctAnswer: 3,
        explanation: r`$x + 2x + 3x = 150$ gives $x = 25$, so the pieces are 25, 50 and 75 inches and the longest is $75 - 25 = 50$ inches longer than the shortest. 25 inches is the first piece and 75 inches is the longest piece, not the difference. 30 inches divides 150 by 5 instead of 6.`,
      },
      {
        question: r`A 76-inch board is cut into four pieces. Three of the pieces have the same length, and the fourth piece is 8 inches shorter than each of the other three. How long is the fourth piece?`,
        options: [r`21 inches`, r`13 inches`, r`17 inches`, r`19 inches`],
        correctAnswer: 1,
        explanation: r`With each equal piece $x$: $3x + (x - 8) = 76$ gives $4x = 84$, so $x = 21$ and the fourth piece is $21 - 8 = 13$ inches. 21 inches is one of the equal pieces. 17 inches comes from $4x + 8 = 76$, a sign slip, and 19 inches just divides 76 by 4.`,
      },
      {
        question: r`An 84-foot rope is cut into three pieces. The first piece is half as long as the second, and the third piece is 4 feet longer than the second. How long is the third piece?`,
        options: [r`16 feet`, r`32 feet`, r`36 feet`, r`28 feet`],
        correctAnswer: 2,
        explanation: r`With the first piece $x$, the second is $2x$ and the third is $2x + 4$: $x + 2x + 2x + 4 = 84$ gives $x = 16$. The third piece is $2(16) + 4 = 36$ feet. 16 feet is the first piece and 32 feet is the second. 28 feet divides the rope into three equal parts.`,
      },
      {
        question: r`A string is cut into three pieces with nothing left over. The second piece is 5 centimeters longer than the first, and the third piece is twice as long as the second. The third piece is 46 centimeters long. How long was the string before it was cut?`,
        options: [r`87 centimeters`, r`69 centimeters`, r`92 centimeters`, r`64 centimeters`],
        correctAnswer: 0,
        explanation: r`The second piece is $46 \div 2 = 23$ centimeters and the first is $23 - 5 = 18$ centimeters, so the string was $18 + 23 + 46 = 87$ centimeters. 69 centimeters leaves out the first piece and 64 centimeters leaves out the second. 92 centimeters only doubles the third piece.`,
      },
    ],
  },
  [r`A rectangle's perimeter and a relationship between its sides are given. How do you find its area?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A gardener uses $52$ feet of edging to go exactly once around a rectangular flower bed. The bed is $4$ feet longer than it is wide. How many square feet does the bed cover?`,
        options: [r`$672$`, r`$121$`, r`$165$`, r`$26$`],
        correctAnswer: 2,
        explanation: r`Half the perimeter is $26$, so $w + (w + 4) = 26$ gives $w = 11$ and the length is $15$. The area is $11 \times 15 = 165$. $672$ comes from setting length plus width equal to the whole $52$. $121$ squares the width, and $26$ is only half the perimeter.`,
      },
      {
        question: r`A rectangular banner has a perimeter of $64$ inches, and its length is $3$ times its width. What is the area of the banner, in square inches?`,
        options: [r`$192$`, r`$768$`, r`$256$`, r`$32$`],
        correctAnswer: 0,
        explanation: r`$w + 3w = 32$ gives $w = 8$ and a length of $24$, so the area is $8 \times 24 = 192$. $768$ uses $w + 3w = 64$, which forgets that the perimeter counts each side twice. $256$ treats the banner as a square of side $16$, and $32$ is half the perimeter.`,
      },
      {
        question: r`A rectangular tabletop has a perimeter of $54$ inches. Its length is $3$ inches less than twice its width. What is the length of the tabletop, in inches?`,
        options: [r`$10$`, r`$27$`, r`$35$`, r`$17$`],
        correctAnswer: 3,
        explanation: r`$w + (2w - 3) = 27$ gives $3w = 30$, so $w = 10$ and the length is $2(10) - 3 = 17$. $10$ is the width. $27$ is half the perimeter, which is the length and width together, and $35$ comes from setting $3w - 3$ equal to the whole perimeter.`,
      },
      {
        question: r`A rectangular playing field has a perimeter of $80$ meters, and its width is one third of its length. What is the area of the field, in square meters?`,
        options: [r`$1{,}200$`, r`$300$`, r`$400$`, r`$40$`],
        correctAnswer: 1,
        explanation: r`With width $w$ the length is $3w$, so $w + 3w = 40$ gives $w = 10$ and a length of $30$. The area is $10 \times 30 = 300$. $1{,}200$ comes from $w + 3w = 80$. $400$ treats the field as a square of side $20$, and $40$ is half the perimeter.`,
      },
      {
        question: r`The four edges of a rectangular poster total $66$ centimeters. Each long edge is $3$ centimeters more than twice a short edge. How many square centimeters does the poster cover?`,
        options: [r`$945$`, r`$230$`, r`$100$`, r`$33$`],
        correctAnswer: 1,
        explanation: r`$w + (2w + 3) = 33$ gives $3w = 30$, so $w = 10$ and the length is $23$. The area is $10 \times 23 = 230$. $945$ comes from setting $3w + 3$ equal to the whole $66$, which gives $21$ by $45$. $100$ squares the width, and $33$ is half the perimeter.`,
      },
      {
        question: r`A rectangular window has a perimeter of $70$ inches, and its length is $1.5$ times its width. What is the area of the window, in square inches?`,
        options: [r`$1{,}176$`, r`$196$`, r`$35$`, r`$294$`],
        correctAnswer: 3,
        explanation: r`$w + 1.5w = 35$ gives $2.5w = 35$, so $w = 14$ and the length is $21$. The area is $14 \times 21 = 294$. $1{,}176$ comes from $2.5w = 70$, which gives $28$ by $42$. $196$ squares the width, and $35$ is half the perimeter.`,
      },
    ],
  },
  [r`A job is a fraction done, then a known amount more is done and a larger fraction is done. How do you find the whole?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A student has read $\frac{2}{5}$ of a book. After reading 42 more pages, the student has read $\frac{7}{10}$ of the book. How many pages are in the book?`,
        options: [r`140 pages`, r`60 pages`, r`105 pages`, r`98 pages`],
        correctAnswer: 0,
        explanation: r`The 42 pages are $\frac{7}{10} - \frac{2}{5} = \frac{3}{10}$ of the book, so the book has $42 \div \frac{3}{10} = 140$ pages. 60 pages divides 42 by $\frac{7}{10}$ and 105 pages divides it by $\frac{2}{5}$, each using one fraction instead of their difference. 98 pages is the amount read so far.`,
      },
      {
        question: r`A tank is $\frac{1}{6}$ full. After 35 liters are added, it is $\frac{3}{4}$ full. How many MORE liters are needed to fill the tank completely?`,
        options: [r`25 liters`, r`45 liters`, r`15 liters`, r`60 liters`],
        correctAnswer: 2,
        explanation: r`The 35 liters are $\frac{3}{4} - \frac{1}{6} = \frac{7}{12}$ of the tank, so the tank holds $35 \div \frac{7}{12} = 60$ liters. One quarter is still empty: 15 liters. 60 liters is the whole tank and 45 liters is what it holds now. 25 liters subtracts only the 35 added liters from 60.`,
      },
      {
        question: r`A fundraiser had reached $\frac{1}{4}$ of its goal. After 900 more dollars came in, it had reached $\frac{5}{8}$ of its goal. How much had been raised BEFORE the 900 dollars came in?`,
        options: [r`600 dollars`, r`2,400 dollars`, r`1,500 dollars`, r`225 dollars`],
        correctAnswer: 0,
        explanation: r`The 900 dollars are $\frac{5}{8} - \frac{1}{4} = \frac{3}{8}$ of the goal, so the goal is $900 \div \frac{3}{8} = 2{,}400$ dollars, and one quarter of that is 600 dollars. 2,400 dollars is the whole goal and 1,500 dollars is the amount after the 900 came in. 225 dollars takes a quarter of the 900.`,
      },
      {
        question: r`A painter has $\frac{2}{3}$ of a fence LEFT to paint. After painting 40 more feet, only $\frac{1}{4}$ of the fence is left. How long is the whole fence?`,
        options: [r`60 feet`, r`160 feet`, r`96 feet`, r`56 feet`],
        correctAnswer: 2,
        explanation: r`The 40 feet are $\frac{2}{3} - \frac{1}{4} = \frac{5}{12}$ of the fence, so the fence is $40 \div \frac{5}{12} = 96$ feet. 60 feet divides 40 by $\frac{2}{3}$ and 160 feet divides it by $\frac{1}{4}$, each using one fraction alone. 56 feet is the correct length with the 40 feet taken away.`,
      },
      {
        question: r`A rain barrel is 30% full. After 18 gallons of rain are collected, the barrel is 75% full. How many gallons does the barrel hold when it is completely full?`,
        options: [r`24 gallons`, r`40 gallons`, r`60 gallons`, r`8.1 gallons`],
        correctAnswer: 1,
        explanation: r`The 18 gallons are $75\% - 30\% = 45\%$ of the barrel, so the barrel holds $18 \div 0.45 = 40$ gallons. 24 gallons divides 18 by $0.75$ and 60 gallons divides it by $0.30$, each using one percent alone. 8.1 gallons multiplies by $0.45$ instead of dividing.`,
      },
      {
        question: r`A hall with 360 seats is $\frac{1}{3}$ full. How many more people must sit down for the hall to be $\frac{3}{4}$ full?`,
        options: [r`270 people`, r`120 people`, r`90 people`, r`150 people`],
        correctAnswer: 3,
        explanation: r`The change is $\frac{3}{4} - \frac{1}{3} = \frac{5}{12}$ of the hall, and $\frac{5}{12}$ of 360 is 150 people. 270 people is everyone in the hall when it is $\frac{3}{4}$ full, and 120 people is how many are there already. 90 people is the number of seats still empty afterward.`,
      },
    ],
  },
  [r`Two objects move toward each other. How do you find when they meet?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two drones start 600 meters apart and fly straight toward each other. One flies 8 meters per second and the other flies 12 meters per second. After how many seconds do they meet?`,
        options: [r`150 seconds`, r`75 seconds`, r`50 seconds`, r`30 seconds`],
        correctAnswer: 3,
        explanation: r`They close the gap at $8 + 12 = 20$ meters per second, so $20t = 600$ and $t = 30$ seconds. 150 seconds subtracts the speeds, which is for one chasing the other. 75 seconds and 50 seconds each use only one drone's speed, as if the other drone stood still.`,
      },
      {
        question: r`Two cyclists start at the same time from towns 60 kilometers apart and ride toward each other. One rides 18 kilometers per hour and the other rides 12 kilometers per hour. How far has the FASTER cyclist ridden when they meet?`,
        options: [r`24 kilometers`, r`36 kilometers`, r`30 kilometers`, r`180 kilometers`],
        correctAnswer: 1,
        explanation: r`The gap closes at $18 + 12 = 30$ kilometers per hour, so they meet after 2 hours, and the faster cyclist has ridden $18 \times 2 = 36$ kilometers. 24 kilometers is the slower cyclist's distance. 30 kilometers assumes they meet halfway, and 180 kilometers comes from subtracting the speeds to get 10 hours.`,
      },
      {
        question: r`Two walkers start at the same time from opposite ends of a path and walk toward each other. One walks 4 kilometers per hour and the other walks 6 kilometers per hour. They meet after 1.5 hours. How long is the path?`,
        options: [r`3 kilometers`, r`10 kilometers`, r`15 kilometers`, r`9 kilometers`],
        correctAnswer: 2,
        explanation: r`Together they cover $4 + 6 = 10$ kilometers each hour, so in 1.5 hours they cover the whole path: $10 \times 1.5 = 15$ kilometers. 3 kilometers uses the difference of the speeds. 10 kilometers is the combined distance in one hour only, and 9 kilometers counts just the faster walker.`,
      },
      {
        question: r`Two trucks start at the same time from depots 450 miles apart and drive toward each other. They meet after 5 hours. One truck drives 40 miles per hour. How fast does the other truck drive?`,
        options: [r`50 miles per hour`, r`90 miles per hour`, r`130 miles per hour`, r`45 miles per hour`],
        correctAnswer: 0,
        explanation: r`The combined speed is $450 \div 5 = 90$ miles per hour, and the speeds add, so the other truck drives $90 - 40 = 50$ miles per hour. 90 is the combined speed, not one truck's. 130 adds the 40 instead of subtracting it, and 45 splits the combined speed evenly.`,
      },
      {
        question: r`Two runners are 3 kilometers apart on a straight path and run toward each other. One runs 4 meters per second and the other runs 6 meters per second. After how many seconds do they meet?`,
        options: [r`0.3 seconds`, r`1,500 seconds`, r`300 seconds`, r`750 seconds`],
        correctAnswer: 2,
        explanation: r`3 kilometers is 3,000 meters, and the gap closes at $4 + 6 = 10$ meters per second, so they meet after $3{,}000 \div 10 = 300$ seconds. 0.3 seconds divides 3 by 10 without changing kilometers to meters. 1,500 seconds subtracts the speeds, and 750 seconds uses only the slower runner's speed.`,
      },
      {
        question: r`Two ferries leave at the same time from ports 96 kilometers apart and sail toward each other. One sails 14 kilometers per hour and the other sails 18 kilometers per hour. How far apart are the ferries 1 hour BEFORE they meet?`,
        options: [r`32 kilometers`, r`4 kilometers`, r`64 kilometers`, r`16 kilometers`],
        correctAnswer: 0,
        explanation: r`The gap closes at $14 + 18 = 32$ kilometers per hour, so one hour before meeting the ferries are 32 kilometers apart (they meet at 3 hours, and after 2 hours they have closed 64 of the 96 kilometers). 64 kilometers is the distance already closed by then. 4 kilometers uses the difference of the speeds, and 16 kilometers halves the combined speed.`,
      },
    ],
  },
  [r`One quantity is draining and another is filling. How do you find when one is twice the other?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Tank A holds 120 liters and drains at 5 liters per minute. Tank B holds 15 liters and is filled from a hose at 5 liters per minute. After how many minutes does Tank A hold exactly twice as much water as Tank B?`,
        options: [r`7 minutes`, r`10.5 minutes`, r`15 minutes`, r`6 minutes`],
        correctAnswer: 3,
        explanation: r`$120 - 5t = 2(15 + 5t)$ gives $120 - 5t = 30 + 10t$, so $90 = 15t$ and $t = 6$ (90 liters and 45 liters). 7 minutes doubles only the rate and not the 15. 10.5 minutes is when the two tanks are equal, and 15 minutes puts the 2 on the wrong side, making B twice A.`,
      },
      {
        question: r`A barrel holds 96 gallons and drains at 4 gallons per minute. A trough holds 8 gallons and is filled from a separate pipe at 2 gallons per minute. How many gallons are in the barrel at the moment it holds exactly twice as much as the trough?`,
        options: [r`10 gallons`, r`56 gallons`, r`28 gallons`, r`40 gallons`],
        correctAnswer: 1,
        explanation: r`$96 - 4t = 2(8 + 2t)$ gives $96 - 4t = 16 + 4t$, so $t = 10$ minutes, and the barrel then holds $96 - 40 = 56$ gallons. 10 is the time, not an amount. 28 gallons is what the trough holds at that moment, and 40 gallons is how much has drained out of the barrel.`,
      },
      {
        question: r`A reservoir holds 180 thousand liters and drains at 6 thousand liters per hour. A pond holds 20 thousand liters and is filled by a stream at 2 thousand liters per hour. After how many hours does the reservoir hold exactly THREE times as much as the pond?`,
        options: [r`20 hours`, r`10 hours`, r`26 hours`, r`30 hours`],
        correctAnswer: 1,
        explanation: r`$180 - 6t = 3(20 + 2t)$ gives $180 - 6t = 60 + 6t$, so $120 = 12t$ and $t = 10$ (120 and 40 thousand liters). 20 hours is when the two are equal. 26 hours puts the 3 on the wrong side, and 30 hours is when the reservoir is empty.`,
      },
      {
        question: r`Maya has 340 dollars and spends 20 dollars each week. Leo has 30 dollars and saves 10 dollars each week. How much does LEO have at the moment when Maya has exactly twice as much as Leo?`,
        options: [r`200 dollars`, r`70 dollars`, r`140 dollars`, r`100 dollars`],
        correctAnswer: 3,
        explanation: r`$340 - 20t = 2(30 + 10t)$ gives $340 - 20t = 60 + 20t$, so $t = 7$ weeks, and Leo has $30 + 70 = 100$ dollars. 200 dollars is Maya's amount at that time. 70 dollars is only what Leo has added, without his starting 30, and 140 dollars is what Maya has spent.`,
      },
      {
        question: r`Tank P holds 50 liters and drains at 2 liters per minute. Tank Q holds 10 liters and is filled from a hose at 2 liters per minute. After how many minutes does Tank Q hold exactly twice as much water as Tank P?`,
        options: [r`15 minutes`, r`10 minutes`, r`5 minutes`, r`25 minutes`],
        correctAnswer: 0,
        explanation: r`Here Q is the larger one: $10 + 2t = 2(50 - 2t)$ gives $10 + 2t = 100 - 4t$, so $6t = 90$ and $t = 15$ (40 liters and 20 liters). 5 minutes is when P is twice Q, the comparison reversed. 10 minutes is when they are equal, and 25 minutes is when P is empty.`,
      },
      {
        question: r`A cooler holds 72 cups of water and leaks 4 cups per hour. An empty bucket under it catches 2 cups per hour, and the rest of the leak is lost. How many cups are in the BUCKET at the moment the cooler holds exactly twice as much as the bucket?`,
        options: [r`36 cups`, r`24 cups`, r`18 cups`, r`9 cups`],
        correctAnswer: 2,
        explanation: r`$72 - 4t = 2(2t)$ gives $72 = 8t$, so $t = 9$ hours, and the bucket holds $2 \times 9 = 18$ cups. 36 cups is what the cooler holds then. 24 cups is the level when the two are equal, at 12 hours, and 9 is the number of hours, not cups.`,
      },
    ],
  },
  [r`A model gives one quantity (pages, miles) but the question asks for another (minutes, gallons). What is the last step?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The cost of a fence is $C = 12f + 60$ dollars, where $f$ is the length of the fence in feet. The fence is built from panels that are each 8 feet long. A fence cost 636 dollars. How many panels were used?`,
        options: [r`6 panels`, r`48 panels`, r`53 panels`, r`384 panels`],
        correctAnswer: 0,
        explanation: r`$12f + 60 = 636$ gives $f = 48$ feet, and at 8 feet per panel that is $48 \div 8 = 6$ panels. 48 is the number of feet, the quantity the model is written in. 53 divides 636 by 12 without removing the 60, and 384 multiplies by 8 instead of dividing.`,
      },
      {
        question: r`The water level of a reservoir is $L = 0.5d + 12$ meters, where $d$ is the number of days since the rains began. After how many WEEKS is the level 26 meters?`,
        options: [r`28 weeks`, r`76 weeks`, r`4 weeks`, r`196 weeks`],
        correctAnswer: 2,
        explanation: r`$0.5d + 12 = 26$ gives $d = 28$ days, which is $28 \div 7 = 4$ weeks. 28 is the number of days, not weeks. 196 multiplies by 7 instead of dividing, and 76 adds the 12 instead of subtracting it before dividing by $0.5$.`,
      },
      {
        question: r`The length of a scarf is $L = 4r + 10$ centimeters, where $r$ is the number of rows knitted. Each row uses 3 meters of yarn. How many meters of yarn are in the rows of a scarf that is 150 centimeters long?`,
        options: [r`35 meters`, r`105 meters`, r`120 meters`, r`450 meters`],
        correctAnswer: 1,
        explanation: r`$4r + 10 = 150$ gives $r = 35$ rows, and at 3 meters each that is $35 \times 3 = 105$ meters. 35 is the number of rows, not the yarn. 120 meters comes from 40 rows, forgetting to subtract the 10, and 450 meters multiplies the scarf's length by 3.`,
      },
      {
        question: r`A worker's pay is $P = 18h + 25$ dollars, where $h$ is the number of hours worked. Every shift is 6 hours long. The worker was paid 565 dollars. How many shifts did the worker work?`,
        options: [r`30 shifts`, r`180 shifts`, r`94 shifts`, r`5 shifts`],
        correctAnswer: 3,
        explanation: r`$18h + 25 = 565$ gives $18h = 540$, so $h = 30$ hours, which is $30 \div 6 = 5$ shifts. 30 is the number of hours, the quantity the model gives. 180 multiplies by 6 instead of dividing, and about 94 divides the pay itself by 6.`,
      },
      {
        question: r`A bake sale's profit is $P = 1.5c - 60$ dollars, where $c$ is the number of cookies sold. Cookies are sold only by the dozen. The profit was 300 dollars. How many DOZEN cookies were sold?`,
        options: [r`240 dozen`, r`160 dozen`, r`2,880 dozen`, r`20 dozen`],
        correctAnswer: 3,
        explanation: r`$1.5c - 60 = 300$ gives $1.5c = 360$, so $c = 240$ cookies, which is $240 \div 12 = 20$ dozen. 240 is the number of cookies, not dozens. 160 subtracts the 60 instead of adding it, and 2,880 multiplies by 12 instead of dividing.`,
      },
      {
        question: r`A bottling line has filled $N = 120m + 300$ bottles $m$ minutes after a shift begins. How many HOURS after the shift begins has the line filled 14,700 bottles?`,
        options: [r`120 hours`, r`2 hours`, r`125 hours`, r`7,200 hours`],
        correctAnswer: 1,
        explanation: r`$120m + 300 = 14{,}700$ gives $120m = 14{,}400$, so $m = 120$ minutes, which is 2 hours. 120 is the number of minutes, the quantity the model gives. 125 adds the 300 instead of subtracting it, and 7,200 multiplies by 60 instead of dividing.`,
      },
    ],
  },
  [r`How do you find a linear function's rule from a table of values?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A table for a linear function has two rows: when $x = 1$, $y = 9$, and when $x = 4$, $y = 21$. Which equation gives the function?`,
        options: [r`$y = 4x + 9$`, r`$y = 12x - 3$`, r`$y = 4x + 5$`, r`$y = \frac{1}{4}x + 5$`],
        correctAnswer: 2,
        explanation: r`The slope is $\frac{21 - 9}{4 - 1} = 4$, and $9 = 4(1) + b$ gives $b = 5$, so $y = 4x + 5$. $y = 4x + 9$ uses a $y$-value from the table as the intercept, but $9$ goes with $x = 1$, not $x = 0$. $y = 12x - 3$ does not divide the change in $y$ by the change in $x$, and a slope of $\frac{1}{4}$ divides them upside down.`,
      },
      {
        question: r`Two rows of a table for a linear function $f$ read $f(2) = 13$ and $f(6) = 5$. If the table were continued, which number would it list for $f(10)$?`,
        options: [r`$-3$`, r`$1$`, r`$3$`, r`$37$`],
        correctAnswer: 0,
        explanation: r`The slope is $\frac{5 - 13}{6 - 2} = -2$, and $13 = -2(2) + b$ gives $b = 17$, so $f(x) = -2x + 17$ and $f(10) = -3$. $1$ is the value at $x = 8$. $3$ drops the negative sign of the answer, and $37$ uses a slope of $+2$ with the intercept $17$.`,
      },
      {
        question: r`A table for a linear function has two rows: when $x = -2$, $y = -11$, and when $x = 3$, $y = 4$. What is the $y$-intercept of the function's graph?`,
        options: [r`$3$`, r`$-11$`, r`$-5$`, r`$-17$`],
        correctAnswer: 2,
        explanation: r`The slope is $\frac{4 - (-11)}{3 - (-2)} = \frac{15}{5} = 3$, and $4 = 3(3) + b$ gives $b = -5$. $3$ is the slope, not the intercept. $-11$ is a $y$-value from the table that goes with $x = -2$, and $-17$ moves the wrong way from that row, subtracting $6$ instead of adding it.`,
      },
      {
        question: r`A linear function $g$ is given by a table whose rows include $g(4) = 10$ and $g(8) = 12$. Which input $x$ gives $g(x) = 20$?`,
        options: [r`$24$`, r`$18$`, r`$9$`, r`$40$`],
        correctAnswer: 0,
        explanation: r`The slope is $\frac{12 - 10}{8 - 4} = \frac{1}{2}$, and $10 = \frac{1}{2}(4) + b$ gives $b = 8$. Then $\frac{1}{2}x + 8 = 20$ gives $x = 24$. $18$ puts $20$ in as the input instead of the output. $9$ uses the slope upside down, as $2$, and $40$ leaves out the intercept.`,
      },
      {
        question: r`The points $(1, 4)$, $(3, 10)$ and $(6, k)$ are three rows of a table for one linear relationship between $x$ and $y$. Which number must $k$ be?`,
        options: [r`$16$`, r`$18$`, r`$13$`, r`$19$`],
        correctAnswer: 3,
        explanation: r`The slope is $\frac{10 - 4}{3 - 1} = 3$, and $4 = 3(1) + b$ gives $b = 1$, so $k = 3(6) + 1 = 19$. $16$ adds another $6$ to $y$ as if $x$ went up by 2 again, but it goes up by 3. $18$ leaves out the intercept, and $13$ adds the slope only once.`,
      },
      {
        question: r`A table for a linear function has three rows: when $x = 3$, $y = 2$; when $x = 9$, $y = 6$; and when $x = 15$, $y = 10$. Which equation gives the function?`,
        options: [r`$y = \frac{3}{2}x$`, r`$y = \frac{2}{3}x$`, r`$y = 4x - 10$`, r`$y = \frac{2}{3}x + 2$`],
        correctAnswer: 1,
        explanation: r`The slope is $\frac{6 - 2}{9 - 3} = \frac{2}{3}$, and $2 = \frac{2}{3}(3) + b$ gives $b = 0$, so $y = \frac{2}{3}x$. A slope of $\frac{3}{2}$ divides the change in $x$ by the change in $y$. $y = 4x - 10$ uses the change in $y$ alone as the slope, and adding $2$ uses a $y$-value from the table as the intercept.`,
      },
    ],
  },
}
