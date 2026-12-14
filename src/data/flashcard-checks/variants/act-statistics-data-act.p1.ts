import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-statistics-data-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A player scored 14, 6, 21, 9, 6 and 16 points in six games. How do you find the median, and what is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The daily high temperatures in a town for one week, in degrees Fahrenheit, were 41, 38, 45, 52, 38, 47 and 44. What is the median high temperature?`,
        options: [r`52`, r`44`, r`38`, r`41`],
        correctAnswer: 1,
        explanation: r`Sorted, the temperatures are 38, 38, 41, 44, 45, 47, 52, and with 7 values the median is the 4th, 44. 52 is the 4th entry of the unsorted list, 38 is the mode, and 41 is the 3rd sorted value, one place short of the middle.`,
      },
      {
        question: r`A swimmer's times in four trials of a race were 12.6, 11.8, 13.2 and 12.0 seconds. What is the median time, in seconds?`,
        options: [r`12.5`, r`12.4`, r`12.0`, r`12.3`],
        correctAnswer: 3,
        explanation: r`Sorted, the times are 11.8, 12.0, 12.6, 13.2, so the median is the average of the two middle values: $\frac{12.0 + 12.6}{2} = 12.3$. 12.5 averages the middle two entries of the unsorted list (11.8 and 13.2), 12.4 is the mean ($49.6 \div 4$), and 12.0 takes only one middle value.`,
      },
      {
        question: r`The numbers 3, 8, 10, $x$, 15 and 20 are listed in increasing order, and their median is 11. What is the value of $x$?`,
        options: [r`12`, r`11`, r`22`, r`1`],
        correctAnswer: 0,
        explanation: r`With six values the median is the average of the 3rd and 4th, so $\frac{10 + x}{2} = 11$, which gives $10 + x = 22$ and $x = 12$. 11 is the median itself, 22 forgets to subtract the 10, and 1 subtracts 10 from 11 without first doubling.`,
      },
      {
        question: r`A teacher sorts the scores of 36 students from lowest to highest. Which of the following gives the median score?`,
        options: [
          r`The mean of the 17th and 18th scores`,
          r`The mean of the 1st and 36th scores`,
          r`The mean of the 18th and 19th scores`,
          r`The 18th score alone, with no averaging`,
        ],
        correctAnswer: 2,
        explanation: r`With an even count there are two middle scores: 18 scores lie below the 19th and 18 lie above the 18th, so the median is the mean of the 18th and 19th. The 17th and 18th sit one place too low, the 1st and 36th give the midpoint of the range, and the 18th alone ignores that 36 is even.`,
      },
      {
        question: r`The sorted list 4, 7, 9, 15, 20 has a median of 9. The value 2 is added to the list. What is the median of the 6 values?`,
        options: [r`9`, r`9.5`, r`7`, r`8`],
        correctAnswer: 3,
        explanation: r`The new sorted list is 2, 4, 7, 9, 15, 20, and with six values the median is $\frac{7 + 9}{2} = 8$. 9 keeps the old middle value, forgetting that the count changed. 9.5 is the new mean ($57 \div 6$), and 7 takes only one of the two middle values.`,
      },
      {
        question: r`The data set 18, 3, 2, 4, 3 is listed in the order it was collected. What is the positive difference between its mean and its median?`,
        options: [r`4`, r`3`, r`0`, r`16`],
        correctAnswer: 1,
        explanation: r`The mean is $30 \div 5 = 6$. Sorted, the data are 2, 3, 3, 4, 18, so the median is 3 and the difference is $6 - 3 = 3$. 4 uses the middle entry of the unsorted list, 2, as the median. 0 compares the median with the mode, also 3, and 16 is the range.`,
      },
    ],
  },
  [r`The list 6, 6, 9, 14, 16, 21 has mean 12 and median 11.5. The 21 is corrected to 51. What happens to the mean and to the median?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The mean of 8 recorded values is 25. One value was entered as 30 but should have been 70. What is the mean of the corrected values?`,
        options: [r`65`, r`30`, r`20`, r`25`],
        correctAnswer: 1,
        explanation: r`The correction adds 40 to the total, and $40 \div 8 = 5$, so the mean rises from 25 to 30. 65 adds the whole 40 to the mean without sharing it over 8 values, 20 subtracts the 5 instead of adding it, and 25 treats the mean like the median, which a single change may not move.`,
      },
      {
        question: r`A small firm's five salaries, in thousands of dollars, are 40, 42, 45, 47 and 51. A sixth person is hired at 135 thousand dollars. By how many thousand dollars does the mean salary rise?`,
        options: [r`1`, r`90`, r`15`, r`18`],
        correctAnswer: 2,
        explanation: r`The total goes from 225 to 360, so the mean goes from $225 \div 5 = 45$ to $360 \div 6 = 60$, a rise of 15. 1 is the change in the median, from 45 to 46. 90 is how far the new salary sits above the old mean, and 18 divides that 90 by the old count of 5.`,
      },
      {
        question: r`The data set 2, 31, 33, 35, 39 has a mean of 28 and a median of 33. The value 2 is removed. Which statement about the 4 remaining values is true?`,
        options: [
          r`The mean rises by 6.5.`,
          r`The median rises by 6.5.`,
          r`The mean rises by 1.`,
          r`The mean falls by 6.5.`,
        ],
        correctAnswer: 0,
        explanation: r`The remaining values total 138, so the mean is $138 \div 4 = 34.5$, a rise of 6.5. The median becomes $\frac{33 + 35}{2} = 34$, a rise of only 1, so the median did not rise by 6.5 and the mean did not rise by just 1. Removing a value below the mean raises the mean, so it cannot fall.`,
      },
      {
        question: r`The mean of 10 daily step counts, in hundreds, is 50. An 11th day with 160 hundred steps is added. What is the mean of the 11 days, in hundreds of steps?`,
        options: [r`105`, r`66`, r`60`, r`61`],
        correctAnswer: 2,
        explanation: r`The total becomes $10 \times 50 + 160 = 660$, and $660 \div 11 = 60$. 105 averages 50 and 160 as if each counted once, and 66 divides the new total by the old count of 10. 61 shares the 110-point gap over only 10 days instead of 11.`,
      },
      {
        question: r`The list 3, 5, 8, 10, 12, 16 has a mean of 9 and a median of 9. The 16 is changed to 46. What is the median of the new list?`,
        options: [r`14`, r`9`, r`39`, r`10`],
        correctAnswer: 1,
        explanation: r`The two middle values are still 8 and 10, so the median stays $\frac{8 + 10}{2} = 9$; only the largest value changed. 14 is the new mean ($9 + 30 \div 6$), which the outlier does pull. 39 adds the whole change of 30 to the median, and 10 takes only one middle value.`,
      },
      {
        question: r`A data set of 12 values has a median of 40 and a mean of 42. The largest value is increased by 24, and nothing else changes. What are the new mean and median?`,
        options: [
          r`Mean 66, median 40`,
          r`Mean 44, median 42`,
          r`Mean 66, median 64`,
          r`Mean 44, median 40`,
        ],
        correctAnswer: 3,
        explanation: r`The total rises by 24, so the mean rises by $24 \div 12 = 2$, to 44. The median depends only on the 6th and 7th values, which did not change, so it stays 40. A mean of 66 adds all 24 to the mean, and a median of 42 or 64 wrongly moves the median along with the mean.`,
      },
    ],
  },
  [r`After 4 rounds a bowler's mean score is 150. What must the bowler score in round 5 for the mean of all 5 rounds to be 156?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A hiker logged 7 walks with a mean length of 9 kilometers. One walk is deleted from the log as a mistake, and the other 6 walks have a mean length of 8 kilometers. How long was the deleted walk, in kilometers?`,
        options: [r`1`, r`17`, r`8.5`, r`15`],
        correctAnswer: 3,
        explanation: r`The totals are $7 \times 9 = 63$ kilometers before and $6 \times 8 = 48$ after, so the deleted walk was $63 - 48 = 15$ kilometers. 1 is only the change in the mean, 17 adds the two means, and 8.5 averages them; none of these compares the totals.`,
      },
      {
        question: r`To pass a course, a student needs a mean of at least 80 on 4 tests. The first two scores are 72 and 78. What is the lowest mean the student can have on the last two tests?`,
        options: [r`170`, r`85`, r`80`, r`75`],
        correctAnswer: 1,
        explanation: r`The 4 tests must total $4 \times 80 = 320$, and the first two total 150, so the last two need 170 points, a mean of $170 \div 2 = 85$. 170 is the total for the last two tests, not their mean. 80 just repeats the target, and 75 is the mean of the first two tests.`,
      },
      {
        question: r`A family's mean monthly electric bill over 6 months was 90 dollars. The bills for the first 5 months add up to 430 dollars. How many dollars was the 6th bill?`,
        options: [r`110`, r`90`, r`86`, r`540`],
        correctAnswer: 0,
        explanation: r`The 6 bills total $6 \times 90 = 540$ dollars, so the 6th bill is $540 - 430 = 110$. 90 repeats the mean, 86 is the mean of the first 5 bills ($430 \div 5$), and 540 is the total of all 6 bills, not the last one.`,
      },
      {
        question: r`The members of a club have a mean age of 16. A new member who is 26 joins, and the mean age becomes 16.5. How many members did the club have before the new member joined?`,
        options: [r`20`, r`9.5`, r`19`, r`10`],
        correctAnswer: 2,
        explanation: r`With $n$ members, the totals give $16n + 26 = 16.5(n + 1)$, so $0.5n = 9.5$ and $n = 19$ (check: $304 + 26 = 330$ and $330 \div 20 = 16.5$). 20 is the count after the new member joins, 9.5 stops before dividing by 0.5, and 10 is $26 - 16$.`,
      },
      {
        question: r`A gardener weighed 10 pumpkins and found a mean weight of 20 pounds. Two more pumpkins were then weighed, and the mean of all 12 became 21 pounds. What is the mean weight of the two new pumpkins, in pounds?`,
        options: [r`52`, r`21`, r`20.5`, r`26`],
        correctAnswer: 3,
        explanation: r`The totals are $10 \times 20 = 200$ and $12 \times 21 = 252$ pounds, so the two new pumpkins weigh 52 pounds together and 26 pounds on average. 52 is their total, not their mean. 21 is the new mean of all 12 pumpkins, and 20.5 averages the two means.`,
      },
      {
        question: r`A shop's mean daily revenue over a 30-day month was 2,400 dollars. Its revenue for the first 20 days totaled 44,000 dollars. What was its mean daily revenue, in dollars, for the last 10 days?`,
        options: [r`28,000`, r`2,800`, r`2,200`, r`2,400`],
        correctAnswer: 1,
        explanation: r`The month's total is $30 \times 2{,}400 = 72{,}000$ dollars, so the last 10 days brought in $72{,}000 - 44{,}000 = 28{,}000$, a mean of 2,800 per day. 28,000 is the 10-day total, 2,200 is the mean of the first 20 days, and 2,400 is the mean for the whole month.`,
      },
    ],
  },
  [r`A store sold 30 shirts at 12 dollars each and 10 shirts at 20 dollars each. What was the mean price per shirt, and why is 16 wrong?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In a survey, 30 adults watched a mean of 6 hours of television per week and 10 teenagers watched a mean of 10 hours. What is the mean for all 40 people, in hours?`,
        options: [r`8`, r`9`, r`7`, r`280`],
        correctAnswer: 2,
        explanation: r`Rebuild the totals: $30(6) + 10(10) = 280$ hours, and $280 \div 40 = 7$. 8 averages 6 and 10 as if the groups were the same size, 9 swaps the group sizes, and 280 is the total number of hours, not the mean.`,
      },
      {
        question: r`In a course, tests count for 60% of the grade and projects count for 40%. A student averages 75 on tests and 95 on projects. What is the student's grade?`,
        options: [r`85`, r`83`, r`87`, r`170`],
        correctAnswer: 1,
        explanation: r`Multiply each score by its weight and add: $0.60(75) + 0.40(95) = 45 + 38 = 83$. 85 is the plain average of 75 and 95, which ignores that tests count more. 87 swaps the two weights, and 170 adds the two scores.`,
      },
      {
        question: r`In a class, the 12 boys have a mean height of 150 cm and the 18 girls have a mean height of 155 cm. What is the mean height, in cm, of all 30 students?`,
        options: [r`152.5`, r`152`, r`155`, r`153`],
        correctAnswer: 3,
        explanation: r`The totals are $12(150) + 18(155) = 1{,}800 + 2{,}790 = 4{,}590$ cm, and $4{,}590 \div 30 = 153$. 152.5 averages the two means as if the groups were equal, and 152 swaps the group sizes. 155 is the girls' mean alone; the combined mean must lie between the two group means.`,
      },
      {
        question: r`A teacher has three classes: 10 students with a mean score of 80, 25 students with a mean of 70, and 5 students with a mean of 90. What is the mean score of all 40 students?`,
        options: [r`75`, r`80`, r`70`, r`85`],
        correctAnswer: 0,
        explanation: r`The totals are $10(80) + 25(70) + 5(90) = 800 + 1{,}750 + 450 = 3{,}000$, and $3{,}000 \div 40 = 75$. 80 averages the three class means equally, and 70 is only the largest class's mean. 85 swaps the sizes of the 70-point and 90-point classes.`,
      },
      {
        question: r`A grade is 30% homework and 70% final exam. A student's homework average is 90. What score on the final exam gives the student a grade of exactly 83?`,
        options: [r`76`, r`56`, r`80`, r`83`],
        correctAnswer: 2,
        explanation: r`Homework contributes $0.30(90) = 27$, so $27 + 0.70E = 83$, $0.70E = 56$ and $E = 80$. 76 treats the two parts as equal weights ($\frac{90 + E}{2} = 83$). 56 stops before dividing by 0.70, and 83 just repeats the target grade.`,
      },
      {
        question: r`A coffee blend mixes 3 pounds of beans costing 8 dollars per pound with 1 pound of beans costing 12 dollars per pound. What is the cost of the blend, in dollars per pound?`,
        options: [r`10`, r`11`, r`36`, r`9`],
        correctAnswer: 3,
        explanation: r`The blend costs $3(8) + 1(12) = 36$ dollars for 4 pounds, or $36 \div 4 = 9$ dollars per pound. 10 averages 8 and 12 as if equal amounts were used, 11 swaps the amounts, and 36 is the total cost of the blend, not the cost per pound.`,
      },
    ],
  },
  [r`A line graph shows the temperature at 8 a.m. (54°), 10 a.m. (60°), noon (71°) and 2 p.m. (75°). Between which two readings did the temperature rise the most?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A line graph shows a stock's closing price, in dollars: 40 on Monday, 46 on Tuesday, 44 on Wednesday, 52 on Thursday and 53 on Friday. Between which two consecutive days did the price rise the most?`,
        options: [r`Monday to Tuesday`, r`Wednesday to Thursday`, r`Thursday to Friday`, r`Tuesday to Wednesday`],
        correctAnswer: 1,
        explanation: r`The daily changes are +6, -2, +8 and +1 dollars, so the biggest rise, the steepest upward segment, is Wednesday to Thursday. Thursday to Friday ends at the highest price but rises only 1 dollar. Monday to Tuesday rises 6, and Tuesday to Wednesday is a fall.`,
      },
      {
        question: r`A line graph shows a tree's height at the end of each of its first 5 years: 2, 3.5, 6, 7 and 7.5 feet. What was the greatest increase in height during a single year, in feet?`,
        options: [r`7.5`, r`5.5`, r`2.5`, r`1.5`],
        correctAnswer: 2,
        explanation: r`The yearly increases are 1.5, 2.5, 1 and 0.5 feet, so the greatest is 2.5, from the end of year 2 to the end of year 3. 7.5 is the highest point on the graph, not a change, 5.5 is the rise over all the years together, and 1.5 is only the first year's rise.`,
      },
      {
        question: r`A line graph shows the water in a tank, in gallons: 20 at 1 p.m., 30 at 3 p.m., 36 at 4 p.m., 52 at 8 p.m. and 55 at 9 p.m. Between which two consecutive readings did the water rise at the greatest rate per hour?`,
        options: [r`1 p.m. to 3 p.m.`, r`4 p.m. to 8 p.m.`, r`8 p.m. to 9 p.m.`, r`3 p.m. to 4 p.m.`],
        correctAnswer: 3,
        explanation: r`The readings are not evenly spaced, so divide each rise by its hours: 10 over 2 is 5, 6 over 1 is 6, 16 over 4 is 4, and 3 over 1 is 3 gallons per hour. The steepest segment is 3 p.m. to 4 p.m. 4 p.m. to 8 p.m. has the biggest total rise but spreads it over 4 hours.`,
      },
      {
        question: r`A line graph shows the fuel in a car's tank, in gallons, at five checkpoints on a trip: 14, 11.5, 10, 6 and 4.5. What was the largest drop between two consecutive checkpoints, in gallons?`,
        options: [r`9.5`, r`4`, r`4.5`, r`2.5`],
        correctAnswer: 1,
        explanation: r`The drops are 2.5, 1.5, 4 and 1.5 gallons, so the largest is 4, between the third and fourth checkpoints. 9.5 is the total drop over the whole trip, 4.5 is the lowest reading, and 2.5 is only the first drop.`,
      },
      {
        question: r`A line graph shows a website's visitors, with the vertical axis labeled "in hundreds": 12 on Monday, 15 on Tuesday, 21 on Wednesday and 23 on Thursday. What was the greatest increase in visitors from one day to the next?`,
        options: [r`6`, r`1,100`, r`600`, r`2,300`],
        correctAnswer: 2,
        explanation: r`The daily rises are 3, 6 and 2 hundred, so the greatest is 6 hundred, or 600 visitors, from Tuesday to Wednesday. 6 forgets the "in hundreds" label, 1,100 is the rise from Monday to Thursday, and 2,300 is Thursday's total, the highest point.`,
      },
      {
        question: r`A line graph shows a theater's ticket sales, in thousands: 120 in 2019, 150 in 2020, 165 in 2021, 200 in 2022 and 210 in 2023. Between which two consecutive years did sales grow the least?`,
        options: [r`2022 to 2023`, r`2020 to 2021`, r`2021 to 2022`, r`2019 to 2020`],
        correctAnswer: 0,
        explanation: r`The yearly increases are 30, 15, 35 and 10 thousand, so the flattest rising segment is 2022 to 2023, even though it reaches the highest point. 2020 to 2021 grew 15 thousand, 2021 to 2022 grew the most, and 2019 to 2020 starts at the lowest point but grew 30 thousand.`,
      },
    ],
  },
  [r`A circle graph shows the favorite sports of 200 students, and the tennis sector is 15%. How many students chose tennis, and what is the sector's central angle?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A circle graph shows the car colors of 300 people in a survey. The sector for red cars is 35% of the circle. What is the central angle of the red sector?`,
        options: [r`35°`, r`126°`, r`105°`, r`234°`],
        correctAnswer: 1,
        explanation: r`The central angle is the fraction times $360^{\circ}$: $0.35 \times 360^{\circ} = 126^{\circ}$. 35° writes the percent as degrees, 105 is the number of people in the sector ($0.35 \times 300$), and 234° is the rest of the circle.`,
      },
      {
        question: r`In a circle graph of a survey, 36 people make up the sector labeled 24%. How many people took the survey?`,
        options: [r`150`, r`1.5`, r`114`, r`864`],
        correctAnswer: 0,
        explanation: r`Work backward: 24% of the group is 36, so the group is $36 \div 0.24 = 150$. 1.5 divides 36 by 24 without turning the percent into a decimal, 114 is the number outside the sector, and 864 multiplies 36 by 24.`,
      },
      {
        question: r`A circle graph shows the clubs that students joined. The chess sector has a central angle of $45^{\circ}$ and represents 30 students. How many students are shown in the whole graph?`,
        options: [r`75`, r`1,350`, r`240`, r`8`],
        correctAnswer: 2,
        explanation: r`A $45^{\circ}$ sector is $\frac{45}{360} = \frac{1}{8}$ of the circle, so the whole graph shows $8 \times 30 = 240$ students. 75 adds the angle to the count, 1,350 multiplies them, and 8 is the number of such sectors in a circle, not a number of students.`,
      },
      {
        question: r`A circle graph shows the answers of 500 people. Sector A has a central angle of $72^{\circ}$, and sector B is labeled 18%. How many more people are in sector A than in sector B?`,
        options: [r`54`, r`90`, r`100`, r`10`],
        correctAnswer: 3,
        explanation: r`Sector A is $\frac{72}{360} = 20\%$ of 500, or 100 people, and sector B is $0.18 \times 500 = 90$ people, so A has 10 more. 54 subtracts the percent from the degrees, mixing two different units. 90 and 100 are the two sectors' counts, not their difference.`,
      },
      {
        question: r`In a circle graph, the sector for people who chose "summer" has a central angle of $54^{\circ}$. What percent of the people chose summer?`,
        options: [r`54%`, r`15%`, r`30%`, r`85%`],
        correctAnswer: 1,
        explanation: r`The percent is the angle's fraction of $360^{\circ}$: $\frac{54}{360} = 0.15$, or 15%. 54% writes the degrees as a percent, 30% divides by 180 instead of 360, and 85% is the rest of the circle.`,
      },
      {
        question: r`A circle graph shows how a town spends its budget of 4 million dollars. The parks sector has a central angle of $90^{\circ}$. How much does the town spend on parks?`,
        options: [r`3 million dollars`, r`3.6 million dollars`, r`4 million dollars`, r`1 million dollars`],
        correctAnswer: 3,
        explanation: r`A $90^{\circ}$ sector is $\frac{90}{360} = \frac{1}{4}$ of the circle, and $\frac{1}{4}$ of 4 million is 1 million dollars. 3 million is the rest of the budget, 3.6 million reads the 90 degrees as 90%, and 4 million is the whole budget.`,
      },
    ],
  },
  [r`A frequency table shows 0, 1, 2 and 3 absences for 5, 8, 4 and 3 students. How do you find the mean and the median?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A dot plot shows the number of books read by 10 students: 1 dot above 1, 3 dots above 2, 4 dots above 3 and 2 dots above 5. What is the mean number of books read?`,
        options: [r`7.25`, r`2.9`, r`2.75`, r`3`],
        correctAnswer: 1,
        explanation: r`Each dot is one student, so the books total $1(1) + 2(3) + 3(4) + 5(2) = 29$, and $29 \div 10 = 2.9$. 7.25 divides by the 4 columns instead of the 10 students, 2.75 averages the column labels 1, 2, 3 and 5, and 3 is the median and the mode.`,
      },
      {
        question: r`A table shows the hours of homework done by 20 students: 6 students did 1 hour, 5 did 2 hours, 4 did 3 hours and 5 did 4 hours. How many students did more homework than the mean?`,
        options: [r`2`, r`14`, r`9`, r`11`],
        correctAnswer: 2,
        explanation: r`The mean is $\frac{1(6) + 2(5) + 3(4) + 4(5)}{20} = \frac{48}{20} = 2.4$ hours, so the students above it did 3 or 4 hours: $4 + 5 = 9$. 2 counts columns instead of students, 14 counts every student with 2 or more hours, and 11 counts the students below the mean.`,
      },
      {
        question: r`A table shows the pages read by 18 students in one evening: 9 students read 10 pages, 3 read 20 pages, 4 read 30 pages and 2 read 40 pages. What is the median number of pages read?`,
        options: [r`25`, r`10`, r`20`, r`15`],
        correctAnswer: 3,
        explanation: r`With 18 values the median is the average of the 9th and 10th. The running totals are 9 and 12, so the 9th value is 10 and the 10th is 20, giving $\frac{10 + 20}{2} = 15$. 25 is the middle of the column labels, 10 is the 9th value and the mode, and 20 is the 10th value alone.`,
      },
      {
        question: r`A table shows 12 quiz scores: 3 students scored 5, 4 scored 6, 4 scored 7 and 1 scored 8, so the median is 6. Two more students then both score 8. What is the median of the 14 scores?`,
        options: [r`6.5`, r`6`, r`7`, r`8`],
        correctAnswer: 0,
        explanation: r`With 14 scores the median is the average of the 7th and 8th. The running totals are now 3, 7, 11 and 14, so the 7th score is 6 and the 8th is 7, giving 6.5. 6 is the old median, 7 is the 8th score alone, and 8 is the score that was added.`,
      },
      {
        question: r`A table shows ratings from 1 to 5 given by 10 people: 3 people gave 1, nobody gave 2, 5 people gave 3, nobody gave 4 and 2 people gave 5. What is the mean rating?`,
        options: [r`5.6`, r`28`, r`3`, r`2.8`],
        correctAnswer: 3,
        explanation: r`The ratings total $1(3) + 3(5) + 5(2) = 28$, and there are 10 people, so the mean is 2.8. 5.6 divides by the 5 columns, columns with no people included. 28 forgets to divide, and 3 is the median (and the average of the labels 1 to 5).`,
      },
      {
        question: r`A table shows the goals scored by 20 players: 8 players scored 0, 1 scored 1, 1 scored 2 and 10 scored 3. Which statement about the data is true?`,
        options: [
          r`The mean is greater than the median.`,
          r`The median is greater than the mean.`,
          r`The mean and the median are equal.`,
          r`The median is greater than the mode.`,
        ],
        correctAnswer: 1,
        explanation: r`The mean is $\frac{0 + 1 + 2 + 30}{20} = \frac{33}{20} = 1.65$. The running totals 8, 9, 10 and 20 put the 10th value at 2 and the 11th at 3, so the median is 2.5, greater than the mean. The mode is 3, which is greater than the median, not less.`,
      },
    ],
  },
  [r`6 customers rate a product 1 and $x$ customers rate it 3. The mean rating is 2.5. How do you find $x$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`On a test, 5 students scored 60 and $x$ students scored 100. The mean score of all the students is 80. What is the value of $x$?`,
        options: [r`1`, r`10`, r`5`, r`20`],
        correctAnswer: 2,
        explanation: r`Put $x$ in the total and in the count: $\frac{300 + 100x}{5 + x} = 80$, so $300 + 100x = 400 + 80x$, $20x = 100$ and $x = 5$. 1 divides by only the 5 known students, 10 is the total number of students, and 20 is how far 100 sits above the mean.`,
      },
      {
        question: r`A jar holds 12 coins worth 5 cents each and $x$ coins worth 25 cents each. The mean value of a coin in the jar is 15 cents. What is the value of $x$?`,
        options: [r`24`, r`12`, r`4.8`, r`120`],
        correctAnswer: 1,
        explanation: r`$\frac{60 + 25x}{12 + x} = 15$ gives $60 + 25x = 180 + 15x$, so $10x = 120$ and $x = 12$. 24 is the total number of coins, 4.8 leaves the $x$ coins out of the count ($\frac{60 + 25x}{12} = 15$), and 120 stops before dividing by 10.`,
      },
      {
        question: r`A dot plot has 4 dots above 2, 6 dots above 5 and $x$ dots above 8. The mean of the data shown is 5. What is the value of $x$?`,
        options: [r`14`, r`1.5`, r`12`, r`4`],
        correctAnswer: 3,
        explanation: r`The values total $4(2) + 6(5) + 8x = 38 + 8x$ and the count is $10 + x$, so $38 + 8x = 50 + 5x$, $3x = 12$ and $x = 4$. 14 is the total number of dots, 1.5 leaves $x$ out of the count, and 12 stops before dividing by 3.`,
      },
      {
        question: r`In a survey on the number of pets owned, $x$ people answered 0, 10 people answered 2 and 5 people answered 4. The mean answer is 1.6. What is the value of $x$?`,
        options: [r`10`, r`25`, r`15`, r`40`],
        correctAnswer: 0,
        explanation: r`The answers total $0x + 2(10) + 4(5) = 40$, and the count is $15 + x$, so $\frac{40}{15 + x} = 1.6$, $15 + x = 25$ and $x = 10$. 25 is the total number of people, 15 counts only the people whose answers were given, and 40 is the total number of pets.`,
      },
      {
        question: r`A team scored 1 goal in each of 8 games and 4 goals in each of $x$ other games. The team's mean is 2.5 goals per game. What is the value of $x$?`,
        options: [r`16`, r`3`, r`8`, r`12`],
        correctAnswer: 2,
        explanation: r`$\frac{8 + 4x}{8 + x} = 2.5$ gives $8 + 4x = 20 + 2.5x$, so $1.5x = 12$ and $x = 8$. 16 is the total number of games, 3 divides by only the 8 known games, and 12 stops before dividing by 1.5.`,
      },
      {
        question: r`In a poll, 10 people rated a movie 5 and $x$ people rated it 2. The mean rating is 3. How many people rated the movie in all?`,
        options: [r`20`, r`90`, r`10`, r`30`],
        correctAnswer: 3,
        explanation: r`$\frac{50 + 2x}{10 + x} = 3$ gives $50 + 2x = 30 + 3x$, so $x = 20$, and the total is $10 + 20 = 30$ people. 20 is $x$ alone, the people who rated it 2, and 10 is only the people who rated it 5. 90 is the total of all the ratings, $50 + 40$.`,
      },
    ],
  },
  [r`In a stem-and-leaf plot, what values does the row 2 | 0 3 3 7 stand for, and how do you find the median of the whole plot?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A stem-and-leaf plot of 10 test scores has the rows 5 | 2 8, then 6 | 0 4 4 9, then 7 | 1 3 6, then 8 | 5. How many of the scores are 70 or higher?`,
        options: [r`3`, r`4`, r`2`, r`10`],
        correctAnswer: 1,
        explanation: r`The scores of 70 or higher are 71, 73, 76 and 85, so there are 4. 3 counts only the leaves on the 7 row and misses 85. 2 counts the rows with stems 7 and 8 instead of their leaves, and 10 is every score in the plot.`,
      },
      {
        question: r`A stem-and-leaf plot has the rows 1 | 2 6, then 2 | 0 4, then 3 | 3. What is the mean of the values in the plot?`,
        options: [r`20`, r`3`, r`33`, r`21`],
        correctAnswer: 3,
        explanation: r`The values are 12, 16, 20, 24 and 33, which total 105, so the mean is $105 \div 5 = 21$. 20 is the median, the 3rd of the 5 values. 3 averages only the leaves, and 33 is the largest value.`,
      },
      {
        question: r`In a stem-and-leaf plot of race times, the key says 4 | 7 means 4.7 seconds. The rows are 4 | 7 9, then 5 | 1 3 3 8, then 6 | 0 4. What is the range of the times, in seconds?`,
        options: [r`17`, r`2`, r`1.7`, r`3`],
        correctAnswer: 2,
        explanation: r`The fastest time is 4.7 and the slowest is 6.4 seconds, so the range is $6.4 - 4.7 = 1.7$. 17 ignores the key's decimal point, 2 subtracts only the stems, and 3 subtracts only the first and last leaves.`,
      },
      {
        question: r`A stem-and-leaf plot has the rows 3 | 1 5 5 8, then 4 | 2 2 2 7, then 5 | 0. What is the mode of the data?`,
        options: [r`42`, r`2`, r`35`, r`4`],
        correctAnswer: 0,
        explanation: r`Each leaf joins its stem to make a value, and 42 appears three times, more than any other value. 2 is only the repeated leaf, and 4 is the stem it sits on. 35 appears just twice.`,
      },
      {
        question: r`A coach lists 8 swimmers' lap counts with stems as tens digits: 2 | 4 8, then 3 | 1 3 6 9, then 4 | 2 5. A ninth swimmer joins and swims 51 laps. By how much does the median lap count go up?`,
        options: [r`0`, r`36`, r`1.5`, r`3`],
        correctAnswer: 2,
        explanation: r`With 8 swimmers the median is $\frac{33 + 36}{2} = 34.5$. With 51 included, the 9 counts are 24, 28, 31, 33, 36, 39, 42, 45, 51, and the median is the 5th, 36, an increase of 1.5. 0 assumes an added value never moves the median, 36 is the new median itself, and 3 is $36 - 33$.`,
      },
      {
        question: r`A stem-and-leaf plot of 15 values has the rows 1 | 5 8, then 2 | 0 2 7, then 3 | 1 1 4 6 9, then 4 | 3 5 8, then 5 | 0 2. How many values are at least 20 but less than 40?`,
        options: [r`2`, r`5`, r`13`, r`8`],
        correctAnswer: 3,
        explanation: r`The values from 20 to 39 are the 3 leaves on the 2 row and the 5 leaves on the 3 row, so there are 8. 2 counts the rows instead of the leaves, 5 counts only the 3 row, and 13 counts every value of 20 or more, including those in the 40s and 50s.`,
      },
    ],
  },
  [r`A histogram of 20 ages has bars of height 3 (ages 10-19), 9 (20-29), 6 (30-39) and 2 (40-49). What can you find from it, and what can't you?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A histogram of 25 test scores has bars of height 2 for 50 to 59, 10 for 60 to 69, 7 for 70 to 79 and 6 for 80 to 89. Which interval contains the median score?`,
        options: [r`60 to 69`, r`70 to 79`, r`80 to 89`, r`50 to 59`],
        correctAnswer: 1,
        explanation: r`With 25 scores the median is the 13th. The first two bars hold 12 scores, so the 13th falls in the third bar, 70 to 79. The tallest bar, 60 to 69, holds the most scores but not the middle one, and 50 to 59 and 80 to 89 are too far toward the ends.`,
      },
      {
        question: r`A histogram shows the heights of 30 people, rounded to the nearest centimeter, in bars of 150 to 154, 155 to 159, 160 to 164 and 165 to 169 cm, with 7 people in the last bar. What can be said about the tallest person's height?`,
        options: [
          r`It is somewhere from 165 to 169 cm.`,
          r`It is exactly 169 cm, the top of the bar.`,
          r`It is 167 cm, the middle of the bar.`,
          r`It cannot be narrowed down at all.`,
        ],
        correctAnswer: 0,
        explanation: r`A histogram tells only how many values fall in each interval, so the tallest person is somewhere in the last bar, from 165 to 169 cm. The bar's upper edge and its middle are not individual heights, and the interval does narrow it down to five possible values.`,
      },
    ],
  },
  [r`A box plot of 60 wait times has minimum 20, $Q_1 = 32$, median 40, $Q_3 = 46$ and maximum 70. What is the IQR, and about how many times are between 32 and 40?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The 12 values 3, 5, 6, 8, 10, 11, 14, 16, 17, 20, 22, 25 are in order. What is the third quartile, $Q_3$?`,
        options: [r`12.5`, r`18.5`, r`7`, r`20`],
        correctAnswer: 1,
        explanation: r`The upper half is the last six values, 14, 16, 17, 20, 22, 25, and its median is $\frac{17 + 20}{2} = 18.5$. 12.5 is the median of the whole list, 7 is the first quartile, and 20 takes only one of the two middle values of the upper half.`,
      },
      {
        question: r`Eighty calls to a help line lasted from 2 to 50 minutes, and the five-number summary of their lengths is 2, 9, 15, 24 and 50 minutes. About how many calls lasted between 15 and 50 minutes?`,
        options: [r`20`, r`35`, r`60`, r`40`],
        correctAnswer: 3,
        explanation: r`From the median, 15, to the maximum, 50, covers two of the four quarters, about 50% of the calls, and 50% of 80 is 40. 20 counts only one quarter, and 60 counts three. 35 is $50 - 15$, a number of minutes, not a number of calls.`,
      },
      {
        question: r`The five-number summary of 100 apartment rents, in tens of dollars, is 10, 40, 45, 50 and 90, so on the box plot the right whisker is far longer than the box. About how many rents lie between 50 and 90?`,
        options: [r`40`, r`25`, r`80`, r`50`],
        correctAnswer: 1,
        explanation: r`From the third quartile, 50, to the maximum, 90, is one of the four pieces, about 25% of 100 rents, so about 25. The long whisker shows that those values are spread out, not that there are more of them, so 50 is wrong. 40 is the whisker's length on the scale, and 80 is the range.`,
      },
      {
        question: r`Six commute times, in minutes, are 12, 15, 19, 22, 26 and 31. What is the interquartile range of the times?`,
        options: [r`11`, r`19`, r`20.5`, r`5.5`],
        correctAnswer: 0,
        explanation: r`The lower half 12, 15, 19 has median $Q_1 = 15$, and the upper half 22, 26, 31 has median $Q_3 = 26$, so the IQR is $26 - 15 = 11$. 19 is the range, 20.5 is the median, and 5.5 runs only from the median to $Q_3$.`,
      },
      {
        question: r`On a box plot of a bowling league's scores, the box begins at 127 and the interquartile range is 18. The highest score in the league is 160. At what score does the box end?`,
        options: [r`109`, r`142`, r`178`, r`145`],
        correctAnswer: 3,
        explanation: r`The box runs from $Q_1$ to $Q_3$ and $\text{IQR} = Q_3 - Q_1$, so $Q_3 = 127 + 18 = 145$. 109 subtracts the IQR from $Q_1$ instead of adding it. 142 measures 18 back from the highest score, and 178 adds 18 to it; the IQR is measured from $Q_1$.`,
      },
      {
        question: r`A box plot summarizes 1,200 commute times: first quartile 18 minutes, median 25 minutes and third quartile 34 minutes. About how many commutes are shorter than 18 minutes or longer than 34 minutes?`,
        options: [r`300`, r`900`, r`600`, r`16`],
        correctAnswer: 2,
        explanation: r`Below $Q_1$ is about 25% and above $Q_3$ is about 25%, so together they hold about 50% of 1,200, or 600. 300 counts only one of the two tails, 900 counts three quarters, and 16 is the IQR in minutes, not a number of commutes.`,
      },
    ],
  },
  [r`Each list has mean 10: 9, 10, 10, 11 and 2, 4, 16, 18. Which has the larger standard deviation, and what decides it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The data set 20, 30, 40, 50, 60 has a mean of 40. Which change would increase its standard deviation?`,
        options: [
          r`Add a sixth value equal to 40.`,
          r`Add 10 to every value in the set.`,
          r`Replace 20 with 10 and 60 with 70.`,
          r`Replace 20 with 30 and 60 with 50.`,
        ],
        correctAnswer: 2,
        explanation: r`Moving 20 to 10 and 60 to 70 keeps the mean at 40 but puts the end values farther from it, so the typical distance from the mean grows. A new value equal to the mean makes the standard deviation smaller, as does pulling the ends in to 30 and 50. Adding 10 to every value shifts the data without changing its spread.`,
      },
      {
        question: r`A machine is supposed to cut every board to the same length. Which set of five measured lengths, in inches, has a standard deviation of 0?`,
        options: [r`1, 2, 3, 4, 5`, r`8, 8, 8, 8, 8`, r`0, 0, 8, 8, 8`, r`6, 7, 8, 9, 10`],
        correctAnswer: 1,
        explanation: r`The standard deviation is 0 only when every value equals the mean, so there is no distance from the mean at all, as in 8, 8, 8, 8, 8. Each of the other sets has values that differ from one another, so some values sit away from the mean and the standard deviation is greater than 0.`,
      },
    ],
  },
  [r`What happens to the mean, the range and the standard deviation when the same number is added to every value? When every value is multiplied by 3?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The prices in a store have a mean of 40 dollars and a standard deviation of 6 dollars. Every price is multiplied by 1.5. What are the new mean and standard deviation, in dollars?`,
        options: [
          r`Mean 60, standard deviation 6`,
          r`Mean 60, standard deviation 9`,
          r`Mean 40, standard deviation 9`,
          r`Mean 60, standard deviation 7.5`,
        ],
        correctAnswer: 1,
        explanation: r`Multiplying every value by 1.5 multiplies the mean and the standard deviation by 1.5: $40 \times 1.5 = 60$ and $6 \times 1.5 = 9$. Keeping the standard deviation at 6 treats the change like adding a constant, keeping the mean at 40 forgets the prices rose, and 7.5 adds 1.5 to the 6 instead of multiplying.`,
      },
      {
        question: r`A data set has a mean of 55, a standard deviation of 8 and a range of 30. Every value is reduced by 10. What is the range of the new data set?`,
        options: [r`20`, r`40`, r`30`, r`3`],
        correctAnswer: 2,
        explanation: r`Subtracting 10 from every value moves the largest and smallest values by the same amount, so their difference, the range, stays 30. 20 subtracts the 10 from the range as if it were the mean, 40 adds it, and 3 divides by 10.`,
      },
      {
        question: r`The heights of a group of children have a mean of 5.5 feet and a standard deviation of 0.25 foot. Every height is converted to inches, with 12 inches in a foot. What are the new mean and standard deviation, in inches?`,
        options: [
          r`Mean 66, standard deviation 0.25`,
          r`Mean 5.5, standard deviation 3`,
          r`Mean 66, standard deviation 12.25`,
          r`Mean 66, standard deviation 3`,
        ],
        correctAnswer: 3,
        explanation: r`Converting to inches multiplies every value by 12, so the mean becomes $5.5 \times 12 = 66$ and the standard deviation becomes $0.25 \times 12 = 3$. Leaving the standard deviation at 0.25 forgets that it scales too, keeping the mean at 5.5 forgets the conversion, and 12.25 adds 12 instead of multiplying.`,
      },
      {
        question: r`A teacher rescales quiz points by doubling each student's points and then taking away 4. Before rescaling, the points had a mean of 15, a standard deviation of 3 and a range of 10. What is the range after rescaling?`,
        options: [r`20`, r`16`, r`10`, r`6`],
        correctAnswer: 0,
        explanation: r`Doubling multiplies the range by 2, giving 20, and subtracting 4 from every value shifts the data without changing the range, so it stays 20. 16 also subtracts the 4 from the range, 10 ignores the doubling, and 6 only subtracts 4 from the original range.`,
      },
      {
        question: r`Every runner in a race gets a 7-second penalty added to their time. With the penalty, the times have a mean of 31 seconds and a standard deviation of 5 seconds. What were the mean and standard deviation, in seconds, before the penalty?`,
        options: [
          r`Mean 24, standard deviation 5`,
          r`Mean 38, standard deviation 5`,
          r`Mean 31, standard deviation 5`,
          r`Mean 24, standard deviation 12`,
        ],
        correctAnswer: 0,
        explanation: r`Adding 7 raised the mean by 7 and left the standard deviation unchanged, so the original mean was $31 - 7 = 24$ and the standard deviation was 5. A mean of 38 adds 7 again instead of undoing it, a mean of 31 forgets the shift, and 12 treats the standard deviation as if it shifted too.`,
      },
      {
        question: r`A recipe list of ingredient amounts has a mean of 12 grams, a range of 18 grams and a standard deviation of 4 grams. Every amount is cut in half. What are the new range and standard deviation, in grams?`,
        options: [
          r`Range 18, standard deviation 2`,
          r`Range 9, standard deviation 2`,
          r`Range 9, standard deviation 4`,
          r`Range 18, standard deviation 4`,
        ],
        correctAnswer: 1,
        explanation: r`Halving every amount multiplies every distance by $\frac{1}{2}$, so the range becomes 9 and the standard deviation becomes 2 (the mean becomes 6). Each wrong option leaves one or both measures unchanged, as if halving only shifted the data instead of shrinking the gaps between values.`,
      },
    ],
  },
  [r`On a scatterplot, the points fall from left to right and lie close to a straight line. What association does it show?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which pair of variables would most likely show a negative association on a scatterplot?`,
        options: [
          r`Outdoor temperature and heating cost`,
          r`Hours spent driving and miles driven`,
          r`Adult height and adult shoe size`,
          r`Shoe size and score on a math test`,
        ],
        correctAnswer: 0,
        explanation: r`As the outdoor temperature rises, less heating is needed, so the heating cost tends to fall: a negative association. Driving longer and taller height both go with larger values of the other variable, which is positive. Shoe size and a math score have no reason to be related, so they would show no association.`,
      },
      {
        question: r`A scatterplot contains the points $(2, 11)$, $(4, 15)$, $(6, 20)$, $(8, 23)$ and $(10, 28)$. Which best describes the association between $x$ and $y$?`,
        options: [
          r`Strong negative association`,
          r`No association at all`,
          r`Strong positive association`,
          r`Weak negative association`,
        ],
        correctAnswer: 2,
        explanation: r`As $x$ increases, $y$ increases every time, by 4 or 5 for each step of 2, so the points rise and lie close to a straight line: a strong positive association. A negative association would fall from left to right, and "no association" would show no direction.`,
      },
    ],
  },
  [r`The line of best fit for plant height $y$, in cm, $x$ weeks after planting is $y = 3.5x + 6$. What does it predict at week 8, and where does a plant measuring 31 cm at week 8 lie?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The line of best fit for minutes of practice $x$ and game score $y$ is $y = 0.8x + 20$. A player who practiced 50 minutes scored 55. How many points below the line's prediction is this player's score?`,
        options: [r`35`, r`5`, r`60`, r`15`],
        correctAnswer: 1,
        explanation: r`The line predicts $0.8(50) + 20 = 60$, and 55 is 5 less, so the point lies 5 below the line. 60 is the prediction itself, not the gap. 15 compares 55 with $0.8(50) = 40$ and leaves out the 20, and 35 subtracts only the 20.`,
      },
      {
        question: r`The line of best fit $y = 45x + 120$ predicts the cost $y$, in dollars, of a repair job that takes $x$ hours. What does the 45 tell you?`,
        options: [
          r`Predicted cost rises 45 dollars per added hour`,
          r`Predicted cost is 45 dollars for a 0-hour job`,
          r`Predicted cost rises 120 dollars per added hour`,
          r`Predicted time rises 1 hour per 45 dollars spent`,
        ],
        correctAnswer: 0,
        explanation: r`The slope, 45, is the change in predicted cost for each added hour. The predicted cost of a 0-hour job is the 120, not the 45, and 120 is not a rate per hour. The slope is dollars per hour, so reading it as hours per 45 dollars turns the rate upside down.`,
      },
      {
        question: r`A line of best fit predicts salary $y$, in thousands of dollars, from years of experience $x$: $y = 2.5x + 18$. What salary, in dollars, does it predict for 12 years of experience?`,
        options: [r`48`, r`30,000`, r`48,000`, r`32,500`],
        correctAnswer: 2,
        explanation: r`Substitute: $2.5(12) + 18 = 30 + 18 = 48$ thousand, or 48,000 dollars. 48 forgets that $y$ is in thousands, 30,000 leaves out the 18, and 32,500 adds 2.5, 12 and 18 instead of multiplying the slope by $x$.`,
      },
      {
        question: r`A gym relates weeks of training $x$ to the weight $y$ a member can lift, in kilograms, with the line of best fit $y = 4x + 10$. After how many weeks does the line predict a lift of 50 kilograms?`,
        options: [r`210`, r`15`, r`12.5`, r`10`],
        correctAnswer: 3,
        explanation: r`Set $4x + 10 = 50$, so $4x = 40$ and $x = 10$. 210 substitutes 50 for $x$ instead of for $y$, 15 adds the 10 instead of subtracting it ($\frac{50 + 10}{4}$), and 12.5 divides 50 by 4 without first removing the 10.`,
      },
      {
        question: r`The line of best fit $y = -1.5x + 60$ predicts the liters of water $y$ left in a tank after $x$ days. After how many days does the line predict that the tank is empty?`,
        options: [r`90`, r`40`, r`58.5`, r`61.5`],
        correctAnswer: 1,
        explanation: r`Set $-1.5x + 60 = 0$, so $1.5x = 60$ and $x = 40$ days. 90 multiplies 60 by 1.5 instead of dividing. 58.5 is the prediction after 1 day, and 61.5 adds the 1.5 instead of subtracting it.`,
      },
      {
        question: r`The line of best fit for a scatterplot is $y = 3.2x + 15$. By how much does its prediction at $x = 9$ exceed its prediction at $x = 4$?`,
        options: [r`16`, r`43.8`, r`31`, r`5`],
        correctAnswer: 0,
        explanation: r`The 15 cancels, so the difference is the slope times the change in $x$: $3.2 \times 5 = 16$ (the predictions are 43.8 and 27.8). 43.8 is the prediction at $x = 9$ alone, 31 adds the 15 back in, and 5 is the change in $x$, not in $y$.`,
      },
    ],
  },
  [r`A line of best fit passes through $(2, 40)$ and $(6, 60)$. What does it predict at $x = 10$, and what is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A line of best fit passes through $(10, 250)$ and $(30, 400)$. By how much does the predicted $y$ increase for each increase of 1 in $x$?`,
        options: [r`25`, r`150`, r`7.5`, r`20`],
        correctAnswer: 2,
        explanation: r`The rate is $\frac{400 - 250}{30 - 10} = \frac{150}{20} = 7.5$. 25 divides 250 by 10 as if the line went through the origin, 150 is the change in $y$ alone, and 20 is the change in $x$ alone.`,
      },
      {
        question: r`On a scatterplot of a car's age $x$, in years, and its resale value $y$, in hundreds of dollars, the trend line passes through $(5, 82)$ and $(9, 70)$. What resale value, in hundreds of dollars, does it predict for a 2-year-old car?`,
        options: [r`32.8`, r`91`, r`73`, r`85`],
        correctAnswer: 1,
        explanation: r`The rate is $\frac{70 - 82}{9 - 5} = -3$, and $x = 2$ is 3 units before $x = 5$, so $y = 82 + 3(3) = 91$. 32.8 scales $82 \times \frac{2}{5}$, which works only for a line through the origin. 73 moves the 9 in the wrong direction, and 85 goes back only 1 unit.`,
      },
      {
        question: r`A gardener's scatterplot relates daily hours of sunlight $x$ to tomatoes picked $y$, and the trend line passes through $(4, 30)$ and $(12, 70)$. How many tomatoes does it predict for 7 hours of sunlight?`,
        options: [r`52.5`, r`50`, r`45`, r`35`],
        correctAnswer: 2,
        explanation: r`The rate is $\frac{70 - 30}{12 - 4} = 5$, and $x = 7$ is 3 units past $x = 4$, so $y = 30 + 3(5) = 45$. 52.5 scales $30 \times \frac{7}{4}$ as if the line passed through the origin, 50 is the prediction at the midpoint $x = 8$, and 35 moves only 1 unit.`,
      },
      {
        question: r`A line of best fit for hours of driving $x$ and miles from home $y$ passes through $(2, 15)$ and $(5, 39)$. How many miles does it predict after 8 hours?`,
        options: [r`62.4`, r`47`, r`60`, r`63`],
        correctAnswer: 3,
        explanation: r`The rate is $\frac{39 - 15}{5 - 2} = 8$ miles per hour, and 3 more hours past $x = 5$ gives $39 + 3(8) = 63$. 62.4 scales $39 \times \frac{8}{5}$, which works only through the origin. 47 adds only one hour's rate, and 60 scales the first point, $15 \times 4$.`,
      },
      {
        question: r`A line of best fit passes through $(0, 12)$ and $(4, 32)$. Which equation describes the line?`,
        options: [r`$y = 5x + 12$`, r`$y = 8x + 12$`, r`$y = 5x + 32$`, r`$y = 20x + 12$`],
        correctAnswer: 0,
        explanation: r`The slope is $\frac{32 - 12}{4 - 0} = 5$, and the line passes through $(0, 12)$, so the $y$-intercept is 12: $y = 5x + 12$. A slope of 8 divides 32 by 4 as if the line started at the origin, a slope of 20 forgets to divide by the 4, and an intercept of 32 uses the wrong point.`,
      },
      {
        question: r`A line of best fit for months $x$ and a store's monthly visitors $y$ passes through $(1, 1{,}200)$ and $(6, 900)$. How many visitors does it predict in month 10?`,
        options: [r`1,500`, r`840`, r`660`, r`600`],
        correctAnswer: 2,
        explanation: r`The rate is $\frac{900 - 1{,}200}{6 - 1} = -60$ per month, and month 10 is 4 months past month 6, so $900 - 4(60) = 660$. 1,500 scales $900 \times \frac{10}{6}$ as if the line went through the origin, 840 moves only 1 month, and 600 moves 5 months instead of 4.`,
      },
    ],
  },
}
