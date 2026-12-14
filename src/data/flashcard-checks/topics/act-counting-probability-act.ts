import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-counting-probability-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`A locker code is 2 letters from A through E (repeats allowed) followed by 2 different digits. How many codes are possible, and how do you count them?`]: {
    question: r`A lock opens when 3 numbers are entered in order. Each number is from 1 to 20, and no number may be used twice. How many different number sequences are possible?`,
    options: [r`57`, r`8,000`, r`6,840`, r`1,140`],
    correctAnswer: 2,
    explanation: r`Fill three slots, dropping one choice each time because no number repeats: $20 \times 19 \times 18 = 6{,}840$. 8,000 is $20^3$, which lets numbers repeat, and 57 adds the slots instead of multiplying. 1,140 divides by 6 as if the order of the numbers did not matter.`,
  },
  [r`Five runners are assigned to 5 lanes, and Maya must take one of the two outside lanes. How many lineups are possible, and which slot do you fill first?`]: {
    question: r`Seven different books are placed in a row on a shelf, and the dictionary, one of the seven, must be in the middle position. In how many orders can the books be placed?`,
    options: [r`720`, r`5,040`, r`120`, r`1,440`],
    correctAnswer: 0,
    explanation: r`Fill the restricted slot first: the dictionary has 1 place. The other 6 books fill the remaining 6 places in $6! = 720$ ways. 5,040 is $7!$, which ignores the rule, and 120 is $5!$, which leaves out one book. 1,440 doubles the count as if the dictionary had 2 allowed places.`,
  },
  [r`How many 3-digit codes that use the digits 1 through 5, with repeats allowed, have at least one repeated digit?`]: {
    question: r`A 3-digit code uses the digits 1 through 6, and digits may repeat. How many of the possible codes include at least one even digit?`,
    options: [r`27`, r`81`, r`216`, r`189`],
    correctAnswer: 3,
    explanation: r`Count the opposite. All codes: $6^3 = 216$. Codes with no even digit use only 1, 3 and 5: $3^3 = 27$. At least one even digit: $216 - 27 = 189$. 216 is every code and 27 is the codes with none, and 81 counts only the codes with exactly one even digit.`,
  },
  [r`Choosing a president and a treasurer from a club, or choosing a 2-person committee from it: which is a permutation, which is a combination, and what test decides?`]: {
    question: r`Ten runners finish a race. In the first case, any 3 of them advance to the final, all on equal terms. In the second case, the top 3 receive gold, silver and bronze medals. Which statement is correct?`,
    options: [
      r`The first is a permutation; the second is a combination`,
      r`The first is a combination; the second is a permutation`,
      r`Both are permutations, since runners finish in order`,
      r`Both are combinations, since 3 of 10 are chosen`,
    ],
    correctAnswer: 1,
    explanation: r`Swap two of the chosen runners. In the first case the same 3 still advance, so the result is unchanged and it is a combination. In the second case swapping gold and silver gives a different result, so it is a permutation. The finishing order of the race does not make the first case ordered, and choosing 3 of 10 does not make the medal case a combination.`,
  },
  [r`A coach picks 3 of 10 players to carry equipment. How many groups are possible, and why is the answer not $10 \times 9 \times 8$?`]: {
    question: r`A pizza shop offers 7 different toppings. How many different pizzas can be made with exactly 3 different toppings?`,
    options: [r`210`, r`35`, r`70`, r`343`],
    correctAnswer: 1,
    explanation: r`A pizza's toppings have no order. Ordered picks: $7 \times 6 \times 5 = 210$, and each set of 3 toppings was counted $3! = 6$ times, so $210 \div 6 = 35$. 210 keeps the order, 70 divides by 3 instead of by $3!$, and 343 is $7^3$, which allows the same topping twice.`,
  },
  [r`A panel needs 2 of 4 teachers and 3 of 6 students. How many panels are possible?`]: {
    question: r`A track coach will choose 3 of 7 sprinters and 1 of 4 distance runners for a relay team; the running order is set later. How many different teams are possible?`,
    options: [r`39`, r`330`, r`840`, r`140`],
    correctAnswer: 3,
    explanation: r`Sprinters: $\frac{7 \times 6 \times 5}{6} = 35$ groups. Distance runners: 4 choices. The team needs both, so multiply: $35 \times 4 = 140$. 39 adds the counts, 840 keeps the order of the sprinters ($210 \times 4$), and 330 chooses any 4 of the 11 runners without keeping 3 and 1.`,
  },
  [r`A jar holds 6 red, 9 blue, and 5 yellow chips. One chip is drawn at random. What is the probability that it is not blue, and what rule gives a shortcut?`]: {
    question: r`One letter is chosen at random from the 11 letters of the word MISSISSIPPI. What is the probability that the chosen letter is not an S?`,
    options: [r`$\frac{7}{11}$`, r`$\frac{4}{11}$`, r`$\frac{4}{7}$`, r`$\frac{3}{4}$`],
    correctAnswer: 0,
    explanation: r`The word has 4 S's among its 11 letters, so $P(\text{not S}) = 1 - \frac{4}{11} = \frac{7}{11}$. $\frac{4}{11}$ is the probability of an S itself, and $\frac{4}{7}$ compares the S's with the other letters instead of with all 11. $\frac{3}{4}$ counts the 4 different letters M, I, S and P as if they were equally likely.`,
  },
  [r`Two fair dice are rolled. What is the probability that the sum is 5, and what counting mistake must you avoid?`]: {
    question: r`A pair of standard dice is tossed together. How likely is it that one of the numbers showing is exactly 2 more than the other?`,
    options: [r`$\frac{1}{9}$`, r`$\frac{1}{6}$`, r`$\frac{2}{9}$`, r`$\frac{4}{9}$`],
    correctAnswer: 2,
    explanation: r`The 36 outcomes are ordered pairs. A difference of 2 comes from (1,3), (2,4), (3,5), (4,6) and the four reversed pairs, 8 outcomes, so $\frac{8}{36} = \frac{2}{9}$. $\frac{1}{9}$ forgets the reversed pairs, and $\frac{4}{9}$ doubles the 8 outcomes again. $\frac{1}{6}$ treats the six possible differences, 0 to 5, as equally likely.`,
  },
  [r`An integer from 1 to 20 is chosen at random. What is the probability that it is a multiple of 2 or a multiple of 5?`]: {
    question: r`A standard deck has 52 cards. Of these, 13 are hearts, 12 are face cards, and 3 are both hearts and face cards. One card is drawn at random. What is the probability that it is a heart or a face card?`,
    options: [r`$\frac{11}{26}$`, r`$\frac{25}{52}$`, r`$\frac{19}{52}$`, r`$\frac{3}{52}$`],
    correctAnswer: 0,
    explanation: r`Add, then subtract the overlap: $\frac{13 + 12 - 3}{52} = \frac{22}{52} = \frac{11}{26}$. $\frac{25}{52}$ skips the subtraction and counts the 3 heart face cards twice, and $\frac{19}{52}$ subtracts them twice. $\frac{3}{52}$ is the probability of a heart and a face card.`,
  },
  [r`A bag holds 3 green and 7 white tiles, and two tiles are drawn. What is the probability that both are green with replacement, and without replacement?`]: {
    question: r`Ten cards are numbered 1 through 10. Two cards are drawn at random without replacement. What is the probability that both cards show even numbers?`,
    options: [r`$\frac{1}{4}$`, r`$\frac{4}{9}$`, r`$\frac{2}{9}$`, r`$\frac{1}{2}$`],
    correctAnswer: 2,
    explanation: r`First card even: $\frac{5}{10}$. Then 4 even cards remain among 9: $\frac{4}{9}$. Multiply: $\frac{20}{90} = \frac{2}{9}$. $\frac{1}{4}$ treats the first card as put back, and $\frac{1}{2}$ and $\frac{4}{9}$ are each the probability of only one of the two draws.`,
  },
  [r`Two tiles are drawn without replacement from a bag of 3 green and 7 white tiles. What is the probability that exactly one is green?`]: {
    question: r`A fair coin is flipped 3 times. What is the probability of getting exactly 2 heads?`,
    options: [r`$\frac{1}{8}$`, r`$\frac{3}{8}$`, r`$\frac{2}{3}$`, r`$\frac{1}{4}$`],
    correctAnswer: 1,
    explanation: r`Exactly 2 heads can happen in 3 orders (HHT, HTH, THH), and each has probability $\frac{1}{8}$, so add the cases: $\frac{3}{8}$. $\frac{1}{8}$ counts only one order. $\frac{1}{4}$ treats 0, 1, 2 and 3 heads as equally likely, and $\frac{2}{3}$ compares 2 heads to 3 flips.`,
  },
  [r`A player makes 80% of their free throws, and the shots are independent. What is the probability that the player makes at least one of 3 shots?`]: {
    question: r`A building has 2 smoke detectors. Each one fails to work 5% of the time, independently of the other. What is the probability that at least one detector works?`,
    options: [r`0.9025`, r`0.95`, r`0.0975`, r`0.9975`],
    correctAnswer: 3,
    explanation: r`Use 1 minus none: both fail with probability $0.05 \times 0.05 = 0.0025$, so at least one works with probability $1 - 0.0025 = 0.9975$. 0.9025 is the probability that both work, and 0.95 is for one detector alone. 0.0975 is the probability that at least one fails.`,
  },
  [r`In a two-way table, 48 students ride the bus, 18 of them are in Grade 10, and Grade 10 has 50 students. A bus rider is chosen at random. What is the probability that the student is in Grade 10?`]: {
    question: r`The table shows the main device used by 120 survey respondents.

| | Phone | Tablet | Total |
|---|---|---|---|
| Under 30 | 42 | 18 | 60 |
| 30 or older | 28 | 32 | 60 |
| Total | 70 | 50 | 120 |

A respondent who mainly uses a tablet is chosen at random. What is the probability that the respondent is under 30?`,
    options: [r`$\frac{3}{10}$`, r`$\frac{3}{20}$`, r`$\frac{5}{12}$`, r`$\frac{9}{25}$`],
    correctAnswer: 3,
    explanation: r`The condition "mainly uses a tablet" makes the denominator the 50 tablet users, and 18 of them are under 30: $\frac{18}{50} = \frac{9}{25}$. $\frac{3}{10} = \frac{18}{60}$ reverses the condition, and $\frac{3}{20} = \frac{18}{120}$ divides by everyone. $\frac{5}{12}$ is the share of all respondents who use a tablet.`,
  },
  [r`At a clinic, 40% of the patients are children; 50% of the children and 25% of the adults got a flu shot. A patient who got a shot is chosen at random. What is the probability that the patient is a child?`]: {
    question: r`A condition affects 10% of a population. A test is positive for 90% of the people who have the condition and for 20% of the people who do not. A person who tests positive is chosen at random. What is the probability that the person has the condition?`,
    options: [r`$\frac{9}{10}$`, r`$\frac{1}{3}$`, r`$\frac{9}{100}$`, r`$\frac{27}{100}$`],
    correctAnswer: 1,
    explanation: r`Build a table from 100 people: 10 have the condition and 9 of them test positive; 90 do not and $0.2 \times 90 = 18$ of them test positive. Of the 27 positives, 9 have the condition: $\frac{9}{27} = \frac{1}{3}$. $\frac{9}{10}$ is the reverse question, $\frac{9}{100}$ divides by everyone, and $\frac{27}{100}$ is the share who test positive.`,
  },
  [r`A team scores 0, 1, 2 or 3 goals with probabilities 0.2, 0.4, $p$ and 0.1. What is the expected number of goals?`]: {
    question: r`A carnival game costs 3 dollars to play. A player wins 20 dollars with probability $\frac{1}{10}$, wins 5 dollars with probability $\frac{1}{5}$, and otherwise wins nothing. What is the expected net gain per game?`,
    options: [r`3 dollars`, r`$-1$ dollar`, r`0 dollars`, r`$-2$ dollars`],
    correctAnswer: 2,
    explanation: r`Expected winnings: $20 \times \frac{1}{10} + 5 \times \frac{1}{5} = 2 + 1 = 3$ dollars. Subtract the cost: $3 - 3 = 0$ dollars. 3 dollars forgets the cost, $-1$ dollar counts only the 20-dollar prize, and $-2$ dollars counts only the 5-dollar prize.`,
  },
  [r`A circular target has a radius of 10 inches and a bullseye of radius 2 inches with the same center. What is the probability that a dart landing at a random point on the target hits the bullseye?`]: {
    question: r`A circle with a 3-inch radius is painted on a square tile that measures 12 inches on each side. A coin dropped on the tile comes to rest at a random spot. What is the chance that it rests inside the circle?`,
    options: [r`$\frac{\pi}{16}$`, r`$\frac{1}{4}$`, r`$\frac{\pi}{4}$`, r`$\frac{1}{16}$`],
    correctAnswer: 0,
    explanation: r`Compare areas: the circle is $\pi(3)^2 = 9\pi$ and the board is $12^2 = 144$, so the probability is $\frac{9\pi}{144} = \frac{\pi}{16}$. $\frac{1}{4}$ compares the radius 3 with the side 12, and $\frac{\pi}{4}$ uses the diameter 6 as the radius. $\frac{1}{16}$ drops the $\pi$ from the circle's area.`,
  },
}
