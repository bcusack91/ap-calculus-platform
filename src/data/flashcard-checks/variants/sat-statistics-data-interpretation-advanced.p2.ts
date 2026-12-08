import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-statistics-data-interpretation-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A value equal to the mean is added to a data set, or a pair that averages to the mean is removed. What happens to the mean and the median?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The seven values $5$, $8$, $11$, $14$, $17$, $20$ and $23$ have a mean of $14$. The values $8$ and $20$ are removed. Which statement describes the effect on the mean and the median?`,
        options: [
          r`The mean is unchanged and the median is unchanged.`,
          r`The mean is unchanged and the median falls by $3$.`,
          r`The mean falls by $4$ and the median is unchanged.`,
          r`The mean is unchanged and the median rises by $3$.`,
        ],
        correctAnswer: 0,
        explanation: r`The removed pair averages $14$, the mean, so the other five still have a mean of $\frac{98 - 28}{5} = 14$. One value left from each side of the middle, so $5, 11, 14, 17, 23$ still has median $14$. A fall or rise of $3$ takes $11$ or $17$ as the new median without re-sorting, and a fall of $4$ divides the removed $28$ by the old count of $7$.`,
      },
      {
        question: r`The values $4$, $9$, $10$, $15$ and $22$ are joined by a sixth value, and the mean of the six values equals the mean of the original five. What is the median of the six values?`,
        options: [r`$10$`, r`$12$`, r`$11$`, r`$13.5$`],
        correctAnswer: 2,
        explanation: r`The five values total $60$, a mean of $12$, so the mean stays at $12$ only if the new value is $12$. The six ordered values $4, 9, 10, 12, 15, 22$ have median $(10 + 12)/2 = 11$. The value $10$ is the old median, never rechecked, $12$ takes the new value as the median, and $13.5$ averages the wrong middle pair, $12$ and $15$.`,
      },
    ],
  },
  [r`The least value in a list is replaced by a larger value. When does the median change?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In the list $3$, $7$, $12$, $16$, $21$, the least value, $3$, is replaced by a new value. Which new value leaves the median at $12$?`,
        options: [r`$14$`, r`$18$`, r`$25$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`The median stays $12$ only if the new value lands at or below $12$: with $10$ the sorted list is $7, 10, 12, 16, 21$. With $14$ the sorted list is $7, 12, 14, 16, 21$ and the median becomes $14$. With $18$ or $25$ the new value lands above $16$ as well, and the median becomes $16$.`,
      },
      {
        question: r`A list has an odd number of different values. Its least value is replaced by a larger value. Which statement about the median is always true?`,
        options: [
          r`The median never changes, because only the least value was edited.`,
          r`The median rises only if the new value lands above the old median.`,
          r`The median always rises by the same amount as the mean does.`,
          r`The median rises whenever the new value is greater than the mean.`,
        ],
        correctAnswer: 1,
        explanation: r`The median is a position, so it moves only when the new value crosses the middle: landing at or below the old median leaves the middle value in place. The claim that it never changes ignores a new value that crosses the middle. The mean moves by the change divided by the count, which says nothing about the median's shift, and a new value can be above the mean yet still below the median.`,
      },
    ],
  },
  [r`Groups are given as percents: $20$ percent of members average $30$ visits and the rest average $10$. What is the overall mean?`]: {
    kind: 'calc',
    more: [
      {
        question: r`At a school, $25$ percent of students ride a bus, with a mean trip of $40$ minutes. The rest walk, with a mean trip of $12$ minutes. What is the mean trip time, in minutes, for all students?`,
        options: [r`$26$`, r`$19$`, r`$33$`, r`$28$`],
        correctAnswer: 1,
        explanation: r`The percents are the weights: $0.25(40) + 0.75(12) = 10 + 9 = 19$. The value $26$ is the plain average of $40$ and $12$, which ignores that walkers are the larger group. The value $33$ swaps the weights, and $28$ is the difference between the two means.`,
      },
      {
        question: r`Members of a gym are either regular members, who visit a mean of $10$ times a month, or premium members, who visit a mean of $30$ times a month. The mean for all members is $16$ visits. What percent of the members are premium members?`,
        options: [r`$70$`, r`$37.5$`, r`$6$`, r`$30$`],
        correctAnswer: 3,
        explanation: r`If $p$ is the premium share, $10(1 - p) + 30p = 16$, so $20p = 6$ and $p = 0.30$, or $30$ percent. The value $70$ is the regular share, the lever read backward. The value $6$ is the distance from $10$ to $16$, not a share, and $37.5$ divides that $6$ by the overall mean of $16$.`,
      },
      {
        question: r`In a club, $80$ percent of the members attend a mean of $5$ events a year. The mean for all members is $7$ events. What is the mean number of events for the other $20$ percent?`,
        options: [r`$15$`, r`$9$`, r`$3$`, r`$7.5$`],
        correctAnswer: 0,
        explanation: r`Weight the groups: $0.80(5) + 0.20m = 7$, so $0.20m = 3$ and $m = 15$. The value $9$ assumes two equal groups, $2(7) - 5$. The value $3$ stops before dividing by $0.20$, and $7.5$ swaps the weights, $\frac{7 - 0.20(5)}{0.80}$.`,
      },
      {
        question: r`At a help desk, $40$ percent of calls last a mean of $3$ minutes and the rest last a mean of $90$ seconds. What is the mean call length, in seconds?`,
        options: [r`$135$`, r`$144$`, r`$126$`, r`$55.2$`],
        correctAnswer: 2,
        explanation: r`Convert first: $3$ minutes is $180$ seconds. Then $0.40(180) + 0.60(90) = 72 + 54 = 126$ seconds. The value $135$ is the plain average of $180$ and $90$, and $144$ swaps the weights. The value $55.2$ mixes units, using $3$ for the minutes and $90$ for the seconds.`,
      },
      {
        question: r`Of a store's shoppers, $50$ percent spend a mean of $10$ dollars, $30$ percent spend a mean of $40$ dollars, and $20$ percent spend a mean of $100$ dollars. What is the mean amount, in dollars, spent by all shoppers?`,
        options: [r`$50$`, r`$64$`, r`$40$`, r`$37$`],
        correctAnswer: 3,
        explanation: r`Weight each mean by its share: $0.50(10) + 0.30(40) + 0.20(100) = 5 + 12 + 20 = 37$. The value $50$ is the plain average of the three means. The value $64$ attaches the $50$ percent to the $100$-dollar group and the $20$ percent to the $10$-dollar group, and $40$ is the middle group's mean alone.`,
      },
      {
        question: r`In a class, half the students have a mean score of $60$ and half have a mean score of $80$. If instead $75$ percent of the students were in the group with a mean of $80$ and $25$ percent in the group with a mean of $60$, what would the overall mean be?`,
        options: [r`$70$`, r`$75$`, r`$65$`, r`$5$`],
        correctAnswer: 1,
        explanation: r`With the new weights, $0.25(60) + 0.75(80) = 15 + 60 = 75$. The value $70$ is the old overall mean, which held only while the groups were equal. The value $65$ swaps the weights, and $5$ is the change in the overall mean, not the new mean.`,
      },
    ],
  },
  [r`A part from the whole: $10$ games have a mean of $30$ points and the first $6$ have a mean of $25$. What is the mean of the last $4$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A class of $25$ students has a mean score of $80$. The $10$ students in the front row have a mean of $92$. What is the mean score of the other $15$ students?`,
        options: [r`$68$`, r`$108$`, r`$72$`, r`$43.2$`],
        correctAnswer: 2,
        explanation: r`The whole is $25(80) = 2{,}000$ and the front row is $10(92) = 920$, so the other $15$ total $1{,}080$, a mean of $72$. The value $68$ assumes equal halves, $2(80) - 92$. The values $108$ and $43.2$ divide the $1{,}080$ by $10$ and by $25$ instead of by $15$.`,
      },
      {
        question: r`Over a $30$-day month, a machine ran a mean of $8$ hours a day. In the first $20$ days it ran a total of $140$ hours. What was its mean daily running time, in hours, over the last $10$ days?`,
        options: [r`$10$`, r`$5$`, r`$9$`, r`$7$`],
        correctAnswer: 0,
        explanation: r`The month totals $30(8) = 240$ hours, so the last $10$ days total $240 - 140 = 100$ hours, a mean of $10$. The value $7$ is the mean of the first $20$ days, and $9$ assumes equal halves, $2(8) - 7$. The value $5$ divides the $100$ hours by $20$.`,
      },
      {
        question: r`A runner averaged $6$ minutes per kilometer over a $10$-kilometer race. The first $4$ kilometers took $20$ minutes in total. What was the runner's mean time per kilometer, in seconds, over the last $6$ kilometers?`,
        options: [r`$420$`, r`$240$`, r`$360$`, r`$400$`],
        correctAnswer: 3,
        explanation: r`The race took $10(6) = 60$ minutes, so the last $6$ kilometers took $40$ minutes, which is $2{,}400$ seconds, or $400$ seconds per kilometer. The value $420$ assumes equal halves, $2(6) - 5 = 7$ minutes. The value $240$ divides the $40$ minutes by all $10$ kilometers, and $360$ is the overall mean.`,
      },
      {
        question: r`A park has $40$ trees with a mean height of $15$ meters. The $16$ oaks have a mean height of $18$ meters, and the other trees are maples. By how many meters does the mean height of the oaks exceed the mean height of the maples?`,
        options: [r`$3$`, r`$5$`, r`$13$`, r`$6$`],
        correctAnswer: 1,
        explanation: r`The trees total $40(15) = 600$ meters and the oaks $16(18) = 288$, so the $24$ maples total $312$, a mean of $13$, and $18 - 13 = 5$. The value $3$ compares the oaks with the overall mean, and $13$ is the maple mean itself. The value $6$ assumes equal groups, taking the maple mean to be $2(15) - 18 = 12$.`,
      },
      {
        question: r`A store sold a mean of $50$ bikes a month over $12$ months. In the last $4$ months the mean was $65$ bikes a month. What was the mean for the first $8$ months?`,
        options: [r`$42.5$`, r`$35$`, r`$85$`, r`$57.5$`],
        correctAnswer: 0,
        explanation: r`The year totals $12(50) = 600$ bikes and the last $4$ months $4(65) = 260$, so the first $8$ months total $340$, a mean of $42.5$. The value $35$ assumes equal halves, $2(50) - 65$. The value $85$ divides the $340$ by $4$, and $57.5$ averages $50$ and $65$.`,
      },
      {
        question: r`A class of $30$ students has a mean score of $70$. The $6$ students with the lowest scores, whose mean is $40$, move to another class. What is the mean score of the $24$ students who remain?`,
        options: [r`$62$`, r`$100$`, r`$77.5$`, r`$30$`],
        correctAnswer: 2,
        explanation: r`The class totals $30(70) = 2{,}100$ and the $6$ who left total $240$, so the $24$ who remain total $1{,}860$, a mean of $77.5$. The value $62$ divides the $1{,}860$ by the old count of $30$. The value $100$ assumes equal halves, $2(70) - 40$, and $30$ is the gap between $70$ and $40$.`,
      },
    ],
  },
  [r`How do you find the mean from a frequency table?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Twenty library members reported how many books they checked out last week: $6$ checked out $1$ book, $8$ checked out $2$, $4$ checked out $3$, and $2$ checked out $4$. What is the mean number of books per member?`,
        options: [r`$2.5$`, r`$5$`, r`$42$`, r`$2.1$`],
        correctAnswer: 3,
        explanation: r`Multiply and add: $1(6) + 2(8) + 3(4) + 4(2) = 42$ books for $20$ members, a mean of $2.1$. The value $2.5$ averages the four row labels and ignores the counts, and $5$ averages the counts. The value $42$ is the total, not yet divided by $20$.`,
      },
      {
        question: r`In a frequency table, the value $2$ appears $4$ times, the value $5$ appears $4$ times, and the value $k$ appears $2$ times. The mean of the $10$ values is $5$. What is $k$?`,
        options: [r`$8$`, r`$11$`, r`$22$`, r`$5$`],
        correctAnswer: 1,
        explanation: r`The total is $10(5) = 50$, so $2(4) + 5(4) + 2k = 50$, which gives $2k = 22$ and $k = 11$. The value $8$ makes the three row labels average $5$ and ignores the counts. The value $22$ forgets that $k$ appears twice, and $5$ is the mean itself.`,
      },
      {
        question: r`Twenty people reported their daily commute: $10$ people take $0.5$ hour, $6$ take $1$ hour, and $4$ take $2$ hours. What is the mean commute, in minutes?`,
        options: [r`$70$`, r`$0.95$`, r`$57$`, r`$114$`],
        correctAnswer: 2,
        explanation: r`The total is $0.5(10) + 1(6) + 2(4) = 19$ hours for $20$ people, a mean of $0.95$ hour, which is $57$ minutes. The value $70$ averages the three row labels, $3.5/3$ hours. The value $0.95$ is the mean in hours, and $114$ divides the $19$ hours by $10$ instead of $20$.`,
      },
      {
        question: r`A table shows the value $1$ five times, the value $2$ five times, and the value $3$ ten times. Five more entries of $1$ are then added. What is the mean of all the entries now?`,
        options: [r`$2$`, r`$1.8$`, r`$2.25$`, r`$2.5$`],
        correctAnswer: 0,
        explanation: r`The original total is $5 + 10 + 30 = 45$ for $20$ entries. Adding five $1$s makes $50$ for $25$ entries, a mean of $2$. The value $2.25$ is the old mean, and $1.8$ adds to the count but not to the total. The value $2.5$ adds to the total but not to the count.`,
      },
      {
        question: r`On a test, $2$ students scored $70$, $5$ scored $80$, $8$ scored $90$, and $5$ scored $100$. What is the mean score of the $20$ students?`,
        options: [r`$85$`, r`$88$`, r`$90$`, r`$82$`],
        correctAnswer: 1,
        explanation: r`The total is $70(2) + 80(5) + 90(8) + 100(5) = 1{,}760$ for $20$ students, a mean of $88$. The value $85$ averages the four scores and ignores the counts. The value $90$ is the median and the most common score, not the mean, and $82$ pairs the counts with the scores in reverse order.`,
      },
      {
        question: r`In a frequency table, the value $1$ appears $4$ times, the value $2$ appears $6$ times, and the value $3$ appears $n$ times. The mean of all the values is $2.5$. What is $n$?`,
        options: [r`$3$`, r`$9$`, r`$28$`, r`$18$`],
        correctAnswer: 3,
        explanation: r`The total is $4 + 12 + 3n$ and the count is $10 + n$, so $16 + 3n = 2.5(10 + n) = 25 + 2.5n$, which gives $0.5n = 9$ and $n = 18$. The value $3$ keeps the count at $10$, and $9$ stops before dividing by $0.5$. The value $28$ is the total number of values, not $n$.`,
      },
    ],
  },
  [r`Several new entries are added at the top value of a frequency table. Can the median change?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Fifteen students reported how many clubs they belong to: $1$ club, $9$ students; $2$ clubs, $3$; $3$ clubs, $2$; $4$ clubs, $1$. Six more students, each in $4$ clubs, are added. By how much does the median increase?`,
        options: [r`$1$`, r`$0$`, r`$3$`, r`$0.5$`],
        correctAnswer: 0,
        explanation: r`With $15$ students the median is the $8$th value, which is $1$. With $21$ it is the $11$th, and the cumulative counts $9$, $12$ put that in the row for $2$, so the median rises by $1$. The value $0$ assumes entries added at the top cannot move the middle position. The value $3$ jumps to the added value, and $0.5$ averages two rows although $21$ is odd.`,
      },
      {
        question: r`A table shows $6$ entries of $0$, $4$ entries of $1$ and $5$ entries of $2$, so the median is $1$. What is the least number of entries of $2$ that must be added for the median to become $2$?`,
        options: [r`$5$`, r`$21$`, r`$6$`, r`$1$`],
        correctAnswer: 2,
        explanation: r`The first $10$ entries are $0$ or $1$, so every middle position must be past the $10$th. With $6$ added, $21$ entries put the median at the $11$th, which is $2$. Adding $5$ gives $20$ entries, whose two middle values are $1$ and $2$, a median of $1.5$. The value $21$ is the new total, and $1$ assumes any entry at the top moves the median all the way.`,
      },
      {
        question: r`A baseball team scored $5$ runs in $4$ games, $6$ runs in $6$ games, $7$ runs in $6$ games and $8$ runs in $4$ games. Two more games with $8$ runs each are added. By how much does the median number of runs increase?`,
        options: [r`$0$`, r`$0.5$`, r`$1$`, r`$1.5$`],
        correctAnswer: 1,
        explanation: r`With $20$ games the median averages the $10$th and $11$th values, $6$ and $7$, so it is $6.5$. With $22$ games it averages the $11$th and $12$th, both $7$, so the median rises by $0.5$. The value $0$ assumes the added games cannot move the middle. The value $1$ takes the old median to be $6$, from the $10$th value alone, and $1.5$ takes the new median to be $8$, the added value.`,
      },
      {
        question: r`Nineteen trips were recorded: $10$ minutes, $7$ trips; $20$ minutes, $5$; $30$ minutes, $4$; $40$ minutes, $3$. Eight more trips of $40$ minutes each are added. What is the new median trip time, in minutes?`,
        options: [r`$20$`, r`$25$`, r`$40$`, r`$30$`],
        correctAnswer: 3,
        explanation: r`With $27$ trips the median is the $14$th value. The cumulative counts run $7$, $12$, $16$, so the $13$th through $16$th values are $30$ and the median is $30$. The value $20$ is the old median, the $10$th of $19$. The value $25$ averages two rows although $27$ is odd, and $40$ is the added value.`,
      },
      {
        question: r`A table shows $2$ entries of $1$, $10$ entries of $2$ and $3$ entries of $3$. Four more entries of $3$ are added. By how much does the median increase?`,
        options: [r`$1$`, r`$0.5$`, r`$0$`, r`$4$`],
        correctAnswer: 2,
        explanation: r`With $15$ entries the median is the $8$th, which is $2$. With $19$ it is the $10$th, and the cumulative counts $2$, $12$ keep that in the long row for $2$, so the median does not change. The middle position moved, but you must check where it lands rather than assume a change. The value $1$ jumps to the next row, $0.5$ averages two rows, and $4$ is the number of entries added.`,
      },
      {
        question: r`A table shows $8$ entries of $0$, $4$ entries of $1$, $4$ entries of $2$ and $4$ entries of $3$. Four more entries of $3$ are added. What is the new median?`,
        options: [r`$1.5$`, r`$1$`, r`$2$`, r`$3$`],
        correctAnswer: 0,
        explanation: r`With $24$ entries the median averages the $12$th and $13$th values. The cumulative counts run $8$, $12$, $16$, so the $12$th value is $1$ and the $13$th is $2$, and the median is $1.5$. The value $1$ is the old median, and $2$ uses only the $13$th value. The value $3$ is the added value.`,
      },
    ],
  },
  [r`Two data sets have the same mean and the same median. How do you compare their standard deviations?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A data set has a mean of $50$ and a standard deviation greater than $0$. Two new values, both equal to $50$, are added. What happens to the standard deviation?`,
        options: [
          r`It stays the same, because the mean does not change.`,
          r`It decreases, because more of the values now sit at the mean.`,
          r`It increases, because the data set now has more values.`,
          r`It stays the same, because the median does not change.`,
        ],
        correctAnswer: 1,
        explanation: r`Standard deviation measures how far values typically lie from the mean. The mean stays $50$ and the two new values lie $0$ from it, so the typical distance shrinks and the standard deviation decreases. An unchanged mean or median says nothing about spread, and more values do not by themselves mean more spread.`,
      },
      {
        question: r`Two bakeries recorded the dozens of loaves left over on each of $20$ days. Bakery P: $1$ dozen on $0$ days, $2$ on $6$, $3$ on $8$, $4$ on $6$, $5$ on $0$. Bakery Q: $1$ dozen on $4$ days, $2$ on $3$, $3$ on $6$, $4$ on $3$, $5$ on $4$. Both have a mean and a median of $3$. Which has the greater standard deviation?`,
        options: [
          r`P, because more of its days are near the mean of $3$.`,
          r`They are equal, because both have mean $3$ and median $3$.`,
          r`P, because its largest count is larger than any count for Q.`,
          r`Q, because more of its days lie far from the mean of $3$.`,
        ],
        correctAnswer: 3,
        explanation: r`Look at where the counts pile up. Q has $8$ of its $20$ days two dozen from the mean, while every day for P is within one dozen of $3$, so Q has the greater standard deviation. Days near the mean make a standard deviation smaller, not greater, and equal centers say nothing about spread. A large count shows where values pile up, not how far they spread.`,
      },
    ],
  },
  [r`Greatest possible value under a fixed total: five integers in order with a known mean, median, least and greatest value.`]: {
    kind: 'calc',
    more: [
      {
        question: r`Five students each read a whole number of books over the summer. The mean is $12$ books and the median is $10$. The fewest read was $4$ and the most was $22$. What is the least possible number of books read by the student who read the second most?`,
        options: [r`$20$`, r`$12$`, r`$14$`, r`$10$`],
        correctAnswer: 2,
        explanation: r`In order the set is $4, b, 10, d, 22$ with total $60$, so $b + d = 24$. To make $d$ small, make $b$ as large as the order allows, $b = 10$, which gives $d = 14$. The value $20$ pushes $b$ down to $4$, which gives the greatest possible $d$. The value $12$ splits the $24$ evenly, and $10$ would force $b = 14$, above the median.`,
      },
      {
        question: r`Five seedlings have whole-number heights in centimeters. Their mean height is $12$ and their median height is $14$. The shortest is $2$ centimeters and the tallest is $20$. What is the greatest possible height, in centimeters, of the second-shortest seedling?`,
        options: [r`$10$`, r`$14$`, r`$12$`, r`$4$`],
        correctAnswer: 0,
        explanation: r`In order the set is $2, b, 14, d, 20$ with total $60$, so $b + d = 24$. The second-largest must be at least the median, $14$, so $b$ is at most $24 - 14 = 10$. The value $14$ uses only the median as a cap on $b$, which would force $d = 10$, below the median. The value $12$ splits the $24$ evenly, which the order also forbids, and $4$ is the least possible value of $b$.`,
      },
      {
        question: r`Five friends each scored a whole number of points in a game, and everyone scored at least $1$ point. The mean score is $10$ and the median is $8$. What is the greatest possible score of the top scorer?`,
        options: [r`$39$`, r`$34$`, r`$40$`, r`$32$`],
        correctAnswer: 3,
        explanation: r`The total is $50$. To make the largest as big as possible, make the others as small as the order allows: $1$, $1$, the median $8$, and $8$ for the fourth number, which cannot be below the median. That leaves $50 - 18 = 32$. The value $39$ puts the fourth number at $1$, below the median, $34$ uses $0$ for the two lowest scores although everyone scored at least $1$, and $40$ leaves out the fourth number.`,
      },
      {
        question: r`Seven runners each ran a whole number of laps; some may have run the same number. The mean is $9$ laps and the median is $8$. The fewest was $2$ laps and the most was $20$. What is the greatest possible number of laps for the runner with the second-highest total?`,
        options: [r`$21$`, r`$20$`, r`$19$`, r`$9$`],
        correctAnswer: 1,
        explanation: r`The total is $63$, so the four unknown numbers sum to $63 - 2 - 8 - 20 = 33$. Pushing the others down to $2$, $2$ and $8$ would leave $21$, but the second-largest cannot exceed the greatest, $20$, so the answer is $20$; the set $2, 2, 3, 8, 8, 20, 20$ works. The value $21$ skips that check, $19$ assumes the totals must differ, and $9$ is the least possible value.`,
      },
      {
        question: r`Five boxes each hold a whole number of books. The mean is $11$ books and the median is $12$. The emptiest box holds $5$ books. What is the least possible number of books in the fullest box?`,
        options: [r`$13$`, r`$14$`, r`$17$`, r`$26$`],
        correctAnswer: 0,
        explanation: r`In order the set is $5, b, 12, d, e$ with total $55$, so $b + d + e = 38$. To keep $e$ small, make $b$ as large as the order allows, $12$, and share the remaining $26$ as evenly as the order allows: $d = e = 13$. The value $14$ puts $d$ at $12$, $17$ starts from $b = 5$, and $26$ is the sum of the two largest numbers.`,
      },
      {
        question: r`A shop sells five items, each at a different whole-number price in dollars. The mean price is $15$ dollars and the median is $14$ dollars. The cheapest costs $6$ dollars and the most expensive $30$ dollars. What is the greatest possible price, in dollars, of the second most expensive item?`,
        options: [r`$19$`, r`$15$`, r`$18$`, r`$25$`],
        correctAnswer: 2,
        explanation: r`In order the set is $6, b, 14, d, 30$ with total $75$, so $b + d = 25$. The prices are different, so $b$ is at least $7$, which gives $d = 18$; the set $6, 7, 14, 18, 30$ works. The value $19$ lets $b$ equal the cheapest price, $15$ is the least possible value of $d$, and $25$ is the sum of $b$ and $d$.`,
      },
    ],
  },
  [r`A target mean with whole-number scores: the bound on the next score comes out as a decimal. Which way do you round?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Over $6$ days a courier's mean route time was $42$ minutes. Route times are whole minutes. What is the longest seventh route that keeps the mean for all $7$ days at most $40.5$ minutes?`,
        options: [r`$32$`, r`$31.5$`, r`$39$`, r`$31$`],
        correctAnswer: 3,
        explanation: r`The total so far is $6(42) = 252$ and the limit is $7(40.5) = 283.5$, so the seventh route can take at most $31.5$ minutes. An at-most bound rounds down, giving $31$. The value $32$ rounds to the nearest and breaks the limit, and $31.5$ is not a whole number of minutes. The value $39$ subtracts the $1.5$-minute gap once instead of making it up across all the days.`,
      },
      {
        question: r`A student's $9$ quiz scores, each a whole number out of $10$, have a mean of $7$. What is the least score on the tenth quiz that gives a mean of at least $7.25$ for all $10$ quizzes?`,
        options: [r`$9$`, r`$10$`, r`$9.5$`, r`$7.5$`],
        correctAnswer: 1,
        explanation: r`The total so far is $63$ and the goal needs at least $10(7.25) = 72.5$, so the tenth score must be at least $9.5$. An at-least bound rounds up, giving $10$. The value $9$ rounds down and falls short, and $9.5$ is not a possible score. The value $7.5$ adds the $0.25$ gap once instead of making it up across all $10$ quizzes.`,
      },
      {
        question: r`Eight donors gave a mean of $23$ dollars each. Gifts are whole dollars. What is the least the ninth donor can give, in dollars, for the mean of all $9$ gifts to be at least $24.6$ dollars?`,
        options: [r`$37$`, r`$37.4$`, r`$38$`, r`$26.2$`],
        correctAnswer: 2,
        explanation: r`The total so far is $8(23) = 184$ and the goal needs at least $9(24.6) = 221.4$, so the ninth gift must be at least $37.4$ dollars. An at-least bound rounds up, giving $38$. The value $37$ rounds down and falls short, and $37.4$ is not a whole number of dollars. The value $26.2$ adds the $1.6$ gap once instead of making it up across all $9$ gifts.`,
      },
      {
        question: r`A driver made $11$ trips with a mean of $18$ stops per trip. What is the greatest number of stops on a twelfth trip that keeps the mean for all $12$ trips at most $17.6$?`,
        options: [r`$13$`, r`$14$`, r`$13.2$`, r`$17.2$`],
        correctAnswer: 0,
        explanation: r`The total so far is $11(18) = 198$ and the limit is $12(17.6) = 211.2$, so the twelfth trip can have at most $13.2$ stops. Stops are whole numbers and the bound is a maximum, so the answer is $13$. The value $14$ rounds the wrong way and pushes the mean above $17.6$, and $13.2$ is not a whole number. The value $17.2$ subtracts the $0.4$ gap once.`,
      },
      {
        question: r`After $3$ tests a student's mean score is $80$. Scores are whole numbers. What is the least score on the fourth test that gives a mean of at least $81.6$ over all $4$ tests?`,
        options: [r`$86$`, r`$86.4$`, r`$83.2$`, r`$87$`],
        correctAnswer: 3,
        explanation: r`The total so far is $240$ and the goal needs at least $4(81.6) = 326.4$, so the fourth score must be at least $86.4$. Rounding to the nearest gives $86$, which falls short with a mean of $81.5$, so the at-least bound rounds up to $87$. The value $86.4$ is not a possible score, and $83.2$ adds the $1.6$ gap once instead of making it up across all $4$ tests.`,
      },
      {
        question: r`A cyclist's first $4$ laps of a track took a mean of $1$ minute $5$ seconds each. Lap times are whole seconds. What is the slowest fifth lap, in seconds, that keeps the mean for all $5$ laps at most $64.3$ seconds?`,
        options: [r`$62$`, r`$61$`, r`$61.5$`, r`$63.6$`],
        correctAnswer: 1,
        explanation: r`First, $1$ minute $5$ seconds is $65$ seconds, so the total so far is $260$ seconds. The limit is $5(64.3) = 321.5$, so the fifth lap can take at most $61.5$ seconds, which rounds down to $61$. The value $62$ rounds the wrong way and breaks the limit, $61.5$ is not a whole number of seconds, and $63.6$ subtracts the $0.7$-second gap once.`,
      },
    ],
  },
  [r`A mean is given for a list with one value missing, and the question asks for the median.`]: {
    kind: 'calc',
    more: [
      {
        question: r`Five of six values are $12$, $15$, $21$, $26$ and $30$. The mean of all six values is $20$. What is the median of the six values?`,
        options: [r`$18.5$`, r`$16$`, r`$20$`, r`$21$`],
        correctAnswer: 0,
        explanation: r`Six values with a mean of $20$ total $120$, and the five known values total $104$, so the missing value is $16$. In order the values are $12, 15, 16, 21, 26, 30$, and the median is $(16 + 21)/2 = 18.5$. The value $16$ is the missing value, $20$ is the mean, and $21$ is the median of the five known values.`,
      },
      {
        question: r`A plant was measured for five weeks. Four of its weekly growth amounts, in millimeters, were $2$, $8$, $15$ and $19$, and the mean of all five was $12$ millimeters. What is the median weekly growth, in millimeters?`,
        options: [r`$16$`, r`$12$`, r`$15$`, r`$11.5$`],
        correctAnswer: 2,
        explanation: r`Five weeks at a mean of $12$ total $60$, and the four known weeks total $44$, so the missing week is $16$. In order the amounts are $2, 8, 15, 16, 19$, and the median is the third, $15$. The value $16$ is the missing week, $12$ is the mean, and $11.5$ is the median of the four known weeks.`,
      },
      {
        question: r`Five of six values are $10$, $14$, $18$, $22$ and $40$. The mean of all six values is $20$. By how much does the mean of the six values exceed their median?`,
        options: [r`$2$`, r`$3$`, r`$4$`, r`$17$`],
        correctAnswer: 1,
        explanation: r`The six values total $120$ and the five known total $104$, so the missing value is $16$. In order the values are $10, 14, 16, 18, 22, 40$, so the median is $17$ and the gap is $20 - 17 = 3$. The value $2$ uses $18$, the median of the five known values, and $4$ uses the missing value, $16$, as the median. The value $17$ is the median itself.`,
      },
      {
        question: r`A store's sales on five days had a mean of $10$ items. Four of the days had $5$, $7$, $8$ and $12$ sales. What is the median number of sales for the five days?`,
        options: [r`$10$`, r`$7.5$`, r`$18$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`Five days at a mean of $10$ total $50$, and the four known days total $32$, so the fifth day had $18$ sales. In order the values are $5, 7, 8, 12, 18$, and the median is $8$. The value $10$ is the mean, $7.5$ is the median of the four known days, and $18$ is the missing value.`,
      },
      {
        question: r`A data set has six values. Four of them are $4$, $6$, $11$ and $13$, and the other two are equal to each other. The mean of all six values is $9$. What is the median of the six values?`,
        options: [r`$10$`, r`$20$`, r`$9$`, r`$8.5$`],
        correctAnswer: 0,
        explanation: r`The six values total $54$ and the four known total $34$, so the two equal values sum to $20$ and are $10$ each. In order the values are $4, 6, 10, 10, 11, 13$, and the median is $(10 + 10)/2 = 10$. The value $20$ is the sum of the two missing values, $9$ is the mean, and $8.5$ is the median of the four known values.`,
      },
      {
        question: r`Five tasks had a mean time of $8$ minutes. Four of them took $2$, $4$, $9$ and $13$ minutes. What is the median task time, in seconds?`,
        options: [r`$480$`, r`$390$`, r`$540$`, r`$720$`],
        correctAnswer: 2,
        explanation: r`Five tasks at a mean of $8$ minutes total $40$ minutes, and the four known tasks total $28$, so the fifth took $12$ minutes. In order the times are $2, 4, 9, 12, 13$, so the median is $9$ minutes, or $540$ seconds. The value $480$ is the mean in seconds, $390$ is the median of the four known times, $6.5$ minutes, and $720$ is the missing time.`,
      },
    ],
  },
}
