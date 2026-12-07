import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-tables-probability`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A survey counts 40 French students, 30 Spanish students, and 15 taking both. How do you count students taking French or Spanish?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A gym has $58$ members who use the weight room and $45$ members who use the pool. Of these, $21$ members use both. How many members use the weight room or the pool (or both)?`,
        options: [r`$103$`, r`$61$`, r`$82$`, r`$124$`],
        correctAnswer: 2,
        explanation: r`Add the two groups and subtract the overlap once: $58 + 45 - 21 = 82$. $103$ adds without subtracting, so the $21$ members who use both are counted twice. $61$ subtracts the overlap twice, and $124$ adds the overlap instead of subtracting it.`,
      },
      {
        question: r`A club has $60$ members, and every member is on the chess team, the debate team, or both. The chess team has $38$ members and the debate team has $35$. How many members are on both teams?`,
        options: [r`$13$`, r`$73$`, r`$25$`, r`$22$`],
        correctAnswer: 0,
        explanation: r`Adding the teams gives $38 + 35 = 73$, which is $13$ more than the $60$ members, so $13$ people were counted twice and are on both teams. $73$ is the sum with nothing removed. $25$ and $22$ are the members on only chess and only debate.`,
      },
      {
        question: r`Of $90$ tourists on a trip, $52$ visited the museum, $41$ visited the tower, and $18$ visited both. How many of the tourists visited neither place?`,
        options: [r`$75$`, r`$33$`, r`$72$`, r`$15$`],
        correctAnswer: 3,
        explanation: r`Museum or tower: $52 + 41 - 18 = 75$ tourists. Neither: $90 - 75 = 15$. $75$ is the number who visited at least one place, not neither. $33$ subtracts the overlap twice before subtracting from $90$, and $72$ only removes the $18$ who visited both.`,
      },
      {
        question: r`In a neighborhood, $64$ households own a dog or a cat (or both). There are $40$ households that own a dog, and $14$ households own both. How many households own a cat?`,
        options: [r`$24$`, r`$38$`, r`$10$`, r`$50$`],
        correctAnswer: 1,
        explanation: r`Use $\text{dog} + \text{cat} - \text{both} = \text{either}$: $40 + C - 14 = 64$, so $C = 38$. $24$ is $64 - 40$, the households with a cat only, which leaves out the $14$ that have both. $10$ subtracts the overlap again, and $50$ is $64 - 14$.`,
      },
      {
        question: r`At a school, $45\%$ of the students play an instrument, $30\%$ play a sport, and $10\%$ do both. What percent of the students play an instrument or a sport (or both)?`,
        options: [r`$65\%$`, r`$75\%$`, r`$55\%$`, r`$85\%$`],
        correctAnswer: 0,
        explanation: r`Add the two percents and subtract the overlap once: $45 + 30 - 10 = 65$ percent. $75\%$ adds without subtracting, so the students who do both are counted twice. $55\%$ subtracts the overlap twice, and $85\%$ adds it.`,
      },
      {
        question: r`A lot has $80$ cars. Of these, $36$ have a sunroof, $28$ have leather seats, and $14$ have both. If one of the $80$ cars is chosen at random, what is the probability that it has a sunroof or leather seats (or both)?`,
        options: [r`$\frac{4}{5}$`, r`$\frac{9}{20}$`, r`$\frac{5}{8}$`, r`$\frac{7}{40}$`],
        correctAnswer: 2,
        explanation: r`Cars with at least one feature: $36 + 28 - 14 = 50$, so the probability is $\frac{50}{80} = \frac{5}{8}$. $\frac{4}{5}$ uses $36 + 28 = 64$ and double-counts the $14$ cars with both. $\frac{9}{20}$ counts only the sunroof cars, and $\frac{7}{40}$ counts only the cars with both.`,
      },
    ],
  },
  [r`If an outcome has probability 0.15, about how many times would you expect it in 400 trials?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A basketball player makes each free throw with probability $0.7$. In $150$ free throws, about how many should the player be expected to make?`,
        options: [r`$45$`, r`$105$`, r`$214$`, r`$11$`],
        correctAnswer: 1,
        explanation: r`Multiply the probability by the number of trials: $0.7 \times 150 = 105$. $45$ is the expected number of misses, $0.3 \times 150$. $214$ divides $150$ by $0.7$ instead of multiplying, and $11$ uses $0.07$ in place of $0.7$.`,
      },
      {
        question: r`A gardener planted $300$ seeds of one type, and $135$ of them sprouted. Based on these results, what is the estimated probability that a seed of this type sprouts?`,
        options: [r`$0.55$`, r`$0.135$`, r`$0.165$`, r`$0.45$`],
        correctAnswer: 3,
        explanation: r`Divide the successes by the trials: $\frac{135}{300} = 0.45$. $0.55$ is the share that did not sprout, $\frac{165}{300}$. $0.135$ and $0.165$ just move the decimal point in the counts $135$ and $165$ without dividing by $300$.`,
      },
      {
        question: r`A machine makes a flawed part with probability $0.04$. About how many parts must it make for $30$ flawed parts to be expected?`,
        options: [r`$120$`, r`$75$`, r`$1200$`, r`$750$`],
        correctAnswer: 3,
        explanation: r`Expected count $=$ probability $\times$ trials, so $30 = 0.04n$ and $n = \frac{30}{0.04} = 750$. Check: $0.04 \times 750 = 30$. $75$ divides by $0.4$, $120$ multiplies $30$ by $4$, and $1200$ multiplies $30$ by $40$ instead of dividing by the probability.`,
      },
      {
        question: r`A wheel stops on red with probability $\frac{3}{8}$. In $480$ turns of the wheel, about how many times should it be expected to stop on red?`,
        options: [r`$300$`, r`$180$`, r`$1280$`, r`$160$`],
        correctAnswer: 1,
        explanation: r`Multiply: $\frac{3}{8} \times 480 = 3 \times 60 = 180$. $300$ is the expected number of turns that do not stop on red. $1280$ divides $480$ by $\frac{3}{8}$, and $160$ divides $480$ by $3$ and ignores the $8$.`,
      },
      {
        question: r`At a call center, $12\%$ of calls go to voicemail. Out of $250$ calls, about how many should be expected NOT to go to voicemail?`,
        options: [r`$30$`, r`$238$`, r`$220$`, r`$208$`],
        correctAnswer: 2,
        explanation: r`The probability a call does not go to voicemail is $1 - 0.12 = 0.88$, and $0.88 \times 250 = 220$. $30$ is the expected number that do go to voicemail. $238$ subtracts the number $12$ from $250$, and $208$ divides $250$ by $1.2$.`,
      },
      {
        question: r`In a test batch of $150$ heads of lettuce, $18$ were rejected. At the same rate, about how many heads would be expected to be rejected in a batch of $2500$?`,
        options: [r`$300$`, r`$216$`, r`$2200$`, r`$30$`],
        correctAnswer: 0,
        explanation: r`The rate is $\frac{18}{150} = 0.12$, and $0.12 \times 2500 = 300$. $2200$ is the number expected to be accepted, $0.88 \times 2500$. $30$ uses $0.012$ for the rate, and $216$ multiplies $18$ by $12$ without using the new batch size.`,
      },
    ],
  },
  [r`On the SAT, what is the fastest way to find the probability something does NOT happen?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A fair coin is flipped $3$ times. The probability of getting no heads at all is $\frac{1}{8}$. What is the probability of getting at least one head?`,
        options: [r`$\frac{1}{8}$`, r`$\frac{7}{8}$`, r`$\frac{3}{8}$`, r`$\frac{1}{2}$`],
        correctAnswer: 1,
        explanation: r`'At least one head' is everything except 'no heads', so subtract from $1$: $1 - \frac{1}{8} = \frac{7}{8}$. $\frac{1}{8}$ is the probability of no heads itself. $\frac{3}{8}$ is the probability of exactly one head, and $\frac{1}{2}$ is the chance of heads on a single flip.`,
      },
      {
        question: r`The lockers in a hallway are numbered $1$ to $40$, and one locker is picked at random for an inspection. What is the probability that its number does NOT end in $0$ or $5$?`,
        options: [r`$\frac{1}{5}$`, r`$\frac{7}{8}$`, r`$\frac{3}{4}$`, r`$\frac{4}{5}$`],
        correctAnswer: 3,
        explanation: r`Eight numbers from $1$ to $40$ end in $0$ or $5$ ($5, 10, \dots, 40$), so that probability is $\frac{8}{40} = \frac{1}{5}$ and the probability of the opposite is $1 - \frac{1}{5} = \frac{4}{5}$. $\frac{1}{5}$ is the probability that the number DOES end in $0$ or $5$. $\frac{7}{8}$ removes only $5$ numbers, and $\frac{3}{4}$ removes $10$.`,
      },
      {
        question: r`The probability that a train is NOT late on a given day is $0.86$. What is the probability that the train is late that day?`,
        options: [r`$0.14$`, r`$0.24$`, r`$0.86$`, r`$1.14$`],
        correctAnswer: 0,
        explanation: r`Late and not late together have probability $1$, so the probability of late is $1 - 0.86 = 0.14$. $0.24$ is a subtraction slip. $0.86$ repeats the probability of not being late, and $1.14$ cannot be a probability because it is greater than $1$.`,
      },
      {
        question: r`A survey got $200$ responses: $64$ said 'agree', $90$ said 'disagree', and $46$ said 'unsure'. If one response is chosen at random, what is the probability that it is NOT 'disagree'?`,
        options: [r`$\frac{9}{20}$`, r`$\frac{8}{25}$`, r`$\frac{11}{20}$`, r`$\frac{23}{100}$`],
        correctAnswer: 2,
        explanation: r`Count the other outcomes: $64 + 46 = 110$, so the probability is $\frac{110}{200} = \frac{11}{20}$. The same answer comes from $1 - \frac{90}{200}$. $\frac{9}{20}$ is the probability of 'disagree'. $\frac{8}{25}$ counts only 'agree', and $\frac{23}{100}$ counts only 'unsure'.`,
      },
      {
        question: r`In a game, each turn is either a win or a loss. The probability of a win is $4$ times the probability of a loss. What is the probability of a win?`,
        options: [r`$0.2$`, r`$0.75$`, r`$0.8$`, r`$0.25$`],
        correctAnswer: 2,
        explanation: r`The two probabilities add to $1$. If a loss has probability $q$, then $4q + q = 1$, so $q = 0.2$ and a win has probability $1 - 0.2 = 0.8$. $0.2$ is the probability of a loss. $0.25$ and $0.75$ come from splitting $1$ into $4$ parts instead of $5$.`,
      },
      {
        question: r`A raffle has $250$ tickets, and exactly $15$ of them are winning tickets. If one ticket is drawn at random, what is the probability that it is NOT a winning ticket?`,
        options: [r`$0.94$`, r`$0.06$`, r`$0.85$`, r`$0.15$`],
        correctAnswer: 0,
        explanation: r`The probability of a winning ticket is $\frac{15}{250} = 0.06$, so the probability of not winning is $1 - 0.06 = 0.94$. Counting directly gives the same: $\frac{235}{250} = 0.94$. $0.06$ is the probability of winning. $0.15$ and $0.85$ treat the count $15$ as if it were $15$ percent.`,
      },
    ],
  },
  [r`On the SAT, how is conditional probability asked, and what is the key move?`]: {
    kind: 'calc',
    more: [
      {
        question: r`An animal shelter has $45$ dogs and $35$ cats. Of these, $18$ dogs and $21$ cats have been adopted. If an animal is selected at random from the cats, what is the probability that it has been adopted?`,
        options: [r`$\frac{21}{80}$`, r`$\frac{7}{13}$`, r`$\frac{39}{80}$`, r`$\frac{3}{5}$`],
        correctAnswer: 3,
        explanation: r`'From the cats' makes the $35$ cats the denominator: $\frac{21}{35} = \frac{3}{5}$. $\frac{21}{80}$ divides by all $80$ animals. $\frac{7}{13}$ is $\frac{21}{39}$, the share of adopted animals that are cats, and $\frac{39}{80}$ is the share of all animals that were adopted.`,
      },
      {
        question: r`A study had $200$ patients: $120$ got a vaccine and $80$ got a placebo. Later, $30$ of the vaccine patients and $50$ of the placebo patients got sick. If a patient is selected at random from those who got sick, what is the probability that the patient got the vaccine?`,
        options: [r`$\frac{1}{4}$`, r`$\frac{3}{8}$`, r`$\frac{3}{20}$`, r`$\frac{5}{8}$`],
        correctAnswer: 1,
        explanation: r`The group named is the patients who got sick: $30 + 50 = 80$. Of those, $30$ got the vaccine, so the probability is $\frac{30}{80} = \frac{3}{8}$. $\frac{1}{4}$ divides by the $120$ vaccine patients, and $\frac{3}{20}$ divides by all $200$. $\frac{5}{8}$ is the share of sick patients who got the placebo.`,
      },
      {
        question: r`The table shows the results of a driving test for two classes.

| | Passed | Failed | Total |
|---|---|---|---|
| Day class | 54 | 18 | 72 |
| Night class | 36 | 12 | 48 |
| Total | 90 | 30 | 120 |

If a student is selected at random from those who failed, what is the probability that the student was in the night class?`,
        options: [r`$\frac{2}{5}$`, r`$\frac{1}{4}$`, r`$\frac{1}{10}$`, r`$\frac{3}{5}$`],
        correctAnswer: 0,
        explanation: r`The denominator is the $30$ students who failed, and $12$ of them were in the night class: $\frac{12}{30} = \frac{2}{5}$. $\frac{1}{4}$ divides by the $48$ night-class students, and $\frac{1}{10}$ divides by the grand total of $120$. $\frac{3}{5}$ is the share of failing students from the day class.`,
      },
      {
        question: r`A company has $250$ employees: $150$ work in the office and $100$ work remotely. Of these, $45$ office employees and $35$ remote employees have a standing desk. Of the remote employees, what percent have a standing desk?`,
        options: [r`$14\%$`, r`$30\%$`, r`$35\%$`, r`$32\%$`],
        correctAnswer: 2,
        explanation: r`'Of the remote employees' makes $100$ the denominator: $\frac{35}{100} = 35$ percent. $14\%$ divides $35$ by all $250$ employees. $30\%$ is the rate for office employees, $\frac{45}{150}$, and $32\%$ is the share of all employees with a standing desk, $\frac{80}{250}$.`,
      },
      {
        question: r`A school has $96$ club members, and $40$ of them take art. If a student is selected at random from those who take art, the probability that the student is a senior is $\frac{3}{8}$. How many of the art students are seniors?`,
        options: [r`$36$`, r`$15$`, r`$25$`, r`$21$`],
        correctAnswer: 1,
        explanation: r`The probability is out of the $40$ art students, so the number of seniors among them is $\frac{3}{8} \times 40 = 15$. $36$ takes $\frac{3}{8}$ of all $96$ club members. $25$ is the number of art students who are not seniors, and $21$ takes $\frac{3}{8}$ of the $56$ members who do not take art.`,
      },
      {
        question: r`A lot holds $50$ sedans and $40$ trucks. Of these, $15$ sedans and $24$ trucks are electric. If a vehicle is selected at random from those that are NOT electric, what is the probability that it is a sedan?`,
        options: [r`$\frac{7}{10}$`, r`$\frac{7}{18}$`, r`$\frac{5}{13}$`, r`$\frac{35}{51}$`],
        correctAnswer: 3,
        explanation: r`Not electric: $50 - 15 = 35$ sedans and $40 - 24 = 16$ trucks, a group of $51$. The probability is $\frac{35}{51}$. $\frac{7}{10}$ divides the $35$ by the $50$ sedans, and $\frac{7}{18}$ divides by all $90$ vehicles. $\frac{5}{13}$ is $\frac{15}{39}$, which uses the electric vehicles instead.`,
      },
    ],
  },
  [r`How do you complete a missing cell in a two-way table?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A survey of $180$ people found that $75$ own a bike and $105$ do not. Of the $100$ adults surveyed, $38$ own a bike. The rest of the people surveyed are children. How many of the children do NOT own a bike?`,
        options: [r`$37$`, r`$62$`, r`$67$`, r`$43$`],
        correctAnswer: 3,
        explanation: r`Children: $180 - 100 = 80$. Children who own a bike: $75 - 38 = 37$. Children who do not: $80 - 37 = 43$. Check with the other total: adults without a bike are $100 - 38 = 62$, and $62 + 43 = 105$. $37$ is the children who DO own a bike, $62$ is the adults without one, and $67$ subtracts $38$ from $105$.`,
      },
      {
        question: r`The table shows the flowers in a shop. One entry is missing.

| | Red | White | Total |
|---|---|---|---|
| Roses | 28 | ? | 63 |
| Tulips | 19 | 22 | 41 |

How many white roses are in the shop?`,
        options: [r`$91$`, r`$35$`, r`$44$`, r`$57$`],
        correctAnswer: 1,
        explanation: r`The roses row must add up to its total, so the missing cell is $63 - 28 = 35$. $91$ adds $63$ and $28$ instead of subtracting. $44$ subtracts the red tulips from the roses total, and $57$ is the total of the White column, $35 + 22$, not the one cell.`,
      },
      {
        question: r`The table shows a team's season. Some entries are missing.

| | Wins | Losses | Total |
|---|---|---|---|
| Home | 18 | ? | 32 |
| Away | ? | 15 | ? |
| Total | 30 | ? | ? |

How many away games did the team play?`,
        options: [r`$12$`, r`$29$`, r`$27$`, r`$45$`],
        correctAnswer: 2,
        explanation: r`The Wins column gives the away wins: $30 - 18 = 12$. The away row then adds up to $12 + 15 = 27$ games. $12$ is only the away wins. $29$ is the total number of losses, $14 + 15$, and $45$ adds the $30$ total wins to the $15$ away losses.`,
      },
      {
        question: r`A food truck sells tacos, burritos, and bowls. On Friday it sold $240$ meals: $85$ tacos, $97$ burritos, and the rest bowls. On Saturday it sold $310$ meals. Over the two days it sold $150$ bowls in all. How many bowls did it sell on Saturday?`,
        options: [r`$92$`, r`$58$`, r`$128$`, r`$65$`],
        correctAnswer: 0,
        explanation: r`Friday's row gives the Friday bowls: $240 - (85 + 97) = 58$. The bowls total then gives Saturday's bowls: $150 - 58 = 92$. $58$ is the Friday number. $128$ subtracts Friday's tacos and burritos from Saturday's $310$, and $65$ subtracts the $85$ tacos from $150$.`,
      },
      {
        question: r`The table shows the students in two grades. Two entries are missing.

| | Left-handed | Right-handed | Total |
|---|---|---|---|
| Grade 7 | 9 | 61 | 70 |
| Grade 8 | ? | ? | 80 |
| Total | 21 | 129 | 150 |

How many Grade 8 students are right-handed?`,
        options: [r`$12$`, r`$68$`, r`$71$`, r`$59$`],
        correctAnswer: 1,
        explanation: r`Use the Right-handed column: $129 - 61 = 68$. Check with the row: the left-handed Grade 8 students number $21 - 9 = 12$, and $12 + 68 = 80$. $12$ is the left-handed cell. $71$ subtracts $9$ from $80$, and $59$ subtracts the Grade 7 total from $129$.`,
      },
      {
        question: r`A store has $125$ jackets: $70$ are wool and the rest are fleece. In all, $48$ of the jackets are size large, and $27$ of the large jackets are wool. How many of the fleece jackets are NOT size large?`,
        options: [r`$21$`, r`$43$`, r`$28$`, r`$34$`],
        correctAnswer: 3,
        explanation: r`Fleece jackets: $125 - 70 = 55$. Large fleece jackets: $48 - 27 = 21$. Fleece jackets that are not large: $55 - 21 = 34$. $21$ is the number of large fleece jackets. $43$ is the wool jackets that are not large, $70 - 27$, and $28$ subtracts the $27$ from the $55$.`,
      },
    ],
  },
  [r`In a two-way table, what is the denominator for 'a randomly chosen person is a student AND prefers pizza,' and for 'a randomly chosen person is a student'?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A club has $240$ members: $96$ juniors and $144$ seniors. Of these, $30$ juniors and $60$ seniors are volunteers. If one of the $240$ members is chosen at random, what is the probability that the member is a volunteer?`,
        options: [r`$\frac{3}{8}$`, r`$\frac{1}{4}$`, r`$\frac{5}{16}$`, r`$\frac{5}{12}$`],
        correctAnswer: 0,
        explanation: r`Nothing restricts the group, so the denominator is all $240$ members, and the numerator is every volunteer: $\frac{30 + 60}{240} = \frac{90}{240} = \frac{3}{8}$. $\frac{1}{4}$ counts only the senior volunteers. $\frac{5}{16}$ and $\frac{5}{12}$ are the rates inside the junior group and inside the senior group.`,
      },
      {
        question: r`A street has $80$ houses: $50$ have one story and $30$ have two stories. Of these, $20$ one-story houses and $18$ two-story houses have a garage. If one of the $80$ houses is chosen at random, what is the probability that it has two stories AND a garage?`,
        options: [r`$\frac{3}{5}$`, r`$\frac{9}{19}$`, r`$\frac{9}{40}$`, r`$\frac{19}{40}$`],
        correctAnswer: 2,
        explanation: r`The house is chosen from all $80$, so the denominator is $80$, and the 'and' puts the one cell on top: $\frac{18}{80} = \frac{9}{40}$. $\frac{3}{5}$ divides by the $30$ two-story houses, and $\frac{9}{19}$ divides by the $38$ houses with a garage. $\frac{19}{40}$ counts every house with a garage.`,
      },
      {
        question: r`A poll of $300$ voters found that $120$ are under age 40 and that $105$ voted early. Of the voters under age 40, $45$ voted early. Which fraction is the probability that a voter chosen at random from all $300$ is under age 40 AND voted early?`,
        options: [r`$\frac{45}{120}$`, r`$\frac{45}{105}$`, r`$\frac{45}{300}$`, r`$\frac{120}{300}$`],
        correctAnswer: 2,
        explanation: r`The voter is chosen from everyone, so the denominator is the grand total, $300$, and the top is the one cell that is both: $\frac{45}{300}$. $\frac{45}{120}$ would be 'of the voters under age 40', and $\frac{45}{105}$ would be 'of the early voters'. $\frac{120}{300}$ is the probability of being under age 40, with no 'and'.`,
      },
      {
        question: r`A survey covered $500$ people: $200$ live in the city and $300$ live outside it. Of these, $30$ city residents and $90$ people from outside the city ride the bus. What percent of all the people surveyed live outside the city AND ride the bus?`,
        options: [r`$18\%$`, r`$30\%$`, r`$75\%$`, r`$24\%$`],
        correctAnswer: 0,
        explanation: r`'Of all the people surveyed' keeps the denominator at $500$: $\frac{90}{500} = 18$ percent. $30\%$ divides by the $300$ people from outside the city. $75\%$ divides by the $120$ bus riders, and $24\%$ counts every bus rider, $\frac{120}{500}$.`,
      },
      {
        question: r`A survey had $160$ respondents, and $60$ of them were teachers. If one of the $160$ respondents is chosen at random, the probability that the person is a teacher AND prefers mornings is $\frac{3}{20}$. How many teachers prefer mornings?`,
        options: [r`$9$`, r`$15$`, r`$36$`, r`$24$`],
        correctAnswer: 3,
        explanation: r`The probability is out of all $160$ respondents, so the count is $\frac{3}{20} \times 160 = 24$. $9$ takes $\frac{3}{20}$ of only the $60$ teachers, and $15$ takes it of the $100$ people who are not teachers. $36$ is the number of teachers who do not prefer mornings.`,
      },
      {
        question: r`A kennel has $120$ pets: $72$ dogs and $48$ cats. Of these, $30$ dogs and $21$ cats are under one year old. If one of the $120$ pets is chosen at random, what is the probability that it is a dog AND is NOT under one year old?`,
        options: [r`$\frac{7}{12}$`, r`$\frac{7}{20}$`, r`$\frac{3}{5}$`, r`$\frac{14}{23}$`],
        correctAnswer: 1,
        explanation: r`Dogs that are not under one year old: $72 - 30 = 42$. The pet is chosen from all $120$, so the probability is $\frac{42}{120} = \frac{7}{20}$. $\frac{7}{12}$ divides by the $72$ dogs, and $\frac{14}{23}$ divides by the $69$ pets that are not under one year old. $\frac{3}{5}$ is the probability of a dog of any age.`,
      },
    ],
  },
  [r`If a probability equals 0, what does that mean? What about probability = 1?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A kitchen drawer holds only $6$ forks and $4$ spoons. One utensil is taken out at random. Which of these events has a probability of exactly $0$?`,
        options: [r`Taking a utensil that is a knife`, r`Taking a utensil that is a fork`, r`Taking a utensil that is a spoon`, r`Taking a utensil that is not a fork`],
        correctAnswer: 0,
        explanation: r`A probability of $0$ means the event is impossible, and the drawer has no knives, so taking a knife can never happen. Taking a fork has probability $\frac{6}{10}$, and taking a spoon or taking a utensil that is not a fork each has probability $\frac{4}{10}$. All three can happen.`,
      },
      {
        question: r`A student works out the probability of an event and gets $1.2$. What does this result show?`,
        options: [r`The event is certain, since the result is at least 1`, r`The event is likely, since the result is close to 1`, r`The work has an error, since no probability is above 1`, r`The event happens 1.2 times, since results can pass 1`],
        correctAnswer: 2,
        explanation: r`Every probability lies between $0$ and $1$, and $1$ already means the event is certain, so a result of $1.2$ can only come from a mistake in the work. It does not mean 'certain' or 'likely', because those are read from values up to $1$. A probability is not a count of how many times an event happens.`,
      },
    ],
  },
  [r`Two marbles are drawn without replacement. How do you find the probability that both are red?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A crate holds $6$ ripe mangoes and $4$ unripe mangoes. A shopper takes two mangoes at random, one after the other, and keeps both. What is the probability that both mangoes are ripe?`,
        options: [r`$\frac{9}{25}$`, r`$\frac{1}{3}$`, r`$\frac{2}{5}$`, r`$\frac{3}{10}$`],
        correctAnswer: 1,
        explanation: r`After one ripe mango is taken, $5$ ripe remain out of $9$: $\frac{6}{10} \times \frac{5}{9} = \frac{30}{90} = \frac{1}{3}$. $\frac{9}{25}$ uses $\frac{6}{10}$ twice, as if the mango were put back. $\frac{2}{5}$ lowers only the total, and $\frac{3}{10}$ lowers only the ripe count.`,
      },
      {
        question: r`Eight sealed envelopes are on a table, and $3$ of them hold a prize. A player picks two envelopes at random, one after the other, and keeps both. What is the probability that both envelopes hold a prize?`,
        options: [r`$\frac{9}{64}$`, r`$\frac{3}{32}$`, r`$\frac{9}{56}$`, r`$\frac{3}{28}$`],
        correctAnswer: 3,
        explanation: r`The second pick has $2$ prizes left among $7$ envelopes: $\frac{3}{8} \times \frac{2}{7} = \frac{6}{56} = \frac{3}{28}$. $\frac{9}{64}$ uses $\frac{3}{8}$ twice. $\frac{3}{32}$ keeps the total at $8$ on the second pick, and $\frac{9}{56}$ keeps the prize count at $3$.`,
      },
      {
        question: r`A team has $9$ seniors and $6$ juniors. Two different players are chosen at random to be captains. What is the probability that both captains are seniors?`,
        options: [r`$\frac{9}{25}$`, r`$\frac{8}{25}$`, r`$\frac{27}{70}$`, r`$\frac{12}{35}$`],
        correctAnswer: 3,
        explanation: r`Two different players means no replacement: $\frac{9}{15} \times \frac{8}{14} = \frac{72}{210} = \frac{12}{35}$. $\frac{9}{25}$ uses $\frac{9}{15}$ twice. $\frac{8}{25}$ leaves the second total at $15$, and $\frac{27}{70}$ leaves the second senior count at $9$.`,
      },
      {
        question: r`A box holds $9$ light bulbs, and $3$ of them are defective. Two bulbs are taken out at random, one after the other, without replacement. What is the probability that both bulbs work?`,
        options: [r`$\frac{4}{9}$`, r`$\frac{5}{12}$`, r`$\frac{1}{12}$`, r`$\frac{10}{27}$`],
        correctAnswer: 1,
        explanation: r`There are $6$ working bulbs. After one is taken, $5$ of the remaining $8$ work: $\frac{6}{9} \times \frac{5}{8} = \frac{30}{72} = \frac{5}{12}$. $\frac{4}{9}$ uses $\frac{6}{9}$ twice. $\frac{1}{12}$ is the probability that both are defective, and $\frac{10}{27}$ leaves the second total at $9$.`,
      },
      {
        question: r`A tray holds $7$ chocolate cupcakes and $5$ vanilla cupcakes. One cupcake is taken at random and it is chocolate. It is not put back. What is the probability that the next cupcake taken at random is also chocolate?`,
        options: [r`$\frac{7}{12}$`, r`$\frac{7}{11}$`, r`$\frac{6}{11}$`, r`$\frac{1}{2}$`],
        correctAnswer: 2,
        explanation: r`One chocolate cupcake and one cupcake in total are gone, so $6$ chocolate remain out of $11$: $\frac{6}{11}$. $\frac{7}{12}$ is the fraction before anything was taken. $\frac{7}{11}$ lowers only the total, and $\frac{1}{2}$ is $\frac{6}{12}$, which lowers only the chocolate count.`,
      },
      {
        question: r`A hat holds $20$ slips of paper, and $5$ of them are marked with a star. Two slips are drawn at random, one after the other, without replacement. What is the probability that both slips have a star?`,
        options: [r`$\frac{1}{19}$`, r`$\frac{1}{16}$`, r`$\frac{1}{20}$`, r`$\frac{5}{76}$`],
        correctAnswer: 0,
        explanation: r`The second draw has $4$ stars among $19$ slips: $\frac{5}{20} \times \frac{4}{19} = \frac{1}{4} \times \frac{4}{19} = \frac{1}{19}$. $\frac{1}{16}$ uses $\frac{5}{20}$ twice. $\frac{1}{20}$ leaves the second total at $20$, and $\frac{5}{76}$ leaves the second star count at $5$.`,
      },
    ],
  },
  [r`A box is chosen at random and then a marble is drawn from it. How do you find the probability of red?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Team X has $5$ players, $2$ of them left-handed. Team Y has $4$ players, $3$ of them left-handed. A fair coin flip picks one of the two teams, and then one player is picked at random from that team. What is the probability that the player is left-handed?`,
        options: [r`$\frac{5}{9}$`, r`$\frac{23}{40}$`, r`$\frac{3}{10}$`, r`$\frac{23}{20}$`],
        correctAnswer: 1,
        explanation: r`Multiply along each path and add: $\frac{1}{2} \cdot \frac{2}{5} + \frac{1}{2} \cdot \frac{3}{4} = \frac{1}{5} + \frac{3}{8} = \frac{23}{40}$. $\frac{5}{9}$ pools all $9$ players, but the teams, not the players, are equally likely. $\frac{3}{10}$ multiplies the two team fractions, and $\frac{23}{20}$ adds them without the $\frac{1}{2}$ for each team.`,
      },
      {
        question: r`A fair die is rolled. On a $1$ or $2$, a coin is drawn at random from Box 1, which holds $4$ coins, $3$ of them gold. On any other roll, a coin is drawn at random from Box 2, which holds $4$ coins, $1$ of them gold. What is the probability that the coin is gold?`,
        options: [r`$\frac{1}{2}$`, r`$\frac{3}{16}$`, r`$\frac{7}{12}$`, r`$\frac{5}{12}$`],
        correctAnswer: 3,
        explanation: r`Box 1 is used with probability $\frac{1}{3}$ and Box 2 with probability $\frac{2}{3}$: $\frac{1}{3} \cdot \frac{3}{4} + \frac{2}{3} \cdot \frac{1}{4} = \frac{1}{4} + \frac{1}{6} = \frac{5}{12}$. $\frac{1}{2}$ pools the $8$ coins or treats the boxes as equally likely. $\frac{3}{16}$ multiplies the two box fractions, and $\frac{7}{12}$ swaps the chances of the two boxes.`,
      },
      {
        question: r`A factory makes $60\%$ of its parts on Machine 1 and $40\%$ on Machine 2. A part from Machine 1 is defective with probability $0.05$, and a part from Machine 2 is defective with probability $0.10$. What is the probability that a part chosen at random from the factory is defective?`,
        options: [r`$0.07$`, r`$0.15$`, r`$0.075$`, r`$0.005$`],
        correctAnswer: 0,
        explanation: r`Multiply along each path and add: $0.60 \times 0.05 + 0.40 \times 0.10 = 0.03 + 0.04 = 0.07$. $0.15$ adds the two defect rates and ignores how often each machine is used. $0.075$ averages them as if the machines made equal shares, and $0.005$ multiplies the two rates together.`,
      },
      {
        question: r`One of three gift bags is chosen at random, and then one card is pulled at random from it. Bag 1 has $2$ winning cards out of $4$, Bag 2 has $1$ winning card out of $4$, and Bag 3 has $2$ winning cards out of $8$. What is the probability that the card is a winning card?`,
        options: [r`$\frac{5}{16}$`, r`$\frac{1}{32}$`, r`$\frac{1}{3}$`, r`$\frac{1}{4}$`],
        correctAnswer: 2,
        explanation: r`Each bag has probability $\frac{1}{3}$: $\frac{1}{3} \cdot \frac{1}{2} + \frac{1}{3} \cdot \frac{1}{4} + \frac{1}{3} \cdot \frac{1}{4} = \frac{1}{6} + \frac{1}{12} + \frac{1}{12} = \frac{1}{3}$. $\frac{5}{16}$ pools all $16$ cards, but the bags are what is equally likely. $\frac{1}{32}$ multiplies the three fractions, and $\frac{1}{4}$ is the chance inside Bag 2 or Bag 3 alone.`,
      },
      {
        question: r`Urn 1 holds $4$ white balls and $6$ black balls. Urn 2 holds $9$ white balls and $1$ black ball. A fair coin flip picks one urn, and then one ball is drawn at random from it. What is the probability that the ball is black?`,
        options: [r`$\frac{13}{20}$`, r`$\frac{3}{50}$`, r`$\frac{7}{20}$`, r`$\frac{7}{10}$`],
        correctAnswer: 2,
        explanation: r`Multiply along each path and add: $\frac{1}{2} \cdot \frac{6}{10} + \frac{1}{2} \cdot \frac{1}{10} = \frac{6}{20} + \frac{1}{20} = \frac{7}{20}$. $\frac{13}{20}$ is the probability of a white ball. $\frac{3}{50}$ multiplies the two urn fractions, and $\frac{7}{10}$ adds them without the $\frac{1}{2}$ for each urn.`,
      },
      {
        question: r`A fair coin flip picks one of two drawers, and then one coin is taken at random from that drawer. Drawer 1 holds $5$ coins, $3$ of them silver. Drawer 2 holds $10$ coins. The probability that the coin taken is silver is $\frac{1}{2}$. How many of the coins in Drawer 2 are silver?`,
        options: [r`$4$`, r`$5$`, r`$2$`, r`$7$`],
        correctAnswer: 0,
        explanation: r`With $s$ silver coins in Drawer 2: $\frac{1}{2} \cdot \frac{3}{5} + \frac{1}{2} \cdot \frac{s}{10} = \frac{1}{2}$, so $\frac{3}{5} + \frac{s}{10} = 1$ and $s = 4$. Check: $\frac{3}{10} + \frac{4}{20} = \frac{1}{2}$. $5$ makes Drawer 2 half silver and ignores Drawer 1, giving $\frac{11}{20}$. $2$ gives $\frac{2}{5}$ and $7$ gives $\frac{13}{20}$.`,
      },
    ],
  },
  [r`What is a relative frequency?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A thumbtack was tossed $125$ times and landed point up $45$ times. What is the relative frequency of landing point up?`,
        options: [r`$0.64$`, r`$0.45$`, r`$0.56$`, r`$0.36$`],
        correctAnswer: 3,
        explanation: r`Divide the number of times it happened by the number of trials: $\frac{45}{125} = 0.36$. $0.64$ is the relative frequency of NOT landing point up. $0.45$ reads the count $45$ as a percent, and $0.56$ divides $45$ by the $80$ other tosses instead of by all $125$.`,
      },
      {
        question: r`A restaurant filled $200$ orders: $120$ deliveries and $80$ pickups. Of these, $30$ deliveries and $10$ pickups were late. What is the relative frequency of late orders among all $200$ orders?`,
        options: [r`$0.25$`, r`$0.20$`, r`$0.125$`, r`$0.75$`],
        correctAnswer: 1,
        explanation: r`The total to use is all $200$ orders, and $30 + 10 = 40$ were late: $\frac{40}{200} = 0.20$. $0.25$ is the relative frequency among deliveries only, $\frac{30}{120}$, and $0.125$ is the one among pickups only. $0.75$ is the share of late orders that were deliveries.`,
      },
      {
        question: r`An inspector checked $400$ phone cases. The relative frequency of scratched cases was $0.035$. How many of the cases were scratched?`,
        options: [r`$14$`, r`$140$`, r`$35$`, r`$11$`],
        correctAnswer: 0,
        explanation: r`Relative frequency $=$ count $\div$ trials, so the count is $0.035 \times 400 = 14$. $140$ uses $0.35$ in place of $0.035$. $35$ just reads the digits of the decimal, and $11$ comes from dividing $400$ by $35$ instead of multiplying.`,
      },
      {
        question: r`Over $60$ school days, a bus arrived late on $9$ days and on time on the others. What is the relative frequency of on-time arrivals?`,
        options: [r`$\frac{3}{20}$`, r`$\frac{3}{17}$`, r`$\frac{17}{20}$`, r`$\frac{3}{23}$`],
        correctAnswer: 2,
        explanation: r`The bus was on time on $60 - 9 = 51$ days, so the relative frequency is $\frac{51}{60} = \frac{17}{20}$. $\frac{3}{20}$ is the relative frequency of late arrivals. $\frac{3}{17}$ compares late days with on-time days, $\frac{9}{51}$, and $\frac{3}{23}$ divides $9$ by $69$.`,
      },
      {
        question: r`In an experiment, an event happened $12$ times in the first $50$ trials and $48$ times in the next $150$ trials. What is the relative frequency of the event over all of the trials?`,
        options: [r`$0.28$`, r`$0.30$`, r`$0.32$`, r`$0.24$`],
        correctAnswer: 1,
        explanation: r`Total times it happened divided by total trials: $\frac{12 + 48}{50 + 150} = \frac{60}{200} = 0.30$. $0.24$ is the first group alone and $0.32$ is the second group alone. $0.28$ averages those two values, which is wrong because the groups are different sizes.`,
      },
      {
        question: r`In a traffic count, $27$ of the vehicles that passed were trucks, and the relative frequency of trucks was $0.15$. How many vehicles were counted in all?`,
        options: [r`$153$`, r`$405$`, r`$207$`, r`$180$`],
        correctAnswer: 3,
        explanation: r`Relative frequency $=$ count $\div$ total, so $0.15 = \frac{27}{n}$ and $n = \frac{27}{0.15} = 180$. Check: $0.15 \times 180 = 27$. $153$ is the number of vehicles that were not trucks. $405$ multiplies $27$ by $15$, and $207$ adds $27$ to $180$.`,
      },
    ],
  },
  [r`How many times as likely is one group to do something as another group?`]: {
    kind: 'calc',
    more: [
      {
        question: r`At a pool, $90$ of the $150$ members and $30$ of the $200$ guests bought a snack. A member was how many times as likely as a guest to buy a snack?`,
        options: [r`$3$`, r`$0.25$`, r`$0.45$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`Use each group's own total: members $\frac{90}{150} = 0.6$, guests $\frac{30}{200} = 0.15$. Then $0.6 \div 0.15 = 4$. $3$ divides the raw counts, $90 \div 30$, and ignores the group sizes. $0.25$ divides in the wrong order, and $0.45$ subtracts the two fractions instead of dividing.`,
      },
      {
        question: r`A cafe had $80$ morning customers and $180$ evening customers. Tea was ordered by $36$ of the morning customers and $54$ of the evening customers. A morning customer was how many times as likely as an evening customer to order tea?`,
        options: [r`$0.67$`, r`$1.5$`, r`$0.15$`, r`$2.25$`],
        correctAnswer: 1,
        explanation: r`Morning: $\frac{36}{80} = 0.45$. Evening: $\frac{54}{180} = 0.30$. Then $0.45 \div 0.30 = 1.5$. $0.67$ divides the raw counts, $36 \div 54$, or divides the fractions in the wrong order. $0.15$ subtracts the fractions, and $2.25$ divides the two group sizes.`,
      },
      {
        question: r`In a garden test, $24$ of $60$ unwatered plants wilted and $24$ of $120$ watered plants wilted. An unwatered plant was how many times as likely to wilt as a watered plant?`,
        options: [r`$1$`, r`$0.5$`, r`$2$`, r`$0.2$`],
        correctAnswer: 2,
        explanation: r`Unwatered: $\frac{24}{60} = 0.4$. Watered: $\frac{24}{120} = 0.2$. Then $0.4 \div 0.2 = 2$. $1$ compares the raw counts, which are equal, and ignores the group sizes. $0.5$ divides in the wrong order, and $0.2$ subtracts the fractions (it is also just the watered rate).`,
      },
      {
        question: r`At a school, $15$ of the $75$ juniors and $48$ of the $80$ seniors have a driver's license. A junior is what fraction as likely as a senior to have a license?`,
        options: [r`$\frac{1}{3}$`, r`$\frac{5}{16}$`, r`$\frac{2}{5}$`, r`$\frac{3}{1}$`],
        correctAnswer: 0,
        explanation: r`Juniors: $\frac{15}{75} = 0.2$. Seniors: $\frac{48}{80} = 0.6$. Junior compared with senior is $0.2 \div 0.6 = \frac{1}{3}$. $\frac{5}{16}$ divides the raw counts, $15 \div 48$. $\frac{2}{5}$ subtracts the fractions, and $\frac{3}{1}$ divides in the wrong order.`,
      },
      {
        question: r`In Group 1, $40$ of $160$ people chose the early session. Group 2 has $60$ people, and a person in Group 2 was $2$ times as likely as a person in Group 1 to choose the early session. How many people in Group 2 chose the early session?`,
        options: [r`$80$`, r`$30$`, r`$15$`, r`$20$`],
        correctAnswer: 1,
        explanation: r`Group 1's fraction is $\frac{40}{160} = 0.25$, so Group 2's fraction is $2 \times 0.25 = 0.5$, and $0.5 \times 60 = 30$ people. $80$ doubles the count $40$ and ignores the group sizes (it is more than the $60$ people in the group). $15$ uses $0.25$ without doubling, and $20$ halves the count $40$.`,
      },
      {
        question: r`A warehouse checked its orders. On the day shift, $12$ orders had an error and $108$ did not. On the night shift, $18$ orders had an error and $42$ did not. A night-shift order was how many times as likely as a day-shift order to have an error?`,
        options: [r`$1.5$`, r`$0.2$`, r`$0.5$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`First find each shift's total: day $12 + 108 = 120$, night $18 + 42 = 60$. Day: $\frac{12}{120} = 0.1$. Night: $\frac{18}{60} = 0.3$. Then $0.3 \div 0.1 = 3$. $1.5$ divides the raw counts, $18 \div 12$. $0.2$ subtracts the fractions, and $0.5$ divides the two shift totals.`,
      },
    ],
  },
  [r`How many items must be added to reach a target probability?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A bin holds $5$ green tokens and $15$ yellow tokens. How many green tokens must be added so that a token chosen at random from the bin is green with probability $\frac{1}{2}$?`,
        options: [r`$10$`, r`$5$`, r`$15$`, r`$20$`],
        correctAnswer: 0,
        explanation: r`Adding $x$ green tokens changes the top and the total: $\frac{5 + x}{20 + x} = \frac{1}{2}$, so $10 + 2x = 20 + x$ and $x = 10$. Check: $\frac{15}{30} = \frac{1}{2}$. $5$ leaves the total at $20$. $15$ is the new number of green tokens, not the number added, and $20$ gives $\frac{25}{40}$.`,
      },
      {
        question: r`A team has won $12$ of its $20$ games. How many games in a row must it now win, with no losses, to have won $75\%$ of all its games?`,
        options: [r`$3$`, r`$15$`, r`$12$`, r`$8$`],
        correctAnswer: 2,
        explanation: r`Each new win adds to the wins and to the games played: $\frac{12 + x}{20 + x} = \frac{3}{4}$, so $48 + 4x = 60 + 3x$ and $x = 12$. Check: $\frac{24}{32} = 0.75$. $3$ leaves the total at $20$ games, which cannot stay fixed. $15$ is $75\%$ of $20$, and $8$ is the number of losses so far.`,
      },
      {
        question: r`A holding tank has $10$ trout and $30$ bass. How many bass must be taken out so that a fish netted at random from the tank is a trout with probability $\frac{2}{5}$?`,
        options: [r`$25$`, r`$5$`, r`$15$`, r`$20$`],
        correctAnswer: 2,
        explanation: r`Taking out $x$ bass changes only the total: $\frac{10}{40 - x} = \frac{2}{5}$, so $40 - x = 25$ and $x = 15$. Check: $\frac{10}{25} = \frac{2}{5}$. $25$ is the new total, not the number removed. $5$ gives $\frac{10}{35}$ and $20$ gives $\frac{10}{20}$.`,
      },
      {
        question: r`A shelf has $6$ novels and $4$ cookbooks. How many cookbooks must be put on the shelf so that a book picked at random from it is a novel with probability $\frac{1}{4}$?`,
        options: [r`$14$`, r`$18$`, r`$24$`, r`$8$`],
        correctAnswer: 0,
        explanation: r`The number of novels stays at $6$ while the total grows: $\frac{6}{10 + x} = \frac{1}{4}$, so $10 + x = 24$ and $x = 14$. $18$ is the new number of cookbooks and $24$ is the new total, not the number added. $8$ gives $\frac{6}{18} = \frac{1}{3}$.`,
      },
      {
        question: r`A class has $40$ students, and $12$ of them are in the band. No one leaves the class. How many new students, all in the band, must join the class so that $50\%$ of the class is in the band?`,
        options: [r`$8$`, r`$20$`, r`$28$`, r`$16$`],
        correctAnswer: 3,
        explanation: r`New band students raise both numbers: $\frac{12 + x}{40 + x} = \frac{1}{2}$, so $24 + 2x = 40 + x$ and $x = 16$. Check: $\frac{28}{56} = \frac{1}{2}$. $8$ leaves the class size at $40$. $20$ is half of the old class size, and $28$ is the new number of band students, not the number who join.`,
      },
      {
        question: r`A plate holds $4$ almond cookies and $16$ oat cookies. How many almond cookies must be added so that a cookie chosen at random from the plate is an almond cookie with probability $\frac{3}{5}$?`,
        options: [r`$8$`, r`$20$`, r`$24$`, r`$40$`],
        correctAnswer: 1,
        explanation: r`Write the new fraction with $x$ in both places: $\frac{4 + x}{20 + x} = \frac{3}{5}$, so $20 + 5x = 60 + 3x$ and $x = 20$. Check: $\frac{24}{40} = \frac{3}{5}$. $8$ leaves the total at $20$. $24$ is the new number of almond cookies and $40$ is the new total, not the number added.`,
      },
    ],
  },
}
