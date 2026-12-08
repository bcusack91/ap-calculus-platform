import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-data-statistics-advanced`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`One Cell, Three Percentages: the same cell of a two-way table can be divided by three different totals. How do you choose the denominator?`]: {
    question: r`A gym surveyed $500$ members. Of these, $200$ are students, $150$ prefer morning workouts, and $60$ are students who prefer morning workouts. Of the members who prefer morning workouts, what percent are students?`,
    options: [r`$12$`, r`$30$`, r`$40$`, r`$60$`],
    correctAnswer: 2,
    explanation: r`"Of the members who prefer morning workouts" restricts the group to those $150$ members, so the answer is $60/150 = 40$ percent. The value $30$ divides by the $200$ students, which answers the reversed question (what percent of students prefer mornings). The value $12$ divides by all $500$ members, and $60$ is the complement, the percent of morning members who are not students.`,
  },
  [r`Comparing Rates Across Rows: a claim says group X was "more likely" than group Y, and X has the larger count. What do you compute before agreeing?`]: {
    question: r`At a clinic, $45$ of the $300$ morning appointments and $36$ of the $200$ afternoon appointments were missed. A manager claims that a morning appointment was more likely to be missed than an afternoon appointment. Is the claim correct, and by how many percentage points do the two rates differ?`,
    options: [r`Correct; they differ by 3.0 points`, r`Incorrect; they differ by 3.0 points`, r`Correct; they differ by 1.8 points`, r`Incorrect; they differ by 18.0 points`],
    correctAnswer: 1,
    explanation: r`Each rate uses its own total: morning is $45/300 = 15$ percent and afternoon is $36/200 = 18$ percent, so the afternoon rate is higher and the claim is incorrect, by $3.0$ points. Calling the claim correct reads the counts ($45$ is more than $36$) as rates. The $1.8$ gap divides both counts by all $500$ appointments, and $18.0$ is the afternoon rate itself, not the difference.`,
  },
  [r`Two rates are 20 percent and 25 percent. What is the gap in percentage points, by what percent is the second greater than the first, and how many times the first is it?`]: {
    question: r`Last year $40$ percent of a club's members voted in its election. This year $50$ percent voted. By what percent is this year's voting rate greater than last year's?`,
    options: [r`$1.25$`, r`$10$`, r`$20$`, r`$25$`],
    correctAnswer: 3,
    explanation: r`"By what percent is it greater" divides the gap by the starting rate: $(50 - 40)/40 = 0.25$, which is $25$ percent. The value $10$ is the gap in percentage points, which only subtracts. The value $20$ divides the gap by this year's rate, and $1.25$ is how many times last year's rate this year's rate is.`,
  },
  [r`Missing Cells: a two-way table has one blank cell. How do you recover it, and how do you check it?`]: {
    question: r`In a two-way table of $400$ shelter animals by type and size, the Dogs row reads Small $42$, Medium blank, Large $34$, Total $120$. The Medium column has a total of $110$. Of the medium animals, what percent are dogs?`,
    options: [r`$40.0$`, r`$11.0$`, r`$60.0$`, r`$36.7$`],
    correctAnswer: 0,
    explanation: r`The Dogs row has one unknown, so the blank is $120 - 42 - 34 = 44$. Restricted to medium animals, the denominator is the column total: $44/110 = 40.0$ percent. The value $36.7$ divides by the Dogs row total $120$, the reversed conditional. The value $11.0$ divides by all $400$ animals, and $60.0$ is the percent of medium animals that are not dogs.`,
  },
  [r`One row of a two-way table is missing both a cell and its row total. Where do you start?`]: {
    question: r`A hospital recorded shifts worked at three sites. Two entries are missing.

| | Day | Night | Total |
|---|---|---|---|
| North | 70 | 50 | 120 |
| South | 60 | ? | ? |
| West | 65 | 60 | 125 |
| Total | 195 | 150 | 345 |

At South, what percent of the shifts were night shifts, to the nearest tenth of a percent?`,
    options: [r`$11.6$`, r`$26.7$`, r`$33.3$`, r`$40.0$`],
    correctAnswer: 3,
    explanation: r`The South row has two blanks, so start with the Night column: $150 - 50 - 60 = 40$. Then the South total is $60 + 40 = 100$, and $120 + 100 + 125 = 345$ checks. The answer is $40/100 = 40.0$ percent. The value $33.3$ divides by $120$, the North total printed above the blank. The value $26.7$ divides by the Night column total $150$, and $11.6$ divides by the grand total.`,
  },
  [r`A sample is "representative of" a whole population (say, 500 people sampled from 20,000 members). Which rate do you scale to estimate how many members fall in one cell of the table?`]: {
    question: r`A survey of $400$ library card holders is representative of a town's $9{,}000$ card holders. In the sample, $160$ are adults, $80$ borrow audiobooks, and $40$ are adults who borrow audiobooks. Which is the best estimate of the number of adult card holders in the town who borrow audiobooks?`,
    options: [r`900`, r`1,800`, r`2,250`, r`3,600`],
    correctAnswer: 0,
    explanation: r`The $9{,}000$ is everyone, so the rate comes from the whole sample: $40/400 = 0.10$, and $0.10 \times 9{,}000 = 900$. The value $2{,}250$ uses the rate among adults, $40/160$, which may multiply only the number of adults. The value $1{,}800$ scales all $80$ audiobook borrowers and drops the adult condition, and $3{,}600$ scales all $160$ adults.`,
  },
  [r`The sample in ONE row was drawn from that subgroup's own population (say, "the 80 seniors sampled were selected at random from 2,400 seniors"). Which rate do you scale?`]: {
    question: r`A company surveyed $600$ employees. The $150$ night-shift workers surveyed were selected at random from the company's $2{,}000$ night-shift workers. Of those $150$, $45$ commute by bus; of all $600$ surveyed, $120$ commute by bus. Which is the best estimate of the number of the company's night-shift workers who commute by bus?`,
    options: [r`$150$`, r`$400$`, r`$500$`, r`$600$`],
    correctAnswer: 3,
    explanation: r`The population is night-shift workers only, so the rate is computed inside that group: $45/150 = 0.30$, and $0.30 \times 2{,}000 = 600$. The value $150$ uses $45/600$, a whole-sample rate applied to one subgroup. The value $400$ uses the overall bus rate $120/600$, which blends in the other shifts, and $500$ scales the night shift's share of the sample, $150/600$.`,
  },
  [r`"Group X's rate is how many times group Y's rate?" What do you divide?`]: {
    question: r`At Plant A, $30$ of the $200$ units inspected failed. At Plant B, $90$ of the $300$ units inspected failed. The failure rate at Plant B is how many times the failure rate at Plant A?`,
    options: [r`$0.5$`, r`$1.5$`, r`$2.0$`, r`$3.0$`],
    correctAnswer: 2,
    explanation: r`Plant B's rate is $90/300 = 0.30$ and Plant A's is $30/200 = 0.15$, so the ratio is $0.30/0.15 = 2.0$. The value $3.0$ divides the raw counts, $90/30$, ignoring that Plant B inspected more units. The value $0.5$ flips the comparison, and $1.5$ is the ratio of the numbers of units inspected.`,
  },
  [r`A rate is defined among a narrower group ("among finishers") or counts two columns together ("approved in either form"). What do you build before dividing?`]: {
    question: r`Of the $200$ runners a club entered in a race, $120$ finished under their goal time, $40$ finished over it, and $40$ did not finish. Among the club's runners who finished, what percent finished under their goal time?`,
    options: [r`$25$`, r`$75$`, r`$60$`, r`$80$`],
    correctAnswer: 1,
    explanation: r`The group is the finishers, so remove the $40$ who did not finish: $200 - 40 = 160$, and $120/160 = 75$ percent. The value $60$ divides by all $200$ runners, which keeps in the runners the question excluded. The value $80$ is the percent of runners who finished at all, and $25$ is the percent of finishers who were over their goal time.`,
  },
  [r`A question asks for "the ratio of wins to losses" inside one row of a two-way table. What do you divide, and what are the planted answers?`]: {
    question: r`One team's row in a league table reads Wins $45$, Losses $30$, Ties $15$, Total $90$. What is the ratio of the team's wins to its losses?`,
    options: [r`$0.50$`, r`$0.67$`, r`$1.50$`, r`$3.00$`],
    correctAnswer: 2,
    explanation: r`The ratio of wins to losses is part to part: $45/30 = 1.50$. The value $0.67$ is the reciprocal, losses to wins. The value $0.50$ divides the wins by the row total $90$, which is a proportion and not the ratio asked for, and $3.00$ compares wins with ties.`,
  },
  [r`One group in a table is merged into another, and the combined group continues "at the same rate as the current" group it joins. Which rate do you use?`]: {
    question: r`Of the $200$ orders packed at the East warehouse, $120$ shipped the same day. Of the $100$ orders packed at the West warehouse, $80$ shipped the same day. West will close and its $100$ orders will be packed at East. If the resulting $300$ East orders ship the same day at the same rate as the current East orders, how many are expected to ship the same day?`,
    options: [r`$120$`, r`$180$`, r`$200$`, r`$240$`],
    correctAnswer: 1,
    explanation: r`The question names the current East rate, $120/200 = 0.60$, and $0.60 \times 300 = 180$. The value $200$ adds the two current counts, $120 + 80$, which lets the West orders keep their own rate. The value $240$ applies the West rate $0.80$ to all $300$ orders, and $120$ is the current East count with no new orders added.`,
  },
  [r`Same Rates, New Size: a group will have a new total "with the same rates as in the table." How do you find the expected count in one category?`]: {
    question: r`A bus route's row in a table reads On time $144$, Late $36$, Cancelled $20$, Total $200$. Next month the route is scheduled for $500$ trips, with the same rates as in the table. About how many of the $500$ scheduled trips are expected to be late?`,
    options: [r`$36$`, r`$90$`, r`$100$`, r`$125$`],
    correctAnswer: 1,
    explanation: r`Late trips are $36/200 = 0.18$ of all scheduled trips, so expect $0.18 \times 500 = 90$. The value $100$ uses $36/180 = 0.20$, the late rate among trips that actually ran, on all $500$ scheduled trips. The value $125$ uses the ratio of late to on-time trips, $36/144$, and $36$ is the old count left unscaled.`,
  },
  [r`A cell's share of a population stays the same while the population grows from 40,000 to 43,000. What is the fast way to find how many MORE fall in that cell?`]: {
    question: r`In a representative sample of $250$ students in a district, $20$ are seniors who bike to school. The district has $12{,}000$ students this year and expects $13{,}500$ next year, with the percentage in each category unchanged. How many more seniors who bike to school are expected next year than this year?`,
    options: [r`120`, r`960`, r`1,080`, r`1,500`],
    correctAnswer: 0,
    explanation: r`The cell rate is $20/250 = 0.08$, and the growth is $1{,}500$ students, so the increase is $0.08 \times 1{,}500 = 120$. The values $960$ and $1{,}080$ are this year's and next year's counts, the two intermediate values. The value $1{,}500$ is the growth in all students, not in this category.`,
  },
  [r`A frequency table lists each score and how many students earned it. How do you find the mean score?`]: {
    question: r`On a quiz, $2$ students scored $6$, $5$ students scored $8$, and $3$ students scored $10$. What is the mean score of these students?`,
    options: [r`$3.3$`, r`$8.0$`, r`$8.2$`, r`$27.3$`],
    correctAnswer: 2,
    explanation: r`Weight each score by its frequency: $2(6) + 5(8) + 3(10) = 82$, and $82/10 = 8.2$. The value $8.0$ averages the three listed scores and ignores how often each occurs. The value $27.3$ divides the total of $82$ by the $3$ rows, and $3.3$ is the mean of the frequencies, not of the scores.`,
  },
  [r`Two data sets have the same mean. How do you tell which has the larger standard deviation without computing it?`]: {
    question: r`Set P is $10, 10, 20, 30, 30$ and set Q is $10, 20, 20, 20, 30$. Each set has a mean of $20$. Which set, if either, has the larger standard deviation?`,
    options: [r`Set P, because more of its values lie far from the mean`, r`Set Q, because more of its values lie at the mean itself`, r`Neither, because the two sets have the same range of 20`, r`Neither, because the two sets have the same mean of 20`],
    correctAnswer: 0,
    explanation: r`Standard deviation measures how far values sit from the mean. Four of the five values in set P are $10$ away from the mean, and only two values in set Q are, so set P has the larger standard deviation. Values at the mean make the spread smaller, not larger. An equal range or an equal mean says nothing about how the values in between are spread.`,
  },
  [r`An outlier far above the other values is removed from a data set. What happens to the mean, median, range, and standard deviation?`]: {
    question: r`Five homes on a street sold for $210$, $220$, $230$, $240$ and $900$ thousand dollars. If the $900$ sale is removed from the data set, which statistic changes the least?`,
    options: [r`The mean`, r`The median`, r`The range`, r`The standard deviation`],
    correctAnswer: 1,
    explanation: r`The median moves only from $230$ to $225$, because it depends on the middle position and not on how large the top value is. The mean falls from $360$ to $225$ and the range falls from $690$ to $30$. The standard deviation also drops sharply, since the removed value was the one farthest from the mean.`,
  },
  [r`A histogram is strongly skewed right (a long tail of large values). How do the mean and median compare, and which describes a typical value?`]: {
    question: r`Most of the $200$ commute times in a data set are between $10$ and $25$ minutes, but a few are longer than $90$ minutes. Which statement about the data set is most likely true?`,
    options: [r`The mean is equal to the mode.`, r`The mean is equal to the median.`, r`The mean is less than the median.`, r`The mean is greater than the median.`],
    correctAnswer: 3,
    explanation: r`A few very long commutes form a tail on the right, and the mean is pulled toward the tail while the median stays near the middle of the bulk of the data. So the mean is greater than the median. The mean would be less than the median only with a tail of small values, and the two are about equal only when the data are roughly symmetric.`,
  },
  [r`A random-sample survey estimates 62% with a margin of error of 3%. Which conclusion is justified?`]: {
    question: r`A poll of a random sample of a city's voters estimates that $48$ percent support a measure, with a margin of error of $4$ percent. Which conclusion is best supported?`,
    options: [r`It is plausible that 44 to 52 percent of the city's voters support it.`, r`It is certain that exactly 48 percent of the city's voters support it.`, r`It is plausible that 44 to 52 percent of the state's voters support it.`, r`It is certain that fewer than half of the city's voters support it.`],
    correctAnswer: 0,
    explanation: r`The margin of error gives a range of plausible values for the population that was sampled: $48 - 4 = 44$ to $48 + 4 = 52$ percent of the city's voters. A sample cannot fix the value at exactly $48$ percent. The range includes values above $50$ percent, so "fewer than half" is not certain, and the sample says nothing about voters elsewhere in the state.`,
  },
  [r`A random sample of 300 students at one high school found that most prefer a later start time. To whom does the conclusion apply?`]: {
    question: r`A researcher surveys a random sample of $150$ members of one hiking club about a proposed trail fee, and most of them favor it. What is the largest group to which this result can be generalized?`,
    options: [r`All hikers who use that trail`, r`All hikers in the same state`, r`All members of that hiking club`, r`All members of any hiking club`],
    correctAnswer: 2,
    explanation: r`A random sample supports a conclusion about the population it was drawn from, which here is the membership of that one club. Hikers who use the trail, hikers across the state and members of other clubs were not part of the group sampled, so the result cannot be extended to them.`,
  },
  [r`Students chose whether to join a tutoring program, and those who joined scored higher. What can you conclude?`]: {
    question: r`A study finds that office employees who chose to use a standing desk reported less back pain than employees who did not. Which conclusion is supported by the study?`,
    options: [r`Using a standing desk causes employees to have less back pain.`, r`Standing desks would reduce back pain for all office workers.`, r`Having less back pain causes employees to pick a standing desk.`, r`Standing-desk use is associated with less back pain in this group.`],
    correctAnswer: 3,
    explanation: r`The employees chose for themselves, so there was no random assignment, and the study can show only an association in the group studied. A claim that the desks cause less pain, or that less pain causes the choice, needs random assignment to rule out other differences between the groups. Extending the result to all office workers would also need a random sample of them.`,
  },
}
