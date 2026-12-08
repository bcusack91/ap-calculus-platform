import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-scatterplots-line-fit-advanced`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Define the residual, and say what its sign means.`]: {
    question: r`A public pool's line of best fit relating the day's high temperature $x$, in degrees Celsius, to the number of visitors $y$ is $y = 12x + 40$. On a day with a high of $25$ degrees, the pool had $352$ visitors. What is the residual for that day?`,
    options: [r`$-12$`, r`$12$`, r`$52$`, r`$340$`],
    correctAnswer: 1,
    explanation: r`The predicted value is $12(25) + 40 = 340$, and the residual is actual minus predicted: $352 - 340 = 12$. The pool had more visitors than the line says, so the sign is positive. $-12$ subtracts in the wrong order, $340$ is the prediction, and $52$ leaves the $40$ out of the prediction.`,
  },
  [r`You are given the model, an $x$-value, and the residual, and asked for the ACTUAL $y$.`]: {
    question: r`The line of best fit relating the number of boxes $n$ in a shipment to its loading time $t$, in minutes, is $t = 2.5n + 10$. For one shipment of $16$ boxes, the residual is $-4$ minutes. What was the actual loading time, in minutes?`,
    options: [r`$46$`, r`$50$`, r`$54$`, r`$36$`],
    correctAnswer: 0,
    explanation: r`The predicted time is $2.5(16) + 10 = 50$ minutes, and actual equals predicted plus residual: $50 + (-4) = 46$. $50$ is the prediction, $54$ adds the residual as if it were positive, and $36$ leaves the $10$ out of the prediction.`,
  },
  [r`Two data points have the same $x$-value. How do their residuals compare with their actual $y$-values?`]: {
    question: r`A print shop uses a line of best fit to predict the time, in minutes, needed to finish an order from the number of flyers ordered. Two orders were each for $200$ flyers. The residual for the first order is $3$ minutes and the residual for the second is $-5$ minutes. How many minutes longer did the first order take than the second?`,
    options: [r`$2$`, r`$5$`, r`$8$`, r`$3$`],
    correctAnswer: 2,
    explanation: r`Two orders of the same size share one predicted time, so the gap in their actual times equals the gap in their residuals: $3 - (-5) = 8$ minutes. $2$ ignores the sign of $-5$ and subtracts the sizes. $3$ and $5$ are each one residual alone, which compares an order with the line and not with the other order.`,
  },
  [r`A line of best fit is described by two points it passes through, such as $(4, 30)$ and $(12, 54)$. How do you predict at another $x$?`]: {
    question: r`A line of best fit relating the number of hours $x$ a student practiced to a test score $y$ passes through the points $(6, 40)$ and $(16, 90)$. What score does the line predict for a student who practiced $12$ hours?`,
    options: [r`$100$`, r`$60$`, r`$65$`, r`$70$`],
    correctAnswer: 3,
    explanation: r`The slope is $\frac{90 - 40}{16 - 6} = 5$, and stepping from $(6, 40)$ gives $40 + 5(12 - 6) = 70$. $100$ treats $40$ as the $y$-intercept, $65$ is the average of the two given scores, which is the prediction only at $x = 11$, and $60$ is the slope times $12$ with no anchor point.`,
  },
  [r`A table of data and a line of best fit: which point has the residual of greatest magnitude?`]: {
    question: r`A gardener uses the line of best fit $y = 2x + 3$ for the height $y$, in centimeters, of a seedling after $x$ weeks. Four seedlings were measured.

| $x$ | Actual $y$ |
|---|---|
| 1 | 6.2 |
| 4 | 9.4 |
| 7 | 18.4 |
| 10 | 22.1 |

For which seedling is the model's miss largest in size, and what is the residual for that seedling?`,
    options: [
      r`The seedling at $x = 4$, residual $-1.6$`,
      r`The seedling at $x = 4$, residual $1.6$`,
      r`The seedling at $x = 7$, residual $1.4$`,
      r`The seedling at $x = 7$, residual $4.4$`,
    ],
    correctAnswer: 0,
    explanation: r`The predictions are $5$, $11$, $17$ and $23$, so the residuals are $1.2$, $-1.6$, $1.4$ and $-0.9$. The largest size is $1.6$, at $x = 4$, and it keeps its sign: $-1.6$. Choosing $1.4$ at $x = 7$ takes the greatest residual and not the greatest magnitude, $1.6$ reverses the subtraction, and $4.4$ leaves the $3$ out of the prediction.`,
  },
  [r`Two sets of residuals for the same data. How do you decide which model fits better?`]: {
    question: r`A student draws two candidate lines, P and Q, through one scatterplot of four points. Line P misses the points by residuals of $2$, $-2$, $2$ and $-2$. Line Q misses them by $0.5$, $-0.5$, $1$ and $-1$. Which conclusion is correct?`,
    options: [
      r`Line P fits better, because its largest residual is greater than Line Q's.`,
      r`Line Q fits better, because its residuals are smaller in size than Line P's.`,
      r`Neither fits better, because each line's residuals have a sum of exactly zero.`,
      r`Line P fits better, because its residuals are all the same size as one another.`,
    ],
    correctAnswer: 1,
    explanation: r`Fit is judged by the size of the residuals: Line Q's sizes total $3$ and Line P's total $8$, so Line Q passes closer to the points. Both sums are zero because positive and negative residuals cancel, which says nothing about fit. A greater residual means a bigger miss, and residuals of equal size are still large misses.`,
  },
  [r`How should the slope of a line of best fit always be phrased?`]: {
    question: r`For a sample of $50$ adults, the line of best fit relating daily steps $x$, in thousands, to resting heart rate $y$, in beats per minute, is $y = 78 - 1.5x$. Which statement is best supported by the model?`,
    options: [
      r`Walking a thousand more steps each day causes an adult's resting heart rate to fall by 1.5 beats per minute.`,
      r`Any adult who adds a thousand daily steps will have a resting heart rate exactly 1.5 beats per minute lower.`,
      r`Each additional beat per minute of resting heart rate is associated with 1.5 thousand fewer predicted steps.`,
      r`Each additional thousand daily steps is associated with a predicted resting heart rate 1.5 beats lower.`,
    ],
    correctAnswer: 3,
    explanation: r`The slope $-1.5$ describes an association in the predicted value: $1.5$ fewer beats per minute for each additional thousand steps. A line of best fit from a sample cannot show that walking causes the drop, and it does not promise the same change for every adult. The remaining statement swaps the two variables, which would need the slope of a different line.`,
  },
  [r`In a line of best fit $y = mx + b$, what does the slope times a span of $x$, such as $m(8)$, represent?`]: {
    question: r`A plumber's line of best fit relating the length of a job, in hours, to its cost, in dollars, has a slope of $45$. The line predicts a cost of $240$ dollars for a $4$-hour job. What cost, in dollars, does it predict for a $7$-hour job?`,
    options: [r`$135$`, r`$285$`, r`$375$`, r`$555$`],
    correctAnswer: 2,
    explanation: r`The slope times the span, $45(3) = 135$, is the predicted change in cost for $3$ more hours, so the prediction is $240 + 135 = 375$ dollars. $135$ is that change alone, not a cost level. $285$ adds only one hour's worth, and $555$ adds $45(7)$, using the whole $7$ hours as the span.`,
  },
  [r`A line of best fit has a $y$-intercept, but the data never came near $x = 0$. What does the intercept mean?`]: {
    question: r`A theater models the popcorn it sells in a day, $P$, in kilograms, with the line of best fit $P = 0.08n + 35$, where $n$ is the number of tickets sold that day. The data came from days with $150$ to $900$ tickets sold. Which statement about the number $35$ is correct?`,
    options: [
      r`The model predicts 35 kilograms for a day with 0 tickets, an input outside the data.`,
      r`The theater sold 35 kilograms of popcorn on the days when it sold 0 tickets.`,
      r`The least popcorn the theater sold on any day in the data was 35 kilograms.`,
      r`The model predicts 35 more kilograms of popcorn for each added ticket sold.`,
    ],
    correctAnswer: 0,
    explanation: r`$35$ is the value of $P$ when $n = 0$, and no day in the data had fewer than $150$ tickets, so it is an extrapolated prediction and not an observation. Stating it as something the theater sold treats it as recorded fact. The least amount in the data would be near $0.08(150) + 35 = 47$, and the per-ticket statement describes the slope, $0.08$.`,
  },
  [r`How do you rewrite a slope in other units, such as kilograms per week as grams per day?`]: {
    question: r`A line of best fit relating the number of hours $t$ since a storm began to a river's depth $L$, in meters, is $L = 0.9t + 4$. What is the slope of this model in centimeters per minute?`,
    options: [r`$0.015$`, r`$1.5$`, r`$54$`, r`$5{,}400$`],
    correctAnswer: 1,
    explanation: r`The slope is $0.9$ meter per hour, which is $90$ centimeters per hour, and $90 \div 60 = 1.5$ centimeters per minute. $0.015$ divides by $60$ but never changes meters to centimeters, $54$ multiplies by $60$ with no length conversion, and $5{,}400$ multiplies by both $100$ and $60$.`,
  },
  [r`A model uses $t$, the number of years since a starting year. The prediction for one year is how many times the prediction for another?`]: {
    question: r`The number of bicycles $B$ in a city's bike-share fleet is modeled by $B = 30t + 150$, where $t$ is the number of years after $2010$. By what factor does the model say the fleet grows from $2015$ to $2030$?`,
    options: [r`$450$`, r`$5$`, r`$4$`, r`$2.5$`],
    correctAnswer: 3,
    explanation: r`$2030$ is $t = 20$, giving $30(20) + 150 = 750$, and $2015$ is $t = 5$, giving $30(5) + 150 = 300$. The factor is $750 \div 300 = 2.5$. $4$ is the ratio of the $t$-values, which ignores the $150$, $5$ compares $2030$ with the starting year $2010$, and $450$ is the difference of the two predictions.`,
  },
  [r`A linear model "first exceeds" a target. How do you finish?`]: {
    question: r`A petition's running total $A$, in hundreds of signatures, $d$ days after it opened is modeled by $A = 2.5d + 20$, where $d$ is a whole number of days. According to the model, on what day will the total first exceed $9{,}000$ signatures?`,
    options: [r`Day 28`, r`Day 36`, r`Day 29`, r`Day 3,592`],
    correctAnswer: 2,
    explanation: r`$9{,}000$ signatures is $A = 90$, so $2.5d + 20 > 90$ gives $d > 28$. On day $28$ the model gives exactly $90$ hundred, which is equal and not greater, so the first day is day $29$. Day $36$ drops the $20$ and solves $2.5d = 90$, and day $3{,}592$ sets $A = 9{,}000$ without converting to hundreds.`,
  },
  [r`A model built from data over a stated range is used far outside that range.`]: {
    question: r`A line of best fit $m = 2.4a + 9$ gives a fish's mass $m$, in grams, from its age $a$, in weeks. It was built from fish aged $4$ to $20$ weeks. A student uses it for a fish that is $100$ weeks old. Which statement describes the result?`,
    options: [
      r`The model gives 249 grams, which is reliable because the fit was strong for the fish in the data.`,
      r`The model gives 249 grams, which is unreliable because 100 weeks is far outside the ages in the data.`,
      r`The model gives 240 grams, which is unreliable because 100 weeks is far outside the ages in the data.`,
      r`The model gives 240 grams, which is reliable because the mass rises by the same amount each week.`,
    ],
    correctAnswer: 1,
    explanation: r`The model gives $2.4(100) + 9 = 249$ grams, and $100$ weeks is five times the oldest age in the data, so nothing supports the line continuing that far. A strong fit between $4$ and $20$ weeks is no evidence about week $100$. The statements with $240$ grams leave the intercept $9$ out of the prediction.`,
  },
  [r`In an extrapolation item, what does the most tempting wrong option look like?`]: {
    question: r`A line of best fit $y = 60 - 2x$ relates the hours $x$ a tablet has been in use to its battery charge $y$, as a percent. It was built from readings taken between $x = 0$ and $x = 10$. A student asks whether the model's prediction for $x = 25$ can be trusted. Which response answers the student's question correctly?`,
    options: [
      r`No: 25 hours lies well outside the 0-to-10 range used to build the model.`,
      r`Yes: the readings lie close to the line, so the association is very strong.`,
      r`No: the slope is negative, so the charge falls as the hours in use increase.`,
      r`Yes: the model gives 10 percent, which is a possible value for the charge.`,
    ],
    correctAnswer: 0,
    explanation: r`The concern is whether the linear pattern holds at $25$ hours, and the data stop at $10$ hours, so the prediction cannot be trusted. A strong association inside the range says nothing beyond it, and a possible-looking output of $10$ percent does not make it reliable. The statement about the negative slope is true but does not address reliability at all.`,
  },
  [r`Two linear models, $y = a_1 + b_1 t$ and $y = a_2 + b_2 t$. Where do they cross?`]: {
    question: r`A shop's stock of one item is modeled by $y = 120 + 9t$ and its stock of another item by $y = 180 + 3t$, where $t$ is the number of weeks since the shop opened. According to the models, after how many weeks are the two predicted stocks equal?`,
    options: [r`$5$`, r`$6$`, r`$10$`, r`$60$`],
    correctAnswer: 2,
    explanation: r`Setting $120 + 9t = 180 + 3t$ gives $6t = 60$, so $t = 10$: the intercept gap divided by the slope gap. $5$ divides the gap of $60$ by the sum of the slopes, $12$. $6$ is the slope gap alone and $60$ is the intercept gap alone, each left undivided.`,
  },
  [r`You solved a two-model item and found the crossing time. What is the trap?`]: {
    question: r`The heights, in centimeters, of two young trees $t$ years after planting are modeled by $h = 40 + 15t$ for Tree A and $h = 100 + 5t$ for Tree B. According to the models, what is the height, in centimeters, of each tree at the moment the two predicted heights are equal?`,
    options: [r`$6$`, r`$60$`, r`$90$`, r`$130$`],
    correctAnswer: 3,
    explanation: r`Setting $40 + 15t = 100 + 5t$ gives $t = 6$, and the question asks for the height then: $40 + 15(6) = 130$ centimeters (Tree B agrees: $100 + 30 = 130$). $6$ is the time, not a height. $90$ is $15(6)$ with the starting $40$ left out, and $60$ is the gap between the starting heights.`,
  },
  [r`Two models, and the question asks: when Model 1 reaches a given value, what does Model 2 predict?`]: {
    question: r`The ink left in two printers, in milliliters, after $h$ hours of printing is modeled by $v = 80 - 5h$ for Printer 1 and $v = 90 - 4h$ for Printer 2. At the moment when Printer 1's predicted ink reaches $30$ milliliters, what is Printer 2's predicted ink, in milliliters?`,
    options: [r`$10$`, r`$30$`, r`$50$`, r`$60$`],
    correctAnswer: 2,
    explanation: r`Printer 1 reaches $30$ when $80 - 5h = 30$, so $h = 10$. At that time Printer 2 has $90 - 4(10) = 50$ milliliters. $10$ is the time and not an amount of ink, $30$ assumes the two printers match at that moment, and $60$ subtracts the $30$ from Printer 2's starting amount.`,
  },
  [r`A new point is added far above the others, at an $x$-value near the mean of the existing $x$-values.`]: {
    question: r`For $30$ stores, a scatterplot shows an item's price on the $x$-axis and the number sold on the $y$-axis, and the points fall close to a line with negative slope. A new store is added: its price is right at the average of the other prices, but it sold far fewer than any other store. Compared with the original line of best fit, the new line will most likely have`,
    options: [
      r`about the same slope and a smaller y-intercept.`,
      r`about the same slope and a greater y-intercept.`,
      r`a much steeper slope and the same y-intercept.`,
      r`a much flatter slope and the same y-intercept.`,
    ],
    correctAnswer: 0,
    explanation: r`A point near the middle of the $x$-values pulls the whole line toward itself without tilting it. This one is far below, so the line slides down: the slope stays about the same and the $y$-intercept gets smaller. A greater intercept would need a point far above, and a change in slope needs a point at an extreme $x$-value.`,
  },
  [r`Positive association. A point is added at the far right, far below all the others. What happens to the slope and the $y$-intercept?`]: {
    question: r`A scatterplot of $20$ points relating a house's floor area to its monthly heating cost shows a positive linear association. One more point is added: the house with the greatest floor area in the data, whose heating cost is far above that of every other house and far above the trend. Compared with the original line of best fit, the new line will most likely have`,
    options: [
      r`a smaller slope and a smaller y-intercept.`,
      r`a smaller slope and a greater y-intercept.`,
      r`a greater slope and a greater y-intercept.`,
      r`a greater slope and a smaller y-intercept.`,
    ],
    correctAnswer: 3,
    explanation: r`The point is at the far right and very high, so it pulls the right end of the line up. The line tilts more steeply, a greater slope, and a steeper line through the same center meets the $y$-axis lower, a smaller $y$-intercept. A high point does not raise both numbers: only the right end rises. A smaller slope would need the right end pulled down.`,
  },
  [r`An unusual point at an extreme $x$ is removed from a scatterplot. How do you find the effect on the line of best fit?`]: {
    question: r`A scatterplot of $16$ points relating a restaurant's number of tables to its nightly revenue shows a positive linear association. The restaurant with the fewest tables has revenue far below that of every other restaurant and far below the trend. If that point is removed from the data set, the new line of best fit will most likely have`,
    options: [
      r`a greater slope and a smaller y-intercept.`,
      r`a smaller slope and a greater y-intercept.`,
      r`a greater slope and a greater y-intercept.`,
      r`a smaller slope and a smaller y-intercept.`,
    ],
    correctAnswer: 1,
    explanation: r`A very low point at the far left drags the left end of the line down, which makes the line steeper and lowers the $y$-intercept. Removing it reverses both effects: the left end springs back up, so the slope is smaller and the $y$-intercept is greater. "A greater slope and a smaller y-intercept" describes adding the point, not removing it.`,
  },
}
