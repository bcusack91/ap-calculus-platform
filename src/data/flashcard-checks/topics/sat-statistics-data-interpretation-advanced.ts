import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-statistics-data-interpretation-advanced`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`A hard item mentions a mean. What is the first thing you write down?`]: {
    question: r`The mean of five test scores is $82$. Four of the scores are $75$, $80$, $84$ and $91$. What is the fifth score?`,
    options: [r`$80$`, r`$82$`, r`$82.5$`, r`$81.5$`],
    correctAnswer: 0,
    explanation: r`Five scores with a mean of $82$ total $410$, and the four known scores total $330$, so the fifth is $410 - 330 = 80$. The value $82$ is the mean itself, and $82.5$ is the mean of the four known scores. The value $81.5$ treats the four known scores as a single value of $82.5$ that averages with the fifth to give $82$.`,
  },
  [r`Twelve boards have a mean length of $5.5$ meters. A board measuring $7.7$ meters is removed. What is the new mean?`]: {
    question: r`Five packages have a mean weight of $26$ pounds. A $30$-pound package is removed. What is the mean weight, in pounds, of the four packages that remain?`,
    options: [r`$20$`, r`$25$`, r`$27$`, r`$28$`],
    correctAnswer: 1,
    explanation: r`The total is $5(26) = 130$ pounds, and removing $30$ leaves $100$ pounds shared by $4$ packages, a mean of $25$. The value $20$ divides the $100$ by $5$, the old count. The value $27$ moves the mean up, although a package heavier than the mean was removed, and $28$ averages the old mean with the removed weight.`,
  },
  [r`Thirty scores have a recorded mean of $71.5$, but a score of $64$ was entered as $46$. How do you correct the mean?`]: {
    question: r`Twenty judges' scores have a recorded mean of $75.4$. One score of $68$ was entered as $86$. What is the correct mean of the twenty scores?`,
    options: [r`$57.4$`, r`$76.3$`, r`$74.5$`, r`$71.1$`],
    correctAnswer: 2,
    explanation: r`The entry was $86 - 68 = 18$ too high, so the mean was $18/20 = 0.9$ too high, and $75.4 - 0.9 = 74.5$. The value $76.3$ moves the mean the wrong way, and $57.4$ subtracts the full $18$ from the mean. The value $71.1$ takes the $86$ out of the total but never puts the $68$ in.`,
  },
  [r`$24$ students average $70$ and $16$ students average $80$. What is the combined mean?`]: {
    question: r`A shop sold $30$ small candles at a mean price of $6$ dollars and $10$ large candles at a mean price of $14$ dollars. What was the mean price, in dollars, of all $40$ candles?`,
    options: [r`$10$`, r`$12$`, r`$20$`, r`$8$`],
    correctAnswer: 3,
    explanation: r`Total sales are $30(6) + 10(14) = 180 + 140 = 320$ dollars for $40$ candles, a mean of $8$ dollars. The value $10$ is the average of the two means, which is right only for equal groups. The value $12$ swaps the group sizes, $10(6) + 30(14) = 480$, and $20$ adds the two means.`,
  },
  [r`You know both group averages and the blended average, but not how many people are in each group. How do you recover the size ratio?`]: {
    question: r`On an exam, the morning students had a mean score of $72$ and the evening students had a mean score of $84$. The mean for all of the students together was $80$. What is the ratio of the number of morning students to the number of evening students?`,
    options: [r`2 to 1`, r`1 to 2`, r`6 to 7`, r`1 to 3`],
    correctAnswer: 1,
    explanation: r`The combined mean is $8$ from the morning mean and $4$ from the evening mean, and sizes go with the opposite distances, so morning to evening is $4 : 8$, or 1 to 2. The ratio 2 to 1 keeps each group with its own distance, which would pull the mean toward $72$. The ratio 6 to 7 is the ratio of the two means, and 1 to 3 compares the morning students with all students.`,
  },
  [r`A question asks how many values must be ADDED to raise a set's mean to a target.`]: {
    question: r`The $12$ members of a quiz team have a mean of $15$ points. How many new members, each with $27$ points, must join for the mean of the whole team to be $18$ points?`,
    options: [r`$3$`, r`$2$`, r`$4$`, r`$16$`],
    correctAnswer: 2,
    explanation: r`Measured from the target of $18$, the $12$ members are short by $12(3) = 36$ points, and each new member is $27 - 18 = 9$ over, so $9t = 36$ and $t = 4$. Check: $\frac{180 + 108}{16} = 18$. The value $3$ measures the newcomers from the old mean, $36/12$, and $2$ divides the $36$ by the target itself. The value $16$ is the new size of the team.`,
  },
  [r`A data set is edited (a value added, removed, or corrected). What must you never do?`]: {
    question: r`The values $3$, $5$, $8$, $10$ and $14$ are joined by a sixth value, $44$. Which statement correctly describes the effect on the mean and on the median?`,
    options: [
      r`The mean rises by $6$ and the median rises by $1$.`,
      r`The mean rises by $6$ and the median is unchanged.`,
      r`The mean rises by $6$ and the median rises by $2$.`,
      r`The mean rises by $36$ and the median rises by $1$.`,
    ],
    correctAnswer: 0,
    explanation: r`Before, the sum is $40$, the mean is $8$ and the median is $8$. After, the sum is $84$, the mean is $84/6 = 14$, and the median is $(8 + 10)/2 = 9$, so the mean rises by $6$ and the median by $1$. An unchanged median assumes an outlier cannot touch the middle, but the count changed. A rise of $2$ takes $10$ alone as the new median, and $36$ is the gap between $44$ and the old mean.`,
  },
  [r`Every value in a data set becomes $ax + b$. What happens to mean, median, and standard deviation?`]: {
    question: r`A set of readings has a mean of $20$ and a standard deviation of $4$. Every reading is multiplied by $3$, and then $5$ is subtracted from each result. What are the mean and the standard deviation of the new set?`,
    options: [
      r`Mean $55$, standard deviation $7$`,
      r`Mean $45$, standard deviation $12$`,
      r`Mean $55$, standard deviation $4$`,
      r`Mean $55$, standard deviation $12$`,
    ],
    correctAnswer: 3,
    explanation: r`Each reading $x$ becomes $3x - 5$, so the mean is $3(20) - 5 = 55$. The spread is multiplied by $3$ and is not affected by the subtraction, so the standard deviation is $12$. A standard deviation of $7$ applies the $-5$ to the spread, and $4$ ignores the multiplication. A mean of $45$ subtracts before multiplying, $3(20 - 5)$.`,
  },
  [r`You need the median of a frequency table with $N$ entries.`]: {
    question: r`A survey asked $21$ households how many cars they own. The results: $0$ cars, $2$ households; $1$ car, $4$ households; $2$ cars, $3$ households; $3$ cars, $5$ households; $4$ cars, $7$ households. What is the median number of cars?`,
    options: [r`$2$`, r`$2.5$`, r`$3$`, r`$4$`],
    correctAnswer: 2,
    explanation: r`With $21$ households the median is the $11$th value. The cumulative counts run $2$, $6$, $9$, $14$, so the $10$th through $14$th values are all $3$, and the median is $3$. The value $2$ is the middle row of the table, and $4$ is the median of the counts $2, 3, 4, 5, 7$. The value $2.5$ averages the middle row with the next one.`,
  },
  [r`You have correctly computed the new mean. What is the last check before you choose an answer?`]: {
    question: r`Eight concert tickets have a mean price of $30$ dollars. Two more tickets, priced at $20$ dollars and $16$ dollars, are added to the group. By how many dollars does the mean price decrease?`,
    options: [r`$27.6$`, r`$2.4$`, r`$12$`, r`$3.6$`],
    correctAnswer: 1,
    explanation: r`The total becomes $240 + 36 = 276$ dollars for $10$ tickets, a new mean of $27.6$, so the decrease is $30 - 27.6 = 2.4$. The value $27.6$ is the new mean, a correct intermediate result but not the change the last sentence asks for. The value $12$ is the gap between the old mean and the mean of the two new tickets, and $3.6$ divides the $36$ dollars by $10$.`,
  },
  [r`A value equal to the mean is added to a data set, or a pair that averages to the mean is removed. What happens to the mean and the median?`]: {
    question: r`The values $6$, $9$, $10$, $15$ and $20$ have a mean of $12$. A sixth value, $12$, is added to the list. Which statement is true?`,
    options: [
      r`The mean is unchanged and the median is unchanged.`,
      r`The mean is unchanged and the median rises by $2$.`,
      r`The mean rises by $1$ and the median rises by $1$.`,
      r`The mean is unchanged and the median rises by $1$.`,
    ],
    correctAnswer: 3,
    explanation: r`Adding a value equal to the mean leaves the mean at $72/6 = 12$. The median was $10$, and the six ordered values $6, 9, 10, 12, 15, 20$ have a median of $(10 + 12)/2 = 11$, a rise of $1$. A rise of $2$ takes the new value, $12$, as the median. An unchanged median was never checked, and a rising mean ignores that the new value equals the mean.`,
  },
  [r`The least value in a list is replaced by a larger value. When does the median change?`]: {
    question: r`In the list $4$, $10$, $11$, $15$, $20$, the value $4$ is replaced by $14$ and no other value changes. What happens to the median?`,
    options: [r`It rises from $11$ to $14$.`, r`It stays at $11$, as before.`, r`It rises from $11$ to $13$.`, r`It rises from $11$ to $15$.`],
    correctAnswer: 0,
    explanation: r`Re-sorted, the list is $10, 11, 14, 15, 20$, so the median is now $14$: the new value crossed the middle. Staying at $11$ assumes a change to the least value cannot reach the median. A rise to $13$ gives the median the mean's change of $10/5 = 2$, and $15$ is the fourth value, not the third.`,
  },
  [r`Groups are given as percents: $20$ percent of members average $30$ visits and the rest average $10$. What is the overall mean?`]: {
    question: r`At a store, $60$ percent of the orders are placed online and have a mean value of $45$ dollars. The other orders are placed in person and have a mean value of $20$ dollars. What is the mean value, in dollars, of all the orders?`,
    options: [r`$30$`, r`$32.5$`, r`$35$`, r`$25$`],
    correctAnswer: 2,
    explanation: r`The percents are the weights: $0.60(45) + 0.40(20) = 27 + 8 = 35$. The value $32.5$ is the plain average of the two means, which ignores that online orders are the larger group. The value $30$ swaps the weights, $0.40(45) + 0.60(20)$, and $25$ is the difference between the two means.`,
  },
  [r`A part from the whole: $10$ games have a mean of $30$ points and the first $6$ have a mean of $25$. What is the mean of the last $4$?`]: {
    question: r`Over $20$ days a cyclist rode a mean of $24$ kilometers per day. Over the first $12$ days the mean was $20$ kilometers per day. What was the mean, in kilometers per day, over the last $8$ days?`,
    options: [r`$28$`, r`$20$`, r`$12$`, r`$30$`],
    correctAnswer: 3,
    explanation: r`The whole is $20(24) = 480$ kilometers and the first part is $12(20) = 240$, so the last $8$ days cover $240$ kilometers, a mean of $30$. The value $28$ assumes equal halves, $2(24) - 20$. The values $20$ and $12$ divide the remaining $240$ by $12$ and by $20$ in place of the $8$ days it belongs to.`,
  },
  [r`How do you find the mean from a frequency table?`]: {
    question: r`A quiz is scored from $0$ to $3$. In a class of $20$ students, $2$ scored $0$, $3$ scored $1$, $5$ scored $2$, and $10$ scored $3$. What is the mean score?`,
    options: [r`$1.5$`, r`$2.15$`, r`$2.5$`, r`$5$`],
    correctAnswer: 1,
    explanation: r`The total is $0(2) + 1(3) + 2(5) + 3(10) = 43$ points for $20$ students, so the mean is $43/20 = 2.15$. The value $1.5$ averages the four possible scores and ignores the counts. The value $5$ is the average of the counts, and $2.5$ is the median, the average of the $10$th and $11$th scores.`,
  },
  [r`Several new entries are added at the top value of a frequency table. Can the median change?`]: {
    question: r`Among $15$ families, $6$ have $1$ child, $4$ have $2$ children, and $5$ have $3$ children. Six more families, each with $3$ children, are added to the data. What happens to the median number of children?`,
    options: [r`It rises from $2$ to $3$.`, r`It stays at $2$, as before.`, r`It rises from $2$ to $2.5$.`, r`It rises from $1$ to $2$.`],
    correctAnswer: 0,
    explanation: r`With $15$ families the median is the $8$th value, which is $2$ (values $7$ through $10$). With $21$ families it is the $11$th value, and the cumulative counts $6$, $10$, $21$ put that in the row for $3$. Staying at $2$ assumes values added at the top cannot move the middle position. A median of $2.5$ averages two rows although $21$ is odd, and starting from $1$ misreads the first median.`,
  },
  [r`Two data sets have the same mean and the same median. How do you compare their standard deviations?`]: {
    question: r`Set F is $8, 9, 10, 11, 12$ and set G is $2, 6, 10, 14, 18$. Both sets have a mean of $10$ and a median of $10$. Which statement about their standard deviations is true?`,
    options: [
      r`They are equal, because the two sets have the same mean and median.`,
      r`F has the greater one, because its values lie closer to the mean.`,
      r`G has the greater one, because its values lie farther from the mean.`,
      r`They cannot be compared unless each one is calculated in full.`,
    ],
    correctAnswer: 2,
    explanation: r`Standard deviation measures how far values typically lie from the mean. G's values are up to $8$ from $10$ and F's are at most $2$ away, so G has the greater standard deviation. Equal means and medians say nothing about spread. Lying closer to the mean makes a standard deviation smaller, not greater, and no calculation is needed when one set is plainly more spread out.`,
  },
  [r`Greatest possible value under a fixed total: five integers in order with a known mean, median, least and greatest value.`]: {
    question: r`Five dogs at a shelter each weigh a whole number of kilograms. Their mean weight is $14$ kilograms and their median weight is $12$ kilograms. The lightest dog weighs $5$ kilograms and the heaviest weighs $25$ kilograms. What is the greatest possible weight, in kilograms, of the second-heaviest dog?`,
    options: [r`$14$`, r`$16$`, r`$25$`, r`$23$`],
    correctAnswer: 3,
    explanation: r`In order the weights are $5, b, 12, d, 25$ with total $5(14) = 70$, so $b + d = 28$. Making $b$ as small as the order allows, $b = 5$, gives $d = 23$, which fits between $12$ and $25$. The value $16$ puts $b$ at its largest, $12$, which gives the least possible $d$. The value $14$ splits the $28$ evenly, and $25$ is the heaviest weight, which would force $b = 3$, below the lightest.`,
  },
  [r`A target mean with whole-number scores: the bound on the next score comes out as a decimal. Which way do you round?`]: {
    question: r`After $4$ games a bowler's mean score is $150$. Scores are whole numbers. The bowler wants a mean of at least $153.5$ over $5$ games. What is the least score in the fifth game that meets this goal?`,
    options: [r`$167$`, r`$168$`, r`$167.5$`, r`$157$`],
    correctAnswer: 1,
    explanation: r`The total so far is $600$ and the goal needs at least $5(153.5) = 767.5$, so the fifth score must be at least $167.5$. An "at least" bound rounds up, giving $168$. The value $167.5$ is not a whole-number score, and $167$ gives a mean of $153.4$, just short. The value $157$ adds the $3.5$-point gap once instead of making it up across all $5$ games.`,
  },
  [r`A mean is given for a list with one value missing, and the question asks for the median.`]: {
    question: r`A coach timed seven swimmers, in seconds. Six of the times were $52$, $55$, $58$, $61$, $64$ and $70$. The mean of all seven times was $59$ seconds. What is the median of the seven times?`,
    options: [r`$58$`, r`$59.5$`, r`$59$`, r`$61$`],
    correctAnswer: 0,
    explanation: r`Seven times with a mean of $59$ total $413$, and the six known times total $360$, so the missing time is $53$. In order the times are $52, 53, 55, 58, 61, 64, 70$, and the median is the fourth, $58$. The value $59.5$ is the median of the six known times, found without inserting the seventh. The value $59$ is the mean, and $61$ takes the fourth of the six known times.`,
  },
}
