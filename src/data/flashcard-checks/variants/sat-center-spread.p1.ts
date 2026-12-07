import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-center-spread`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`How do outliers affect mean vs. median?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Nineteen students scored between 86 and 90 on a test, and a twentieth student scored 5. Which statement correctly compares the mean and the median of the 20 scores?`,
        options: [r`The mean is above the median, because the 5 drags the median down.`, r`The mean is below the median, because the 5 drags the mean down.`, r`The mean equals the median, because one score moves neither one.`, r`The mean is above the median, because the 5 lifts the mean up.`],
        correctAnswer: 1,
        explanation: r`The median is a middle score, so it stays between 86 and 90. The low outlier pulls the mean toward it: the mean is at most $\frac{19(90) + 5}{20} = 85.75$, which is below the median. An outlier moves the mean, not the median, and a low outlier moves the mean down, not up.`,
      },
      {
        question: r`Nine homes on a street sold for between 210 and 260 thousand dollars, and a tenth home sold for 2,400 thousand dollars. A reporter wants one number that describes a typical sale price on the street. Which measure should the reporter use, and why?`,
        options: [r`The mean, because one extreme price barely changes it.`, r`The median, because one extreme price barely changes it.`, r`The median, because it uses the size of every sale price.`, r`The mean, because it always equals the middle sale price.`],
        correctAnswer: 1,
        explanation: r`The 2,400 thousand dollar sale is an outlier. It pulls the mean far above what most homes sold for, while the median stays among the nine similar prices, so the median is the typical value. The mean is the measure that uses the size of every value, which is exactly why the outlier moves it, and it is not the middle value.`,
      },
    ],
  },
  [r`Standard deviation — what does it measure?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A trader records the change in a share price, in dollars, on each of 8 days. The 8 daily changes have a standard deviation of 0. What must be true about the 8 daily changes?`,
        options: [r`All 8 daily changes are equal to 0, so the mean is 0.`, r`The 8 daily changes add up to 0, so the mean is 0.`, r`Half of the changes are above the mean and half below.`, r`All 8 daily changes are equal to the mean daily change.`],
        correctAnswer: 3,
        explanation: r`Standard deviation measures how far the values spread from the mean, so a standard deviation of 0 means there is no spread at all: every value sits exactly at the mean. That mean does not have to be 0, and the values do not have to add to 0. Values above and below the mean would give a spread greater than 0.`,
      },
      {
        question: r`The ten values in a data set are 20, 24, 28, 29, 30, 30, 31, 32, 36, and 40, and their mean is 30. Which change gives a data set with a smaller standard deviation?`,
        options: [r`Replace the 20 and the 40 with 29 and 31.`, r`Replace the 29 and the 31 with 20 and 40.`, r`Replace the 28 and the 32 with 10 and 50.`, r`Replace the 30 and the 30 with 15 and 45.`],
        correctAnswer: 0,
        explanation: r`Every one of these changes keeps the mean at 30, so only the distances from 30 matter. Swapping the two values farthest from the mean (20 and 40) for values 1 away from it pulls the data in toward the mean, which lowers the standard deviation. Each of the other changes moves two values farther from 30, which raises it.`,
      },
    ],
  },
  [r`Mean, median, and mode — definitions?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The numbers of customers at a food truck on six days, in the order recorded, were 9, 4, 10, 7, 2, and 4. What is the median of the six values?`,
        options: [r`8.5`, r`5.5`, r`6`, r`4`],
        correctAnswer: 1,
        explanation: r`Sort first: 2, 4, 4, 7, 9, 10. With six values the median is the average of the 3rd and 4th: $\frac{4 + 7}{2} = 5.5$. The value 8.5 averages the middle two as listed without sorting, 6 is the mean ($36 \div 6$), and 4 is the mode.`,
      },
      {
        question: r`A data set consists of the five values 7, 2, 14, 5, and 2. Which statement correctly orders the mean, the median, and the mode of the data set?`,
        options: [r`The median is greatest and the mode is least.`, r`The mean is greatest and the median is least.`, r`The mean is greatest and the mode is least.`, r`The mode is greatest and the mean is least.`],
        correctAnswer: 2,
        explanation: r`The sum is 30, so the mean is $30 \div 5 = 6$. Sorted, the values are 2, 2, 5, 7, 14, so the median is 5 and the mode is 2. That gives mean 6, median 5, mode 2. Taking the middle value as listed (14) is what makes the median look greatest.`,
      },
      {
        question: r`The numbers of pages in nine reports are 7, 12, 6, 7, 10, 13, 7, 11, and 8. How much greater is the mean than the mode?`,
        options: [r`1`, r`3`, r`7`, r`2`],
        correctAnswer: 3,
        explanation: r`The nine values add to 81, so the mean is $81 \div 9 = 9$. The most frequent value is 7, so the mode is 7 and the difference is $9 - 7 = 2$. The value 1 compares the mean with the median (8), 3 compares the mean with the least value (6), and 7 is the mode itself.`,
      },
      {
        question: r`The rainfall on five days, in inches, was 0.4, 1.2, 0, 0.9, and 0.5. What was the mean daily rainfall, in inches, for the five days?`,
        options: [r`0.75`, r`0.6`, r`0.5`, r`3.0`],
        correctAnswer: 1,
        explanation: r`The total is $0.4 + 1.2 + 0 + 0.9 + 0.5 = 3.0$ inches over 5 days, so the mean is $3.0 \div 5 = 0.6$. Dividing by 4 because one day had no rain gives 0.75, but the day with 0 still counts as a value. The value 0.5 is the median and 3.0 is the total.`,
      },
      {
        question: r`The low temperatures on seven nights, in degrees Celsius and in the order recorded, were 3, $-6$, $-1$, 4, 9, $-2$, and 0. What is the median of the seven temperatures?`,
        options: [r`$1$`, r`$4$`, r`$0$`, r`$-1$`],
        correctAnswer: 2,
        explanation: r`Sorted, the values are $-6, -2, -1, 0, 3, 4, 9$, and the 4th of the seven is 0. The value 1 is the mean ($7 \div 7$), 4 is the middle value as listed before sorting, and $-1$ comes from miscounting the middle position in the sorted list.`,
      },
      {
        question: r`A data set consists of the five values 24, 15, 30, 15, and 21. Which statement about the data set is true?`,
        options: [r`The mean and the mode are equal, and the median is more than both.`, r`The mean and the median are equal, and the mode is less than both.`, r`The median and the mode are equal, and the mean is more than both.`, r`The mean and the mode are equal, and the median is less than both.`],
        correctAnswer: 1,
        explanation: r`The sum is 105, so the mean is $105 \div 5 = 21$. Sorted, the values are 15, 15, 21, 24, 30, so the median is 21 and the mode is 15. The mean and the median are both 21 and the mode, 15, is below them. The other statements mix up which of the three measures is which.`,
      },
    ],
  },
  [r`How do you find the median from a dot plot or a frequency table?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A dot plot shows the number of trips taken by each of 15 people. There are 2 dots above 1 trip, 3 dots above 2 trips, 2 dots above 3 trips, 3 dots above 4 trips, and 5 dots above 6 trips. What is the median number of trips?`,
        options: [r`3`, r`4`, r`6`, r`8`],
        correctAnswer: 1,
        explanation: r`With 15 values the median is in position $\frac{15 + 1}{2} = 8$. Counting up: 2 values of 1, then 5 by the end of 2, then 7 by the end of 3, then 10 by the end of 4, so the 8th value is 4. The value 3 is the middle column of the plot, 6 is the tallest stack, and 8 is the position, not the value.`,
      },
      {
        question: r`A frequency table shows the scores of 20 students on a 5-point quiz. Its rows, in order, are: score 1, 2 students; score 2, 4 students; score 3, 4 students; score 4, 7 students; score 5, 3 students. What is the median score?`,
        options: [r`3.5`, r`3`, r`4`, r`10.5`],
        correctAnswer: 0,
        explanation: r`With 20 values the median is the average of the 10th and 11th. Counting up gives 2, then 6, then 10 values by the end of score 3, so the 10th value is 3 and the 11th is 4. The median is $\frac{3 + 4}{2} = 3.5$. The value 3 is the middle row, 4 is the most common score, and 10.5 is a position, not a score.`,
      },
      {
        question: r`A frequency table shows the number of cars owned by each of 48 households. Its rows, in order, are: 0 cars, 5 households; 1 car, 20 households; 2 cars, 21 households; 3 cars, 2 households. Which line of working gives the median number of cars?`,
        options: [r`Average the 24th and 25th values, which gives 1.5.`, r`Average the two middle rows, 1 and 2, which gives 1.5.`, r`Take the row with the most households, which gives 2.`, r`Average the 24th and 25th values, which gives 1.`],
        correctAnswer: 3,
        explanation: r`With 48 values the median is the average of the 24th and 25th. The first 5 values are 0 and the next 20 are 1, so the values in positions 6 through 25 are all 1, and both middle values are 1. Averaging the middle rows of the table, or taking the most common value, ignores how many households are in each row.`,
      },
      {
        question: r`A frequency table shows the ticket prices paid by 20 people. Its rows, in order, are: 10 dollars, 3 people; 15 dollars, 3 people; 20 dollars, 4 people; 40 dollars, 10 people. What is the median ticket price, in dollars?`,
        options: [r`20`, r`17.5`, r`40`, r`30`],
        correctAnswer: 3,
        explanation: r`With 20 values the median is the average of the 10th and 11th. Counting up gives 3, then 6, then 10 values by the end of the 20-dollar row, so the 10th value is 20 and the 11th is 40. The median is $\frac{20 + 40}{2} = 30$. The value 17.5 averages the two middle rows, 20 uses only the 10th value, and 40 is the most common price.`,
      },
      {
        question: r`A dot plot shows the number of siblings of each of 25 students. There are 4 dots above 0, 5 dots above 1, 3 dots above 2, 4 dots above 3, and 9 dots above 4. What is the median number of siblings?`,
        options: [r`2`, r`4`, r`3`, r`13`],
        correctAnswer: 2,
        explanation: r`With 25 values the median is in position $\frac{25 + 1}{2} = 13$. Counting up gives 4, then 9, then 12 values by the end of 2 siblings, so the 13th value is the first of the 3s. The value 2 is the middle column of the plot, 4 is the tallest stack, and 13 is the position rather than the value.`,
      },
      {
        question: r`A frequency table shows the hours of sleep reported by 21 people. Its rows, in order, are: 5 hours, 8 people; 6 hours, 1 person; 7 hours, 1 person; 8 hours, 2 people; 9 hours, 9 people. What is the median number of hours of sleep?`,
        options: [r`7`, r`9`, r`6`, r`8`],
        correctAnswer: 3,
        explanation: r`With 21 values the median is in position $\frac{21 + 1}{2} = 11$. Counting up gives 8, then 9, then 10 values by the end of the 7-hour row, so the 11th value is 8. The value 7 is the middle row of the table, 9 is the row with the most people, and 6 comes from stopping the count one row too early.`,
      },
    ],
  },
  [r`A value is added to a data set with a known mean. What is the fastest route to the new mean?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A student has a mean score of 84 on 5 quizzes. On the sixth quiz the student scores 60. What is the student's mean score for all 6 quizzes?`,
        options: [r`80`, r`72`, r`79.2`, r`96`],
        correctAnswer: 0,
        explanation: r`The total for 5 quizzes is $84 \times 5 = 420$. Adding 60 gives 480, and $480 \div 6 = 80$. Averaging 84 and 60 gives 72, which treats one quiz as equal to five. Dividing the new total by the old count of 5 gives 96, and spreading the 24-point gap over 5 quizzes instead of 6 gives 79.2.`,
      },
      {
        question: r`Nine packages have a mean mass of 2.0 kilograms. A tenth package with a mass of 5.0 kilograms is added to the shipment. What is the mean mass, in kilograms, of the 10 packages?`,
        options: [r`3.5`, r`2.3`, r`2.5`, r`7.0`],
        correctAnswer: 1,
        explanation: r`The total for 9 packages is $2.0 \times 9 = 18$ kilograms. Adding 5.0 gives 23, and $23 \div 10 = 2.3$. The value 3.5 is the average of 2.0 and 5.0, 2.5 adds $5.0 \div 10$ to the old mean without rebuilding the total, and 7.0 just adds the two numbers.`,
      },
      {
        question: r`The 19 employees of a company have a mean age of 30 years. A new employee who is 50 years old joins the company. By how many years does the mean age of the employees increase?`,
        options: [r`2`, r`10`, r`20`, r`1`],
        correctAnswer: 3,
        explanation: r`The total age is $30 \times 19 = 570$ years. Adding 50 gives 620, and $620 \div 20 = 31$, so the mean rises by 1 year. The value 10 comes from averaging 30 and 50 to get 40, 20 is the gap between the new age and the old mean, and 2 divides that gap by 10 rather than by the new count of 20.`,
      },
      {
        question: r`The 24 workers on a shift packed a mean of 50 boxes each. A trainee who packed 0 boxes is then included in the count. What is the mean number of boxes packed by the 25 people?`,
        options: [r`50`, r`25`, r`2`, r`48`],
        correctAnswer: 3,
        explanation: r`The total is $50 \times 24 = 1{,}200$. Adding 0 leaves the total at 1,200, but the count is now 25, so the mean is $1{,}200 \div 25 = 48$. The trainee still counts as a person, so the mean does not stay at 50. Averaging 50 and 0 gives 25, and 2 is the size of the drop, not the new mean.`,
      },
      {
        question: r`A soccer team has scored a mean of 2.4 goals per match over 15 matches. In its 16th match the team scores 4 goals. What is the team's mean number of goals per match over all 16 matches?`,
        options: [r`2.5`, r`3.2`, r`2.65`, r`6.4`],
        correctAnswer: 0,
        explanation: r`The total is $2.4 \times 15 = 36$ goals. Adding 4 gives 40, and $40 \div 16 = 2.5$. The value 3.2 averages 2.4 and 4 as if they carried equal weight, 2.65 adds $4 \div 16$ to the old mean without rebuilding the total, and 6.4 adds the two numbers.`,
      },
      {
        question: r`The mean cost of 7 meals was 12 dollars. An eighth meal cost 28 dollars. What was the mean cost, in dollars, of all 8 meals?`,
        options: [r`16`, r`20`, r`15.5`, r`14`],
        correctAnswer: 3,
        explanation: r`The total for 7 meals is $12 \times 7 = 84$ dollars. Adding 28 gives 112, and $112 \div 8 = 14$. Dividing 112 by the old count of 7 gives 16, averaging 12 and 28 gives 20, and adding $28 \div 8$ to the old mean gives 15.5.`,
      },
    ],
  },
  [r`Why can't you just average two group means to get the combined mean?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In a survey, 12 juniors reported a mean of 6 hours of homework per week and 48 seniors reported a mean of 11 hours per week. What was the mean number of hours per week for all 60 students?`,
        options: [r`10`, r`8.5`, r`7`, r`17`],
        correctAnswer: 0,
        explanation: r`Weight each mean by its count: $\frac{12(6) + 48(11)}{60} = \frac{72 + 528}{60} = 10$. The value 8.5 is the simple average of 6 and 11, which is wrong because the groups differ in size. The value 7 swaps the two counts, and 17 adds the two means.`,
      },
      {
        question: r`A shipment has 30 small bags with a mean mass of 1.5 kilograms and 20 large bags with a mean mass of 4.0 kilograms. What is the mean mass, in kilograms, of all 50 bags?`,
        options: [r`2.5`, r`2.75`, r`3.0`, r`5.5`],
        correctAnswer: 0,
        explanation: r`Weight each mean by its count: $\frac{30(1.5) + 20(4.0)}{50} = \frac{45 + 80}{50} = 2.5$. The simple average of the two means is 2.75, which ignores that there are more small bags. Swapping the counts gives 3.0, and 5.5 adds the two means.`,
      },
      {
        question: r`Two classes took the same test. In which case is the mean score of all the students in the two classes equal to 80, the simple average of the two class means?`,
        options: [r`15 students with mean 70 and 30 students with mean 90`, r`30 students with mean 70 and 15 students with mean 90`, r`18 students with mean 70 and 18 students with mean 90`, r`20 students with mean 70 and 25 students with mean 90`],
        correctAnswer: 2,
        explanation: r`The simple average of two different group means equals the combined mean only when the groups are the same size, as with 18 and 18: $\frac{18(70) + 18(90)}{36} = 80$. In every other case the combined mean is pulled toward the mean of the larger class, so it is above 80 or below 80.`,
      },
      {
        question: r`At a museum on one day there were 3 times as many adult visitors as child visitors. The children spent a mean of 8 dollars each and the adults spent a mean of 12 dollars each. What was the mean amount spent, in dollars, per visitor?`,
        options: [r`10`, r`9`, r`20`, r`11`],
        correctAnswer: 3,
        explanation: r`For every 1 child there are 3 adults, so weight the means 1 to 3: $\frac{1(8) + 3(12)}{4} = \frac{44}{4} = 11$. The value 10 is the simple average, which would need equal numbers of adults and children. The value 9 gives the weight of 3 to the children, and 20 adds the two means.`,
      },
      {
        question: r`A course has two sections. The 45 students in the morning section had a mean score of 82 on the final, and the 15 students in the evening section had a mean score of 90. What was the mean score of all 60 students?`,
        options: [r`86`, r`84`, r`88`, r`85`],
        correctAnswer: 1,
        explanation: r`Weight each mean by its count: $\frac{45(82) + 15(90)}{60} = \frac{3{,}690 + 1{,}350}{60} = 84$. The simple average of 82 and 90 is 86, which ignores that the morning section is three times as large. Swapping the counts gives 88, and 85 leans toward the larger section without using the counts.`,
      },
      {
        question: r`A cafe sold 60 small coffees at 3 dollars each and 40 large coffees at 4.50 dollars each. What was the mean price paid per coffee?`,
        options: [r`3.75 dollars`, r`3.90 dollars`, r`3.60 dollars`, r`7.50 dollars`],
        correctAnswer: 2,
        explanation: r`Weight each price by its count: $\frac{60(3) + 40(4.50)}{100} = \frac{180 + 180}{100} = 3.60$ dollars. The simple average of the two prices is 3.75 dollars, which ignores that more small coffees were sold. Swapping the counts gives 3.90 dollars, and 7.50 dollars adds the two prices.`,
      },
    ],
  },
  [r`When comparing two box plots, what should you look for?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Two box plots are drawn on the same scale. For plot A the minimum, first quartile, median, third quartile, and maximum are 10, 20, 30, 40, and 50. For plot B they are 10, 12, 15, 40, and 50. Which statement correctly describes the shapes of the two distributions?`,
        options: [r`Plot A is symmetric, and plot B is stretched toward the high values.`, r`Plot B is symmetric, and plot A is stretched toward the high values.`, r`Plot A is symmetric, and plot B is stretched toward the low values.`, r`Plot B is symmetric, and plot A is stretched toward the low values.`],
        correctAnswer: 0,
        explanation: r`In plot A the median, 30, is centered in the box and the whiskers are equal, so A is symmetric. In plot B the median, 15, sits near the low end: the upper half of the box runs from 15 to 40 and the upper half of the data from 15 to 50, so B is stretched toward the high values. The long side of B is the high side, not the low side.`,
      },
      {
        question: r`Box plots summarize the delivery times, in minutes, of two services. For Service X the minimum, first quartile, median, third quartile, and maximum are 20, 28, 30, 32, and 40. For Service Y they are 15, 22, 30, 41, and 60. Which service has the more consistent delivery times, and why?`,
        options: [r`Service X, because its range and interquartile range are both smaller.`, r`Service Y, because its range and interquartile range are both smaller.`, r`Service X, because its median delivery time is the smaller of the two.`, r`Service Y, because its median delivery time is the smaller of the two.`],
        correctAnswer: 0,
        explanation: r`Consistency is about spread. Service X has a range of $40 - 20 = 20$ and an interquartile range of $32 - 28 = 4$, while Service Y has a range of 45 and an interquartile range of 19, so X varies less. The two medians are both 30, so neither median is smaller, and the median describes the center, not the consistency.`,
      },
    ],
  },
  [r`How do you read a histogram?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A histogram shows the distances, in miles, that the members of a club ran last week. The bar heights are: 0 to 5 miles, 4 members; 5 to 10, 7 members; 10 to 15, 12 members; 15 to 20, 6 members; 20 to 25, 1 member. How many members does the histogram represent?`,
        options: [r`30`, r`5`, r`12`, r`25`],
        correctAnswer: 0,
        explanation: r`Each bar's height is a count, so the total is the sum of the heights: $4 + 7 + 12 + 6 + 1 = 30$. The value 5 is the number of bars, 12 is the height of the tallest bar only, and 25 is the largest number on the distance axis, which is a distance and not a count.`,
      },
      {
        question: r`A histogram shows the test scores of a class. Each interval includes its left endpoint but not its right endpoint, and the last interval also includes 100. The bar heights are: 60 to 70, 3 students; 70 to 80, 8 students; 80 to 90, 11 students; 90 to 100, 6 students. How many students scored at least 80?`,
        options: [r`11`, r`6`, r`22`, r`17`],
        correctAnswer: 3,
        explanation: r`Scores of at least 80 fall in the last two bars, so add their heights: $11 + 6 = 17$. The value 11 counts only the 80 to 90 bar, 6 counts only the 90 to 100 bar, and 22 adds the first three bars, which is the number of students who scored below 90.`,
      },
      {
        question: r`A histogram shows the heights, in centimeters, of 40 plants. Each interval includes its left endpoint but not its right endpoint. The bar heights are: 0 to 10, 6 plants; 10 to 20, 14 plants; 20 to 30, 12 plants; 30 to 40, 8 plants. What percent of the plants are less than 20 centimeters tall?`,
        options: [r`50%`, r`35%`, r`20%`, r`15%`],
        correctAnswer: 0,
        explanation: r`Plants shorter than 20 centimeters are in the first two bars: $6 + 14 = 20$ plants. Out of 40 plants that is $\frac{20}{40} = 50\%$. The value 35% uses only the 10 to 20 bar, 15% uses only the 0 to 10 bar, and 20% reports the count of 20 plants as if it were the percent.`,
      },
      {
        question: r`A histogram shows the ages, in years, of 40 volunteers. Each interval includes its left endpoint but not its right endpoint. The bar heights are: 10 to 20, 13 volunteers; 20 to 30, 9 volunteers; 30 to 40, 4 volunteers; 40 to 50, 6 volunteers; 50 to 60, 8 volunteers. Which interval contains the median age?`,
        options: [r`10 to 20 years`, r`30 to 40 years`, r`20 to 30 years`, r`40 to 50 years`],
        correctAnswer: 2,
        explanation: r`With 40 values the median is the average of the 20th and 21st. Counting from the left, the first bar holds values 1 through 13 and the second holds values 14 through 22, so both middle values are in the 20 to 30 interval. The 10 to 20 interval is only the tallest bar, and 30 to 40 is only the middle bar of the picture.`,
      },
      {
        question: r`A histogram of 50 measurements has four bars. The heights of three of the bars are 8, 15, and 17. What is the height of the fourth bar?`,
        options: [r`12.5`, r`17`, r`40`, r`10`],
        correctAnswer: 3,
        explanation: r`The bar heights are counts that add up to the total number of values, so the fourth height is $50 - (8 + 15 + 17) = 50 - 40 = 10$. The value 40 is the sum of the three known bars, 12.5 divides 50 evenly among four bars, and 17 just repeats the tallest known bar.`,
      },
      {
        question: r`A histogram shows the hours of exercise reported by 18 people. Each interval includes its left endpoint but not its right endpoint. The bar heights are: 0 to 4 hours, 3 people; 4 to 8 hours, 9 people; 8 to 12 hours, 6 people. Which of the following can be found from the histogram?`,
        options: [r`The number of people who reported fewer than 8 hours`, r`The exact greatest number of hours any person reported`, r`The exact mean of the hours reported by all 18 people`, r`The number of people who reported exactly 6 hours`],
        correctAnswer: 0,
        explanation: r`A bar gives only the count of values inside its interval. People reporting fewer than 8 hours fill the first two bars, so there are $3 + 9 = 12$ of them. The individual values inside an interval are not shown, so the exact greatest value, the exact mean, and the count at exactly 6 hours cannot be read from the histogram.`,
      },
    ],
  },
  [r`In a box plot, what does the box represent?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A box plot summarizes the daily numbers of visitors to a small gallery. The left whisker starts at 4, the box runs from 11 to 19 with a line inside it at 14, and the right whisker ends at 30. What is the interquartile range of the data?`,
        options: [r`14`, r`8`, r`15`, r`26`],
        correctAnswer: 1,
        explanation: r`The edges of the box are $Q_1 = 11$ and $Q_3 = 19$, so the interquartile range is $19 - 11 = 8$. The value 26 is the range, from whisker end to whisker end ($30 - 4$). The value 14 is the median, and 15 is the midpoint of the box, not its width.`,
      },
      {
        question: r`A box plot summarizes the scores of 120 players in a tournament. The left whisker starts at 20, the box runs from 45 to 70 with a line inside it at 60, and the right whisker ends at 95. About how many of the 120 players scored more than 70?`,
        options: [r`30`, r`60`, r`25`, r`90`],
        correctAnswer: 0,
        explanation: r`The right edge of the box is $Q_3 = 70$, and about one quarter of the data lies above the third quartile: $\frac{1}{4}(120) = 30$. The value 60 is the half of the data inside the box, 90 is the three quarters at or below 70, and 25 is the length of the right whisker ($95 - 70$), which is not a count.`,
      },
      {
        question: r`A box plot summarizes 64 measurements. The box runs from 30 to 50, and the line inside the box is at 34. About how many of the 64 measurements are between 30 and 34?`,
        options: [r`6`, r`32`, r`16`, r`4`],
        correctAnswer: 2,
        explanation: r`The part of the box from $Q_1 = 30$ to the median, 34, holds about one quarter of the data however narrow it looks: $\frac{1}{4}(64) = 16$. The value 32 is the whole box, the middle half. The value 4 is only the width of that section, and 6 scales the 32 values in the box by that width, as if the values were spread evenly.`,
      },
      {
        question: r`A box plot summarizes the masses, in grams, of a batch of apples. The left whisker starts at 90, the box runs from 130 to 180 with a line inside it at 150, and the right whisker ends at 240. About what percent of the apples have a mass of at most 180 grams?`,
        options: [r`50%`, r`75%`, r`25%`, r`60%`],
        correctAnswer: 1,
        explanation: r`The right edge of the box is the third quartile, $Q_3 = 180$, and about three quarters of the data lies at or below $Q_3$, so the answer is 75%. The value 50% is the part inside the box only, 25% is the part above 180 grams, and 60% treats the axis as if the data were spread evenly from 90 to 240.`,
      },
      {
        question: r`A box plot summarizes the waiting times, in minutes, at a clinic. The left whisker starts at 2, the box runs from 10 to 18 with a line inside it at 16, and the right whisker ends at 40. Which statement must be true?`,
        options: [r`About half of the waiting times are between 2 and 10 minutes.`, r`About half of the waiting times are between 10 and 18 minutes.`, r`About half of the waiting times are between 16 and 18 minutes.`, r`About half of the waiting times are between 18 and 40 minutes.`],
        correctAnswer: 1,
        explanation: r`The box runs from $Q_1 = 10$ to $Q_3 = 18$ and contains the middle 50% of the data. Each whisker (2 to 10, and 18 to 40) holds only about a quarter of the data, however long it is drawn. The section from the median, 16, to 18 is also only about a quarter.`,
      },
      {
        question: r`A box plot summarizes the scores of 36 students on a 10-point quiz. The left whisker starts at 2, the box runs from 6 to 9 with a line inside it at 8, and the right whisker ends at 10. About how many of the 36 students scored at least 6?`,
        options: [r`9`, r`18`, r`27`, r`30`],
        correctAnswer: 2,
        explanation: r`The left edge of the box is the first quartile, $Q_1 = 6$, and about three quarters of the data lies at or above $Q_1$: $\frac{3}{4}(36) = 27$. The value 9 is the quarter below 6, 18 is only the half inside the box, and 30 subtracts the score 6 from the 36 students.`,
      },
    ],
  },
  [r`What is the range of a data set, and what is the interquartile range?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The heights, in centimeters, of the seedlings in a tray have a least value of 5, a first quartile of 18, a third quartile of 31, and a greatest value of 62. How much greater is the range than the interquartile range?`,
        options: [r`13`, r`57`, r`44`, r`70`],
        correctAnswer: 2,
        explanation: r`The range is $62 - 5 = 57$ and the interquartile range is $31 - 18 = 13$, so the range is $57 - 13 = 44$ greater. The value 57 is the range alone, 13 is the interquartile range alone, and 70 adds the two instead of subtracting.`,
      },
      {
        question: r`The scores on an exam have a minimum of 42, a first quartile of 55, a median of 61, a third quartile of 70, and a maximum of 98. What is the interquartile range of the scores?`,
        options: [r`56`, r`15`, r`9`, r`6`],
        correctAnswer: 1,
        explanation: r`The interquartile range is $Q_3 - Q_1 = 70 - 55 = 15$. The value 56 is the range, $98 - 42$. The value 9 is $70 - 61$ and the value 6 is $61 - 55$: each measures from a quartile to the median, which is only half of the box.`,
      },
      {
        question: r`A data set has the seven values 30, 41, 44, 47, 50, 53, and 59, so its first quartile is 41 and its third quartile is 53. The value 30 is replaced by 6 and no other value changes. What are the range and the interquartile range of the new data set?`,
        options: [r`Range 53, interquartile range 12`, r`Range 53, interquartile range 36`, r`Range 29, interquartile range 12`, r`Range 29, interquartile range 36`],
        correctAnswer: 0,
        explanation: r`The new least value is 6, so the range is $59 - 6 = 53$. The quartiles are still 41 and 53, because 6 is still the smallest value and the ones around the quartiles have not moved, so the interquartile range stays $53 - 41 = 12$. A range of 29 is the old range, and an interquartile range of 36 wrongly adds the 24-unit change to it.`,
      },
      {
        question: r`A data set has a least value of 17 and a range of 46. Its first quartile is 25 and its interquartile range is 20. What is the third quartile of the data set?`,
        options: [r`63`, r`37`, r`45`, r`66`],
        correctAnswer: 2,
        explanation: r`Interquartile range $= Q_3 - Q_1$, so $Q_3 = 25 + 20 = 45$. The value 63 is the greatest value, $17 + 46$, which comes from the range. The value 37 adds the interquartile range to the least value, and 66 adds the range and the interquartile range.`,
      },
      {
        question: r`Data set P has a least value of 10, a first quartile of 30, a third quartile of 40, and a greatest value of 90. Data set Q has a least value of 20, a first quartile of 25, a third quartile of 65, and a greatest value of 80. Which statement correctly compares the two data sets?`,
        options: [r`Q has the larger range, and P has the larger interquartile range.`, r`P has the larger range, and Q has the larger interquartile range.`, r`P has the larger range, and P has the larger interquartile range.`, r`Q has the larger range, and Q has the larger interquartile range.`],
        correctAnswer: 1,
        explanation: r`For P the range is $90 - 10 = 80$ and the interquartile range is $40 - 30 = 10$. For Q the range is $80 - 20 = 60$ and the interquartile range is $65 - 25 = 40$. So P has the larger range and Q has the larger interquartile range. The two measures use different pairs of values, so one data set need not win both.`,
      },
      {
        question: r`The 12 values in a data set have a least value of 8 and a greatest value of 31. A 13th value, 40, is added to the data set. By how much does the range increase?`,
        options: [r`23`, r`9`, r`32`, r`40`],
        correctAnswer: 1,
        explanation: r`The old range is $31 - 8 = 23$. With 40 as the new greatest value the range is $40 - 8 = 32$, an increase of $32 - 23 = 9$. The value 23 is the old range and 32 is the new range, not the increase. The value 40 is just the value that was added.`,
      },
    ],
  },
  [r`Every value in a data set has the same number added to it, or is multiplied by the same number. What happens to the mean, the median and the standard deviation?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A set of temperatures in degrees Celsius has a standard deviation of 5. Each temperature is converted to degrees Fahrenheit with $F = 1.8C + 32$. What is the standard deviation of the temperatures in degrees Fahrenheit?`,
        options: [r`41`, r`5`, r`37`, r`9`],
        correctAnswer: 3,
        explanation: r`Multiplying every value by 1.8 multiplies the standard deviation by 1.8, and adding 32 to every value does not change the spread: $1.8 \times 5 = 9$. The value 41 puts 5 through the whole formula, 37 adds 32 to the spread, and 5 ignores the multiplication.`,
      },
      {
        question: r`The prices at a store have a median of 30 dollars and a range of 24 dollars. During a sale every price is multiplied by 0.75. What is the range of the sale prices, in dollars?`,
        options: [r`18`, r`24`, r`23.25`, r`6`],
        correctAnswer: 0,
        explanation: r`Multiplying every value by 0.75 multiplies the range by 0.75: $0.75 \times 24 = 18$. The range stays at 24 only when the same number is added to or subtracted from every value. The value 6 is the amount by which the range shrinks, and 23.25 subtracts 0.75 instead of multiplying.`,
      },
      {
        question: r`The scores of the players in a game have a mean of 4 points and a standard deviation of 2 points. In a penalty round, each player's score is multiplied by $-3$. What are the mean and the standard deviation of the scores after the penalty round?`,
        options: [r`Mean $-12$, standard deviation $-6$`, r`Mean $12$, standard deviation $6$`, r`Mean $-12$, standard deviation $6$`, r`Mean $-12$, standard deviation $2$`],
        correctAnswer: 2,
        explanation: r`The mean is multiplied by $-3$: $4 \times (-3) = -12$. The standard deviation is multiplied by $|-3| = 3$, giving 6, because a spread can never be negative. A standard deviation of $-6$ forgets the absolute value, a mean of 12 drops the sign, and a standard deviation of 2 treats multiplying like adding.`,
      },
      {
        question: r`A data set has a mean of 12 and a standard deviation of 4. Every value is multiplied by the same positive number, and the mean of the new data set is 30. What is the standard deviation of the new data set?`,
        options: [r`4`, r`22`, r`10`, r`6.5`],
        correctAnswer: 2,
        explanation: r`The mean went from 12 to 30, so every value was multiplied by $30 \div 12 = 2.5$. The standard deviation is multiplied by the same number: $4 \times 2.5 = 10$. The value 4 would be right only if a number had been added, 22 adds the 18-unit rise in the mean to the spread, and 6.5 adds 2.5 instead of multiplying.`,
      },
      {
        question: r`A set of exam scores has a mean of 70 and a standard deviation of 8. A teacher subtracts 10 from every score and then divides every result by 4. What are the mean and the standard deviation of the new scores?`,
        options: [r`Mean $15$, standard deviation $8$`, r`Mean $17.5$, standard deviation $2$`, r`Mean $15$, standard deviation $2$`, r`Mean 15, standard deviation $-0.5$`],
        correctAnswer: 2,
        explanation: r`The mean follows both steps: $(70 - 10) \div 4 = 15$. The standard deviation ignores the subtraction and is divided by 4: $8 \div 4 = 2$. A standard deviation of 8 ignores the division, a mean of 17.5 skips the subtraction, and a standard deviation of $-0.5$ wrongly puts the spread through the subtraction as well.`,
      },
      {
        question: r`The salaries at a company, in thousands of dollars, have a median of 50 and a range of 40. Every employee then receives a raise of 2 thousand dollars. What are the median and the range of the new salaries, in thousands of dollars?`,
        options: [r`Median 52 and range 42`, r`Median 50 and range 42`, r`Median 50 and range 40`, r`Median 52 and range 40`],
        correctAnswer: 3,
        explanation: r`Adding 2 to every value shifts the whole data set up by 2, so the median becomes $50 + 2 = 52$. The greatest and least salaries both rise by 2, so the range stays 40. A range of 42 adds the raise to the spread, and a median of 50 leaves the center where it was.`,
      },
    ],
  },
  [r`A score was entered wrongly and is corrected. How does the mean change?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The mean of 10 lab readings was calculated as 31. One reading had been entered as 47 when it was really 27. What is the mean of the 10 readings after the entry is corrected?`,
        options: [r`29`, r`33`, r`11`, r`31`],
        correctAnswer: 0,
        explanation: r`The total changes by $27 - 47 = -20$, so the mean changes by $\frac{-20}{10} = -2$ and becomes $31 - 2 = 29$. The value 33 moves the mean the wrong way, 11 subtracts the whole 20 without dividing by the count, and 31 assumes that one entry cannot move the mean.`,
      },
      {
        question: r`A scientist recorded 40 measurements. One of them was written down as 12.5 when it was really 15.5. How does the mean of the 40 measurements change when the entry is corrected?`,
        options: [r`It decreases by 0.075.`, r`It increases by 0.75.`, r`It increases by 0.075.`, r`It increases by 3.`],
        correctAnswer: 2,
        explanation: r`The total changes by $15.5 - 12.5 = 3$, so the mean changes by $\frac{3}{40} = 0.075$, and it goes up because the correct value is larger. A decrease has the subtraction backward, 0.75 misplaces the decimal point, and an increase of 3 is the change in the total, not in the mean.`,
      },
      {
        question: r`A data set has 24 values. One value had been entered as 38 by mistake. When the entry was corrected, the mean of the 24 values rose from 60 to 60.5. What is the correct value?`,
        options: [r`38.5`, r`26`, r`50`, r`12`],
        correctAnswer: 2,
        explanation: r`A rise of 0.5 in the mean of 24 values means the total rose by $0.5 \times 24 = 12$, so the correct value is $38 + 12 = 50$. The value 12 is the change in the total, not the value. The value 38.5 adds the change in the mean without multiplying by 24, and 26 moves the wrong way.`,
      },
      {
        question: r`A teacher changed one score in a set of test scores from 72 to 92, and this raised the mean of the set by 0.8. How many scores are in the set?`,
        options: [r`16`, r`20`, r`90`, r`25`],
        correctAnswer: 3,
        explanation: r`The total rose by $92 - 72 = 20$, and the change in the mean is the change in the total divided by the count: $\frac{20}{n} = 0.8$, so $n = 20 \div 0.8 = 25$. The value 16 multiplies 20 by 0.8, 20 is the change in the total, and 90 divides the old score, 72, by 0.8.`,
      },
      {
        question: r`The mean of 8 receipts was calculated as 25 dollars. One receipt for 19 dollars had been entered as 91 dollars. What is the mean of the 8 receipts after the entry is corrected?`,
        options: [r`17 dollars`, r`34 dollars`, r`9 dollars`, r`16 dollars`],
        correctAnswer: 3,
        explanation: r`The total changes by $19 - 91 = -72$ dollars, so the mean changes by $\frac{-72}{8} = -9$ and becomes $25 - 9 = 16$ dollars. The value 34 dollars moves the mean the wrong way, 17 dollars divides the 72 by 9 instead of by 8, and 9 dollars is the size of the change, not the new mean.`,
      },
      {
        question: r`The mean of 12 values was calculated as 150. One value had been entered as 18 when it was really 180. What is the mean of the 12 values after the entry is corrected?`,
        options: [r`163.5`, r`136.5`, r`312`, r`165`],
        correctAnswer: 0,
        explanation: r`The total changes by $180 - 18 = 162$, so the mean changes by $\frac{162}{12} = 13.5$ and becomes $150 + 13.5 = 163.5$. The value 136.5 moves the mean the wrong way, 312 adds the whole 162 without dividing by 12, and 165 adds $180 \div 12$ without first removing the wrong entry.`,
      },
    ],
  },
  [r`You need a mean of AT LEAST some value and scores are whole numbers. How do you find the least score needed?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A student has a mean score of 78 on 4 tests. The student wants a mean of at least 80 on 5 tests, and test scores are whole numbers. What is the least score the student needs on the fifth test?`,
        options: [r`82`, r`88`, r`80`, r`90`],
        correctAnswer: 1,
        explanation: r`The needed total is $80 \times 5 = 400$ and the total so far is $78 \times 4 = 312$, so the fifth test needs $400 - 312 = 88$. The value 82 adds the 2-point shortfall only once, but each of the 4 earlier tests is 2 points short. The value 80 is just the target, and 90 counts the shortfall five times.`,
      },
      {
        question: r`In 5 rounds of a game a player has scored a total of 36 points. The player wants a mean of at least 7.4 points per round over 6 rounds, and the points in a round are a whole number. What is the least number of points the player needs in the sixth round?`,
        options: [r`8`, r`10`, r`9`, r`45`],
        correctAnswer: 2,
        explanation: r`The needed total is $7.4 \times 6 = 44.4$, so the sixth round needs at least $44.4 - 36 = 8.4$ points. Points are whole numbers and 8 would fall short, so round up to 9. The value 8 rounds the wrong way, 10 is more than is needed, and 45 is the rounded total rather than the sixth-round score.`,
      },
      {
        question: r`A traveler has spent a mean of 45 dollars per day over 3 days. The traveler wants the mean over 4 days to be at most 41.6 dollars per day and will spend a whole number of dollars on the fourth day. What is the greatest amount the traveler can spend on the fourth day?`,
        options: [r`31 dollars`, r`32 dollars`, r`38 dollars`, r`41 dollars`],
        correctAnswer: 0,
        explanation: r`The allowed total is $41.6 \times 4 = 166.4$ dollars and the total so far is $45 \times 3 = 135$ dollars, leaving $166.4 - 135 = 31.4$ dollars. For 'at most' round down, to 31 dollars, because 32 dollars would push the mean over the limit. Taking the 3.4-dollar overage off the target only once gives 38 dollars, and 41 dollars is just the target rounded down.`,
      },
      {
        question: r`A basketball player has a mean of 14 points per game over 3 games. The player wants a mean of at least 16 points per game over 5 games and plans to score the same whole number of points in each of the last 2 games. What is the least number of points needed in each of those games?`,
        options: [r`38`, r`19`, r`18`, r`16`],
        correctAnswer: 1,
        explanation: r`The needed total is $16 \times 5 = 80$ and the total so far is $14 \times 3 = 42$, so the last 2 games together need $80 - 42 = 38$ points, which is 19 per game. The value 38 is the total for both games. The value 18 adds the 2-point shortfall only once, and 16 is just the target.`,
      },
      {
        question: r`A student has a mean score of 70 on 3 tests, and each test is scored from 0 to 100. Can the student reach a mean of at least 80 on 4 tests?`,
        options: [r`Yes, because a score of 90 would be enough.`, r`Yes, because a score of 100 would be enough.`, r`No, because a score of 120 would be needed.`, r`No, because a score of 110 would be needed.`],
        correctAnswer: 3,
        explanation: r`The needed total is $80 \times 4 = 320$ and the total so far is $70 \times 3 = 210$, so the fourth test would have to be $320 - 210 = 110$, which is above the maximum of 100. A score of 90 comes from averaging 70 and 90 as if one test equalled three, and even 100 gives a mean of only $310 \div 4 = 77.5$. The score needed is 110, not 120.`,
      },
      {
        question: r`Over 9 days a runner has run a mean of 4.3 kilometers per day. The runner wants a mean of at least 5 kilometers per day over 10 days and will run a whole number of kilometers on the tenth day. What is the least distance, in kilometers, the runner needs to run on the tenth day?`,
        options: [r`11`, r`12`, r`6`, r`5`],
        correctAnswer: 1,
        explanation: r`The needed total is $5 \times 10 = 50$ kilometers and the total so far is $4.3 \times 9 = 38.7$, so the tenth day needs at least $50 - 38.7 = 11.3$ kilometers. Round up to 12, because 11 would leave the mean just under 5. The value 6 adds the 0.7 shortfall only once, and 5 is just the target.`,
      },
    ],
  },
}
