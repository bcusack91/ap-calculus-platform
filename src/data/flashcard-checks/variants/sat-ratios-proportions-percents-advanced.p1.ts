import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-ratios-proportions-percents-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Something rises 60% then falls 37.5%. What is the net change?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A seedling's height increases $50$ percent in its first month and then increases another $20$ percent in its second month. What is the net change in its height over the two months?`,
        options: [r`An increase of $30$ percent`, r`An increase of $70$ percent`, r`An increase of $80$ percent`, r`An increase of $180$ percent`],
        correctAnswer: 2,
        explanation: r`The multipliers multiply: $1.50 \times 1.20 = 1.80$, so the height ends $80$ percent above where it started. An increase of $70$ percent adds the percents, but the second increase acts on the larger height. The value $180$ is the final height as a percent of the start, and $30$ subtracts the percents.`,
      },
      {
        question: r`A phone's price falls $20$ percent, and then the reduced price falls another $20$ percent. The final price is what percent less than the starting price?`,
        options: [r`$36$`, r`$40$`, r`$64$`, r`$4$`],
        correctAnswer: 0,
        explanation: r`$0.80 \times 0.80 = 0.64$, so the final price is $64$ percent of the start, which is $36$ percent less. The value $40$ adds the two cuts, but the second cut is taken on a smaller price. The value $64$ is what remains, not the decrease, and $4$ multiplies $0.20$ by $0.20$.`,
      },
      {
        question: r`A reservoir holds $800$ million gallons. Its volume rises $25$ percent during a wet spring and then falls $40$ percent during a dry summer. How many million gallons does it hold at the end of the summer?`,
        options: [r`$480$`, r`$1{,}000$`, r`$680$`, r`$600$`],
        correctAnswer: 3,
        explanation: r`$800 \times 1.25 = 1{,}000$, and $1{,}000 \times 0.60 = 600$ million gallons. The value $1{,}000$ stops one step short. The value $680$ adds the percents to a net $15$ percent decrease, and $480$ applies the $40$ percent fall alone.`,
      },
      {
        question: r`A shop raises the price of a $60$-dollar jacket by $10$ percent and later cuts the raised price by $10$ percent. What is the jacket's price, in dollars, after both changes?`,
        options: [r`$54.00$`, r`$59.40$`, r`$60.00$`, r`$66.00$`],
        correctAnswer: 1,
        explanation: r`$60 \times 1.10 \times 0.90 = 60 \times 0.99 = 59.40$ dollars. The value $60$ assumes that equal percents cancel, but the cut is taken on the larger price of $66$. The value $66$ stops after the rise, and $54$ applies the cut alone.`,
      },
      {
        question: r`Two orchards have equal harvests. Orchard A's harvest rises $30$ percent and then falls $10$ percent. Orchard B's harvest falls $10$ percent and then rises $30$ percent. How do the final harvests compare with the starting harvest?`,
        options: [r`They are equal, each $20$ percent above the start`, r`Orchard A's is greater by $3$ percent of the start`, r`They are equal, each $17$ percent above the start`, r`Orchard B's is greater by $3$ percent of the start`],
        correctAnswer: 2,
        explanation: r`Each harvest is multiplied by $1.30 \times 0.90 = 0.90 \times 1.30 = 1.17$, so both end $17$ percent above the start; the order of the changes does not matter. A gain of $20$ percent adds the percents. The two options that put one orchard ahead assume the order changes the result.`,
      },
      {
        question: r`The value of a collectible falls $50$ percent. By what percent must the reduced value then rise for the collectible to return to its starting value?`,
        options: [r`$100$`, r`$50$`, r`$150$`, r`$200$`],
        correctAnswer: 0,
        explanation: r`After the fall the multiplier is $0.50$, and $0.50 \times m = 1$ needs $m = 2.00$, which is a rise of $100$ percent. The value $50$ assumes a fall is undone by the same percent rise, but the base is now half as large. The value $200$ is the multiplier written as a percent, not the rise, and $150$ adds $50$ to $100$.`,
      },
    ],
  },
  [r`A price is cut 30%, then cut another 20%, and you are given the FINAL price`]: {
    kind: 'calc',
    more: [
      {
        question: r`A sofa's price was cut $10$ percent, and during a clearance the reduced price was cut another $50$ percent. The clearance price is $90$ dollars. What was the sofa's price, in dollars, before either cut?`,
        options: [r`$100$`, r`$180$`, r`$225$`, r`$200$`],
        correctAnswer: 3,
        explanation: r`$P \times 0.90 \times 0.50 = 0.45P$, so $P = 90 \div 0.45 = 200$ dollars (check: $200 \rightarrow 180 \rightarrow 90$). The value $180$ undoes only the second cut and $100$ undoes only the first. The value $225$ adds the cuts to $60$ percent and divides by $0.40$.`,
      },
      {
        question: r`Attendance at a festival fell $20$ percent from the first year to the second and fell another $20$ percent from the second year to the third. Attendance in the third year was $3{,}200$. What was the attendance in the first year?`,
        options: [r`$4{,}000$`, r`$5{,}000$`, r`$4{,}608$`, r`$5{,}333$`],
        correctAnswer: 1,
        explanation: r`$A \times 0.80 \times 0.80 = 0.64A$, so $A = 3{,}200 \div 0.64 = 5{,}000$. The value $4{,}000$ undoes only one of the decreases. The value $5{,}333$ adds the decreases to $40$ percent and divides by $0.60$, and $4{,}608$ multiplies by $1.20$ twice, but a decrease is not undone by the same percent increase.`,
      },
      {
        question: r`A camera's price was cut $25$ percent, and then the reduced price was cut another $40$ percent, to $90$ dollars. What was the camera's price, in dollars, after the first cut and before the second?`,
        options: [r`$150$`, r`$120$`, r`$126$`, r`$200$`],
        correctAnswer: 0,
        explanation: r`Only the second cut has to be undone: $90 \div 0.60 = 150$ dollars. The value $200$ divides by the whole chain, $0.75 \times 0.60 = 0.45$, which gives the original price, not the price between the cuts. The value $120$ undoes the first cut instead of the second, and $126$ multiplies $90$ by $1.40$.`,
      },
      {
        question: r`The number of members of a club rose $20$ percent in one year and rose another $50$ percent the next year, to $900$ members. How many members did the club have before the two increases?`,
        options: [r`$529$`, r`$750$`, r`$500$`, r`$600$`],
        correctAnswer: 2,
        explanation: r`$M \times 1.20 \times 1.50 = 1.80M$, so $M = 900 \div 1.80 = 500$. The value $600$ undoes only the second increase and $750$ undoes only the first. The value $529$ adds the increases to $70$ percent and divides by $1.70$.`,
      },
      {
        question: r`A bicycle's price was reduced $40$ percent, and later the reduced price was cut in half. The bicycle now costs $84$ dollars. What did it cost, in dollars, before the two reductions?`,
        options: [r`$140$`, r`$168$`, r`$840$`, r`$280$`],
        correctAnswer: 3,
        explanation: r`$P \times 0.60 \times 0.50 = 0.30P$, so $P = 84 \div 0.30 = 280$ dollars (check: $280 \rightarrow 168 \rightarrow 84$). The value $168$ undoes only the halving and $140$ undoes only the $40$ percent cut. The value $840$ adds the cuts to $90$ percent and divides by $0.10$.`,
      },
      {
        question: r`A price is cut $35$ percent, and then the reduced price is cut $20$ percent. To find the original price in one step, by what number should the final price be divided?`,
        options: [r`$0.45$`, r`$0.52$`, r`$0.65$`, r`$0.80$`],
        correctAnswer: 1,
        explanation: r`The chain of multipliers is $0.65 \times 0.80 = 0.52$, so the original price is the final price divided by $0.52$. The value $0.45$ adds the cuts to $55$ percent, but the second cut is taken on the reduced price. The values $0.65$ and $0.80$ each undo only one of the two cuts.`,
      },
    ],
  },
  [r`The amount PAID includes a 10% discount and then a 5% sales tax. How do you find the price before the discount?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A shopper paid $54$ dollars for a blender at a half-price sale. The amount paid includes the $50$ percent discount and then an $8$ percent sales tax on the sale price. What was the blender's price, in dollars, before the discount?`,
        options: [r`$50.00$`, r`$93.10$`, r`$100.00$`, r`$108.00$`],
        correctAnswer: 2,
        explanation: r`Paid $= P \times 0.50 \times 1.08 = 0.54P$, so $P = 54 \div 0.54 = 100$ dollars. The value $50$ removes only the tax, so it is the sale price. The value $108$ removes only the discount, and $93.10$ nets the percents to $42$ percent off and divides by $0.58$.`,
      },
      {
        question: r`A total of $156$ dollars was paid for a set of tires. The total reflects a $25$ percent discount off the regular price and then a $4$ percent tax on the discounted price. What was the regular price, in dollars?`,
        options: [r`$200.00$`, r`$150.00$`, r`$197.47$`, r`$208.00$`],
        correctAnswer: 0,
        explanation: r`Paid $= P \times 0.75 \times 1.04 = 0.78P$, so $P = 156 \div 0.78 = 200$ dollars (check: $200 \rightarrow 150 \rightarrow 156$). The value $150$ removes only the tax and $208$ removes only the discount. The value $197.47$ nets the percents to $21$ percent off and divides by $0.79$.`,
      },
      {
        question: r`A camper paid $198$ dollars for a tent. The amount includes a $40$ percent discount off the tag price and then a $10$ percent sales tax on the discounted price. What was the tag price, in dollars?`,
        options: [r`$180.00$`, r`$282.86$`, r`$330.00$`, r`$300.00$`],
        correctAnswer: 3,
        explanation: r`Paid $= P \times 0.60 \times 1.10 = 0.66P$, so $P = 198 \div 0.66 = 300$ dollars. The value $180$ removes only the tax, so it is the discounted price. The value $330$ removes only the discount, and $282.86$ nets the percents to $30$ percent off and divides by $0.70$.`,
      },
      {
        question: r`A reader paid $86.40$ dollars for a set of books. The amount reflects a $20$ percent discount off the list price and then an $8$ percent sales tax on the discounted price. What was the discounted price, in dollars, before the tax was added?`,
        options: [r`$79.49$`, r`$80.00$`, r`$93.31$`, r`$100.00$`],
        correctAnswer: 1,
        explanation: r`Only the tax has to be removed: $86.40 \div 1.08 = 80$ dollars. The value $100$ divides by the whole chain, $0.80 \times 1.08$, which gives the list price, not the price asked for. The value $79.49$ takes $8$ percent off the amount paid instead of dividing by $1.08$, and $93.31$ adds the tax again.`,
      },
      {
        question: r`A store takes $30$ percent off a list price of $P$ dollars and then adds a $10$ percent sales tax to the discounted price. The amount paid is $kP$ dollars. What is the value of $k$?`,
        options: [r`$0.60$`, r`$0.63$`, r`$0.77$`, r`$0.80$`],
        correctAnswer: 2,
        explanation: r`The discount multiplies by $0.70$ and the tax multiplies by $1.10$, so $k = 0.70 \times 1.10 = 0.77$. The value $0.80$ nets the percents to $20$ percent off, but the tax is taken on the reduced price. The value $0.63$ treats the tax as a second discount, and $0.60$ subtracts both percents.`,
      },
      {
        question: r`A diner uses a coupon for $10$ percent off the menu price of a meal and then adds a $20$ percent tip, figured on the discounted price. The diner pays $54$ dollars in all. What was the menu price, in dollars?`,
        options: [r`$50.00$`, r`$45.00$`, r`$49.09$`, r`$60.00$`],
        correctAnswer: 0,
        explanation: r`Paid $= P \times 0.90 \times 1.20 = 1.08P$, so $P = 54 \div 1.08 = 50$ dollars (check: $50 \rightarrow 45 \rightarrow 54$). The value $45$ removes only the tip, so it is the discounted price. The value $60$ removes only the discount, and $49.09$ nets the percents to $10$ percent more and divides by $1.10$.`,
      },
    ],
  },
  [r`An item is priced at 200 dollars AFTER a 40% discount, and a coupon takes a further 5% off that price. What is the coupon price?`]: {
    kind: 'calc',
    more: [
      {
        question: r`After a $20$ percent markdown, a tablet is priced at $480$ dollars. A student discount takes a further $25$ percent off that marked-down price. What is the student price, in dollars?`,
        options: [r`$264$`, r`$450$`, r`$600$`, r`$360$`],
        correctAnswer: 3,
        explanation: r`The $480$ already includes the markdown, so work forward: $480 \times 0.75 = 360$ dollars. The value $600$ is the original price, $480 \div 0.80$, which is not needed, and $450$ takes the student discount off that original price. The value $264$ takes $45$ percent off the $480$, applying the markdown again.`,
      },
      {
        question: r`A chair is on clearance at $50$ percent off and is priced at $90$ dollars. A $10$ percent sales tax is applied to the clearance price. What does a customer pay, in dollars?`,
        options: [r`$81$`, r`$99$`, r`$180$`, r`$198$`],
        correctAnswer: 1,
        explanation: r`The $90$ is already the clearance price, so the customer pays $90 \times 1.10 = 99$ dollars. The value $180$ is the original price, which the question does not need, and $198$ taxes that original price. The value $81$ subtracts the tax instead of adding it.`,
      },
      {
        question: r`A concert ticket costs $60$ dollars after a $25$ percent early-purchase discount. Fan-club members get an additional $15$ percent off that discounted price. What does a fan-club member pay, in dollars?`,
        options: [r`$51$`, r`$36$`, r`$68$`, r`$80$`],
        correctAnswer: 0,
        explanation: r`Work forward from the discounted price: $60 \times 0.85 = 51$ dollars. The value $80$ is the price before the early-purchase discount, $60 \div 0.75$, and $68$ takes the member discount off that price. The value $36$ takes $40$ percent off the $60$, applying the first discount a second time.`,
      },
      {
        question: r`A printer is priced at $250$ dollars after a $20$ percent discount. A coupon takes a further $10$ percent off that price. How many dollars does the coupon save the buyer?`,
        options: [r`$31.25$`, r`$62.50$`, r`$25.00$`, r`$75.00$`],
        correctAnswer: 2,
        explanation: r`The coupon is $10$ percent of the price it is applied to: $0.10 \times 250 = 25$ dollars. The value $31.25$ takes $10$ percent of the original price, $250 \div 0.80 = 312.50$, which the coupon never acts on. The value $62.50$ is the saving from the first discount, and $75$ takes $30$ percent of $250$.`,
      },
      {
        question: r`After a $20$ percent markdown, a mattress is priced at $400$ dollars. A coupon takes $10$ percent off that price, and a store card then takes $5$ percent off the coupon price. What is the final price, in dollars?`,
        options: [r`$340.00$`, r`$427.50$`, r`$500.00$`, r`$342.00$`],
        correctAnswer: 3,
        explanation: r`Work forward from the $400$: $400 \times 0.90 = 360$, and $360 \times 0.95 = 342$ dollars. The value $340$ adds the two new discounts to $15$ percent. The value $500$ is the price before the markdown, which is not needed, and $427.50$ applies the coupon and the card to that price.`,
      },
      {
        question: r`A rug is priced at $84$ dollars after a $30$ percent discount. On the last day of the sale, the store takes a further $50$ percent off that price. What is the last-day price, in dollars?`,
        options: [r`$16.80$`, r`$42.00$`, r`$60.00$`, r`$120.00$`],
        correctAnswer: 1,
        explanation: r`The $84$ already includes the first discount, so the last-day price is $84 \times 0.50 = 42$ dollars. The value $120$ is the original price, $84 \div 0.70$, and $60$ is half of that original price. The value $16.80$ takes $80$ percent off the $84$, applying the first discount a second time.`,
      },
    ],
  },
  [r`50% of a club's members rent gear and 30% of those rent a helmet; you are given the helmet count and asked for ALL members`]: {
    kind: 'calc',
    more: [
      {
        question: r`At a company, $50$ percent of the employees drive to work, and $20$ percent of those drivers carpool. Exactly $45$ employees carpool. How many employees does the company have?`,
        options: [r`$90$`, r`$225$`, r`$450$`, r`$4{,}500$`],
        correctAnswer: 2,
        explanation: r`Carpoolers are $0.50 \times 0.20 = 0.10$ of all employees, so there are $45 \div 0.10 = 450$ employees. The value $225$ divides by $0.20$ only, which gives the number of drivers, and $90$ divides by $0.50$ only. The value $4{,}500$ takes the combined share as $0.01$.`,
      },
      {
        question: r`In a forest plot, $80$ percent of the trees are pines, and $25$ percent of those pines have been tagged. There are $180$ tagged pines. How many trees are in the plot?`,
        options: [r`$900$`, r`$36$`, r`$225$`, r`$720$`],
        correctAnswer: 0,
        explanation: r`Tagged pines are $0.80 \times 0.25 = 0.20$ of all the trees, so the plot has $180 \div 0.20 = 900$ trees. The value $720$ divides by $0.25$ only, which gives the number of pines, and $225$ divides by $0.80$ only. The value $36$ multiplies by $0.20$ instead of dividing.`,
      },
      {
        question: r`A town has $2{,}000$ households. Of these, $60$ percent have a pet, and $30$ percent of the households with a pet have a cat. How many households have a cat?`,
        options: [r`$600$`, r`$360$`, r`$1{,}200$`, r`$1{,}800$`],
        correctAnswer: 1,
        explanation: r`"Of the households with a pet" means multiply: $0.60 \times 0.30 = 0.18$ of all households, and $0.18 \times 2{,}000 = 360$. The value $600$ takes $30$ percent of all the households instead of the pet owners. The value $1{,}200$ is the number with a pet, and $1{,}800$ adds the percents to $90$ percent.`,
      },
      {
        question: r`In a library, $25$ percent of the books are nonfiction, and $40$ percent of the nonfiction books are history books. What percent of all the books in the library are history books?`,
        options: [r`$15$`, r`$16$`, r`$65$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`A percent of a percent multiplies: $0.25 \times 0.40 = 0.10$, so history books are $10$ percent of the library. The value $65$ adds the percents and $15$ subtracts them, but the $40$ percent is a share of the nonfiction books only. The value $16$ divides $40$ by $25$.`,
      },
      {
        question: r`At an online store, $30$ percent of the orders in a month were international, and $15$ percent of those international orders were returned. There were $27$ returned international orders. How many orders did the store receive that month?`,
        options: [r`$60$`, r`$90$`, r`$600$`, r`$180$`],
        correctAnswer: 2,
        explanation: r`Returned international orders are $0.30 \times 0.15 = 0.045$ of all orders, so there were $27 \div 0.045 = 600$ orders. The value $180$ divides by $0.15$ only, which gives the international orders, and $90$ divides by $0.30$ only. The value $60$ adds the percents and divides by $0.45$.`,
      },
      {
        question: r`At a school, $20$ percent of the students are in the band, and the band members who play a brass instrument make up $5$ percent of all the students. What percent of the band members play a brass instrument?`,
        options: [r`$25$`, r`$1$`, r`$4$`, r`$15$`],
        correctAnswer: 0,
        explanation: r`If $p$ is the brass share of the band, then $0.20 \times p = 0.05$, so $p = 0.05 \div 0.20 = 0.25$, or $25$ percent. The value $1$ multiplies the two percents, which would answer a different question. The value $4$ divides in the wrong order, and $15$ subtracts the percents.`,
      },
    ],
  },
  [r`Two groups, two percents: 30% of the adults and 20% of the children said yes. Why is it wrong to say 50% (or 10%) of everyone?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A company has $600$ employees, and $25$ percent of them are managers. Of the managers, $40$ percent attended a workshop, and of the other employees, $20$ percent attended. How many more non-managers than managers attended the workshop?`,
        options: [r`$60$`, r`$90$`, r`$120$`, r`$30$`],
        correctAnswer: 3,
        explanation: r`There are $150$ managers and $450$ others, so $0.40 \times 150 = 60$ managers and $0.20 \times 450 = 90$ others attended, a difference of $30$. The values $60$ and $90$ are the two counts, not their difference. The value $120$ subtracts the percents and takes $20$ percent of all $600$ employees.`,
      },
      {
        question: r`In a class, $60$ percent of the students are juniors and the rest are seniors. Of the juniors, $50$ percent passed a certification test, and of the seniors, $25$ percent passed. What percent of the whole class passed the test?`,
        options: [r`$12.5$`, r`$40$`, r`$37.5$`, r`$75$`],
        correctAnswer: 1,
        explanation: r`Weight each percent by its group: $0.60 \times 0.50 + 0.40 \times 0.25 = 0.30 + 0.10 = 0.40$, or $40$ percent. The value $75$ adds the two percents, and $37.5$ averages them as if the groups were the same size. The value $12.5$ multiplies them.`,
      },
      {
        question: r`In a county, $25$ percent of the vehicles are trucks. Of the trucks, $40$ percent are diesel, and of the other vehicles, $20$ percent are diesel. The county has $150$ diesel vehicles. How many vehicles does the county have?`,
        options: [r`$600$`, r`$250$`, r`$500$`, r`$1{,}875$`],
        correctAnswer: 0,
        explanation: r`Diesel vehicles are $0.25 \times 0.40 + 0.75 \times 0.20 = 0.10 + 0.15 = 0.25$ of the total, so there are $150 \div 0.25 = 600$ vehicles. The value $250$ adds the percents to $60$ percent, and $500$ averages them to $30$ percent. The value $1{,}875$ multiplies them to $8$ percent.`,
      },
      {
        question: r`A school has $900$ students, and $20$ percent of them are in grade $12$. Of the students in grade $12$, $30$ percent drive to school, and of the other students, $10$ percent drive. Which group has more drivers, and by how many?`,
        options: [r`The grade $12$ students, by $18$ drivers`, r`The grade $12$ students, by $180$ drivers`, r`The other students, by $18$ drivers`, r`The other students, by $72$ drivers`],
        correctAnswer: 2,
        explanation: r`Grade $12$ has $180$ students and $0.30 \times 180 = 54$ drivers; the other $720$ students have $0.10 \times 720 = 72$ drivers, which is $18$ more. Putting grade $12$ ahead compares the percents and ignores the group sizes. The value $180$ takes $20$ percent of all $900$ students, and $72$ is the other group's count, not the difference.`,
      },
      {
        question: r`A farm has $250$ animals, of which $60$ percent are sheep and the rest are goats. Of the sheep, $10$ percent have been tagged, and of the goats, $30$ percent have been tagged. How many animals on the farm have NOT been tagged?`,
        options: [r`$45$`, r`$150$`, r`$200$`, r`$205$`],
        correctAnswer: 3,
        explanation: r`There are $150$ sheep and $100$ goats, so $15 + 30 = 45$ animals are tagged and $250 - 45 = 205$ are not. The value $45$ is the number that are tagged. The value $150$ adds the percents to $40$ percent tagged, and $200$ averages them to $20$ percent tagged.`,
      },
      {
        question: r`A theater sold $300$ tickets for a show, and $70$ percent of them were adult tickets. Of the adult tickets, $20$ percent were sold online, and of the other tickets, $50$ percent were sold online. What percent of all the tickets were sold online?`,
        options: [r`$10$`, r`$29$`, r`$35$`, r`$70$`],
        correctAnswer: 1,
        explanation: r`There were $210$ adult tickets and $90$ others, so $0.20 \times 210 + 0.50 \times 90 = 42 + 45 = 87$ were sold online, and $\frac{87}{300} = 29$ percent. The value $70$ adds the two percents and $35$ averages them, ignoring the group sizes. The value $10$ multiplies them.`,
      },
    ],
  },
  [r`A markup of 60% followed by a discount of 30%, asked for profit as a percent of cost`]: {
    kind: 'calc',
    more: [
      {
        question: r`A florist pays $20$ dollars for a vase. The florist prices it $80$ percent above that amount and, during a sale, lets it go for $25$ percent below the marked price. As a percent of what the florist paid, how large is the gain on the vase?`,
        options: [r`$35$`, r`$7$`, r`$55$`, r`$135$`],
        correctAnswer: 0,
        explanation: r`$1.80 \times 0.75 = 1.35$, so the selling price is $135$ percent of the cost and the profit is $35$ percent of it. The value $7$ is the profit in dollars ($27 - 20$), and $135$ is the selling price as a percent of cost. The value $55$ subtracts the percents, but the discount is taken on the larger list price.`,
      },
      {
        question: r`A dealer sets a list price by marking the cost of a lamp up $25$ percent and then sells the lamp at $40$ percent off the list price. Compared with the cost, what is the result of the sale?`,
        options: [r`A loss of $15$ percent of the cost`, r`A loss of $40$ percent of the cost`, r`A loss of $25$ percent of the cost`, r`A loss of $75$ percent of the cost`],
        correctAnswer: 2,
        explanation: r`$1.25 \times 0.60 = 0.75$, so the selling price is $75$ percent of the cost, a loss of $25$ percent of the cost. A loss of $15$ percent subtracts the percents, but the discount is taken on the larger list price. The value $75$ is the selling price as a percent of cost, and $40$ is the discount alone.`,
      },
      {
        question: r`A store buys a desk for $200$ dollars, marks the cost up $50$ percent to set the list price, and sells the desk for $30$ percent less than the list price. What is the store's profit on the desk, in dollars?`,
        options: [r`$5$`, r`$40$`, r`$210$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`List price: $200 \times 1.50 = 300$. Selling price: $300 \times 0.70 = 210$, so the profit is $210 - 200 = 10$ dollars. The value $5$ is the profit as a percent of cost, not in dollars. The value $40$ subtracts the percents and takes $20$ percent of the cost, and $210$ is the selling price.`,
      },
      {
        question: r`A ring costs a jeweler $60$ dollars. The jeweler doubles that amount to set the ring's tag price (a $100$ percent markup) and later accepts an offer $35$ percent below the tag price. The gain on the ring is what percent of the $60$ dollars?`,
        options: [r`$18$`, r`$30$`, r`$65$`, r`$130$`],
        correctAnswer: 1,
        explanation: r`$2.00 \times 0.65 = 1.30$, so the profit is $30$ percent of the cost. The value $18$ is the profit in dollars ($78 - 60$), and $130$ is the selling price as a percent of cost. The value $65$ subtracts the percents, but the $35$ percent is taken on the doubled list price.`,
      },
      {
        question: r`A shop sets its list prices by marking each item's cost up $150$ percent. What percent discount off the list price would make the selling price equal to the cost, so that the shop makes no profit?`,
        options: [r`$40$`, r`$75$`, r`$60$`, r`$150$`],
        correctAnswer: 2,
        explanation: r`The list price is $2.50$ times the cost, and $2.50 \times m = 1$ gives $m = 0.40$, which is a discount of $60$ percent. The value $150$ assumes a markup is undone by the same percent discount, but the discount is taken on the larger list price. The value $40$ is the multiplier, not the discount, and $75$ is half of the markup.`,
      },
      {
        question: r`A bakery supplier buys a mixer for $150$ dollars, marks the cost up $20$ percent to set the list price, and sells the mixer at $5$ percent off the list price. The profit is what percent of the cost?`,
        options: [r`$14$`, r`$15$`, r`$21$`, r`$114$`],
        correctAnswer: 0,
        explanation: r`$1.20 \times 0.95 = 1.14$, so the profit is $14$ percent of the cost. The value $15$ subtracts the percents, but the $5$ percent is taken on the larger list price. The value $21$ is the profit in dollars ($171 - 150$), and $114$ is the selling price as a percent of cost.`,
      },
    ],
  },
  [r`A choice matches your number, but your number is in kilograms (or liters, or square feet) and the question asks for a COST`]: {
    kind: 'concept',
    more: [
      {
        question: r`A pump moves $1{,}200$ liters of water a day, and water costs $2$ dollars per $1{,}000$ liters. A question asks for the cost of the water pumped in $7$ days. A student's chain ends at $8{,}400$, and $8{,}400$ is one of the choices. What is $8{,}400$?`,
        options: [r`The cost in dollars, since it matches a choice exactly`, r`The amount of water in liters, one step short of the cost`, r`The cost in dollars, since the chain used all seven days`, r`The price of each liter, since the rate has not been used`],
        correctAnswer: 1,
        explanation: r`$1{,}200 \times 7 = 8{,}400$ is a number of liters, and the question asks for dollars, so the price still has to be applied: $8.4 \times 2 = 16.80$ dollars. A match with a choice proves nothing, because the value one step short is planted. Using all seven days does not turn liters into dollars, and $8{,}400$ is a quantity, not a rate.`,
      },
      {
        question: r`A student works out that a casting needs $7.5$ kilograms of copper and selects $7.5$, but the last sentence of the question asks for the cost of the copper. Which habit would have caught the mistake?`,
        options: [r`Recompute the same result on the calculator a second time`, r`Check that the result appears among the answer choices`, r`Round the result to the nearest whole number of units`, r`Compare the result's unit with the unit the question asks for`],
        correctAnswer: 3,
        explanation: r`The number $7.5$ is correct but it is in kilograms, and the question ends on a cost, so comparing units shows that the price has not yet been applied. Recomputing gives $7.5$ again, and $7.5$ does appear among the choices because it is planted there. Rounding changes nothing about the unit.`,
      },
    ],
  },
  [r`A mg-per-kg dose given in divided doses, with the patient's weight in pounds`]: {
    kind: 'calc',
    more: [
      {
        question: r`A dog that weighs $66$ pounds is prescribed $10$ milligrams of an antibiotic per kilogram of body mass per day, given in $2$ equal doses. Given that $1$ kilogram $= 2.2$ pounds, how many milligrams are in each dose?`,
        options: [r`$30$`, r`$300$`, r`$150$`, r`$330$`],
        correctAnswer: 2,
        explanation: r`Mass: $66 \div 2.2 = 30$ kilograms. Daily amount: $30 \times 10 = 300$ milligrams, so each of the $2$ doses is $150$ milligrams. The value $300$ is the daily total and $30$ is the mass in kilograms. The value $330$ uses $66$ pounds as if it were kilograms.`,
      },
      {
        question: r`A patient who weighs $132$ pounds is prescribed $2$ milligrams of a drug per kilogram of body mass per day, given every $6$ hours in equal doses. Given that $1$ kilogram $= 2.2$ pounds, how many milligrams are in each dose?`,
        options: [r`$30$`, r`$20$`, r`$66$`, r`$120$`],
        correctAnswer: 0,
        explanation: r`Mass: $132 \div 2.2 = 60$ kilograms. Daily amount: $60 \times 2 = 120$ milligrams. Every $6$ hours means $24 \div 6 = 4$ doses, so each is $30$ milligrams. The value $120$ is the daily total, and $20$ divides by $6$ instead of by $4$. The value $66$ skips the conversion to kilograms.`,
      },
      {
        question: r`A patient who weighs $110$ pounds is prescribed $9$ milligrams of a drug per kilogram of body mass per day, given in $3$ equal doses. Given that $1$ kilogram $= 2.2$ pounds, how many milligrams does the patient receive in one full day?`,
        options: [r`$50$`, r`$150$`, r`$990$`, r`$450$`],
        correctAnswer: 3,
        explanation: r`Mass: $110 \div 2.2 = 50$ kilograms, and the rate is per day, so the daily amount is $50 \times 9 = 450$ milligrams. The value $150$ is one dose, which is not what this question asks for. The value $990$ uses $110$ pounds as if it were kilograms, and $50$ is the mass.`,
      },
      {
        question: r`A cat that weighs $22$ pounds is prescribed $12$ milligrams of a medicine per kilogram of body mass per day, given every $12$ hours in equal doses. The medicine is a liquid with $20$ milligrams per milliliter. Given that $1$ kilogram $= 2.2$ pounds, how many milliliters are in each dose?`,
        options: [r`$6.6$`, r`$3$`, r`$6$`, r`$60$`],
        correctAnswer: 1,
        explanation: r`Mass: $22 \div 2.2 = 10$ kilograms. Daily amount: $120$ milligrams, so each of the $2$ doses is $60$ milligrams, which is $60 \div 20 = 3$ milliliters. The value $60$ is the dose in milligrams, not milliliters. The value $6$ is the whole day's volume, and $6.6$ skips the conversion to kilograms.`,
      },
      {
        question: r`A drug is prescribed at $5$ milligrams per kilogram of body mass per day, given in $3$ equal doses. Each of a patient's doses is $75$ milligrams. Given that $1$ kilogram $= 2.2$ pounds, what is the patient's weight in pounds?`,
        options: [r`$99$`, r`$20.5$`, r`$33$`, r`$45$`],
        correctAnswer: 0,
        explanation: r`Daily amount: $3 \times 75 = 225$ milligrams, so the mass is $225 \div 5 = 45$ kilograms, which is $45 \times 2.2 = 99$ pounds. The value $45$ is the mass in kilograms. The value $33$ treats $75$ milligrams as the daily amount, and $20.5$ divides by $2.2$ when it should multiply.`,
      },
      {
        question: r`A patient who weighs $154$ pounds takes $4$ milligrams of a drug per kilogram of body mass per day, in $2$ equal doses. Given that $1$ kilogram $= 2.2$ pounds, how many grams of the drug does the patient take in $10$ days?`,
        options: [r`$1.4$`, r`$6.16$`, r`$2.8$`, r`$2{,}800$`],
        correctAnswer: 2,
        explanation: r`Mass: $154 \div 2.2 = 70$ kilograms. Daily amount: $70 \times 4 = 280$ milligrams, so $10$ days is $2{,}800$ milligrams, or $2.8$ grams. The value $2{,}800$ is in milligrams, one conversion short. The value $1.4$ counts one dose a day, and $6.16$ uses $154$ pounds as if it were kilograms.`,
      },
    ],
  },
  [r`A price is quoted per 1,000 liters (or a rate per 100 square meters). What do you do with the quantity before applying the rate?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A road crew spreads salt at a rate of $40$ kilograms per $1{,}000$ square meters. A rectangular parking lot measures $50$ meters by $90$ meters. How many kilograms of salt does the lot need?`,
        options: [r`$4.5$`, r`$18$`, r`$180{,}000$`, r`$180$`],
        correctAnswer: 3,
        explanation: r`The lot is $50 \times 90 = 4{,}500$ square meters, which is $4.5$ thousands, so it needs $4.5 \times 40 = 180$ kilograms. The value $180{,}000$ reads the rate as $40$ kilograms per square meter. The value $4.5$ is the number of thousands, one step short, and $18$ is a factor-of-ten slip.`,
      },
      {
        question: r`An advertiser pays $6$ dollars per $1{,}000$ views of a video. The video is viewed $15{,}000$ times a day for $4$ days. What does the advertiser pay, in dollars, for the $4$ days?`,
        options: [r`$36$`, r`$360$`, r`$90$`, r`$360{,}000$`],
        correctAnswer: 1,
        explanation: r`Views: $15{,}000 \times 4 = 60{,}000$, which is $60$ thousands, so the cost is $60 \times 6 = 360$ dollars. The value $90$ is the cost for one day. The value $360{,}000$ reads the price as $6$ dollars per view, and $36$ is a factor-of-ten slip when dividing by $1{,}000$.`,
      },
      {
        question: r`A town charges a yearly property tax of $12$ dollars per $1{,}000$ dollars of a home's assessed value. A home is assessed at $250{,}000$ dollars. What is the yearly tax on the home, in dollars?`,
        options: [r`$300$`, r`$30{,}000$`, r`$3{,}000$`, r`$3{,}000{,}000$`],
        correctAnswer: 2,
        explanation: r`The value is $250{,}000 \div 1{,}000 = 250$ thousands, so the tax is $250 \times 12 = 3{,}000$ dollars. The value $3{,}000{,}000$ charges $12$ dollars for every dollar of value. The values $300$ and $30{,}000$ are factor-of-ten slips, from dividing by $10{,}000$ or by $100$.`,
      },
      {
        question: r`A copier lease charges $7$ dollars per $1{,}000$ copies. An office's bill for one month is $91$ dollars. How many copies did the office make that month?`,
        options: [r`$13{,}000$`, r`$13$`, r`$637$`, r`$637{,}000$`],
        correctAnswer: 0,
        explanation: r`$91 \div 7 = 13$ units of the rate, and each unit is $1{,}000$ copies, so the office made $13{,}000$ copies. The value $13$ is the number of thousands, one step short. The values $637$ and $637{,}000$ multiply $91$ by $7$, which uses the rate in the wrong direction.`,
      },
      {
        question: r`A storage company charges $0.80$ dollars per month for each $100$ dollars of declared value. A customer declares a value of $15{,}000$ dollars. What is the monthly charge, in dollars?`,
        options: [r`$12$`, r`$120$`, r`$1{,}200$`, r`$12{,}000$`],
        correctAnswer: 1,
        explanation: r`The declared value is $15{,}000 \div 100 = 150$ hundreds, so the charge is $150 \times 0.80 = 120$ dollars. The value $12{,}000$ reads the rate as $0.80$ dollars per dollar of value. The value $12$ divides by $1{,}000$ instead of $100$, and $1{,}200$ divides by $10$.`,
      },
      {
        question: r`A cleaning solution contains $2.5$ grams of detergent per $100$ milliliters. How many grams of detergent are in $1.8$ liters of the solution?`,
        options: [r`$0.045$`, r`$4.5$`, r`$4{,}500$`, r`$45$`],
        correctAnswer: 3,
        explanation: r`$1.8$ liters is $1{,}800$ milliliters, which is $18$ hundreds, so the solution holds $18 \times 2.5 = 45$ grams. The value $0.045$ divides $1.8$ by $100$ without converting liters to milliliters. The value $4{,}500$ reads the rate as $2.5$ grams per milliliter, and $4.5$ is a factor-of-ten slip in the conversion.`,
      },
    ],
  },
}
