import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-probability-two-way-tables-advanced`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`A cell shows $45$ red sedans. The sedan row totals $150$, the red column totals $180$, and the table totals $600$. What three probabilities does this one cell support?`]: {
    question: r`A cafe logged $400$ orders by drink size and type of milk. Of the $160$ large drinks, $48$ used oat milk, and $120$ orders in all used oat milk. One of the orders that used oat milk is selected at random. What is the probability that it was a large drink?`,
    options: [r`$\frac{48}{120}$`, r`$\frac{48}{160}$`, r`$\frac{48}{400}$`, r`$\frac{120}{400}$`],
    correctAnswer: 0,
    explanation: r`The selection is made from the oat milk orders, so the pool is $120$, and $48$ of them were large: $\frac{48}{120}$. The value $\frac{48}{160}$ divides by the large drinks, which answers the reversed question. $\frac{48}{400}$ keeps every order in the pool, and $\frac{120}{400}$ is only the share of all orders that used oat milk.`,
  },
  [r`What single phrase in the stem tells you the denominator?`]: {
    question: r`A table sorts $900$ houseplants by light need (rows) and by watering schedule (columns). Which opening sentence makes a column total the denominator?`,
    options: [r`One of the low-light plants is selected at random.`, r`One of the plants watered weekly is selected at random.`, r`One of the $900$ plants is selected at random.`, r`One of the bright-light plants is selected at random.`],
    correctAnswer: 1,
    explanation: r`The words after "one of the" name the pool. Plants watered weekly are a watering-schedule group, which is a column, so that column total is the denominator. The low-light and bright-light plants are rows, and selecting from the $900$ plants makes the grand total the denominator.`,
  },
  [r`Why do "one of the nurses is selected: probability that the nurse works nights" and "one of the night workers is selected: probability that the worker is a nurse" give different answers?`]: {
    question: r`A school has $300$ laptops. Of these, $120$ are in the science wing, $80$ need a new battery, and $36$ are science-wing laptops that need a new battery. One of the laptops that needs a new battery is selected at random. What is the probability that it is in the science wing?`,
    options: [r`$0.30$`, r`$0.12$`, r`$0.45$`, r`$0.40$`],
    correctAnswer: 2,
    explanation: r`Needing a new battery is the known trait, so the pool is $80$: $\frac{36}{80} = 0.45$. The value $0.30$ is $\frac{36}{120}$, the reversed question (the share of science-wing laptops that need a battery). $0.12$ divides by all $300$ laptops, and $0.40$ is the share of all laptops in the science wing.`,
  },
  [r`When IS the grand total the correct denominator?`]: {
    question: r`A table sorts $480$ paintings by medium (rows) and century (columns). For which question is $480$ the denominator?`,
    options: [r`One of the oil paintings is selected at random. What is the probability that it is from the 1800s?`, r`One painting is selected at random and is found to be an oil painting. What is the probability that it is from the 1800s?`, r`One of the paintings from the 1800s is selected at random. What is the probability that it is an oil painting?`, r`One of the paintings is selected at random. What is the probability that it is an oil painting from the 1800s?`],
    correctAnswer: 3,
    explanation: r`The grand total is the denominator only when the selection is from every painting and nothing is learned about the result. Selecting one of the oil paintings, or finding out that the painting is an oil painting, shrinks the pool to the oil row. Selecting from the 1800s shrinks it to that column.`,
  },
  [r`A two-way table has one blank cell.`]: {
    question: r`A table shows $300$ smoothie orders by size and flavor. The Medium row reads: Berry $28$, Mango blank, Citrus $32$, Total $100$. The Mango column totals $125$. One of the mango orders is selected at random. What is the probability that it was a medium, to the nearest hundredth?`,
    options: [r`$0.40$`, r`$0.32$`, r`$0.13$`, r`$0.68$`],
    correctAnswer: 1,
    explanation: r`The blank is $100 - 28 - 32 = 40$. The pool is the Mango column, $125$, so the probability is $\frac{40}{125} = 0.32$. The value $0.40$ is $\frac{40}{100}$, which divides by the row used to find the entry. $0.13$ divides by all $300$ orders, and $0.68$ is the probability that the mango order was not a medium.`,
  },
  [r`"Which group is most likely to prefer a window seat?" versus "which group has the most people who prefer a window seat?"`]: {
    question: r`At a school, $90$ of the $300$ ninth graders and $60$ of the $150$ tenth graders are in a club. One ninth grader and one tenth grader are selected at random. Which statement is true?`,
    options: [r`The tenth grader is more likely to be in a club, $0.40$ against $0.30$.`, r`The ninth grader is more likely to be in a club, $0.60$ against $0.40$.`, r`The ninth grader is more likely to be in a club, $0.20$ against $0.13$.`, r`The two students are equally likely to be in a club, $0.33$ against $0.33$.`],
    correctAnswer: 0,
    explanation: r`Each student comes from their own grade, so each count goes over its own total: $\frac{90}{300} = 0.30$ and $\frac{60}{150} = 0.40$. The pair $0.60$ and $0.40$ divides both counts by the $150$ club members, and the pair $0.20$ and $0.13$ divides both by all $450$ students. Both only rank the raw counts. The value $0.33$ is $\frac{150}{450}$, the share of all students in a club, which is the rate for neither grade.`,
  },
  [r`The selection is from "those who did NOT choose the morning session", a group printed nowhere in the table.`]: {
    question: r`A table sorts $400$ course enrollments by department (rows) and format (columns). The Online column totals $150$. The History row totals $160$, and $70$ of the history enrollments are online. One of the enrollments that is not online is selected at random. What is the probability that it is in history?`,
    options: [r`$0.56$`, r`$0.23$`, r`$0.36$`, r`$0.40$`],
    correctAnswer: 2,
    explanation: r`The pool is $400 - 150 = 250$ enrollments, and the history enrollments in it number $160 - 70 = 90$, so the probability is $\frac{90}{250} = 0.36$. The value $0.56$ is $\frac{90}{160}$, which divides by the printed History row total. $0.23$ leaves the online enrollments in the pool, and $0.40$ is the share of all enrollments in history.`,
  },
  [r`One person is selected from everyone in a two-way table. What is the probability that the person is a sophomore OR chose art?`]: {
    question: r`A two-way table of the $200$ students in a grade has a Band row that totals $80$ and a Soccer column that totals $50$. The cell they share is $20$. One of the $200$ students is selected at random. What is the probability that the student is in band or plays soccer?`,
    options: [r`$0.65$`, r`$0.10$`, r`$0.45$`, r`$0.55$`],
    correctAnswer: 3,
    explanation: r`Add the two totals and subtract the shared cell once: $80 + 50 - 20 = 110$, and $\frac{110}{200} = 0.55$. The value $0.65$ adds the row and the column without subtracting, so the $20$ students in both are counted twice. $0.10$ is the probability of both, and $0.45$ is the probability of neither.`,
  },
  [r`A choice claims that two groups have the SAME probability, for example because their counts match or their totals match.`]: {
    question: r`A shop sold $120$ hats, $30$ of them red, and $80$ scarves, $30$ of them red. One hat and one scarf are selected at random. A choice states that the two items are equally likely to be red because $30$ of each were red. Which evaluation is right?`,
    options: [r`False: the scarf is more likely, $0.375$ against $0.25$.`, r`True: each probability is $0.50$, since $30$ of $60$ red items.`, r`True: each probability is $0.15$, since $30$ of $200$ items.`, r`False: the hat is more likely, $0.60$ against $0.40$.`],
    correctAnswer: 0,
    explanation: r`Each item uses its own total: hat $\frac{30}{120} = 0.25$ and scarf $\frac{30}{80} = 0.375$, so equal counts do not give equal probabilities here. The values $0.50$ and $0.15$ divide both counts by one shared total, the red items or all items. The pair $0.60$ and $0.40$ compares the group sizes, not the red counts.`,
  },
  [r`"One parcel is selected at random from all $500$ parcels and is found to be fragile." What is the pool for the probability that follows?`]: {
    question: r`Of the $600$ entrants in a race, $240$ are first-time runners, and $84$ of the first-time runners are over age 40. In all, $280$ entrants are over 40. One entrant is selected at random from all $600$ and is found to be a first-time runner. What is the probability that the entrant is over 40?`,
    options: [r`$0.14$`, r`$0.30$`, r`$0.47$`, r`$0.35$`],
    correctAnswer: 3,
    explanation: r`Once the entrant is known to be a first-time runner, the pool is $240$: $\frac{84}{240} = 0.35$. The value $0.14$ is $\frac{84}{600}$, which ignores what was found out. $0.30$ is $\frac{84}{280}$, the reversed conditional, and $0.47$ is the share of all entrants who are over 40.`,
  },
  [r`The choices are unreduced fractions such as $\frac{42}{120}$, $\frac{42}{150}$, $\frac{42}{600}$ and $\frac{150}{600}$. What is the fast route?`]: {
    question: r`A table sorts $600$ orders by store (rows) and payment type (columns). The Store B row totals $200$, the Cash column totals $160$, and $56$ Store B orders were paid in cash. One of the cash orders is selected at random, and the question asks for the probability that it came from Store B. Reading only the denominators, which choice fits?`,
    options: [r`$\frac{56}{200}$`, r`$\frac{56}{600}$`, r`$\frac{56}{160}$`, r`$\frac{160}{600}$`],
    correctAnswer: 2,
    explanation: r`The selection is from the cash orders, so the denominator must be the Cash column total, $160$. A denominator of $200$ assumes the selection is from Store B, which is the reversed question. A denominator of $600$ assumes a selection from every order, whatever the numerator is.`,
  },
  [r`"One of the evening shoppers is selected. What is the probability that the shopper did NOT pay by card?" Where does the "not" act?`]: {
    question: r`The Weekend row of a table of $500$ museum visits totals $200$, and $130$ of the weekend visitors bought a guided tour. In all, $250$ visitors bought a tour. One of the weekend visitors is selected at random. What is the probability that the visitor did not buy a tour?`,
    options: [r`$0.65$`, r`$0.35$`, r`$0.28$`, r`$0.14$`],
    correctAnswer: 1,
    explanation: r`The pool stays at the $200$ weekend visitors, and $200 - 130 = 70$ of them did not buy a tour: $\frac{70}{200} = 0.35$. The value $0.65$ drops the word "not". $0.28$ is $\frac{70}{250}$, which divides by everyone who did not buy a tour, and $0.14$ divides by all $500$ visits.`,
  },
  [r`"One of the orders placed by phone OR online is selected." How do you build the pool and the numerator?`]: {
    question: r`A table sorts $500$ club members by level and age band. The Bronze row totals $120$, with $30$ members under 18. The Silver row totals $180$, with $60$ members under 18. The Under 18 column totals $150$. One of the members at the Bronze or Silver level is selected at random. What is the probability that the member is under 18?`,
    options: [r`$0.60$`, r`$0.18$`, r`$0.30$`, r`$0.33$`],
    correctAnswer: 2,
    explanation: r`The pool is $120 + 180 = 300$ members, and the same two rows hold $30 + 60 = 90$ members under 18, so the probability is $\frac{90}{300} = 0.30$. The value $0.60$ is $\frac{90}{150}$, which divides by the Under 18 column, and $0.18$ divides by all $500$ members. $0.33$ is the Silver rate alone.`,
  },
  [r`"Not" on both sides: one of the people NOT in group X is selected, and the question asks the probability that the person is NOT type Y. What is the fast count?`]: {
    question: r`A table sorts $500$ runners by club (rows) and shoe type (columns). The North club row totals $200$. The Trail column totals $100$, and $40$ of the runners in trail shoes are in the North club. One of the runners who is not in the North club is selected at random. What is the probability that the runner does not wear trail shoes?`,
    options: [r`$0.20$`, r`$0.60$`, r`$0.48$`, r`$0.80$`],
    correctAnswer: 3,
    explanation: r`The pool is $500 - 200 = 300$ runners. It holds $100 - 40 = 60$ runners in trail shoes, so $300 - 60 = 240$ are not, and $\frac{240}{300} = 0.80$. The value $0.20$ answers for the trail shoes. $0.60$ is $\frac{240}{400}$, which divides by everyone not in trail shoes, and $0.48$ divides by all $500$ runners.`,
  },
  [r`"The probability for the first group is how many times the probability for the second group?"`]: {
    question: r`In a table, $63$ of the $140$ day-shift workers and $30$ of the $200$ night-shift workers take the bus to work. One day-shift worker and one night-shift worker are selected at random. The probability that the day-shift worker takes the bus is how many times the probability that the night-shift worker does?`,
    options: [r`$3.0$`, r`$2.1$`, r`$0.33$`, r`$0.30$`],
    correctAnswer: 0,
    explanation: r`Day shift: $\frac{63}{140} = 0.45$. Night shift: $\frac{30}{200} = 0.15$. The ratio is $\frac{0.45}{0.15} = 3.0$. The value $2.1$ is $\frac{63}{30}$, the ratio of the raw counts, which ignores the group sizes. $0.33$ is the ratio upside down, and $0.30$ is the difference of the two probabilities.`,
  },
  [r`A sample table is representative of a whole population. The question asks how many in the population have BOTH a row trait and a column trait.`]: {
    question: r`A sample of $500$ shoppers was sorted by age band and payment method. In the sample, $45$ shoppers are under 30 and pay by phone. The Under 30 row totals $200$ and the Phone column totals $150$. The sample is representative of the $20{,}000$ shoppers who visit the mall each week. About how many weekly shoppers would be expected to be under 30 and pay by phone?`,
    options: [r`$8{,}000$`, r`$1{,}800$`, r`$6{,}000$`, r`$4{,}500$`],
    correctAnswer: 1,
    explanation: r`Both traits together are one cell over the grand total: $\frac{45}{500}(20{,}000) = 1{,}800$. The value $8{,}000$ scales the whole Under 30 row, and $6{,}000$ scales the whole Phone column. $4{,}500$ uses $\frac{45}{200}$, a rate inside one row, on the whole population.`,
  },
  [r`Only ONE row of a sample is representative of a larger group: "the $150$ East customers surveyed represent the $9{,}000$ customers in East." Which rate do you scale?`]: {
    question: r`Of the $600$ students surveyed in a district, $150$ attend Lincoln School, and $60$ of those walk to school. In all, $180$ of the $600$ students walk to school. The $150$ Lincoln students surveyed are representative of the $1{,}200$ students at Lincoln School. About how many Lincoln students would be expected to walk to school?`,
    options: [r`$360$`, r`$480$`, r`$120$`, r`$400$`],
    correctAnswer: 1,
    explanation: r`The population is Lincoln School only, so the rate comes from the Lincoln row: $\frac{60}{150}(1{,}200) = 480$. The value $360$ uses the blended rate $\frac{180}{600}$, which mixes in the other schools. $120$ uses $\frac{60}{600}$, and $400$ uses $\frac{60}{180}$, the share of walkers who attend Lincoln.`,
  },
  [r`"About how many MORE from group B than from group A?" when each group gains the same number of new members and each keeps its own rate from the table.`]: {
    question: r`A table of $600$ subscribers shows that $48$ of the $120$ Plan A subscribers and $63$ of the $180$ Plan B subscribers renewed. Next year $3{,}000$ new subscribers are expected on each plan, renewing at the rate shown for their plan. About how many more Plan A subscribers than Plan B subscribers would be expected to renew?`,
    options: [r`$75$`, r`$1{,}200$`, r`$1{,}050$`, r`$150$`],
    correctAnswer: 3,
    explanation: r`Plan A: $\frac{48}{120} = 0.40$, so $1{,}200$ renew. Plan B: $\frac{63}{180} = 0.35$, so $1{,}050$ renew. The difference is $150$. The value $75$ is $\frac{63 - 48}{600}(3{,}000)$, which subtracts raw counts and scales by the grand total. $1{,}200$ and $1{,}050$ are the single expected counts.`,
  },
  [r`One container is selected at random, and then one item is selected at random from that container. How do you find the probability that the item is a given type?`]: {
    question: r`Jar 1 holds $10$ buttons, $5$ of them brass. Jar 2 holds $30$ buttons, $3$ of them brass. One of the two jars is selected at random, and then one button is selected at random from that jar. What is the probability that the button is brass?`,
    options: [r`$0.30$`, r`$0.20$`, r`$0.60$`, r`$0.50$`],
    correctAnswer: 0,
    explanation: r`Each jar is equally likely, so average the two rates: $\frac{1}{2}\left(\frac{5}{10} + \frac{3}{30}\right) = \frac{1}{2}(0.50 + 0.10) = 0.30$. The value $0.20$ is $\frac{8}{40}$, which pools the buttons and gives the large jar too much weight. $0.60$ adds the rates without halving, and $0.50$ is the rate in Jar 1 alone.`,
  },
  [r`Two items are selected from the same container, the second "from the remaining" items. What is the probability that both are the same named type?`]: {
    question: r`A drawer holds $10$ batteries, $4$ of which are dead. One battery is selected at random, and then a second is selected at random from the remaining batteries. What is the probability that both are dead, to the nearest thousandth?`,
    options: [r`$0.160$`, r`$0.400$`, r`$0.133$`, r`$0.120$`],
    correctAnswer: 2,
    explanation: r`After one dead battery is removed, $3$ dead batteries remain among $9$: $\frac{4}{10} \cdot \frac{3}{9} = \frac{12}{90} \approx 0.133$. The value $0.160$ is $\left(\frac{4}{10}\right)^{2}$, which puts the first battery back. $0.400$ answers for one draw, and $0.120$ lowers the numerator but leaves the denominator at $10$.`,
  },
}
