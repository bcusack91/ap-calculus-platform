import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-data-statistics-core-skills`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What number goes on top of the fraction, and what goes on the bottom?`]: {
    question: r`A shelf holds 40 books. Of these, 12 are mysteries and 28 are not. What fraction of the books on the shelf are mysteries?`,
    options: [r`$\frac{28}{40}$`, r`$\frac{12}{28}$`, r`$\frac{12}{40}$`, r`$\frac{40}{12}$`],
    correctAnswer: 2,
    explanation: r`The count you want is the 12 mysteries, so 12 goes on top. The group is all the books on the shelf, so 40 goes on the bottom. The fraction $\frac{40}{12}$ is upside down, $\frac{12}{28}$ uses only the other books on the bottom, and $\frac{28}{40}$ counts the books that are not mysteries.`,
  },
  [r`The question says "of all 50 students." What is the bottom of your fraction?`]: {
    question: r`A trip has 60 students: 35 sixth graders and 25 seventh graders. In all, 30 of the students packed a lunch. A question asks, "Of all the students on the trip, what fraction packed a lunch?" What number goes on the bottom?`,
    options: [r`30`, r`60`, r`35`, r`25`],
    correctAnswer: 1,
    explanation: r`The words "of all the students on the trip" name the whole group, so the bottom is 60. The 30 students who packed a lunch go on top. The numbers 35 and 25 would be used only if the question asked about one grade.`,
  },
  [r`What is a two-way table?`]: {
    question: r`A coach makes a two-way table. The rows are Morning and Evening. The columns are Swimmers and Runners. The cell in the Morning row and the Swimmers column says 8. What does the 8 tell you?`,
    options: [r`8 athletes are swimmers who practice in the morning.`, r`8 athletes practice in the morning, in either sport.`, r`8 athletes are runners who practice in the morning.`, r`8 athletes are swimmers, at either practice time.`],
    correctAnswer: 0,
    explanation: r`A cell counts the people who fit both its row and its column. Here that is morning and swimmer together. All the morning athletes would be a row total, all the swimmers would be a column total, and the morning runners are in the cell next to this one.`,
  },
  [r`How do you find a row total in a two-way table?`]: {
    question: r`A two-way table shows how workers travel. The Day Shift row shows 17 by car and 6 by bus. The Night Shift row shows 9 by car and 5 by bus. What is the total of the Day Shift row?`,
    options: [r`23`, r`14`, r`26`, r`11`],
    correctAnswer: 0,
    explanation: r`Add the cells across the Day Shift row: $17 + 6 = 23$. The answer 26 adds down the car column, $17 + 9$. The answer 14 is the Night Shift row, and 11 comes from subtracting instead of adding.`,
  },
  [r`How do you find a column total in a two-way table?`]: {
    question: r`A two-way table shows movie tickets. The Children row shows 19 comedy and 6 drama. The Adults row shows 12 comedy and 15 drama. How many comedy tickets were sold in all?`,
    options: [r`21`, r`25`, r`27`, r`31`],
    correctAnswer: 3,
    explanation: r`Add down the comedy column: $19 + 12 = 31$. The answer 25 adds across the Children row and 27 adds across the Adults row. The answer 21 adds down the drama column.`,
  },
  [r`How do you turn a fraction into a percent?`]: {
    question: r`A player makes 13 of 20 free throws. What percent of the free throws does she make?`,
    options: [r`52%`, r`35%`, r`13%`, r`65%`],
    correctAnswer: 3,
    explanation: r`Make the bottom 100: $20 \times 5 = 100$, so $13 \times 5 = 65$, which is 65 percent. The answer 13 percent uses the top number without changing it. The answer 35 percent is the part she misses, and 52 percent multiplies by 4 instead of 5.`,
  },
  [r`What is 30 out of 50 as a percent?`]: {
    question: r`A bus has 50 seats, and 35 of them are taken. What percent of the seats are taken?`,
    options: [r`35%`, r`85%`, r`70%`, r`30%`],
    correctAnswer: 2,
    explanation: r`Double both numbers to make the bottom 100: $\frac{35}{50} = \frac{70}{100}$, which is 70 percent. The answer 35 percent forgets to double the top. The answer 30 percent is the part that is empty, and 85 percent adds 35 and 50.`,
  },
  [r`The question says "of the boys." What is the bottom of your fraction?`]: {
    question: r`A pool has 40 people: 16 children and 24 adults. Of the children, 10 wear goggles. Of the adults, 9 wear goggles. What fraction of the children wear goggles?`,
    options: [r`$\frac{10}{40}$`, r`$\frac{10}{16}$`, r`$\frac{16}{40}$`, r`$\frac{10}{19}$`],
    correctAnswer: 1,
    explanation: r`The words "of the children" narrow the group to the 16 children, so 16 goes on the bottom and the 10 with goggles go on top. Using 40 on the bottom counts everyone at the pool, and using 19 counts everyone with goggles. The fraction $\frac{16}{40}$ is the part of the people who are children.`,
  },
}
