import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-probability-two-way-tables-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`The choices are unreduced fractions such as $\frac{42}{120}$, $\frac{42}{150}$, $\frac{42}{600}$ and $\frac{150}{600}$. What is the fast route?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A table sorts $540$ animals at a sanctuary by species (rows) and age band (columns). The Goat row totals $180$ and the Young column totals $240$. One of the choices for a probability question is $\frac{72}{180}$. Which selection sentence does that choice assume?`,
        options: [r`One of the young animals is selected at random.`, r`One of the $540$ animals is selected at random.`, r`One of the animals that is not young is selected.`, r`One of the goats is selected at random.`],
        correctAnswer: 3,
        explanation: r`A denominator of $180$ is the Goat row total, so the choice assumes the selection is made from the goats. A selection from the young animals would have $240$ underneath, a selection from all the animals would have $540$, and the animals that are not young number $540 - 240 = 300$.`,
      },
      {
        question: r`The choices for a probability are $\frac{35}{140}$, $\frac{35}{175}$, $\frac{35}{700}$ and $\frac{175}{700}$. The table has $700$ entries. The group named in the selection sentence is a row that totals $175$, and the trait asked about is a column that totals $140$. Which choice is correct?`,
        options: [r`$\frac{35}{140}$`, r`$\frac{35}{175}$`, r`$\frac{35}{700}$`, r`$\frac{175}{700}$`],
        correctAnswer: 1,
        explanation: r`The group named in the selection sentence is the pool, so the denominator is $175$. A denominator of $140$ is the total for the trait asked about, which belongs to the reversed question. Both choices over $700$ assume a selection from every entry with nothing known.`,
      },
    ],
  },
  [r`"One of the evening shoppers is selected. What is the probability that the shopper did NOT pay by card?" Where does the "not" act?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A school district has $600$ tablets. Of the $240$ tablets in elementary schools, $60$ have a cracked screen, and $150$ tablets in all have a cracked screen. One of the tablets in elementary schools is selected at random. What is the probability that its screen is not cracked?`,
        options: [r`$0.75$`, r`$0.25$`, r`$0.40$`, r`$0.30$`],
        correctAnswer: 0,
        explanation: r`The pool is the $240$ elementary school tablets, and $240 - 60 = 180$ of them are not cracked: $\frac{180}{240} = 0.75$. The value $0.25$ drops the word "not". $0.40$ is $\frac{180}{450}$, which moves the "not" into the pool by dividing by every tablet that is not cracked, and $0.30$ divides by all $600$ tablets.`,
      },
      {
        question: r`A table sorts $420$ class sign-ups by day and craft. The Thursday column totals $140$ and reads: Pottery $35$, Painting $60$, Weaving $45$. The Painting row totals $150$. One of the Thursday sign-ups is selected at random. Which expression gives the probability that it is not for painting?`,
        options: [r`$\frac{60}{140}$`, r`$\frac{80}{270}$`, r`$\frac{80}{140}$`, r`$\frac{80}{420}$`],
        correctAnswer: 2,
        explanation: r`The pool is the Thursday column, $140$, and $35 + 45 = 80$ of those sign-ups are not for painting. The value $\frac{60}{140}$ drops the word "not". $\frac{80}{270}$ divides by all sign-ups that are not for painting, which moves the "not" into the pool, and $\frac{80}{420}$ divides by every sign-up.`,
      },
      {
        question: r`The Rooftop row of a table of $1{,}000$ solar panels totals $400$, and $28$ of the rooftop panels failed inspection. In all, $50$ panels failed. One of the rooftop panels is selected at random. What is the probability that it did not fail inspection, to the nearest hundredth?`,
        options: [r`$0.07$`, r`$0.93$`, r`$0.37$`, r`$0.39$`],
        correctAnswer: 1,
        explanation: r`The pool is the $400$ rooftop panels, and $400 - 28 = 372$ of them passed: $\frac{372}{400} = 0.93$. The value $0.07$ drops the word "not". $0.37$ divides $372$ by all $1{,}000$ panels, and $0.39$ divides it by the $950$ panels that did not fail, which moves the "not" into the pool.`,
      },
      {
        question: r`One of the $150$ morning classes at a studio is selected at random, and the probability that it is not full is $0.40$. How many of the morning classes are full?`,
        options: [r`$60$`, r`$110$`, r`$90$`, r`$375$`],
        correctAnswer: 2,
        explanation: r`The "not" acts on the numerator, so $0.40(150) = 60$ morning classes are not full and $150 - 60 = 90$ are full. The value $60$ stops at the classes that are not full. $110$ subtracts $40$ from $150$ as if $0.40$ were a count, and $375$ divides $150$ by $0.40$.`,
      },
      {
        question: r`A table sorts $300$ students by grade and language. The Senior row reads: French $24$, Spanish $36$, German $20$, Total $80$. The French column totals $90$. One of the seniors is selected at random. What is the probability that the senior does not take French, to the nearest hundredth?`,
        options: [r`$0.30$`, r`$0.27$`, r`$0.19$`, r`$0.70$`],
        correctAnswer: 3,
        explanation: r`The pool is the $80$ seniors, and $36 + 20 = 56$ of them do not take French: $\frac{56}{80} = 0.70$. The value $0.30$ drops the word "not". $0.27$ is $\frac{56}{210}$, which divides by all students who do not take French, and $0.19$ divides by all $300$ students.`,
      },
      {
        question: r`The Night row of a table of flights totals $120$, and $30$ of the night flights were delayed. One of the night flights is selected at random. The probability that it was not delayed is how many times the probability that it was delayed?`,
        options: [r`$3$`, r`$0.33$`, r`$0.75$`, r`$0.50$`],
        correctAnswer: 0,
        explanation: r`Not delayed: $\frac{90}{120} = 0.75$. Delayed: $\frac{30}{120} = 0.25$. The ratio is $\frac{0.75}{0.25} = 3$. The value $0.33$ is the ratio upside down, $0.75$ stops at the first probability, and $0.50$ is the difference of the two probabilities.`,
      },
    ],
  },
  [r`"One of the orders placed by phone OR online is selected." How do you build the pool and the numerator?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A table sorts $800$ homes by heating type and decade built. The Gas row totals $300$, with $120$ homes built before 1980. The Oil row totals $100$, with $60$ homes built before 1980. The Before 1980 column totals $240$. One of the homes heated by gas or oil is selected at random. What is the probability that it was built before 1980?`,
        options: [r`$0.75$`, r`$0.45$`, r`$0.23$`, r`$0.40$`],
        correctAnswer: 1,
        explanation: r`The pool is $300 + 100 = 400$ homes, and those two rows hold $120 + 60 = 180$ homes built before 1980, so the probability is $\frac{180}{400} = 0.45$. The value $0.75$ is $\frac{180}{240}$, which divides by the column total. $0.23$ divides by all $800$ homes, and $0.40$ is the Gas rate alone.`,
      },
      {
        question: r`A table sorts $360$ paint cans by finish (rows) and color family (columns). The Blue column totals $80$, including $28$ matte cans. The Green column totals $100$, including $26$ matte cans. The Matte row totals $120$. One of the cans that is blue or green is selected at random. Which expression gives the probability that it is matte?`,
        options: [r`$\frac{54}{180}$`, r`$\frac{54}{120}$`, r`$\frac{54}{360}$`, r`$\frac{120}{180}$`],
        correctAnswer: 0,
        explanation: r`The pool joins two columns, $80 + 100 = 180$, and the matte cans in those columns number $28 + 26 = 54$. The value $\frac{54}{120}$ divides by the Matte row total, and $\frac{54}{360}$ divides by every can. $\frac{120}{180}$ puts all the matte cans, including those of other colors, over the pool.`,
      },
      {
        question: r`Greenhouse A has $140$ plants, $40$ of which are herbs, and Greenhouse B has $60$ plants. If one of the plants from Greenhouse A or Greenhouse B is selected at random, the probability that it is a herb is $0.35$. How many of the plants in Greenhouse B are herbs?`,
        options: [r`$70$`, r`$21$`, r`$49$`, r`$30$`],
        correctAnswer: 3,
        explanation: r`The pool is $140 + 60 = 200$ plants, so the herbs in both greenhouses number $0.35(200) = 70$, and Greenhouse B has $70 - 40 = 30$. The value $70$ is the joined count before subtracting. $21$ is $0.35(60)$ and $49$ is $0.35(140)$, which apply the joined rate to one greenhouse alone.`,
      },
      {
        question: r`A table sorts $600$ apples by color: $150$ red, $250$ yellow and $200$ green. The Bruised column reads: Red $15$, Yellow $20$, Green $25$. One of the apples that is red or green is selected at random. What is the probability that it is bruised, to the nearest hundredth?`,
        options: [r`$0.67$`, r`$0.07$`, r`$0.11$`, r`$0.17$`],
        correctAnswer: 2,
        explanation: r`The pool is $150 + 200 = 350$ apples, and the bruised apples in those two rows number $15 + 25 = 40$, so the probability is $\frac{40}{350} \approx 0.11$. The value $0.67$ is $\frac{40}{60}$, which divides by the Bruised column total. $0.07$ divides by all $600$ apples, and $0.17$ puts all $60$ bruised apples over the pool.`,
      },
      {
        question: r`A table sorts $1{,}000$ stadium seats by level and ticket type. The Lower level has $400$ seats, $100$ of them season tickets. The Club level has $100$ seats, $75$ of them season tickets. The Season column totals $300$. One of the seats in the Lower or Club level is selected at random. What is the probability that it is a season ticket seat?`,
        options: [r`$0.58$`, r`$0.18$`, r`$0.25$`, r`$0.35$`],
        correctAnswer: 3,
        explanation: r`The pool is $400 + 100 = 500$ seats, and those two rows hold $100 + 75 = 175$ season ticket seats, so the probability is $\frac{175}{500} = 0.35$. The value $0.58$ is $\frac{175}{300}$, which divides by the Season column. $0.18$ divides by all $1{,}000$ seats, and $0.25$ is the Lower level rate alone.`,
      },
      {
        question: r`A table sorts $250$ crates by truck and contents. Truck A carries $90$ crates, $27$ of them fragile. Truck C carries $60$ crates, $33$ of them fragile. The Fragile column totals $100$. One of the crates on Truck A or Truck C is selected at random. What is the probability that it is fragile?`,
        options: [r`$0.60$`, r`$0.24$`, r`$0.40$`, r`$0.55$`],
        correctAnswer: 2,
        explanation: r`The pool is $90 + 60 = 150$ crates, and those two rows hold $27 + 33 = 60$ fragile crates, so the probability is $\frac{60}{150} = 0.40$. The value $0.60$ is $\frac{60}{100}$, which divides by the Fragile column. $0.24$ divides by all $250$ crates, and $0.55$ is the Truck C rate alone.`,
      },
    ],
  },
  [r`"Not" on both sides: one of the people NOT in group X is selected, and the question asks the probability that the person is NOT type Y. What is the fast count?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A table sorts $600$ houses by street (rows) and roof type (columns). The Elm Street row totals $150$. The Metal column totals $90$, and $30$ of the metal roofs are on Elm Street. One of the houses that is not on Elm Street is selected at random. What is the probability that its roof is not metal, to the nearest hundredth?`,
        options: [r`$0.87$`, r`$0.13$`, r`$0.76$`, r`$0.65$`],
        correctAnswer: 0,
        explanation: r`The pool is $600 - 150 = 450$ houses. It holds $90 - 30 = 60$ metal roofs, so $390$ are not metal, and $\frac{390}{450} \approx 0.87$. The value $0.13$ answers for the metal roofs. $0.76$ is $\frac{390}{510}$, which divides by every house without a metal roof, and $0.65$ divides by all $600$ houses.`,
      },
      {
        question: r`A table sorts $400$ lab samples by lab (rows) and result (columns). The Lab 1 row totals $160$. The Contaminated column totals $50$, and $20$ of the contaminated samples came from Lab 1. One of the samples that did not come from Lab 1 is selected at random. Which expression gives the probability that it is not contaminated?`,
        options: [r`$\frac{30}{240}$`, r`$\frac{210}{240}$`, r`$\frac{210}{350}$`, r`$\frac{210}{400}$`],
        correctAnswer: 1,
        explanation: r`The pool is $400 - 160 = 240$ samples. It holds $50 - 20 = 30$ contaminated samples, so $240 - 30 = 210$ are not contaminated. The value $\frac{30}{240}$ answers for the contaminated samples. $\frac{210}{350}$ divides by every sample that is not contaminated, and $\frac{210}{400}$ leaves Lab 1 in the pool.`,
      },
      {
        question: r`A city has three bus depots: Depot A has $100$ buses, Depot B has $150$, and Depot C has $250$. The buses due for service number $10$ at Depot A, $30$ at Depot B and $30$ at Depot C. One of the buses that is not at Depot A is selected at random. What is the probability that it is not due for service?`,
        options: [r`$0.15$`, r`$0.79$`, r`$0.85$`, r`$0.68$`],
        correctAnswer: 2,
        explanation: r`The pool is $150 + 250 = 400$ buses. It holds $30 + 30 = 60$ buses due for service, so $340$ are not, and $\frac{340}{400} = 0.85$. The value $0.15$ answers for the buses that are due. $0.79$ is $\frac{340}{430}$, which divides by every bus not due for service, and $0.68$ divides by all $500$ buses.`,
      },
      {
        question: r`A school has $320$ students, $120$ of whom are seniors. If one of the students who is not a senior is selected at random, the probability that the student is not in the school play is $0.90$. How many students who are not seniors are in the play?`,
        options: [r`$20$`, r`$180$`, r`$32$`, r`$12$`],
        correctAnswer: 0,
        explanation: r`The pool is $320 - 120 = 200$ students. A probability of $0.90$ for not being in the play leaves $0.10(200) = 20$ in the play. The value $180$ is the number in the pool who are not in the play. $32$ is $0.10(320)$, which keeps the seniors in the pool, and $12$ is $0.10(120)$, which uses the seniors as the pool.`,
      },
      {
        question: r`A table sorts $1{,}200$ hotel guests by floor (rows) and breakfast choice (columns). The Ground floor row totals $300$. The "No breakfast" column totals $240$, and $90$ of those guests are on the ground floor. One of the guests who is not on the ground floor is selected at random. What is the probability that the guest is not in the "No breakfast" column, to the nearest hundredth?`,
        options: [r`$0.17$`, r`$0.83$`, r`$0.78$`, r`$0.63$`],
        correctAnswer: 1,
        explanation: r`The pool is $1{,}200 - 300 = 900$ guests. It holds $240 - 90 = 150$ guests with no breakfast, so $750$ chose a breakfast, and $\frac{750}{900} \approx 0.83$. The value $0.17$ answers for the guests with no breakfast. $0.78$ is $\frac{750}{960}$, which divides by every guest who chose a breakfast, and $0.63$ divides by all $1{,}200$ guests.`,
      },
      {
        question: r`A table sorts $250$ used cars by lot (rows) and transmission (columns). The Lot 2 row totals $50$. The Manual column totals $60$, and $10$ of the manual cars are at Lot 2. One of the cars that is not at Lot 2 is selected at random. What is the probability that it is not a manual, to the nearest hundredth?`,
        options: [r`$0.25$`, r`$0.79$`, r`$0.60$`, r`$0.75$`],
        correctAnswer: 3,
        explanation: r`The pool is $250 - 50 = 200$ cars. It holds $60 - 10 = 50$ manual cars, so $150$ are not manual, and $\frac{150}{200} = 0.75$. The value $0.25$ answers for the manual cars. $0.79$ is $\frac{150}{190}$, which divides by every car that is not a manual, and $0.60$ divides by all $250$ cars.`,
      },
    ],
  },
  [r`"The probability for the first group is how many times the probability for the second group?"`]: {
    kind: 'calc',
    more: [
      {
        question: r`In a planting trial, $36$ of the $90$ oak seedlings and $40$ of the $250$ pine seedlings survived the winter. One oak seedling and one pine seedling are selected at random. The probability that the oak seedling survived is how many times the probability that the pine seedling survived?`,
        options: [r`$0.9$`, r`$0.4$`, r`$2.5$`, r`$0.24$`],
        correctAnswer: 2,
        explanation: r`Oak: $\frac{36}{90} = 0.40$. Pine: $\frac{40}{250} = 0.16$. The ratio is $\frac{0.40}{0.16} = 2.5$. The value $0.9$ is $\frac{36}{40}$, the ratio of the raw counts, which even points the wrong way. $0.4$ is the ratio upside down, and $0.24$ is the difference.`,
      },
      {
        question: r`A cafe has $60$ items on its lunch menu, $24$ of them vegan, and $50$ items on its dinner menu, $10$ of them vegan. One lunch item and one dinner item are selected at random. The probability that the lunch item is vegan is how many times the probability that the dinner item is vegan?`,
        options: [r`$2.4$`, r`$0.5$`, r`$0.2$`, r`$2.0$`],
        correctAnswer: 3,
        explanation: r`Lunch: $\frac{24}{60} = 0.40$. Dinner: $\frac{10}{50} = 0.20$. The ratio is $\frac{0.40}{0.20} = 2.0$. The value $2.4$ is $\frac{24}{10}$, the ratio of the raw counts. $0.5$ is the ratio upside down, and $0.2$ is the difference of the two probabilities.`,
      },
      {
        question: r`A theater sold $600$ weekday tickets, $150$ of them at the door, and $200$ weekend tickets, $90$ of them at the door. One weekday ticket and one weekend ticket are selected at random. The probability that the weekend ticket was sold at the door is how many times the probability that the weekday ticket was?`,
        options: [r`$1.8$`, r`$0.6$`, r`$0.56$`, r`$0.2$`],
        correctAnswer: 0,
        explanation: r`Weekend: $\frac{90}{200} = 0.45$. Weekday: $\frac{150}{600} = 0.25$. The weekend probability is named first, so the ratio is $\frac{0.45}{0.25} = 1.8$. The value $0.6$ is $\frac{90}{150}$, the ratio of the raw counts. $0.56$ is the ratio upside down, and $0.2$ is the difference.`,
      },
      {
        question: r`Of the $200$ Model A printers in an office building, $30$ needed a repair last year. There are $120$ Model B printers. A randomly selected Model B printer is $2$ times as likely to have needed a repair as a randomly selected Model A printer. How many Model B printers needed a repair?`,
        options: [r`$60$`, r`$36$`, r`$18$`, r`$9$`],
        correctAnswer: 1,
        explanation: r`Model A: $\frac{30}{200} = 0.15$. Model B is twice that, $0.30$, and $0.30(120) = 36$. The value $60$ doubles the raw count $30$ and ignores the group sizes. $18$ gives Model B the same rate as Model A, and $9$ halves the rate when it should double.`,
      },
      {
        question: r`Of the $250$ users on an app's free plan, $50$ opened the app every day last week. Of the $80$ users on the paid plan, $56$ did. One user from each plan is selected at random. The probability that the paid user opened the app every day is how many times the probability that the free user did, to the nearest tenth?`,
        options: [r`$1.1$`, r`$3.5$`, r`$0.3$`, r`$0.5$`],
        correctAnswer: 1,
        explanation: r`Paid: $\frac{56}{80} = 0.70$. Free: $\frac{50}{250} = 0.20$. The ratio is $\frac{0.70}{0.20} = 3.5$. The value $1.1$ is $\frac{56}{50}$, the ratio of the raw counts, which hides how much smaller the paid group is. $0.3$ is the ratio upside down, and $0.5$ is the difference.`,
      },
      {
        question: r`At a rental dock, $24$ of the $40$ kayaks and $9$ of the $60$ canoes are reserved. One kayak and one canoe are selected at random. The probability that the kayak is reserved is how many times the probability that the canoe is reserved?`,
        options: [r`$2.7$`, r`$0.25$`, r`$0.45$`, r`$4.0$`],
        correctAnswer: 3,
        explanation: r`Kayak: $\frac{24}{40} = 0.60$. Canoe: $\frac{9}{60} = 0.15$. The ratio is $\frac{0.60}{0.15} = 4.0$. The value $2.7$ is $\frac{24}{9}$, the ratio of the raw counts. $0.25$ is the ratio upside down, and $0.45$ is the difference of the two probabilities.`,
      },
    ],
  },
  [r`A sample table is representative of a whole population. The question asks how many in the population have BOTH a row trait and a column trait.`]: {
    kind: 'calc',
    more: [
      {
        question: r`A sample of $400$ people at a music festival was sorted by seating section and purchases. In the sample, $28$ people sat in the balcony and bought a poster. The Balcony row totals $120$ and the Poster column totals $100$. The sample is representative of the $60{,}000$ people at the festival. About how many people at the festival would be expected to have sat in the balcony and bought a poster?`,
        options: [r`$18{,}000$`, r`$15{,}000$`, r`$4{,}200$`, r`$14{,}000$`],
        correctAnswer: 2,
        explanation: r`One cell over the grand total: $\frac{28}{400}(60{,}000) = 4{,}200$. The value $18{,}000$ scales the whole Balcony row, and $15{,}000$ scales the whole Poster column. $14{,}000$ uses the within-row rate $\frac{28}{120}$ on all $60{,}000$ people.`,
      },
      {
        question: r`A sample of $300$ customers was sorted by store and payment method. The Store C row reads: Cash $21$, Card $39$, Phone $30$. The Phone column totals $60$. The sample is representative of all $12{,}000$ customers. About how many of the $12{,}000$ customers would be expected to have shopped at Store C and not paid by phone?`,
        options: [r`$2{,}400$`, r`$3{,}600$`, r`$3{,}000$`, r`$9{,}600$`],
        correctAnswer: 0,
        explanation: r`The question asks for a count of customers with both traits, so use the cells over the grand total: $\frac{21 + 39}{300}(12{,}000) = 2{,}400$. The value $3{,}600$ counts every Store C customer, phone included. $3{,}000$ applies the conditional rate $\frac{60}{240}$ to all $12{,}000$ customers, and $9{,}600$ stops at the number who did not pay by phone.`,
      },
      {
        question: r`In a representative sample of $250$ students in a music program, $15$ play guitar and are in their first year, and $60$ in all play guitar. About $1{,}200$ students in the whole program play guitar and are in their first year. About how many students are in the program?`,
        options: [r`$4{,}800$`, r`$18{,}000$`, r`$72$`, r`$20{,}000$`],
        correctAnswer: 3,
        explanation: r`Both traits together make up $\frac{15}{250} = 0.06$ of the sample, so the program has about $\frac{1{,}200}{0.06} = 20{,}000$ students. The value $4{,}800$ divides by $\frac{15}{60}$, a rate among guitar players only. $18{,}000$ multiplies $1{,}200$ by $15$, and $72$ multiplies it by $0.06$.`,
      },
      {
        question: r`A sample of $800$ registered boats was sorted by type and home marina. In the sample, $120$ boats are sailboats kept at North Marina. The Sailboat row totals $320$ and the North Marina column totals $200$. The sample is representative of the $50{,}000$ boats registered in the state. About how many boats in the state would be expected to be sailboats kept at North Marina?`,
        options: [r`$7{,}500$`, r`$20{,}000$`, r`$12{,}500$`, r`$30{,}000$`],
        correctAnswer: 0,
        explanation: r`One cell over the grand total: $\frac{120}{800}(50{,}000) = 7{,}500$. The value $20{,}000$ scales the whole Sailboat row, and $12{,}500$ scales the whole North Marina column. $30{,}000$ uses $\frac{120}{200}$, the rate inside one column, on all $50{,}000$ boats.`,
      },
      {
        question: r`A survey of $1{,}000$ adults was sorted by region and main news source. In the survey, $48$ adults live in the Coastal region and mainly use radio. The Coastal row totals $400$ and the Radio column totals $160$. The survey is representative of the $2{,}500{,}000$ adults in the state. About how many adults in the state would be expected to live in the Coastal region and mainly use radio?`,
        options: [r`$1{,}000{,}000$`, r`$400{,}000$`, r`$120{,}000$`, r`$300{,}000$`],
        correctAnswer: 2,
        explanation: r`One cell over the grand total: $\frac{48}{1{,}000}(2{,}500{,}000) = 120{,}000$. The value $1{,}000{,}000$ scales the whole Coastal row, and $400{,}000$ scales the whole Radio column. $300{,}000$ uses the within-row rate $\frac{48}{400}$ on the whole state.`,
      },
      {
        question: r`A sample of $200$ tulip bulbs from a field was sorted by height class and color. In the sample, $30$ bulbs are tall and red and $18$ are short and red. The sample is representative of the $9{,}000$ bulbs in the field. About how many more tall red bulbs than short red bulbs would be expected in the field?`,
        options: [r`$1{,}350$`, r`$540$`, r`$810$`, r`$12$`],
        correctAnswer: 1,
        explanation: r`Each count is a cell over the grand total: $\frac{30}{200}(9{,}000) = 1{,}350$ and $\frac{18}{200}(9{,}000) = 810$, a difference of $540$. The values $1{,}350$ and $810$ are the two expected counts before subtracting. $12$ is the difference in the sample, which has not been scaled.`,
      },
    ],
  },
  [r`Only ONE row of a sample is representative of a larger group: "the $150$ East customers surveyed represent the $9{,}000$ customers in East." Which rate do you scale?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A sample of $400$ apples from three orchards includes $80$ apples from Orchard B, $12$ of which are bruised. In all, $40$ of the $400$ apples are bruised. The $80$ apples are representative of the $5{,}000$ apples picked at Orchard B. About how many of the apples picked at Orchard B would be expected to be bruised?`,
        options: [r`$500$`, r`$750$`, r`$150$`, r`$1{,}500$`],
        correctAnswer: 1,
        explanation: r`Use the Orchard B rate alone: $\frac{12}{80}(5{,}000) = 750$. The value $500$ uses the blended rate $\frac{40}{400}$ from all three orchards. $150$ uses $\frac{12}{400}$, and $1{,}500$ uses $\frac{12}{40}$, the share of bruised apples that came from Orchard B.`,
      },
      {
        question: r`Of $500$ transit riders surveyed, $200$ ride the Blue line, and $70$ of those hold a monthly pass. In all, $150$ of the $500$ riders hold a monthly pass. The $200$ Blue line riders surveyed are representative of the $14{,}000$ people who ride the Blue line each day. About how many daily Blue line riders would be expected to hold a monthly pass?`,
        options: [r`$4{,}200$`, r`$1{,}960$`, r`$4{,}900$`, r`$6{,}533$`],
        correctAnswer: 2,
        explanation: r`Use the Blue line rate alone: $\frac{70}{200}(14{,}000) = 4{,}900$. The value $4{,}200$ uses the blended rate $\frac{150}{500}$, which mixes in the other lines. $1{,}960$ uses $\frac{70}{500}$, and $6{,}533$ uses $\frac{70}{150}$, the share of pass holders who ride the Blue line.`,
      },
      {
        question: r`A survey of $1{,}000$ gym members includes $300$ members of the Downtown branch, $90$ of whom take classes. The $300$ members are representative of all members of the Downtown branch, and about $2{,}400$ Downtown members are expected to take classes. About how many members does the Downtown branch have?`,
        options: [r`$8{,}000$`, r`$720$`, r`$7{,}200$`, r`$26{,}667$`],
        correctAnswer: 0,
        explanation: r`The Downtown rate is $\frac{90}{300} = 0.30$, so the branch has about $\frac{2{,}400}{0.30} = 8{,}000$ members. The value $720$ multiplies $2{,}400$ by $0.30$ when it should divide. $7{,}200$ multiplies by $3$, and $26{,}667$ divides by $\frac{90}{1{,}000}$, which spreads the Downtown count over the whole survey.`,
      },
      {
        question: r`A sample of $600$ light bulbs includes $120$ bulbs from Machine 2, $6$ of which are defective. In all, $60$ of the $600$ bulbs are defective. The $120$ bulbs are representative of the $30{,}000$ bulbs made by Machine 2 this year. About how many of the bulbs made by Machine 2 would be expected not to be defective?`,
        options: [r`$1{,}500$`, r`$29{,}700$`, r`$27{,}000$`, r`$28{,}500$`],
        correctAnswer: 3,
        explanation: r`The Machine 2 defect rate is $\frac{6}{120} = 0.05$, so $0.95(30{,}000) = 28{,}500$ bulbs would not be defective. The value $1{,}500$ is the expected number that are defective. $29{,}700$ uses $\frac{6}{600}$ as the defect rate, and $27{,}000$ uses the blended rate $\frac{60}{600}$ from all the machines.`,
      },
      {
        question: r`Of $1{,}000$ diners surveyed, $250$ ordered dessert, and $100$ of those sat at a table for two. In all, $300$ of the $1{,}000$ diners sat at a table for two. The $250$ diners are representative of the $3{,}000$ diners who order dessert in a month. About how many of those $3{,}000$ diners would be expected to sit at a table for two?`,
        options: [r`$900$`, r`$1{,}200$`, r`$300$`, r`$1{,}000$`],
        correctAnswer: 1,
        explanation: r`The population is the dessert group, so use its own rate: $\frac{100}{250}(3{,}000) = 1{,}200$. The value $900$ uses the blended rate $\frac{300}{1{,}000}$ for all diners. $300$ uses $\frac{100}{1{,}000}$, and $1{,}000$ uses $\frac{100}{300}$, the share of tables for two that ordered dessert.`,
      },
      {
        question: r`A survey of $2{,}000$ workers in four cities includes $500$ workers in Riverton, $45$ of whom bike to work. In all, $120$ of the $2{,}000$ workers bike to work. The $500$ workers are representative of the $80{,}000$ workers in Riverton. About how many workers in Riverton would be expected to bike to work?`,
        options: [r`$4{,}800$`, r`$1{,}800$`, r`$30{,}000$`, r`$7{,}200$`],
        correctAnswer: 3,
        explanation: r`Use the Riverton rate alone: $\frac{45}{500}(80{,}000) = 7{,}200$. The value $4{,}800$ uses the blended rate $\frac{120}{2{,}000}$ from all four cities. $1{,}800$ uses $\frac{45}{2{,}000}$, and $30{,}000$ uses $\frac{45}{120}$, the share of cyclists who work in Riverton.`,
      },
    ],
  },
  [r`"About how many MORE from group B than from group A?" when each group gains the same number of new members and each keeps its own rate from the table.`]: {
    kind: 'calc',
    more: [
      {
        question: r`A table of $500$ fitness classes shows that $30$ of the $200$ morning classes and $36$ of the $150$ evening classes were cancelled. Next year $1{,}000$ morning classes and $1{,}000$ evening classes are planned, and each type is expected to be cancelled at the rate shown. About how many more evening classes than morning classes would be expected to be cancelled?`,
        options: [r`$12$`, r`$240$`, r`$90$`, r`$150$`],
        correctAnswer: 2,
        explanation: r`Morning: $\frac{30}{200} = 0.15$, so $150$ cancelled. Evening: $\frac{36}{150} = 0.24$, so $240$ cancelled. The difference is $90$. The value $12$ is $\frac{36 - 30}{500}(1{,}000)$, which subtracts raw counts and scales by the grand total. $240$ and $150$ are the single expected counts.`,
      },
      {
        question: r`A table shows that $50$ of the $250$ customers at Store 1 and $100$ of the $400$ customers at Store 2 used a coupon. Next month Store 1 expects $2{,}000$ customers and Store 2 expects $3{,}000$, each using coupons at the rate shown for its store. About how many more coupon users would be expected at Store 2 than at Store 1?`,
        options: [r`$350$`, r`$250$`, r`$750$`, r`$150$`],
        correctAnswer: 0,
        explanation: r`Store 1: $0.20(2{,}000) = 400$. Store 2: $0.25(3{,}000) = 750$. The difference is $350$. The value $250$ applies the difference in rates, $0.05$, to all $5{,}000$ customers, and $150$ applies it to $3{,}000$. $750$ is the Store 2 count alone.`,
      },
      {
        question: r`A table of $420$ seedlings shows that $45$ of the $300$ tomato seedlings and $30$ of the $120$ pepper seedlings failed. Next season a grower will plant $600$ of each, and each type is expected to fail at the rate shown. About how many fewer tomato seedlings than pepper seedlings would be expected to fail?`,
        options: [r`$21$`, r`$90$`, r`$150$`, r`$60$`],
        correctAnswer: 3,
        explanation: r`Tomato: $\frac{45}{300} = 0.15$, so $90$ fail. Pepper: $\frac{30}{120} = 0.25$, so $150$ fail. Tomato has $60$ fewer. The value $21$ is $\frac{45 - 30}{420}(600)$, which subtracts raw counts, scales by the grand total, and points the wrong way. $90$ and $150$ are the single expected counts.`,
      },
      {
        question: r`A table shows that $36$ of $120$ beginner students and $40$ of $80$ advanced students passed a skills test. The same number of new students will join each level, passing at the rate shown for their level, and $500$ more advanced students than beginner students are expected to pass. How many new students will join each level?`,
        options: [r`$2{,}500$`, r`$1{,}000$`, r`$1{,}667$`, r`$100$`],
        correctAnswer: 0,
        explanation: r`The rates are $\frac{36}{120} = 0.30$ and $\frac{40}{80} = 0.50$, so each new student at the advanced level adds $0.20$ to the expected gap, and $\frac{500}{0.20} = 2{,}500$. The values $1{,}000$ and $1{,}667$ divide $500$ by a single rate, $0.50$ or $0.30$. $100$ multiplies $500$ by $0.20$.`,
      },
      {
        question: r`A table of $750$ support calls shows that $400$ of the $500$ daytime calls and $150$ of the $250$ night calls were answered within a minute. Next quarter $5{,}000$ daytime calls and $5{,}000$ night calls are expected, each answered within a minute at the rate shown. About how many more daytime calls than night calls would be answered within a minute?`,
        options: [r`$1{,}667$`, r`$1{,}000$`, r`$4{,}000$`, r`$3{,}000$`],
        correctAnswer: 1,
        explanation: r`Daytime: $\frac{400}{500} = 0.80$, so $4{,}000$. Night: $\frac{150}{250} = 0.60$, so $3{,}000$. The difference is $1{,}000$. The value $1{,}667$ is $\frac{400 - 150}{750}(5{,}000)$, which subtracts raw counts and scales by the grand total. $4{,}000$ and $3{,}000$ are the single expected counts.`,
      },
      {
        question: r`A table of $400$ bus trips shows that $24$ of the $160$ Route A trips and $60$ of the $240$ Route B trips ran late. Next week each route will run $500$ trips, and each is expected to run late at the rate shown. About how many more Route B trips than Route A trips would be expected to run late?`,
        options: [r`$45$`, r`$125$`, r`$50$`, r`$75$`],
        correctAnswer: 2,
        explanation: r`Route A: $\frac{24}{160} = 0.15$, so $75$ late. Route B: $\frac{60}{240} = 0.25$, so $125$ late. The difference is $50$. The value $45$ is $\frac{60 - 24}{400}(500)$, which subtracts raw counts and scales by the grand total. $125$ and $75$ are the single expected counts.`,
      },
    ],
  },
  [r`One container is selected at random, and then one item is selected at random from that container. How do you find the probability that the item is a given type?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Shelf 1 holds $20$ books, $10$ of them mysteries. Shelf 2 holds $50$ books, $10$ of them mysteries. Shelf 3 holds $10$ books, $4$ of them mysteries. One of the three shelves is selected at random, and then one book is selected at random from that shelf. What is the probability that the book is a mystery, to the nearest thousandth?`,
        options: [r`$0.300$`, r`$0.333$`, r`$0.500$`, r`$0.367$`],
        correctAnswer: 3,
        explanation: r`Average the three within-shelf rates: $\frac{1}{3}(0.50 + 0.20 + 0.40) \approx 0.367$. The value $0.300$ is $\frac{24}{80}$, which treats all $80$ books as equally likely. $0.333$ is only the probability of choosing a particular shelf, and $0.500$ is the rate on Shelf 1 alone.`,
      },
      {
        question: r`Drawer A holds $8$ socks, $2$ of them striped. Drawer B holds $12$ socks, $9$ of them striped. One of the two drawers is selected at random, and then one sock is selected at random from that drawer. What is the probability that the sock is striped?`,
        options: [r`$0.55$`, r`$0.50$`, r`$0.75$`, r`$0.25$`],
        correctAnswer: 1,
        explanation: r`Average the two rates: $\frac{1}{2}\left(\frac{2}{8} + \frac{9}{12}\right) = \frac{1}{2}(0.25 + 0.75) = 0.50$. The value $0.55$ is $\frac{11}{20}$, which pools the socks and favors the fuller drawer. $0.75$ and $0.25$ are the rates in a single drawer.`,
      },
      {
        question: r`Bin 1 holds $20$ pens, $4$ of them red. Bin 2 holds $10$ pens. One of the two bins is selected at random, and then one pen is selected at random from that bin. The probability that the pen is red is $0.35$. How many red pens are in Bin 2?`,
        options: [r`$7$`, r`$2$`, r`$5$`, r`$3$`],
        correctAnswer: 2,
        explanation: r`The average of the two rates is $0.35$, so the rates add to $0.70$. Bin 1 has a rate of $\frac{4}{20} = 0.20$, so Bin 2 has a rate of $0.50$, which is $5$ of its $10$ pens. Pooling the pens, $\frac{4 + x}{30} = 0.35$, leads to about $7$. The value $2$ copies the Bin 1 rate, and $3$ gives rates that average only $0.25$.`,
      },
      {
        question: r`Cooler 1 holds $6$ drinks, $3$ of them lemonade. Cooler 2 holds $24$ drinks, $6$ of them lemonade. First, a cooler is selected at random and then a drink from it. How does the probability of lemonade change if one drink is instead selected at random from all $30$ drinks?`,
        options: [r`It falls from $0.375$ to $0.300$.`, r`It rises from $0.300$ to $0.375$.`, r`It stays at $0.300$ in both cases.`, r`It stays at $0.375$ in both cases.`],
        correctAnswer: 0,
        explanation: r`Cooler first: $\frac{1}{2}\left(\frac{3}{6} + \frac{6}{24}\right) = \frac{1}{2}(0.50 + 0.25) = 0.375$. One drink from all $30$: $\frac{9}{30} = 0.300$. The two set-ups agree only when the coolers hold the same number of drinks, so the statements that keep one value are wrong, and the remaining statement has the two values in the wrong order.`,
      },
      {
        question: r`Pouch 1 holds $4$ tokens, $1$ of them gold. Pouch 2 holds $8$ tokens, $6$ of them gold. Pouch 3 holds $20$ tokens, $5$ of them gold. One of the three pouches is selected at random, and then one token is selected at random from that pouch. What is the probability that the token is gold, to the nearest thousandth?`,
        options: [r`$0.375$`, r`$0.333$`, r`$0.750$`, r`$0.417$`],
        correctAnswer: 3,
        explanation: r`Average the three rates: $\frac{1}{3}(0.25 + 0.75 + 0.25) \approx 0.417$. The value $0.375$ is $\frac{12}{32}$, which pools the tokens and lets the large pouch dominate. $0.333$ is only the probability of choosing a particular pouch, and $0.750$ is the rate in Pouch 2 alone.`,
      },
      {
        question: r`Three cups each hold $10$ pencils. The numbers of sharpened pencils in the cups are $1$, $4$ and $7$. One of the three cups is selected at random, and then one pencil is selected at random from that cup. What is the probability that the pencil is sharpened?`,
        options: [r`$0.333$`, r`$0.700$`, r`$0.400$`, r`$0.133$`],
        correctAnswer: 2,
        explanation: r`Average the three rates: $\frac{1}{3}(0.10 + 0.40 + 0.70) = 0.400$. Because the cups hold the same number of pencils, pooling gives the same value, $\frac{12}{30}$. The value $0.333$ is only the probability of choosing a particular cup, $0.700$ is the rate in one cup, and $0.133$ divides the pooled value by $3$ again.`,
      },
    ],
  },
  [r`Two items are selected from the same container, the second "from the remaining" items. What is the probability that both are the same named type?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A club of $12$ members includes $5$ sophomores. One member is selected at random, and then a second member is selected at random from the remaining members. Which expression gives the probability that both are sophomores?`,
        options: [r`$\frac{5}{12} \cdot \frac{4}{11}$`, r`$\frac{5}{12} \cdot \frac{5}{12}$`, r`$\frac{5}{12} \cdot \frac{4}{12}$`, r`$\frac{5}{12} \cdot \frac{5}{11}$`],
        correctAnswer: 0,
        explanation: r`After one sophomore is selected, $4$ sophomores remain among $11$ members, so both parts of the second fraction go down by one. Squaring $\frac{5}{12}$ puts the first member back. The other two expressions lower only the numerator or only the denominator.`,
      },
      {
        question: r`A table lists $100$ jars in several crates, $30$ of them honey. Crate A holds $20$ of the jars, and $8$ of the jars in Crate A are honey. A jar is selected at random from Crate A, and then a second jar is selected at random from the remaining jars in Crate A. What is the probability that both are honey, to the nearest thousandth?`,
        options: [r`$0.160$`, r`$0.147$`, r`$0.088$`, r`$0.400$`],
        correctAnswer: 1,
        explanation: r`Use Crate A alone: $\frac{8}{20} \cdot \frac{7}{19} = \frac{56}{380} \approx 0.147$. The value $0.160$ is $\left(\frac{8}{20}\right)^{2}$, which puts the first jar back. $0.088$ is $\frac{30}{100} \cdot \frac{29}{99}$, which draws from the whole table, and $0.400$ answers for the first jar alone.`,
      },
      {
        question: r`A ring holds $9$ keys, and $3$ of them open a certain lock. One key is selected at random, and then a second is selected at random from the remaining keys. What is the probability that neither key opens the lock, to the nearest thousandth?`,
        options: [r`$0.444$`, r`$0.417$`, r`$0.083$`, r`$0.667$`],
        correctAnswer: 1,
        explanation: r`Six keys do not open the lock, so the probability is $\frac{6}{9} \cdot \frac{5}{8} = \frac{30}{72} \approx 0.417$. The value $0.444$ is $\left(\frac{6}{9}\right)^{2}$, which puts the first key back. $0.083$ is the probability that both keys open the lock, and $0.667$ answers for one key.`,
      },
      {
        question: r`A tray holds $6$ muffins, and some of them are blueberry. One muffin is selected at random, and then a second is selected at random from the remaining muffins. The probability that both are blueberry is $\frac{1}{5}$. How many blueberry muffins are on the tray?`,
        options: [r`$2$`, r`$4$`, r`$5$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`With $n$ blueberry muffins the probability is $\frac{n}{6} \cdot \frac{n - 1}{5} = \frac{n(n - 1)}{30}$, and $\frac{1}{5} = \frac{6}{30}$, so $n(n - 1) = 6$ and $n = 3$. Two blueberry muffins give $\frac{2}{30}$, four give $\frac{12}{30}$, and five give $\frac{20}{30}$.`,
      },
      {
        question: r`A playlist has $16$ songs, $4$ of them instrumental. One song is selected at random to play, and then a second is selected at random from the remaining songs. What is the probability that both are instrumental, to the nearest thousandth?`,
        options: [r`$0.050$`, r`$0.063$`, r`$0.250$`, r`$0.047$`],
        correctAnswer: 0,
        explanation: r`After one instrumental song plays, $3$ remain among $15$: $\frac{4}{16} \cdot \frac{3}{15} = \frac{12}{240} = 0.050$. The value $0.063$ is $\left(\frac{4}{16}\right)^{2}$, which allows the same song twice. $0.250$ answers for one song, and $0.047$ lowers the numerator but keeps $16$ underneath.`,
      },
      {
        question: r`A box holds $5$ bulbs, $2$ of them LED bulbs. One bulb is selected at random, and then a second is selected at random from the remaining bulbs. What is the probability that both are LED bulbs?`,
        options: [r`$0.16$`, r`$0.40$`, r`$0.10$`, r`$0.08$`],
        correctAnswer: 2,
        explanation: r`After one LED bulb is removed, $1$ remains among $4$ bulbs: $\frac{2}{5} \cdot \frac{1}{4} = 0.10$. The value $0.16$ is $\left(\frac{2}{5}\right)^{2}$, which puts the first bulb back. $0.40$ answers for one draw, and $0.08$ lowers the numerator but leaves the denominator at $5$.`,
      },
    ],
  },
}
