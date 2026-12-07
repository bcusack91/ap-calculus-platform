import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-scatterplots-best-fit`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What does the slope of a line of best fit represent?`]: {
    question: r`For a set of apartment buildings, the line of best fit $G = 0.35p + 12$ relates the number of residents $p$ to the daily water use $G$, measured in hundreds of gallons. Which is the best interpretation of $0.35$?`,
    options: [
      r`Each additional resident goes with a predicted 0.35 more gallons of daily water use.`,
      r`Each additional resident goes with a predicted 35 more gallons of daily water use.`,
      r`Each additional gallon of daily water use goes with a predicted 0.35 more residents.`,
      r`A building with no residents has a predicted daily water use of 35 gallons in total.`,
    ],
    correctAnswer: 1,
    explanation: r`The slope is the predicted change in $G$ for each 1-unit increase in $p$: 0.35 hundred gallons, which is 35 gallons, per additional resident. Reading it as 0.35 gallons ignores that $G$ is in hundreds of gallons. Gallons per resident is not residents per gallon, and the water use for no residents is the intercept, 12 hundred gallons.`,
  },
  [r`What is a residual and how do you calculate it?`]: {
    question: r`The line of best fit $y = 3.5x + 12$ relates the weekly water $x$, in liters, given to a tomato plant to its yield $y$, in tomatoes. One plant in the data set was given 8 liters and produced 37 tomatoes. What is this plant's residual, and where is its point?`,
    options: [
      r`The residual is $3$, and the point is above the line.`,
      r`The residual is $-3$, and the point is above the line.`,
      r`The residual is $3$, and the point is below the line.`,
      r`The residual is $-3$, and the point is below the line.`,
    ],
    correctAnswer: 3,
    explanation: r`The predicted yield is $3.5(8) + 12 = 40$, so the residual is actual minus predicted: $37 - 40 = -3$. A negative residual means the point is below the line. A residual of $3$ comes from subtracting in the wrong order, predicted minus actual, and a negative residual never goes with a point above the line.`,
  },
  [r`What is the difference between interpolation and extrapolation?`]: {
    question: r`A cafe builds a line of best fit for daily iced-drink sales from days when the high temperature $x$ was between 40 and 85 degrees. The line is then used to predict sales at four temperatures. Which prediction is an interpolation?`,
    options: [
      r`The prediction at $x = 32$ degrees`,
      r`The prediction at $x = 38$ degrees`,
      r`The prediction at $x = 62$ degrees`,
      r`The prediction at $x = 90$ degrees`,
    ],
    correctAnswer: 2,
    explanation: r`Interpolation is a prediction inside the range of the data, and only 62 lies between 40 and 85. The values 32 and 38 are below the range and 90 is above it, so those predictions are extrapolations. Being close to the range, like 38, still counts as outside it.`,
  },
  [r`What does the $y$-intercept of a line of best fit mean in context, and when is it meaningless?`]: {
    question: r`A biologist measures trout between 30 and 60 cm long and finds the line of best fit $m = 40L - 900$, where $L$ is the length in centimeters and $m$ is the mass in grams. Which statement about the number $-900$ is correct?`,
    options: [
      r`It is the predicted mass at a length of 0 cm, an extrapolation with no real meaning.`,
      r`It is the predicted change in mass for each 1 cm of length, reliable within the data.`,
      r`It is the length at which the predicted mass is 0 grams, reliable within the data.`,
      r`It is the predicted mass at a length of 0 cm, a reliable value for very small trout.`,
    ],
    correctAnswer: 0,
    explanation: r`The intercept is the predicted mass when $L = 0$. A length of 0 cm is far outside the 30 to 60 cm data, so this is an extrapolation, and a mass of $-900$ grams has no real meaning. The change per 1 cm is the slope, 40, the length that gives a predicted mass of 0 is $22.5$ cm, and a negative mass cannot be a reliable value for any trout.`,
  },
  [r`What does a pattern in a residual plot indicate?`]: {
    question: r`Four data sets are each modeled with a line. The residuals of each model are listed in order of increasing $x$. For which data set do the residuals suggest that a linear model is a good fit?`,
    options: [
      r`$4,\ 2,\ -1,\ -3,\ -1,\ 2,\ 4$`,
      r`$-3,\ -1,\ 1,\ 3,\ 1,\ -1,\ -3$`,
      r`$2,\ -3,\ 1,\ 3,\ -2,\ -1,\ 1$`,
      r`$-3,\ -2,\ -1,\ 0,\ 1,\ 2,\ 3$`,
    ],
    correctAnswer: 2,
    explanation: r`A good linear model leaves residuals scattered with no pattern, as in the list $2, -3, 1, 3, -2, -1, 1$, where the signs and sizes jump around. The list that falls and then rises is a U shape and the list that rises and then falls is an upside-down U, so both show a curve. The list that climbs steadily from $-3$ to $3$ is also a clear pattern.`,
  },
  [r`What is an outlier in a scatterplot?`]: {
    question: r`A scatterplot has the line of best fit $y = 2x + 5$. Four of its points are $(3, 11.5)$, $(6, 27)$, $(9, 23.4)$ and $(12, 28)$, and every other point lies within 1 unit of the line. Which of the four points is an outlier?`,
    options: [
      r`The point $(6, 27)$`,
      r`The point $(12, 28)$`,
      r`The point $(3, 11.5)$`,
      r`The point $(9, 23.4)$`,
    ],
    correctAnswer: 0,
    explanation: r`An outlier is far from the line, so it has a large residual. The line predicts $17$ at $x = 6$, so $(6, 27)$ has a residual of $10$. The point $(12, 28)$ has the largest $x$ and $y$ but the line predicts $29$ there, a residual of only $-1$, and the points at $x = 3$ and $x = 9$ have residuals of $0.5$ and $0.4$.`,
  },
  [r`The points in a scatterplot fall close to a line that slopes downward from left to right. How do you describe the association?`]: {
    question: r`A scatterplot shows the age $x$, in months, and the resale value $y$, in dollars, of 24 phones. The values range from 80 to 620 dollars, older phones tend to have lower values, and every point lies within 10 dollars of one straight line. Which best describes the association?`,
    options: [
      r`Weak, negative, and linear`,
      r`Strong, positive, and linear`,
      r`Strong, negative, and nonlinear`,
      r`Strong, negative, and linear`,
    ],
    correctAnswer: 3,
    explanation: r`Value falls as age rises, so the association is negative, and points within 10 dollars of a straight line over a 540-dollar spread hug that line, so it is strong and linear. "Weak" would need points spread widely around the line. "Positive" would need value to rise with age, and "nonlinear" would need the points to follow a curve.`,
  },
  [r`How do you use a line of best fit to find the $x$-value for a given prediction?`]: {
    question: r`The line of best fit $p = 1.5w + 18$ relates the number of weeks $w$ a person has trained to the number of push-ups $p$ the person can do. For what number of weeks does the line predict 63 push-ups?`,
    options: [
      r`$42$ weeks`,
      r`$30$ weeks`,
      r`$54$ weeks`,
      r`$112.5$ weeks`,
    ],
    correctAnswer: 1,
    explanation: r`The 63 is a prediction, so it replaces $p$: $1.5w + 18 = 63$ gives $1.5w = 45$ and $w = 30$. Substituting 63 for $w$ gives $112.5$, which is a number of push-ups, not weeks. Dividing 63 by 1.5 without subtracting 18 gives 42, and adding 18 instead of subtracting gives 54.`,
  },
  [r`How do you find the difference between two predictions from the same line of best fit?`]: {
    question: r`The line of best fit $C = 7.5d + 40$ relates the number of days $d$ in a month that an air conditioner ran to the month's electricity cost $C$, in dollars. How much greater is the predicted cost for a month with 14 days of use than for a month with 8 days of use?`,
    options: [
      r`$7.5$ dollars`,
      r`$85$ dollars`,
      r`$45$ dollars`,
      r`$165$ dollars`,
    ],
    correctAnswer: 2,
    explanation: r`The intercept cancels when two predictions are subtracted, so the difference is the slope times the difference in days: $7.5 \times 6 = 45$ dollars. Adding the intercept to that gives 85, the slope alone, 7.5, is the difference for only one extra day, and 165 comes from multiplying the slope by the sum of the days, 22.`,
  },
  [r`A point far from the pattern is added at the far right of a scatterplot. What happens to the line of best fit?`]: {
    question: r`A scatterplot has 20 points with $x$-values from 10 to 50 that lie close to a line with a negative slope. A new point is added at $x = 60$, far above where the pattern of the other points would place it. How do the line of best fit and the association change?`,
    options: [
      r`The slope becomes less steep and the association becomes weaker.`,
      r`The slope becomes steeper and the association becomes weaker.`,
      r`The slope becomes less steep and the association becomes stronger.`,
      r`The slope stays the same and the association becomes weaker.`,
    ],
    correctAnswer: 0,
    explanation: r`A far-right point pulls that end of the line toward itself. Here the right end of a falling line is pulled up, so the line falls less steeply, and a point far from the pattern makes the association weaker. The line would get steeper only if the point were far below the pattern, an unchanged slope fits an outlier near the middle $x$-values, and an outlier never strengthens the association.`,
  },
  [r`Two models are fit to the same data. How do you tell which fits better from the residuals?`]: {
    question: r`A hiker compares two formulas for predicting walking time on five trails. The residuals (actual time minus predicted time, in minutes) are $9, -9, 8, -8, 0$ for formula K and $1, 2, -1, 1, 1$ for formula M. Neither list shows a pattern. Which statement is correct?`,
    options: [
      r`Formula K fits better, because its residuals add up to zero.`,
      r`Formula K fits better, because its residuals are larger in size.`,
      r`Formula M fits better, because its residuals add up to four.`,
      r`Formula M fits better, because its residuals are smaller in size.`,
    ],
    correctAnswer: 3,
    explanation: r`Fit is judged by the size of the residuals: formula M misses each trail by 1 or 2 minutes, while formula K misses four of the five by 8 or 9 minutes. Formula K's residuals add to zero only because positives and negatives cancel, so a sum says nothing about fit, whether it is zero or four. Larger residuals mean a worse fit, not a better one.`,
  },
  [r`A strong association appears in a scatterplot. What can you NOT conclude from it?`]: {
    question: r`A researcher records the miles of bike lanes and the average commute time in each of 50 cities, with no experiment performed. The scatterplot shows a strong negative linear association. Which conclusion do the data support?`,
    options: [
      r`Building more miles of bike lanes will shorten a city's commute time.`,
      r`Cities with more miles of bike lanes tend to have shorter commute times.`,
      r`Shorter commute times cause cities to build more miles of bike lanes.`,
      r`Miles of bike lanes and commute times are unrelated across the cities.`,
    ],
    correctAnswer: 1,
    explanation: r`Observed data show association only, so the supported statement is that cities with more bike lanes tend to have shorter commutes. Saying that building lanes will shorten commutes, or that short commutes lead to building lanes, claims a cause, and another factor such as city size could drive both. "Unrelated" contradicts the strong association.`,
  },
}
