import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-center-spread`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`How do outliers affect mean vs. median?`]: {
    question: r`Five workers have commute times of 18, 20, 22, 24, and 26 minutes, so the mean and the median are both 22 minutes. After a road closure, the 26-minute commute becomes 76 minutes and the other four do not change. Which statement describes the new mean and median?`,
    options: [
      r`The mean rises by 10 minutes and the median stays at 22 minutes.`,
      r`The mean rises by 50 minutes and the median stays at 22 minutes.`,
      r`The mean rises by 10 minutes and the median rises by 10 minutes.`,
      r`The mean stays at 22 minutes and the median rises by 10 minutes.`,
    ],
    correctAnswer: 0,
    explanation: r`The total goes up by $76 - 26 = 50$ minutes, so the mean goes up by $\frac{50}{5} = 10$ minutes, to 32. The sorted list is now 18, 20, 22, 24, 76, so the middle value is still 22. A rise of 50 in the mean forgets to divide the change by the 5 values, and any choice that moves the median treats it as if it were pulled by the extreme value the way the mean is.`,
  },
  [r`Standard deviation — what does it measure?`]: {
    question: r`Two machines fill bags of rice. The fill weights from Machine A have a mean of 500 grams and a standard deviation of 2 grams. The fill weights from Machine B have a mean of 500 grams and a standard deviation of 9 grams. Which conclusion do these values support?`,
    options: [
      r`Machine B's fill weights are heavier on average than Machine A's.`,
      r`Machine B's fill weights cluster more tightly around 500 grams.`,
      r`Machine A's fill weights cluster more tightly around 500 grams.`,
      r`Machine A's fill weights are heavier on average than Machine B's.`,
    ],
    correctAnswer: 2,
    explanation: r`Standard deviation measures how far the values typically lie from the mean, so the smaller value, 2 grams, means Machine A's weights sit closer to 500 grams. Saying Machine B clusters more tightly reads a large standard deviation backward. The two choices about which machine is heavier on average confuse spread with center: both means are 500 grams.`,
  },
  [r`Mean, median, and mode — definitions?`]: {
    question: r`A player's points in seven games, in the order played, were 8, 3, 12, 3, 6, 14, and 3. Which choice gives the mean, the median, and the mode of the seven values?`,
    options: [
      r`Mean 6, median 7, mode 3`,
      r`Mean 7, median 3, mode 3`,
      r`Mean 7, median 6, mode 14`,
      r`Mean 7, median 6, mode 3`,
    ],
    correctAnswer: 3,
    explanation: r`The sum is 49, so the mean is $\frac{49}{7} = 7$. Sorted, the values are 3, 3, 3, 6, 8, 12, 14, so the middle (fourth) value is 6, and 3 occurs most often. A median of 3 comes from taking the middle value without sorting first, a mode of 14 takes the largest value instead of the most frequent one, and "mean 6, median 7" swaps the two measures.`,
  },
  [r`How do you find the median from a dot plot or a frequency table?`]: {
    question: r`A frequency table shows how many books each of 21 students read last month. Its five rows, in order, are: 1 book, 8 students; 2 books, 5 students; 3 books, 2 students; 4 books, 3 students; 5 books, 3 students. What is the median number of books read?`,
    options: [r`1`, r`2`, r`3`, r`11`],
    correctAnswer: 1,
    explanation: r`With 21 values the median is the value in position $\frac{21 + 1}{2} = 11$. Counting up, positions 1 to 8 are 1 book and positions 9 to 13 are 2 books, so the 11th value is 2. The answer 3 is the middle row of the table, 1 is the value with the highest frequency, and 11 is the position of the median, not the value found there.`,
  },
  [r`A value is added to a data set with a known mean. What is the fastest route to the new mean?`]: {
    question: r`A bowler has a mean score of 130 over 9 games. In the 10th game the bowler scores 180. What is the bowler's mean score over all 10 games?`,
    options: [r`135`, r`148`, r`150`, r`155`],
    correctAnswer: 0,
    explanation: r`The total for 9 games is $130 \times 9 = 1170$. Adding 180 gives 1350, and $\frac{1350}{10} = 135$. The answer 155 averages 130 and 180 as if they counted equally, 150 divides the new total by the old count of 9, and 148 adds $\frac{180}{10}$ to the old mean without rebuilding the total.`,
  },
  [r`Why can't you just average two group means to get the combined mean?`]: {
    question: r`A farm stand sold a mean of 12 baskets per day over 25 weekdays and a mean of 20 baskets per day over 15 weekend days. What was the mean number of baskets sold per day over all 40 days?`,
    options: [r`16`, r`17`, r`15`, r`24`],
    correctAnswer: 2,
    explanation: r`Weight each mean by its number of days: $\frac{25(12) + 15(20)}{40} = \frac{300 + 300}{40} = 15$. The answer 16 is the simple average of 12 and 20, which would be right only if the groups were the same size. The answer 17 swaps the two counts, and 24 divides the total of 600 by 25 days instead of 40.`,
  },
  [r`When comparing two box plots, what should you look for?`]: {
    question: r`Two box plots show test scores. For Class A the minimum, first quartile, median, third quartile, and maximum are 50, 60, 70, 80, and 90. For Class B they are 55, 70, 75, 78, and 95. Which statement correctly compares the two classes?`,
    options: [
      r`Class B has the higher median and the larger interquartile range.`,
      r`Class B has the higher median and the smaller interquartile range.`,
      r`Class A has the higher median and the smaller interquartile range.`,
      r`Class A has the higher median and the larger interquartile range.`,
    ],
    correctAnswer: 1,
    explanation: r`The medians are 70 for Class A and 75 for Class B, so Class B has the higher center. The interquartile ranges are $80 - 60 = 20$ for Class A and $78 - 70 = 8$ for Class B, so Class B's is smaller. Giving Class A the higher median reads its higher third quartile as the center, and giving Class B the larger interquartile range reads its higher maximum as a wider box; both ranges are in fact 40.`,
  },
  [r`How do you read a histogram?`]: {
    question: r`A histogram shows the wait times, in minutes, of 25 customers. Each interval includes its left endpoint but not its right endpoint. The bar heights are: 0 to 10, 9 customers; 10 to 20, 6 customers; 20 to 30, 4 customers; 30 to 40, 3 customers; 40 to 50, 3 customers. Which interval contains the median wait time?`,
    options: [
      r`0 to 10 minutes`,
      r`10 to 20 minutes`,
      r`20 to 30 minutes`,
      r`30 to 40 minutes`,
    ],
    correctAnswer: 1,
    explanation: r`The heights add to 25, so the median is the 13th value. Counting from the left, the first bar covers positions 1 to 9 and the second covers positions 10 to 15, so the 13th value is in the 10 to 20 interval. Choosing 0 to 10 picks the tallest bar, 20 to 30 picks the middle bar of the five, and 30 to 40 is far too high, since 19 of the 25 wait times are below 30 minutes.`,
  },
  [r`In a box plot, what does the box represent?`]: {
    question: r`A box plot summarizes the ages of 80 members of a club. The left whisker starts at 12, the box runs from 20 to 35 with a line inside it at 26, and the right whisker ends at 50. About how many of the 80 members have ages between 20 and 35?`,
    options: [r`15`, r`20`, r`40`, r`60`],
    correctAnswer: 2,
    explanation: r`The box runs from the first quartile to the third quartile, so it holds the middle 50% of the data: $0.50 \times 80 = 40$ members. The answer 20 is one quarter of the members, the share in a single section of the plot. The answer 60 counts three quarters, and 15 is the width of the box, $35 - 20$, which is a number of years and not a number of members.`,
  },
  [r`What is the range of a data set, and what is the interquartile range?`]: {
    question: r`A data set has the seven values 10, 12, 14, 16, 18, 20, and 22, so its first quartile is 12 and its third quartile is 20. The value 22 is replaced by 52 and no other value changes. How do the range and the interquartile range change?`,
    options: [
      r`The range increases by 42 and the interquartile range does not change.`,
      r`The range increases by 30 and the interquartile range increases by 30.`,
      r`The range does not change and the interquartile range increases by 30.`,
      r`The range increases by 30 and the interquartile range does not change.`,
    ],
    correctAnswer: 3,
    explanation: r`The range goes from $22 - 10 = 12$ to $52 - 10 = 42$, an increase of 30. The quartiles are still 12 and 20, so the interquartile range stays at 8. An increase of 42 reports the new range instead of the change in it, and any choice that moves the interquartile range by 30 forgets that it depends only on the middle half of the data, not on the greatest value.`,
  },
  [r`Every value in a data set has the same number added to it, or is multiplied by the same number. What happens to the mean, the median and the standard deviation?`]: {
    question: r`Scores on a quiz have a mean of 32 and a standard deviation of 4. To rescale the quiz, a teacher multiplies every score by 2 and then adds 5 to every result. What are the mean and the standard deviation of the rescaled scores?`,
    options: [
      r`Mean 69, standard deviation 8`,
      r`Mean 69, standard deviation 13`,
      r`Mean 69, standard deviation 4`,
      r`Mean 64, standard deviation 8`,
    ],
    correctAnswer: 0,
    explanation: r`Multiplying by 2 doubles both the mean and the standard deviation, to 64 and 8. Adding 5 then raises the mean to 69 but leaves the spread at 8. A standard deviation of 13 wrongly applies the added 5 to the spread, a standard deviation of 4 treats the spread as unchanged by the doubling, and a mean of 64 leaves the added 5 out of the mean.`,
  },
  [r`A score was entered wrongly and is corrected. How does the mean change?`]: {
    question: r`The masses of 16 parcels were recorded, and the mean was calculated as 42.0 kilograms. One parcel's mass had been entered as 30 kilograms when it was really 54 kilograms. What is the mean of the 16 masses after the entry is corrected?`,
    options: [r`40.5`, r`42.0`, r`43.5`, r`66.0`],
    correctAnswer: 2,
    explanation: r`The total rises by $54 - 30 = 24$ kilograms, so the mean rises by $\frac{24}{16} = 1.5$, to 43.5 kilograms. The answer 40.5 moves the mean the wrong way, 66.0 adds the whole 24 to the mean without dividing by the 16 values, and 42.0 assumes the mean cannot change because the number of values is the same.`,
  },
  [r`You need a mean of AT LEAST some value and scores are whole numbers. How do you find the least score needed?`]: {
    question: r`Over 6 weeks a salesperson has made a mean of 23 sales per week. The salesperson wants a mean of at least 24.5 sales per week over 7 weeks. The number of sales in a week is a whole number. What is the least number of sales needed in the seventh week?`,
    options: [r`25`, r`26`, r`33`, r`34`],
    correctAnswer: 3,
    explanation: r`The needed total is $24.5 \times 7 = 171.5$ and the total so far is $23 \times 6 = 138$, so the seventh week needs at least 33.5 sales, which rounds up to 34. With 33 sales the mean is $\frac{171}{7}$, just under 24.5, so rounding down fails. The answer 26 treats the six-week mean as a single week, and 25 only rounds the target itself up.`,
  },
}
