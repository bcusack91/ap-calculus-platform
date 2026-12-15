import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-probability-two-way-tables-core-skills`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What is the basic formula for probability?`]: {
    question: r`A box holds 15 pens, and 4 of them are green. One pen is picked at random. What is the probability that it is green?`,
    options: [r`$\frac{4}{11}$`, r`$\frac{4}{15}$`, r`$\frac{15}{4}$`, r`$\frac{11}{15}$`],
    correctAnswer: 1,
    explanation: r`There are 4 pens you want and 15 pens in all, so the probability is $\frac{4}{15}$. The fraction $\frac{15}{4}$ is upside down. The fraction $\frac{4}{11}$ puts only the other pens on the bottom, and $\frac{11}{15}$ is the probability of a pen that is not green.`,
  },
  [r`A bag has 3 red, 5 blue, and 2 green marbles. What is the probability of drawing red?`]: {
    question: r`A jar has 4 lemon candies, 6 cherry candies, and 7 grape candies. One candy is picked at random. What is the probability that it is grape?`,
    options: [r`$\frac{10}{17}$`, r`$\frac{1}{3}$`, r`$\frac{7}{10}$`, r`$\frac{7}{17}$`],
    correctAnswer: 3,
    explanation: r`Add to find the total: $4 + 6 + 7 = 17$. There are 7 grape candies, so the probability is $\frac{7}{17}$. The fraction $\frac{7}{10}$ leaves the grape candies out of the total, $\frac{10}{17}$ is the chance of a different flavor, and $\frac{1}{3}$ counts flavors instead of candies.`,
  },
  [r`How do you handle a probability question with the word NOT in it?`]: {
    question: r`In a room of 20 students, 8 wear glasses. One student is picked at random. What is the probability that the student does NOT wear glasses?`,
    options: [r`$\frac{2}{3}$`, r`$\frac{2}{5}$`, r`$\frac{3}{5}$`, r`$\frac{1}{8}$`],
    correctAnswer: 2,
    explanation: r`There are $20 - 8 = 12$ students without glasses, and $\frac{12}{20} = \frac{3}{5}$. The fraction $\frac{2}{5}$ is the chance that the student does wear glasses. The fraction $\frac{2}{3}$ compares 8 with 12, and $\frac{1}{8}$ does not use the total.`,
  },
  [r`How do you know what number belongs on the bottom of a probability fraction?`]: {
    question: r`A store has 45 helmets: 27 bike helmets and 18 ski helmets. Six of the ski helmets are black. A ski helmet is picked at random. For the probability that it is black, what number goes on the bottom?`,
    options: [r`18`, r`6`, r`27`, r`45`],
    correctAnswer: 0,
    explanation: r`The opening words are "a ski helmet is picked," so the group is the 18 ski helmets. The number 45 would be right if any helmet could be picked. The number 27 counts bike helmets, and the 6 black ski helmets go on top.`,
  },
  [r`Of 30 soccer players, 12 also play tennis. A soccer player is picked at random. What is the probability the student plays tennis?`]: {
    question: r`Of 24 choir singers, 6 also play piano. One of the choir singers is picked at random. What is the probability that the singer plays piano?`,
    options: [r`$\frac{1}{6}$`, r`$\frac{3}{4}$`, r`$\frac{1}{4}$`, r`$\frac{1}{3}$`],
    correctAnswer: 2,
    explanation: r`The group is the 24 singers, and 6 of them play piano: $\frac{6}{24} = \frac{1}{4}$. The fraction $\frac{1}{6}$ uses the 6 as a bottom number. The fraction $\frac{1}{3}$ comes from $\frac{6}{18}$, which leaves out the piano players, and $\frac{3}{4}$ is the chance the singer does not play.`,
  },
  [r`What is a two-way table, and where do you find the group totals?`]: {
    question: r`A two-way table sorts pizza orders. The rows are Delivery and Pickup, and the columns are Large and Medium. Every row and column has a total. Where do you find the number of all Pickup orders?`,
    options: [r`The total at the foot of the Large column`, r`The total at the end of the Pickup row`, r`The cell where Pickup meets Medium`, r`The grand total in the bottom corner`],
    correctAnswer: 1,
    explanation: r`Pickup is a row, and adding across that row gives all the Pickup orders of both sizes. The Large column total mixes Pickup with Delivery. The corner counts every order, and a single cell counts only one size of Pickup order.`,
  },
  [r`What do you do if the total you need is not printed in the table?`]: {
    question: r`A gym's table has no totals. The New Members row shows 14 stayed and 6 quit. The Old Members row shows 21 stayed and 4 quit. A new member is picked at random. What is the probability that the person stayed?`,
    options: [r`$\frac{7}{10}$`, r`$\frac{2}{5}$`, r`$\frac{14}{45}$`, r`$\frac{3}{10}$`],
    correctAnswer: 0,
    explanation: r`Add the New Members row: $14 + 6 = 20$. Then $\frac{14}{20} = \frac{7}{10}$. The fraction $\frac{2}{5}$ comes from $\frac{14}{35}$, which uses everyone who stayed. The fraction $\frac{14}{45}$ uses every member, and $\frac{3}{10}$ is the chance that a new member quit.`,
  },
  [r`How can you tell right away that a probability answer is wrong?`]: {
    question: r`Four students each worked out a probability. Which answer must be wrong?`,
    options: [r`$\frac{1}{100}$`, r`$\frac{4}{7}$`, r`$\frac{9}{9}$`, r`$\frac{7}{4}$`],
    correctAnswer: 3,
    explanation: r`Every probability is between 0 and 1, and $\frac{7}{4}$ is greater than 1, so it must be wrong. The fraction $\frac{4}{7}$ is less than 1. The fraction $\frac{1}{100}$ is small but allowed, and $\frac{9}{9}$ equals 1, which means the event is certain.`,
  },
}
