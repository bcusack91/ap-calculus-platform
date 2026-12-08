export const lessonData = {
  topicSlug: 'sat-statistics-data-interpretation-advanced',
  sections: [
    {
      id: 'sdi-adv-p3-intro',
      type: 'text' as const,
      content: `# Statistics & Data Interpretation: Timed Drill

**Part 3 of 3 — 4 Questions, About 90 Seconds Each**

Work these against a clock: six minutes for the set. On each one, turn every mean into a total before doing anything else, and mark what the last sentence asks for: a change or a value, a mean or a median, a count or a ratio. If two groups combine, decide which is larger before you compute. If the data set is edited, find both statistics before and after. If you are averaging two averages, stop.`
    },
    {
      id: 'sdi-adv-p3-q1',
      type: 'quiz' as const,
      question: 'A bakery recorded the number of loaves it sold on each of eight days. On seven of the days it sold 46, 52, 55, 61, 64, 70, and 73 loaves. The mean number of loaves sold per day for the eight days was 59.5. What is the median number of loaves sold per day for the eight days?',
      options: [
        '$55$',
        '$59.5$',
        '$58$',
        '$61$'
      ],
      correctAnswer: 2,
      explanation: 'Eight days at a mean of 59.5 total 476, and the seven known days total 421, so the eighth day had 55 loaves. In order the values are 46, 52, 55, 55, 61, 64, 70, 73, and the median is $(55 + 61)/2 = 58$. The value $55$ is the missing day, not the median, and $59.5$ is the mean. The value $61$ is the median of the seven known days, found without inserting the eighth.'
    },
    {
      id: 'sdi-adv-p3-q2',
      type: 'quiz' as const,
      question: 'On weekdays last month, a café served 48 catering orders with a mean value of 9 dollars per person. Its weekend catering orders had a mean value of 14 dollars per person. For all of the catering orders combined, the mean value was 11 dollars per person. How many weekend catering orders did the café serve?',
      options: [
        '$32$',
        '$72$',
        '$48$',
        '$80$'
      ],
      correctAnswer: 0,
      explanation: 'The combined mean is 2 above the weekday mean and 3 below the weekend mean, so weekday to weekend orders is $3 : 2$ and the weekend count is $48 \\cdot \\frac{2}{3} = 32$. Check: $\\frac{48(9) + 32(14)}{80} = \\frac{880}{80} = 11$. The value $72$ reverses the lever, which would pull the mean toward 14. The value $80$ is the combined number of orders, and $48$ assumes the two groups are the same size.'
    },
    {
      id: 'sdi-adv-p3-q3',
      type: 'quiz' as const,
      question: 'Data set P consists of 50 values: 25 of them are 10 and 25 of them are 30. Data set Q consists of 50 values: 10 of them are 10, 30 of them are 20, and 10 of them are 30. Which of the following correctly compares the means and the standard deviations of the two data sets?',
      options: [
        'The means are equal, and the standard deviations are equal.',
        'The means are equal, and P has the greater standard deviation.',
        'The means are equal, and Q has the greater standard deviation.',
        'P has the greater mean, and P has the greater standard deviation.'
      ],
      correctAnswer: 1,
      explanation: 'Both sets are symmetric about 20, so both means are 20. Every value in P lies 10 from the mean, while 30 of the 50 values in Q lie exactly at the mean, so P is more spread out and has the greater standard deviation. Equal means do not imply equal spread. Q has more distinct values, but its values lie closer to 20 on the whole, and P has no greater mean because its 10s and 30s balance.'
    },
    {
      id: 'sdi-adv-p3-q4',
      type: 'quiz' as const,
      question: 'After 7 quizzes, a student has a mean quiz score of 86. Each quiz score is a whole number. The student wants the mean score for 8 quizzes to be at least 87.3. What is the least score the student can earn on the eighth quiz and still meet this goal?',
      options: [
        '$96.4$',
        '$88.6$',
        '$96$',
        '$97$'
      ],
      correctAnswer: 3,
      explanation: 'The total after 7 quizzes is $7(86) = 602$, and the goal requires a total of at least $8(87.3) = 698.4$, so the eighth score must be at least 96.4. Scores are whole numbers and the bound is a minimum, so the least score is $97$. The value $96.4$ is not a possible score, and $96$ rounds the wrong way, giving a mean of $698/8 = 87.25$. The value $88.6$ adds the 1.3-point gap once instead of making it up across all 8 quizzes.'
    }
  ]
};
