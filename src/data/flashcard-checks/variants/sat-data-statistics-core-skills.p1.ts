import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-data-statistics-core-skills`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What number goes on top of the fraction, and what goes on the bottom?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A shelter has 24 dogs: 9 are puppies and 15 are adults. Maya wants to write the fraction of the dogs that are puppies. What should she do?`,
        options: [r`Put 15 on top and 24 on the bottom.`, r`Put 9 on top and 24 on the bottom.`, r`Put 24 on top and 9 on the bottom.`, r`Put 9 on top and 15 on the bottom.`],
        correctAnswer: 1,
        explanation: r`She wants to count puppies, so 9 goes on top. The question asks about the dogs at the shelter, so all 24 go on the bottom. Putting 24 on top flips the fraction, putting 15 on the bottom compares puppies with adults only, and putting 15 on top counts the adults.`,
      },
      {
        question: r`A class of 25 students has 11 students with a pet and 14 students without a pet. Jo writes the fraction $\frac{14}{25}$. Which question does her fraction answer?`,
        options: [r`What fraction of the class does have a pet?`, r`How many students are there for each pet owner?`, r`What fraction of the pet owners are in the class?`, r`What fraction of the class does not have a pet?`],
        correctAnswer: 3,
        explanation: r`The top number, 14, counts the students without a pet, and the bottom number, 25, is the whole class. So the fraction tells what part of the class has no pet. The part of the class with a pet would have 11 on top, and a question about the pet owners would have 11 on the bottom.`,
      },
    ],
  },
  [r`The question says "of all 50 students." What is the bottom of your fraction?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A gym asked 80 members about swimming. There were 45 adults and 35 teens, and 18 of the teens said they swim. Of all the members asked, what fraction are teens who swim?`,
        options: [r`$\frac{18}{35}$`, r`$\frac{18}{45}$`, r`$\frac{18}{80}$`, r`$\frac{35}{80}$`],
        correctAnswer: 2,
        explanation: r`The count you want is the 18 teens who swim. The words "of all the members asked" mean everyone counts, so the bottom is 80. Using 35 on the bottom looks at teens only, using 45 looks at the adults, and $\frac{35}{80}$ counts every teen, even those who do not swim.`,
      },
      {
        question: r`A survey asked 70 people, some adults and some children, if they like soup. Which question needs 70 on the bottom of its fraction?`,
        options: [r`What fraction of all the people like soup?`, r`What fraction of the adults like soup?`, r`What fraction of the soup fans are adults?`, r`What fraction of the children like soup?`],
        correctAnswer: 0,
        explanation: r`The number 70 is the grand total, so it is used when the question asks about all the people. A question about the adults uses only the number of adults, and a question about the children uses only the number of children. A question about the soup fans uses only the people who like soup.`,
      },
    ],
  },
  [r`What is a two-way table?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which information would fit best in a two-way table?`,
        options: [r`Students listed by name in order from A to Z by last name`, r`Students sorted by grade and by how they get to school`, r`Students sorted by grade, with nothing else recorded`, r`Students lined up in order from the shortest to the tallest`],
        correctAnswer: 1,
        explanation: r`A two-way table sorts one group in two ways at once, and grade together with travel to school gives two ways. Sorting by grade alone is only one way. A list of names or a line from shortest to tallest does not sort the group into counts at all.`,
      },
      {
        question: r`A two-way table has rows Younger and Older and columns Hiking and Crafts. It sorts 30 campers, and each camper chose one activity. Ana is an older camper who chose crafts. Which of the four cells counts Ana?`,
        options: [r`The cell where Older meets Crafts`, r`Both of the cells in the Older row`, r`The cell where Older meets Hiking`, r`The cell where Younger meets Crafts`],
        correctAnswer: 0,
        explanation: r`Each person is counted in exactly one cell, the one that matches both facts about them. Ana is older and chose crafts, so she is in the cell where Older meets Crafts. The other cells each get one fact wrong, and counting her in both Older cells would count her twice.`,
      },
    ],
  },
  [r`How do you find a row total in a two-way table?`]: {
    kind: 'calc',
    more: [
      {
        question: r`An ice cream shop makes a two-way table of sizes and flavors. The Small row shows 12 vanilla, 7 chocolate, and 5 mint. What is the total of the Small row?`,
        options: [r`12`, r`17`, r`24`, r`19`],
        correctAnswer: 2,
        explanation: r`Add every cell across the row: $12 + 7 + 5 = 24$. The answer 19 leaves out the mint, 17 leaves out the chocolate, and 12 is only the first cell.`,
      },
      {
        question: r`In a two-way table of flowers, the Tulips row has a total of 31. The row has only two cells, Red and Yellow. The Red cell shows 18. What number is in the Yellow cell?`,
        options: [r`18`, r`49`, r`31`, r`13`],
        correctAnswer: 3,
        explanation: r`The two cells must add to the row total, so the Yellow cell is $31 - 18 = 13$. The answer 49 adds the red count to the total. The answers 31 and 18 repeat the total and the red count.`,
      },
      {
        question: r`A two-way table shows games played. The Hawks row shows 14 wins and 8 losses. The Bears row shows 11 wins and 6 losses. How many more games did the Hawks play than the Bears?`,
        options: [r`3`, r`5`, r`39`, r`2`],
        correctAnswer: 1,
        explanation: r`Find each row total first. The Hawks played $14 + 8 = 22$ games and the Bears played $11 + 6 = 17$ games, so the difference is 5. The answer 3 compares only wins, 2 compares only losses, and 39 adds the two totals.`,
      },
      {
        question: r`A two-way table has only two rows, Adults and Teens. The Adults row shows 28 Yes and 22 No. The grand total of the table is 90. What is the total of the Teens row?`,
        options: [r`62`, r`50`, r`40`, r`68`],
        correctAnswer: 2,
        explanation: r`The Adults row total is $28 + 22 = 50$. The two rows make the grand total, so the Teens row total is $90 - 50 = 40$. The answer 50 is the Adults row, 62 takes away only the 28, and 68 takes away only the 22.`,
      },
      {
        question: r`A two-way table shows drinks sold in one day. The Hot row shows 16 coffees and 9 teas. The Iced row shows 21 coffees and 7 teas. How many iced drinks were sold?`,
        options: [r`28`, r`37`, r`25`, r`16`],
        correctAnswer: 0,
        explanation: r`Add across the Iced row: $21 + 7 = 28$. The answer 37 adds the coffee column, $16 + 21$. The answer 16 adds the tea column, $9 + 7$, and 25 is the total of the Hot row.`,
      },
      {
        question: r`In a two-way table of shirts, the Red row has two cells, Small and Large. There are 15 small red shirts and twice as many large red shirts. What is the total of the Red row?`,
        options: [r`32`, r`17`, r`30`, r`45`],
        correctAnswer: 3,
        explanation: r`There are $15 \times 2 = 30$ large red shirts, so the row total is $15 + 30 = 45$. The answer 30 is only the Large cell. The answer 17 adds 2 to 15, and 32 uses 17 as the Large cell instead of doubling.`,
      },
    ],
  },
  [r`How do you find a column total in a two-way table?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A two-way table shows plants in three gardens. Garden A has 8 carrots and 11 beans. Garden B has 9 carrots and 10 beans. Garden C has 5 carrots and 6 beans. What is the total of the Carrots column?`,
        options: [r`19`, r`27`, r`22`, r`17`],
        correctAnswer: 2,
        explanation: r`Add every cell down the Carrots column: $8 + 9 + 5 = 22$. The answer 17 stops after two gardens. The answer 27 adds the beans instead, and 19 adds across the Garden A row.`,
      },
      {
        question: r`In a two-way table, the Bike column has a total of 38. It has only two cells, Juniors and Seniors. The Juniors cell shows 21. How many seniors bike?`,
        options: [r`59`, r`17`, r`21`, r`38`],
        correctAnswer: 1,
        explanation: r`The two cells in the column add to 38, so the Seniors cell is $38 - 21 = 17$. The answer 59 adds 21 to the total instead of taking it away. The answer 38 is everyone who bikes, and 21 is the juniors.`,
      },
      {
        question: r`A lunch table sorts meals two ways. The Weekday row shows 13 hot and 7 cold. The Weekend row shows 11 hot and 9 cold. How many more hot meals than cold meals are there in all?`,
        options: [r`8`, r`40`, r`2`, r`6`],
        correctAnswer: 0,
        explanation: r`Add down each column. There are $13 + 11 = 24$ hot meals and $7 + 9 = 16$ cold meals, so there are 8 more hot meals. The answer 6 uses only the Weekday row, 2 uses only the Weekend row, and 40 adds all the meals.`,
      },
      {
        question: r`A two-way table has two rows and two columns. The Yes column shows 26 and 14. The No column shows 8 and 12. Add down the columns, then find the grand total. What is the grand total?`,
        options: [r`20`, r`40`, r`34`, r`60`],
        correctAnswer: 3,
        explanation: r`The Yes column total is $26 + 14 = 40$ and the No column total is $8 + 12 = 20$. Together they make $40 + 20 = 60$. The answers 40 and 20 are each only one column, and 34 adds across the first row, $26 + 8$.`,
      },
      {
        question: r`A table sorts light bulbs at three stores. Store 1 has 2 broken and 20 working. Store 2 has 4 broken and 30 working. Store 3 has 3 broken and 25 working. How many bulbs are broken in all?`,
        options: [r`9`, r`75`, r`22`, r`6`],
        correctAnswer: 0,
        explanation: r`Add down the Broken column: $2 + 4 + 3 = 9$. The answer 22 adds across the Store 1 row. The answer 75 adds the working bulbs, and 6 leaves out Store 3.`,
      },
      {
        question: r`A vet's two-way table has a Cats column with two cells. The vet saw 16 cats on Monday and half as many cats on Tuesday. What is the total of the Cats column?`,
        options: [r`32`, r`48`, r`8`, r`24`],
        correctAnswer: 3,
        explanation: r`Half of 16 is 8, so the vet saw 8 cats on Tuesday. The column total is $16 + 8 = 24$. The answer 8 is only Tuesday, 32 uses the same number for both days, and 48 doubles the 16 for Tuesday instead of halving it.`,
      },
    ],
  },
  [r`How do you turn a fraction into a percent?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In a box of 25 oranges, 7 are too soft to sell. What percent of the oranges are too soft to sell?`,
        options: [r`7%`, r`28%`, r`18%`, r`32%`],
        correctAnswer: 1,
        explanation: r`Make the bottom 100: $25 \times 4 = 100$, so $7 \times 4 = 28$, which is 28 percent. The answer 7 percent just copies the top number. The answer 32 percent adds 7 and 25, and 18 percent subtracts them.`,
      },
      {
        question: r`Nine of the 20 tiles in a kitchen are blue. Dividing gives $9 \div 20 = 0.45$. What percent of the tiles are blue?`,
        options: [r`450%`, r`0.45%`, r`45%`, r`4.5%`],
        correctAnswer: 2,
        explanation: r`To turn a decimal into a percent, move the decimal point two places right: 0.45 becomes 45 percent. Moving it only one place gives 4.5 percent, not moving it gives 0.45 percent, and moving it three places gives 450 percent.`,
      },
      {
        question: r`A water tank is $\frac{3}{4}$ full. What percent full is the tank?`,
        options: [r`25%`, r`75%`, r`30%`, r`34%`],
        correctAnswer: 1,
        explanation: r`Make the bottom 100: $4 \times 25 = 100$, so $3 \times 25 = 75$, which is 75 percent. The answer 34 percent only puts the digits 3 and 4 together. The answer 25 percent is the empty part, and 30 percent treats the 3 as tenths.`,
      },
      {
        question: r`A sign says that 40 percent of the seats in a theater are taken. Which fraction is equal to 40 percent?`,
        options: [r`$\frac{4}{5}$`, r`$\frac{1}{40}$`, r`$\frac{1}{4}$`, r`$\frac{2}{5}$`],
        correctAnswer: 3,
        explanation: r`Check by making the bottom 100: $\frac{2}{5} = \frac{40}{100}$, which is 40 percent. The fraction $\frac{1}{4}$ is 25 percent and $\frac{4}{5}$ is 80 percent. The fraction $\frac{1}{40}$ is only 2.5 percent, because 40 percent does not mean 1 out of 40.`,
      },
      {
        question: r`A parking lot has 200 spaces, and 48 of them are empty. What percent of the spaces are empty?`,
        options: [r`96%`, r`52%`, r`24%`, r`48%`],
        correctAnswer: 2,
        explanation: r`Make the bottom 100: $200 \div 2 = 100$, so $48 \div 2 = 24$, which is 24 percent. The answer 48 percent forgets to change the top. The answer 96 percent doubles the top instead of halving it, and 52 percent comes from $100 - 48$.`,
      },
      {
        question: r`Four of the 50 eggs in a crate are cracked. What percent of the eggs are cracked?`,
        options: [r`8%`, r`46%`, r`80%`, r`4%`],
        correctAnswer: 0,
        explanation: r`Make the bottom 100: $50 \times 2 = 100$, so $4 \times 2 = 8$, which is 8 percent. The answer 4 percent leaves the top unchanged. The answer 80 percent comes from moving the decimal in 0.08 three places, and 46 percent comes from $50 - 4$.`,
      },
    ],
  },
  [r`What is 30 out of 50 as a percent?`]: {
    kind: 'calc',
    more: [
      {
        question: r`At a cafe, 22 of 50 customers ordered soup. What percent of the customers ordered soup?`,
        options: [r`72%`, r`44%`, r`22%`, r`28%`],
        correctAnswer: 1,
        explanation: r`Double both numbers: $\frac{22}{50} = \frac{44}{100}$, which is 44 percent. The answer 22 percent treats the count as a percent. The answer 72 percent adds 22 and 50, and 28 percent subtracts them.`,
      },
      {
        question: r`An art show has 50 paintings, and 90 percent of them are sold. How many paintings are sold?`,
        options: [r`45`, r`90`, r`5`, r`40`],
        correctAnswer: 0,
        explanation: r`The fraction 90 out of 100 is the same as 45 out of 50, so 45 paintings are sold. The answer 90 is the percent, and there are only 50 paintings. The answer 40 comes from $90 - 50$, and 5 is the number that are not sold.`,
      },
      {
        question: r`Out of 10 seeds in a pot, 8 sprouted. What percent of the seeds sprouted?`,
        options: [r`8%`, r`18%`, r`20%`, r`80%`],
        correctAnswer: 3,
        explanation: r`Multiply both numbers by 10 to make the bottom 100: $\frac{8}{10} = \frac{80}{100}$, which is 80 percent. The answer 8 percent leaves the top unchanged. The answer 18 percent adds 8 and 10, and 20 percent is the part that did not sprout.`,
      },
      {
        question: r`Rosa has 50 emails, and 11 of them are unread. What percent of her emails has she read?`,
        options: [r`89%`, r`22%`, r`78%`, r`39%`],
        correctAnswer: 2,
        explanation: r`She has read $50 - 11 = 39$ emails. Double both numbers: $\frac{39}{50} = \frac{78}{100}$, which is 78 percent. The answer 22 percent is the unread part, 39 percent forgets to double, and 89 percent takes the count 11 away from 100.`,
      },
      {
        question: r`Dan got 41 of 50 spelling words right. What is his score as a percent?`,
        options: [r`91%`, r`82%`, r`41%`, r`18%`],
        correctAnswer: 1,
        explanation: r`Double both numbers: $\frac{41}{50} = \frac{82}{100}$, which is 82 percent. The answer 41 percent forgets to double the top. The answer 91 percent adds 41 and 50, and 18 percent is the part he got wrong.`,
      },
      {
        question: r`A fair sells 500 tickets, and 150 of them are for children. What percent of the tickets are for children?`,
        options: [r`75%`, r`50%`, r`15%`, r`30%`],
        correctAnswer: 3,
        explanation: r`Divide both numbers by 5 to make the bottom 100: $\frac{150}{500} = \frac{30}{100}$, which is 30 percent. The answer 15 percent divides the top by 10 instead of 5. The answer 75 percent divides the top by 2, and 50 percent only looks at the digits of 500.`,
      },
    ],
  },
  [r`The question says "of the boys." What is the bottom of your fraction?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A zoo has 90 birds: 60 parrots and 30 owls. Of the parrots, 12 can talk. A question asks, "What fraction of the parrots can talk?" What number goes on the bottom?`,
        options: [r`60`, r`90`, r`12`, r`30`],
        correctAnswer: 0,
        explanation: r`The question asks only about the parrots, so the bottom is the 60 parrots. The number 90 counts all the birds, and 30 counts the owls, which the question does not ask about. The 12 talking parrots go on top.`,
      },
      {
        question: r`An office has 80 people: 28 managers and 52 clerks. Tom is asked, "What fraction of the managers bring lunch?" He writes $\frac{14}{80}$, and the 14 is correct. What should he fix?`,
        options: [r`Change the top to 28, the number of managers.`, r`Change the bottom to 52, the number of clerks.`, r`Change the bottom to 28, the number of managers.`, r`Change the top to 52, the number of clerks.`],
        correctAnswer: 2,
        explanation: r`The words "of the managers" narrow the group to 28 people, so the fraction should be $\frac{14}{28}$. Using 52 on the bottom would look at the clerks. The top should stay 14, because that is the count of managers who bring lunch.`,
      },
    ],
  },
}
