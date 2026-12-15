import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-scatterplots-line-fit-core-skills`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What is a scatterplot?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A teacher wants to make a scatterplot with one dot for each of 20 people. Which information would work?`,
        options: [r`The height and the arm span of each person`, r`The first name of each person in the group`, r`The favorite color of each person in the group`, r`The shoe size alone of each person in the group`],
        correctAnswer: 0,
        explanation: r`A scatterplot needs two number measurements for each person, one for the x-axis and one for the y-axis. Height and arm span give two numbers. A color or a name is not a number, and shoe size alone gives only one measurement.`,
      },
      {
        question: r`A gardener measures the height and counts the leaves of each of 14 plants. No two plants have the same measurements. She makes a scatterplot of height and number of leaves. How many dots are on the plot?`,
        options: [r`2`, r`7`, r`28`, r`14`],
        correctAnswer: 3,
        explanation: r`Each plant gets one dot, so 14 plants make 14 dots. The answer 28 gives each plant a separate dot for each measurement, but the two measurements together place one dot. The answer 2 counts the measurements, and 7 divides 14 by 2 for no reason.`,
      },
    ],
  },
  [r`What is a line of best fit?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Ben draws a line of best fit through the middle of 15 dots. The line follows the direction of the dots but touches only 2 of them. Did Ben make a mistake?`,
        options: [r`No, because the line must touch exactly two of the dots.`, r`Yes, because the line must touch at least half of the dots.`, r`No, because the line shows the trend and can miss most dots.`, r`Yes, because the line must touch every one of the 15 dots.`],
        correctAnswer: 2,
        explanation: r`A line of best fit shows the general direction of the dots, and it is not meant to touch every dot. There is no rule about how many dots it must touch. It could touch two, half, or even none of them and still be a good line.`,
      },
      {
        question: r`A scatterplot shows the age and the height of many young trees. The line of best fit goes up from left to right. One dot is far below the line. What does the line tell you?`,
        options: [r`All the trees of the same age have one height.`, r`In general, the older trees are taller.`, r`Every older tree is taller than every younger tree.`, r`The tree far below the line was measured wrong.`],
        correctAnswer: 1,
        explanation: r`The line shows the general direction of the dots: as age goes up, height tends to go up. It does not say this is true for every single tree. A dot far from the line may simply be a short tree, and trees of the same age can have different heights.`,
      },
    ],
  },
  [r`What does it mean when the dots on a scatterplot rise from left to right?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which pair of measurements would most likely make dots that rise from left to right, with the first one on the x-axis?`,
        options: [r`Hours driven and gas left in the tank of a car`, r`Hours worked and money earned at an hourly job`, r`Outdoor temperature and money spent on heating`, r`House number and shoe size of the person inside`],
        correctAnswer: 1,
        explanation: r`Dots rise when both numbers tend to go up together, and more hours worked means more money earned. Gas left goes down as you drive, and heating costs go down as it gets warmer, so those dots fall. House numbers and shoe sizes have no link.`,
      },
      {
        question: r`A scatterplot shows a positive association between the number of pages in a book and its weight. Book A has 100 pages and Book B has 400 pages. What is the best prediction?`,
        options: [r`Book A probably weighs more than Book B.`, r`Book B must weigh exactly 4 times as much.`, r`Book B probably weighs more than Book A.`, r`Both books probably weigh about the same.`],
        correctAnswer: 2,
        explanation: r`Positive association means that more pages tends to go with more weight, so Book B is probably heavier. Saying Book A is heavier would fit a negative association. The pattern is only a tendency, so it does not promise exactly 4 times the weight.`,
      },
    ],
  },
  [r`What does it mean when the dots on a scatterplot fall from left to right?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Each choice lists four dots on a scatterplot. Which list shows a negative association?`,
        options: [r`(1, 9), (2, 7), (3, 4), (4, 2)`, r`(1, 3), (2, 8), (3, 9), (4, 12)`, r`(1, 2), (2, 4), (3, 7), (4, 9)`, r`(1, 5), (2, 5), (3, 5), (4, 5)`],
        correctAnswer: 0,
        explanation: r`In a negative association, y goes down as x goes up. The y-values 9, 7, 4, 2 go down while x goes from 1 to 4. The lists with y-values 2, 4, 7, 9 and 3, 8, 9, 12 go up, and the list where y is always 5 is flat.`,
      },
      {
        question: r`A shop finds a negative association between the price of a snack and the number sold each day. The shop raises the price. What should the shop expect?`,
        options: [r`The number sold will probably not change.`, r`The number sold will have to drop to zero.`, r`The number sold will probably go up.`, r`The number sold will probably go down.`],
        correctAnswer: 3,
        explanation: r`Negative association means that when one number goes up, the other tends to go down. A higher price goes with fewer snacks sold. Sales going up would fit a positive association, and the pattern does not say that sales must stop completely.`,
      },
    ],
  },
  [r`In the equation y = 4x + 10, what does the slope of 4 mean?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The line $y = 7x + 2$ predicts the number of bowls a potter has made after x hours. She works 2 more hours. About how many more bowls does the line predict?`,
        options: [r`7`, r`14`, r`9`, r`16`],
        correctAnswer: 1,
        explanation: r`The slope says 7 more bowls for each hour, so 2 more hours gives $7 \times 2 = 14$ more bowls. The answer 16 also adds the 2 in the equation, which is not part of the change. The answer 7 is for only one hour, and 9 adds 7 and 2.`,
      },
      {
        question: r`The line $y = -6x + 90$ predicts the liters of water left in a tank after x minutes. What happens to the predicted amount each minute?`,
        options: [r`It goes down by 6 liters.`, r`It goes down by 90 liters.`, r`It goes up by 84 liters.`, r`It goes up by 6 liters.`],
        correctAnswer: 0,
        explanation: r`The slope is $-6$, so each time x increases by 1, the predicted amount goes down by 6 liters. The minus sign means down, not up. The number 90 is the predicted amount at the start, and 84 is the amount left after one minute, not the change.`,
      },
      {
        question: r`A taxi ride costs about 5 dollars to start, and each mile adds about 2 dollars. Which equation predicts the cost y, in dollars, of a ride of x miles?`,
        options: [r`$y = 2x - 5$`, r`$y = 7x + 5$`, r`$y = 5x + 2$`, r`$y = 2x + 5$`],
        correctAnswer: 3,
        explanation: r`The slope is the amount added for each mile, so 2 is multiplied by x, and the 5 dollars to start is added on. The equation $y = 5x + 2$ switches the two numbers. The equation $y = 2x - 5$ takes the starting cost away, and $y = 7x + 5$ charges 7 dollars for each mile.`,
      },
      {
        question: r`On a line of best fit, the predicted y is 25 when x is 3, and the predicted y is 34 when x is 4. What is the slope of the line?`,
        options: [r`34`, r`59`, r`9`, r`1`],
        correctAnswer: 2,
        explanation: r`The slope is how much y changes when x increases by 1. Here x goes up by 1 and y goes up by $34 - 25 = 9$. The answer 1 is the change in x, 34 is one of the predicted values, and 59 adds the two values instead of subtracting.`,
      },
      {
        question: r`The line $y = 4x + 15$ predicts a quiz score from x hours of study. About how many more hours of study go with a predicted score that is 20 points higher?`,
        options: [r`16`, r`80`, r`5`, r`4`],
        correctAnswer: 2,
        explanation: r`The slope says 4 points for each hour, so 20 points takes $20 \div 4 = 5$ hours. The answer 4 is the slope itself. The answer 16 comes from $20 - 4$, and 80 multiplies instead of dividing.`,
      },
      {
        question: r`The line $y = 11x + 6$ predicts the weight in pounds of a crate that holds x large books. Crate A holds 10 books and Crate B holds 13 books. How much heavier does the line predict Crate B to be?`,
        options: [r`14 pounds`, r`39 pounds`, r`11 pounds`, r`33 pounds`],
        correctAnswer: 3,
        explanation: r`Crate B has 3 more books, and each book adds 11 pounds, so it is $3 \times 11 = 33$ pounds heavier. The answer 11 is for one book. The answer 39 also adds the 6, which both crates have, and 14 adds 3 and 11.`,
      },
    ],
  },
  [r`In the equation y = 6x + 12, what does the 12 mean?`]: {
    kind: 'concept',
    more: [
      {
        question: r`On a scatterplot, x is days of practice and y is free throws made. The line of best fit crosses the y-axis at 14. What does the line predict?`,
        options: [r`14 free throws after 14 days of practice`, r`14 free throws after 0 days of practice`, r`14 more free throws for each day of practice`, r`0 free throws after 14 days of practice`],
        correctAnswer: 1,
        explanation: r`On the y-axis, x is 0, so the line predicts 14 free throws for a person with 0 days of practice. Saying 0 free throws after 14 days switches x and y. The change for each day is the slope, which this fact does not give.`,
      },
      {
        question: r`The line $y = 2x + 50$ predicts a baby's length in centimeters at x months. What length does the line predict at birth, when x is 0?`,
        options: [r`50 centimeters`, r`100 centimeters`, r`52 centimeters`, r`2 centimeters`],
        correctAnswer: 0,
        explanation: r`At x equal to 0, the term 2x is 0, so the prediction is the y-intercept, 50 centimeters. The 2 is the growth each month. The answer 52 is the prediction at 1 month, and 100 multiplies the two numbers.`,
      },
    ],
  },
  [r`How do you use a line of best fit to predict a value?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The line $y = 10x + 5$ predicts the pages Lin has read after x days. How many pages does it predict after 7 days?`,
        options: [r`22`, r`75`, r`120`, r`70`],
        correctAnswer: 1,
        explanation: r`Put 7 in for x: $10 \times 7 + 5 = 70 + 5 = 75$. The answer 70 leaves off the 5. The answer 22 adds 10, 7, and 5, and 120 adds 7 and 5 before multiplying by 10.`,
      },
      {
        question: r`The line $y = -2x + 30$ predicts the height of a candle, in centimeters, after x hours of burning. What height does it predict after 8 hours?`,
        options: [r`14 centimeters`, r`46 centimeters`, r`16 centimeters`, r`22 centimeters`],
        correctAnswer: 0,
        explanation: r`Put 8 in for x: $-2 \times 8 + 30 = -16 + 30 = 14$. The answer 46 adds 16 instead of taking it away. The answer 16 is only the amount burned, and 22 takes away 8 without multiplying by 2.`,
      },
      {
        question: r`The line $y = 5x + 10$ predicts the dollars earned for x hours of yard work. For how many hours does the line predict 35 dollars?`,
        options: [r`9`, r`25`, r`5`, r`7`],
        correctAnswer: 2,
        explanation: r`Set the line equal to 35: $5x + 10 = 35$, so $5x = 25$ and $x = 5$. Check: $5 \times 5 + 10 = 35$. The answer 7 divides 35 by 5 without taking away the 10, 9 adds the 10 first, and 25 forgets to divide by 5.`,
      },
      {
        question: r`The line $y = 0.5x + 6$ predicts the grams of sugar needed for x grams of berries. How many grams of sugar does it predict for 20 grams of berries?`,
        options: [r`13`, r`26`, r`10`, r`16`],
        correctAnswer: 3,
        explanation: r`Put 20 in for x: $0.5 \times 20 + 6 = 10 + 6 = 16$. The answer 10 forgets to add the 6. The answer 26 adds 20 and 6 without multiplying by 0.5, and 13 takes half of 26.`,
      },
      {
        question: r`The line $y = 3x + 1$ predicts the number of chairs needed for x tables at a party. How many chairs does it predict for 15 tables?`,
        options: [r`48`, r`19`, r`45`, r`46`],
        correctAnswer: 3,
        explanation: r`Put 15 in for x: $3 \times 15 + 1 = 45 + 1 = 46$. The answer 45 forgets to add the 1. The answer 19 adds 3, 15, and 1, and 48 adds 15 and 1 first and then multiplies by 3.`,
      },
      {
        question: r`The line $y = 100x + 50$ predicts the cost in dollars to rent a boat for x days. What cost does it predict for 4 days?`,
        options: [r`400 dollars`, r`154 dollars`, r`450 dollars`, r`600 dollars`],
        correctAnswer: 2,
        explanation: r`Put 4 in for x: $100 \times 4 + 50 = 400 + 50 = 450$. The answer 400 forgets to add the 50. The answer 154 adds 100, 4, and 50, and 600 adds 100 and 50 first and then multiplies by 4.`,
      },
    ],
  },
  [r`What is a residual, and how do you find one?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A line of best fit predicts that a trip will take 25 minutes. The trip really takes 21 minutes. What is the residual?`,
        options: [r`$-4$`, r`$4$`, r`$46$`, r`$-21$`],
        correctAnswer: 0,
        explanation: r`The residual is actual minus predicted: $21 - 25 = -4$. It is negative because the actual value is below the line. The answer 4 subtracts in the wrong order, 46 adds the numbers, and $-21$ uses only the actual time.`,
      },
      {
        question: r`The line $y = 2x + 5$ predicts the points a team scores when x players show up. With 10 players, the team really scored 28 points. What is the residual?`,
        options: [r`$8$`, r`$3$`, r`$-3$`, r`$53$`],
        correctAnswer: 1,
        explanation: r`The line predicts $2 \times 10 + 5 = 25$ points. The residual is actual minus predicted: $28 - 25 = 3$. The answer $-3$ subtracts in the wrong order, 8 forgets to add the 5 when predicting, and 53 adds 28 and 25.`,
      },
      {
        question: r`A line of best fit predicts that 50 people will visit a fair booth. The residual for that day is 8. How many people really visited the booth?`,
        options: [r`$42$`, r`$8$`, r`$50$`, r`$58$`],
        correctAnswer: 3,
        explanation: r`Actual minus predicted is 8, so the actual number is $50 + 8 = 58$. The answer 42 takes 8 away, which would give a residual of $-8$. The answer 50 is the prediction, and 8 is only the gap.`,
      },
      {
        question: r`The line $y = 3x + 2$ predicts the number of eggs from x hens. A farmer has 4 hens and gets 14 eggs. What is the residual?`,
        options: [r`$0$`, r`$14$`, r`$28$`, r`$2$`],
        correctAnswer: 0,
        explanation: r`The line predicts $3 \times 4 + 2 = 14$ eggs, and the actual number is also 14. The residual is $14 - 14 = 0$, so the dot is on the line. The answer 14 is the number of eggs, 2 forgets to add the 2 when predicting, and 28 adds instead of subtracting.`,
      },
      {
        question: r`A dot on a scatterplot has an actual y-value of 33. Its residual is 5. What y-value does the line of best fit predict for this dot?`,
        options: [r`$5$`, r`$33$`, r`$28$`, r`$38$`],
        correctAnswer: 2,
        explanation: r`Actual minus predicted is 5, so the predicted value is 5 less than 33, which is 28. Check: $33 - 28 = 5$. The answer 38 adds the residual instead, 33 is the actual value, and 5 is the gap itself.`,
      },
      {
        question: r`The line $y = 5x + 10$ predicts the cups of lemonade sold in x hours. After 6 hours, a stand has really sold 31 cups. What is the residual?`,
        options: [r`$1$`, r`$-9$`, r`$9$`, r`$71$`],
        correctAnswer: 1,
        explanation: r`The line predicts $5 \times 6 + 10 = 40$ cups. The residual is $31 - 40 = -9$, so the dot is below the line. The answer 9 subtracts in the wrong order, 1 forgets to add the 10 when predicting, and 71 adds 31 and 40.`,
      },
    ],
  },
}
