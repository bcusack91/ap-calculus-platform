import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-linear-inequalities-graphs-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Minimum purchase requirement plus overall budget`]: {
    kind: 'calc',
    more: [
      {
        question: r`A hotel buys towels at 5 dollars each and lamps at 65 dollars each. It must buy at least $40$ towels and can spend at most $1{,}000$ dollars. What is the greatest number of lamps it can buy?`,
        options: [r`$13$`, r`$14$`, r`$15$`, r`$12$`],
        correctAnswer: 3,
        explanation: r`The towels cost $40(5) = 200$ dollars, leaving 800 dollars, and $800 \div 65 \approx 12.3$, so $12$ lamps. $13$ lamps would bring the total to $1{,}045$ dollars. $15$ divides the full $1{,}000$ dollars by $65$, and $14$ subtracts the count of towels, $40$, in place of their cost.`,
      },
      {
        question: r`A music teacher has a $4$-hour block. At least $3$ group sessions of $35$ minutes each must be held, and the rest of the time goes to individual sessions of $25$ minutes each. What is the greatest number of individual sessions that fit?`,
        options: [r`$5$`, r`$6$`, r`$9$`, r`$3$`],
        correctAnswer: 0,
        explanation: r`The block is $240$ minutes and the group sessions use $105$, leaving $135$ minutes, and $135 \div 25 = 5.4$, so $5$ sessions. $6$ rounds up and needs $150$ minutes. $9$ divides all $240$ minutes by $25$, and $3$ divides the remaining time by $35$, the length of the wrong kind of session.`,
      },
      {
        question: r`A club has 260 dollars. It must buy at least $30$ ribbons at 2 dollars each, and it buys exactly $30$. With the rest it buys as many banners as it can at 35 dollars each. How many dollars are left unspent?`,
        options: [r`$15$`, r`$85$`, r`$25$`, r`$200$`],
        correctAnswer: 2,
        explanation: r`The ribbons cost 60 dollars, leaving 200 dollars, which pays for $5$ banners (175 dollars) because $200 \div 35 \approx 5.7$. That leaves $200 - 175 = 25$ dollars. $15$ comes from buying $7$ banners with the whole 260 dollars, $85$ forgets to subtract the ribbons, and $200$ is the amount left before any banner is bought.`,
      },
      {
        question: r`A camp can spend no more than $1{,}000$ dollars. It must buy at least $24$ water bottles at 4 dollars each, and it buys exactly $24$. It then buys as many tents as possible at 110 dollars each. How many items does it buy in all?`,
        options: [r`$33$`, r`$32$`, r`$8$`, r`$9$`],
        correctAnswer: 1,
        explanation: r`The bottles cost 96 dollars, leaving 904 dollars, and $904 \div 110 \approx 8.2$, so $8$ tents and $24 + 8 = 32$ items. $33$ rounds the tents up to $9$, which would cost $1{,}086$ dollars in all. $8$ is the number of tents alone, and $9$ is the number of tents if the bottles are ignored.`,
      },
      {
        question: r`A cook has 200 dollars. At least $16$ loaves of bread at 2.50 dollars each are required, and wheels of cheese cost 18 dollars each. What is the greatest number of wheels of cheese the cook can buy?`,
        options: [r`$9$`, r`$10$`, r`$11$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`The bread costs $16(2.50) = 40$ dollars, leaving 160 dollars, and $160 \div 18 \approx 8.9$, so $8$ wheels. $9$ wheels would bring the total to 202 dollars, just over the limit. $11$ divides the whole 200 dollars by $18$, and $10$ subtracts the number of loaves, $16$, in place of their cost.`,
      },
      {
        question: r`A city can spend at most $5{,}000$ dollars on planting. It must plant at least $150$ shrubs at 8 dollars each, and trees cost 95 dollars each. What is the greatest number of trees it can plant?`,
        options: [r`$39$`, r`$41$`, r`$40$`, r`$52$`],
        correctAnswer: 2,
        explanation: r`The shrubs cost $150(8) = 1{,}200$ dollars, leaving $3{,}800$ dollars, and $3{,}800 \div 95 = 40$ exactly, so $40$ trees use the whole budget. $39$ rounds down when nothing needs rounding, and $41$ goes 95 dollars over. $52$ divides the full $5{,}000$ dollars by $95$ and forgets the shrubs.`,
      },
    ],
  },
  [r`Budget division gives 22.67 — how many can you buy?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Markers are sold only in packs of $8$, and each pack costs 6 dollars. A teacher has 100 dollars to spend on markers. What is the greatest number of markers the teacher can buy?`,
        options: [r`$128$`, r`$136$`, r`$133$`, r`$16$`],
        correctAnswer: 0,
        explanation: r`Since $100 \div 6 \approx 16.67$, the teacher can pay for $16$ packs, which is $16(8) = 128$ markers. $136$ rounds up to $17$ packs, which cost 102 dollars. $133$ multiplies the unrounded $16.67$ by $8$, as if part of a pack could be bought, and $16$ is the number of packs.`,
      },
      {
        question: r`A printer needs $9$ minutes for each poster and is available for $2$ hours. What is the greatest number of posters it can finish in that time?`,
        options: [r`$14$`, r`$22$`, r`$23$`, r`$13$`],
        correctAnswer: 3,
        explanation: r`Two hours is $120$ minutes, and $120 \div 9 \approx 13.3$, so $13$ posters are finished, using $117$ minutes. $14$ rounds up and would need $126$ minutes. $22$ and $23$ treat $2$ hours as $200$ minutes, giving $22.2$ rounded down or up.`,
      },
      {
        question: r`A storage drive holds at most $500$ gigabytes, and each film file takes $35$ gigabytes. After the greatest possible number of films is stored, how many gigabytes remain unused?`,
        options: [r`$25$`, r`$10$`, r`$14$`, r`$35$`],
        correctAnswer: 1,
        explanation: r`Since $500 \div 35 \approx 14.3$, the drive holds $14$ films, which take $490$ gigabytes and leave $10$. $25$ is how far over the limit $15$ films would be. $14$ is the number of films, and $35$ is the size of one film, which the remaining space cannot hold.`,
      },
      {
        question: r`A bus seats at most $44$ passengers. Students travel in groups of $6$, and a group cannot be split between buses. What is the greatest number of students that can ride on the bus?`,
        options: [r`$42$`, r`$44$`, r`$48$`, r`$7$`],
        correctAnswer: 0,
        explanation: r`Since $44 \div 6 \approx 7.3$, only $7$ whole groups fit, which is $42$ students. $44$ fills every seat, which would split an eighth group. $48$ rounds up to $8$ groups, more than the bus seats, and $7$ is the number of groups, not students.`,
      },
      {
        question: r`A student has 30 dollars and buys as many notebooks as possible at 4.25 dollars each. How many dollars does the student spend?`,
        options: [r`$30.00$`, r`$34.00$`, r`$29.75$`, r`$25.50$`],
        correctAnswer: 2,
        explanation: r`Since $30 \div 4.25 \approx 7.06$, the student can buy $7$ notebooks, which cost $7(4.25) = 29.75$ dollars. Spending exactly $30.00$ would need part of a notebook. $34.00$ is the cost of $8$ notebooks, which is over the limit, and $25.50$ is the cost of only $6$.`,
      },
      {
        question: r`A truck can carry at most $2.5$ tons, and $1$ ton is $2{,}000$ pounds. Each pallet weighs $420$ pounds. What is the greatest number of pallets the truck can carry?`,
        options: [r`$11$`, r`$12$`, r`$5$`, r`$6$`],
        correctAnswer: 0,
        explanation: r`The limit is $5{,}000$ pounds, and $5{,}000 \div 420 \approx 11.9$, so the truck carries $11$ pallets ($4{,}620$ pounds). $12$ pallets weigh $5{,}040$ pounds, just over the limit, even though $11.9$ is close to $12$. $5$ and $6$ use $2{,}500$ pounds as the limit, which skips the conversion from tons.`,
      },
    ],
  },
  [r`A stated cap ('at most 30 deliveries') in a time problem`]: {
    kind: 'calc',
    more: [
      {
        question: r`A photo booth runs at a $4$-hour event and is paused once for $20$ minutes. Each session takes $9$ minutes, and the booth's supplies allow at most $22$ sessions. What is the greatest number of sessions it can run?`,
        options: [r`$22$`, r`$24$`, r`$25$`, r`$26$`],
        correctAnswer: 0,
        explanation: r`Running time is $240 - 20 = 220$ minutes, and $220 \div 9 \approx 24.4$, so the clock allows $24$ sessions. The supplies allow only $22$, and the smaller limit holds. $24$ uses the clock alone, $25$ rounds it up, and $26$ divides all $240$ minutes by $9$.`,
      },
      {
        question: r`A machine runs for an $8$-hour day with two $15$-minute maintenance stops. Each cycle takes $24$ minutes, and the machine is rated for at most $22$ cycles a day. What is the greatest number of cycles it can complete?`,
        options: [r`$19$`, r`$18$`, r`$20$`, r`$22$`],
        correctAnswer: 1,
        explanation: r`Running time is $480 - 30 = 450$ minutes, and $450 \div 24 = 18.75$, so $18$ cycles are completed, which is within the rating. $19$ rounds up and would need $456$ minutes. $20$ divides all $480$ minutes by $24$, and $22$ is the rated limit, which the time does not allow.`,
      },
      {
        question: r`A lab session lasts $3$ hours, and the first $10$ minutes are spent on set-up. Each test takes $12$ minutes, and at most $15$ tests may be run. After the greatest possible number of tests, how many minutes of testing time are unused?`,
        options: [r`$12$`, r`$10$`, r`$2$`, r`$14$`],
        correctAnswer: 2,
        explanation: r`Testing time is $180 - 10 = 170$ minutes, and $170 \div 12 \approx 14.2$, so $14$ tests are run, under the limit of $15$. They take $168$ minutes, leaving $2$. $12$ subtracts from $180$ and forgets the set-up, $10$ is the set-up time, and $14$ is the number of tests.`,
      },
      {
        question: r`A ride is open for $2$ hours, with one $15$-minute safety check when it does not run. Each run takes $4.5$ minutes, and the operator may give at most $25$ runs. What is the greatest number of runs?`,
        options: [r`$24$`, r`$25$`, r`$23$`, r`$26$`],
        correctAnswer: 2,
        explanation: r`Running time is $120 - 15 = 105$ minutes, and $105 \div 4.5 \approx 23.3$, so $23$ runs fit, under the limit of $25$. $24$ rounds up and would need $108$ minutes. $25$ is the stated limit, which the clock does not allow, and $26$ divides all $120$ minutes by $4.5$.`,
      },
      {
        question: r`A barber works a $7.5$-hour day that includes a $30$-minute lunch. Each haircut takes $25$ minutes, and the shop requires at least $10$ and at most $18$ haircuts a day. What is the greatest number of haircuts the barber can give?`,
        options: [r`$17$`, r`$18$`, r`$10$`, r`$16$`],
        correctAnswer: 3,
        explanation: r`Working time is $450 - 30 = 420$ minutes, and $420 \div 25 = 16.8$, so $16$ haircuts, which is inside the shop's range. $17$ rounds up and would need $425$ minutes. $18$ is the shop's limit and also $450 \div 25$, which ignores lunch, and $10$ is the minimum, not the most.`,
      },
      {
        question: r`A guide works a $6$-hour day that includes a $40$-minute lunch. Each tour lasts $30$ minutes, and the guide may lead at most $9$ tours a day. If the guide leads as many tours as allowed, how many minutes of working time are not spent on tours?`,
        options: [r`$20$`, r`$90$`, r`$50$`, r`$30$`],
        correctAnswer: 2,
        explanation: r`Working time is $360 - 40 = 320$ minutes, which would fit $10$ tours, but the limit is $9$, and the smaller limit holds. Nine tours take $270$ minutes, leaving $320 - 270 = 50$. $20$ uses $10$ tours and ignores the limit, $90$ forgets to subtract lunch, and $30$ is the length of one tour.`,
      },
    ],
  },
  [r`Two resources both limit production (boards AND bolts)`]: {
    kind: 'calc',
    more: [
      {
        question: r`Each sign a workshop makes uses $4$ feet of wood and $3$ ounces of paint. The workshop has $90$ feet of wood and $75$ ounces of paint, and each sign sells for 12 dollars. What is the greatest amount, in dollars, it can collect from signs?`,
        options: [r`$264$`, r`$300$`, r`$270$`, r`$276$`],
        correctAnswer: 0,
        explanation: r`Wood allows $90 \div 4 = 22.5$, so $22$ signs, and paint allows $25$. The smaller limit is $22$ signs, worth $22(12) = 264$ dollars. $300$ prices the $25$ signs that paint alone allows. $270$ prices $22.5$ signs and $276$ prices $23$, and neither can be built.`,
      },
      {
        question: r`A batch of cookies uses $2$ cups of flour and $3$ eggs. A baker has $50$ cups of flour and $60$ eggs and makes as many batches as possible. How many cups of flour are left over?`,
        options: [r`$10$`, r`$0$`, r`$20$`, r`$30$`],
        correctAnswer: 0,
        explanation: r`Flour allows $25$ batches and eggs allow $20$, so the baker makes $20$ batches. They use $40$ cups of flour, leaving $10$. $0$ assumes all $25$ batches that flour allows, $20$ is the number of batches, and $30$ subtracts the number of batches from the flour in place of the flour used.`,
      },
      {
        question: r`A bicycle needs $2$ wheels, $1$ frame and $2$ pedals. A shop has $75$ wheels, $40$ frames and $70$ pedals. What is the greatest number of bicycles it can assemble?`,
        options: [r`$37$`, r`$38$`, r`$35$`, r`$40$`],
        correctAnswer: 2,
        explanation: r`Wheels allow $75 \div 2 = 37.5$, so $37$, frames allow $40$, and pedals allow $70 \div 2 = 35$. The smallest limit, $35$, is the answer. $37$ stops after the wheels, $38$ rounds the wheel limit up, and $40$ uses the frames alone.`,
      },
      {
        question: r`A smoothie uses $250$ milliliters of juice and $40$ grams of berries. A stand has $6$ liters of juice and $1$ kilogram of berries. What is the greatest number of smoothies it can make, and which ingredient sets that limit?`,
        options: [r`24, limited by the juice`, r`25, limited by the juice`, r`24, limited by the berries`, r`25, limited by the berries`],
        correctAnswer: 0,
        explanation: r`Juice allows $6{,}000 \div 250 = 24$ smoothies and berries allow $1{,}000 \div 40 = 25$. The smaller limit holds, so the stand makes $24$ and the juice runs out first. The answers with $25$ use the larger limit, and the answer naming berries for $24$ matches the numbers to the wrong ingredient.`,
      },
      {
        question: r`A centerpiece uses $6$ tulips and $4$ lilies. A florist has $100$ tulips and $70$ lilies, but $10$ of the tulips are wilted and cannot be used. What is the greatest number of centerpieces the florist can make?`,
        options: [r`$16$`, r`$15$`, r`$17$`, r`$18$`],
        correctAnswer: 1,
        explanation: r`The $90$ usable tulips allow $90 \div 6 = 15$ centerpieces, and the lilies allow $70 \div 4 = 17.5$, so $17$. The smaller limit is $15$. $16$ divides all $100$ tulips by $6$, $17$ uses the lilies alone, and $18$ rounds the lily limit up.`,
      },
      {
        question: r`A lamp needs $7$ feet of wire and $2$ switches. A maker has $200$ feet of wire and $54$ switches and earns 9 dollars for each lamp. What is the greatest amount, in dollars, the maker can earn?`,
        options: [r`$252$`, r`$261$`, r`$257$`, r`$243$`],
        correctAnswer: 3,
        explanation: r`Wire allows $200 \div 7 \approx 28.6$, so $28$ lamps, and switches allow $54 \div 2 = 27$. The smaller limit is $27$ lamps, worth $27(9) = 243$ dollars. $252$ prices the $28$ lamps that wire alone allows, $261$ prices $29$, and $257$ prices the unrounded $28.6$.`,
      },
    ],
  },
  [r`A problem gives both a minimum and a maximum. Which one decides the GREATEST amount still allowed?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A data plan stays active only if at least $1$ gigabyte is used each week, and it allows at most $10$ gigabytes in a $4$-week month. A customer has used $6.5$ gigabytes in the first $3$ weeks. What is the greatest amount, in gigabytes, the customer can use in the last week?`,
        options: [r`$3.5$`, r`$1$`, r`$2.5$`, r`$7$`],
        correctAnswer: 0,
        explanation: r`The maximum decides it: $10 - 6.5 = 3.5$ gigabytes, and using that much also satisfies the weekly minimum. $1$ is the least the customer must use. $2.5$ subtracts the minimum from the correct answer, although a minimum never lowers a maximum, and $7$ subtracts three weekly minimums in place of the actual use.`,
      },
      {
        question: r`A pilot must log at least $3$ flights every month and may log no more than $50$ flights in a year. After $10$ months the pilot has logged $41$ flights. What is the LEAST number of flights the pilot must log in the last two months?`,
        options: [r`$9$`, r`$3$`, r`$6$`, r`$0$`],
        correctAnswer: 2,
        explanation: r`The question asks for the least, so the minimum decides it: $3$ flights in each of the two remaining months is $6$. $9$ is $50 - 41$, the greatest number still allowed, which is the other end of the range. $3$ covers only one month, and $0$ assumes the $41$ flights already satisfy the monthly rule.`,
      },
      {
        question: r`A counselor must lead at least $4$ hikes every week and may lead no more than $30$ hikes during a $5$-week session. After three weeks the counselor has led $19$ hikes. What is the greatest number of hikes the counselor can lead in the last two weeks?`,
        options: [r`$8$`, r`$3$`, r`$11$`, r`$22$`],
        correctAnswer: 2,
        explanation: r`The session maximum decides it: $30 - 19 = 11$ hikes, which is more than the $8$ the weekly minimum demands, so it is allowed. $8$ is the least the counselor must lead. $3$ subtracts that minimum from the maximum, and $22$ subtracts the minimum of $8$ from $30$ in place of the hikes already led.`,
      },
      {
        question: r`A hauler must deliver at least $5$ loads every day and may deliver no more than $60$ loads in a $6$-day week. After $4$ days, $38$ loads have been delivered. Which describes the number of loads that can be delivered in the last $2$ days?`,
        options: [r`at least $10$ and at most $12$`, r`at least $5$ and at most $22$`, r`at least $10$ and at most $60$`, r`at least $10$ and at most $22$`],
        correctAnswer: 3,
        explanation: r`The daily minimum gives $2(5) = 10$ loads at least, and the weekly maximum gives $60 - 38 = 22$ at most. Each rule sets its own end of the range. The answer with $12$ subtracts the minimum from the maximum, the answer with $5$ counts only one of the two days, and the answer with $60$ ignores the loads already delivered.`,
      },
      {
        question: r`A grant must be spent at a rate of at least $2{,}000$ dollars each quarter, with no more than $15{,}000$ dollars spent in the year. After three quarters, $9{,}400$ dollars have been spent. What is the greatest amount, in dollars, that can be spent in the fourth quarter?`,
        options: [r`$2{,}000$`, r`$5{,}600$`, r`$3{,}600$`, r`$7{,}000$`],
        correctAnswer: 1,
        explanation: r`The yearly maximum decides it: $15{,}000 - 9{,}400 = 5{,}600$ dollars, which is above the quarterly minimum, so it is allowed. $2{,}000$ is the least that must be spent. $3{,}600$ subtracts that minimum from the correct answer, and $7{,}000$ subtracts four quarterly minimums from the maximum.`,
      },
      {
        question: r`A gardener must water a lawn at least $3$ times a week and may use no more than $500$ gallons in a month. So far this month $365$ gallons have been used, and each watering uses $15$ gallons. What is the greatest number of waterings still possible this month?`,
        options: [r`$6$`, r`$33$`, r`$9$`, r`$3$`],
        correctAnswer: 2,
        explanation: r`The maximum decides it: $500 - 365 = 135$ gallons remain, and $135 \div 15 = 9$ waterings. $6$ subtracts the weekly minimum of $3$, but a minimum never lowers a maximum. $33$ divides all $500$ gallons by $15$ and ignores the water already used, and $3$ is the weekly minimum.`,
      },
    ],
  },
  [r`One quantity is fixed and a goal must be reached: least number of the other item`]: {
    kind: 'calc',
    more: [
      {
        question: r`A lifeguard earns 13 dollars per hour at a pool and 20 dollars per hour at a beach. One week the lifeguard works exactly $8$ pool hours, wants to earn at least 300 dollars, and can work at most $20$ hours in all. What is the least whole number of beach hours needed?`,
        options: [r`$9$`, r`$12$`, r`$15$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`Pool pay is $8(13) = 104$ dollars, so the beach must supply 196 dollars, and $196 \div 20 = 9.8$, which rounds up to $10$. The total is $18$ hours, within the limit. $9$ rounds down and earns only 284 dollars. $12$ is $20 - 8$, the most beach hours possible, and $15$ divides the whole goal by $20$.`,
      },
      {
        question: r`In a game, a player makes exactly $9$ shots worth $2$ points each and some shots worth $3$ points each. The player takes at most $20$ shots and wants at least $40$ points. What is the least number of $3$-point shots the player must make?`,
        options: [r`$8$`, r`$7$`, r`$11$`, r`$14$`],
        correctAnswer: 0,
        explanation: r`The $2$-point shots supply $18$ points, so $22$ more are needed, and $22 \div 3 \approx 7.3$, which rounds up to $8$. That is $17$ shots, within the limit of $20$. $7$ rounds down and reaches only $39$ points. $11$ is $20 - 9$, the most shots left, and $14$ divides all $40$ points by $3$.`,
      },
      {
        question: r`A charity sells raffle tickets for 5 dollars and dinner tickets for 12 dollars. It has sold exactly $60$ raffle tickets and must raise at least 900 dollars. What is the least number of dinner tickets it must sell?`,
        options: [r`$51$`, r`$49$`, r`$50$`, r`$75$`],
        correctAnswer: 2,
        explanation: r`The raffle tickets supply $60(5) = 300$ dollars, so dinners must supply 600 dollars, and $600 \div 12 = 50$ exactly, so nothing is rounded. $51$ rounds up when the division is already exact. $49$ raises only 888 dollars, and $75$ divides the whole goal by $12$ and ignores the raffle money.`,
      },
      {
        question: r`A team sells candles for 7 dollars and mugs for 11 dollars. It sells exactly $25$ candles and must raise at least 500 dollars. If it sells the least number of mugs that reaches the goal, by how many dollars does it pass the goal?`,
        options: [r`$6$`, r`$30$`, r`$5$`, r`$0$`],
        correctAnswer: 2,
        explanation: r`The candles supply 175 dollars, so mugs must supply 325 dollars, and $325 \div 11 \approx 29.5$, which rounds up to $30$ mugs. The total is $175 + 330 = 505$ dollars, which is 5 dollars past the goal. $6$ is how far short $29$ mugs would fall, $30$ is the number of mugs, and $0$ assumes the goal is met exactly.`,
      },
      {
        question: r`A hiker must cover at least $30$ kilometers in two days and walked exactly $12$ kilometers on the first day. On the second day the hiker covers $3.5$ kilometers each hour and has at most $8$ hours of daylight. What is the least whole number of hours of walking needed on the second day?`,
        options: [r`$5$`, r`$8$`, r`$9$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`The second day must supply $30 - 12 = 18$ kilometers, and $18 \div 3.5 \approx 5.1$, which rounds up to $6$ hours, within the $8$ hours of daylight. $5$ hours covers only $17.5$ kilometers. $8$ is the most time available, not the least needed, and $9$ divides all $30$ kilometers by $3.5$.`,
      },
      {
        question: r`A crafter sells bracelets for 9 dollars and scarves for 24 dollars at a table that holds at most $40$ items. The crafter brings exactly $20$ bracelets and must be able to collect at least 600 dollars. With the least number of scarves that allows this, how many items are on the table?`,
        options: [r`$37$`, r`$38$`, r`$40$`, r`$18$`],
        correctAnswer: 1,
        explanation: r`The bracelets supply 180 dollars, so scarves must supply 420 dollars, and $420 \div 24 = 17.5$, which rounds up to $18$ scarves. The table then holds $20 + 18 = 38$ items, within the limit of $40$. $37$ uses $17$ scarves, which collect only 588 dollars. $40$ is the table's limit, and $18$ is the scarves alone.`,
      },
    ],
  },
  [r`Requirement division gives 6.08 hours needed — how many must you work?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A school needs at least $250$ calculators, and they are sold only in cases of $15$. If the school orders the least number of cases that is enough, how many calculators will it have beyond the $250$ it needs?`,
        options: [r`$10$`, r`$17$`, r`$5$`, r`$15$`],
        correctAnswer: 2,
        explanation: r`Since $250 \div 15 \approx 16.7$, the school needs $17$ cases, which hold $255$ calculators, $5$ more than needed. $10$ is how far short $16$ cases ($240$ calculators) would be. $17$ is the number of cases, and $15$ is the size of one case.`,
      },
      {
        question: r`Two friends each need to save at least $1{,}170$ dollars. One saves 65 dollars each week and the other saves 60 dollars each week. How many more whole weeks does the second friend need than the first?`,
        options: [r`$1$`, r`$1.5$`, r`$2$`, r`$0$`],
        correctAnswer: 2,
        explanation: r`The first needs $1{,}170 \div 65 = 18$ weeks exactly, with nothing to round. The second needs $1{,}170 \div 60 = 19.5$, which rounds up to $20$ weeks, so the difference is $2$. $1$ rounds $19.5$ down to $19$, when the second friend has only $1{,}140$ dollars. $1.5$ leaves the half week unrounded, and $0$ ignores the different rates.`,
      },
      {
        question: r`A file transfer must move at least $9$ gigabytes, and the connection moves $1.4$ gigabytes each minute. What is the least whole number of minutes the transfer must run?`,
        options: [r`$6$`, r`$12$`, r`$13$`, r`$7$`],
        correctAnswer: 3,
        explanation: r`Since $9 \div 1.4 \approx 6.4$, the transfer needs $7$ minutes, which moves $9.8$ gigabytes. $6$ minutes moves only $8.4$ gigabytes, short of the requirement. $12$ and $13$ multiply $9$ by $1.4$ to get $12.6$ and round it down or up.`,
      },
      {
        question: r`A recipe needs at least $2$ kilograms of flour, and flour is sold in $300$-gram bags. If a cook buys the least number of bags that is enough, how many grams of flour are bought beyond what the recipe needs?`,
        options: [r`$100$`, r`$200$`, r`$300$`, r`$7$`],
        correctAnswer: 0,
        explanation: r`The recipe needs $2{,}000$ grams, and $2{,}000 \div 300 \approx 6.7$, so $7$ bags are needed, which hold $2{,}100$ grams, $100$ more than needed. $200$ is how far short $6$ bags ($1{,}800$ grams) would be. $300$ is the size of one bag, and $7$ is the number of bags.`,
      },
      {
        question: r`A relay team must cover a course of at least $26$ miles, and each runner covers $4.5$ miles. What is the least number of runners the team needs?`,
        options: [r`$5$`, r`$22$`, r`$117$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`Since $26 \div 4.5 \approx 5.8$, the team needs $6$ runners, who cover $27$ miles. $5$ runners cover only $22.5$ miles, which is short. $22$ subtracts $4.5$ from $26$ in place of dividing, and $117$ multiplies the two numbers.`,
      },
      {
        question: r`A theater needs at least $1{,}000$ dollars from tickets that cost 45 dollars each. An usher computes $1{,}000 \div 45 \approx 22.2$ and says $22$ tickets are enough. By how many dollars would $22$ tickets fall short?`,
        options: [r`$35$`, r`$10$`, r`$22$`, r`$45$`],
        correctAnswer: 1,
        explanation: r`$22$ tickets bring in $22(45) = 990$ dollars, which is 10 dollars short, so the count must round up to $23$. $35$ is how far past the goal $23$ tickets go ($1{,}035$ dollars). $22$ is the number of tickets, and $45$ is the price of one ticket.`,
      },
    ],
  },
  [r`Exactly 40 rentals in a day, two prices, an earnings goal: least number at the higher price`]: {
    kind: 'calc',
    more: [
      {
        question: r`A teacher writes a test with exactly $25$ questions. Each question is worth either $2$ points or $5$ points, and the test must be worth at least $80$ points. What is the least number of $5$-point questions?`,
        options: [r`$11$`, r`$10$`, r`$15$`, r`$16$`],
        correctAnswer: 1,
        explanation: r`With $h$ questions worth $5$ points, the total is $5h + 2(25 - h) = 3h + 50$, and $3h + 50 \ge 80$ gives $h \ge 10$ exactly, so $10$. $11$ rounds up when nothing needs rounding. $15$ is the number of $2$-point questions, and $16$ divides $80$ by $5$ as if the other questions were worth nothing.`,
      },
      {
        question: r`A farm plants exactly $60$ acres. An acre of wheat earns 300 dollars and an acre of barley earns 220 dollars. The farm needs to earn at least $15{,}000$ dollars. What is the least whole number of acres of wheat?`,
        options: [r`$22$`, r`$37$`, r`$50$`, r`$23$`],
        correctAnswer: 3,
        explanation: r`With $w$ acres of wheat the farm earns $300w + 220(60 - w) = 80w + 13{,}200$, and $80w + 13{,}200 \ge 15{,}000$ gives $w \ge 22.5$, so $w = 23$. $22$ rounds down and earns only $14{,}960$ dollars. $37$ is the barley acreage, and $50$ divides $15{,}000$ by $300$ and ignores the barley income.`,
      },
      {
        question: r`A ferry carries exactly $50$ vehicles on each crossing. A truck pays 40 dollars and a car pays 25 dollars. A crossing must collect at least $1{,}500$ dollars. What is the GREATEST number of cars on a crossing?`,
        options: [r`$34$`, r`$33$`, r`$17$`, r`$12$`],
        correctAnswer: 1,
        explanation: r`With $t$ trucks the ferry collects $40t + 25(50 - t) = 15t + 1{,}250$, and $15t + 1{,}250 \ge 1{,}500$ gives $t \ge 16.7$, so at least $17$ trucks and at most $50 - 17 = 33$ cars. $34$ pairs with $16$ trucks, which collect only $1{,}490$ dollars. $17$ is the number of trucks, and $12$ comes from dividing $1{,}500$ by $40$.`,
      },
      {
        question: r`A stand sells exactly $160$ cups of juice in a day. A large cup costs 4.25 dollars and a small cup costs 3.00 dollars. The stand needs to collect at least 546 dollars. What is the least number of large cups it must sell?`,
        options: [r`$52$`, r`$53$`, r`$107$`, r`$129$`],
        correctAnswer: 1,
        explanation: r`With $L$ large cups the stand collects $4.25L + 3(160 - L) = 1.25L + 480$, and $1.25L + 480 \ge 546$ gives $L \ge 52.8$, so $L = 53$. $52$ rounds down and collects only 545 dollars. $107$ is the number of small cups, and $129$ divides 546 by $4.25$ as if small cups brought in nothing.`,
      },
      {
        question: r`A traveler spends exactly $10$ hours moving, walking at $3$ miles per hour for part of the time and cycling at $11$ miles per hour for the rest. The traveler must cover at least $75$ miles. What is the least whole number of hours of cycling?`,
        options: [r`$6$`, r`$5$`, r`$4$`, r`$7$`],
        correctAnswer: 0,
        explanation: r`With $c$ hours of cycling the distance is $11c + 3(10 - c) = 8c + 30$, and $8c + 30 \ge 75$ gives $c \ge 5.6$, so $c = 6$. $5$ rounds down and covers only $70$ miles. $4$ is the number of walking hours, and $7$ divides $75$ by $11$ as if no distance were walked.`,
      },
      {
        question: r`A nurse works exactly $12$ shifts in a pay period. A night shift pays 150 dollars and a day shift pays 110 dollars, and the nurse wants at least $1{,}500$ dollars. With the least number of night shifts that reaches this, how many dollars does the nurse earn?`,
        options: [r`$1{,}500$`, r`$1{,}480$`, r`$750$`, r`$1{,}520$`],
        correctAnswer: 3,
        explanation: r`With $n$ night shifts the pay is $150n + 110(12 - n) = 40n + 1{,}320$, and $40n + 1{,}320 \ge 1{,}500$ gives $n \ge 4.5$, so $n = 5$ and the pay is $1{,}520$ dollars. $1{,}500$ is the goal, which no whole number of night shifts hits exactly. $1{,}480$ uses $4$ night shifts, and $750$ counts only the night shifts' pay.`,
      },
    ],
  },
  [r`Fixed total: the swap shortcut`]: {
    kind: 'calc',
    more: [
      {
        question: r`A company ships exactly $15$ boxes. A standard box brings a profit of 8 dollars and a premium box brings a profit of 14 dollars. The profit must be at least 150 dollars. What is the least number of premium boxes?`,
        options: [r`$5$`, r`$6$`, r`$3$`, r`$4$`],
        correctAnswer: 0,
        explanation: r`All $15$ as standard boxes give $15(8) = 120$ dollars, which is 30 dollars short. Each swap to a premium box adds $14 - 8 = 6$ dollars, and $30 \div 6 = 5$ exactly. $6$ rounds up when nothing needs rounding. $3$ divides the shortfall by $14$ and $4$ divides it by $8$, in place of the difference.`,
      },
      {
        question: r`A hall sells all of its exactly $300$ seats. A regular seat costs 12 dollars and a premium seat costs 20 dollars. The hall must collect at least $4{,}300$ dollars. What is the least number of premium seats?`,
        options: [r`$88$`, r`$87$`, r`$35$`, r`$59$`],
        correctAnswer: 0,
        explanation: r`All $300$ at the regular price give $3{,}600$ dollars, which is 700 dollars short. Each swap to a premium seat adds $20 - 12 = 8$ dollars, and $700 \div 8 = 87.5$, so $88$. $87$ rounds down and collects $4{,}296$ dollars. $35$ divides the shortfall by $20$ and $59$ divides it by $12$.`,
      },
      {
        question: r`A trainer books exactly $40$ sessions. At the full rate of 50 dollars each they would bring in $2{,}000$ dollars, and a discounted session brings in 35 dollars. The trainer must bring in at least $1{,}720$ dollars. What is the greatest number of sessions that can be discounted?`,
        options: [r`$19$`, r`$8$`, r`$18$`, r`$5$`],
        correctAnswer: 2,
        explanation: r`Starting from $2{,}000$ dollars, the trainer can give up 280 dollars, and each swap to a discounted session loses $50 - 35 = 15$ dollars. Since $280 \div 15 \approx 18.7$, at most $18$ can be discounted. $19$ would bring in only $1{,}715$ dollars. $8$ divides 280 by $35$ and $5$ divides it by $50$.`,
      },
      {
        question: r`A team plays exactly $12$ rounds and never loses. A win earns $5$ points and a draw earns $2$ points. The team needs at least $40$ points. What is the least number of wins?`,
        options: [r`$5$`, r`$6$`, r`$8$`, r`$4$`],
        correctAnswer: 1,
        explanation: r`All $12$ as draws give $24$ points, which is $16$ short. Each draw swapped for a win adds $5 - 2 = 3$ points, and $16 \div 3 \approx 5.3$, so $6$ wins. $5$ wins give only $39$ points. $8$ divides $40$ by $5$ and ignores the draws, and $4$ divides the shortfall by $5$ in place of $3$.`,
      },
      {
        question: r`A van makes exactly $18$ trips in a day. A short trip earns 40 dollars and a long trip earns 65 dollars, so $18$ short trips would earn 720 dollars. How many dollars does the van earn on a day with $7$ long trips?`,
        options: [r`$1{,}175$`, r`$895$`, r`$455$`, r`$1{,}000$`],
        correctAnswer: 1,
        explanation: r`Each short trip swapped for a long one adds $65 - 40 = 25$ dollars, so $7$ swaps give $720 + 7(25) = 895$ dollars. $1{,}175$ adds the full 65 dollars for each long trip without removing the short trip it replaces. $455$ counts the long trips alone, and $1{,}000$ adds 40 dollars per swap.`,
      },
      {
        question: r`A shop sells exactly $50$ pounds of nuts in a day. Peanuts sell for 2.40 dollars per pound and cashews sell for 6.40 dollars per pound. The shop needs at least 210 dollars. What is the least whole number of pounds of cashews?`,
        options: [r`$23$`, r`$22$`, r`$15$`, r`$38$`],
        correctAnswer: 0,
        explanation: r`All $50$ pounds as peanuts give 120 dollars, which is 90 dollars short. Each pound swapped to cashews adds $6.40 - 2.40 = 4$ dollars, and $90 \div 4 = 22.5$, so $23$ pounds. $22$ rounds down and gives only 208 dollars. $15$ divides the shortfall by $6.40$ and $38$ divides it by $2.40$.`,
      },
    ],
  },
  [r`Least score needed when one item counts several times in the average`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two lab scores are $70$ and $80$. An exam counts three times, so the average is the total divided by $5$. What is the least whole-number exam score that gives an average of at least $82$?`,
        options: [r`$86$`, r`$87$`, r`$96$`, r`$82$`],
        correctAnswer: 1,
        explanation: r`The condition is $\frac{150 + 3e}{5} \ge 82$, so $150 + 3e \ge 410$ and $e \ge 86.7$, which rounds up to $87$. $86$ rounds down and gives an average of $81.6$. $96$ counts the exam once, from $\frac{150 + e}{3} \ge 82$, and $82$ is the target average itself.`,
      },
      {
        question: r`Four quiz scores are $90$, $84$, $88$ and $86$. A project counts twice, so the average is the total divided by $6$. What is the least project score that gives an average of at least $88$?`,
        options: [r`$91$`, r`$90$`, r`$92$`, r`$88$`],
        correctAnswer: 1,
        explanation: r`The condition is $\frac{348 + 2p}{6} \ge 88$, so $348 + 2p \ge 528$ and $p \ge 90$ exactly, with nothing to round. $91$ rounds up when the division is exact. $92$ counts the project once, from $\frac{348 + p}{5} \ge 88$, and $88$ is the target average itself.`,
      },
      {
        question: r`A student scores $80$ and $90$ on two quizzes and $70$ on a final that counts three times, so the average is the total divided by $5$. What is the student's average?`,
        options: [r`$80$`, r`$77.5$`, r`$95$`, r`$76$`],
        correctAnswer: 3,
        explanation: r`The total is $80 + 90 + 3(70) = 380$, and $380 \div 5 = 76$. $80$ counts the final once and divides by $3$. $77.5$ counts the final twice and divides by $4$, and $95$ uses the correct total of $380$ but divides by $4$.`,
      },
      {
        question: r`Three judges give a gymnast $8.0$, $8.5$ and $9.0$. The head judge's score counts twice, so the final score is the total divided by $5$. What is the least head judge's score that gives a final score of at least $8.8$?`,
        options: [r`$9.7$`, r`$9.25$`, r`$8.8$`, r`$18.5$`],
        correctAnswer: 1,
        explanation: r`The condition is $\frac{25.5 + 2h}{5} \ge 8.8$, so $25.5 + 2h \ge 44$ and $h \ge 9.25$. $9.7$ counts the head judge once, from $\frac{25.5 + h}{4} \ge 8.8$. $8.8$ is the target itself, and $18.5$ is the value of $2h$, which still has to be divided by $2$.`,
      },
      {
        question: r`Five homework scores add up to $425$. A final exam counts four times, so the average is the total divided by $9$. What is the least whole-number final exam score that gives an average of at least $90$?`,
        options: [r`$96$`, r`$115$`, r`$90$`, r`$97$`],
        correctAnswer: 3,
        explanation: r`The condition is $\frac{425 + 4f}{9} \ge 90$, so $425 + 4f \ge 810$ and $f \ge 96.25$, which rounds up to $97$. $96$ rounds down and gives an average just under $90$. $115$ counts the final once, from $\frac{425 + f}{6} \ge 90$, and $90$ is the target average itself.`,
      },
      {
        question: r`A shop's sales on four weekdays were 200, 245, 220 and 260 dollars. Saturday's sales count double, so the weekly figure is the total divided by $6$. What is the least whole number of dollars in Saturday sales that makes the weekly figure at least 250 dollars?`,
        options: [r`$287$`, r`$325$`, r`$250$`, r`$288$`],
        correctAnswer: 3,
        explanation: r`The weekdays total 925 dollars, so $\frac{925 + 2s}{6} \ge 250$ gives $925 + 2s \ge 1{,}500$ and $s \ge 287.5$, which rounds up to $288$. $287$ rounds down and leaves the figure just under 250. $325$ counts Saturday once, from $\frac{925 + s}{5} \ge 250$, and $250$ is the target itself.`,
      },
    ],
  },
}
