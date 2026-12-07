import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-tables-probability`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`A survey counts 40 French students, 30 Spanish students, and 15 taking both. How do you count students taking French or Spanish?`]: {
    question: r`One morning a bakery filled 34 orders that included bread and 27 orders that included a pastry. Of these, 12 orders included both. How many orders included bread or a pastry (or both)?`,
    options: [r`$61$`, r`$49$`, r`$37$`, r`$73$`],
    correctAnswer: 1,
    explanation: r`Add the two groups and subtract the overlap once: $34 + 27 - 12 = 49$. The value $61$ only adds, so the 12 orders with both are counted twice. The value $37$ subtracts the overlap twice, which counts only the orders with exactly one of the two, and $73$ adds the overlap instead of subtracting it.`,
  },
  [r`If an outcome has probability 0.15, about how many times would you expect it in 400 trials?`]: {
    question: r`A spinner lands on the star section with probability $0.35$. In $240$ spins, about how many times should it be expected to land on the star section?`,
    options: [r`$84$`, r`$156$`, r`$686$`, r`$8$`],
    correctAnswer: 0,
    explanation: r`Multiply the probability by the number of trials: $0.35 \times 240 = 84$. The value $156$ is the expected number of spins that do NOT land on the star, $0.65 \times 240$. The value $686$ divides $240$ by $0.35$ instead of multiplying, and $8$ comes from misplacing the decimal point ($0.035 \times 240 \approx 8$).`,
  },
  [r`On the SAT, what is the fastest way to find the probability something does NOT happen?`]: {
    question: r`A machine gives each customer exactly one prize: a sticker with probability $0.40$, a toy with probability $0.25$, or a candy with probability $0.35$. What is the probability that a customer does NOT get a toy?`,
    options: [r`$0.25$`, r`$0.60$`, r`$0.65$`, r`$0.75$`],
    correctAnswer: 3,
    explanation: r`Subtract the probability of a toy from 1: $1 - 0.25 = 0.75$, which matches adding the other two outcomes, $0.40 + 0.35$. The value $0.25$ is the probability of getting a toy. The values $0.60$ and $0.65$ are the probabilities of not getting a sticker and not getting a candy.`,
  },
  [r`On the SAT, how is conditional probability asked, and what is the key move?`]: {
    question: r`A library cart holds 120 books: 70 fiction and 50 nonfiction. Of these, 28 fiction books and 12 nonfiction books are damaged. If a book is selected at random from those that are damaged, what is the probability that it is nonfiction?`,
    options: [r`$\frac{6}{25}$`, r`$\frac{1}{10}$`, r`$\frac{3}{10}$`, r`$\frac{7}{10}$`],
    correctAnswer: 2,
    explanation: r`The group named after "from" is the damaged books, so the denominator is $28 + 12 = 40$ and the probability is $\frac{12}{40} = \frac{3}{10}$. The fraction $\frac{6}{25}$ divides by the 50 nonfiction books, which answers a different question, and $\frac{1}{10}$ divides by all 120 books. The fraction $\frac{7}{10}$ is the share of damaged books that are fiction.`,
  },
  [r`How do you complete a missing cell in a two-way table?`]: {
    question: r`The table shows the tickets sold for a play. Three entries are missing.

| | Paper | Digital | Total |
|---|---|---|---|
| Adults | 46 | 64 | 110 |
| Children | ? | 37 | ? |
| Total | ? | 101 | 200 |

How many paper tickets were sold to children?`,
    options: [r`$53$`, r`$64$`, r`$73$`, r`$163$`],
    correctAnswer: 0,
    explanation: r`The children's row total is $200 - 110 = 90$, so the missing cell is $90 - 37 = 53$. The value $73$ subtracts $37$ from the adults' total of $110$, the wrong row, and $163$ subtracts $37$ from the grand total without first finding the children's total. The value $64$ is the adults' digital count, a cell already in the table.`,
  },
  [r`In a two-way table, what is the denominator for 'a randomly chosen person is a student AND prefers pizza,' and for 'a randomly chosen person is a student'?`]: {
    question: r`A music school has 150 students: 90 play piano and 60 play violin, and no student plays both. Of these, 27 pianists and 33 violinists are beginners. If one of the 150 students is chosen at random, what is the probability that the student is a pianist AND a beginner?`,
    options: [r`$\frac{3}{10}$`, r`$\frac{9}{20}$`, r`$\frac{3}{5}$`, r`$\frac{9}{50}$`],
    correctAnswer: 3,
    explanation: r`The student is chosen from the whole school, so the denominator is the grand total and the top is the one cell: $\frac{27}{150} = \frac{9}{50}$. The fraction $\frac{3}{10}$ divides by the 90 pianists, which would fit "of the pianists", and $\frac{9}{20}$ divides by the 60 beginners. The fraction $\frac{3}{5}$ is the probability of a pianist, with no beginner condition.`,
  },
  [r`If a probability equals 0, what does that mean? What about probability = 1?`]: {
    question: r`A fair die has faces numbered 1 through 6 and is rolled once. Which of these events has a probability of exactly 1?`,
    options: [r`Rolling a number less than 6`, r`Rolling a number less than 7`, r`Rolling a number greater than 1`, r`Rolling a number greater than 6`],
    correctAnswer: 1,
    explanation: r`A probability of 1 means the event is certain, and every face from 1 through 6 is less than 7. A number greater than 6 can never be rolled, so that event has probability 0, not 1. A number less than 6 fails when a 6 is rolled, and a number greater than 1 fails when a 1 is rolled, so each of those has probability $\frac{5}{6}$.`,
  },
  [r`Two marbles are drawn without replacement. How do you find the probability that both are red?`]: {
    question: r`A drawer holds 4 black socks and 6 white socks. Two socks are taken out at random, one after the other, and the first is not put back. What is the probability that both socks are black?`,
    options: [r`$\frac{4}{25}$`, r`$\frac{3}{25}$`, r`$\frac{2}{15}$`, r`$\frac{8}{45}$`],
    correctAnswer: 2,
    explanation: r`After one black sock is taken, 3 black socks remain out of 9: $\frac{4}{10} \times \frac{3}{9} = \frac{12}{90} = \frac{2}{15}$. The fraction $\frac{4}{25}$ uses $\frac{4}{10}$ twice, as if the first sock were put back. The fraction $\frac{3}{25}$ lowers only the top ($\frac{4}{10} \times \frac{3}{10}$), and $\frac{8}{45}$ lowers only the bottom ($\frac{4}{10} \times \frac{4}{9}$).`,
  },
  [r`A box is chosen at random and then a marble is drawn from it. How do you find the probability of red?`]: {
    question: r`Jar A holds 5 tickets, 2 of them winners. Jar B holds 15 tickets, 9 of them winners. A fair coin flip picks one of the two jars, and then one ticket is drawn at random from that jar. What is the probability that the ticket is a winner?`,
    options: [r`$\frac{11}{20}$`, r`$\frac{6}{25}$`, r`$\frac{1}{5}$`, r`$\frac{1}{2}$`],
    correctAnswer: 3,
    explanation: r`Multiply along each path and add: $\frac{1}{2} \cdot \frac{2}{5} + \frac{1}{2} \cdot \frac{9}{15} = \frac{1}{5} + \frac{3}{10} = \frac{1}{2}$. The fraction $\frac{11}{20}$ pools all 20 tickets, which is wrong because the jars, not the tickets, are equally likely. The fraction $\frac{1}{5}$ counts only the Jar A path, and $\frac{6}{25}$ multiplies the two jars' winning fractions together.`,
  },
  [r`What is a relative frequency?`]: {
    question: r`A store logged 80 purchases: 50 made in the store and 30 made online. Of these, 8 of the in-store purchases and 12 of the online purchases were returned. What is the relative frequency of returns among the online purchases?`,
    options: [r`$0.40$`, r`$0.15$`, r`$0.25$`, r`$0.60$`],
    correctAnswer: 0,
    explanation: r`The total to use is the 30 online purchases, so the relative frequency is $\frac{12}{30} = 0.40$. The value $0.15$ divides the 12 returned online purchases by all 80 purchases, and $0.25$ is the share of all purchases that were returned, $\frac{20}{80}$. The value $0.60$ is the share of the 20 returns that were online, which reverses the question.`,
  },
  [r`How many times as likely is one group to do something as another group?`]: {
    question: r`At a museum, 75 of the 150 weekday visitors and 20 of the 100 weekend visitors bought an audio guide. A weekday visitor was how many times as likely as a weekend visitor to buy an audio guide?`,
    options: [r`$3.75$`, r`$0.4$`, r`$2.5$`, r`$0.3$`],
    correctAnswer: 2,
    explanation: r`Use each group's own total: $\frac{75}{150} = 0.5$ and $\frac{20}{100} = 0.2$, and $0.5 \div 0.2 = 2.5$. The value $3.75$ divides the raw counts, $75 \div 20$, ignoring that the groups are different sizes. The value $0.4$ divides the two rates in the wrong order, and $0.3$ subtracts them instead of dividing.`,
  },
  [r`How many items must be added to reach a target probability?`]: {
    question: r`A playlist has 6 jazz songs and 24 rock songs. How many jazz songs must be added so that a song chosen at random from the playlist is a jazz song with probability $\frac{1}{3}$?`,
    options: [r`$4$`, r`$6$`, r`$12$`, r`$36$`],
    correctAnswer: 1,
    explanation: r`Adding $x$ jazz songs changes both the top and the bottom: $\frac{6 + x}{30 + x} = \frac{1}{3}$ gives $18 + 3x = 30 + x$, so $x = 6$ and the new fraction is $\frac{12}{36}$. The value $4$ leaves the total at 30, solving $\frac{6 + x}{30} = \frac{1}{3}$. The values $12$ and $36$ are the new number of jazz songs and the new total, not the number added.`,
  },
}
