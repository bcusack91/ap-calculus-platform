import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-probability-two-way-tables-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A cell shows $45$ red sedans. The sedan row totals $150$, the red column totals $180$, and the table totals $600$. What three probabilities does this one cell support?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A museum sorted $500$ visitors by ticket type and by the gallery they entered first. Of the $200$ members, $90$ entered the sculpture gallery first, and $150$ visitors in all entered it first. One of the members is selected at random. What is the probability that the member entered the sculpture gallery first?`,
        options: [r`$0.45$`, r`$0.60$`, r`$0.18$`, r`$0.30$`],
        correctAnswer: 0,
        explanation: r`The pool is the $200$ members, and $90$ of them entered the sculpture gallery first: $\frac{90}{200} = 0.45$. The value $0.60$ is $\frac{90}{150}$, which divides by the sculpture total. $0.18$ is $\frac{90}{500}$, which keeps all visitors in the pool, and $0.30$ is $\frac{150}{500}$, which ignores the ticket type.`,
      },
      {
        question: r`A nursery has $800$ plants sorted by type and pot size. There are $320$ ferns, $96$ of them in small pots, and $200$ plants in all are in small pots. One of the $800$ plants is selected at random. What is the probability that it is a fern in a small pot?`,
        options: [r`$0.30$`, r`$0.12$`, r`$0.48$`, r`$0.25$`],
        correctAnswer: 1,
        explanation: r`Nothing restricts the selection, so the pool is all $800$ plants: $\frac{96}{800} = 0.12$. The value $0.30$ is $\frac{96}{320}$, the answer when one of the ferns is selected. $0.48$ is $\frac{96}{200}$, the answer when one of the small-pot plants is selected, and $0.25$ is the share of all plants in small pots.`,
      },
      {
        question: r`In a table of $600$ bus riders by route and fare type, the Route 9 row totals $150$ and the student-fare column totals $240$. If one of the Route 9 riders is selected at random, the probability that the rider paid a student fare is $0.40$. How many Route 9 riders paid a student fare?`,
        options: [r`$96$`, r`$240$`, r`$90$`, r`$60$`],
        correctAnswer: 3,
        explanation: r`The pool is the Route 9 row, so the cell is $0.40(150) = 60$. The value $96$ is $0.40(240)$, which treats the student-fare column as the pool. $240$ is $0.40(600)$, which uses the grand total, and $90$ is the number of Route 9 riders who did not pay a student fare.`,
      },
      {
        question: r`Of the $450$ campers at a camp, $90$ chose archery. Cabin group B has $108$ campers, and $27$ of them chose archery. Which selection has a probability of $0.25$?`,
        options: [r`One of the archery campers is selected; the camper is in group B.`, r`One of the $450$ campers is selected; the camper is in group B and chose archery.`, r`One of the group B campers is selected; the camper chose archery.`, r`One of the $450$ campers is selected; the camper chose archery.`],
        correctAnswer: 2,
        explanation: r`Selecting from group B gives $\frac{27}{108} = 0.25$. Selecting from the archery campers gives $\frac{27}{90} = 0.30$. Selecting from all $450$ campers gives $\frac{27}{450} = 0.06$ for a group B camper who chose archery and $\frac{90}{450} = 0.20$ for any camper who chose archery.`,
      },
      {
        question: r`A table sorts $1{,}000$ users of an app by plan and by device. The cell for free-plan tablet users is $80$, the free-plan row totals $400$, and the tablet column totals $250$. One of the tablet users is selected at random. What is the probability that the user is on the free plan?`,
        options: [r`$0.20$`, r`$0.08$`, r`$0.32$`, r`$0.25$`],
        correctAnswer: 2,
        explanation: r`The pool is the tablet column, $250$, and $80$ of those users are on the free plan: $\frac{80}{250} = 0.32$. The value $0.20$ is $\frac{80}{400}$, which divides by the free-plan row. $0.08$ divides by all $1{,}000$ users, and $0.25$ is the share of all users who use a tablet.`,
      },
      {
        question: r`A table of $300$ storage units by building and size has $45$ large units in Building 1. The Building 1 row totals $180$ and the Large column totals $75$. The probability that a randomly selected large unit is in Building 1 is how much greater than the probability that a randomly selected Building 1 unit is large?`,
        options: [r`$0.45$`, r`$0.10$`, r`$0.60$`, r`$0.35$`],
        correctAnswer: 3,
        explanation: r`From the large units: $\frac{45}{75} = 0.60$. From the Building 1 units: $\frac{45}{180} = 0.25$. The difference is $0.35$. The values $0.45$ and $0.10$ come from using $\frac{45}{300} = 0.15$ in place of one of the two probabilities, and $0.60$ stops at the first probability.`,
      },
    ],
  },
  [r`What single phrase in the stem tells you the denominator?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student wrote "out of $210$" for a probability, and $210$ is the Tuesday column total in a table of $840$ deliveries sorted by driver (rows) and day (columns). Which opening sentence matches the pool the student wrote?`,
        options: [r`One of the deliveries made by one driver is selected at random.`, r`One of the deliveries made on Tuesday is selected at random.`, r`One of the $840$ deliveries is selected at random.`, r`One of the deliveries not made on Tuesday is selected at random.`],
        correctAnswer: 1,
        explanation: r`A pool of $210$ means the selection is made from the Tuesday deliveries. Selecting from one driver would use that driver row total, selecting from the $840$ deliveries would use the grand total, and the deliveries not made on Tuesday number $840 - 210 = 630$.`,
      },
      {
        question: r`A table sorts $500$ students by dorm (rows) and meal plan (columns). A question reads: "One of the students in Dorm C is selected at random. What is the probability that the student has the full meal plan?" A student divided the number of Dorm C students with the full plan by the number of all students with the full plan. What went wrong?`,
        options: [r`The pool is Dorm C, so the Dorm C row total belongs underneath.`, r`The pool is everyone, so the grand total of $500$ belongs underneath.`, r`The pool is the full plan, so the Dorm C row total belongs on top.`, r`Nothing: the full plan is asked about, so its total belongs underneath.`],
        correctAnswer: 0,
        explanation: r`"One of the students in Dorm C" names the pool, so the denominator is the Dorm C row total. The full meal plan is the uncertain trait, which belongs in the numerator only. The grand total would be right only if the student were selected from all $500$ with nothing else known.`,
      },
    ],
  },
  [r`Why do "one of the nurses is selected: probability that the nurse works nights" and "one of the night workers is selected: probability that the worker is a nurse" give different answers?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Of the $500$ recipes on a website, $200$ are vegetarian, $100$ take under 20 minutes, and $50$ are both. One of the vegetarian recipes is selected at random. What is the probability that it takes under 20 minutes?`,
        options: [r`$0.50$`, r`$0.25$`, r`$0.10$`, r`$0.20$`],
        correctAnswer: 1,
        explanation: r`The recipe is known to be vegetarian, so the pool is $200$: $\frac{50}{200} = 0.25$. The value $0.50$ is $\frac{50}{100}$, the share of quick recipes that are vegetarian, which is the reversed question. $0.10$ divides by all $500$ recipes, and $0.20$ is the share of all recipes that take under 20 minutes.`,
      },
      {
        question: r`A survey collected $720$ responses. Of these, $240$ came from first-year students, $180$ chose "very satisfied", and $54$ came from first-year students who chose "very satisfied". Which expression gives the probability that a randomly selected "very satisfied" response came from a first-year student?`,
        options: [r`$\frac{54}{240}$`, r`$\frac{54}{720}$`, r`$\frac{54}{180}$`, r`$\frac{240}{720}$`],
        correctAnswer: 2,
        explanation: r`The response is known to be "very satisfied", so the pool is $180$ and the numerator is the $54$ in both groups. The value $\frac{54}{240}$ selects from the first-year students instead, which reverses the question. $\frac{54}{720}$ keeps every response in the pool, and $\frac{240}{720}$ ignores the rating.`,
      },
      {
        question: r`In a table of $400$ runners, $30$ runners are both under age 25 and finished in under an hour. If one of the runners under 25 is selected at random, the probability that the runner finished in under an hour is $0.25$. If one of the runners who finished in under an hour is selected at random, the probability that the runner is under 25 is $0.60$. How many runners finished in under an hour?`,
        options: [r`$120$`, r`$240$`, r`$100$`, r`$50$`],
        correctAnswer: 3,
        explanation: r`The second probability uses the under-an-hour finishers as its pool, so $\frac{30}{\text{total}} = 0.60$ and the total is $50$. The value $120$ is $\frac{30}{0.25}$, the number of runners under 25, which is the other pool. $240$ and $100$ multiply the grand total by $0.60$ and by $0.25$.`,
      },
      {
        question: r`A campus issued $600$ parking permits. Of these, $150$ are for Lot A, $200$ are monthly permits, and $90$ are monthly permits for Lot A. The probability that a randomly selected Lot A permit is monthly exceeds the probability that a randomly selected monthly permit is for Lot A by how much?`,
        options: [r`$0.15$`, r`$0.45$`, r`$0.30$`, r`$0.60$`],
        correctAnswer: 0,
        explanation: r`From the Lot A permits: $\frac{90}{150} = 0.60$. From the monthly permits: $\frac{90}{200} = 0.45$. The difference is $0.15$. The values $0.60$ and $0.45$ are the two probabilities before subtracting, and $0.30$ comes from replacing the first probability with $\frac{90}{600} = 0.15$ and subtracting it from $0.45$.`,
      },
      {
        question: r`A shop sold $250$ smoothies. Of these, $100$ were large, $40$ contained spinach, and $30$ were large smoothies that contained spinach. Which statement is true?`,
        options: [r`Of the large smoothies, $75\%$ contained spinach.`, r`Of the large smoothies, $12\%$ contained spinach.`, r`Of the spinach smoothies, $30\%$ were large.`, r`Of the spinach smoothies, $75\%$ were large.`],
        correctAnswer: 3,
        explanation: r`Among the $40$ spinach smoothies, $30$ were large: $\frac{30}{40} = 75\%$. Among the $100$ large smoothies, $\frac{30}{100} = 30\%$ contained spinach, so the two statements that swap $75\%$ and $30\%$ attach each value to the wrong pool. The value $12\%$ is $\frac{30}{250}$, which uses every smoothie as the pool.`,
      },
      {
        question: r`Of $1{,}200$ streaming accounts, $300$ are family accounts, $400$ watched a documentary last month, and $120$ are family accounts that watched a documentary. One account is selected at random from those that watched a documentary. What is the probability that it is a family account?`,
        options: [r`$0.30$`, r`$0.40$`, r`$0.10$`, r`$0.25$`],
        correctAnswer: 0,
        explanation: r`The pool is the $400$ accounts that watched a documentary: $\frac{120}{400} = 0.30$. The value $0.40$ is $\frac{120}{300}$, the share of family accounts that watched a documentary, which is the reversed question. $0.10$ divides by all $1{,}200$ accounts, and $0.25$ is the share of all accounts that are family accounts.`,
      },
    ],
  },
  [r`When IS the grand total the correct denominator?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Of $250$ kayak rentals, $100$ were half-day rentals, and $40$ of the half-day rentals were by first-time customers. A student answered $0.16$ to this question: "One of the half-day rentals is selected at random. What is the probability that it was by a first-time customer?" Which statement about the student's answer is correct?`,
        options: [r`It is correct: one rental is selected at random, so the pool is $250$.`, r`It is too low: the pool is the $100$ half-day rentals, giving $0.40$.`, r`It is too low: the pool is the $150$ other rentals, giving about $0.27$.`, r`It is too low: the $60$ repeat customers go over $100$, giving $0.60$.`],
        correctAnswer: 1,
        explanation: r`The selection is made from the half-day rentals, so the denominator is $100$ and the probability is $\frac{40}{100} = 0.40$. The student divided by the grand total, $\frac{40}{250} = 0.16$, which is right only for a selection from all rentals. The other rentals are not the pool, and $0.60$ counts the customers who were not first-time.`,
      },
      {
        question: r`A question reads: "One of the $360$ students is selected at random. What is the probability that the student is a junior who walks to school?" Which change to the question keeps $360$ as the denominator?`,
        options: [r`Adding that the student is found to be a junior`, r`Selecting from the students who walk to school`, r`Asking instead for a senior who rides the bus`, r`Selecting one of the juniors, not one of the students`],
        correctAnswer: 2,
        explanation: r`Asking about a different cell changes only the numerator, since the selection is still from all $360$ students with nothing known. Finding out that the student is a junior, or selecting one of the juniors, makes the junior total the pool. Selecting from the students who walk makes that column total the pool.`,
      },
    ],
  },
  [r`A two-way table has one blank cell.`]: {
    kind: 'calc',
    more: [
      {
        question: r`A table shows $150$ guitars in a shop by type and finish. The Acoustic row reads: Natural $12$, Sunburst blank, Black $18$, Total $50$. The Sunburst column totals $80$. One of the acoustic guitars is selected at random. What is the probability that it has a sunburst finish, to the nearest hundredth?`,
        options: [r`$0.25$`, r`$0.40$`, r`$0.13$`, r`$0.60$`],
        correctAnswer: 1,
        explanation: r`The blank is $50 - 12 - 18 = 20$. The selection is from the acoustic guitars, so here the row total is the pool: $\frac{20}{50} = 0.40$. The value $0.25$ is $\frac{20}{80}$, which divides by the Sunburst column. $0.13$ divides by all $150$ guitars, and $0.60$ is the probability of a finish other than sunburst.`,
      },
      {
        question: r`In a table of $200$ club members, the Weekday column totals $60$ and the Weekend column totals $140$. The Senior row shows $42$ under Weekday, a blank under Weekend, and a total of $120$. One of the weekend members is selected at random. Which expression gives the probability that the member is a senior?`,
        options: [r`$\frac{78}{140}$`, r`$\frac{78}{120}$`, r`$\frac{78}{200}$`, r`$\frac{42}{60}$`],
        correctAnswer: 0,
        explanation: r`The blank is $120 - 42 = 78$, and the pool is the Weekend column, $140$, so the probability is $\frac{78}{140}$. The value $\frac{78}{120}$ divides by the Senior row, which only helped find the entry. $\frac{78}{200}$ divides by everyone, and $\frac{42}{60}$ answers for the weekday members.`,
      },
      {
        question: r`In a table of $240$ seedlings, the Tray B row totals $80$. The Basil column reads: Tray A $22$, Tray B blank, Tray C $30$, Total $72$. One of the Tray B seedlings is selected at random. What is the probability that it is basil, to the nearest hundredth?`,
        options: [r`$0.28$`, r`$0.08$`, r`$0.25$`, r`$0.30$`],
        correctAnswer: 2,
        explanation: r`The blank is $72 - 22 - 30 = 20$, found from the Basil column, but the pool is the Tray B row: $\frac{20}{80} = 0.25$. The value $0.28$ is $\frac{20}{72}$, which divides by the column used to find the entry. $0.08$ divides by all $240$ seedlings, and $0.30$ is the share of all seedlings that are basil.`,
      },
      {
        question: r`The Saturday column of a table of zoo visitors reads: Adults $54$, Teens blank, Children $36$, Total $150$. One of the Saturday visitors is selected at random. What is the probability that the visitor is not an adult?`,
        options: [r`$0.36$`, r`$0.40$`, r`$0.24$`, r`$0.64$`],
        correctAnswer: 3,
        explanation: r`The blank is not needed: $1 - \frac{54}{150} = \frac{96}{150} = 0.64$. The value $0.36$ is the probability that the visitor is an adult. $0.40$ is $\frac{60}{150}$, which finds the missing entry for teens and stops there, and $0.24$ counts only the children.`,
      },
      {
        question: r`A table shows $200$ cafe orders by time of day and drink. The Evening row reads: Tea $15$, Coffee blank, Juice $9$, Total $60$. The Coffee column totals $90$. One of the evening orders is selected at random. What is the probability that it was coffee?`,
        options: [r`$0.40$`, r`$0.25$`, r`$0.18$`, r`$0.60$`],
        correctAnswer: 3,
        explanation: r`The blank is $60 - 15 - 9 = 36$, and the pool is the Evening row, so the probability is $\frac{36}{60} = 0.60$. The value $0.40$ is $\frac{36}{90}$, which divides by the Coffee column. $0.25$ is the probability of tea, $\frac{15}{60}$, and $0.18$ divides the entry by all $200$ orders.`,
      },
      {
        question: r`A table sorts toy blocks by shape and color. The Cube row reads: Red $14$, Blue $26$, Green blank, Total $70$. The Green column reads: Cubes blank, Cylinders $45$, Prisms $15$. One of the green blocks is selected at random. What is the probability that it is a cube, to the nearest hundredth?`,
        options: [r`$0.43$`, r`$0.50$`, r`$0.33$`, r`$0.67$`],
        correctAnswer: 2,
        explanation: r`The blank is $70 - 14 - 26 = 30$, so the Green column totals $30 + 45 + 15 = 90$ and the probability is $\frac{30}{90} \approx 0.33$. The value $0.43$ is $\frac{30}{70}$, which divides by the Cube row. $0.50$ is the probability of a cylinder, and $0.67$ is the probability that the green block is not a cube.`,
      },
    ],
  },
  [r`"Which group is most likely to prefer a window seat?" versus "which group has the most people who prefer a window seat?"`]: {
    kind: 'calc',
    more: [
      {
        question: r`A bakery sold $200$ loaves on Friday, $50$ of them rye; $120$ loaves on Saturday, $36$ of them rye; and $80$ loaves on Sunday, $28$ of them rye. For each day, one loaf sold that day is selected at random. For which day is the probability of rye the greatest, and what is that probability?`,
        options: [r`Sunday, $0.35$`, r`Friday, $0.44$`, r`Sunday, $0.25$`, r`Friday, $0.25$`],
        correctAnswer: 0,
        explanation: r`Each day uses its own total: Friday $\frac{50}{200} = 0.25$, Saturday $\frac{36}{120} = 0.30$, Sunday $\frac{28}{80} = 0.35$. "Friday, $0.44$" takes the largest count over the $114$ rye loaves, and "Sunday, $0.25$" names the right day with that same shared denominator. "Friday, $0.25$" is a correct value for the day with the lowest probability.`,
      },
      {
        question: r`A salon has $80$ morning bookings, $20$ of them by new clients, and $50$ evening bookings, $15$ of them by new clients. One morning booking and one evening booking are selected at random. The greater of the two probabilities that the booking is by a new client exceeds the smaller by how much?`,
        options: [r`$0.14$`, r`$0.05$`, r`$0.04$`, r`$0.30$`],
        correctAnswer: 1,
        explanation: r`Morning: $\frac{20}{80} = 0.25$. Evening: $\frac{15}{50} = 0.30$. The difference is $0.05$, with evening greater. The value $0.14$ divides both counts by the $35$ new clients, and $0.04$ divides both by all $130$ bookings. $0.30$ is the evening probability alone.`,
      },
      {
        question: r`Group P has $240$ members, and $60$ of them volunteer. Group Q has $90$ members. One member of each group is selected at random. What is the least number of volunteers Group Q can have if its member is more likely to be a volunteer than the member from Group P?`,
        options: [r`$22$`, r`$61$`, r`$23$`, r`$60$`],
        correctAnswer: 2,
        explanation: r`Group P has a rate of $\frac{60}{240} = 0.25$, and $0.25(90) = 22.5$, so Group Q needs at least $23$ volunteers. With $22$ the rate is about $0.244$, which is still lower. The values $61$ and $60$ compare raw counts and ignore that Group Q is much smaller.`,
      },
      {
        question: r`A shop sold $120$ trail maps, $30$ of them waterproof, and $400$ guidebooks, $80$ of them waterproof. One map and one guidebook are selected at random. Which pair of probabilities that the item is waterproof is correct?`,
        options: [r`Map $0.25$ and guidebook $0.20$`, r`Map $0.27$ and guidebook $0.73$`, r`Map $0.06$ and guidebook $0.15$`, r`Map $0.20$ and guidebook $0.25$`],
        correctAnswer: 0,
        explanation: r`Each item uses its own total: map $\frac{30}{120} = 0.25$ and guidebook $\frac{80}{400} = 0.20$. The pair $0.27$ and $0.73$ divides both counts by the $110$ waterproof items, and the pair $0.06$ and $0.15$ divides both by all $520$ items. Map $0.20$ and guidebook $0.25$ has the two correct values attached to the wrong items.`,
      },
      {
        question: r`Orchard 1 has $500$ trees, $100$ of them pear trees. Orchard 2 has $200$ trees, $50$ of them pear trees. Orchard 3 has $100$ trees, $30$ of them pear trees. For each orchard, one of its trees is selected at random. Which list orders the orchards from least to greatest probability that the tree is a pear tree?`,
        options: [r`Orchard 3, Orchard 2, Orchard 1`, r`Orchard 1, Orchard 2, Orchard 3`, r`Orchard 2, Orchard 1, Orchard 3`, r`Orchard 1, Orchard 3, Orchard 2`],
        correctAnswer: 1,
        explanation: r`The probabilities are $\frac{100}{500} = 0.20$, $\frac{50}{200} = 0.25$ and $\frac{30}{100} = 0.30$, so the order is Orchard 1, Orchard 2, Orchard 3. The reversed list orders the raw counts $30$, $50$, $100$, which is what dividing by one shared total would also give. The other two lists misplace one rate.`,
      },
      {
        question: r`A school has $250$ day students, $100$ of whom play a sport, and $50$ boarding students, $30$ of whom play a sport. One day student and one boarding student are selected at random. What is the probability for the student who is more likely to play a sport?`,
        options: [r`$0.40$`, r`$0.77$`, r`$0.10$`, r`$0.60$`],
        correctAnswer: 3,
        explanation: r`Day: $\frac{100}{250} = 0.40$. Boarding: $\frac{30}{50} = 0.60$, so the boarding student is more likely, at $0.60$. The value $0.40$ picks the day student because $100$ is the larger count. $0.77$ is $\frac{100}{130}$, which divides by all students who play a sport, and $0.10$ is $\frac{30}{300}$.`,
      },
    ],
  },
  [r`The selection is from "those who did NOT choose the morning session", a group printed nowhere in the table.`]: {
    kind: 'calc',
    more: [
      {
        question: r`A table sorts $600$ hotel bookings by room type (rows) and season (columns). The Winter column totals $200$. The Suite row totals $90$, and $10$ of the suite bookings are in winter. One of the bookings that is not in winter is selected at random. What is the probability that it is for a suite?`,
        options: [r`$0.89$`, r`$0.20$`, r`$0.13$`, r`$0.15$`],
        correctAnswer: 1,
        explanation: r`The pool is $600 - 200 = 400$ bookings, and the suites in it number $90 - 10 = 80$, so the probability is $\frac{80}{400} = 0.20$. The value $0.89$ is $\frac{80}{90}$, which divides by the Suite row total. $0.13$ is $\frac{80}{600}$, which leaves the winter bookings in the pool, and $0.15$ is the share of all bookings that are suites.`,
      },
      {
        question: r`A table sorts $500$ survey forms by neighborhood (rows) and answer (columns). The "No answer" column totals $80$. The Eastside row totals $140$, and $20$ of the Eastside forms have no answer. One of the forms that has an answer is selected at random. Which expression gives the probability that it is from Eastside?`,
        options: [r`$\frac{120}{140}$`, r`$\frac{120}{500}$`, r`$\frac{120}{420}$`, r`$\frac{140}{420}$`],
        correctAnswer: 2,
        explanation: r`The pool is $500 - 80 = 420$ forms, and the Eastside forms in it number $140 - 20 = 120$. The value $\frac{120}{140}$ divides by the Eastside row total, and $\frac{120}{500}$ leaves the unanswered forms in the pool. $\frac{140}{420}$ builds the pool correctly and then forgets to remove the $20$ unanswered Eastside forms from the numerator.`,
      },
      {
        question: r`A table sorts $800$ photos by camera (rows) and result (columns). The Camera A row totals $300$. The Blurry column totals $100$, and $40$ of the blurry photos came from Camera A. One of the photos not taken with Camera A is selected at random. What is the probability that it is blurry?`,
        options: [r`$0.12$`, r`$0.60$`, r`$0.08$`, r`$0.20$`],
        correctAnswer: 0,
        explanation: r`The pool is $800 - 300 = 500$ photos, and the blurry photos in it number $100 - 40 = 60$, so the probability is $\frac{60}{500} = 0.12$. The value $0.60$ is $\frac{60}{100}$, which divides by the Blurry column total. $0.08$ leaves the Camera A photos in the pool, and $0.20$ puts all $100$ blurry photos over the new pool.`,
      },
      {
        question: r`A table sorts $360$ theater seats by section and status. The Balcony row totals $120$. If one of the seats that is not in the balcony is selected at random, the probability that it is reserved is $0.75$. How many seats outside the balcony are reserved?`,
        options: [r`$270$`, r`$90$`, r`$60$`, r`$180$`],
        correctAnswer: 3,
        explanation: r`The pool is $360 - 120 = 240$ seats, so the reserved seats in it number $0.75(240) = 180$. The value $270$ is $0.75(360)$, which keeps the balcony in the pool. $90$ is $0.75(120)$, which uses the balcony itself as the pool, and $60$ is the number of seats outside the balcony that are not reserved.`,
      },
      {
        question: r`A table sorts $1{,}000$ trees by species (rows) and health (columns). The Diseased column totals $200$. The Elm row totals $250$, and $100$ of the elms are diseased. One of the trees that is not diseased is selected at random. What is the probability that it is an elm, to the nearest hundredth?`,
        options: [r`$0.19$`, r`$0.60$`, r`$0.15$`, r`$0.31$`],
        correctAnswer: 0,
        explanation: r`The pool is $1{,}000 - 200 = 800$ trees, and the elms in it number $250 - 100 = 150$, so the probability is $\frac{150}{800} \approx 0.19$. The value $0.60$ is $\frac{150}{250}$, which divides by the Elm row total. $0.15$ leaves the diseased trees in the pool, and $0.31$ puts all $250$ elms over the new pool.`,
      },
      {
        question: r`A table sorts $450$ lunch orders by customer type (rows) and item (columns). The Soup column totals $150$. The Student row reads: Soup $40$, Salad $50$, Sandwich $90$. One of the orders that was not soup is selected at random. What is the probability that it was placed by a student, to the nearest hundredth?`,
        options: [r`$0.78$`, r`$0.31$`, r`$0.60$`, r`$0.47$`],
        correctAnswer: 3,
        explanation: r`The pool is $450 - 150 = 300$ orders, and the student orders in it number $50 + 90 = 140$, so the probability is $\frac{140}{300} \approx 0.47$. The value $0.78$ is $\frac{140}{180}$, which divides by the Student row total. $0.31$ leaves the soup orders in the pool, and $0.60$ puts all $180$ student orders over the new pool.`,
      },
    ],
  },
  [r`One person is selected from everyone in a two-way table. What is the probability that the person is a sophomore OR chose art?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A table sorts $500$ cars on a lot by color and body style. The Blue row totals $120$, the Hatchback column totals $150$, and $30$ cars are blue hatchbacks. One of the $500$ cars is selected at random. What is the probability that it is blue or a hatchback?`,
        options: [r`$0.54$`, r`$0.06$`, r`$0.48$`, r`$0.42$`],
        correctAnswer: 2,
        explanation: r`The count is $120 + 150 - 30 = 240$, so the probability is $\frac{240}{500} = 0.48$. The value $0.54$ is $\frac{270}{500}$, which counts the blue hatchbacks twice. $0.06$ is the probability of a blue hatchback, and $0.42$ subtracts the shared cell twice, which leaves out the blue hatchbacks altogether.`,
      },
      {
        question: r`A table sorts $300$ books by genre and binding. The Fiction row totals $180$, the Hardcover column totals $90$, and $60$ books are fiction hardcovers. One of the $300$ books is selected at random. Which expression gives the probability that it is fiction or a hardcover?`,
        options: [r`$\frac{270}{300}$`, r`$\frac{210}{300}$`, r`$\frac{60}{300}$`, r`$\frac{150}{300}$`],
        correctAnswer: 1,
        explanation: r`The count is $180 + 90 - 60 = 210$. The value $\frac{270}{300}$ adds the row and column totals and counts the $60$ fiction hardcovers twice. $\frac{60}{300}$ is the probability of both traits, and $\frac{150}{300}$ subtracts the shared cell twice.`,
      },
      {
        question: r`In a table of $400$ pool members, the Senior row totals $150$ and the Lap Swim column totals $130$. The probability that a randomly selected member is a senior or swims laps is $0.60$. How many seniors swim laps?`,
        options: [r`$280$`, r`$240$`, r`$20$`, r`$40$`],
        correctAnswer: 3,
        explanation: r`A probability of $0.60$ means $240$ members are seniors or swim laps. Since $150 + 130 - x = 240$, the shared cell is $x = 40$. The value $280$ is the two totals added with nothing removed, $240$ is the size of the "or" group, and $20$ halves the overlap as if it had to be subtracted twice.`,
      },
      {
        question: r`A table sorts $250$ apartments by number of bedrooms and by features. The Two-bedroom row totals $100$, the Balcony column totals $90$, and $40$ apartments are two-bedroom apartments with a balcony. One of the $250$ apartments is selected at random. What is the probability that it is neither a two-bedroom apartment nor one with a balcony?`,
        options: [r`$0.60$`, r`$0.24$`, r`$0.40$`, r`$0.16$`],
        correctAnswer: 2,
        explanation: r`Two-bedroom or balcony: $100 + 90 - 40 = 150$, so neither is $250 - 150 = 100$ and the probability is $\frac{100}{250} = 0.40$. The value $0.60$ is the probability of the "or" group itself. $0.24$ comes from counting the shared cell twice ($190$ in the "or" group), and $0.16$ is the probability of both.`,
      },
      {
        question: r`A table sorts $600$ plants by type and by whether they flower. The Succulent row totals $210$, the Flowering column totals $240$, and $90$ plants are flowering succulents. One of the $600$ plants is selected at random. What is the probability that it is a succulent or a flowering plant?`,
        options: [r`$0.60$`, r`$0.75$`, r`$0.15$`, r`$0.45$`],
        correctAnswer: 0,
        explanation: r`The count is $210 + 240 - 90 = 360$, so the probability is $\frac{360}{600} = 0.60$. The value $0.75$ is $\frac{450}{600}$, which counts the flowering succulents twice. $0.15$ is the probability of both traits, and $0.45$ subtracts the shared cell twice.`,
      },
      {
        question: r`A table sorts $800$ festival ticket holders by ticket level and day. The VIP row totals $100$, the Sunday column totals $300$, and $25$ ticket holders are VIP ticket holders attending on Sunday. How many ticket holders are VIP ticket holders or attend on Sunday?`,
        options: [r`$400$`, r`$375$`, r`$350$`, r`$425$`],
        correctAnswer: 1,
        explanation: r`Add the two totals and subtract the shared cell once: $100 + 300 - 25 = 375$. The value $400$ skips the subtraction and counts the $25$ shared ticket holders twice. $350$ subtracts the shared cell twice, and $425$ adds it.`,
      },
    ],
  },
  [r`A choice claims that two groups have the SAME probability, for example because their counts match or their totals match.`]: {
    kind: 'concept',
    more: [
      {
        question: r`Two buses each carry $40$ riders. On Bus A, $10$ riders have a monthly pass. On Bus B, $16$ riders have a monthly pass. One rider is selected at random from each bus. Which statement is true?`,
        options: [r`The riders are equally likely to have a pass, since each bus carries $40$.`, r`The Bus B rider is more likely to have a pass, $0.40$ against $0.25$.`, r`The Bus B rider is more likely to have a pass, $0.62$ against $0.38$.`, r`The Bus A rider is more likely to have a pass, $0.40$ against $0.25$.`],
        correctAnswer: 1,
        explanation: r`Bus A: $\frac{10}{40} = 0.25$. Bus B: $\frac{16}{40} = 0.40$. Equal totals do not make the probabilities equal, because the counts differ. The pair $0.62$ and $0.38$ divides both counts by the $26$ pass holders, and giving Bus A the $0.40$ attaches the two correct values to the wrong buses.`,
      },
      {
        question: r`Group 1 has $150$ members, $45$ of whom are left-handed. Group 2 has $60$ members, $18$ of whom are left-handed. One member is selected at random from each group. Which statement about the probability that each is left-handed is true?`,
        options: [r`Group 1 is more likely, since $45$ is greater than $18$.`, r`Group 1 is more likely, about $0.71$ against about $0.29$.`, r`They are equally likely, $0.30$ against $0.30$.`, r`Group 2 is more likely, since $60$ is less than $150$.`],
        correctAnswer: 2,
        explanation: r`Dividing each count by its own total gives $\frac{45}{150} = 0.30$ and $\frac{18}{60} = 0.30$, so here the claim of equal probabilities passes the test. Comparing $45$ with $18$ ranks raw counts, and $0.71$ against $0.29$ divides both counts by the $63$ left-handed members. A smaller group does not by itself mean a higher rate.`,
      },
    ],
  },
  [r`"One parcel is selected at random from all $500$ parcels and is found to be fragile." What is the pool for the probability that follows?`]: {
    kind: 'calc',
    more: [
      {
        question: r`One of the $800$ items in a store catalog is selected at random and is found to be a kitchen item. The catalog has $320$ kitchen items, $80$ of which are on sale, and $160$ items in all are on sale. What is the probability that the selected item is on sale?`,
        options: [r`$0.10$`, r`$0.50$`, r`$0.20$`, r`$0.25$`],
        correctAnswer: 3,
        explanation: r`The item is known to be a kitchen item, so the pool is $320$: $\frac{80}{320} = 0.25$. The value $0.10$ is $\frac{80}{800}$, which keeps the whole catalog as the pool. $0.50$ is $\frac{80}{160}$, the share of sale items that are kitchen items, and $0.20$ is the share of the whole catalog that is on sale.`,
      },
      {
        question: r`One survey card is selected at random from all $450$ cards and is found to be from a weekend visitor. There are $180$ cards from weekend visitors, $63$ of which rate the exhibit "excellent", and $150$ cards in all rate it "excellent". Which expression gives the probability that the selected card rates the exhibit "excellent"?`,
        options: [r`$\frac{63}{180}$`, r`$\frac{63}{450}$`, r`$\frac{63}{150}$`, r`$\frac{150}{450}$`],
        correctAnswer: 0,
        explanation: r`"Is found to be from a weekend visitor" shrinks the pool to $180$ cards, $63$ of which say "excellent". The value $\frac{63}{450}$ keeps all the cards in the pool. $\frac{63}{150}$ is the reversed conditional, and $\frac{150}{450}$ ignores what was found out about the visitor.`,
      },
      {
        question: r`A table sorts $1{,}000$ batteries by brand (rows) and test result (columns). One battery is selected at random from all $1{,}000$ and is found to have failed the test. In all, $50$ batteries failed, and $20$ of those are Brand X. The Brand X row totals $250$. What is the probability that the selected battery is Brand X?`,
        options: [r`$0.08$`, r`$0.02$`, r`$0.40$`, r`$0.25$`],
        correctAnswer: 2,
        explanation: r`The known fact is the failed test, so the pool is the $50$ failed batteries: $\frac{20}{50} = 0.40$. The value $0.08$ is $\frac{20}{250}$, the share of Brand X batteries that failed, which is the reversed conditional. $0.02$ divides by all $1{,}000$ batteries, and $0.25$ is the share of all batteries that are Brand X.`,
      },
      {
        question: r`One of the $900$ seeds in a trial is selected at random and is found to be a sunflower seed. The probability that it sprouted is $0.80$. The trial has $300$ sunflower seeds. How many sunflower seeds sprouted?`,
        options: [r`$720$`, r`$60$`, r`$375$`, r`$240$`],
        correctAnswer: 3,
        explanation: r`The probability is taken over the sunflower seeds only, so the count is $0.80(300) = 240$. The value $720$ is $0.80(900)$, which treats all the seeds as the pool. $60$ is the number of sunflower seeds that did not sprout, and $375$ divides $300$ by $0.80$.`,
      },
      {
        question: r`One of the $200$ dishes on a menu is selected at random and is found to be vegetarian. The menu has $80$ vegetarian dishes, and $28$ of them contain nuts. What is the probability that the selected dish does not contain nuts?`,
        options: [r`$0.65$`, r`$0.35$`, r`$0.26$`, r`$0.14$`],
        correctAnswer: 0,
        explanation: r`The pool is the $80$ vegetarian dishes, and $80 - 28 = 52$ of them have no nuts: $\frac{52}{80} = 0.65$. The value $0.35$ drops the word "not". $0.26$ is $\frac{52}{200}$ and $0.14$ is $\frac{28}{200}$, which both ignore that the dish is known to be vegetarian.`,
      },
      {
        question: r`A shop has $400$ phones. Of these, $100$ are refurbished, $120$ have a large screen, and $30$ are refurbished phones with a large screen. Suppose one phone is selected at random from all $400$ and is found to be refurbished. The probability that it has a large screen is how much greater than the probability that a phone selected at random from all $400$ is a refurbished phone with a large screen?`,
        options: [r`$0.300$`, r`$0.225$`, r`$0.075$`, r`$0.050$`],
        correctAnswer: 1,
        explanation: r`With the phone known to be refurbished, the pool is $100$: $\frac{30}{100} = 0.30$. With nothing known, the pool is $400$: $\frac{30}{400} = 0.075$. The difference is $0.225$. The values $0.300$ and $0.075$ are the two probabilities before subtracting, and $0.050$ compares $0.30$ with the reversed conditional $\frac{30}{120} = 0.25$.`,
      },
    ],
  },
}
