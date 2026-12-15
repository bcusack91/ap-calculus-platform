import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-scatterplots-line-fit-core-skills`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What is a scatterplot?`]: {
    question: r`Each dot on a scatterplot stands for one used car. The x-axis shows age in years, and the y-axis shows price in thousands of dollars. One dot is at (6, 9). What does this dot tell you?`,
    options: [r`There are 6 cars that cost 9 thousand dollars each.`, r`One car is 9 years old and costs 6 thousand dollars.`, r`One car is 6 years old and costs 9 thousand dollars.`, r`There are 9 cars on the plot that are 6 years old.`],
    correctAnswer: 2,
    explanation: r`Each dot is one car measured two ways. The first number is the x-value, the age, and the second is the y-value, the price. Switching the two numbers gives a 9-year-old car. The numbers are measurements of one car, not a count of cars.`,
  },
  [r`What is a line of best fit?`]: {
    question: r`Eight dots on a scatterplot rise in a loose band from left to right. Which of these is the best choice for a line of best fit?`,
    options: [r`A straight line that stays above all eight of the dots`, r`A zigzag line that connects all eight of the dots`, r`A flat line that stays below all eight of the dots`, r`A straight line through the middle of the band of dots`],
    correctAnswer: 3,
    explanation: r`A line of best fit is straight and runs through the middle of the dots, with some dots above it and some below. A zigzag that connects the dots is not a straight line. A line above all the dots or below all the dots misses the middle.`,
  },
  [r`What does it mean when the dots on a scatterplot rise from left to right?`]: {
    question: r`On a scatterplot, x is minutes of exercise and y is calories burned. The dots rise from left to right. Which statement fits the plot?`,
    options: [r`People burn the same calories for any exercise time.`, r`People who exercise longer tend to burn more calories.`, r`People who exercise longer tend to burn fewer calories.`, r`People who exercise less tend to burn more calories.`],
    correctAnswer: 1,
    explanation: r`Rising dots mean that as x increases, y tends to increase. Here, more minutes go with more calories. Saying that longer exercise goes with fewer calories, or that less exercise goes with more calories, describes falling dots. The same calories for any time would make a flat row of dots.`,
  },
  [r`What does it mean when the dots on a scatterplot fall from left to right?`]: {
    question: r`On a scatterplot, x is hours since a phone was charged and y is the battery level. The dots fall from left to right. Which statement fits the plot?`,
    options: [r`As the hours go up, the battery level tends to go down.`, r`As the hours go up, the battery level tends to go up.`, r`As the hours go up, the battery level tends to stay level.`, r`As the hours go down, the battery level tends to go down.`],
    correctAnswer: 0,
    explanation: r`Falling dots mean that as x increases, y tends to decrease, so more hours goes with less battery. If both went up together, or both went down together, the dots would rise. If the battery stayed level, the dots would make a flat row.`,
  },
  [r`In the equation y = 4x + 10, what does the slope of 4 mean?`]: {
    question: r`The line $y = 3x + 8$ predicts the height of a plant, in centimeters, after x weeks. About how much does the predicted height grow each week?`,
    options: [r`8 centimeters`, r`3 centimeters`, r`24 centimeters`, r`11 centimeters`],
    correctAnswer: 1,
    explanation: r`The slope is 3, the number multiplied by x, so the predicted height goes up by about 3 centimeters each week. The number 8 is the predicted height at week 0. The answer 11 adds 3 and 8, and 24 multiplies them.`,
  },
  [r`In the equation y = 6x + 12, what does the 12 mean?`]: {
    question: r`The line $y = 8x + 25$ predicts the dollars in a savings jar after x weeks. What does the 25 mean?`,
    options: [r`About 25 dollars go in the jar every week.`, r`About 25 weeks are needed to fill the jar.`, r`About 25 dollars were in the jar at week 0.`, r`About 25 dollars were in the jar at week 1.`],
    correctAnswer: 2,
    explanation: r`The number added at the end is the y-intercept, the predicted y when x is 0, so the jar started with about 25 dollars. The amount added each week is the slope, 8. At week 1 the line predicts $8 + 25 = 33$ dollars, and the 25 is in dollars, not weeks.`,
  },
  [r`How do you use a line of best fit to predict a value?`]: {
    question: r`The line $y = 4x + 3$ predicts the minutes needed to wash x dogs. How many minutes does it predict for 6 dogs?`,
    options: [r`27`, r`36`, r`13`, r`24`],
    correctAnswer: 0,
    explanation: r`Put 6 in for x: $4 \times 6 + 3 = 24 + 3 = 27$. The answer 13 adds 4, 6, and 3. The answer 24 forgets to add the 3, and 36 adds 6 and 3 first and then multiplies by 4.`,
  },
  [r`What is a residual, and how do you find one?`]: {
    question: r`A line of best fit predicts that a shop will sell 40 ice creams. The shop really sells 46. What is the residual?`,
    options: [r`$-6$`, r`$46$`, r`$86$`, r`$6$`],
    correctAnswer: 3,
    explanation: r`The residual is actual minus predicted: $46 - 40 = 6$. The answer $-6$ subtracts in the wrong order. The answer 86 adds the two numbers, and 46 is only the actual value.`,
  },
}
