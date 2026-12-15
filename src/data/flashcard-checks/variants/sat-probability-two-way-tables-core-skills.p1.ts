import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-probability-two-way-tables-core-skills`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What is the basic formula for probability?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A raffle sells 100 tickets, and Nia buys 7 of them. One ticket is drawn at random. What is the probability that Nia wins?`,
        options: [r`$\frac{1}{100}$`, r`$\frac{7}{100}$`, r`$\frac{93}{100}$`, r`$\frac{7}{93}$`],
        correctAnswer: 1,
        explanation: r`Nia has 7 tickets out of 100 in all, so the probability is $\frac{7}{100}$. The fraction $\frac{7}{93}$ compares her tickets with the other tickets. The fraction $\frac{93}{100}$ is the chance she loses, and $\frac{1}{100}$ is the chance for a single ticket.`,
      },
      {
        question: r`A spinner has 8 equal sections numbered 1 through 8. What is the probability that it lands on a number greater than 5?`,
        options: [r`$\frac{5}{8}$`, r`$\frac{4}{8}$`, r`$\frac{3}{5}$`, r`$\frac{3}{8}$`],
        correctAnswer: 3,
        explanation: r`The numbers greater than 5 are 6, 7, and 8, so there are 3 outcomes you want out of 8. The fraction $\frac{5}{8}$ counts the numbers from 1 to 5. The fraction $\frac{4}{8}$ counts the 5 itself, and $\frac{3}{5}$ puts only the other sections on the bottom.`,
      },
      {
        question: r`A bag holds 20 game tiles. The probability of picking a star tile at random is $\frac{3}{10}$. How many star tiles are in the bag?`,
        options: [r`14`, r`3`, r`6`, r`7`],
        correctAnswer: 2,
        explanation: r`Make the bottom 20: $\frac{3}{10} = \frac{6}{20}$, so 6 of the 20 tiles have stars. The answer 3 would be right for a bag of 10 tiles. The answer 14 is the number without stars, and 7 comes from $10 - 3$.`,
      },
      {
        question: r`A drawer has 5 black socks and some other socks. The probability of picking a black sock at random is $\frac{1}{4}$. How many socks are in the drawer in all?`,
        options: [r`20`, r`4`, r`9`, r`15`],
        correctAnswer: 0,
        explanation: r`The 5 black socks are 1 out of every 4 socks, so there are $5 \times 4 = 20$ socks, and $\frac{5}{20} = \frac{1}{4}$. The answer 15 counts only the socks that are not black. The answer 9 adds 5 and 4, and 4 is just the bottom of the simplified fraction.`,
      },
      {
        question: r`A tray has 10 cups, and 9 of them have lids. One cup is picked at random. What is the probability, as a decimal, that it has a lid?`,
        options: [r`0.09`, r`0.9`, r`0.1`, r`9.0`],
        correctAnswer: 1,
        explanation: r`The probability is $\frac{9}{10}$, which is 0.9. The answer 0.1 is the chance of a cup without a lid. The answer 0.09 is $\frac{9}{100}$, and 9.0 is the count of cups, not a probability.`,
      },
      {
        question: r`A bowl holds 12 paper slips. Two of them say "prize" and the rest are blank. One slip is picked at random. What is the probability of a prize?`,
        options: [r`$\frac{1}{12}$`, r`$\frac{1}{5}$`, r`$\frac{5}{6}$`, r`$\frac{1}{6}$`],
        correctAnswer: 3,
        explanation: r`There are 2 prize slips out of 12, and $\frac{2}{12} = \frac{1}{6}$. The fraction $\frac{1}{12}$ counts only one prize slip. The fraction $\frac{1}{5}$ compares the 2 prizes with the 10 blanks, and $\frac{5}{6}$ is the chance of a blank.`,
      },
    ],
  },
  [r`A bag has 3 red, 5 blue, and 2 green marbles. What is the probability of drawing red?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A bowl has 2 apples, 3 pears, and 6 plums. One fruit is picked at random. What is the probability that it is a pear?`,
        options: [r`$\frac{1}{3}$`, r`$\frac{8}{11}$`, r`$\frac{3}{11}$`, r`$\frac{3}{8}$`],
        correctAnswer: 2,
        explanation: r`The total is $2 + 3 + 6 = 11$ pieces of fruit, and 3 are pears, so the probability is $\frac{3}{11}$. The fraction $\frac{3}{8}$ leaves the pears out of the total. The fraction $\frac{8}{11}$ is the chance of a different fruit, and $\frac{1}{3}$ counts kinds of fruit, not pieces.`,
      },
      {
        question: r`A toy box has 4 cars and 9 trucks. One toy is picked at random. What is the probability that it is a truck?`,
        options: [r`$\frac{9}{13}$`, r`$\frac{4}{13}$`, r`$\frac{4}{9}$`, r`$\frac{9}{4}$`],
        correctAnswer: 0,
        explanation: r`The total is $4 + 9 = 13$ toys, and 9 are trucks, so the probability is $\frac{9}{13}$. The fraction $\frac{4}{13}$ is the chance of a car. The fractions $\frac{9}{4}$ and $\frac{4}{9}$ compare the two kinds of toy and never use the total.`,
      },
      {
        question: r`A closet has 6 blue shirts, 1 white shirt, and 2 gray shirts. One shirt is picked at random. What is the probability that it is blue or gray?`,
        options: [r`$\frac{6}{9}$`, r`$\frac{2}{9}$`, r`$\frac{1}{9}$`, r`$\frac{8}{9}$`],
        correctAnswer: 3,
        explanation: r`The total is $6 + 1 + 2 = 9$ shirts. Blue or gray gives $6 + 2 = 8$ shirts, so the probability is $\frac{8}{9}$. The fraction $\frac{1}{9}$ is the chance of white, $\frac{6}{9}$ counts only blue, and $\frac{2}{9}$ counts only gray.`,
      },
      {
        question: r`A bag has 20 tokens. There are 4 red tokens, 5 blue tokens, and the rest are yellow. One token is picked at random. What is the probability that it is yellow?`,
        options: [r`$\frac{9}{20}$`, r`$\frac{11}{20}$`, r`$\frac{1}{3}$`, r`$\frac{11}{9}$`],
        correctAnswer: 1,
        explanation: r`There are $20 - 4 - 5 = 11$ yellow tokens out of 20, so the probability is $\frac{11}{20}$. The fraction $\frac{9}{20}$ counts the red and blue tokens. The fraction $\frac{11}{9}$ leaves the yellow tokens out of the total, and $\frac{1}{3}$ counts colors instead of tokens.`,
      },
      {
        question: r`A snack basket has 3 oat bars, 5 nut bars, and 4 fig bars. One bar is picked at random. What is the probability that it is an oat bar?`,
        options: [r`$\frac{1}{3}$`, r`$\frac{3}{4}$`, r`$\frac{1}{4}$`, r`$\frac{5}{12}$`],
        correctAnswer: 2,
        explanation: r`The total is $3 + 5 + 4 = 12$ bars, and 3 are oat bars, so the probability is $\frac{3}{12} = \frac{1}{4}$. The fraction $\frac{1}{3}$ comes from $\frac{3}{9}$, which leaves the oat bars out of the total. The fraction $\frac{3}{4}$ is the chance of a different bar, and $\frac{5}{12}$ is the chance of a nut bar.`,
      },
      {
        question: r`A sewing box has 2 gold buttons, 3 silver buttons, and 7 bronze buttons. One button is picked at random. Which result has a probability of $\frac{1}{4}$?`,
        options: [r`Silver`, r`Not silver`, r`Gold`, r`Bronze`],
        correctAnswer: 0,
        explanation: r`The total is $2 + 3 + 7 = 12$ buttons. Silver has a probability of $\frac{3}{12} = \frac{1}{4}$. Gold is $\frac{2}{12} = \frac{1}{6}$, bronze is $\frac{7}{12}$, and not silver is $\frac{9}{12} = \frac{3}{4}$.`,
      },
    ],
  },
  [r`How do you handle a probability question with the word NOT in it?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A box has 25 crayons, and 3 of them are broken. One crayon is picked at random. What is the probability that it is NOT broken?`,
        options: [r`$\frac{3}{22}$`, r`$\frac{3}{25}$`, r`$\frac{22}{3}$`, r`$\frac{22}{25}$`],
        correctAnswer: 3,
        explanation: r`There are $25 - 3 = 22$ crayons that are not broken, so the probability is $\frac{22}{25}$. The fraction $\frac{3}{25}$ is the chance of a broken crayon. The fractions $\frac{3}{22}$ and $\frac{22}{3}$ compare the two kinds and never use the total of 25.`,
      },
      {
        question: r`The probability that a certain bus is late is $\frac{1}{8}$. What is the probability that the bus is NOT late?`,
        options: [r`$\frac{8}{7}$`, r`$\frac{1}{7}$`, r`$\frac{7}{8}$`, r`$\frac{1}{8}$`],
        correctAnswer: 2,
        explanation: r`Late 1 time out of 8 means not late 7 times out of 8, so the probability is $\frac{7}{8}$. The fraction $\frac{1}{8}$ is the chance of being late. The fraction $\frac{8}{7}$ is upside down, and $\frac{1}{7}$ changes the bottom instead of the top.`,
      },
      {
        question: r`A tin has 5 red buttons, 2 blue buttons, and 4 green buttons. One button is picked at random. What is the probability that it is NOT green?`,
        options: [r`$\frac{7}{11}$`, r`$\frac{5}{11}$`, r`$\frac{4}{7}$`, r`$\frac{4}{11}$`],
        correctAnswer: 0,
        explanation: r`The buttons that are not green are red and blue: $5 + 2 = 7$. The total is 11, so the probability is $\frac{7}{11}$. The fraction $\frac{4}{11}$ is the chance of green, $\frac{4}{7}$ compares green with the rest, and $\frac{5}{11}$ forgets the blue buttons.`,
      },
      {
        question: r`Nine cards are numbered 1 through 9. One card is picked at random. What is the probability that the card is NOT the 4?`,
        options: [r`$\frac{5}{9}$`, r`$\frac{8}{9}$`, r`$\frac{4}{9}$`, r`$\frac{1}{9}$`],
        correctAnswer: 1,
        explanation: r`Only one card is the 4, so 8 of the 9 cards are not the 4, and the probability is $\frac{8}{9}$. The fraction $\frac{1}{9}$ is the chance of picking the 4. The fractions $\frac{4}{9}$ and $\frac{5}{9}$ treat the 4 as a count of cards instead of the number on one card.`,
      },
      {
        question: r`At a store, 35 percent of shoppers pay with cash. One shopper is picked at random. What is the probability that the shopper does NOT pay with cash?`,
        options: [r`75%`, r`35%`, r`50%`, r`65%`],
        correctAnswer: 3,
        explanation: r`All the shoppers together make 100 percent, so the rest is $100 - 35 = 65$ percent. The answer 35 percent is the chance of paying with cash. The answer 50 percent guesses an even split, and 75 percent is a subtraction slip.`,
      },
      {
        question: r`A lot has 10 cars. One car is picked at random, and the probability that it is NOT electric is $\frac{7}{10}$. How many of the cars are electric?`,
        options: [r`17`, r`3`, r`7`, r`10`],
        correctAnswer: 1,
        explanation: r`The probability tells you that 7 of the 10 cars are not electric, so $10 - 7 = 3$ cars are electric. The answer 7 is the number that are not electric. The answer 10 is all the cars, and 17 adds the two numbers instead of subtracting.`,
      },
    ],
  },
  [r`How do you know what number belongs on the bottom of a probability fraction?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A bakery has 32 muffins: 20 blueberry and 12 bran. You want the probability that a muffin is warm. Which opening words tell you to put 32 on the bottom?`,
        options: [r`One of the warm bran muffins is picked at random.`, r`One of the blueberry muffins is picked at random.`, r`Any one of the muffins is picked at random.`, r`One of the bran muffins is picked at random.`],
        correctAnswer: 2,
        explanation: r`The number 32 counts every muffin, so the opening words must let any muffin be picked. If a bran muffin is picked, the bottom is 12 or fewer. If a blueberry muffin is picked, the bottom is 20.`,
      },
      {
        question: r`A hotel has 50 rooms: 30 on the first floor and 20 on the second floor. A second-floor room is picked at random. For the probability that it has a balcony, Sam puts 50 on the bottom. What is his mistake?`,
        options: [r`He counted all the rooms, not just the second floor.`, r`He counted rooms with a balcony, not all the rooms.`, r`He counted the second floor, not all of the rooms.`, r`He counted only the first floor, not the second floor.`],
        correctAnswer: 0,
        explanation: r`The question says a second-floor room is picked, so the group is the 20 second-floor rooms. Sam's 50 is the grand total of rooms. He did not use the first floor alone, which is 30, and the rooms with a balcony belong on top, not on the bottom.`,
      },
    ],
  },
  [r`Of 30 soccer players, 12 also play tennis. A soccer player is picked at random. What is the probability the student plays tennis?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A school has 200 students, and 40 of them are in the band. In the band, 8 students play drums. A band member is picked at random. What is the probability that the student plays drums?`,
        options: [r`$\frac{1}{5}$`, r`$\frac{1}{25}$`, r`$\frac{1}{4}$`, r`$\frac{4}{5}$`],
        correctAnswer: 0,
        explanation: r`A band member is picked, so the group is the 40 band members: $\frac{8}{40} = \frac{1}{5}$. The fraction $\frac{1}{25}$ uses all 200 students on the bottom. The fraction $\frac{1}{4}$ comes from $\frac{8}{32}$, and $\frac{4}{5}$ is the chance the student does not play drums.`,
      },
      {
        question: r`Of 18 hikers on a trail, 12 brought a map. One of the hikers is picked at random. What is the probability that the hiker brought a map?`,
        options: [r`$\frac{1}{2}$`, r`$\frac{3}{2}$`, r`$\frac{1}{3}$`, r`$\frac{2}{3}$`],
        correctAnswer: 3,
        explanation: r`The group is the 18 hikers, and 12 have a map: $\frac{12}{18} = \frac{2}{3}$. The fraction $\frac{1}{3}$ is the chance of no map. The fraction $\frac{1}{2}$ compares the 6 without a map to the 12 with one, and $\frac{3}{2}$ is upside down.`,
      },
      {
        question: r`Of 50 people in a cycling club, 15 also run. One club member is picked at random. What is the probability, as a percent, that the person also runs?`,
        options: [r`70%`, r`30%`, r`15%`, r`35%`],
        correctAnswer: 1,
        explanation: r`The group is the 50 club members: $\frac{15}{50} = \frac{30}{100}$, which is 30 percent. The answer 15 percent uses the count as a percent. The answer 35 percent uses $50 - 15$, and 70 percent is the chance that the person does not run.`,
      },
      {
        question: r`An art class has 28 painters. If one painter is picked at random, the probability that the person also draws is $\frac{3}{4}$. How many of the painters also draw?`,
        options: [r`25`, r`7`, r`21`, r`3`],
        correctAnswer: 2,
        explanation: r`One fourth of 28 is 7, so three fourths is $7 \times 3 = 21$ painters. The answer 7 is only one fourth of the class. The answer 3 is just the top of the fraction, and 25 takes 3 away from 28.`,
      },
      {
        question: r`A cafe has 27 regular customers, and 3 of them are nurses. One regular customer is picked at random. What is the probability that the customer is a nurse?`,
        options: [r`$\frac{1}{8}$`, r`$\frac{8}{9}$`, r`$\frac{1}{9}$`, r`$\frac{1}{3}$`],
        correctAnswer: 2,
        explanation: r`The group is the 27 regular customers: $\frac{3}{27} = \frac{1}{9}$. The fraction $\frac{1}{3}$ uses the 3 as a bottom number. The fraction $\frac{1}{8}$ comes from $\frac{3}{24}$, which leaves out the nurses, and $\frac{8}{9}$ is the chance the customer is not a nurse.`,
      },
      {
        question: r`At a market, 9 of the farmers also sell honey. If one farmer is picked at random, the probability that the farmer sells honey is $\frac{1}{3}$. How many farmers are at the market?`,
        options: [r`3`, r`18`, r`12`, r`27`],
        correctAnswer: 3,
        explanation: r`The 9 honey sellers are 1 out of every 3 farmers, so there are $9 \times 3 = 27$ farmers, and $\frac{9}{27} = \frac{1}{3}$. The answer 3 divides instead of multiplying. The answer 12 adds 9 and 3, and 18 counts only the farmers who do not sell honey.`,
      },
    ],
  },
  [r`What is a two-way table, and where do you find the group totals?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A clinic's two-way table has rows Adult and Child and columns Flu and Cold. Each visit is for one illness. The number in the bottom corner, where the row totals and column totals meet, is 55. What does 55 count?`,
        options: [r`All the visits for flu, at any age`, r`All the visits in the whole table`, r`All the visits by children with a cold`, r`All the visits by adults, for any illness`],
        correctAnswer: 1,
        explanation: r`The corner is the grand total, so it counts every visit once. The flu visits are a column total, and the adult visits are a row total. Children with a cold are counted in a single cell.`,
      },
      {
        question: r`A two-way table sorts airplane seats. The rows are Front and Back, and the columns are Window and Aisle. The total at the bottom of the Window column is 19. What does this tell you?`,
        options: [r`There are 19 window seats, front and back together.`, r`There are 19 front seats, window and aisle together.`, r`There are 19 window seats in the front part alone.`, r`There are 19 seats in all, counting every kind of seat.`],
        correctAnswer: 0,
        explanation: r`A column total adds down the column, so it joins the Front and Back window seats. All the front seats would be the total of the Front row. The count of every seat is in the corner, and the front window seats are in one cell.`,
      },
    ],
  },
  [r`What do you do if the total you need is not printed in the table?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A table of shoe orders has no totals. The Online row shows 9 returned and 31 kept. The Store row shows 7 returned and 23 kept. An online order is picked at random. What number goes on the bottom of the probability?`,
        options: [r`16`, r`40`, r`70`, r`30`],
        correctAnswer: 1,
        explanation: r`The group is the online orders, so add that row: $9 + 31 = 40$. The answer 70 adds every order in the table. The answer 16 adds the returned orders, $9 + 7$, and 30 is the total of the Store row.`,
      },
      {
        question: r`One day, 17 trains were on time and 3 were late. No total is given. What percent of the trains were late?`,
        options: [r`20%`, r`85%`, r`3%`, r`15%`],
        correctAnswer: 3,
        explanation: r`Add to find the total: $17 + 3 = 20$ trains. Then $\frac{3}{20} = \frac{15}{100}$, which is 15 percent. The answer 3 percent uses the count as a percent, 85 percent is the part that was on time, and 20 percent uses the total as the percent.`,
      },
      {
        question: r`A toy table has no totals. The Kites row shows 5 sold and 10 not sold. The Balls row shows 8 sold and 2 not sold. One of the sold toys is picked at random. What is the probability that it is a kite?`,
        options: [r`$\frac{8}{13}$`, r`$\frac{5}{25}$`, r`$\frac{5}{13}$`, r`$\frac{5}{15}$`],
        correctAnswer: 2,
        explanation: r`The group is the sold toys, so add down the Sold column: $5 + 8 = 13$. Five of those are kites, so the probability is $\frac{5}{13}$. Using 15 counts all the kites, using 25 counts all the toys, and $\frac{8}{13}$ is the chance of a ball.`,
      },
      {
        question: r`A museum table has no totals. The Members row shows 11 took a tour and 14 did not. The Guests row shows 9 took a tour and 16 did not. One visitor is picked at random from everyone. What is the probability that the visitor is a member who took a tour?`,
        options: [r`$\frac{11}{50}$`, r`$\frac{11}{20}$`, r`$\frac{11}{25}$`, r`$\frac{11}{39}$`],
        correctAnswer: 0,
        explanation: r`Everyone can be picked, so add all four cells: $11 + 14 + 9 + 16 = 50$. The probability is $\frac{11}{50}$. Using 25 counts only the members, using 20 counts only the people who took a tour, and using 39 leaves the 11 people out of the total.`,
      },
      {
        question: r`The Trucks row of a table shows 6 red, 7 white, and 12 black. No total is given. A truck is picked at random. What is the probability that it is white?`,
        options: [r`$\frac{7}{18}$`, r`$\frac{7}{25}$`, r`$\frac{18}{25}$`, r`$\frac{7}{19}$`],
        correctAnswer: 1,
        explanation: r`Add the row: $6 + 7 + 12 = 25$ trucks. Seven are white, so the probability is $\frac{7}{25}$. Using 18 leaves the white trucks out of the total, using 19 leaves out the red trucks, and $\frac{18}{25}$ is the chance that the truck is not white.`,
      },
      {
        question: r`A table of flu shots has no totals. The North Clinic row shows 12 people with a shot and 18 without. The South Clinic row shows 25 with a shot and 35 without. How many more people are in the South row than in the North row?`,
        options: [r`13`, r`90`, r`30`, r`17`],
        correctAnswer: 2,
        explanation: r`Add each row first. North has $12 + 18 = 30$ people and South has $25 + 35 = 60$ people, so South has 30 more. The answer 13 compares only the people with a shot, 17 compares only those without, and 90 adds everyone.`,
      },
    ],
  },
  [r`How can you tell right away that a probability answer is wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`An album has 5 stamps, and 2 of them are from Japan. Kim picks one at random and says the probability that it is from Japan is $\frac{5}{2}$. What went wrong?`,
        options: [r`She put the total on top and the Japan count on the bottom.`, r`She put the Japan count on top and the others on the bottom.`, r`She put the other stamps on top and the total on the bottom.`, r`She put the Japan count on top and the total on the bottom.`],
        correctAnswer: 0,
        explanation: r`Her answer is greater than 1, which is a sign that the top and bottom were swapped. The total, 5, is on top and the 2 Japan stamps are on the bottom. The right answer is $\frac{2}{5}$, with the Japan count on top. Using the 3 other stamps would have put a 3 in the fraction.`,
      },
      {
        question: r`A weather app has a bug and says the probability of rain is 1.4. What can you say about this number?`,
        options: [r`It must be a mistake, because probabilities are never decimals.`, r`It means rain is certain, because 1.4 is more than 1.`, r`It means rain is unlikely, because 1.4 is a small number.`, r`It must be a mistake, because no probability is above 1.`],
        correctAnswer: 3,
        explanation: r`A probability is always between 0 and 1, so 1.4 cannot be right. Certain rain would be exactly 1, not more than 1. Decimals such as 0.4 are fine as probabilities, so the decimal point is not the problem.`,
      },
    ],
  },
}
