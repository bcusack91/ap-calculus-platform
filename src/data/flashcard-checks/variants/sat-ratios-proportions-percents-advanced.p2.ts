import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-ratios-proportions-percents-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A route is 20 miles EACH WAY, 4 days a week, for 3 weeks. How many miles is that?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A nurse's commute is $18$ miles each way, and the nurse works $4$ days a week. How many miles does the nurse commute in $5$ weeks?`,
        options: [r`$144$`, r`$360$`, r`$720$`, r`$1{,}440$`],
        correctAnswer: 2,
        explanation: r`Count the round trip, the days and the weeks: $2 \times 18 \times 4 \times 5 = 720$ miles. The value $360$ counts one direction only. The value $144$ is one week, and $1{,}440$ doubles for the round trip twice.`,
      },
      {
        question: r`A shuttle bus runs a route that is $30$ miles each way and makes $3$ round trips a day. The bus averages $6$ miles per gallon. How many gallons of fuel does the bus use in one day?`,
        options: [r`$30$`, r`$10$`, r`$15$`, r`$1{,}080$`],
        correctAnswer: 0,
        explanation: r`Miles: $2 \times 30 \times 3 = 180$. Gallons: $180 \div 6 = 30$. The value $15$ counts one direction of each trip, and $10$ is a single round trip. The value $1{,}080$ multiplies the miles by $6$, but miles per gallon is divided into the miles.`,
      },
      {
        question: r`A teacher drives $25$ miles each way to school, $4$ days a week. The car averages $40$ miles per gallon, and fuel costs $3$ dollars per gallon. What is the fuel cost, in dollars, for $3$ weeks?`,
        options: [r`$15.00$`, r`$22.50$`, r`$90.00$`, r`$45.00$`],
        correctAnswer: 3,
        explanation: r`Miles: $2 \times 25 \times 4 \times 3 = 600$. Gallons: $600 \div 40 = 15$. Cost: $15 \times 3 = 45$ dollars. The value $22.50$ counts one direction only, and $15$ is the number of gallons (it is also the cost of one week). The value $90$ doubles for the round trip twice.`,
      },
      {
        question: r`A dog walker walks $3$ dogs, each one twice a day, every day of the week, and charges $5$ dollars per walk. How many dollars does the dog walker earn in $2$ weeks?`,
        options: [r`$30$`, r`$420$`, r`$210$`, r`$300$`],
        correctAnswer: 1,
        explanation: r`Walks: $3 \times 2 \times 14 = 84$, and $84 \times 5 = 420$ dollars. The value $210$ counts one walk a day for each dog, and $300$ counts only $5$ days in each week. The value $30$ is the amount for one day.`,
      },
      {
        question: r`A ferry crossing is $8$ kilometers each way. The ferry makes $6$ round trips a day, $7$ days a week. How many kilometers does the ferry travel in one week?`,
        options: [r`$96$`, r`$336$`, r`$672$`, r`$1{,}344$`],
        correctAnswer: 2,
        explanation: r`$2 \times 8 \times 6 \times 7 = 672$ kilometers. The value $336$ counts each round trip as one crossing, dropping the factor of $2$. The value $96$ is one day, and $1{,}344$ doubles for the round trip twice.`,
      },
      {
        question: r`A worker drives to a job site and back $5$ days a week. The truck averages $30$ miles per gallon, fuel costs $3$ dollars per gallon, and the fuel for one week of these trips costs $36$ dollars. How many miles is the job site from the worker's home?`,
        options: [r`$36$`, r`$18$`, r`$72$`, r`$360$`],
        correctAnswer: 0,
        explanation: r`Gallons: $36 \div 3 = 12$. Miles for the week: $12 \times 30 = 360$, which is $72$ miles a day, so the site is $72 \div 2 = 36$ miles away. The value $72$ is the round trip and $360$ is the whole week. The value $18$ halves the distance a second time.`,
      },
    ],
  },
  [r`Density is given in grams per cubic centimeter, but the price is per KILOGRAM. What is the chain?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Aluminum has a density of $2.7$ grams per cubic centimeter. What is the mass, in kilograms, of an aluminum block with a volume of $5{,}000$ cubic centimeters?`,
        options: [r`$1.35$`, r`$13.5$`, r`$1.85$`, r`$13{,}500$`],
        correctAnswer: 1,
        explanation: r`Mass: $2.7 \times 5{,}000 = 13{,}500$ grams, and $13{,}500 \div 1{,}000 = 13.5$ kilograms. The value $13{,}500$ is the mass in grams, one conversion short. The value $1.85$ divides the volume by the density, and $1.35$ is a factor-of-ten slip in the conversion.`,
      },
      {
        question: r`Honey has a density of $1.4$ grams per cubic centimeter. A jar holds $500$ cubic centimeters of honey, and a beekeeper sells honey for $12$ dollars per kilogram. What is the price, in dollars, of the honey in the jar?`,
        options: [r`$0.70$`, r`$6.00$`, r`$8{,}400$`, r`$8.40$`],
        correctAnswer: 3,
        explanation: r`Mass: $1.4 \times 500 = 700$ grams $= 0.7$ kilogram. Price: $0.7 \times 12 = 8.40$ dollars. The value $8{,}400$ applies the per-kilogram price to grams. The value $6.00$ skips the density, pricing $500$ cubic centimeters as if it were $500$ grams, and $0.70$ is the mass, not a price.`,
      },
      {
        question: r`Each steel bolt has a volume of $5$ cubic centimeters, and the steel has a density of $8$ grams per cubic centimeter. Steel costs $2$ dollars per kilogram. What is the cost, in dollars, of the steel in $500$ bolts?`,
        options: [r`$40$`, r`$0.08$`, r`$5$`, r`$40{,}000$`],
        correctAnswer: 0,
        explanation: r`One bolt: $5 \times 8 = 40$ grams. For $500$ bolts: $20{,}000$ grams $= 20$ kilograms, and $20 \times 2 = 40$ dollars. The value $40{,}000$ applies the per-kilogram price to grams. The value $0.08$ is the cost of one bolt, and $5$ skips the density, pricing $2{,}500$ cubic centimeters as $2.5$ kilograms.`,
      },
      {
        question: r`A resin has a density of $1.2$ grams per cubic centimeter and costs $5$ dollars per kilogram. A sculptor pays $12$ dollars for the resin in one casting. What is the volume of the casting, in cubic centimeters?`,
        options: [r`$2$`, r`$2{,}400$`, r`$2{,}000$`, r`$2{,}880$`],
        correctAnswer: 2,
        explanation: r`Mass: $12 \div 5 = 2.4$ kilograms $= 2{,}400$ grams. Volume: $2{,}400 \div 1.2 = 2{,}000$ cubic centimeters. The value $2{,}400$ is the mass in grams, not the volume. The value $2{,}880$ multiplies by the density when it should divide, and $2$ skips the kilogram-to-gram conversion.`,
      },
      {
        question: r`A glass sculpture has a density of $2.5$ grams per cubic centimeter and a volume of $3{,}200$ cubic centimeters. A shipper charges $4$ dollars per kilogram. What is the shipping charge, in dollars, for the sculpture?`,
        options: [r`$8.00$`, r`$12.80$`, r`$32{,}000$`, r`$32.00$`],
        correctAnswer: 3,
        explanation: r`Mass: $2.5 \times 3{,}200 = 8{,}000$ grams $= 8$ kilograms. Charge: $8 \times 4 = 32$ dollars. The value $8$ is the mass in kilograms, not a charge. The value $32{,}000$ applies the per-kilogram price to grams, and $12.80$ skips the density, pricing $3{,}200$ cubic centimeters as $3.2$ kilograms.`,
      },
      {
        question: r`Two solid blocks have the same volume. Block A has a density of $3$ grams per cubic centimeter and block B has a density of $7.5$ grams per cubic centimeter. Freight is charged per kilogram. The freight charge for block B is how many times the charge for block A?`,
        options: [r`$0.4$`, r`$2.5$`, r`$4.5$`, r`$22.5$`],
        correctAnswer: 1,
        explanation: r`With equal volumes, mass is proportional to density, and a per-kilogram charge is proportional to mass, so the ratio is $7.5 \div 3 = 2.5$. The value $0.4$ inverts the ratio, giving A compared with B. The value $4.5$ subtracts the densities and $22.5$ multiplies them.`,
      },
    ],
  },
  [r`A shift or period changes length AND the rate changes by a percent`]: {
    kind: 'calc',
    more: [
      {
        question: r`A machine fills $750$ bottles in $5$ hours. After a tune-up, its hourly rate is $10$ percent greater. At the new rate, how many bottles does the machine fill in $8$ hours?`,
        options: [r`$825$`, r`$1{,}200$`, r`$1{,}320$`, r`$1{,}280$`],
        correctAnswer: 2,
        explanation: r`Old rate: $750 \div 5 = 150$ bottles per hour. New rate: $150 \times 1.10 = 165$, so $8$ hours gives $1{,}320$ bottles. The value $1{,}200$ uses the old rate, and $825$ applies the increase but keeps the $5$ hours. The value $1{,}280$ adds $10$ bottles per hour instead of $10$ percent.`,
      },
      {
        question: r`A typist types $2{,}400$ words in $40$ minutes. Late in the day, the typist's rate per minute is $25$ percent lower. At the lower rate, how many words does the typist type in $60$ minutes?`,
        options: [r`$2{,}700$`, r`$1{,}800$`, r`$2{,}100$`, r`$3{,}600$`],
        correctAnswer: 0,
        explanation: r`Usual rate: $2{,}400 \div 40 = 60$ words per minute. Lower rate: $60 \times 0.75 = 45$, so $60$ minutes gives $2{,}700$ words. The value $3{,}600$ uses the usual rate, and $1{,}800$ applies the decrease but keeps the $40$ minutes. The value $2{,}100$ subtracts $25$ words per minute instead of $25$ percent.`,
      },
      {
        question: r`A pump moves $300$ liters of water in $4$ hours. After an upgrade, its hourly rate is $20$ percent greater. At the new rate, how many hours does the pump take to move $720$ liters?`,
        options: [r`$7.68$`, r`$9.6$`, r`$11.52$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`Old rate: $300 \div 4 = 75$ liters per hour. New rate: $75 \times 1.20 = 90$, so the time is $720 \div 90 = 8$ hours. The value $9.6$ uses the old rate. The value $7.68$ takes $20$ percent off that time, but a rate that is $1.2$ times as great divides the time by $1.2$, and $11.52$ increases the time.`,
      },
      {
        question: r`A tutor earned $360$ dollars for $12$ hours of lessons. The tutor then raises the hourly rate by $15$ percent. At the new rate, how many dollars does the tutor earn for $20$ hours of lessons?`,
        options: [r`$414$`, r`$690$`, r`$600$`, r`$900$`],
        correctAnswer: 1,
        explanation: r`Old rate: $360 \div 12 = 30$ dollars per hour. New rate: $30 \times 1.15 = 34.50$, so $20$ hours earns $690$ dollars. The value $600$ uses the old rate, and $414$ applies the raise but keeps the $12$ hours. The value $900$ adds $15$ dollars per hour instead of $15$ percent.`,
      },
      {
        question: r`Before an upgrade, an assembly line made $560$ units in a $7$-hour shift. After the upgrade, it made $920$ units in a $10$-hour shift. By what percent did the line's hourly rate increase?`,
        options: [r`$12$`, r`$64$`, r`$15$`, r`$115$`],
        correctAnswer: 2,
        explanation: r`Old rate: $560 \div 7 = 80$ units per hour. New rate: $920 \div 10 = 92$, and $\frac{92 - 80}{80} = 0.15$, an increase of $15$ percent. The value $64$ compares the shift totals, which mixes the rate change with the longer shift. The value $12$ is the increase in units per hour, and $115$ is the new rate as a percent of the old.`,
      },
      {
        question: r`A crew paves $600$ meters of road in $5$ days. In wet weather, the crew's daily rate is $10$ percent lower. At the wet-weather rate, how many meters does the crew pave in $8$ days?`,
        options: [r`$864$`, r`$540$`, r`$880$`, r`$960$`],
        correctAnswer: 0,
        explanation: r`Usual rate: $600 \div 5 = 120$ meters per day. Wet-weather rate: $120 \times 0.90 = 108$, so $8$ days gives $864$ meters. The value $960$ uses the usual rate, and $540$ applies the decrease but keeps the $5$ days. The value $880$ subtracts $10$ meters per day instead of $10$ percent.`,
      },
    ],
  },
  [r`Converting a charge from euros to dollars when 1 euro = 1.08 dollars`]: {
    kind: 'calc',
    more: [
      {
        question: r`A jacket is priced at $216$ dollars. A tourist's bank converts the charge to euros at an exchange rate of $1$ euro $= 1.08$ dollars. What is the charge in euros?`,
        options: [r`$198.72$`, r`$216.00$`, r`$233.28$`, r`$200.00$`],
        correctAnswer: 3,
        explanation: r`Each euro is worth $1.08$ dollars, so the same amount is fewer euros than dollars: $216 \div 1.08 = 200$ euros. The value $233.28$ multiplies by the rate, which is the wrong direction. The value $198.72$ takes $8$ percent off, which is not the same as dividing by $1.08$, and $216$ is unconverted.`,
      },
      {
        question: r`A visitor buys $3$ souvenirs that cost $16$ pounds each and pays in dollars at an exchange rate of $1$ pound $= 1.25$ dollars. What is the total in dollars?`,
        options: [r`$20.00$`, r`$60.00$`, r`$38.40$`, r`$48.00$`],
        correctAnswer: 1,
        explanation: r`The souvenirs cost $3 \times 16 = 48$ pounds, and each pound is $1.25$ dollars, so the total is $48 \times 1.25 = 60$ dollars. The value $38.40$ divides by the rate, which would make the dollar figure smaller than the pound figure. The value $48$ is still in pounds, and $20$ is one souvenir.`,
      },
      {
        question: r`A guide charges $80$ euros per day and then raises that rate by $25$ percent. A client is billed in dollars at an exchange rate of $1$ euro $= 1.10$ dollars. At the new rate, what is the charge in dollars for $3$ days?`,
        options: [r`$330.00$`, r`$264.00$`, r`$272.73$`, r`$300.00$`],
        correctAnswer: 0,
        explanation: r`New rate: $80 \times 1.25 = 100$ euros per day, so $3$ days is $300$ euros, and $300 \times 1.10 = 330$ dollars. The value $300$ is still in euros. The value $272.73$ divides by the exchange rate, and $264$ leaves out the raise.`,
      },
      {
        question: r`At an exchange counter, $1$ dollar buys $150$ yen. A meal in Tokyo costs $2{,}400$ yen. What is the cost of the meal in dollars?`,
        options: [r`$62.50$`, r`$160$`, r`$16$`, r`$360{,}000$`],
        correctAnswer: 2,
        explanation: r`Each dollar is $150$ yen, so the dollar figure is much smaller than the yen figure: $2{,}400 \div 150 = 16$ dollars. The value $360{,}000$ multiplies by the rate, the wrong direction. The value $160$ is a factor-of-ten slip in the division, and $62.50$ divides $150$ by $2.4$.`,
      },
      {
        question: r`A traveler exchanges $400$ euros and receives $440$ dollars. At the same exchange rate, what is the cost in dollars of a dinner that is priced at $90$ euros?`,
        options: [r`$81.82$`, r`$90.00$`, r`$130.00$`, r`$99.00$`],
        correctAnswer: 3,
        explanation: r`The rate is $440 \div 400 = 1.10$ dollars per euro, so the dinner costs $90 \times 1.10 = 99$ dollars. The value $81.82$ divides by the rate, which makes the dollar figure smaller than the euro figure. The value $130$ adds the $40$-dollar difference instead of scaling, and $90$ is unconverted.`,
      },
      {
        question: r`A cheese costs $12$ euros per kilogram. A shopper buys $2.5$ kilograms and pays in dollars at an exchange rate of $1$ euro $= 1.20$ dollars. What does the shopper pay in dollars?`,
        options: [r`$14.40$`, r`$36.00$`, r`$25.00$`, r`$30.00$`],
        correctAnswer: 1,
        explanation: r`The cheese costs $2.5 \times 12 = 30$ euros, and $30 \times 1.20 = 36$ dollars. The value $30$ is still in euros. The value $25$ divides by the exchange rate, but a euro is worth more than a dollar, so the dollar figure must be larger. The value $14.40$ is the price of one kilogram in dollars.`,
      },
    ],
  },
  [r`Three ingredients are mixed in the ratio 1 : 4 : 3 and you know the TOTAL amount. You need the cost of one ingredient`]: {
    kind: 'calc',
    more: [
      {
        question: r`Gravel, sand and cement are mixed in the ratio $4 : 2 : 1$ by mass to make $35$ kilograms of a dry mix. Sand costs $0.80$ dollars per kilogram. What is the cost, in dollars, of the sand in the mix?`,
        options: [r`$1.60$`, r`$10.00$`, r`$8.00$`, r`$28.00$`],
        correctAnswer: 2,
        explanation: r`The ratio has $4 + 2 + 1 = 7$ parts, so the sand is $\frac{2}{7} \times 35 = 10$ kilograms and costs $10 \times 0.80 = 8$ dollars. The value $10$ is the mass of sand, not a cost. The value $28$ prices all $35$ kilograms, and $1.60$ reads "$2$ parts" as $2$ kilograms.`,
      },
      {
        question: r`Red and white paint are mixed in the ratio $2 : 3$ by volume to make $40$ liters of pink paint. Red paint costs $6$ dollars per liter. What is the cost, in dollars, of the red paint used?`,
        options: [r`$96$`, r`$16$`, r`$160$`, r`$240$`],
        correctAnswer: 0,
        explanation: r`The ratio has $5$ parts, so the red paint is $\frac{2}{5} \times 40 = 16$ liters and costs $16 \times 6 = 96$ dollars. The value $16$ is the number of liters, not a cost. The value $160$ takes $\frac{2}{3}$ of the $40$ liters, using a part-to-part ratio as a share of the total, and $240$ prices all $40$ liters.`,
      },
      {
        question: r`Peanuts, cashews and almonds are mixed in the ratio $3 : 2 : 1$ by mass to make $12$ kilograms of a nut mix. Cashews cost $10$ dollars per kilogram and almonds cost $15$ dollars per kilogram. What is the total cost, in dollars, of the cashews and almonds in the mix?`,
        options: [r`$35$`, r`$40$`, r`$300$`, r`$70$`],
        correctAnswer: 3,
        explanation: r`The ratio has $6$ parts, so there are $4$ kilograms of cashews and $2$ kilograms of almonds: $4 \times 10 + 2 \times 15 = 70$ dollars. The value $40$ is the cashews alone. The value $35$ reads the parts as $2$ kilograms and $1$ kilogram, and $300$ prices all $12$ kilograms at both rates.`,
      },
      {
        question: r`An alloy is made of copper, tin and zinc in the ratio $7 : 2 : 1$ by mass. A casting uses $600$ grams of the alloy, and tin costs $5$ dollars per $100$ grams. What is the cost, in dollars, of the tin in the casting?`,
        options: [r`$0.10$`, r`$6.00$`, r`$30.00$`, r`$120.00$`],
        correctAnswer: 1,
        explanation: r`The ratio has $10$ parts, so the tin is $\frac{2}{10} \times 600 = 120$ grams, which is $1.2$ hundreds, and costs $1.2 \times 5 = 6$ dollars. The value $120$ is the mass of tin in grams, not a cost. The value $30$ prices all $600$ grams, and $0.10$ reads "$2$ parts" as $2$ grams.`,
      },
      {
        question: r`Juice concentrate and water are mixed in the ratio $3 : 5$ by volume to make a $16$-liter batch. The concentrate in the batch costs $27$ dollars in all. What is the price of the concentrate, in dollars per liter?`,
        options: [r`$1.69$`, r`$2.70$`, r`$4.50$`, r`$9.00$`],
        correctAnswer: 2,
        explanation: r`The ratio has $8$ parts, so the batch holds $\frac{3}{8} \times 16 = 6$ liters of concentrate, and $27 \div 6 = 4.50$ dollars per liter. The value $9$ reads "$3$ parts" as $3$ liters. The value $1.69$ divides by all $16$ liters, and $2.70$ divides by the $10$ liters of water.`,
      },
      {
        question: r`A feed is made of corn, oats and barley in the ratio $2 : 1 : 1$ by mass. A farmer mixes $60$ kilograms of the feed, and corn costs $0.50$ dollars per kilogram. What is the cost, in dollars, of the corn?`,
        options: [r`$15.00$`, r`$1.00$`, r`$20.00$`, r`$30.00$`],
        correctAnswer: 0,
        explanation: r`The ratio has $2 + 1 + 1 = 4$ parts, so the corn is $\frac{2}{4} \times 60 = 30$ kilograms and costs $30 \times 0.50 = 15$ dollars. The value $30$ is the mass of corn, or the cost of all $60$ kilograms. The value $20$ counts only $3$ parts in the whole, and $1.00$ reads "$2$ parts" as $2$ kilograms.`,
      },
    ],
  },
  [r`Sand and cement are mixed in the ratio 7 : 2, and you are told there are 6 kilograms of CEMENT (not 6 kilograms in total). How much sand?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A builder mixes gravel and cement in the ratio $5 : 2$ by volume. The builder uses $8$ buckets of cement. How many buckets of gravel are needed?`,
        options: [r`$3.2$`, r`$5.7$`, r`$28$`, r`$20$`],
        correctAnswer: 3,
        explanation: r`The $8$ buckets are the cement part, so scale by the part-to-part ratio: $\frac{5}{2} \times 8 = 20$ buckets of gravel. The value $5.7$ takes $\frac{5}{7}$ of $8$, treating the cement as the whole mix. The value $3.2$ inverts the ratio, and $28$ is the whole mix.`,
      },
      {
        question: r`A trail mix contains nuts and raisins in the ratio $4 : 3$ by volume. A batch contains $12$ cups of raisins. How many cups of trail mix are in the whole batch?`,
        options: [r`$16$`, r`$28$`, r`$21$`, r`$84$`],
        correctAnswer: 1,
        explanation: r`The $12$ cups are the raisin part, so the nuts are $\frac{4}{3} \times 12 = 16$ cups and the batch is $16 + 12 = 28$ cups. The value $16$ is the nuts alone. The value $21$ inverts the ratio to get $9$ cups of nuts, and $84$ multiplies $12$ by all $7$ parts.`,
      },
      {
        question: r`A coffee blend contains beans from farm A and farm B in the ratio $2 : 3$ by mass. A batch uses $6$ kilograms of beans from farm A, and beans from farm B cost $8$ dollars per kilogram. What is the cost, in dollars, of the farm B beans in the batch?`,
        options: [r`$72.00$`, r`$28.80$`, r`$32.00$`, r`$48.00$`],
        correctAnswer: 0,
        explanation: r`The $6$ kilograms are the farm A part, so farm B supplies $\frac{3}{2} \times 6 = 9$ kilograms, which cost $9 \times 8 = 72$ dollars. The value $28.80$ takes $\frac{3}{5}$ of $6$, treating the $6$ kilograms as the whole batch. The value $32$ inverts the ratio, and $48$ prices $6$ kilograms.`,
      },
      {
        question: r`Resin and hardener are mixed in the ratio $5 : 1$ by volume. A job uses $3$ liters of hardener. Resin costs $4$ dollars per liter and hardener costs $10$ dollars per liter. What is the total cost, in dollars, of the resin and hardener for the job?`,
        options: [r`$15$`, r`$42$`, r`$90$`, r`$60$`],
        correctAnswer: 2,
        explanation: r`The $3$ liters are the hardener part, so the resin is $5 \times 3 = 15$ liters. Cost: $15 \times 4 + 3 \times 10 = 60 + 30 = 90$ dollars. The value $60$ is the resin alone. The value $15$ treats the $3$ liters as the whole mixture, and $42$ prices $3$ liters of each.`,
      },
      {
        question: r`A mosaic uses red, blue and green tiles in the ratio $2 : 3 : 7$. The mosaic contains $21$ green tiles. How many red tiles does it contain?`,
        options: [r`$3.5$`, r`$6$`, r`$9$`, r`$73.5$`],
        correctAnswer: 1,
        explanation: r`The $21$ tiles are the green part, so each part is $21 \div 7 = 3$ tiles and the red tiles number $2 \times 3 = 6$. The value $3.5$ takes $\frac{2}{12}$ of $21$, treating the green tiles as the whole mosaic. The value $9$ is the number of blue tiles, and $73.5$ inverts the ratio.`,
      },
      {
        question: r`A small engine runs on gasoline and oil mixed in the ratio $40 : 1$ by volume. A mechanic has measured out $0.25$ liter of oil. How many liters of gasoline should be mixed with it?`,
        options: [r`$0.24$`, r`$10.25$`, r`$160$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`The $0.25$ liter is the oil part, so the gasoline is $40 \times 0.25 = 10$ liters. The value $0.24$ takes $\frac{40}{41}$ of $0.25$, treating the oil as the whole mixture. The value $10.25$ is the whole mixture, and $160$ divides $40$ by $0.25$.`,
      },
    ],
  },
  [r`A plan is drawn so that 1 centimeter represents 6 meters, and the question asks about a real AREA`]: {
    kind: 'calc',
    more: [
      {
        question: r`A plan is drawn to a scale of $1$ centimeter $= 3$ meters. On the plan, a rectangular patio measures $2$ centimeters by $5$ centimeters. Paving costs $5$ dollars per square meter. What is the cost, in dollars, of paving the patio?`,
        options: [r`$50$`, r`$90$`, r`$450$`, r`$150$`],
        correctAnswer: 2,
        explanation: r`Real dimensions: $2 \times 3 = 6$ meters and $5 \times 3 = 15$ meters, so the area is $90$ square meters and the cost is $90 \times 5 = 450$ dollars. The value $90$ is the area, not a cost. The value $150$ scales the plan's $10$ square centimeters by $3$ instead of by $9$, and $50$ uses no scaling.`,
      },
      {
        question: r`A drawing uses a scale of $1$ inch $= 8$ feet. On the drawing, a rectangular deck measures $1.5$ inches by $2$ inches. What is the actual area of the deck, in square feet?`,
        options: [r`$192$`, r`$3$`, r`$24$`, r`$56$`],
        correctAnswer: 0,
        explanation: r`Real dimensions: $1.5 \times 8 = 12$ feet and $2 \times 8 = 16$ feet, so the area is $12 \times 16 = 192$ square feet. The value $24$ scales the drawing's $3$ square inches by $8$ instead of by $64$, and $3$ uses no scaling. The value $56$ is the deck's perimeter in feet.`,
      },
      {
        question: r`A park map uses a scale of $1$ centimeter $= 5$ meters. On the map, a pond covers $12$ square centimeters. What is the actual area of the pond, in square meters?`,
        options: [r`$12$`, r`$300$`, r`$60$`, r`$1{,}500$`],
        correctAnswer: 1,
        explanation: r`Lengths scale by $5$, so areas scale by $5^{2} = 25$: $12 \times 25 = 300$ square meters. The value $60$ scales the area by $5$, as if it were a length. The value $1{,}500$ scales by $5^{3}$, and $12$ uses no scaling.`,
      },
      {
        question: r`A site plan is drawn to a scale of $1$ centimeter $= 10$ meters. A field has an actual area of $6{,}000$ square meters. What area, in square centimeters, does the field cover on the plan?`,
        options: [r`$6$`, r`$600$`, r`$600{,}000$`, r`$60$`],
        correctAnswer: 3,
        explanation: r`Each square centimeter on the plan stands for $10^{2} = 100$ square meters, so the field covers $6{,}000 \div 100 = 60$ square centimeters. The value $600$ divides by $10$, as if area scaled like length. The value $600{,}000$ multiplies by $100$, the wrong direction, and $6$ divides by $10^{3}$.`,
      },
      {
        question: r`On a plan drawn to a scale of $1$ centimeter $= 4$ meters, a square courtyard is $2.5$ centimeters on each side. What is the actual area of the courtyard, in square meters?`,
        options: [r`$6.25$`, r`$25$`, r`$100$`, r`$40$`],
        correctAnswer: 2,
        explanation: r`Each side is really $2.5 \times 4 = 10$ meters, so the area is $10 \times 10 = 100$ square meters. The value $25$ scales the plan's $6.25$ square centimeters by $4$ instead of by $16$, and $6.25$ uses no scaling. The value $40$ is the courtyard's perimeter in meters.`,
      },
      {
        question: r`On a map drawn to a scale of $1$ centimeter $= 20$ meters, a rectangular lot measures $3$ centimeters by $4$ centimeters. Given that $1$ hectare $= 10{,}000$ square meters, what is the actual area of the lot, in hectares?`,
        options: [r`$0.48$`, r`$0.0012$`, r`$0.024$`, r`$4{,}800$`],
        correctAnswer: 0,
        explanation: r`Real dimensions: $60$ meters by $80$ meters, an area of $4{,}800$ square meters, which is $4{,}800 \div 10{,}000 = 0.48$ hectare. The value $4{,}800$ is the area in square meters, one conversion short. The value $0.024$ scales the map's $12$ square centimeters by $20$ instead of by $400$, and $0.0012$ uses no scaling.`,
      },
    ],
  },
  [r`On a map, 4 centimeters represents 50 kilometers. What is the first move for two towns that are 10 centimeters apart on the map?`]: {
    kind: 'calc',
    more: [
      {
        question: r`On a trail map, $5$ centimeters represents $30$ kilometers. A trail is $8$ centimeters long on the map. What is the actual length of the trail, in kilometers?`,
        options: [r`$6$`, r`$48$`, r`$18.75$`, r`$240$`],
        correctAnswer: 1,
        explanation: r`Each centimeter is $30 \div 5 = 6$ kilometers, so the trail is $8 \times 6 = 48$ kilometers. The value $240$ treats each centimeter as $30$ kilometers. The value $6$ is the unit rate, one step short, and $18.75$ sets up the proportion upside down, as $\frac{5}{8} \times 30$.`,
      },
      {
        question: r`On a road map, $3$ inches represents $20$ miles. Two exits are $7.5$ inches apart on the map. What is the actual distance between the exits, in miles?`,
        options: [r`$6.67$`, r`$8$`, r`$150$`, r`$50$`],
        correctAnswer: 3,
        explanation: r`The distance is $\frac{7.5}{3} \times 20 = 50$ miles (each inch is about $6.67$ miles). The value $150$ treats each inch as $20$ miles. The value $6.67$ is the unit rate, one step short, and $8$ sets up the proportion upside down, as $\frac{3}{7.5} \times 20$.`,
      },
      {
        question: r`On a map, $4$ centimeters represents $30$ kilometers. A bike route is $10$ centimeters long on the map, and a cyclist averages $25$ kilometers per hour on the route. How many hours does the ride take?`,
        options: [r`$0.4$`, r`$12$`, r`$3$`, r`$75$`],
        correctAnswer: 2,
        explanation: r`Each centimeter is $30 \div 4 = 7.5$ kilometers, so the route is $75$ kilometers and the ride takes $75 \div 25 = 3$ hours. The value $75$ is the distance, not a time. The value $12$ treats each centimeter as $30$ kilometers, and $0.4$ divides the $10$ centimeters by the speed with no scaling.`,
      },
      {
        question: r`On a map, $2$ centimeters represents $25$ kilometers. Two towns are actually $150$ kilometers apart. How many centimeters apart are the towns on the map?`,
        options: [r`$12$`, r`$6$`, r`$75$`, r`$1{,}875$`],
        correctAnswer: 0,
        explanation: r`Each centimeter is $25 \div 2 = 12.5$ kilometers, so the map distance is $150 \div 12.5 = 12$ centimeters. The value $6$ treats each centimeter as $25$ kilometers. The value $1{,}875$ multiplies by the unit rate, the wrong direction, and $75$ only divides $150$ by $2$.`,
      },
      {
        question: r`An architect builds a model on which $6$ centimeters represents $9$ meters. The actual tower is $48$ meters tall. How tall is the model of the tower, in centimeters?`,
        options: [r`$5.33$`, r`$8$`, r`$72$`, r`$32$`],
        correctAnswer: 3,
        explanation: r`Each centimeter is $9 \div 6 = 1.5$ meters, so the model is $48 \div 1.5 = 32$ centimeters tall. The value $72$ multiplies by $1.5$, the wrong direction. The value $8$ treats each centimeter as $6$ meters, and $5.33$ treats each centimeter as $9$ meters.`,
      },
      {
        question: r`On a chart, $8$ centimeters represents $100$ kilometers. A flight path is $20$ centimeters long on the chart, and a plane flies the path in $0.5$ hour. What is the plane's average speed, in kilometers per hour?`,
        options: [r`$125$`, r`$500$`, r`$250$`, r`$4{,}000$`],
        correctAnswer: 1,
        explanation: r`Each centimeter is $100 \div 8 = 12.5$ kilometers, so the path is $250$ kilometers, and $250 \div 0.5 = 500$ kilometers per hour. The value $250$ is the distance, not the speed. The value $125$ multiplies by $0.5$ when it should divide, and $4{,}000$ treats each centimeter as $100$ kilometers.`,
      },
    ],
  },
  [r`How many minutes is 1.3 hours?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A film has a running time of $2.25$ hours. What is its running time in minutes?`,
        options: [r`$135$`, r`$145$`, r`$150$`, r`$225$`],
        correctAnswer: 0,
        explanation: r`$2.25 \times 60 = 135$ minutes, because $0.25$ hour is a quarter of $60$ minutes, or $15$ minutes. The value $145$ reads $2.25$ hours as $2$ hours $25$ minutes. The value $225$ multiplies by $100$, and $150$ is $2.5$ hours.`,
      },
      {
        question: r`A technician is paid $24$ dollars per hour and is paid for the exact time worked. A repair takes $50$ minutes. How many dollars does the technician earn for the repair?`,
        options: [r`$12.00$`, r`$28.80$`, r`$20.00$`, r`$1{,}200$`],
        correctAnswer: 2,
        explanation: r`$50$ minutes is $\frac{50}{60} = \frac{5}{6}$ hour, so the pay is $\frac{5}{6} \times 24 = 20$ dollars. The value $12$ reads $50$ minutes as $0.5$ hour. The value $1{,}200$ multiplies the hourly rate by minutes, and $28.80$ divides by $\frac{5}{6}$ when it should multiply.`,
      },
      {
        question: r`A delivery drone flies $21$ miles at a steady $30$ miles per hour. How many minutes does the flight last?`,
        options: [r`$0.7$`, r`$70$`, r`$86$`, r`$42$`],
        correctAnswer: 3,
        explanation: r`Time: $21 \div 30 = 0.7$ hour, and $0.7 \times 60 = 42$ minutes. The value $70$ reads $0.7$ hour as $70$ minutes, as if an hour had $100$ minutes. The value $0.7$ is the time in hours, and $86$ divides the speed by the distance.`,
      },
      {
        question: r`A cyclist rides for $1$ hour $45$ minutes at an average speed of $16$ miles per hour. How many miles does the cyclist ride?`,
        options: [r`$23.2$`, r`$28$`, r`$24$`, r`$1{,}680$`],
        correctAnswer: 1,
        explanation: r`$45$ minutes is $\frac{45}{60} = 0.75$ hour, so the time is $1.75$ hours and the distance is $1.75 \times 16 = 28$ miles. The value $23.2$ writes the time as $1.45$ hours. The value $24$ uses $1.5$ hours, and $1{,}680$ multiplies $105$ minutes by a rate that is per hour.`,
      },
      {
        question: r`A calculator shows that a flight takes $3.4$ hours. How long is the flight in hours and minutes?`,
        options: [r`$3$ hours $4$ minutes`, r`$3$ hours $34$ minutes`, r`$3$ hours $24$ minutes`, r`$3$ hours $40$ minutes`],
        correctAnswer: 2,
        explanation: r`The decimal part is a fraction of $60$ minutes: $0.4 \times 60 = 24$, so the flight takes $3$ hours $24$ minutes. Reading the $.4$ as $40$ minutes or as $4$ minutes treats the decimal as if it were already in minutes. The value $34$ minutes just reuses the digits of $3.4$.`,
      },
      {
        question: r`A treadmill reports that a runner burns $9$ calories per minute. The runner's session lasts $0.6$ hour. How many calories does the runner burn in the session?`,
        options: [r`$324$`, r`$5.4$`, r`$54$`, r`$540$`],
        correctAnswer: 0,
        explanation: r`The rate is per minute, so convert first: $0.6 \times 60 = 36$ minutes, and $36 \times 9 = 324$ calories. The value $540$ reads $0.6$ hour as $60$ minutes, and $54$ reads it as $6$ minutes. The value $5.4$ multiplies hours by a per-minute rate.`,
      },
    ],
  },
  [r`A job uses 300 milliliters of a liquid that is sold in 4-liter jugs for 20 dollars each. What does the liquid USED cost?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A painter uses $750$ milliliters of primer on a door. Primer is sold in $4$-liter cans that cost $32$ dollars each. What is the cost, in dollars, of the primer used on the door?`,
        options: [r`$24$`, r`$6$`, r`$60$`, r`$6{,}000$`],
        correctAnswer: 1,
        explanation: r`The door uses $\frac{750}{4{,}000} = 0.1875$ of a can, so the cost is $0.1875 \times 32 = 6$ dollars. The value $6{,}000$ divides $750$ by $4$ without converting liters to milliliters. The value $24$ treats $32$ dollars as a price per liter, and $60$ is a factor-of-ten slip.`,
      },
      {
        question: r`A welder uses wire at a rate of $30$ grams per minute, and one weld takes $20$ minutes. The wire is sold in $5$-kilogram spools that cost $45$ dollars each. What is the cost, in dollars, of the wire used in one weld?`,
        options: [r`$0.27$`, r`$27.00$`, r`$5{,}400$`, r`$5.40$`],
        correctAnswer: 3,
        explanation: r`Wire used: $30 \times 20 = 600$ grams, which is $\frac{600}{5{,}000} = 0.12$ of a spool, so the cost is $0.12 \times 45 = 5.40$ dollars. The value $0.27$ is the cost of one minute of wire. The value $27$ treats $45$ dollars as a price per kilogram, and $5{,}400$ divides $600$ by $5$ with no unit conversion.`,
      },
      {
        question: r`A lab uses $40$ milliliters of solvent for each test. The solvent is sold in $2$-liter bottles that cost $18$ dollars each. What is the cost, in dollars, of the solvent used in $25$ tests?`,
        options: [r`$0.36$`, r`$18$`, r`$9$`, r`$9{,}000$`],
        correctAnswer: 2,
        explanation: r`Solvent used: $40 \times 25 = 1{,}000$ milliliters, which is $\frac{1{,}000}{2{,}000} = 0.5$ of a bottle, so the cost is $0.5 \times 18 = 9$ dollars. The value $18$ treats $18$ dollars as a price per liter. The value $0.36$ is the cost of one test, and $9{,}000$ divides $1{,}000$ by $2$ with no unit conversion.`,
      },
      {
        question: r`A bakery uses $350$ grams of yeast each day. Yeast is sold in $2$-kilogram tubs. How many tubs of yeast does the bakery use in $40$ days?`,
        options: [r`$7$`, r`$14$`, r`$28$`, r`$7{,}000$`],
        correctAnswer: 0,
        explanation: r`Yeast used: $350 \times 40 = 14{,}000$ grams $= 14$ kilograms, which is $14 \div 2 = 7$ tubs. The value $14$ is the number of kilograms, one step short. The value $7{,}000$ divides $14{,}000$ grams by $2$ with no unit conversion, and $28$ multiplies by the tub size when it should divide.`,
      },
      {
        question: r`Glue is sold in $2$-kilogram tubs that cost $40$ dollars each. The glue used on one job cost $3$ dollars. How many grams of glue did the job use?`,
        options: [r`$0.15$`, r`$6$`, r`$75$`, r`$150$`],
        correctAnswer: 3,
        explanation: r`The job used $\frac{3}{40} = 0.075$ of a tub, and a tub is $2{,}000$ grams, so the job used $0.075 \times 2{,}000 = 150$ grams. The value $0.15$ is the amount in kilograms, one conversion short. The value $75$ treats the tub as $1$ kilogram, and $6$ multiplies $3$ by $2$.`,
      },
      {
        question: r`A cook uses $120$ milliliters of oil from a $1.5$-liter bottle that cost $12$ dollars. What is the cost, in dollars, of the oil the cook used?`,
        options: [r`$1.44$`, r`$0.96$`, r`$9.60$`, r`$960$`],
        correctAnswer: 1,
        explanation: r`The cook used $\frac{120}{1{,}500} = 0.08$ of the bottle, so the cost is $0.08 \times 12 = 0.96$ dollars. The value $960$ divides $120$ by $1.5$ without converting liters to milliliters. The value $1.44$ treats $12$ dollars as a price per liter, and $9.60$ is a factor-of-ten slip.`,
      },
    ],
  },
}
