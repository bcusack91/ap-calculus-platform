import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-data-statistics-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`One Cell, Three Percentages: the same cell of a two-way table can be divided by three different totals. How do you choose the denominator?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A bookstore surveyed $800$ customers. Of these, $320$ are loyalty members, $200$ bought fiction, and $80$ are loyalty members who bought fiction. What percent of the loyalty members bought fiction?`,
        options: [r`$10$`, r`$25$`, r`$40$`, r`$75$`],
        correctAnswer: 1,
        explanation: r`"Of the loyalty members" restricts the group to those $320$ customers, so the answer is $80/320 = 25$ percent. The value $40$ divides by the $200$ fiction buyers, which answers what percent of fiction buyers are members. The value $10$ divides by all $800$ customers, and $75$ is the percent of members who did not buy fiction.`,
      },
      {
        question: r`A school has $600$ students. Of these, $240$ are juniors, $150$ play a sport, and $90$ are juniors who play a sport. What percent of all the students are juniors who play a sport?`,
        options: [r`$37.5$`, r`$40$`, r`$60$`, r`$15$`],
        correctAnswer: 3,
        explanation: r`"Of all the students" makes the grand total the denominator: $90/600 = 15$ percent. The value $37.5$ divides by the $240$ juniors, and $60$ divides by the $150$ students who play a sport; each answers a question about a restricted group that was not named. The value $40$ is the percent of students who are juniors.`,
      },
      {
        question: r`A bakery recorded $200$ orders.

| | Bread | Pastry | Total |
|---|---|---|---|
| Weekday | 20 | 60 | 80 |
| Weekend | 60 | 60 | 120 |
| Total | 80 | 120 | 200 |

Which statement is supported by the table?`,
        options: [r`50 percent of the pastry orders were weekday orders.`, r`50 percent of the weekday orders were pastry orders.`, r`75 percent of the pastry orders were weekday orders.`, r`30 percent of the weekday orders were pastry orders.`],
        correctAnswer: 0,
        explanation: r`The cell is $60$. Restricted to pastry orders, the denominator is the column total: $60/120 = 50$ percent. Restricted to weekday orders, it is the row total: $60/80 = 75$ percent, so the statements giving $50$ or $30$ percent of weekday orders are wrong, and the statement giving $75$ percent of pastry orders attaches the row value to the column group. The $30$ percent figure is $60/200$, the share of all orders.`,
      },
      {
        question: r`A poll of $500$ voters found that $200$ are under $40$, that $80$ support a new park, and that $40$ are under $40$ and support the park. What is the positive difference between the percent of voters under $40$ who support the park and the percent of park supporters who are under $40$?`,
        options: [r`$12$`, r`$20$`, r`$30$`, r`$42$`],
        correctAnswer: 2,
        explanation: r`Restricted to voters under $40$: $40/200 = 20$ percent. Restricted to supporters: $40/80 = 50$ percent. The difference is $30$ points. The value $12$ swaps the grand-total share $40/500 = 8$ percent in for the second quantity, $42$ makes that swap for the first quantity, and $20$ is the first percentage alone.`,
      },
      {
        question: r`A veterinary clinic saw $300$ pets in one month. Of these, $120$ were cats, $75$ needed surgery, and $30$ were cats that needed surgery. What percent of the cats needed surgery, and what percent of the pets that needed surgery were cats?`,
        options: [r`25 percent and 40 percent`, r`40 percent and 25 percent`, r`10 percent and 40 percent`, r`25 percent and 10 percent`],
        correctAnswer: 0,
        explanation: r`Restricted to cats, the denominator is $120$: $30/120 = 25$ percent. Restricted to pets that needed surgery, it is $75$: $30/75 = 40$ percent. The pair "40 percent and 25 percent" has the right values attached to the wrong groups. The pairs containing $10$ percent use $30/300$, the share of all pets, where a restricted group was named.`,
      },
      {
        question: r`In a survey of $250$ commuters, $100$ take the train. Of the commuters who take the train, $35$ percent read during the trip. Commuters who take the train and read during the trip make up what percent of all $250$ commuters?`,
        options: [r`$35$`, r`$40$`, r`$65$`, r`$14$`],
        correctAnswer: 3,
        explanation: r`The $35$ percent is restricted to the $100$ train riders, so $35$ commuters take the train and read. Out of all commuters that is $35/250 = 14$ percent. The value $35$ keeps the train riders as the denominator although the question says "of all." The value $40$ is the percent of commuters who take the train, and $65$ is the percent of train riders who do not read.`,
      },
    ],
  },
  [r`Comparing Rates Across Rows: a claim says group X was "more likely" than group Y, and X has the larger count. What do you compute before agreeing?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Customers returned $54$ of the $300$ items sold at Store A, $40$ of the $200$ items sold at Store B, and $42$ of the $280$ items sold at Store C. Which store had the greatest percent of its items returned, and what was that percent?`,
        options: [r`Store A, 18.0 percent`, r`Store A, 39.7 percent`, r`Store B, 20.0 percent`, r`Store B, 29.4 percent`],
        correctAnswer: 2,
        explanation: r`Each rate uses the store's own total: A is $54/300 = 18.0$ percent, B is $40/200 = 20.0$ percent and C is $42/280 = 15.0$ percent, so Store B is highest. Store A has the most returns but not the highest rate. The values $39.7$ and $29.4$ divide by the $136$ returns in all, which gives each store's share of the returns and not its return rate.`,
      },
      {
        question: r`At a school, $100$ of the $250$ seventh graders and $120$ of the $400$ eighth graders joined a club. By how many percentage points does the seventh-grade joining rate exceed the eighth-grade joining rate?`,
        options: [r`$10.0$`, r`$3.1$`, r`$9.1$`, r`$40.0$`],
        correctAnswer: 0,
        explanation: r`Seventh grade: $100/250 = 40.0$ percent. Eighth grade: $120/400 = 30.0$ percent. The difference is $10.0$ points, even though more eighth graders joined. The value $3.1$ divides both counts by all $650$ students, and $9.1$ divides both by the $220$ who joined; a shared denominator compares counts. The value $40.0$ is the seventh-grade rate alone.`,
      },
      {
        question: r`An inspector found $60$ defective parts among the $400$ parts in Lot 1 and $50$ defective parts among the $250$ parts in Lot 2. A worker claims that a part from Lot 2 was more likely to be defective than a part from Lot 1. Is the claim correct, and by how many percentage points do the two defect rates differ?`,
        options: [r`Incorrect; they differ by 5.0 points`, r`Correct; they differ by 5.0 points`, r`Incorrect; they differ by 1.5 points`, r`Correct; they differ by 20.0 points`],
        correctAnswer: 1,
        explanation: r`Lot 1: $60/400 = 15.0$ percent. Lot 2: $50/250 = 20.0$ percent. Lot 2 has the higher rate, so the claim is correct, by $5.0$ points. Calling it incorrect compares the counts, $60$ and $50$, and the $1.5$ gap comes from dividing both counts by all $650$ parts. The value $20.0$ is the Lot 2 rate itself, not the difference.`,
      },
      {
        question: r`In a tournament, the Red team made $48$ of its $80$ free throws and the Blue team made $54$ of its $120$ free throws. Which statement is supported by these results?`,
        options: [r`Blue made a greater percent of its free throws than Red did.`, r`Red and Blue made an equal percent of their free throws.`, r`Blue made more than half of the free throws that it took.`, r`Red made a greater percent of its free throws than Blue did.`],
        correctAnswer: 3,
        explanation: r`Red made $48/80 = 60$ percent and Blue made $54/120 = 45$ percent, so Red had the greater rate. Blue made more free throws, $54$ against $48$, but it took many more, which is why the count points the wrong way. Blue's $45$ percent is also less than half.`,
      },
      {
        question: r`In Group A, $36$ of the $120$ members passed a fitness test. Group B has $150$ members. How many members of Group B would need to pass for the two groups to have the same pass rate?`,
        options: [r`$36$`, r`$45$`, r`$54$`, r`$66$`],
        correctAnswer: 1,
        explanation: r`Group A's rate is $36/120 = 0.30$, so Group B needs $0.30 \times 150 = 45$ members to pass. The value $36$ matches the counts, which gives Group B a lower rate because it is the larger group. The value $54$ treats $36$ as a percent of $150$, and $66$ adds the $30$ extra members to the count.`,
      },
      {
        question: r`Route 1 was late on $30$ of its $200$ trips, Route 2 was late on $27$ of its $150$ trips, and Route 3 was late on $32$ of its $250$ trips. Which route had the lowest percent of its trips late, and what was that percent?`,
        options: [r`Route 3, 12.8 percent`, r`Route 2, 18.0 percent`, r`Route 2, 4.5 percent`, r`Route 3, 5.3 percent`],
        correctAnswer: 0,
        explanation: r`Each rate uses the route's own trips: Route 1 is $30/200 = 15.0$ percent, Route 2 is $27/150 = 18.0$ percent and Route 3 is $32/250 = 12.8$ percent. Route 3 is lowest although it has the most late trips. Route 2 has the fewest late trips but the highest rate. The values $4.5$ and $5.3$ divide by all $600$ trips, which only compares the counts.`,
      },
    ],
  },
  [r`Two rates are 20 percent and 25 percent. What is the gap in percentage points, by what percent is the second greater than the first, and how many times the first is it?`]: {
    kind: 'calc',
    more: [
      {
        question: r`At a school, $20$ percent of the ninth graders and $30$ percent of the tenth graders take an art class. The tenth-grade rate is how many times the ninth-grade rate?`,
        options: [r`$1.5$`, r`$0.67$`, r`$10$`, r`$50$`],
        correctAnswer: 0,
        explanation: r`"How many times" divides the rates: $30/20 = 1.5$. The value $10$ is the gap in percentage points, which subtracts. The value $50$ is the percent by which the tenth-grade rate is greater, $10/20$, and $0.67$ divides in the wrong order.`,
      },
      {
        question: r`A basketball team made $40$ percent of its shots in the first half of a season and $46$ percent in the second half. By how many percentage points did the team's shooting rate increase?`,
        options: [r`$1.15$`, r`$13$`, r`$6$`, r`$15$`],
        correctAnswer: 2,
        explanation: r`Percentage points subtract the two rates: $46 - 40 = 6$. The value $15$ is the percent increase, $6/40$, which answers "by what percent." The value $1.15$ is how many times the old rate the new rate is, and $13$ divides the gap by the new rate.`,
      },
      {
        question: r`The share of a town's households that recycle rose from $25$ percent to $30$ percent. By what percent is the new rate greater than the old rate?`,
        options: [r`$1.2$`, r`$5$`, r`$16.7$`, r`$20$`],
        correctAnswer: 3,
        explanation: r`Divide the gap by the old rate: $(30 - 25)/25 = 0.20$, which is $20$ percent. The value $5$ is the gap in percentage points. The value $16.7$ divides the gap by the new rate, and $1.2$ is the ratio of the two rates.`,
      },
      {
        question: r`Last year $8$ percent of a store's orders were returned. This year the return rate is $50$ percent greater than last year's rate. What percent of this year's orders were returned?`,
        options: [r`$4$`, r`$12$`, r`$16$`, r`$58$`],
        correctAnswer: 1,
        explanation: r`"50 percent greater" means the rate is multiplied by $1.5$: $8 \times 1.5 = 12$ percent. The value $58$ adds $50$ percentage points, which treats a percent change as a change in points. The value $4$ takes half of the old rate without adding it on, and $16$ doubles the rate.`,
      },
      {
        question: r`A clinic's no-show rate was $60$ percent of appointments in a flu outbreak and is now $9$ percentage points lower. By what percent did the no-show rate decrease?`,
        options: [r`$9$`, r`$17.6$`, r`$15$`, r`$51$`],
        correctAnswer: 2,
        explanation: r`The percent decrease divides the drop by the starting rate: $9/60 = 0.15$, which is $15$ percent. The value $9$ repeats the drop in percentage points. The value $51$ is the new rate, and $17.6$ divides the drop by the new rate.`,
      },
      {
        question: r`Rate A is $16$ percent. Rate B is $1.25$ times rate A. By how many percentage points does rate B exceed rate A?`,
        options: [r`$1.25$`, r`$4$`, r`$20$`, r`$25$`],
        correctAnswer: 1,
        explanation: r`Rate B is $1.25 \times 16 = 20$ percent, and percentage points subtract: $20 - 16 = 4$. The value $20$ is rate B itself, the intermediate value. The value $25$ is the percent by which B is greater than A, and $1.25$ repeats the ratio.`,
      },
    ],
  },
  [r`Missing Cells: a two-way table has one blank cell. How do you recover it, and how do you check it?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In a two-way table of $200$ club members by grade and activity, the Chess column reads Grade 9: $18$, Grade 10: blank, Grade 11: $14$, Total: $50$. The Grade 10 row has a total of $60$. What percent of the Grade 10 members are in chess?`,
        options: [r`$9$`, r`$36$`, r`$70$`, r`$30$`],
        correctAnswer: 3,
        explanation: r`The Chess column has one unknown, so the blank is $50 - 18 - 14 = 18$. Restricted to Grade 10, the denominator is the row total: $18/60 = 30$ percent. The value $36$ divides by the Chess total $50$, the reversed conditional. The value $9$ divides by all $200$ members, and $70$ is the percent of Grade 10 members not in chess.`,
      },
      {
        question: r`A driving school recorded $140$ road tests. One entry is missing.

| | Pass | Fail | Total |
|---|---|---|---|
| Morning | 56 | ? | 80 |
| Evening | 44 | 16 | 60 |
| Total | 100 | 40 | 140 |

Which value belongs in the blank, and which sum checks it against the perpendicular margin?`,
        options: [r`24, checked by 24 + 16 = 40`, r`24, checked by 56 + 44 = 100`, r`36, checked by 36 + 44 = 80`, r`36, checked by 36 + 16 = 52`],
        correctAnswer: 0,
        explanation: r`The Morning row has one unknown: $80 - 56 = 24$. The perpendicular margin is the Fail column, and $24 + 16 = 40$ matches its printed total. The sum $56 + 44 = 100$ is true but does not contain the blank, so it checks nothing about it. The value $36$ subtracts the wrong entry, $80 - 44$, and its sums do not match any printed total for the blank's row and column.`,
      },
      {
        question: r`A recycling program sorted $350$ items at two sites. One entry is missing.

| | Paper | Plastic | Glass | Total |
|---|---|---|---|---|
| Site A | 45 | ? | 30 | 150 |
| Site B | 40 | 70 | 90 | 200 |
| Total | 85 | 145 | 120 | 350 |

Of the items sorted at Site B, what percent were glass?`,
        options: [r`$20.0$`, r`$25.7$`, r`$45.0$`, r`$75.0$`],
        correctAnswer: 2,
        explanation: r`The numerator $90$ and the denominator $200$ are both printed, so the blank is not needed: $90/200 = 45.0$ percent. The value $75.0$ divides by the Glass column total $120$, which answers what percent of the glass was sorted at Site B. The value $25.7$ divides by all $350$ items, and $20.0$ is the glass rate at Site A.`,
      },
      {
        question: r`In a two-way table of $500$ survey responses, the Rural row reads Yes $55$, No blank, Unsure $25$, Total $140$. What percent of all $500$ responses were No responses from rural residents?`,
        options: [r`$17.0$`, r`$12.0$`, r`$28.0$`, r`$42.9$`],
        correctAnswer: 1,
        explanation: r`The Rural row has one unknown: $140 - 55 - 25 = 60$. Out of all responses, $60/500 = 12.0$ percent. The value $42.9$ divides by the Rural row total $140$, which answers a question about rural residents only. The value $17.0$ subtracts only the Yes entry and uses $85$, and $28.0$ is the percent of responses that came from rural residents.`,
      },
      {
        question: r`In a two-way table of deliveries, the Late column reads Monday $12$, Tuesday blank, Wednesday $9$, Total $36$. The Tuesday row has a total of $60$ deliveries. What percent of the Tuesday deliveries were not late?`,
        options: [r`$25.0$`, r`$41.7$`, r`$58.3$`, r`$75.0$`],
        correctAnswer: 3,
        explanation: r`The Late column has one unknown: $36 - 12 - 9 = 15$. On Tuesday $15/60 = 25.0$ percent of deliveries were late, so $75.0$ percent were not. The value $25.0$ is the late rate, the intermediate value. The values $41.7$ and $58.3$ use the Late column total $36$ as the denominator, which describes late deliveries and not Tuesday deliveries.`,
      },
      {
        question: r`A dance contest had $150$ entries. Two entries of the table are missing.

| | Solo | Duo | Total |
|---|---|---|---|
| Beginner | 35 | ? | 80 |
| Advanced | ? | 30 | 70 |
| Total | 75 | 75 | 150 |

Of the duo entries, what percent were beginners?`,
        options: [r`$30.0$`, r`$40.0$`, r`$60.0$`, r`$56.3$`],
        correctAnswer: 2,
        explanation: r`Only the Beginner duo cell is needed: $80 - 35 = 45$, which checks against the Duo column, $45 + 30 = 75$. Restricted to duo entries, $45/75 = 60.0$ percent. The value $56.3$ divides by the Beginner row total $80$, the reversed conditional. The value $30.0$ divides by all $150$ entries, and $40.0$ is the percent of duo entries that were advanced.`,
      },
    ],
  },
  [r`One row of a two-way table is missing both a cell and its row total. Where do you start?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A school recorded how students in three grades get to school. Two entries are missing.

| | Bus | Car | Total |
|---|---|---|---|
| Grade 6 | 48 | 32 | 80 |
| Grade 7 | 54 | ? | ? |
| Grade 8 | 40 | 45 | 85 |
| Total | 142 | 113 | 255 |

What is the missing total for the Grade 7 row?`,
        options: [r`$36$`, r`$59$`, r`$85$`, r`$90$`],
        correctAnswer: 3,
        explanation: r`The Grade 7 row has two blanks, so use the Car column first: $113 - 32 - 45 = 36$. Then the row total is $54 + 36 = 90$, and $80 + 90 + 85 = 255$ checks. The value $36$ is the missing cell, not the total. The value $59$ is $113 - 54$, which mixes a column total with an entry from another column, and $85$ copies the total of the row below.`,
      },
      {
        question: r`Three shops recorded the colors of the bicycles they sold. Two entries are missing.

| | Red | Blue | Green | Total |
|---|---|---|---|---|
| Shop 1 | 30 | 50 | 20 | 100 |
| Shop 2 | 24 | ? | 26 | ? |
| Shop 3 | 36 | 40 | 44 | 120 |
| Total | 90 | 120 | 90 | 300 |

At Shop 2, what percent of the bicycles sold were blue?`,
        options: [r`$25.0$`, r`$37.5$`, r`$30.0$`, r`$10.0$`],
        correctAnswer: 1,
        explanation: r`Start with the Blue column: $120 - 50 - 40 = 30$. Then the Shop 2 total is $24 + 30 + 26 = 80$, and $100 + 80 + 120 = 300$ checks. The answer is $30/80 = 37.5$ percent. The value $30.0$ divides by $100$, the Shop 1 total printed above the blank. The value $25.0$ divides by the Blue column total $120$, and $10.0$ divides by the grand total.`,
      },
      {
        question: r`Three teams recorded their results for a season. Two entries are missing.

| | Win | Loss | Total |
|---|---|---|---|
| Team A | 22 | 18 | 40 |
| Team B | ? | 21 | ? |
| Team C | 30 | 15 | 45 |
| Total | 80 | 54 | 134 |

Of all the wins in the table, what percent were Team B's?`,
        options: [r`$35.0$`, r`$20.9$`, r`$57.1$`, r`$70.0$`],
        correctAnswer: 0,
        explanation: r`The Team B row has two blanks, so go through the Win column: $80 - 22 - 30 = 28$. The question is restricted to wins, so the denominator is the column total: $28/80 = 35.0$ percent, and the row total is never needed. The value $57.1$ divides by Team B's total $49$, the reversed conditional. The value $20.9$ divides by the grand total, and $70.0$ divides by Team A's total $40$.`,
      },
      {
        question: r`Three pools recorded their visits for one day. Two entries are missing.

| | Adult | Child | Total |
|---|---|---|---|
| Pool X | 60 | 40 | 100 |
| Pool Y | 35 | ? | ? |
| Pool Z | 45 | 30 | 75 |
| Total | 140 | 110 | 250 |

What percent of all $250$ visits were at Pool Y?`,
        options: [r`$14.0$`, r`$16.0$`, r`$30.0$`, r`$36.4$`],
        correctAnswer: 2,
        explanation: r`Use the Child column first: $110 - 40 - 30 = 40$. Then the Pool Y total is $35 + 40 = 75$, which checks, since $100 + 75 + 75 = 250$. Out of all visits, $75/250 = 30.0$ percent. The values $14.0$ and $16.0$ use only one of Pool Y's two cells, $35$ or $40$, in place of its total. The value $36.4$ divides the recovered cell by the Child column total.`,
      },
      {
        question: r`A camp recorded how families registered in three seasons. Two entries are missing.

| | Online | In person | Total |
|---|---|---|---|
| Spring | 50 | 70 | 120 |
| Summer | ? | 40 | ? |
| Fall | 66 | 54 | 120 |
| Total | 140 | 164 | 304 |

What fraction of the summer registrations were made online?`,
        options: [r`$\frac{3}{8}$`, r`$\frac{1}{5}$`, r`$\frac{5}{8}$`, r`$\frac{6}{35}$`],
        correctAnswer: 0,
        explanation: r`Use the Online column first: $140 - 50 - 66 = 24$. Then the Summer total is $24 + 40 = 64$, and $120 + 64 + 120 = 304$ checks. The fraction is $24/64 = \frac{3}{8}$. The value $\frac{1}{5}$ divides by $120$, the total of a neighboring row. The value $\frac{6}{35}$ divides by the Online column total $140$, and $\frac{5}{8}$ is the fraction registered in person.`,
      },
      {
        question: r`A market stall recorded its sales by payment type on three days. Two entries are missing.

| | Cash | Card | Total |
|---|---|---|---|
| Monday | 25 | 55 | 80 |
| Tuesday | 35 | ? | ? |
| Wednesday | 20 | 65 | 85 |
| Total | 80 | 180 | 260 |

On Tuesday, how many more card sales than cash sales were there?`,
        options: [r`$30$`, r`$25$`, r`$60$`, r`$95$`],
        correctAnswer: 1,
        explanation: r`The Tuesday row has two blanks, so use the Card column: $180 - 55 - 65 = 60$. Tuesday had $60$ card sales and $35$ cash sales, a difference of $25$; the row total $95$ checks, since $80 + 95 + 85 = 260$. The value $60$ is the recovered cell and $95$ is the recovered total, both intermediate values. The value $30$ is Monday's difference, $55 - 25$.`,
      },
    ],
  },
  [r`A sample is "representative of" a whole population (say, 500 people sampled from 20,000 members). Which rate do you scale to estimate how many members fall in one cell of the table?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A poll of $500$ voters is representative of a county's $40{,}000$ voters. In the poll, $200$ voters are under $40$, $125$ favor a bond measure, and $60$ are under $40$ and favor the measure. Which is the best estimate of the number of voters under $40$ in the county who favor the measure?`,
        options: [r`4,800`, r`10,000`, r`12,000`, r`16,000`],
        correctAnswer: 0,
        explanation: r`The $40{,}000$ is all voters, so use the whole-sample rate: $60/500 = 0.12$, and $0.12 \times 40{,}000 = 4{,}800$. The value $12{,}000$ uses the rate among voters under $40$, $60/200$, which may multiply only the number of voters under $40$. The value $10{,}000$ scales everyone who favors the measure, and $16{,}000$ scales everyone under $40$.`,
      },
      {
        question: r`The $300$ shoppers surveyed at a store are representative of the store's $8{,}000$ weekly shoppers. Of those surveyed, $90$ were first-time shoppers, $120$ used a coupon, and $45$ were first-time shoppers who used a coupon. Which is the best estimate of the number of weekly shoppers who are first-time shoppers using a coupon?`,
        options: [r`2,400`, r`3,200`, r`1,200`, r`4,000`],
        correctAnswer: 2,
        explanation: r`The population is all weekly shoppers, so the rate comes from the whole sample: $45/300 = 0.15$, and $0.15 \times 8{,}000 = 1{,}200$. The value $4{,}000$ uses the rate among first-time shoppers, $45/90$, on all $8{,}000$ shoppers. The value $3{,}200$ scales all coupon users and $2{,}400$ scales all first-time shoppers, each dropping one of the two conditions.`,
      },
      {
        question: r`A sample of $250$ students is representative of all the students at a school. In the sample, $50$ are musicians and $20$ are left-handed musicians. Based on the sample, the school is estimated to have $160$ left-handed musicians. How many students attend the school?`,
        options: [r`400`, r`800`, r`3,200`, r`2,000`],
        correctAnswer: 3,
        explanation: r`The estimate scales the whole-sample rate, $20/250 = 0.08$, so $0.08 \times N = 160$ and $N = 2{,}000$. The value $400$ uses the rate among musicians, $20/50 = 0.40$, which would give the number of musicians and not the number of students. The value $800$ uses the musicians' share of the sample, and $3{,}200$ multiplies $160$ by $20$.`,
      },
      {
        question: r`A sample of $1{,}000$ households is representative of a state's $2.4$ million households. In the sample, $140$ households are rural and $35$ are rural households with solar panels. Which is the best estimate of the number of rural households with solar panels in the state?`,
        options: [r`8,400`, r`84,000`, r`336,000`, r`600,000`],
        correctAnswer: 1,
        explanation: r`Use the whole-sample rate: $35/1{,}000 = 0.035$, and $0.035 \times 2{,}400{,}000 = 84{,}000$. The value $600{,}000$ uses the rate among rural households, $35/140 = 0.25$, on every household in the state. The value $336{,}000$ scales all rural households, and $8{,}400$ loses a power of ten in the multiplication.`,
      },
      {
        question: r`A sample of park visitors is representative of a park's $30{,}000$ yearly visitors. In the sample, $25$ percent of the visitors are campers, and $40$ percent of the campers are first-time visitors. Which is the best estimate of the number of the park's yearly visitors who are first-time campers?`,
        options: [r`7,500`, r`12,000`, r`19,500`, r`3,000`],
        correctAnswer: 3,
        explanation: r`The $40$ percent is a rate among campers, so the share of all visitors is $0.25 \times 0.40 = 0.10$, and $0.10 \times 30{,}000 = 3{,}000$. The value $12{,}000$ applies the within-campers rate to all $30{,}000$ visitors. The value $7{,}500$ is the number of campers, and $19{,}500$ adds the two percentages before scaling.`,
      },
      {
        question: r`The $200$ riders surveyed are representative of a transit system's $5{,}000$ daily riders. In the survey, $36$ riders are students with a monthly pass and $20$ are students who pay cash. Based on the survey, about how many more student riders with a monthly pass than student riders who pay cash does the system have each day?`,
        options: [r`16`, r`500`, r`400`, r`900`],
        correctAnswer: 2,
        explanation: r`Both cells are shares of the whole sample, so scale the difference: $(36 - 20)/200 = 0.08$, and $0.08 \times 5{,}000 = 400$. The values $900$ and $500$ are the two scaled counts, $0.18 \times 5{,}000$ and $0.10 \times 5{,}000$, which are intermediate values. The value $16$ is the difference in the sample, left unscaled.`,
      },
    ],
  },
  [r`The sample in ONE row was drawn from that subgroup's own population (say, "the 80 seniors sampled were selected at random from 2,400 seniors"). Which rate do you scale?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A city surveyed $500$ residents. The $125$ renters surveyed were selected at random from the city's $8{,}000$ renters. Of those $125$ renters, $50$ own a pet; of all $500$ residents surveyed, $150$ own a pet. Which is the best estimate of the number of renters in the city who own a pet?`,
        options: [r`800`, r`2,000`, r`3,200`, r`2,400`],
        correctAnswer: 2,
        explanation: r`The population is renters only, so the rate is computed among the renters sampled: $50/125 = 0.40$, and $0.40 \times 8{,}000 = 3{,}200$. The value $800$ uses $50/500$, a whole-sample rate applied to one subgroup. The value $2{,}400$ uses the overall pet rate $150/500$, which blends in the other residents, and $2{,}000$ scales the renters' share of the sample.`,
      },
      {
        question: r`A district surveyed $400$ people. The $60$ teachers surveyed were selected at random from the district's $900$ teachers. Of those $60$ teachers, $21$ prefer a longer school day; of all $400$ people surveyed, $180$ prefer it. Which is the best estimate of the number of teachers in the district who prefer a longer school day?`,
        options: [r`47`, r`135`, r`405`, r`315`],
        correctAnswer: 3,
        explanation: r`The $900$ are teachers, so use the rate among the teachers sampled: $21/60 = 0.35$, and $0.35 \times 900 = 315$. The value $47$ uses $21/400$, a whole-sample rate applied to teachers alone. The value $405$ uses the overall rate $180/400$, which includes people who are not teachers, and $135$ scales the teachers' share of the sample, $60/400$.`,
      },
      {
        question: r`In a survey of $400$ town residents, the $80$ seniors surveyed were selected at random from all the seniors in the town. Of those $80$ seniors, $32$ use the town shuttle. Based on the survey, an estimated $1{,}400$ seniors in the town use the shuttle. How many seniors live in the town?`,
        options: [r`560`, r`3,500`, r`1,960`, r`17,500`],
        correctAnswer: 1,
        explanation: r`The estimate scales the rate among the seniors sampled, $32/80 = 0.40$, so $0.40 \times N = 1{,}400$ and $N = 3{,}500$. The value $17{,}500$ uses $32/400 = 0.08$, a whole-sample rate that does not describe seniors. The value $560$ multiplies $1{,}400$ by $0.40$ where it should divide, and $1{,}960$ multiplies by $1.40$.`,
      },
      {
        question: r`A district surveyed $900$ students. The $300$ juniors surveyed were selected at random from the district's $4{,}500$ juniors. Of those $300$ juniors, $120$ ride the bus; of all $900$ students surveyed, $540$ ride the bus. Which is the best estimate of the number of juniors in the district who ride the bus?`,
        options: [r`1,800`, r`600`, r`1,500`, r`2,700`],
        correctAnswer: 0,
        explanation: r`The population is juniors, so the rate is computed among the juniors sampled: $120/300 = 0.40$, and $0.40 \times 4{,}500 = 1{,}800$. The value $600$ uses $120/900$, a whole-sample rate applied to one grade. The value $2{,}700$ uses the overall bus rate $540/900$, which blends in the other grades, and $1{,}500$ scales the juniors' share of the sample.`,
      },
      {
        question: r`A hospital surveyed $200$ nurses. The $50$ night nurses surveyed were selected at random from the hospital's $600$ night nurses. Of those $50$ night nurses, $35$ prefer twelve-hour shifts. Which is the best estimate of the number of the hospital's night nurses who do not prefer twelve-hour shifts?`,
        options: [r`45`, r`180`, r`105`, r`420`],
        correctAnswer: 1,
        explanation: r`Among the night nurses sampled, $50 - 35 = 15$ do not prefer the long shifts, a rate of $15/50 = 0.30$, and $0.30 \times 600 = 180$. The value $420$ estimates the nurses who do prefer them. The values $45$ and $105$ divide $15$ and $35$ by all $200$ nurses surveyed, a whole-sample rate applied to the night nurses alone.`,
      },
      {
        question: r`A company sampled $40$ of its $200$ managers and $160$ of its $2{,}400$ other staff, each group at random. In the samples, $10$ managers and $32$ other staff walk to work. Which is the best estimate of the total number of the company's employees who walk to work?`,
        options: [r`530`, r`520`, r`546`, r`650`],
        correctAnswer: 0,
        explanation: r`Each rate multiplies its own population: $10/40 = 0.25$ of $200$ managers is $50$, and $32/160 = 0.20$ of $2{,}400$ staff is $480$, for a total of $530$. The value $546$ pools the samples into one rate, $42/200 = 0.21$, and applies it to all $2{,}600$ employees, although managers are a much larger share of the sample than of the company. The values $650$ and $520$ apply one group's rate to everyone.`,
      },
    ],
  },
  [r`"Group X's rate is how many times group Y's rate?" What do you divide?`]: {
    kind: 'calc',
    more: [
      {
        question: r`At Clinic A, $24$ of the $120$ patients waited more than an hour. At Clinic B, $20$ of the $400$ patients waited more than an hour. The long-wait rate at Clinic A is how many times the long-wait rate at Clinic B?`,
        options: [r`$0.25$`, r`$0.3$`, r`$1.2$`, r`$4.0$`],
        correctAnswer: 3,
        explanation: r`Clinic A's rate is $24/120 = 0.20$ and Clinic B's is $20/400 = 0.05$, so the ratio is $0.20/0.05 = 4.0$. The value $1.2$ divides the raw counts, $24/20$, ignoring that Clinic B saw far more patients. The value $0.25$ flips the comparison, and $0.3$ is the ratio of the numbers of patients.`,
      },
      {
        question: r`At School X, $45$ of the $300$ students are in the band. At School Y, $50$ of the $500$ students are in the band. The band participation rate at School X is how many times the rate at School Y?`,
        options: [r`$0.67$`, r`$0.9$`, r`$1.5$`, r`$5.0$`],
        correctAnswer: 2,
        explanation: r`School X's rate is $45/300 = 0.15$ and School Y's is $50/500 = 0.10$, so the ratio is $0.15/0.10 = 1.5$. The value $0.9$ divides the raw counts, $45/50$, which makes the smaller school look weaker. The value $0.67$ flips the comparison, and $5.0$ is the difference in percentage points, which subtracts where the question says to divide.`,
      },
      {
        question: r`Route N was late on $60$ of its $500$ trips. Route S was late on $48$ of its $200$ trips. The late rate for Route N is how many times the late rate for Route S?`,
        options: [r`$0.5$`, r`$0.8$`, r`$1.25$`, r`$2.0$`],
        correctAnswer: 0,
        explanation: r`Route N's rate is $60/500 = 0.12$ and Route S's is $48/200 = 0.24$, so the ratio is $0.12/0.24 = 0.5$. The value $1.25$ divides the raw counts, $60/48$, and wrongly makes Route N look worse. The value $2.0$ flips the comparison, and $0.8$ flips the ratio of the counts.`,
      },
      {
        question: r`At Farm P, $18$ of the $150$ trees are diseased. Farm Q has $200$ trees, and its disease rate is $2.5$ times the disease rate at Farm P. How many trees at Farm Q are diseased?`,
        options: [r`$24$`, r`$60$`, r`$45$`, r`$50$`],
        correctAnswer: 1,
        explanation: r`Farm P's rate is $18/150 = 0.12$, so Farm Q's rate is $2.5 \times 0.12 = 0.30$, and $0.30 \times 200 = 60$ trees. The value $45$ multiplies the count, $18 \times 2.5$, which ignores that the farms have different numbers of trees. The value $24$ gives Farm Q the same rate as Farm P, and $50$ reads the $2.5$ as a rate of $25$ percent of Farm Q's trees.`,
      },
      {
        question: r`At a factory, $12$ percent of the $250$ day-shift workers and $30$ percent of the $100$ night-shift workers reported an injury last year. The injury rate for the night shift is how many times the injury rate for the day shift?`,
        options: [r`$0.4$`, r`$1.0$`, r`$2.5$`, r`$18$`],
        correctAnswer: 2,
        explanation: r`The rates are already given, so divide them: $30/12 = 2.5$. The value $1.0$ compares the counts, which are $0.12 \times 250 = 30$ and $0.30 \times 100 = 30$; equal counts hide the difference in rates. The value $0.4$ flips the comparison, and $18$ is the gap in percentage points.`,
      },
      {
        question: r`Team A made $36$ of its $48$ shots. Team B made $45$ of its $50$ shots. Team A's shooting rate is what fraction of Team B's shooting rate?`,
        options: [r`$\frac{4}{5}$`, r`$\frac{6}{5}$`, r`$\frac{24}{25}$`, r`$\frac{5}{6}$`],
        correctAnswer: 3,
        explanation: r`Team A's rate is $36/48 = 0.75$ and Team B's is $45/50 = 0.90$, so the fraction is $0.75/0.90 = \frac{5}{6}$. The value $\frac{4}{5}$ divides the raw counts, $36/45$. The value $\frac{6}{5}$ flips the comparison, and $\frac{24}{25}$ is the ratio of the numbers of shots taken.`,
      },
    ],
  },
  [r`A rate is defined among a narrower group ("among finishers") or counts two columns together ("approved in either form"). What do you build before dividing?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Of the $250$ applications a program received, $90$ were accepted outright, $60$ were accepted from the waitlist, and $100$ were denied. The acceptance rate counts both kinds of acceptance. What is the acceptance rate, as a percent?`,
        options: [r`$36$`, r`$60$`, r`$24$`, r`$40$`],
        correctAnswer: 1,
        explanation: r`Build the numerator first: $90 + 60 = 150$ acceptances, and $150/250 = 60$ percent. The value $36$ counts only the applications accepted outright, and $24$ counts only those accepted from the waitlist. The value $40$ is the percent denied.`,
      },
      {
        question: r`Of the $300$ students who enrolled in a course, $168$ passed, $72$ failed, and $60$ withdrew. Among the students who did not withdraw, what percent passed?`,
        options: [r`$70$`, r`$56$`, r`$80$`, r`$30$`],
        correctAnswer: 0,
        explanation: r`Remove the excluded group from the total first: $300 - 60 = 240$, and $168/240 = 70$ percent. The value $56$ divides by all $300$ students, which keeps in the students the question excluded. The value $80$ is the percent who did not withdraw, and $30$ is the percent of the remaining students who failed.`,
      },
      {
        question: r`A bank decided $300$ loan applications: $126$ were approved as submitted, $54$ were approved with conditions, and $120$ were denied. Among the applications approved in either form, what percent were approved with conditions?`,
        options: [r`$18$`, r`$60$`, r`$30$`, r`$42.9$`],
        correctAnswer: 2,
        explanation: r`The restricted group is the approvals, so build that total: $126 + 54 = 180$, and $54/180 = 30$ percent. The value $18$ divides by all $300$ applications, which includes the denials. The value $42.9$ divides by the $126$ approved as submitted, a part-to-part ratio, and $60$ is the percent of applications approved in either form.`,
      },
      {
        question: r`Crew A was assigned $50$ jobs: $30$ were finished on time and $10$ were cancelled. Crew B was assigned $64$ jobs: $42$ were finished on time and $4$ were cancelled. Among jobs that were not cancelled, which crew finished the greater percent on time, and what was that percent?`,
        options: [r`Crew B, 70.0 percent`, r`Crew B, 65.6 percent`, r`Crew A, 60.0 percent`, r`Crew A, 75.0 percent`],
        correctAnswer: 3,
        explanation: r`Subtract the cancelled jobs from each total first. Crew A: $30/40 = 75.0$ percent. Crew B: $42/60 = 70.0$ percent, so Crew A is higher. The full totals give $30/50 = 60.0$ percent and $42/64 = 65.6$ percent, which reverses the ranking because Crew A had more cancellations. The option with Crew B at $70.0$ percent adjusts correctly but picks the crew with the larger count.`,
      },
      {
        question: r`A library branch surveyed $120$ members: $54$ visit daily, $42$ visit weekly, and $24$ visit rarely. A "regular" is a member who visits daily or weekly. What fraction of the members surveyed are regulars?`,
        options: [r`$\frac{4}{5}$`, r`$\frac{9}{20}$`, r`$\frac{7}{20}$`, r`$\frac{1}{5}$`],
        correctAnswer: 0,
        explanation: r`Add the two categories that make up the group: $54 + 42 = 96$, and $96/120 = \frac{4}{5}$. The value $\frac{9}{20}$ counts only the daily visitors and $\frac{7}{20}$ counts only the weekly visitors. The value $\frac{1}{5}$ is the fraction who visit rarely.`,
      },
      {
        question: r`A survey was sent to $500$ customers, and $60$ of them gave no answer. Among the customers who answered, $45$ percent said yes. How many customers said yes?`,
        options: [r`$27$`, r`$225$`, r`$198$`, r`$242$`],
        correctAnswer: 2,
        explanation: r`The rate is defined among those who answered, so build that group first: $500 - 60 = 440$, and $0.45 \times 440 = 198$. The value $225$ applies the rate to all $500$ customers, including those who gave no answer. The value $242$ is the number who answered but did not say yes, and $27$ applies the rate to the $60$ who gave no answer.`,
      },
    ],
  },
  [r`A question asks for "the ratio of wins to losses" inside one row of a two-way table. What do you divide, and what are the planted answers?`]: {
    kind: 'calc',
    more: [
      {
        question: r`One town's row in a table of votes reads For $80$, Against $50$, Abstain $20$, Total $150$. What is the ratio of votes for to votes against in that town?`,
        options: [r`$1.60$`, r`$0.63$`, r`$0.53$`, r`$4.00$`],
        correctAnswer: 0,
        explanation: r`The ratio is part to part, in the order named: $80/50 = 1.60$. The value $0.63$ is the reciprocal, votes against to votes for. The value $0.53$ divides by the row total $150$, a proportion and not the ratio asked for, and $4.00$ compares votes for with abstentions.`,
      },
      {
        question: r`Store A had $120$ sales and $40$ returns, Store B had $150$ sales and $60$ returns, and Store C had $90$ sales and $25$ returns. For each store, the ratio of sales to returns is computed. Which store has the greatest ratio, and what is it?`,
        options: [r`Store A, 3.00`, r`Store C, 3.60`, r`Store B, 2.50`, r`Store B, 0.40`],
        correctAnswer: 1,
        explanation: r`Divide sales by returns for each store: A is $120/40 = 3.00$, B is $150/60 = 2.50$ and C is $90/25 = 3.60$, so Store C is greatest. Store B has the most sales but the smallest ratio. The option with $0.40$ is the reciprocal, $60/150$, which is greatest for the store with the weakest ratio.`,
      },
      {
        question: r`One department's row in a training table reads Completed $36$, In progress $48$, Not started $16$, Total $100$. What is the ratio of employees who completed the training to employees who are in progress?`,
        options: [r`$0.36$`, r`$1.33$`, r`$2.25$`, r`$0.75$`],
        correctAnswer: 3,
        explanation: r`Part to part, in the order named: $36/48 = 0.75$. The value $1.33$ is the reciprocal, in progress to completed. The value $0.36$ divides by the row total $100$, which is a proportion, and $2.25$ compares completed with not started.`,
      },
      {
        question: r`In one team's row of a table, the ratio of hits to misses is $1.25$. The row shows $60$ misses and a total of $160$ attempts; the remaining attempts were blocked. How many hits does the row show?`,
        options: [r`$48$`, r`$135$`, r`$75$`, r`$200$`],
        correctAnswer: 2,
        explanation: r`The ratio is hits divided by misses, so hits $= 1.25 \times 60 = 75$. The value $48$ divides, $60/1.25$, which treats the ratio as misses to hits. The value $200$ multiplies the ratio by the row total $160$, as if it were a proportion of all attempts, and $135$ is hits plus misses.`,
      },
      {
        question: r`One shelter's row in a table reads Cats $63$, Dogs $84$, Other $21$, Total $168$. What is the ratio of cats to dogs at that shelter, in simplest form?`,
        options: [r`$4:3$`, r`$3:8$`, r`$3:1$`, r`$3:4$`],
        correctAnswer: 3,
        explanation: r`Cats to dogs is $63:84$, and dividing both by $21$ gives $3:4$. The ratio $4:3$ is dogs to cats, the order reversed. The ratio $3:8$ compares cats with the row total $168$, and $3:1$ compares cats with the Other column.`,
      },
      {
        question: r`Team A's row in a table reads Goals for $30$, Goals against $20$. Team B's row reads Goals for $36$, Goals against $30$. By how much does Team A's ratio of goals for to goals against exceed Team B's?`,
        options: [r`$0.05$`, r`$0.30$`, r`$0.17$`, r`$1.50$`],
        correctAnswer: 1,
        explanation: r`Team A's ratio is $30/20 = 1.50$ and Team B's is $36/30 = 1.20$, so the difference is $0.30$. The value $1.50$ is Team A's ratio alone. The value $0.05$ uses each team's goals for divided by its total goals, $0.60$ and about $0.55$, and $0.17$ subtracts the reciprocals, $0.83$ and $0.67$.`,
      },
    ],
  },
}
