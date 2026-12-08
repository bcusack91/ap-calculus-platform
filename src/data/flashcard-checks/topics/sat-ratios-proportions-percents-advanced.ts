import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-ratios-proportions-percents-advanced`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Something rises 60% then falls 37.5%. What is the net change?`]: {
    question: r`The number of subscribers to a newsletter rises $40$ percent in one year and then falls $50$ percent the next year. Over the two years, what is the net change in the number of subscribers?`,
    options: [r`A decrease of $30$ percent`, r`A decrease of $10$ percent`, r`A decrease of $50$ percent`, r`A decrease of $70$ percent`],
    correctAnswer: 0,
    explanation: r`The multipliers multiply: $1.40 \times 0.50 = 0.70$, so the final count is $70$ percent of the starting count, a decrease of $30$ percent. A decrease of $10$ percent adds the percents ($40 - 50$). A decrease of $50$ percent uses the second change alone, and $70$ percent is what remains, not what was lost.`,
  },
  [r`A price is cut 30%, then cut another 20%, and you are given the FINAL price`]: {
    question: r`A kayak's price was cut $20$ percent, and later the reduced price was cut another $25$ percent. The kayak now costs $150$ dollars. What was its price, in dollars, before the two cuts?`,
    options: [r`$187.50$`, r`$200.00$`, r`$250.00$`, r`$272.73$`],
    correctAnswer: 2,
    explanation: r`The chain is $P \times 0.80 \times 0.75 = 0.60P$, so $P = 150 \div 0.60 = 250$ dollars (check: $250 \rightarrow 200 \rightarrow 150$). The value $200$ undoes only the second cut and $187.50$ undoes only the first. The value $272.73$ adds the cuts to $45$ percent and divides by $0.55$.`,
  },
  [r`The amount PAID includes a 10% discount and then a 5% sales tax. How do you find the price before the discount?`]: {
    question: r`A customer paid $126$ dollars for a suitcase. That amount reflects a $20$ percent discount off the list price and then a $5$ percent sales tax on the discounted price. What was the list price, in dollars?`,
    options: [r`$120.00$`, r`$148.24$`, r`$157.50$`, r`$150.00$`],
    correctAnswer: 3,
    explanation: r`Paid $= P \times 0.80 \times 1.05 = 0.84P$, so $P = 126 \div 0.84 = 150$ dollars (check: $150 \rightarrow 120 \rightarrow 126$). The value $120$ removes only the tax, so it is the discounted price. The value $157.50$ removes only the discount, and $148.24$ nets the percents to $15$ percent off and divides by $0.85$.`,
  },
  [r`An item is priced at 200 dollars AFTER a 40% discount, and a coupon takes a further 5% off that price. What is the coupon price?`]: {
    question: r`After a $30$ percent markdown, a guitar is priced at $350$ dollars. A coupon then takes a further $20$ percent off that marked-down price. What is the price, in dollars, with the coupon?`,
    options: [r`$175$`, r`$280$`, r`$400$`, r`$500$`],
    correctAnswer: 1,
    explanation: r`The $350$ already includes the markdown, so work forward: $350 \times 0.80 = 280$ dollars. The value $500$ is the original price, $350 \div 0.70$, which the question never asks for, and $400$ takes the coupon off that original price. The value $175$ takes $50$ percent off, applying the markdown a second time.`,
  },
  [r`50% of a club's members rent gear and 30% of those rent a helmet; you are given the helmet count and asked for ALL members`]: {
    question: r`At a fair, $40$ percent of the visitors bought a ride pass, and $30$ percent of those pass buyers also bought a photo. Exactly $84$ visitors bought a photo. How many visitors were at the fair?`,
    options: [r`$700$`, r`$120$`, r`$210$`, r`$280$`],
    correctAnswer: 0,
    explanation: r`Photo buyers are $0.40 \times 0.30 = 0.12$ of all visitors, so there were $84 \div 0.12 = 700$ visitors. The value $280$ divides by $0.30$ only, which gives the pass buyers, and $210$ divides by $0.40$ only. The value $120$ adds the percents and divides by $0.70$.`,
  },
  [r`Two groups, two percents: 30% of the adults and 20% of the children said yes. Why is it wrong to say 50% (or 10%) of everyone?`]: {
    question: r`A gym has $400$ members, and $30$ percent of them are students. Of the students, $50$ percent take a class, and of the other members, $20$ percent take a class. How many members take a class?`,
    options: [r`$60$`, r`$116$`, r`$140$`, r`$280$`],
    correctAnswer: 1,
    explanation: r`There are $120$ students and $280$ other members, so $0.50 \times 120 + 0.20 \times 280 = 60 + 56 = 116$ members take a class. The value $280$ adds the percents and takes $70$ percent of everyone, and $140$ averages them to $35$ percent. The value $60$ counts the students only.`,
  },
  [r`A markup of 60% followed by a discount of 30%, asked for profit as a percent of cost`]: {
    question: r`A gallery buys a print for $40$ dollars, sets the list price by marking the cost up $50$ percent, and sells the print for $20$ percent less than the list price. The gallery's profit is what percent of its cost?`,
    options: [r`$8$`, r`$120$`, r`$30$`, r`$20$`],
    correctAnswer: 3,
    explanation: r`The multipliers give $1.50 \times 0.80 = 1.20$, so the selling price is $120$ percent of the cost and the profit is $20$ percent of it. The value $8$ is the profit in dollars ($48 - 40$), and $120$ is the selling price as a percent of cost. The value $30$ subtracts the percents, but the discount is taken on the larger list price.`,
  },
  [r`A choice matches your number, but your number is in kilograms (or liters, or square feet) and the question asks for a COST`]: {
    question: r`A question asks for the cost of tiling a floor that measures $12$ feet by $10$ feet with tile that costs $3$ dollars per square foot. A student computes $12 \times 10 = 120$ and sees $120$ among the choices. What should the student do?`,
    options: [r`Choose $120$, since it matches one of the choices`, r`Divide $120$ by $3$, since the price is per square foot`, r`Square $120$, since the area is in square feet`, r`Multiply $120$ by $3$, since $120$ is in square feet`],
    correctAnswer: 3,
    explanation: r`The $120$ is an area in square feet, and the question asks for a cost, so the chain has one more link: $120 \times 3 = 360$ dollars. Choosing $120$ picks the value one step short, which is planted. Dividing by $3$ uses the rate in the wrong direction, and squaring $120$ confuses the unit with an operation.`,
  },
  [r`A mg-per-kg dose given in divided doses, with the patient's weight in pounds`]: {
    question: r`A patient who weighs $176$ pounds is prescribed $5$ milligrams of a drug per kilogram of body mass per day, given in $4$ equal doses. Given that $1$ kilogram $= 2.2$ pounds, how many milligrams are in each dose?`,
    options: [r`$80$`, r`$100$`, r`$220$`, r`$400$`],
    correctAnswer: 1,
    explanation: r`Mass: $176 \div 2.2 = 80$ kilograms. Daily amount: $80 \times 5 = 400$ milligrams, so each of the $4$ doses is $100$ milligrams. The value $400$ is the daily total and $80$ is the mass in kilograms. The value $220$ uses $176$ pounds as if it were kilograms.`,
  },
  [r`A price is quoted per 1,000 liters (or a rate per 100 square meters). What do you do with the quantity before applying the rate?`]: {
    question: r`A print shop pays $8$ dollars per $1{,}000$ sheets of paper. The shop uses $250$ sheets each day. What does the shop pay, in dollars, for the paper it uses in $20$ days?`,
    options: [r`$40$`, r`$2$`, r`$400$`, r`$40{,}000$`],
    correctAnswer: 0,
    explanation: r`In $20$ days the shop uses $250 \times 20 = 5{,}000$ sheets, which is $5$ thousands, so the cost is $5 \times 8 = 40$ dollars. The value $40{,}000$ reads the price as $8$ dollars per sheet. The value $2$ is the cost for one day, and $400$ is a factor-of-ten slip when dividing by $1{,}000$.`,
  },
  [r`A route is 20 miles EACH WAY, 4 days a week, for 3 weeks. How many miles is that?`]: {
    question: r`A courier's route is $15$ miles each way, and the courier drives it $5$ days a week. The courier's van averages $25$ miles per gallon, and fuel costs $4$ dollars per gallon. What is the fuel cost, in dollars, for $2$ weeks?`,
    options: [r`$12$`, r`$24$`, r`$48$`, r`$96$`],
    correctAnswer: 2,
    explanation: r`Miles: $2 \times 15 \times 5 \times 2 = 300$. Gallons: $300 \div 25 = 12$. Cost: $12 \times 4 = 48$ dollars. The value $24$ counts one direction only (or one week only), and $96$ doubles for the round trip twice. The value $12$ is the number of gallons, not a cost.`,
  },
  [r`Density is given in grams per cubic centimeter, but the price is per KILOGRAM. What is the chain?`]: {
    question: r`A brass fitting has a density of $8.5$ grams per cubic centimeter and a volume of $200$ cubic centimeters. Brass costs $6$ dollars per kilogram. What is the cost of the brass in the fitting, in dollars?`,
    options: [r`$1.20$`, r`$1.70$`, r`$10.20$`, r`$10{,}200$`],
    correctAnswer: 2,
    explanation: r`Mass: $8.5 \times 200 = 1{,}700$ grams $= 1.7$ kilograms. Cost: $1.7 \times 6 = 10.20$ dollars. The value $10{,}200$ applies the per-kilogram price to grams. The value $1.70$ is the mass in kilograms, not a cost, and $1.20$ prices the volume as if each cubic centimeter were a gram.`,
  },
  [r`A shift or period changes length AND the rate changes by a percent`]: {
    question: r`A worker packs $240$ boxes in a $6$-hour shift. After training, the worker's hourly rate is $20$ percent greater. At the new rate, how many boxes does the worker pack in an $8$-hour shift?`,
    options: [r`$288$`, r`$320$`, r`$384$`, r`$480$`],
    correctAnswer: 2,
    explanation: r`Old rate: $240 \div 6 = 40$ boxes per hour. New rate: $40 \times 1.20 = 48$ boxes per hour, so $8$ hours gives $384$ boxes. The value $320$ uses the old rate for $8$ hours, and $288$ applies the increase but keeps the $6$-hour shift. The value $480$ adds $20$ boxes per hour instead of $20$ percent.`,
  },
  [r`Converting a charge from euros to dollars when 1 euro = 1.08 dollars`]: {
    question: r`A hotel room costs $150$ euros per night, and a traveler stays $2$ nights. The traveler's card is billed in dollars at an exchange rate of $1$ euro $= 1.05$ dollars. What is the charge in dollars?`,
    options: [r`$157.50$`, r`$285.71$`, r`$300.00$`, r`$315.00$`],
    correctAnswer: 3,
    explanation: r`The stay costs $2 \times 150 = 300$ euros, and each euro is $1.05$ dollars, so the charge is $300 \times 1.05 = 315$ dollars. The value $285.71$ divides by the exchange rate, which would make the dollar figure smaller than the euro figure. The value $300$ is still in euros, and $157.50$ is one night.`,
  },
  [r`Three ingredients are mixed in the ratio 1 : 4 : 3 and you know the TOTAL amount. You need the cost of one ingredient`]: {
    question: r`Oats, raisins and walnuts are mixed in the ratio $6 : 3 : 1$ by mass to make $30$ kilograms of a cereal. Raisins cost $4$ dollars per kilogram. What is the cost, in dollars, of the raisins used?`,
    options: [r`$9$`, r`$12$`, r`$36$`, r`$120$`],
    correctAnswer: 2,
    explanation: r`The ratio has $6 + 3 + 1 = 10$ parts, so the raisins are $\frac{3}{10} \times 30 = 9$ kilograms and cost $9 \times 4 = 36$ dollars. The value $9$ is the mass of raisins, not a cost. The value $120$ prices all $30$ kilograms, and $12$ reads "$3$ parts" as $3$ kilograms.`,
  },
  [r`Sand and cement are mixed in the ratio 7 : 2, and you are told there are 6 kilograms of CEMENT (not 6 kilograms in total). How much sand?`]: {
    question: r`An alloy contains copper and zinc in the ratio $3 : 5$ by mass. A sample of the alloy contains $15$ grams of zinc. How many grams of copper does the sample contain?`,
    options: [r`$5.625$`, r`$9$`, r`$24$`, r`$25$`],
    correctAnswer: 1,
    explanation: r`The $15$ grams is the zinc part, so scale by the part-to-part ratio: $\frac{3}{5} \times 15 = 9$ grams of copper. The value $5.625$ takes $\frac{3}{8}$ of $15$, treating the zinc as the whole sample. The value $25$ inverts the ratio, and $24$ is the mass of the whole sample.`,
  },
  [r`A plan is drawn so that 1 centimeter represents 6 meters, and the question asks about a real AREA`]: {
    question: r`A plan is drawn to a scale of $1$ centimeter $= 4$ meters. On the plan, a rectangular garden measures $3$ centimeters by $5$ centimeters. What is the actual area of the garden, in square meters?`,
    options: [r`$240$`, r`$15$`, r`$60$`, r`$960$`],
    correctAnswer: 0,
    explanation: r`Convert the lengths first: $3 \times 4 = 12$ meters and $5 \times 4 = 20$ meters, so the area is $12 \times 20 = 240$ square meters. The value $60$ scales the plan's $15$ square centimeters by $4$ instead of by $4^{2} = 16$, and $15$ uses no scaling. The value $960$ scales by $4$ three times.`,
  },
  [r`On a map, 4 centimeters represents 50 kilometers. What is the first move for two towns that are 10 centimeters apart on the map?`]: {
    question: r`On a map, $2$ centimeters represents $15$ kilometers. A highway between two cities is $12$ centimeters long on the map. A truck averages $60$ kilometers per hour on the highway. How many hours does the drive take?`,
    options: [r`$0.2$`, r`$1.5$`, r`$3$`, r`$90$`],
    correctAnswer: 1,
    explanation: r`Each centimeter is $15 \div 2 = 7.5$ kilometers, so the highway is $12 \times 7.5 = 90$ kilometers and the drive takes $90 \div 60 = 1.5$ hours. The value $90$ is the distance, not a time. The value $3$ treats each centimeter as $15$ kilometers, and $0.2$ divides the $12$ centimeters by the speed with no scaling.`,
  },
  [r`How many minutes is 1.3 hours?`]: {
    question: r`A ferry travels $33$ miles at an average speed of $15$ miles per hour. How long does the trip take, in minutes?`,
    options: [r`$2.2$`, r`$122$`, r`$140$`, r`$132$`],
    correctAnswer: 3,
    explanation: r`Time: $33 \div 15 = 2.2$ hours, and $2.2 \times 60 = 132$ minutes. The value $140$ reads $2.2$ hours as $2$ hours $20$ minutes, but $0.2$ hour is $0.2 \times 60 = 12$ minutes. The value $122$ reads it as $2$ hours $2$ minutes, and $2.2$ is the time in hours.`,
  },
  [r`A job uses 300 milliliters of a liquid that is sold in 4-liter jugs for 20 dollars each. What does the liquid USED cost?`]: {
    question: r`A cafe uses $250$ grams of cocoa each day. Cocoa is sold in $5$-kilogram bags that cost $40$ dollars each. What is the cost, in dollars, of the cocoa the cafe uses in one day?`,
    options: [r`$2$`, r`$10$`, r`$20$`, r`$2{,}000$`],
    correctAnswer: 0,
    explanation: r`One day uses $\frac{250}{5{,}000} = 0.05$ of a bag, so the cost is $0.05 \times 40 = 2$ dollars. The value $2{,}000$ divides $250$ by $5$ without converting kilograms to grams. The value $10$ treats $40$ dollars as a price per kilogram, and $20$ is a factor-of-ten slip in the conversion.`,
  },
}
