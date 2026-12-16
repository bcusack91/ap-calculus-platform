import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-scatterplots-best-fit`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What does the slope of a line of best fit represent?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A study of a skills test reports two findings from its line of best fit: each additional hour of weekly practice goes with a predicted 4 more points, and a student with no practice is predicted to score 52 points. With $h$ the hours of practice and $s$ the score, which equation is the line of best fit?`,
        options: [r`$s = 4h + 52$`, r`$s = 52h + 4$`, r`$h = 4s + 52$`, r`$s = 52 - 4h$`],
        correctAnswer: 0,
        explanation: r`The predicted change in score for each 1 more hour is the slope, so the slope is $4$, and the prediction at $h = 0$ is the intercept, $52$: $s = 4h + 52$. $s = 52h + 4$ swaps the slope and the intercept, $h = 4s + 52$ predicts hours from score, and $s = 52 - 4h$ makes the score fall as practice rises.`,
      },
      {
        question: r`For a group of weather stations, the line of best fit $T = 71 - 0.6h$ relates a station's height $h$ above sea level, measured in hundreds of meters, to its mean July temperature $T$, in degrees. Which is the best interpretation of $0.6$?`,
        options: [
          r`Each additional 1 meter of height goes with a predicted temperature 0.6 degrees lower.`,
          r`Each additional 100 meters of height goes with a predicted temperature 0.6 degrees higher.`,
          r`Each additional 100 meters of height goes with a predicted temperature 0.6 degrees lower.`,
          r`Each additional 1 degree of temperature goes with a predicted height 0.6 meters lower.`,
        ],
        correctAnswer: 2,
        explanation: r`The slope is $-0.6$, the predicted change in $T$ for each 1-unit increase in $h$, and one unit of $h$ is 100 meters, so each additional 100 meters goes with a temperature 0.6 degrees lower. The "1 meter" choice ignores the units of $h$, the "higher" choice ignores the negative sign, and the "1 degree of temperature" choice reverses which variable is predicted.`,
      },
    ],
  },
  [r`What is a residual and how do you calculate it?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The line of best fit $t = 4d + 9$ relates the distance $d$, in kilometers, of a food delivery to the delivery time $t$, in minutes. One delivery in the data set covered 6 kilometers and took 38 minutes. What is the residual for this delivery?`,
        options: [r`$-5$ minutes`, r`$5$ minutes`, r`$14$ minutes`, r`$29$ minutes`],
        correctAnswer: 1,
        explanation: r`The predicted time is $4(6) + 9 = 33$ minutes, and residual = actual − predicted = $38 - 33 = 5$ minutes. $-5$ subtracts in the wrong order, $14$ leaves the intercept out of the prediction ($38 - 24$), and $29$ subtracts only the intercept ($38 - 9$).`,
      },
      {
        question: r`The line of best fit $E = 2x + 15$ relates the hours of sunshine $x$ in a week to the energy $E$, in kilowatt-hours, produced by a rooftop panel. In one week of the data set the panel produced 41 kilowatt-hours, and the residual for that week is $-4$. How many hours of sunshine did that week have?`,
        options: [r`$11$ hours`, r`$13$ hours`, r`$15$ hours`, r`$45$ hours`],
        correctAnswer: 2,
        explanation: r`Residual = actual − predicted, so $-4 = 41 - \text{predicted}$ and the predicted value is $45$. Then $2x + 15 = 45$ gives $x = 15$ hours. $11$ comes from taking the prediction as $37$ (the sign of the residual reversed), $13$ ignores the residual and solves $2x + 15 = 41$, and $45$ is the predicted energy, not the hours.`,
      },
      {
        question: r`A line of best fit predicts the sale price of a house from its floor area. One house in the data set sold for 318 thousand dollars, and its residual is 12 thousand dollars. What price did the line predict for this house, and where is the house's point?`,
        options: [
          r`The line predicted 306 thousand dollars, and the point is above the line.`,
          r`The line predicted 306 thousand dollars, and the point is below the line.`,
          r`The line predicted 330 thousand dollars, and the point is above the line.`,
          r`The line predicted 330 thousand dollars, and the point is below the line.`,
        ],
        correctAnswer: 0,
        explanation: r`Residual = actual − predicted, so $12 = 318 - \text{predicted}$ and the prediction is $306$ thousand dollars. A positive residual means the actual value is greater than the predicted one, so the point is above the line. $330$ comes from adding the residual to the actual price, and "below the line" belongs to a negative residual.`,
      },
      {
        question: r`A scatterplot has the line of best fit $y = 0.5x + 8$. Four of its data points are $(10, 16)$, $(20, 15)$, $(30, 24)$ and $(40, 29)$. Which of these four points has a negative residual?`,
        options: [r`The point $(10, 16)$`, r`The point $(30, 24)$`, r`The point $(40, 29)$`, r`The point $(20, 15)$`],
        correctAnswer: 3,
        explanation: r`The predictions at $x = 10, 20, 30, 40$ are $13, 18, 23, 28$. Actual − predicted gives $16 - 13 = 3$, $15 - 18 = -3$, $24 - 23 = 1$ and $29 - 28 = 1$, so only $(20, 15)$ has a negative residual and lies below the line. The other three points have actual values greater than their predictions, so their residuals are positive.`,
      },
      {
        question: r`The line of best fit $d = 90 - 4w$ relates the number of weeks $w$ since a treatment began to a patient's symptom score $d$. One patient in the data set had a score of 58 after 7 weeks. What is the residual for this patient?`,
        options: [r`$4$`, r`$-60$`, r`$-4$`, r`$30$`],
        correctAnswer: 2,
        explanation: r`The predicted score is $90 - 4(7) = 62$, and residual = actual − predicted = $58 - 62 = -4$. $4$ subtracts in the wrong order, $-60$ treats the slope as positive (a prediction of $118$), and $30$ subtracts only $4(7) = 28$ from the actual score.`,
      },
      {
        question: r`The line of best fit $L = 2.5w + 6$ relates the number of weeks $w$ a lifter has trained to the increase $L$, in kilograms, in the lifter's best lift. For one lifter in the data set who trained for 12 weeks, the residual is $0$. What was this lifter's actual increase?`,
        options: [r`$36$ kilograms`, r`$0$ kilograms`, r`$30$ kilograms`, r`$2.4$ kilograms`],
        correctAnswer: 0,
        explanation: r`A residual of $0$ means actual = predicted, so the actual increase is $2.5(12) + 6 = 36$ kilograms and the point is on the line. $0$ confuses the residual with the actual value, $30$ leaves out the intercept, and $2.4$ comes from setting the equation equal to $12$ and solving for $w$.`,
      },
    ],
  },
  [r`What is the difference between interpolation and extrapolation?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A line of best fit for 10-kilometer race times is built from runners aged 18 to 45. It is then used to predict the times of four other runners. Which of the four predictions is the least reliable?`,
        options: [
          r`The prediction for a runner aged 47`,
          r`The prediction for a runner aged 80`,
          r`The prediction for a runner aged 30`,
          r`The prediction for a runner aged 16`,
        ],
        correctAnswer: 1,
        explanation: r`Predictions outside the data range of 18 to 45 are extrapolations, and they become less reliable the farther they are from the data. Age 80 is 35 years beyond the range, while ages 16 and 47 are only 2 years outside it, and age 30 is inside the range, an interpolation.`,
      },
      {
        question: r`A line of best fit for house prices is built from houses with floor areas between 800 and 2,400 square feet. An agent uses the line for a house of 1,500 square feet and for a house of 5,000 square feet. Which statement is correct?`,
        options: [
          r`Both predictions are interpolations, and the two are about equally reliable.`,
          r`The 5,000 prediction is an interpolation, and it is the more reliable one.`,
          r`The 1,500 prediction is an extrapolation, and it is the less reliable one.`,
          r`The 1,500 prediction is an interpolation, and it is the more reliable one.`,
        ],
        correctAnswer: 3,
        explanation: r`1,500 square feet lies inside the data range of 800 to 2,400, so that prediction is an interpolation and is reliable. 5,000 square feet lies far outside the range, so that prediction is an extrapolation and is less reliable. The other choices put one of the two areas on the wrong side of the data range.`,
      },
    ],
  },
  [r`What does the $y$-intercept of a line of best fit mean in context, and when is it meaningless?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The line of best fit $v = -3t + 48$ gives the value $v$, in thousands of dollars, of a delivery van $t$ years after it was bought. The line was built from vans aged 0 to 10 years, including several brand-new vans. What does the line predict for a brand-new van, and is that prediction inside the data range?`,
        options: [
          r`48 thousand dollars, a prediction inside the data range`,
          r`48 thousand dollars, a prediction outside the data range`,
          r`45 thousand dollars, a prediction inside the data range`,
          r`3 thousand dollars, a prediction outside the data range`,
        ],
        correctAnswer: 0,
        explanation: r`A brand-new van has $t = 0$, so the prediction is the $y$-intercept, $48$ thousand dollars. Because the data include vans with $t = 0$, this is inside the data range and has a real meaning. $45$ is the prediction at $t = 1$, and $3$ is the size of the slope, the predicted loss in value each year.`,
      },
      {
        question: r`Four lines of best fit are described by their variables and the range of the data used. For which line is the $y$-intercept a prediction inside the data, so that it has a real meaning?`,
        options: [
          r`Tree height against age, from trees aged 15 to 60 years`,
          r`Monthly rent against floor area, from 40 to 120 m²`,
          r`Test score against hours studied, from 0 to 12 hours`,
          r`Adult weight against height, from 150 to 200 cm tall`,
        ],
        correctAnswer: 2,
        explanation: r`The $y$-intercept is the predicted $y$ when $x = 0$, and it has a real meaning only when $x = 0$ lies in or near the data. Only the study-hours data include $x = 0$, where the intercept is the predicted score with no studying. For the tree, rent and weight lines, $x = 0$ (age 0, no floor area, height 0) is far outside the data, so the intercept is an extrapolation.`,
      },
    ],
  },
  [r`What does a pattern in a residual plot indicate?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A set of data points lies along a curve that bends upward, rising more and more steeply as $x$ increases. A student fits a line to the data anyway. Read from left to right, what will the residual plot most likely show?`,
        options: [
          r`Residuals scattered at random above and below zero`,
          r`Residuals equal to zero at every one of the points`,
          r`Negative residuals at both ends, positive in the middle`,
          r`Positive residuals at both ends, negative in the middle`,
        ],
        correctAnswer: 3,
        explanation: r`A line through data that bends upward passes below the points at both ends and above the points in the middle, so the residuals (actual − predicted) are positive at the ends and negative in the middle. That curved pattern signals that a line is not a good fit. Random scatter would mean the line fits well, zero residuals would need every point on the line, and the reversed pattern belongs to data that bends downward.`,
      },
      {
        question: r`A student fits a line to nine data points. In order of increasing $x$, the residuals are $4,\ 2,\ 0,\ -3,\ -4,\ -3,\ 0,\ 2,\ 2$. Which conclusion is correct?`,
        options: [
          r`The line is a good fit, because the residuals add up to exactly zero.`,
          r`The line is a poor fit, because the residuals follow a curved pattern.`,
          r`The line is a good fit, because the residuals have both signs present.`,
          r`The line is a poor fit, because the residuals are not all equal to zero.`,
        ],
        correctAnswer: 1,
        explanation: r`The residuals fall steadily from $4$ to $-4$ and then rise again, a U-shaped pattern, which suggests a linear model is not a good fit. A sum of zero and a mix of signs both happen for poor fits too, because positives and negatives cancel. Residuals do not need to equal zero for a good fit; they need to be randomly scattered.`,
      },
    ],
  },
  [r`What is an outlier in a scatterplot?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A scatterplot has 15 points with $x$-values from 1 to 10, all within 1 unit of the line of best fit $y = 2x + 1$. Four more points are measured. Which of them would be an outlier?`,
        options: [r`The point $(12, 25)$`, r`The point $(5, 11)$`, r`The point $(1, 3)$`, r`The point $(8, 30)$`],
        correctAnswer: 3,
        explanation: r`An outlier falls far from the pattern, so it has a large residual. At $x = 8$ the line predicts $17$, so $(8, 30)$ has a residual of $13$. The other three points lie exactly on the line: $2(12) + 1 = 25$, $2(5) + 1 = 11$ and $2(1) + 1 = 3$. Having the largest $x$-value does not make $(12, 25)$ an outlier, because it follows the pattern.`,
      },
      {
        question: r`A line of best fit is drawn for a scatterplot. The residuals of five of the points are: P, $0.8$; Q, $-1.1$; R, $9.6$; S, $-0.4$; T, $1.2$. All other points have residuals between $-1.5$ and $1.5$. Which statement is correct?`,
        options: [
          r`Point R is an outlier, because its residual is far larger in size than the others.`,
          r`Point Q is an outlier, because its residual is the most negative one in the list.`,
          r`Point S is an outlier, because its residual is the closest to zero in the list.`,
          r`Point T is an outlier, because its residual is positive and greater than one.`,
        ],
        correctAnswer: 0,
        explanation: r`An outlier lies far from the line of best fit, which means a residual much larger in size than the rest. R's residual of $9.6$ is several times any other, so R is the outlier. Q's $-1.1$ and T's $1.2$ are within the usual range of $-1.5$ to $1.5$, and S's $-0.4$ means S is very close to the line.`,
      },
    ],
  },
  [r`The points in a scatterplot fall close to a line that slopes downward from left to right. How do you describe the association?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A scatterplot shows the distance from the coast $x$ and the yearly rainfall $y$ for 30 towns. Towns farther from the coast tend to have less rainfall, and the trend follows a straight line, but the points are spread widely around that line. Which best describes the association?`,
        options: [
          r`Strong, negative, and linear`,
          r`Weak, negative, and linear`,
          r`Weak, positive, and linear`,
          r`Weak, negative, and nonlinear`,
        ],
        correctAnswer: 1,
        explanation: r`Rainfall tends to fall as distance rises, so the association is negative, and the trend follows a straight line, so it is linear. Points spread widely around the line make it weak, not strong. "Positive" would need rainfall to rise with distance, and "nonlinear" would need a curved trend.`,
      },
      {
        question: r`Each list gives the $y$-values of five points whose $x$-values are $1, 2, 3, 4, 5$, in that order. Which list shows a strong negative linear association?`,
        options: [
          r`$20,\ 25,\ 31,\ 35,\ 40$`,
          r`$40,\ 22,\ 12,\ 7,\ 5$`,
          r`$40,\ 12,\ 33,\ 8,\ 25$`,
          r`$40,\ 35,\ 31,\ 25,\ 20$`,
        ],
        correctAnswer: 3,
        explanation: r`In $40, 35, 31, 25, 20$ the values drop by about $5$ for each step in $x$, so the points fall close to a downward line: strong, negative and linear. $20, 25, 31, 35, 40$ rises, so it is positive. $40, 22, 12, 7, 5$ drops by less each step, a curve, so it is nonlinear. $40, 12, 33, 8, 25$ jumps far above and below any line, so it is weak.`,
      },
    ],
  },
  [r`How do you use a line of best fit to find the $x$-value for a given prediction?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The line of best fit $v = 24 - 1.5t$ relates the number of hours $t$ since a tank was filled to the water level $v$, in centimeters. After how many hours does the line predict a water level of 15 centimeters?`,
        options: [r`$1.5$ hours`, r`$6$ hours`, r`$9$ hours`, r`$26$ hours`],
        correctAnswer: 1,
        explanation: r`Set the equation equal to the prediction: $24 - 1.5t = 15$, so $1.5t = 9$ and $t = 6$ hours. $1.5$ comes from substituting $15$ for $t$ ($24 - 22.5$), $9$ stops before dividing by the slope, and $26$ adds $15$ and $24$ before dividing by $1.5$.`,
      },
      {
        question: r`The line of best fit $s = 0.4a + 22$ relates a store's weekly advertising spending $a$, in hundreds of dollars, to the number $s$ of units it sells that week. For how many dollars of advertising spending does the line predict sales of 50 units?`,
        options: [r`$70$ dollars`, r`$4{,}200$ dollars`, r`$7{,}000$ dollars`, r`$18{,}000$ dollars`],
        correctAnswer: 2,
        explanation: r`Set $0.4a + 22 = 50$, so $0.4a = 28$ and $a = 70$. Since $a$ is in hundreds of dollars, the spending is $70 \times 100 = 7{,}000$ dollars. $70$ dollars forgets the units of $a$, $4{,}200$ comes from substituting $50$ for $a$ (which gives $42$), and $18{,}000$ adds $22$ instead of subtracting it ($72 \div 0.4 = 180$).`,
      },
      {
        question: r`The line of best fit $p = 4n - 10$ relates the number $n$ of cars washed at a fundraiser to the profit $p$, in dollars. For what number of cars does the line predict a profit of 62 dollars?`,
        options: [r`$238$ cars`, r`$13$ cars`, r`$72$ cars`, r`$18$ cars`],
        correctAnswer: 3,
        explanation: r`Set $4n - 10 = 62$, so $4n = 72$ and $n = 18$ cars. $238$ comes from substituting $62$ for $n$ ($4 \times 62 - 10$), $13$ subtracts $10$ instead of adding it ($52 \div 4$), and $72$ stops before dividing by the slope.`,
      },
      {
        question: r`The line of best fit $h = 28 - 3.5t$ relates the number of hours $t$ a candle has burned to its height $h$, in centimeters. After how many hours does the line predict a height of 0 centimeters?`,
        options: [r`$8$ hours`, r`$24.5$ hours`, r`$28$ hours`, r`$98$ hours`],
        correctAnswer: 0,
        explanation: r`Set the equation equal to the predicted height: $28 - 3.5t = 0$, so $3.5t = 28$ and $t = 8$ hours. $28$ comes from substituting $0$ for $t$, which gives the starting height, $24.5$ is the height after 1 hour ($28 - 3.5$), and $98$ multiplies $28$ by $3.5$ instead of dividing.`,
      },
      {
        question: r`The line of best fit $y = \frac{3}{4}x + 6$ relates the number of customers $x$ who visit a bakery in a morning to the number of loaves $y$ it sells. For what number of customers does the line predict sales of 30 loaves?`,
        options: [r`$18$ customers`, r`$28.5$ customers`, r`$32$ customers`, r`$48$ customers`],
        correctAnswer: 2,
        explanation: r`Set $\frac{3}{4}x + 6 = 30$, so $\frac{3}{4}x = 24$ and $x = 24 \times \frac{4}{3} = 32$ customers. $18$ multiplies $24$ by $\frac{3}{4}$ instead of dividing, $28.5$ comes from substituting $30$ for $x$, and $48$ adds $6$ instead of subtracting it ($36 \times \frac{4}{3}$).`,
      },
      {
        question: r`The line of best fit $n = 25t + 150$ relates the number of years $t$ after 2010 to the number $n$ of members of a cycling club. In what year does the line predict 500 members?`,
        options: [r`The year $2014$`, r`The year $2024$`, r`The year $2030$`, r`The year $2036$`],
        correctAnswer: 1,
        explanation: r`Set $25t + 150 = 500$, so $25t = 350$ and $t = 14$, which is 14 years after 2010: the year 2024. $2030$ ignores the intercept ($500 \div 25 = 20$), $2036$ adds $150$ instead of subtracting it ($650 \div 25 = 26$), and $2014$ counts the 14 years from 2000 instead of from 2010.`,
      },
    ],
  },
  [r`How do you find the difference between two predictions from the same line of best fit?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The line of best fit $s = 95 - 1.2m$ relates the minutes $m$ of screen time before bed to a sleep-quality score $s$. How much lower is the predicted score for 45 minutes of screen time than for 20 minutes?`,
        options: [r`$1.2$ points`, r`$30$ points`, r`$78$ points`, r`$125$ points`],
        correctAnswer: 1,
        explanation: r`The intercept cancels, so the predictions differ by the slope times the difference in $m$: $1.2 \times (45 - 20) = 1.2 \times 25 = 30$ points. $1.2$ is the difference for only 1 minute, $78$ multiplies by the sum $45 + 20 = 65$, and $125$ adds the intercept $95$ to the correct difference.`,
      },
      {
        question: r`The line of best fit $C = 2.5k + 18$ relates the length $k$ of a taxi ride, in kilometers, to its fare $C$, in dollars. The predicted fares for two rides differ by 40 dollars. By how many kilometers do the lengths of the two rides differ?`,
        options: [r`$100$ kilometers`, r`$8.8$ kilometers`, r`$23.2$ kilometers`, r`$16$ kilometers`],
        correctAnswer: 3,
        explanation: r`The difference in predictions equals the slope times the difference in $k$, so $40 = 2.5 \times \Delta k$ and $\Delta k = 16$ kilometers. The intercept cancels, so it plays no part: $8.8$ subtracts $18$ first ($22 \div 2.5$) and $23.2$ adds it ($58 \div 2.5$). $100$ multiplies $40$ by the slope instead of dividing.`,
      },
      {
        question: r`A line of best fit relates a seedling's age, in days, to its mass, in grams. The line predicts a mass 24 grams greater for a seedling that is 8 days older than another. How much greater is the predicted mass for a seedling that is 5 days older than another?`,
        options: [r`$15$ grams`, r`$3$ grams`, r`$38.4$ grams`, r`$21$ grams`],
        correctAnswer: 0,
        explanation: r`A difference in predictions is the slope times the difference in $x$, so the slope is $24 \div 8 = 3$ grams per day, and 5 days gives $3 \times 5 = 15$ grams. $3$ is the slope alone, the difference for 1 day. $38.4$ inverts the scaling ($24 \times \frac{8}{5}$), and $21$ subtracts 3 grams for the 3 fewer days instead of 3 grams for each of them.`,
      },
      {
        question: r`The line of best fit $E = 0.25m + 40$ relates the number of minutes $m$ a person runs to the energy $E$, in units, recorded by a fitness band. How much greater is the predicted energy for a run of 2 hours than for a run of 1.5 hours?`,
        options: [r`$0.125$ units`, r`$47.5$ units`, r`$7.5$ units`, r`$52.5$ units`],
        correctAnswer: 2,
        explanation: r`The runs differ by 0.5 hours, which is 30 minutes, and $m$ is in minutes, so the predictions differ by $0.25 \times 30 = 7.5$ units. $0.125$ uses 0.5 without changing hours to minutes, $47.5$ adds the intercept $40$, which cancels in a difference, and $52.5$ multiplies by the sum $120 + 90 = 210$ minutes.`,
      },
      {
        question: r`A line of best fit is $y = 6x + 20$. The difference between its predictions at $x = 3$ and $x = 11$ is how many times as great as the difference between its predictions at $x = 3$ and $x = 5$?`,
        options: [r`$1.72$ times as great`, r`$2.2$ times as great`, r`$48$ times as great`, r`$4$ times as great`],
        correctAnswer: 3,
        explanation: r`Each difference is the slope times the difference in $x$: $6 \times 8 = 48$ and $6 \times 2 = 12$, and $48 \div 12 = 4$. The slope cancels, so the ratio is just $8 \div 2$. $1.72$ divides the predictions themselves ($86 \div 50$), $2.2$ divides the $x$-values ($11 \div 5$), and $48$ is the larger difference, not a ratio.`,
      },
      {
        question: r`The line of best fit $P = 0.06n + 1.5$ relates the number of pages $n$ in a print job to the printing time $P$, in minutes. How much longer is the predicted time for a 350-page job than for a 200-page job?`,
        options: [r`$9$ minutes`, r`$10.5$ minutes`, r`$33$ minutes`, r`$0.06$ minutes`],
        correctAnswer: 0,
        explanation: r`Multiply the slope by the difference in pages: $0.06 \times (350 - 200) = 0.06 \times 150 = 9$ minutes. $10.5$ adds the intercept $1.5$, which cancels in a difference, $33$ multiplies by the sum $350 + 200 = 550$, and $0.06$ is the difference for only 1 page.`,
      },
    ],
  },
  [r`A point far from the pattern is added at the far right of a scatterplot. What happens to the line of best fit?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A scatterplot has 20 points with $x$-values from 0 to 40, all very close to the line $y = x + 10$. One more point will be added. Which added point would change the slope of the line of best fit the most?`,
        options: [r`The point $(20, 70)$`, r`The point $(40, 50)$`, r`The point $(40, 10)$`, r`The point $(20, 30)$`],
        correctAnswer: 2,
        explanation: r`The line predicts $50$ at $x = 40$, so $(40, 10)$ is far below the pattern at the far right and pulls that end of the line down, changing the slope. $(20, 70)$ is just as far from the pattern but sits at the middle $x$-values, so it mostly slides the line up. $(40, 50)$ and $(20, 30)$ lie on the line and barely change it.`,
      },
      {
        question: r`A scatterplot has 25 points with $x$-values from 5 to 25, all very close to the line $y = 2x + 3$. After one point is added, the slope of the line of best fit drops from $2$ to about $1.4$ and the association is weaker. Which point was most likely added?`,
        options: [r`The point $(30, 63)$`, r`The point $(30, 20)$`, r`The point $(30, 110)$`, r`The point $(15, 33)$`],
        correctAnswer: 1,
        explanation: r`The pattern predicts $2(30) + 3 = 63$ at $x = 30$, so $(30, 20)$ is far below the pattern at the far right. It pulls the right end of the line down, which lowers the slope, and it weakens the association. $(30, 110)$ would pull the right end up and raise the slope, while $(30, 63)$ and $(15, 33)$ lie on the line and change almost nothing.`,
      },
    ],
  },
  [r`Two models are fit to the same data. How do you tell which fits better from the residuals?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Two models are fit to the same seven data points. In order of increasing $x$, the residuals are $3,\ 1,\ -2,\ -4,\ -2,\ 1,\ 3$ for Model A and $1,\ -2,\ 2,\ -1,\ 1,\ -2,\ 1$ for Model B. Which model fits the data better?`,
        options: [
          r`Model B, because its residuals are smaller in size and show no pattern.`,
          r`Model A, because its residuals form a smooth and regular curved pattern.`,
          r`Neither one, because both lists of residuals add up to exactly zero.`,
          r`Model A, because its largest residual is greater than Model B's largest.`,
        ],
        correctAnswer: 0,
        explanation: r`Model B's residuals are at most $2$ in size and switch sign with no pattern, while Model A's reach $4$ and trace a U shape, which signals the wrong type of model. So Model B fits better. Both lists add up to zero, which shows why adding residuals tells nothing, and larger or patterned residuals are signs of a worse fit, not a better one.`,
      },
      {
        question: r`Two models are fit to the same four data points. The residuals are $4,\ -5,\ 3,\ -6$ for Model X and $-2,\ 3,\ 7,\ -2$ for Model Y. Neither list shows a pattern. Which model fits better, and what supports that choice?`,
        options: [
          r`Model X, since its residuals add up to $-4$`,
          r`Model Y, since its residuals add up to $6$`,
          r`Model X, since its residual sizes total $18$`,
          r`Model Y, since its residual sizes total $14$`,
        ],
        correctAnswer: 3,
        explanation: r`Compare the sizes of the residuals: $4 + 5 + 3 + 6 = 18$ for Model X and $2 + 3 + 7 + 2 = 14$ for Model Y, so Model Y's residuals are smaller overall and it fits better. The sums $-4$ and $6$ say nothing about fit, because positive and negative residuals cancel. A total size of $18$ is larger, which is evidence against Model X.`,
      },
    ],
  },
  [r`A strong association appears in a scatterplot. What can you NOT conclude from it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`For 40 beach towns, a scatterplot of the number of ice cream shops against the number of sunburn cases treated each summer shows a strong positive association. No experiment was performed. Which statement is the most reasonable?`,
        options: [
          r`Ice cream shops cause sunburn, since the association is a strong one.`,
          r`Another factor, such as sunny weather, may raise both of the counts.`,
          r`Sunburn causes shops to open, since the association is a strong one.`,
          r`The two counts are unrelated, since no experiment was ever performed.`,
        ],
        correctAnswer: 1,
        explanation: r`Observed data show association only, and a strong association can arise because another factor, such as sunny weather or the number of visitors, drives both variables. Neither direction of cause can be concluded without an experiment with random assignment. The counts are still related: the association is real even though cause is not shown.`,
      },
      {
        question: r`A scientist wants to conclude that a fertilizer causes tomato plants to grow taller. Which study would support that conclusion?`,
        options: [
          r`Record the fertilizer use and plant height on 200 farms, then plot them.`,
          r`Survey 500 gardeners who each chose how much fertilizer to use.`,
          r`Randomly assign plants to fertilizer amounts, then compare the heights.`,
          r`Find a line of best fit whose data points all lie very close to it.`,
        ],
        correctAnswer: 2,
        explanation: r`A conclusion about cause needs an experiment with random assignment, which balances other factors such as soil and sunlight across the groups. Recording farms or surveying gardeners gives observed data, which can show only an association. A line that fits closely shows a strong association, and a strong association still does not show cause.`,
      },
    ],
  },
}
