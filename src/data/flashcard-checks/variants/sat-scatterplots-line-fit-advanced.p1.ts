import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-scatterplots-line-fit-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Define the residual, and say what its sign means.`]: {
    kind: 'calc',
    more: [
      {
        question: r`A café's line of best fit relating the number of flyers $x$ it hands out in a week, in hundreds, to its number of new customers $y$ is $y = 0.8x + 15$. In a week when it handed out $50$ hundred flyers, it gained $52$ new customers. What is the residual for that week?`,
        options: [r`$3$`, r`$12$`, r`$-3$`, r`$55$`],
        correctAnswer: 2,
        explanation: r`The predicted value is $0.8(50) + 15 = 55$, and actual minus predicted is $52 - 55 = -3$. The café gained fewer customers than the line says, so the residual is negative. $3$ subtracts in the wrong order, $55$ is the prediction, and $12$ leaves the $15$ out of the prediction.`,
      },
      {
        question: r`The line of best fit relating a phone's age $a$, in years, to its resale price $V$, in dollars, is $V = 600 - 90a$. One phone that was $3$ years old sold for $350$ dollars. What is the residual for that phone?`,
        options: [r`$20$`, r`$-20$`, r`$330$`, r`$680$`],
        correctAnswer: 0,
        explanation: r`The predicted price is $600 - 90(3) = 330$ dollars, and the residual is $350 - 330 = 20$. The phone sold for more than the line says, so the sign is positive. $-20$ subtracts in the wrong order, $330$ is the prediction, and $680$ adds the actual and predicted values.`,
      },
      {
        question: r`The line of best fit for a data set is $y = 6x + 5$, and the data set includes the point $(7, 41)$. Which statement describes that point?`,
        options: [
          r`It lies $6$ above the line, so its residual is $6$.`,
          r`It lies $6$ below the line, so its residual is $6$.`,
          r`It lies $6$ above the line, so its residual is $-6$.`,
          r`It lies $6$ below the line, so its residual is $-6$.`,
        ],
        correctAnswer: 3,
        explanation: r`The line predicts $6(7) + 5 = 47$, and the actual value $41$ is $6$ lower, so the point is below the line and its residual is $41 - 47 = -6$. "Above" with $6$ subtracts predicted minus actual and then reads the picture from that. The two mixed statements pair a position with the wrong sign: below always goes with negative.`,
      },
      {
        question: r`A chain's line of best fit gives a store's predicted monthly revenue $R$, in thousands of dollars, as $R = 1.5n + 8$, where $n$ is the number of employees. One store with $12$ employees had a monthly revenue of $29{,}500$ dollars. What is the residual for that store, in thousands of dollars?`,
        options: [r`$-3.5$`, r`$3.5$`, r`$26$`, r`$29{,}474$`],
        correctAnswer: 1,
        explanation: r`The prediction is $1.5(12) + 8 = 26$ thousand dollars, and $29{,}500$ dollars is $29.5$ thousand, so the residual is $29.5 - 26 = 3.5$. $-3.5$ subtracts in the wrong order and $26$ is the prediction. $29{,}474$ subtracts $26$ from $29{,}500$ without putting both in thousands.`,
      },
      {
        question: r`A line of best fit has the equation $y = 4x + b$, where $b$ is a constant. The data point $(5, 41)$ has a residual of $6$. What is the value of $b$?`,
        options: [r`$21$`, r`$15$`, r`$27$`, r`$35$`],
        correctAnswer: 1,
        explanation: r`A residual of $6$ means the actual value is $6$ above the prediction, so the prediction at $x = 5$ is $41 - 6 = 35$. Then $4(5) + b = 35$ gives $b = 15$. $35$ is the prediction, not $b$. $21$ ignores the residual and puts the point on the line, and $27$ adds the residual to get a prediction of $47$.`,
      },
      {
        question: r`A line of best fit relating the number of servings $x$ in a recipe to its preparation time $y$, in hours, is $y = 0.25x + 1.5$. A recipe with $18$ servings took $5.2$ hours to prepare. What is the residual for that recipe?`,
        options: [r`$0.8$`, r`$0.7$`, r`$6.0$`, r`$-0.8$`],
        correctAnswer: 3,
        explanation: r`The predicted time is $0.25(18) + 1.5 = 6.0$ hours, and the residual is $5.2 - 6.0 = -0.8$. The recipe was quicker than the line says, so the sign is negative. $0.8$ subtracts in the wrong order, $6.0$ is the prediction, and $0.7$ leaves the $1.5$ out of the prediction.`,
      },
    ],
  },
  [r`You are given the model, an $x$-value, and the residual, and asked for the ACTUAL $y$.`]: {
    kind: 'calc',
    more: [
      {
        question: r`The line of best fit relating a taxi trip's distance $x$, in kilometers, to its fare $y$, in dollars, is $y = 6x + 14$. For one $9$-kilometer trip, the residual is $5.5$ dollars. What was the actual fare, in dollars?`,
        options: [r`$73.5$`, r`$62.5$`, r`$68$`, r`$59.5$`],
        correctAnswer: 0,
        explanation: r`The predicted fare is $6(9) + 14 = 68$ dollars, and actual equals predicted plus residual: $68 + 5.5 = 73.5$. $68$ is the prediction, $62.5$ subtracts a positive residual, and $59.5$ leaves the $14$ out of the prediction.`,
      },
      {
        question: r`A laptop's battery charge $c$, as a percent, after $w$ hours of use has the line of best fit $c = 95 - 3.5w$. For one reading taken at $w = 10$, the residual is $-2$. What was the actual charge, as a percent, for that reading?`,
        options: [r`$60$`, r`$62$`, r`$58$`, r`$93$`],
        correctAnswer: 2,
        explanation: r`The predicted charge is $95 - 3.5(10) = 60$ percent, and adding the residual with its sign gives $60 + (-2) = 58$. $60$ is the prediction and $62$ adds the residual as if it were positive. $93$ applies the residual to the intercept and never uses $w = 10$.`,
      },
      {
        question: r`A coffee roaster's line of best fit relating the hours $x$ a batch roasts to the weight $y$ it loses, in ounces, is $y = 2x + 6$. One batch lost $30$ ounces, and its residual is $4$ ounces. For how many hours did that batch roast?`,
        options: [r`$12$`, r`$13$`, r`$14$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`Actual equals predicted plus residual, so the predicted value is $30 - 4 = 26$, and $2x + 6 = 26$ gives $x = 10$. $12$ puts the actual value $30$ on the line, $14$ uses a prediction of $34$ by adding the residual, and $13$ solves $2x = 26$ without the $6$.`,
      },
      {
        question: r`A line of best fit gives the water $L$, in liters, used by a shower lasting $k$ minutes as $L = 9k + 3$. For one $8$-minute shower, the residual is $250$ milliliters. How many liters of water did that shower actually use?`,
        options: [r`$74.75$`, r`$75$`, r`$75.25$`, r`$325$`],
        correctAnswer: 2,
        explanation: r`The prediction is $9(8) + 3 = 75$ liters, and $250$ milliliters is $0.25$ liter, so the actual amount is $75 + 0.25 = 75.25$ liters. $75$ is the prediction and $74.75$ subtracts a positive residual. $325$ adds $250$ to $75$ without converting milliliters to liters.`,
      },
      {
        question: r`A museum's line of best fit relating the number of school groups $x$ visiting in a day to the guide hours $y$ worked that day is $y = 5x + 20$. On a day with $4$ groups the residual was $3$ hours, and on a day with $6$ groups it was $-3$ hours. How many more guide hours were worked on the $6$-group day?`,
        options: [r`$6$`, r`$4$`, r`$10$`, r`$16$`],
        correctAnswer: 1,
        explanation: r`The predictions are $40$ and $50$, so the actual values are $40 + 3 = 43$ and $50 + (-3) = 47$, a difference of $4$. $10$ is the difference of the predictions alone, $6$ is the gap between the residuals alone, and $16$ applies both residuals with their signs reversed ($53 - 37$).`,
      },
      {
        question: r`A running club's line of best fit relating the length $k$ of a route, in kilometers, to a runner's time $t$, in minutes, is $t = 5.5k + 2$. One runner's time on a $6$-kilometer route fell $1.5$ minutes below the value the line predicts. What was that runner's time, in minutes?`,
        options: [r`$33.5$`, r`$36.5$`, r`$35$`, r`$31.5$`],
        correctAnswer: 0,
        explanation: r`The predicted time is $5.5(6) + 2 = 35$ minutes. Falling below the line means a residual of $-1.5$, so the actual time is $35 - 1.5 = 33.5$. $35$ is the prediction, $36.5$ treats "below" as a positive residual, and $31.5$ leaves the $2$ out of the prediction.`,
      },
    ],
  },
  [r`Two data points have the same $x$-value. How do their residuals compare with their actual $y$-values?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A line of best fit predicts an apartment's monthly rent, in dollars, from its number of bedrooms. Two apartments in the data set each have $3$ bedrooms. The residual for the first apartment is $120$ dollars, and the second apartment's rent is $200$ dollars lower than the first's. What is the residual for the second apartment, in dollars?`,
        options: [r`$-80$`, r`$80$`, r`$320$`, r`$-320$`],
        correctAnswer: 0,
        explanation: r`Both apartments have the same predicted rent, so a rent that is $200$ lower has a residual that is $200$ less: $120 - 200 = -80$. $80$ drops the sign, $320$ adds the gap instead of subtracting it, and $-320$ adds the gap and then attaches a negative sign.`,
      },
      {
        question: r`A line of best fit predicts how long a battery lasts, in hours, from the temperature at which it is tested. Two batteries were both tested at $20$ degrees Celsius, and their residuals are $0.4$ hour and $-0.9$ hour. The first battery lasted $12.6$ hours. How many hours did the second battery last?`,
        options: [r`$11.7$`, r`$11.3$`, r`$12.1$`, r`$13.9$`],
        correctAnswer: 1,
        explanation: r`At one temperature the prediction is shared, so the gap in the actual times is the gap in the residuals: $0.4 - (-0.9) = 1.3$ hours, and the second battery lasted $12.6 - 1.3 = 11.3$ hours. $12.1$ uses a gap of $0.5$ by ignoring the negative sign, $11.7$ subtracts only $0.9$, and $13.9$ moves the wrong way.`,
      },
      {
        question: r`A line of best fit predicts a hiker's time, in minutes, to climb a trail from the mass of the pack the hiker carries. Two hikers carried packs of the same mass and took $58$ and $49$ minutes. The residual for the $58$-minute hiker is $2.5$ minutes. What is the residual for the $49$-minute hiker?`,
        options: [r`$6.5$`, r`$11.5$`, r`$-6.5$`, r`$-9$`],
        correctAnswer: 2,
        explanation: r`The hikers share one predicted time, and the second time is $9$ minutes lower, so its residual is $9$ less: $2.5 - 9 = -6.5$. Equivalently the prediction is $55.5$ and $49 - 55.5 = -6.5$. $6.5$ drops the sign, $11.5$ adds the gap, and $-9$ is the gap between the two times and not a residual.`,
      },
      {
        question: r`Two points in a data set have the same $x$-value, and their actual $y$-values are $31$ and $23$. With respect to the line of best fit, their residuals are equal in size and opposite in sign. What $y$-value does the line predict at that $x$-value?`,
        options: [r`$4$`, r`$8$`, r`$54$`, r`$27$`],
        correctAnswer: 3,
        explanation: r`The two points share one prediction, and residuals of equal size and opposite sign put that prediction exactly halfway between the actual values: $\frac{31 + 23}{2} = 27$. $4$ is the size of each residual, $8$ is the gap between the actual values, and $54$ is their sum left undivided.`,
      },
      {
        question: r`A line of best fit predicts a house's sale price, in thousands of dollars, from its floor area. Two houses in the data set have the same floor area, and their residuals are $7.2$ and $2.7$. By how many dollars did the sale price of the first house exceed that of the second?`,
        options: [r`$9{,}900$`, r`$4{,}500$`, r`$4.5$`, r`$2{,}700$`],
        correctAnswer: 1,
        explanation: r`Houses with the same floor area share one predicted price, so the price gap is the residual gap: $7.2 - 2.7 = 4.5$ thousand dollars, which is $4{,}500$ dollars. $4.5$ leaves the answer in thousands, $9{,}900$ adds the residuals, and $2{,}700$ is the second residual alone.`,
      },
      {
        question: r`A line of best fit predicts a car's stopping distance, in feet, from its speed. Two cars were tested at the same speed. The first stopped in $80$ feet, with a residual of $-4$ feet, and the residual for the second is $6$ feet. What was the second car's stopping distance, in feet?`,
        options: [r`$90$`, r`$86$`, r`$82$`, r`$70$`],
        correctAnswer: 0,
        explanation: r`The residuals differ by $6 - (-4) = 10$, and the shared prediction means the actual values differ by the same $10$, so the second value is $80 + 10 = 90$. (The prediction is $84$, and $84 + 6 = 90$.) $86$ adds the second residual to the first point's value, $82$ uses a gap of $2$ by ignoring the sign, and $70$ moves the wrong way.`,
      },
    ],
  },
  [r`A line of best fit is described by two points it passes through, such as $(4, 30)$ and $(12, 54)$. How do you predict at another $x$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A line of best fit relating the distance $x$ a tire has been driven, in thousands of kilometers, to its tread depth $y$, in tenths of a millimeter, passes through the points $(2, 90)$ and $(10, 50)$. What tread depth, in tenths of a millimeter, does the line predict at $x = 7$?`,
        options: [r`$70$`, r`$55$`, r`$65$`, r`$35$`],
        correctAnswer: 2,
        explanation: r`The slope is $\frac{50 - 90}{10 - 2} = -5$, and stepping from $(2, 90)$ gives $90 - 5(7 - 2) = 65$. $70$ is the average of the two given values, which is the prediction at $x = 6$. $55$ treats $90$ as the $y$-intercept, and $35$ steps down from $(10, 50)$ when $x = 7$ is to its left.`,
      },
      {
        question: r`A line of best fit passes through the points $(3, 24.5)$ and $(15, 61.5)$. What $y$-value does the line predict at $x = 9$?`,
        options: [r`$18.5$`, r`$37$`, r`$86$`, r`$43$`],
        correctAnswer: 3,
        explanation: r`$x = 9$ is exactly halfway between $3$ and $15$, so the prediction is the average of the two $y$-values: $\frac{24.5 + 61.5}{2} = 43$. $37$ is the gap between the $y$-values, $18.5$ is half of that gap without the starting value, and $86$ is the sum left undivided.`,
      },
      {
        question: r`A line of best fit relating the number of weeks $x$ since a store opened to its weekly sales $y$, in hundreds of dollars, passes through the points $(5, 30)$ and $(15, 70)$. At what value of $x$ does the line predict weekly sales of $62$ hundred dollars?`,
        options: [r`$8$`, r`$15.5$`, r`$2$`, r`$13$`],
        correctAnswer: 3,
        explanation: r`The slope is $\frac{70 - 30}{15 - 5} = 4$. From $(5, 30)$, a rise of $32$ takes $32 \div 4 = 8$ weeks, so $x = 5 + 8 = 13$. $8$ is that step without the starting $5$, $2$ is the step back from $(15, 70)$, and $15.5$ divides $62$ by the slope as if the line passed through the origin.`,
      },
      {
        question: r`A line of best fit relating a room's area $x$, in square meters, to the time $y$, in minutes, needed to paint it passes through $(10, 35)$ and $(30, 75)$. A room with an area of $25$ square meters took $61$ minutes to paint. What is the residual for that room?`,
        options: [r`$4$`, r`$-4$`, r`$6$`, r`$-24$`],
        correctAnswer: 1,
        explanation: r`The slope is $\frac{75 - 35}{30 - 10} = 2$, so the prediction at $x = 25$ is $35 + 2(25 - 10) = 65$ and the residual is $61 - 65 = -4$. $4$ subtracts in the wrong order. $6$ uses the average of the given $y$-values, $55$, which is the prediction only at $x = 20$, and $-24$ treats $35$ as the $y$-intercept.`,
      },
      {
        question: r`A line of best fit passes through the points $(6, 51)$ and $(10, 75)$. What is the $y$-intercept of the line?`,
        options: [r`$15$`, r`$51$`, r`$6$`, r`$63$`],
        correctAnswer: 0,
        explanation: r`The slope is $\frac{75 - 51}{10 - 6} = 6$, and stepping back from $(6, 51)$ to $x = 0$ gives $51 - 6(6) = 15$. $51$ is the $y$-value of a given point, not the intercept. $6$ is the slope, and $63$ is the average of the two given $y$-values, which is the prediction at $x = 8$.`,
      },
      {
        question: r`A line of best fit relating the number of days $x$ since a vine was planted to its height $y$, in centimeters, has a slope of $0.5$ and passes through the point $(40, 32)$. What height, in centimeters, does the line predict $10$ weeks after planting?`,
        options: [r`$67$`, r`$37$`, r`$47$`, r`$17$`],
        correctAnswer: 2,
        explanation: r`Ten weeks is $70$ days, and stepping from $(40, 32)$ gives $32 + 0.5(70 - 40) = 47$ centimeters. $67$ treats $32$ as the $y$-intercept ($0.5 \cdot 70 + 32$). $17$ uses $x = 10$ without changing weeks to days, and $37$ makes both of those mistakes.`,
      },
    ],
  },
  [r`A table of data and a line of best fit: which point has the residual of greatest magnitude?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A line of best fit predicts the daily sales of five food trucks. The trucks' residuals, in hundreds of dollars, are $0.8$, $-2.3$, $2.1$, $-0.4$ and $1.9$. Which residual has the greatest magnitude?`,
        options: [r`$2.3$`, r`$2.1$`, r`$-2.3$`, r`$-0.4$`],
        correctAnswer: 2,
        explanation: r`Magnitude ignores the sign, and the sizes are $0.8$, $2.3$, $2.1$, $0.4$ and $1.9$, so the largest belongs to $-2.3$, reported with its own sign. $2.1$ is the greatest residual, not the one of greatest magnitude. $2.3$ has the sign reversed, and $-0.4$ is the residual closest to zero.`,
      },
      {
        question: r`The table shows actual values and the values predicted by a line of best fit.

| $x$ | Actual $y$ | Predicted $y$ |
|---|---|---|
| 2 | 14 | 11 |
| 5 | 16 | 20 |
| 8 | 32.5 | 29 |
| 11 | 36 | 38 |

Which row has the residual of greatest magnitude, and what is that residual?`,
        options: [r`The row with $x = 5$, residual $-4$`, r`The row with $x = 5$, residual $4$`, r`The row with $x = 8$, residual $3.5$`, r`The row with $x = 11$, residual $-2$`],
        correctAnswer: 0,
        explanation: r`Actual minus predicted gives $3$, $-4$, $3.5$ and $-2$. The largest size is $4$, at $x = 5$, and the residual keeps its sign: $-4$. The row with $x = 8$ has the greatest residual but not the greatest magnitude, a residual of $4$ at $x = 5$ reverses the subtraction, and $-2$ is the smallest miss in size.`,
      },
      {
        question: r`A tutor's line of best fit relating the hours $x$ a student studied to a quiz score $y$ is $y = 3x + 2$. Four students' results are $(2, 9.5)$, $(4, 13.2)$, $(6, 21.1)$ and $(8, 24.8)$. Whose score lies closest to the line, and what is that residual?`,
        options: [
          r`The student with $x = 4$, residual $0.8$`,
          r`The student with $x = 6$, residual $1.1$`,
          r`The student with $x = 8$, residual $-1.2$`,
          r`The student with $x = 4$, residual $-0.8$`,
        ],
        correctAnswer: 3,
        explanation: r`The predictions are $8$, $14$, $20$ and $26$, so the residuals are $1.5$, $-0.8$, $1.1$ and $-1.2$. Closest to the line means smallest magnitude, which is $0.8$ at $x = 4$, with residual $-0.8$. $1.1$ is only the smallest positive residual, $-1.2$ is the least number but a larger miss, and $0.8$ has the sign reversed.`,
      },
      {
        question: r`A shop's line of best fit relating a laptop's age $x$, in months, to its resale value $y$, in hundreds of dollars, is $y = 10 - 0.5x$. Four laptops sold at $(2, 10.2)$, $(6, 5.3)$, $(10, 6.3)$ and $(14, 2.2)$. Which laptop has the residual of greatest magnitude, and what is it?`,
        options: [
          r`The laptop with $x = 6$, residual $1.7$`,
          r`The laptop with $x = 6$, residual $-1.7$`,
          r`The laptop with $x = 10$, residual $1.3$`,
          r`The laptop with $x = 14$, residual $-0.8$`,
        ],
        correctAnswer: 1,
        explanation: r`The predictions are $9$, $7$, $5$ and $3$, so the residuals are $1.2$, $-1.7$, $1.3$ and $-0.8$. The largest size is $1.7$, at $x = 6$, and the residual is $-1.7$. The laptop with $x = 10$ has the greatest residual but a smaller miss, $1.7$ reverses the subtraction, and $-0.8$ is the least miss in size.`,
      },
      {
        question: r`A model predicts the sale prices of four houses. For the four houses, the actual price minus the predicted price, in thousands of dollars, is $12$, $-15$, $9$ and $-4$. Which statement is true of the house that the model misses by the greatest amount?`,
        options: [
          r`It sold for 15 thousand dollars more than predicted.`,
          r`It sold for 15 thousand dollars less than predicted.`,
          r`It sold for 12 thousand dollars more than predicted.`,
          r`It sold for 4 thousand dollars less than predicted.`,
        ],
        correctAnswer: 1,
        explanation: r`The sizes of the misses are $12$, $15$, $9$ and $4$, so the greatest miss is the residual $-15$, and a negative residual means the actual price was below the prediction. "More than predicted" with $15$ reverses the sign. $12$ is the greatest residual but not the greatest miss, and $-4$ is the negative residual closest to zero.`,
      },
      {
        question: r`The line of best fit for a data set is $y = 4x + 1$. The data set includes the points $(1, 7.5)$, $(2, 6.5)$, $(3, 14.5)$, $(4, 14)$ and $(5, 22)$. How many of these points have a residual whose magnitude is greater than $2$?`,
        options: [r`$1$`, r`$2$`, r`$4$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`The predictions are $5$, $9$, $13$, $17$ and $21$, so the residuals are $2.5$, $-2.5$, $1.5$, $-3$ and $1$. Three of them, $2.5$, $-2.5$ and $-3$, are larger than $2$ in size. Counting $1$ keeps only the residual that is greater than $2$ as a number and forgets that magnitude ignores the sign. $2$ drops the $2.5$ above the line, and $4$ wrongly includes the $1.5$.`,
      },
    ],
  },
  [r`Two sets of residuals for the same data. How do you decide which model fits better?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Two lines of best fit were drawn for the same four points. Model 1 has residuals $3.0$, $-2.8$, $3.1$ and $-3.1$, which sum to $0.2$. Model 2 has residuals $1.0$, $1.2$, $0.9$ and $0.9$, which sum to $4.0$. A student says Model 1 fits better because its sum is closer to zero. Which conclusion is correct?`,
        options: [
          r`Model 2 fits better; its misses are all smaller in size.`,
          r`Model 1 fits better; the student's reasoning is sound.`,
          r`Model 1 fits better; its largest miss is the smaller one.`,
          r`Neither fits better; both sets of misses are fairly small.`,
        ],
        correctAnswer: 0,
        explanation: r`Fit is judged by the sizes of the residuals: Model 2 misses by about $1$ at every point, while Model 1 misses by about $3$. Model 1's sum is near zero only because its positive and negative misses cancel, so the student's reasoning fails. Model 1's largest miss, $3.1$, is the bigger one, and misses of about $3$ are not small next to misses of about $1$.`,
      },
      {
        question: r`Two models were fit to the same five points. Model A has residuals $0.1$, $-0.1$, $0.2$, $6$ and $-5.8$. Model B has residuals $1.5$, $-1.4$, $1.6$, $-1.3$ and $1.2$. Which statement is correct?`,
        options: [
          r`Model A fits better: three of its five residuals are nearly zero.`,
          r`Model A fits better: its residuals add to $0.4$, against $1.6$.`,
          r`Model B fits better: its residual sizes total $7$, against $12.2$.`,
          r`Neither fits better: each has positive and negative residuals.`,
        ],
        correctAnswer: 2,
        explanation: r`Adding the sizes gives $0.1 + 0.1 + 0.2 + 6 + 5.8 = 12.2$ for Model A and $1.5 + 1.4 + 1.6 + 1.3 + 1.2 = 7$ for Model B, so Model B passes closer to the points overall. Three tiny residuals do not make up for two misses of about $6$. The signed sums cancel and say nothing about fit, and having both signs is normal for any line of best fit.`,
      },
    ],
  },
  [r`How should the slope of a line of best fit always be phrased?`]: {
    kind: 'concept',
    more: [
      {
        question: r`For $40$ schools, the line of best fit relating the number of library books per student $x$ to the average reading score $y$ is $y = 2.5x + 410$. Which statement is NOT supported by the model?`,
        options: [
          r`Schools with more books per student tend to have higher predicted reading scores.`,
          r`Each additional book per student is associated with a predicted score 2.5 points higher.`,
          r`A school with 2 more books per student has a predicted score 5 points higher than another.`,
          r`Adding one book per student at a school will raise its average score by 2.5 points.`,
        ],
        correctAnswer: 3,
        explanation: r`The line describes an association among the $40$ schools, so it cannot promise that adding books to one school will cause its score to rise by $2.5$ points. The other three statements stay within the association: higher predicted scores with more books, $2.5$ points per book in the predicted value, and $2.5(2) = 5$ points for a gap of $2$ books.`,
      },
      {
        question: r`For $60$ students, the line of best fit relating weekly hours of practice $x$ to typing speed $y$, in words per minute, is $y = 0.6x + 20$. Student A practices $5$ hours more per week than Student B. Which statement is best supported by the model?`,
        options: [
          r`Student A types exactly 3 words per minute faster than Student B does each week.`,
          r`Student A's extra practice causes a typing speed 3 words per minute higher than B's.`,
          r`Student A's predicted typing speed is 3 words per minute higher than Student B's.`,
          r`Student A's predicted typing speed is 0.6 word per minute higher than Student B's.`,
        ],
        correctAnswer: 2,
        explanation: r`The slope gives $0.6$ words per minute of predicted speed for each additional hour, and $0.6(5) = 3$. The model speaks about predicted values, so it cannot say Student A types exactly $3$ words per minute faster, and it cannot say the practice causes the gap. $0.6$ is the predicted difference for a single hour, not for $5$.`,
      },
    ],
  },
  [r`In a line of best fit $y = mx + b$, what does the slope times a span of $x$, such as $m(8)$, represent?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A hotel's line of best fit relating the number of guests $x$ to the water used $y$, in gallons, in a day is $y = 3.5x + 120$. By how many gallons does the predicted water use for a day with $260$ guests exceed that for a day with $220$ guests?`,
        options: [r`$260$`, r`$140$`, r`$910$`, r`$40$`],
        correctAnswer: 1,
        explanation: r`The predicted change is the slope times the span of guests: $3.5(260 - 220) = 3.5(40) = 140$ gallons, and the intercept cancels. $260$ adds the intercept $120$ to that change, $910$ is $3.5(260)$, a level without the intercept, and $40$ is the span alone.`,
      },
      {
        question: r`A line of best fit predicts $150$ units at $x = 10$ and $186$ units at $x = 19$. What is the slope of the line?`,
        options: [r`$4$`, r`$9$`, r`$36$`, r`$15$`],
        correctAnswer: 0,
        explanation: r`The predicted change, $186 - 150 = 36$, equals the slope times the span, $9$, so the slope is $36 \div 9 = 4$. $36$ is the change itself and $9$ is the span. $15$ divides $150$ by $10$, as if the line passed through the origin.`,
      },
      {
        question: r`A line of best fit relating the number of weeks $x$ since planting to a sunflower's height $y$, in centimeters, is $y = 2.5x + 18$. Over how many weeks does the predicted height increase by $30$ centimeters?`,
        options: [r`$12$`, r`$75$`, r`$4.8$`, r`$19.2$`],
        correctAnswer: 0,
        explanation: r`A predicted increase is the slope times a span of weeks, so $2.5 \cdot \text{span} = 30$ and the span is $12$ weeks. $75$ multiplies $2.5$ by $30$. $4.8$ solves $2.5x + 18 = 30$, which finds when the height is $30$, and $19.2$ solves $2.5x = 48$ by adding the intercept to the increase.`,
      },
      {
        question: r`A line of best fit relating a used bike's age $x$, in years, to its price $y$, in dollars, is $y = 480 - 35x$. According to the line, how many dollars less is the predicted price of a $7$-year-old bike than that of a $2$-year-old bike?`,
        options: [r`$245$`, r`$175$`, r`$305$`, r`$70$`],
        correctAnswer: 1,
        explanation: r`The bikes differ by $5$ years, so the predicted prices differ by $35(5) = 175$ dollars. $245$ uses the whole $7$ years as the span, and $70$ uses $2$ years. $305$ is $480 - 175$, a price level and not a difference.`,
      },
      {
        question: r`For a line of best fit, two inputs $6$ units apart have predicted values that differ by $54$. By how much do the predicted values differ for two inputs $15$ units apart?`,
        options: [r`$69$`, r`$21.6$`, r`$135$`, r`$810$`],
        correctAnswer: 2,
        explanation: r`The slope is $54 \div 6 = 9$, and a span of $15$ gives a predicted change of $9(15) = 135$. $69$ adds $15$ to $54$, $21.6$ is $54 \cdot \frac{6}{15}$, the ratio of the spans turned upside down, and $810$ multiplies $54$ by $15$ without dividing by $6$.`,
      },
      {
        question: r`A line of best fit relating the distance $x$, in meters, a delivery drone flies to the battery charge it uses $y$, as a percent, is $y = 0.02x + 3$. How many more percentage points of charge does the line predict for a trip $1.5$ kilometers longer than another?`,
        options: [r`$0.03$`, r`$33$`, r`$3.03$`, r`$30$`],
        correctAnswer: 3,
        explanation: r`$1.5$ kilometers is $1{,}500$ meters, and the predicted change is $0.02(1{,}500) = 30$ percentage points; the intercept plays no part in a difference. $0.03$ multiplies by $1.5$ without converting to meters, and $3.03$ adds the intercept to that. $33$ adds the intercept to the correct change.`,
      },
    ],
  },
  [r`A line of best fit has a $y$-intercept, but the data never came near $x = 0$. What does the intercept mean?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Four lines of best fit each have a $y$-intercept of $50$. Each was built from data covering a different range of $x$. For which line is the intercept a prediction inside the range of the data rather than an extrapolation?`,
        options: [
          r`The line built from data with $x$ from $3$ to $40$`,
          r`The line built from data with $x$ from $0$ to $15$`,
          r`The line built from data with $x$ from $10$ to $90$`,
          r`The line built from data with $x$ from $1$ to $6$`,
        ],
        correctAnswer: 1,
        explanation: r`The intercept is the prediction at $x = 0$, so it lies inside the data only when the range includes $0$, which happens only for $x$ from $0$ to $15$. In each other range the smallest $x$ is above $0$, even when it is as close as $1$, so the intercept extends the line past the data.`,
      },
      {
        question: r`A model of the fuel $F$, in liters, left in a car's tank after $d$ kilometers of driving is $F = 52 - 0.08d$. It was built from readings taken between $d = 50$ and $d = 400$. A student says, "The tank held $52$ liters at the start of every trip in the data." What is wrong with this statement?`,
        options: [
          r`$52$ is a predicted value at $d = 0$, which lies outside the readings.`,
          r`$52$ is the fuel used for each kilometer driven, not a starting amount.`,
          r`$52$ is the least fuel in any of the readings, not the starting amount.`,
          r`$52$ is the fuel that the model predicts is left after $400$ kilometers.`,
        ],
        correctAnswer: 0,
        explanation: r`The intercept $52$ is the model's prediction at $d = 0$, and no reading was taken there, so it is an extrapolation and not a recorded amount for any trip. The per-kilometer value is the slope, $0.08$. The least fuel in the readings is near $52 - 0.08(400) = 20$ liters, which is also the prediction at $400$ kilometers.`,
      },
    ],
  },
  [r`How do you rewrite a slope in other units, such as kilograms per week as grams per day?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A line of best fit relating a puppy's age $x$, in weeks, to its mass $y$, in kilograms, is $y = 0.42x + 3$. What is the slope of this model in grams per day?`,
        options: [r`$2{,}940$`, r`$0.06$`, r`$60$`, r`$2.94$`],
        correctAnswer: 2,
        explanation: r`The slope is $0.42$ kilogram per week, which is $420$ grams per week, and $420 \div 7 = 60$ grams per day. $2{,}940$ multiplies by $7$ instead of dividing. $0.06$ divides by $7$ but never changes kilograms to grams, and $2.94$ multiplies by $7$ with no mass conversion.`,
      },
      {
        question: r`A line of best fit gives the water $y$, in milliliters, in a tank $x$ seconds after a valve opens as $y = 25x + 400$. What is the slope of this model in liters per hour? (There are $1{,}000$ milliliters in a liter.)`,
        options: [r`$1.5$`, r`$900$`, r`$90{,}000$`, r`$90$`],
        correctAnswer: 3,
        explanation: r`$25$ milliliters per second is $25 \cdot 3{,}600 = 90{,}000$ milliliters per hour, and dividing by $1{,}000$ gives $90$ liters per hour. $1.5$ converts seconds only to minutes, $900$ divides by $100$ instead of $1{,}000$, and $90{,}000$ never changes milliliters to liters.`,
      },
      {
        question: r`A line of best fit relating a tree's age $x$, in years, to its height $y$, in meters, is $y = 0.6x + 1.4$. What is the slope of this model in centimeters per month?`,
        options: [r`$0.05$`, r`$720$`, r`$7.2$`, r`$5$`],
        correctAnswer: 3,
        explanation: r`$0.6$ meter per year is $60$ centimeters per year, and $60 \div 12 = 5$ centimeters per month. $0.05$ divides by $12$ but leaves the answer in meters. $720$ multiplies $60$ by $12$, and $7.2$ multiplies $0.6$ by $12$, so both move the wrong way in time.`,
      },
      {
        question: r`A line of best fit relating the time $x$, in hours, a rented boat is used to its cost $y$, in dollars, is $y = 4.8x + 15$. What is the slope of this model in cents per minute?`,
        options: [r`$0.08$`, r`$8$`, r`$28{,}800$`, r`$288$`],
        correctAnswer: 1,
        explanation: r`$4.8$ dollars per hour is $480$ cents per hour, and $480 \div 60 = 8$ cents per minute. $0.08$ divides by $60$ but stays in dollars. $28{,}800$ multiplies $480$ by $60$, and $288$ multiplies $4.8$ by $60$ with no change to cents.`,
      },
      {
        question: r`A line of best fit has a slope of $150$ grams per day. What is this slope in kilograms per week?`,
        options: [r`$1.05$`, r`$0.15$`, r`$10.5$`, r`$1{,}050$`],
        correctAnswer: 0,
        explanation: r`$150$ grams per day is $150 \cdot 7 = 1{,}050$ grams per week, which is $1{,}050 \div 1{,}000 = 1.05$ kilograms per week. $0.15$ changes grams to kilograms but forgets the $7$ days. $10.5$ divides by $100$ instead of $1{,}000$, and $1{,}050$ never changes grams to kilograms.`,
      },
      {
        question: r`A line of best fit relating the number of days $x$ since a thaw began to the snow depth $y$, in millimeters, has a slope of $-12$. What is the slope in centimeters per week?`,
        options: [r`$-84$`, r`$8.4$`, r`$-8.4$`, r`$-1.2$`],
        correctAnswer: 2,
        explanation: r`$-12$ millimeters per day is $-1.2$ centimeters per day, and $7$ days give $-1.2 \cdot 7 = -8.4$ centimeters per week; the depth is falling, so the sign stays negative. $-84$ is millimeters per week, $8.4$ drops the sign, and $-1.2$ changes millimeters to centimeters but stays per day.`,
      },
    ],
  },
}
