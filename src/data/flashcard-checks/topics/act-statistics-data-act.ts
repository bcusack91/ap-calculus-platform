import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-statistics-data-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`A player scored 14, 6, 21, 9, 6 and 16 points in six games. How do you find the median, and what is the trap?`]: {
    question: r`Six friends spent 31, 27, 35, 24, 40 and 29 minutes on the same puzzle. One friend says the median time is 29.5 minutes, the average of the two middle entries of the list. What is the correct median, in minutes?`,
    options: [r`29`, r`31`, r`30`, r`32`],
    correctAnswer: 2,
    explanation: r`Sorted, the times are 24, 27, 29, 31, 35, 40, and the two middle values are 29 and 31, so the median is $\frac{29 + 31}{2} = 30$. 29 takes only one of the two middle values, 31 is the mean ($186 \div 6$), and 32 averages the smallest and largest times.`,
  },
  [r`The list 6, 6, 9, 14, 16, 21 has mean 12 and median 11.5. The 21 is corrected to 51. What happens to the mean and to the median?`]: {
    question: r`Five test scores, 70, 74, 78, 82 and 86, have a mean of 78 and a median of 78. After a regrade, the 86 becomes 96. Which statement describes the change?`,
    options: [
      r`The mean rises by 2; the median is unchanged.`,
      r`The mean rises by 10; the median is unchanged.`,
      r`The mean rises by 2; the median rises by 2.`,
      r`The mean is unchanged; the median rises by 10.`,
    ],
    correctAnswer: 0,
    explanation: r`The total rises by 10, and $10 \div 5 = 2$, so the mean becomes 80. The middle score is still 78, so the median does not move. A mean rise of 10 forgets to share the change over 5 scores, a median rise of 2 treats the median like the mean, and "the mean is unchanged" swaps the roles of the two measures.`,
  },
  [r`After 4 rounds a bowler's mean score is 150. What must the bowler score in round 5 for the mean of all 5 rounds to be 156?`]: {
    question: r`The mean of 5 numbers is 20. One of the numbers, 12, is replaced by a new number, and the mean of the 5 numbers becomes 23. What is the new number?`,
    options: [r`15`, r`23`, r`35`, r`27`],
    correctAnswer: 3,
    explanation: r`The total goes from $5 \times 20 = 100$ to $5 \times 23 = 115$, a rise of 15, so the new number is $12 + 15 = 27$. 15 is only the change in the total, and 23 is the new mean. 35 assumes the other four numbers still total $4 \times 20 = 80$, but they total $100 - 12 = 88$.`,
  },
  [r`A store sold 30 shirts at 12 dollars each and 10 shirts at 20 dollars each. What was the mean price per shirt, and why is 16 wrong?`]: {
    question: r`A cyclist rode for 2 hours at 9 miles per hour and then for 1 hour at 6 miles per hour. What was the cyclist's mean speed, in miles per hour, for the whole 3-hour ride?`,
    options: [r`7.5`, r`8`, r`7`, r`24`],
    correctAnswer: 1,
    explanation: r`Rebuild the totals: $2(9) + 1(6) = 24$ miles in 3 hours, so the mean speed is $24 \div 3 = 8$. 7.5 averages the two speeds as if each lasted the same time, 7 swaps the two time periods, and 24 is the total distance, not a speed.`,
  },
  [r`A line graph shows the temperature at 8 a.m. (54°), 10 a.m. (60°), noon (71°) and 2 p.m. (75°). Between which two readings did the temperature rise the most?`]: {
    question: r`A line graph shows the water level of a reservoir, in feet, on the first day of each month: 84 in May, 79 in June, 77 in July, 69 in August and 66 in September. Between which two consecutive months did the level fall the most?`,
    options: [r`July to August`, r`August to September`, r`May to June`, r`June to July`],
    correctAnswer: 0,
    explanation: r`The drops are 5, 2, 8 and 3 feet, so the greatest fall, the steepest downward segment, is July to August. August to September ends at the lowest point but falls only 3 feet. May to June falls 5 feet and June to July only 2.`,
  },
  [r`A circle graph shows the favorite sports of 200 students, and the tennis sector is 15%. How many students chose tennis, and what is the sector's central angle?`]: {
    question: r`A circle graph shows the answers of 240 people to a survey about pets. The sector labeled "Cats" has a central angle of $90^{\circ}$. How many people chose cats?`,
    options: [r`90`, r`25`, r`60`, r`216`],
    correctAnswer: 2,
    explanation: r`A $90^{\circ}$ sector is $\frac{90}{360} = \frac{1}{4}$ of the circle, so it holds $\frac{1}{4} \times 240 = 60$ people. 90 reads the degrees as a count, and 25 is the percent. 216 treats the 90 as a percent, $0.90 \times 240$.`,
  },
  [r`A frequency table shows 0, 1, 2 and 3 absences for 5, 8, 4 and 3 students. How do you find the mean and the median?`]: {
    question: r`A camp recorded the hours of sleep of 16 campers: 3 campers slept 6 hours, 5 slept 7 hours, 6 slept 8 hours and 2 slept 9 hours. What is the median number of hours of sleep?`,
    options: [r`7`, r`8`, r`4`, r`7.5`],
    correctAnswer: 3,
    explanation: r`With 16 values the median is the average of the 8th and 9th. The running totals are 3, 8 and 14, so the 8th value is 7 and the 9th is 8, giving $\frac{7 + 8}{2} = 7.5$. 7 takes only the 8th value, 8 is the mode, and 4 is the mean of the frequencies, $16 \div 4$.`,
  },
  [r`6 customers rate a product 1 and $x$ customers rate it 3. The mean rating is 2.5. How do you find $x$?`]: {
    question: r`In a class, 4 students scored 70 on a quiz and $x$ students scored 90. The mean score of the class is 85. Which equation can be solved for $x$?`,
    options: [
      r`$\frac{280 + 90x}{4} = 85$`,
      r`$\frac{280 + 90x}{4 + x} = 85$`,
      r`$\frac{70 + 90x}{4 + x} = 85$`,
      r`$\frac{280 + 90}{4 + x} = 85$`,
    ],
    correctAnswer: 1,
    explanation: r`The total of the scores is $4(70) + 90x = 280 + 90x$, and the number of students is $4 + x$, so $\frac{280 + 90x}{4 + x} = 85$ (it gives $x = 12$). Dividing by 4 leaves the $x$ students out of the count, 70 alone counts only one of the four students, and $280 + 90$ counts only one of the $x$ students.`,
  },
  [r`In a stem-and-leaf plot, what values does the row 2 | 0 3 3 7 stand for, and how do you find the median of the whole plot?`]: {
    question: r`A stem-and-leaf plot shows the push-ups done by 11 students. The rows are 1 | 5 8, then 2 | 2 2 6 9, then 3 | 0 4 7, then 4 | 1 3. What is the median number of push-ups?`,
    options: [r`6`, r`22`, r`29`, r`26`],
    correctAnswer: 2,
    explanation: r`The values in order are 15, 18, 22, 22, 26, 29, 30, 34, 37, 41, 43, and with 11 values the median is the 6th, 29. 6 is the median's position, not its value. 22 is the mode, and 26 is the 5th value, one place short of the middle.`,
  },
  [r`A histogram of 20 ages has bars of height 3 (ages 10-19), 9 (20-29), 6 (30-39) and 2 (40-49). What can you find from it, and what can't you?`]: {
    question: r`A histogram shows the weights of 50 packages in intervals of 5 pounds, such as 10 to 14 pounds and 15 to 19 pounds. Which of the following can be found exactly from the histogram?`,
    options: [
      r`The number of packages from 10 to 14 pounds`,
      r`The mean weight of all 50 packages`,
      r`The weight of the heaviest package`,
      r`The single most common package weight`,
    ],
    correctAnswer: 0,
    explanation: r`Each bar's height is the number of packages in its interval, so the count from 10 to 14 pounds can be read directly. The bars hide the individual weights, so the mean, the heaviest weight and the most common single weight cannot be found exactly; the heaviest package could be anywhere in the last bar's interval.`,
  },
  [r`A box plot of 60 wait times has minimum 20, $Q_1 = 32$, median 40, $Q_3 = 46$ and maximum 70. What is the IQR, and about how many times are between 32 and 40?`]: {
    question: r`The five-number summary of the ages of 200 runners in a race is 18, 26, 33, 41 and 67 years. About how many of the runners are 26 years old or older?`,
    options: [r`100`, r`50`, r`15`, r`150`],
    correctAnswer: 3,
    explanation: r`The five numbers cut the runners into four groups of about 25% each, and three of those groups are at or above 26, the first quartile. So about $0.75 \times 200 = 150$ runners are 26 or older. 100 is only the middle 50%, 50 is the youngest 25%, and 15 is the IQR in years ($41 - 26$), not a number of runners.`,
  },
  [r`Each list has mean 10: 9, 10, 10, 11 and 2, 4, 16, 18. Which has the larger standard deviation, and what decides it?`]: {
    question: r`Two runners each average 60 seconds over 5 races. Runner A's times are 59, 60, 60, 61 and 60 seconds. Runner B's times are 52, 56, 60, 64 and 68 seconds. Which statement is true?`,
    options: [
      r`B's times have the smaller standard deviation.`,
      r`A's times have the smaller standard deviation.`,
      r`Their standard deviations are equal, like their means.`,
      r`A's standard deviation is 0, since A's mean is 60.`,
    ],
    correctAnswer: 1,
    explanation: r`Every one of A's times is within 1 second of the mean, while B's are up to 8 seconds away, so A's typical distance from the mean, the standard deviation, is smaller. Equal means say nothing about spread. A's standard deviation would be 0 only if all of A's times were exactly 60.`,
  },
  [r`What happens to the mean, the range and the standard deviation when the same number is added to every value? When every value is multiplied by 3?`]: {
    question: r`The hourly wages of a store's workers have a mean of 18 dollars, a range of 9 dollars and a standard deviation of 3 dollars. Every worker gets a raise of 2 dollars per hour. What are the new mean, range and standard deviation, in dollars?`,
    options: [
      r`Mean 20, range 9, standard deviation 3`,
      r`Mean 20, range 11, standard deviation 5`,
      r`Mean 20, range 9, standard deviation 5`,
      r`Mean 18, range 9, standard deviation 3`,
    ],
    correctAnswer: 0,
    explanation: r`Adding 2 to every wage shifts the mean up by 2, to 20, but every gap between wages stays the same, so the range stays 9 and the standard deviation stays 3. Adding 2 to the range or the standard deviation treats them like the mean, and leaving the mean at 18 forgets that every wage rose.`,
  },
  [r`On a scatterplot, the points fall from left to right and lie close to a straight line. What association does it show?`]: {
    question: r`A scatterplot shows the hours of sleep $x$ and the test score $y$ of 40 students. Overall the points trend upward from left to right, but they are widely scattered, and many lie far from any single line. Which best describes the association?`,
    options: [
      r`Strong positive association`,
      r`Weak negative association`,
      r`No association at all`,
      r`Weak positive association`,
    ],
    correctAnswer: 3,
    explanation: r`An upward trend from left to right is a positive association, and points scattered far from a line make it weak. A strong association would need points hugging a line, a negative one would fall from left to right, and "no association" would show no overall direction at all.`,
  },
  [r`The line of best fit for plant height $y$, in cm, $x$ weeks after planting is $y = 3.5x + 6$. What does it predict at week 8, and where does a plant measuring 31 cm at week 8 lie?`]: {
    question: r`A scatterplot shows hours spent reading $x$ and pages finished $y$ for a book club. The line of best fit is $y = 2.4x + 10$. One member read for 5 hours and finished 26 pages. How does this member's actual result compare with the line's prediction?`,
    options: [
      r`4 pages fewer than predicted`,
      r`14 pages more than predicted`,
      r`4 pages more than predicted`,
      r`16 pages more than predicted`,
    ],
    correctAnswer: 2,
    explanation: r`The line predicts $2.4(5) + 10 = 22$ pages, and 26 is 4 more, so the point lies above the line. "4 fewer" reverses the comparison. 14 compares 26 with $2.4(5) = 12$ and leaves out the 10, and 16 subtracts only the 10.`,
  },
  [r`A line of best fit passes through $(2, 40)$ and $(6, 60)$. What does it predict at $x = 10$, and what is the trap?`]: {
    question: r`A line of best fit for a club's membership $y$, $x$ years after it was founded, passes through $(4, 130)$ and $(8, 190)$. How many members does the line predict 2 years after the club was founded?`,
    options: [r`65`, r`100`, r`115`, r`160`],
    correctAnswer: 1,
    explanation: r`The rate is $\frac{190 - 130}{8 - 4} = 15$ members per year, and year 2 is 2 years before year 4, so the prediction is $130 - 2(15) = 100$. 65 scales $130 \times \frac{2}{4}$, which works only for a line through the origin. 115 goes back only 1 year, and 160 goes the wrong way, adding 30.`,
  },
}
