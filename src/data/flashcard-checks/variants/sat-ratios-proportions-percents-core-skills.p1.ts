import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-ratios-proportions-percents-core-skills`, keyed by the
 * card's exact front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What is a ratio?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A shelter has 5 cats and 8 dogs. Ana writes the ratio 5 to 8. What is she comparing?`,
        options: [r`Cats to dogs`, r`Cats to all pets`, r`Dogs to all pets`, r`Dogs to cats`],
        correctAnswer: 0,
        explanation: r`The 5 is the number of cats and the 8 is the number of dogs, so 5 to 8 compares cats to dogs. Dogs to cats would be 8 to 5. All the pets together make 13, and there is no 13 in her ratio.`,
      },
      {
        question: r`A team played 11 games. It won 9 and lost 2. What is the ratio of wins to all games played?`,
        options: [r`9 to 2`, r`9 to 11`, r`11 to 9`, r`2 to 9`],
        correctAnswer: 1,
        explanation: r`The two amounts are wins (9) and all games (11), in that order, so the ratio is 9 to 11. Writing 9 to 2 compares wins to losses, and 2 to 9 compares losses to wins. Writing 11 to 9 has the right numbers in the wrong order.`,
      },
    ],
  },
  [r`How do you simplify the ratio 6 to 9?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A painter mixes 15 drops of red with 25 drops of yellow. What is the ratio of red to yellow in simplest form?`,
        options: [r`5 to 3`, r`5 to 15`, r`3 to 5`, r`1 to 10`],
        correctAnswer: 2,
        explanation: r`Divide both numbers by 5: $15 \div 5 = 3$ and $25 \div 5 = 5$, so the ratio is 3 to 5. Writing 5 to 3 compares yellow to red. Writing 5 to 15 subtracts 10 from each number, and the 10 in 1 to 10 is the difference between 25 and 15. You must divide, not subtract.`,
      },
      {
        question: r`A soccer team has 21 wins and 28 losses. Which ratio of wins to losses is fully simplified?`,
        options: [r`3 to 7`, r`3 to 4`, r`4 to 3`, r`7 to 4`],
        correctAnswer: 1,
        explanation: r`Both 21 and 28 can be divided by 7, which gives 3 to 4. Writing 4 to 3 compares losses to wins. The other two wrong answers use the 7 you divide by as if it were part of the ratio.`,
      },
      {
        question: r`You want to turn the ratio 18 to 30 into simplest form in one step. What number should you divide both sides by?`,
        options: [r`12`, r`2`, r`6`, r`3`],
        correctAnswer: 2,
        explanation: r`The biggest number that goes into both 18 and 30 is 6, and it gives 3 to 5. Dividing by 2 gives 9 to 15, and dividing by 3 gives 6 to 10, so both of those need another step. The number 12 does not go evenly into 18 or 30.`,
      },
      {
        question: r`Kai reads for 30 minutes and plays for 2 hours. What is the ratio of reading time to playing time in simplest form?`,
        options: [r`4 to 1`, r`1 to 2`, r`15 to 1`, r`1 to 4`],
        correctAnswer: 3,
        explanation: r`Use the same unit first: 2 hours is 120 minutes. Then 30 to 120 becomes 1 to 4 when you divide both by 30. Writing 15 to 1 uses 30 and 2 without changing the hours to minutes. Writing 4 to 1 reverses the order, and 1 to 2 treats 2 hours as 60 minutes.`,
      },
      {
        question: r`Lia divided both numbers of a ratio by 5 and got 4 to 7. What was the ratio before she simplified it?`,
        options: [r`20 to 35`, r`9 to 12`, r`4 to 35`, r`20 to 7`],
        correctAnswer: 0,
        explanation: r`Undo the division by multiplying both numbers by 5: $4 \times 5 = 20$ and $7 \times 5 = 35$. Writing 9 to 12 adds 5 to each number instead. The other two wrong answers multiply only one of the two numbers.`,
      },
      {
        question: r`A box has 24 red crayons and 8 blue crayons. What is the ratio of red to blue in simplest form?`,
        options: [r`16 to 1`, r`1 to 3`, r`3 to 8`, r`3 to 1`],
        correctAnswer: 3,
        explanation: r`Divide both numbers by 8: $24 \div 8 = 3$ and $8 \div 8 = 1$, so the ratio is 3 to 1. Writing 1 to 3 compares blue to red. Writing 3 to 8 divides only the 24, and 16 comes from subtracting 8 from 24.`,
      },
    ],
  },
  [r`What is a proportion?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A photo is 4 inches wide and 6 inches tall. Which larger size keeps the same ratio of width to height?`,
        options: [r`8 wide and 10 tall`, r`6 wide and 8 tall`, r`8 wide and 12 tall`, r`5 wide and 7 tall`],
        correctAnswer: 2,
        explanation: r`Multiplying both sides by 2 keeps the ratios equal: $\frac{4}{6} = \frac{8}{12}$. The other sizes come from adding the same number to both sides or from doubling only the width. Those changes give a ratio that is not equal to 4 to 6.`,
      },
      {
        question: r`A recipe uses 1 scoop of mix for 3 cups of water. Kim uses 2 scoops for 6 cups. Lee uses 2 scoops for 4 cups. Whose drink has the same ratio as the recipe?`,
        options: [r`Neither, because $\frac{1}{3}$ is not $\frac{2}{6}$`, r`Only Lee's, because $\frac{1}{3} = \frac{2}{4}$`, r`Both, because $\frac{2}{6} = \frac{2}{4}$`, r`Only Kim's, because $\frac{1}{3} = \frac{2}{6}$`],
        correctAnswer: 3,
        explanation: r`Kim doubled both amounts, so $\frac{1}{3} = \frac{2}{6}$ is a true proportion. Lee doubled the scoops but added only 1 cup of water, and $\frac{2}{4}$ is one half, not one third. Using 2 scoops in both drinks does not make them match.`,
      },
    ],
  },
  [r`What does percent mean?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A town charges a 6 percent sales tax. Which decimal should you use for 6 percent?`,
        options: [r`0.06`, r`0.60`, r`6.00`, r`0.006`],
        correctAnswer: 0,
        explanation: r`Divide by 100: $6 \div 100 = 0.06$. Writing 0.60 is the most common slip, but that is 60 percent. Writing 6.00 is 600 percent, and 0.006 moves the decimal point three places instead of two.`,
      },
      {
        question: r`A weather app says the chance of rain is 0.85. What is this chance as a percent?`,
        options: [r`850 percent`, r`85 percent`, r`0.85 percent`, r`8.5 percent`],
        correctAnswer: 1,
        explanation: r`Percent means out of one hundred, so multiply by 100: $0.85 \times 100 = 85$. Writing 8.5 moves the decimal point one place, and 850 moves it three places. Writing 0.85 percent just adds the word percent without changing the number.`,
      },
      {
        question: r`A jar has 100 beads, and 17 of them are green. What percent of the beads are green?`,
        options: [r`0.17 percent`, r`1.7 percent`, r`17 percent`, r`83 percent`],
        correctAnswer: 2,
        explanation: r`Percent means out of one hundred. There are exactly 100 beads, so 17 green beads is 17 percent. The answer 83 percent is the part that is not green. The answers 1.7 and 0.17 divide the 17 when there is no need to.`,
      },
      {
        question: r`Omar made 3 out of every 10 shots. What percent of his shots did he make?`,
        options: [r`70 percent`, r`13 percent`, r`3 percent`, r`30 percent`],
        correctAnswer: 3,
        explanation: r`Scale up to 100 shots: 3 out of 10 is the same as 30 out of 100, which is 30 percent. Answering 3 percent forgets that percent is out of 100, not out of 10. Answering 13 adds 3 and 10, and 70 is the percent he missed.`,
      },
      {
        question: r`About 9 percent of the students in a school are left-handed. Which fraction means 9 percent?`,
        options: [r`$\frac{100}{9}$`, r`$\frac{1}{9}$`, r`$\frac{9}{100}$`, r`$\frac{9}{10}$`],
        correctAnswer: 2,
        explanation: r`Percent means out of one hundred, so 9 percent is 9 out of 100, or $\frac{9}{100}$. The fraction $\frac{9}{10}$ is 90 percent. The fraction $\frac{1}{9}$ leaves out the 100, and $\frac{100}{9}$ is upside down.`,
      },
      {
        question: r`A plant is now 150 percent of its height last year. Which number should you multiply last year's height by?`,
        options: [r`0.50`, r`15.0`, r`0.15`, r`1.50`],
        correctAnswer: 3,
        explanation: r`Divide by 100: $150 \div 100 = 1.50$. The plant grew, so a number bigger than 1 makes sense. Writing 0.15 is 15 percent, and 15.0 is 1500 percent. Writing 0.50 counts only the extra 50 percent, so it would make the plant shorter.`,
      },
    ],
  },
  [r`How do you find 20 percent of 60?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Mia has 40 songs on her playlist. If 15 percent of them are country songs, how many are country songs?`,
        options: [r`60`, r`6`, r`25`, r`34`],
        correctAnswer: 1,
        explanation: r`Multiply: $0.15 \times 40 = 6$. Answering 25 subtracts 15 from 40, and 34 counts the songs that are not country. Answering 60 uses 1.5 instead of 0.15, which gives more songs than she has.`,
      },
      {
        question: r`A bakery made 200 rolls, and 5 percent of them were burned. How many rolls were burned?`,
        options: [r`10`, r`40`, r`100`, r`195`],
        correctAnswer: 0,
        explanation: r`Write 5 percent as 0.05 and multiply: $0.05 \times 200 = 10$. Answering 100 uses 0.5, which is 50 percent. Answering 40 divides 200 by 5, and 195 subtracts 5 from 200.`,
      },
      {
        question: r`Which multiplication gives 8 percent of 75?`,
        options: [r`$0.8 \times 75$`, r`$1.08 \times 75$`, r`$0.08 \times 75$`, r`$8 \times 75$`],
        correctAnswer: 2,
        explanation: r`Write 8 percent as a decimal, 0.08, and multiply by 75. Using 0.8 gives 80 percent of 75. Using 8 skips the change to a decimal. Using 1.08 gives 75 plus an extra 8 percent, not 8 percent by itself.`,
      },
      {
        question: r`Twenty percent of a number is 9. What is the number?`,
        options: [r`29`, r`45`, r`180`, r`1.8`],
        correctAnswer: 1,
        explanation: r`The rule says $0.20 \times$ the number is 9. Twenty percent is one fifth, so the number is $9 \times 5 = 45$. Check: $0.20 \times 45 = 9$. Answering 1.8 finds 20 percent of 9, 29 adds 20 and 9, and 180 multiplies 20 and 9.`,
      },
      {
        question: r`A bag has 48 marbles, and 12 of them are red. What percent of the marbles are red?`,
        options: [r`75 percent`, r`12 percent`, r`36 percent`, r`25 percent`],
        correctAnswer: 3,
        explanation: r`Divide the part by the whole: $12 \div 48 = 0.25$, which is 25 percent. Check: $0.25 \times 48 = 12$. Answering 12 percent just copies the count, 36 subtracts 12 from 48, and 75 percent is the part that is not red.`,
      },
      {
        question: r`Jo read 75 percent of a book that has 16 chapters. How many chapters did she read?`,
        options: [r`12`, r`4`, r`59`, r`120`],
        correctAnswer: 0,
        explanation: r`Multiply: $0.75 \times 16 = 12$. That makes sense, because 75 percent is three fourths and one fourth of 16 is 4. Answering 4 gives the chapters she has left. Answering 59 subtracts 16 from 75, and 120 uses 7.5 instead of 0.75.`,
      },
    ],
  },
  [r`A 50 dollar jacket is 10 percent off. What are the two steps to find the sale price?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Shoes that cost 80 dollars are marked 20 percent off. How much do you pay?`,
        options: [r`96 dollars`, r`60 dollars`, r`16 dollars`, r`64 dollars`],
        correctAnswer: 3,
        explanation: r`The discount is 20 percent of 80, which is 16 dollars. The sale price is 80 minus 16, or 64 dollars. Answering 16 gives only the discount, 60 subtracts 20 dollars instead of 20 percent, and 96 adds the 16.`,
      },
      {
        question: r`A 60 dollar video game is 15 percent off. How many dollars do you save?`,
        options: [r`45 dollars`, r`15 dollars`, r`9 dollars`, r`51 dollars`],
        correctAnswer: 2,
        explanation: r`The savings is the discount: $0.15 \times 60 = 9$ dollars. Answering 15 treats the percent as dollars, and 45 subtracts that 15 from 60. Answering 51 is the sale price, which is what you pay and not what you save.`,
      },
      {
        question: r`A 30 dollar shirt is on sale for 24 dollars. What percent off is the sale?`,
        options: [r`20 percent`, r`80 percent`, r`24 percent`, r`6 percent`],
        correctAnswer: 0,
        explanation: r`The discount is 30 minus 24, or 6 dollars. Compare it with the full price: $6 \div 30 = 0.20$, which is 20 percent. Answering 6 treats dollars as a percent, 24 copies the sale price, and 80 is the percent you still pay.`,
      },
      {
        question: r`A book is 10 percent off, and the discount is 3 dollars. What is the sale price of the book?`,
        options: [r`33 dollars`, r`27 dollars`, r`7 dollars`, r`30 dollars`],
        correctAnswer: 1,
        explanation: r`If 10 percent of the full price is 3 dollars, the full price is 30 dollars. Subtract the discount: 30 minus 3 is 27 dollars. Answering 30 stops at the full price, 33 adds the discount, and 7 subtracts 3 from 10.`,
      },
      {
        question: r`Two mugs cost 10 dollars each. A coupon takes 10 percent off the total. What is the total after the coupon?`,
        options: [r`18 dollars`, r`10 dollars`, r`19 dollars`, r`22 dollars`],
        correctAnswer: 0,
        explanation: r`The total is 20 dollars. The discount is 10 percent of 20, or 2 dollars, so you pay 18 dollars. Answering 19 takes the discount off only one mug. Answering 10 subtracts 10 dollars instead of 10 percent, and 22 adds the discount.`,
      },
      {
        question: r`A 70 dollar lamp is 10 percent off. Which line of work gives the sale price in dollars?`,
        options: [r`$70 - 10 = 60$`, r`$70 + 7 = 77$`, r`$70 - 7 = 63$`, r`$70 \div 10 = 7$`],
        correctAnswer: 2,
        explanation: r`The discount is 10 percent of 70, which is 7 dollars, and the sale price is 70 minus 7, or 63 dollars. Subtracting 10 treats the percent as dollars. Adding 7 raises the price. Getting 7 is only the first step, the discount.`,
      },
    ],
  },
  [r`What is the most common mistake when setting up a proportion?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Two cups of rice make 5 servings. To find the cups $x$ for 15 servings, Rosa writes $\frac{2}{5} = \frac{15}{x}$. What is wrong with her setup?`,
        options: [r`The 5 and 15 should be equal`, r`The right side is upside down`, r`The two sides should be added`, r`Both sides are upside down`],
        correctAnswer: 1,
        explanation: r`On the left, cups are on top and servings are on the bottom. On the right she put servings on top, so that side is upside down. It should be $\frac{2}{5} = \frac{x}{15}$. Flipping both sides would have been fine, because the two sides would still match.`,
      },
      {
        question: r`A car goes 100 miles in 2 hours. At that speed it goes $x$ miles in 5 hours. If the left side of the proportion is $\frac{100}{2}$, what is the right side?`,
        options: [r`$\frac{x}{5}$`, r`$\frac{100}{5}$`, r`$\frac{x}{2}$`, r`$\frac{5}{x}$`],
        correctAnswer: 0,
        explanation: r`The left side has miles on top and hours on the bottom, so the right side must match: $\frac{x}{5}$. Writing $\frac{5}{x}$ flips that side. The other two wrong answers mix numbers from the first trip with the second trip.`,
      },
    ],
  },
  [r`What are the shortcuts for 50 percent and 10 percent of a number?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A farmer has 90 chickens. If 10 percent of them are white, how many are white?`,
        options: [r`80`, r`9`, r`0.9`, r`45`],
        correctAnswer: 1,
        explanation: r`For 10 percent, move the decimal point one place left: 90 becomes 9. Answering 0.9 moves it two places, which is 1 percent. Answering 45 uses the shortcut for 50 percent, and 80 subtracts 10 from 90.`,
      },
      {
        question: r`Your lunch costs 45 dollars, and you leave a 10 percent tip. How many dollars is the tip?`,
        options: [r`10.00 dollars`, r`0.45 dollars`, r`4.50 dollars`, r`22.50 dollars`],
        correctAnswer: 2,
        explanation: r`Move the decimal point one place left: 45 becomes 4.50. Answering 0.45 moves it two places. Answering 22.50 is half of 45, which is 50 percent, and 10.00 treats 10 percent as 10 dollars.`,
      },
      {
        question: r`Use the 10 percent shortcut, then double your answer. What is 20 percent of 70?`,
        options: [r`35`, r`50`, r`7`, r`14`],
        correctAnswer: 3,
        explanation: r`Ten percent of 70 is 7, because the decimal point moves one place left. Twenty percent is twice as much, so it is 14. Answering 7 forgets to double, 35 is 50 percent of 70, and 50 subtracts 20 from 70.`,
      },
      {
        question: r`You can find 60 percent by adding 50 percent and 10 percent. What is 60 percent of 40?`,
        options: [r`20`, r`24`, r`16`, r`60`],
        correctAnswer: 1,
        explanation: r`Half of 40 is 20, and 10 percent of 40 is 4. Add them: $20 + 4 = 24$. Answering 20 leaves out the 10 percent. Answering 16 subtracts the 4 instead of adding it, and 60 just copies the percent.`,
      },
      {
        question: r`Ten percent of a number is 8. What is the number?`,
        options: [r`80`, r`16`, r`18`, r`0.8`],
        correctAnswer: 0,
        explanation: r`To find 10 percent you move the decimal point one place left. To undo that, move it one place right: 8 becomes 80. Answering 0.8 moves it the wrong way. Answering 16 doubles the 8, which would undo 50 percent, and 18 adds 10.`,
      },
      {
        question: r`A jar holds 50 coins. How many more coins is 50 percent of the jar than 10 percent of the jar?`,
        options: [r`5`, r`25`, r`40`, r`20`],
        correctAnswer: 3,
        explanation: r`Half of 50 is 25, and 10 percent of 50 is 5. The difference is $25 - 5 = 20$ coins. Answering 25 or 5 stops after one of the two shortcuts. Answering 40 subtracts the percents, $50 - 10$, instead of the coins.`,
      },
    ],
  },
}
