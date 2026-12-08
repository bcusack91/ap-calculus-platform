import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-data-statistics-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`One group in a table is merged into another, and the combined group continues "at the same rate as the current" group it joins. Which rate do you use?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Of the $150$ students in the morning section of a course, $90$ passed. Of the $50$ students in the evening section, $45$ passed. Next term the evening section will be merged into the morning section. If the resulting $200$ students pass at the same rate as the current morning section, how many are expected to pass?`,
        options: [r`$90$`, r`$135$`, r`$120$`, r`$180$`],
        correctAnswer: 2,
        explanation: r`The question names the current morning rate, $90/150 = 0.60$, and $0.60 \times 200 = 120$. The value $135$ adds the two current counts, $90 + 45$, which lets the evening students keep their own rate. The value $180$ applies the evening rate $0.90$ to all $200$ students, and $90$ is the current morning count with nobody added.`,
      },
      {
        question: r`The North depot delivered $204$ of its $240$ packages on time. The South depot delivered $120$ of its $160$ packages on time. All $240$ North packages will be moved to the South depot. If the resulting $400$ South packages are delivered on time at the same rate as the current South packages, how many are expected to be on time?`,
        options: [r`$300$`, r`$324$`, r`$340$`, r`$120$`],
        correctAnswer: 0,
        explanation: r`The rate named is the current South rate, $120/160 = 0.75$, and $0.75 \times 400 = 300$. The value $324$ adds the two current counts, $204 + 120$, as if the North packages kept the North rate. The value $340$ applies the North rate $0.85$, the rate of the group being moved, and $120$ is the current South count alone.`,
      },
      {
        question: r`In Class A, $60$ of the $80$ members attend weekly. In Class B, $20$ of the $40$ members attend weekly. Class B will be merged into Class A. If the resulting $120$ members attend weekly at the same rate as the current Class A members, how many more weekly attendees are expected than the two classes have now?`,
        options: [r`$20$`, r`$30$`, r`$90$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`The current Class A rate is $60/80 = 0.75$, so $0.75 \times 120 = 90$ weekly attendees are expected. The two classes now have $60 + 20 = 80$, so the increase is $10$. The value $90$ is the expected count, the intermediate value. The value $30$ is the number of former Class B members expected to attend, and $20$ is their current count.`,
      },
      {
        question: r`At the East farm, $400$ of the $500$ seedlings survived. At the West farm, $150$ of the $300$ seedlings survived. Next year the West farm's $300$ seedlings will be planted at the East farm instead. If the resulting $800$ seedlings survive at the same rate as the current East seedlings, how many are expected to survive?`,
        options: [r`$240$`, r`$400$`, r`$550$`, r`$640$`],
        correctAnswer: 3,
        explanation: r`The rate named is the current East rate, $400/500 = 0.80$, and $0.80 \times 800 = 640$. The value $550$ adds the two current counts, $400 + 150$, which lets the West seedlings keep their weaker rate. The value $400$ applies the West rate $0.50$ to all $800$, and $240$ counts only the survivors among the $300$ seedlings that moved.`,
      },
      {
        question: r`At Shop A, $60$ of the $240$ customers used a coupon. At Shop B, $54$ of the $120$ customers used a coupon. Shop B will close and its customers will go to Shop A. If the resulting $360$ customers use coupons at the same rate as the current Shop A customers, how many of the $360$ are expected not to use a coupon?`,
        options: [r`$90$`, r`$270$`, r`$198$`, r`$246$`],
        correctAnswer: 1,
        explanation: r`The current Shop A coupon rate is $60/240 = 0.25$, so $0.75$ of the $360$ customers, which is $270$, are expected not to use one. The value $90$ is the number expected to use a coupon. The value $246$ subtracts the two current counts, $360 - 114$, and $198$ applies Shop B's rate of $0.45$ to all $360$.`,
      },
      {
        question: r`After Team B's $80$ members joined Team A, the combined team had $200$ members. At the rate at which Team A's original members renewed last year, $150$ of the $200$ are expected to renew this year. How many of Team A's original members renewed last year?`,
        options: [r`$60$`, r`$90$`, r`$70$`, r`$150$`],
        correctAnswer: 1,
        explanation: r`The rate is $150/200 = 0.75$, and it is Team A's own rate. Team A had $200 - 80 = 120$ original members, so $0.75 \times 120 = 90$ renewed. The value $60$ applies the rate to the $80$ members who joined, and $70$ subtracts those $80$ members from the expected count. The value $150$ is the expected count for the combined team.`,
      },
    ],
  },
  [r`Same Rates, New Size: a group will have a new total "with the same rates as in the table." How do you find the expected count in one category?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A food truck's row in a table of last week's orders reads Tacos $84$, Bowls $42$, Salads $14$, Total $140$. Next week the truck expects $400$ orders, with the same rates as in the table. About how many bowl orders are expected?`,
        options: [r`$42$`, r`$120$`, r`$200$`, r`$302$`],
        correctAnswer: 1,
        explanation: r`Bowls are $42/140 = 0.30$ of the truck's orders, so expect $0.30 \times 400 = 120$. The value $200$ uses $42/84$, the ratio of bowls to tacos, as if it were a share of all orders. The value $302$ adds the $260$ extra orders to the bowl count, and $42$ leaves the count unscaled.`,
      },
      {
        question: r`A clinic's row in a table reads Attended $120$, Rescheduled $30$, No-show $50$, Total $200$. Of the patients who attended, $25$ percent received a vaccine. Next month the clinic has $300$ appointments, with the same rates. About how many vaccines are expected?`,
        options: [r`$30$`, r`$75$`, r`$45$`, r`$180$`],
        correctAnswer: 2,
        explanation: r`The vaccine rate is a rate among patients who attend, so first find them: $120/200 = 0.60$, and $0.60 \times 300 = 180$ attend. Then $0.25 \times 180 = 45$. The value $75$ applies the $25$ percent to all $300$ appointments. The value $180$ is the expected attendance, the intermediate value, and $30$ is the count from the table left unscaled.`,
      },
      {
        question: r`A club's row in a table reads Renewed $63$, Lapsed $27$, Total $90$. If the rates stay the same, how many members in total would the club need next year to expect $140$ renewals?`,
        options: [r`$200$`, r`$98$`, r`$167$`, r`$467$`],
        correctAnswer: 0,
        explanation: r`The renewal rate is $63/90 = 0.70$, so $0.70 \times N = 140$ and $N = 200$. The value $98$ multiplies $140$ by $0.70$ where it should divide. The value $467$ divides by the lapse rate $0.30$, and $167$ adds the $27$ lapsed members to the target.`,
      },
      {
        question: r`The night shift's row in an inspection table reads No defect $190$, Minor defect $8$, Major defect $2$, Total $200$. Next month the night shift will produce $5{,}000$ units, with the same rates. About how many units with a major defect are expected?`,
        options: [r`$2$`, r`$250$`, r`$53$`, r`$50$`],
        correctAnswer: 3,
        explanation: r`Major defects are $2/200 = 0.01$ of the shift's units, so expect $0.01 \times 5{,}000 = 50$. The value $53$ divides by the $190$ units with no defect, a part-to-part ratio applied to all units. The value $250$ counts minor and major defects together, and $2$ leaves the count unscaled.`,
      },
      {
        question: r`One school's row in a table reads Walk $45$, Bike $30$, Bus $75$, Total $150$. Next year the school expects $500$ students, with the same rates. About how many more students are expected to ride the bus than to walk?`,
        options: [r`$100$`, r`$30$`, r`$150$`, r`$250$`],
        correctAnswer: 0,
        explanation: r`Bus riders are $75/150 = 0.50$ and walkers are $45/150 = 0.30$ of the school, so the gap is $0.20 \times 500 = 100$. The value $30$ is the gap in the table, left unscaled. The value $250$ is the expected number of bus riders and $150$ is the expected number of walkers, both intermediate values.`,
      },
      {
        question: r`A team's row in a table reads Wins $54$, Losses $36$, Total $90$ games. Next season is shortened to $60$ games. With the same rates, about how many wins are expected?`,
        options: [r`$24$`, r`$54$`, r`$36$`, r`$90$`],
        correctAnswer: 2,
        explanation: r`The win rate is $54/90 = 0.60$, so expect $0.60 \times 60 = 36$ wins. The value $24$ is the expected number of losses. The value $90$ multiplies the new total by the ratio of wins to losses, $1.5$, which is not a share of all games, and $54$ leaves the count unscaled.`,
      },
    ],
  },
  [r`A cell's share of a population stays the same while the population grows from 40,000 to 43,000. What is the fast way to find how many MORE fall in that cell?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In a representative sample of $400$ residents of a town, $48$ are retirees who volunteer. The town has $20{,}000$ residents this year and expects $22{,}000$ next year, with the percentage in each category unchanged. How many more retirees who volunteer are expected next year than this year?`,
        options: [r`2,000`, r`2,400`, r`2,640`, r`240`],
        correctAnswer: 3,
        explanation: r`The cell rate is $48/400 = 0.12$, and the town grows by $2{,}000$, so the increase is $0.12 \times 2{,}000 = 240$. The values $2{,}400$ and $2{,}640$ are this year's and next year's counts, the two intermediate values. The value $2{,}000$ is the growth in all residents.`,
      },
      {
        question: r`In a representative sample of $500$ subscribers, $75$ are students on the annual plan. The service has $16{,}000$ subscribers now and expects $14{,}000$ next year, with the percentage in each category unchanged. How many fewer students on the annual plan are expected next year?`,
        options: [r`2,000`, r`300`, r`2,100`, r`2,400`],
        correctAnswer: 1,
        explanation: r`The cell rate is $75/500 = 0.15$, and the service shrinks by $2{,}000$, so the decrease is $0.15 \times 2{,}000 = 300$. The values $2{,}400$ and $2{,}100$ are the counts now and next year, which still have to be subtracted. The value $2{,}000$ is the drop in all subscribers.`,
      },
      {
        question: r`In a representative sample of $200$ employees, $50$ are remote workers with a company laptop. The company has $8{,}000$ employees and expects that number to grow by $10$ percent, with the percentage in each category unchanged. How many more remote workers with a company laptop are expected?`,
        options: [r`800`, r`2,000`, r`200`, r`2,200`],
        correctAnswer: 2,
        explanation: r`The cell rate is $50/200 = 0.25$, and the growth is $10$ percent of $8{,}000$, which is $800$, so the increase is $0.25 \times 800 = 200$. The values $2{,}000$ and $2{,}200$ are the counts before and after the growth. The value $800$ is the growth in all employees.`,
      },
      {
        question: r`In a representative sample of $200$ library users, $10$ are teens who borrow e-books. The percentage in each category is expected to stay the same next year, and the number of teens who borrow e-books is expected to rise by $90$. By how many is the total number of library users expected to grow?`,
        options: [r`1,800`, r`180`, r`450`, r`18,000`],
        correctAnswer: 0,
        explanation: r`The cell rate is $10/200 = 0.05$, and the cell's increase equals the rate times the growth: $0.05 \times G = 90$, so $G = 1{,}800$. The value $450$ multiplies $90$ by $5$ as if the rate were $0.20$. The values $180$ and $18{,}000$ slip a power of ten in dividing by $0.05$.`,
      },
      {
        question: r`In a representative sample of $300$ museum visitors, $90$ are members and $36$ are members who buy a guidebook. Yearly attendance is expected to rise from $45{,}000$ to $50{,}000$, with the percentage in each category unchanged. How many more members who buy a guidebook are expected?`,
        options: [r`2,000`, r`5,400`, r`600`, r`6,000`],
        correctAnswer: 2,
        explanation: r`The cell's share of all visitors is $36/300 = 0.12$, and attendance grows by $5{,}000$, so the increase is $0.12 \times 5{,}000 = 600$. The value $2{,}000$ multiplies the growth by $36/90$, the rate among members, which may not multiply all visitors. The values $5{,}400$ and $6{,}000$ are the two yearly counts.`,
      },
      {
        question: r`In a representative sample of $1{,}000$ households in a region, $40$ are renters with an electric car. The region has $250{,}000$ households this year and expects $262{,}500$ next year, with the percentage in each category unchanged. How many more renters with an electric car are expected next year?`,
        options: [r`10,000`, r`10,500`, r`12,500`, r`500`],
        correctAnswer: 3,
        explanation: r`The cell rate is $40/1{,}000 = 0.04$, and the region grows by $12{,}500$ households, so the increase is $0.04 \times 12{,}500 = 500$. The values $10{,}000$ and $10{,}500$ are this year's and next year's counts. The value $12{,}500$ is the growth in all households.`,
      },
    ],
  },
  [r`A frequency table lists each score and how many students earned it. How do you find the mean score?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In a survey of $10$ households, $4$ have $0$ pets, $3$ have $1$ pet, $2$ have $2$ pets, and $1$ has $4$ pets. What is the mean number of pets per household?`,
        options: [r`$1.1$`, r`$1.75$`, r`$2.5$`, r`$2.75$`],
        correctAnswer: 0,
        explanation: r`Weight each value by its frequency: $4(0) + 3(1) + 2(2) + 1(4) = 11$ pets, and $11/10 = 1.1$. The value $1.75$ averages the four listed values $0, 1, 2, 4$ without their frequencies. The value $2.75$ divides the $11$ pets by the $4$ rows, and $2.5$ divides the $10$ households by the $4$ rows.`,
      },
      {
        question: r`On a test, $3$ students scored $70$, $5$ students scored $80$, and $2$ students scored $90$. What is the mean score of these students?`,
        options: [r`$80$`, r`$81$`, r`$263$`, r`$79$`],
        correctAnswer: 3,
        explanation: r`The total is $3(70) + 5(80) + 2(90) = 790$, and $790/10 = 79$. The value $80$ averages the three listed scores and ignores that more students scored $70$ than $90$. The value $81$ swaps the frequencies of $70$ and $90$, and $263$ divides the total by the $3$ rows.`,
      },
      {
        question: r`A product has $2$ reviews of $1$ star, $4$ reviews of $3$ stars, and $x$ reviews of $5$ stars. The mean rating is $4$ stars. What is the value of $x$?`,
        options: [r`$4$`, r`$6$`, r`$10$`, r`$14$`],
        correctAnswer: 2,
        explanation: r`The total of the ratings is $2(1) + 4(3) + 5x = 14 + 5x$, and the number of reviews is $6 + x$. Setting $\frac{14 + 5x}{6 + x} = 4$ gives $14 + 5x = 24 + 4x$, so $x = 10$. The value $6$ is the number of reviews already listed, and $14$ is their rating total. The value $4$ repeats the mean.`,
      },
      {
        question: r`In a reading survey, $5$ students read $2$ books, $10$ students read $3$ books, and $5$ students read $6$ books. What is the mean number of books read per student?`,
        options: [r`$3.67$`, r`$3.5$`, r`$6.67$`, r`$23.3$`],
        correctAnswer: 1,
        explanation: r`The total is $5(2) + 10(3) + 5(6) = 70$ books for $20$ students, and $70/20 = 3.5$. The value $3.67$ averages the listed values $2, 3, 6$ without their frequencies. The value $23.3$ divides the $70$ books by the $3$ rows, and $6.67$ is the mean of the frequencies.`,
      },
      {
        question: r`A shipment has $6$ crates that each weigh $200$ kilograms and $4$ crates that each weigh $500$ kilograms. What is the mean weight of a crate, in kilograms?`,
        options: [r`$5$`, r`$350$`, r`$1{,}600$`, r`$320$`],
        correctAnswer: 3,
        explanation: r`The total weight is $6(200) + 4(500) = 3{,}200$ kilograms for $10$ crates, and $3{,}200/10 = 320$. The value $350$ averages the two listed weights, although there are more light crates than heavy ones. The value $1{,}600$ divides the total by the $2$ rows, and $5$ is the mean of the frequencies.`,
      },
      {
        question: r`Over a season, a team scored $0$ goals in $5$ games, $1$ goal in $8$ games, $2$ goals in $4$ games, and $3$ goals in $3$ games. What is the team's mean number of goals per game?`,
        options: [r`$1.5$`, r`$1.25$`, r`$5$`, r`$6.25$`],
        correctAnswer: 1,
        explanation: r`The total is $5(0) + 8(1) + 4(2) + 3(3) = 25$ goals in $20$ games, and $25/20 = 1.25$. The value $1.5$ averages the listed values $0, 1, 2, 3$ without their frequencies. The value $6.25$ divides the $25$ goals by the $4$ rows, and $5$ is the mean of the frequencies.`,
      },
    ],
  },
  [r`Two data sets have the same mean. How do you tell which has the larger standard deviation without computing it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A data set of $20$ different test scores has a mean of $50$. Two more scores, both equal to $50$, are added to the data set. What happens to the standard deviation?`,
        options: [r`It decreases, because the new values sit at the mean.`, r`It increases, because the set now has more values.`, r`It stays the same, because the mean does not change.`, r`It stays the same, because the range does not change.`],
        correctAnswer: 0,
        explanation: r`Standard deviation describes the typical distance of the values from the mean. Two new values at distance zero lower that typical distance, so the standard deviation decreases. More values do not by themselves mean more spread, and an unchanged mean or range does not fix the spread of the values in between.`,
      },
      {
        question: r`Each of two classes has $20$ students and a mean test score of $75$. In class A, every score is $74$, $75$ or $76$. In class B, half of the scores are $60$ and half are $90$. Which statement must be true?`,
        options: [r`The standard deviations are equal, since the class sizes are equal.`, r`The standard deviations are equal, since the class means are equal.`, r`The standard deviation of class B is greater than that of class A.`, r`The standard deviation of class A is greater than that of class B.`],
        correctAnswer: 2,
        explanation: r`Every score in class B is $15$ points from the mean, and every score in class A is within $1$ point of it, so class B has the greater standard deviation. Scores packed close to the mean give a small standard deviation, not a large one. Equal means and equal class sizes say nothing about how far the scores sit from the mean.`,
      },
    ],
  },
  [r`An outlier far above the other values is removed from a data set. What happens to the mean, median, range, and standard deviation?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The data set $3, 4, 5, 6, 7$ has a mean of $5$ and a median of $5$. The value $60$ is added to the data set. Which statement describes the effect?`,
        options: [r`The median increases by more than the mean does.`, r`The mean increases by more than the median does.`, r`The mean and the median increase by the same amount.`, r`The mean increases and the median does not change.`],
        correctAnswer: 1,
        explanation: r`With $60$ included, the mean becomes $85/6$, about $14.2$, and the median becomes the average of $5$ and $6$, which is $5.5$. The mean rises by about $9$ and the median by only $0.5$, because the median depends on the middle positions and not on the size of the extreme value. The median does change slightly here, since the number of values is now even.`,
      },
      {
        question: r`After one value was removed from a data set, the range fell from $85$ to $20$, the mean fell from $46$ to $40$, and the median fell from $41$ to $40$. Which kind of value was most likely removed?`,
        options: [r`A value far above the other values`, r`A value far below the other values`, r`A value equal to the old median`, r`A value equal to the old mean`],
        correctAnswer: 0,
        explanation: r`A large drop in the range with a fall in the mean and almost no change in the median is the signature of removing an outlier far above the rest. Removing a value far below the others would also shrink the range, but the mean would rise. Removing a value in the middle of the data would leave the range unchanged.`,
      },
    ],
  },
  [r`A histogram is strongly skewed right (a long tail of large values). How do the mean and median compare, and which describes a typical value?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Most students scored $9$ or $10$ on a $10$-point quiz, but a few students scored below $3$. Which measure better describes a typical score, and why?`,
        options: [r`The median, because the few low scores pull the mean down`, r`The mean, because the few low scores pull the median down`, r`The median, because the few low scores pull the mean up`, r`The mean, because the many high scores pull the median up`],
        correctAnswer: 0,
        explanation: r`The tail here is on the left, toward small values, so the mean is pulled down toward the tail and sits below the median. The median stays with the bulk of the scores at $9$ or $10$ and so describes a typical score better. Low values cannot pull the mean up, and the median resists a few extreme values.`,
      },
      {
        question: r`For the salaries at a company, the mean is $82$ thousand dollars and the median is $55$ thousand dollars. What does this suggest about the shape of the distribution?`,
        options: [r`It is symmetric, with no long tail on either side.`, r`It has its tallest bar at the far right of the plot.`, r`It has a long tail of small values, to the left.`, r`It has a long tail of large values, to the right.`],
        correctAnswer: 3,
        explanation: r`The mean is pulled toward a tail and the median is not, so a mean well above the median points to a tail of large values on the right: a few very high salaries. A tail of small values would put the mean below the median, and a symmetric shape would put them close together. The tallest bar shows where salaries are most common, not which way the mean is pulled.`,
      },
    ],
  },
  [r`A random-sample survey estimates 62% with a margin of error of 3%. Which conclusion is justified?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A random sample of $200$ of a city's voters gave an estimate with a margin of error of $6$ percent. The pollster repeats the survey with a random sample of $800$ voters from the same city. What is the most likely effect on the margin of error?`,
        options: [r`The margin of error will most likely be larger.`, r`The margin of error will most likely be the same.`, r`The margin of error will most likely be smaller.`, r`The margin of error will most likely fall to zero.`],
        correctAnswer: 2,
        explanation: r`A larger random sample from the same population gives a more precise estimate, so the margin of error shrinks. It does not grow or stay fixed as the sample grows. It also does not reach zero, because a sample of $800$ is still only part of the city's voters.`,
      },
      {
        question: r`A random sample of the $1{,}200$ students at a school estimates that $30$ percent walk to school, with a margin of error of $5$ percent. Which of the following is a plausible number of students at the school who walk to school?`,
        options: [r`$60$`, r`$390$`, r`$240$`, r`$450$`],
        correctAnswer: 1,
        explanation: r`The plausible range is $25$ to $35$ percent of $1{,}200$, which is $300$ to $420$ students, and $390$ lies inside it. The value $240$ is $20$ percent and $450$ is $37.5$ percent, both outside the range. The value $60$ is $5$ percent of $1{,}200$, the margin of error itself turned into a count.`,
      },
    ],
  },
  [r`A random sample of 300 students at one high school found that most prefer a later start time. To whom does the conclusion apply?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A principal wants to draw a conclusion about the lunch preferences of all $1{,}200$ students at a school. Which survey plan best supports that conclusion?`,
        options: [r`Survey the first 100 students who arrive in the cafeteria.`, r`Survey 100 students picked at random from the ninth grade.`, r`Survey every student who chooses to answer an online poll.`, r`Survey 100 students picked at random from the full roster.`],
        correctAnswer: 3,
        explanation: r`A result generalizes to the population the sample was randomly drawn from, so the sample must be random and drawn from all the students. A random sample of ninth graders supports a conclusion about ninth graders only. The first students to arrive and the students who choose to answer are not random samples, so they may differ from the rest of the school.`,
      },
      {
        question: r`A random sample of $200$ adults who live in one city found that $64$ percent favor building a new library. Which claim goes beyond what the survey supports?`,
        options: [r`About 64 percent of the adults in the city favor it.`, r`More than half of the adults in the city favor it.`, r`About 64 percent of the adults in the state favor it.`, r`Fewer than half of the adults in the city oppose it.`],
        correctAnswer: 2,
        explanation: r`The sample was drawn at random from adults in one city, so its result can be generalized to that city's adults and no further. The claim about adults in the state reaches a population that was not sampled. The three claims about the city's adults all fit an estimate of $64$ percent in favor.`,
      },
    ],
  },
  [r`Students chose whether to join a tutoring program, and those who joined scored higher. What can you conclude?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Researchers randomly assign $80$ volunteers to drink either tea or water before a memory test. The tea group scores higher on average. Which conclusion is supported?`,
        options: [r`For all adults, drinking tea causes higher memory scores.`, r`For these volunteers, the tea likely caused higher scores.`, r`Only an association, since the groups were set at random.`, r`Nothing at all, since the participants were volunteers.`],
        correctAnswer: 1,
        explanation: r`Random assignment makes the two groups alike except for the drink, so it supports a cause-and-effect conclusion for the people in the study. The participants volunteered and were not randomly selected from all adults, so the result cannot be extended to all adults. Random assignment is exactly what allows more than an association to be claimed.`,
      },
      {
        question: r`A coach notices that players who chose to attend extra practices scored more points than players who did not. Which change to the study would allow a cause-and-effect conclusion about extra practice?`,
        options: [r`Randomly assigning players to extra practice or to none`, r`Randomly selecting more players from other local teams`, r`Recording the points of the same players for a full season`, r`Letting the players choose again and repeating the study`],
        correctAnswer: 0,
        explanation: r`Only random assignment supports a causal claim, because it balances the groups on everything else, such as skill and motivation. Randomly selecting more players would help generalize the association to more players, not show cause. A longer record or a repeat in which players still choose for themselves leaves the same self-selection in place.`,
      },
    ],
  },
}
