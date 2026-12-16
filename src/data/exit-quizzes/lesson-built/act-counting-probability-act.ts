/**
 * Exit-quiz pool for the ACT Counting & Probability lesson (counting principle,
 * permutations and combinations, probability rules, independent and dependent events,
 * two-way tables and conditional probability, expected value, geometric probability,
 * Venn diagrams), written from the 3-part lesson and tagged by exam-yield tier
 * (see ../lesson-built.ts).
 */
import { makeLessonExitQuiz, type LessonExitItem } from '../lesson-built'

export const EXIT_POOL: LessonExitItem[] = [
  // ───────────────────────── Part 1 — Counting: Slots, Permutations & Combinations ─────────────────────────
  {
    question: `A café's breakfast combo includes 1 of 4 drinks, 1 of 6 pastries, and 1 of 5 fruits. How many different breakfast combos are possible?`,
    options: [`15`, `24`, `64`, `120`],
    correctAnswer: 3,
    explanation: `Each choice is a separate step, so multiply: $4 \\times 6 \\times 5 = 120$. Adding the choices gives 15, which counts single items rather than full combos, and 24 leaves out the fruit. The value 64 is $4^3$, which treats every step as having 4 options.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A control panel has 7 switches, and each switch can be set to either on or off. How many different settings of the 7 switches are possible?`,
    options: [`14`, `49`, `128`, `5,040`],
    correctAnswer: 2,
    explanation: `Each switch is a 2-way choice, so there are $2^7 = 128$ settings. The value 14 is $2 \\times 7$, which multiplies by the number of switches instead of multiplying 2 by itself once per switch, and 49 is $7^2$. The value 5,040 is $7!$, which arranges 7 different objects in a row, but the switches stay in place and each one only chooses between two states.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `In which of the following situations does the order of the selection matter?`,
    options: [`Assigning 3 of 12 volunteers to 3 different shifts`, `Selecting 3 of 15 students to attend a conference`, `Choosing 5 of 20 photos to mail in one envelope`, `Picking 6 of 30 players for a practice squad`],
    correctAnswer: 0,
    explanation: `The shifts are different positions, so swapping two of the chosen volunteers gives a different schedule, which makes it a permutation. A group of conference attendees, a set of photos in an envelope, and a practice squad are the same no matter what order the members were picked in, so those are combinations.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `In a league of 10 teams, each team plays every other team exactly once. How many games are played in all?`,
    options: [`45`, `20`, `90`, `100`],
    correctAnswer: 0,
    explanation: `Each game is an unordered pair of teams, so the count is $C(10, 2) = \\frac{10 \\times 9}{2} = 45$. The value 90 is $10 \\times 9$, which counts each game twice, once from each team's schedule. The value 100 is $10^2$, which includes teams playing themselves, and 20 is $10 \\times 2$.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `In how many different orders can 4 different trophies be arranged in a row on a shelf?`,
    options: [`10`, `16`, `24`, `256`],
    correctAnswer: 2,
    explanation: `Fill the 4 positions one at a time: $4 \\times 3 \\times 2 \\times 1 = 24$. 256 is $4^4$, which lets the same trophy fill every position, and 16 is $4 \\times 4$. 10 adds $4 + 3 + 2 + 1$ instead of multiplying.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A student ID consists of 1 letter followed by 3 digits. Any of the 26 letters may be used, and the 3 digits must all be different from one another. How many different IDs are possible?`,
    options: [`746`, `16,848`, `18,720`, `26,000`],
    correctAnswer: 2,
    explanation: `Fill the slots: $26 \\times 10 \\times 9 \\times 8 = 18{,}720$, with one fewer digit choice in each later slot. The value 26,000 lets the digits repeat, and 16,848 also bars 0 from the first digit, a rule for whole numbers that an ID code does not follow. Adding 26 and 720 gives 746, which treats the letter and the digits as separate cases instead of steps.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Six friends line up in a row for a photo. Lee must stand at one of the two ends of the row. In how many different orders can the six friends line up?`,
    options: [`120`, `240`, `600`, `720`],
    correctAnswer: 1,
    explanation: `Place Lee first: with Lee at the left end, the other 5 friends can be arranged in $5! = 120$ ways, and the same is true with Lee at the right end. These are separate cases, so add them: $120 + 120 = 240$. The value 120 counts only one end, 720 ignores the restriction, and 600 is $720 - 120$, the orders in which Lee is not at the left end.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A 9-member robotics team will choose a captain, a co-captain, and a manager, and no member may fill two roles. In how many different ways can the three roles be filled?`,
    options: [`24`, `84`, `72`, `504`],
    correctAnswer: 3,
    explanation: `The roles are different, so order matters: $9 \\times 8 \\times 7 = 504$. The value 84 is $C(9, 3)$, which counts groups of 3 with no roles. The value 72 is $9 \\times 8$, which fills only two of the three roles, and 24 adds $9 + 8 + 7$ instead of multiplying.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A teacher will choose 4 of her 8 students to represent the class at a meeting, and all 4 representatives have the same role. How many different groups of 4 are possible?`,
    options: [`70`, `280`, `420`, `1,680`],
    correctAnswer: 0,
    explanation: `Order does not matter, so divide the ordered count by the $4! = 24$ orders of each group: $\\frac{8 \\times 7 \\times 6 \\times 5}{24} = \\frac{1680}{24} = 70$. The value 1,680 is the ordered count, which would fit 4 different roles, and 420 and 280 divide it by only 4 or by $3! = 6$ instead of by $4! = 24$.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A debate team will send 2 of its 5 juniors and 3 of its 6 seniors to a tournament. How many different groups of 5 students can the team send?`,
    options: [`30`, `200`, `462`, `2,400`],
    correctAnswer: 1,
    explanation: `Juniors: $\\frac{5 \\times 4}{2} = 10$ pairs. Seniors: $\\frac{6 \\times 5 \\times 4}{6} = 20$ groups of 3. Multiply: $10 \\times 20 = 200$. 30 adds the two counts instead of multiplying, and 2,400 treats order as important ($20 \\times 120$). 462 chooses any 5 of the 11 students without keeping 2 juniors and 3 seniors.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A 3-character code is made from the letters A, B, C, D, E, and F, and letters may repeat. How many such codes contain at least one repeated letter?`,
    options: [`96`, `90`, `120`, `216`],
    correctAnswer: 0,
    explanation: `Count the complement: all codes, $6^3 = 216$, minus codes with three different letters, $6 \\times 5 \\times 4 = 120$, leaves 96. The value 216 is every code, and 120 is the codes with no repeats, the opposite of what was asked. The value 90 counts codes with exactly one pair but misses the 6 codes such as AAA that use one letter three times.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `How many odd whole numbers from 1,000 through 9,999 have four different digits?`,
    options: [`4,536`, `4,500`, `2,520`, `2,240`],
    correctAnswer: 3,
    explanation: `Fill the restricted slots first. The last digit must be odd: 5 choices. The first digit cannot be 0 or the last digit: 8 choices. The two middle digits then have 8 and 7 choices. Total: $5 \\times 8 \\times 8 \\times 7 = 2{,}240$. 2,520 gives the first digit 9 choices, forgetting that the last digit is already used. 4,536 counts every number with different digits, odd or even, and 4,500 counts every odd number, with or without repeated digits.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A committee of 3 people will be chosen from 5 teachers and 4 parents. How many of the possible committees include at least one parent?`,
    options: [`10`, `40`, `74`, `84`],
    correctAnswer: 2,
    explanation: `Count the opposite. All committees: $\\frac{9 \\times 8 \\times 7}{6} = 84$. Committees with no parent (all teachers): $\\frac{5 \\times 4 \\times 3}{6} = 10$. At least one parent: $84 - 10 = 74$. 84 counts every committee and 10 counts the committees with no parent. 40 counts only the committees with exactly one parent ($4 \\times 10$).`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A lock code consists of 3 different digits chosen from 1 through 9, and the digits must appear in increasing order from left to right (for example, 2-5-8). How many codes are possible?`,
    options: [`84`, `168`, `504`, `729`],
    correctAnswer: 0,
    explanation: `Any set of 3 different digits can be put in increasing order in exactly one way, so the number of codes equals the number of unordered sets of 3 digits: $\\frac{9 \\times 8 \\times 7}{6} = 84$. 504 counts every order of the 3 digits, and 168 divides 504 by 3 instead of by $3! = 6$. 729 also allows repeated digits.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  // ───────────────────────── Part 2 — Probability: Not, Or, and And ─────────────────────────
  {
    question: `A drawer holds 9 black socks, 3 gray socks, and 8 white socks. One sock is taken at random. What is the probability that it is NOT gray?`,
    options: [`$\\frac{3}{20}$`, `$\\frac{3}{17}$`, `$\\frac{9}{20}$`, `$\\frac{17}{20}$`],
    correctAnswer: 3,
    explanation: `There are 20 socks and 17 are not gray, so the probability is $\\frac{17}{20}$, which is also $1 - \\frac{3}{20}$. The value $\\frac{3}{20}$ is the probability of gray itself, and $\\frac{9}{20}$ is the probability of black only. The value $\\frac{3}{17}$ compares gray socks to non-gray socks instead of to all socks.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `A spinner is divided into 5 equal sections, 2 of which are red. The spinner is spun once, and a fair coin is flipped once. What is the probability that the spinner lands on red and the coin lands heads?`,
    options: [`$\\frac{1}{5}$`, `$\\frac{2}{5}$`, `$\\frac{7}{10}$`, `$\\frac{9}{10}$`],
    correctAnswer: 0,
    explanation: `The spin and the flip are independent, so multiply: $\\frac{2}{5} \\times \\frac{1}{2} = \\frac{1}{5}$. Adding the two probabilities gives $\\frac{9}{10}$, and $\\frac{7}{10} = \\frac{2}{5} + \\frac{1}{2} - \\frac{1}{5}$ is the probability of red or heads, not red and heads. The value $\\frac{2}{5}$ ignores the coin entirely.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A fair six-sided die is rolled once. What is the probability that the number rolled is greater than 4?`,
    options: [`$\\frac{1}{6}$`, `$\\frac{1}{3}$`, `$\\frac{1}{2}$`, `$\\frac{2}{3}$`],
    correctAnswer: 1,
    explanation: `Two of the six faces (5 and 6) are greater than 4, so the probability is $\\frac{2}{6} = \\frac{1}{3}$. $\\frac{1}{2}$ includes the 4, which is not greater than 4. $\\frac{2}{3}$ is the probability of rolling 4 or less, and $\\frac{1}{6}$ counts only one face.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `A math club has 14 sophomores, 6 juniors, and 10 seniors. One member is chosen at random. What is the probability that the member is a junior?`,
    options: [`$\\frac{4}{5}$`, `$\\frac{1}{4}$`, `$\\frac{1}{5}$`, `$\\frac{1}{6}$`],
    correctAnswer: 2,
    explanation: `There are $14 + 6 + 10 = 30$ members and 6 are juniors: $\\frac{6}{30} = \\frac{1}{5}$. $\\frac{1}{4}$ divides by the 24 members who are not juniors, and $\\frac{4}{5}$ is the probability of not choosing a junior. $\\frac{1}{6}$ uses the 6 as the denominator.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `At a high school, the probability that a randomly chosen student plays soccer is 0.45, the probability that the student is in the band is 0.30, and the probability that the student does both is 0.12. What is the probability that a randomly chosen student does neither?`,
    options: [`0.25`, `0.37`, `0.55`, `0.63`],
    correctAnswer: 1,
    explanation: `By the addition rule, $P(\\text{soccer or band}) = 0.45 + 0.30 - 0.12 = 0.63$, so $P(\\text{neither}) = 1 - 0.63 = 0.37$. The value 0.63 answers "soccer or band," the opposite of what was asked. Forgetting to subtract the overlap gives $1 - 0.75 = 0.25$, and 0.55 is only the probability of not playing soccer.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `A box contains 10 batteries, 4 of which are dead. Two batteries are taken at random, one after the other, without replacement. What is the probability that the first battery is dead and the second is good?`,
    options: [`$\\frac{6}{25}$`, `$\\frac{4}{15}$`, `$\\frac{8}{15}$`, `$\\frac{2}{3}$`],
    correctAnswer: 1,
    explanation: `The first battery is dead with probability $\\frac{4}{10}$; then 6 good batteries remain among 9, so $\\frac{4}{10} \\times \\frac{6}{9} = \\frac{24}{90} = \\frac{4}{15}$. The value $\\frac{6}{25} = \\frac{4}{10} \\times \\frac{6}{10}$ treats the first battery as if it were put back. The value $\\frac{8}{15}$ counts both orders (dead then good, or good then dead), and $\\frac{2}{3}$ is the second draw's probability alone.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Two fair six-sided dice are rolled. What is the probability that the sum of the two numbers rolled is 8?`,
    options: [`$\\frac{1}{12}$`, `$\\frac{1}{11}$`, `$\\frac{5}{36}$`, `$\\frac{1}{6}$`],
    correctAnswer: 2,
    explanation: `There are $6 \\times 6 = 36$ equally likely outcomes, and 5 of them sum to 8: (2, 6), (3, 5), (4, 4), (5, 3), and (6, 2), so the probability is $\\frac{5}{36}$. Counting unordered pairs gives only 3 outcomes and $\\frac{3}{36} = \\frac{1}{12}$, but (2, 6) and (6, 2) are different rolls. The value $\\frac{1}{11}$ treats the 11 possible sums as equally likely, and $\\frac{1}{6} = \\frac{6}{36}$ counts (4, 4) twice.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Of the 30 students in a class, 17 take Spanish, 11 take art, and 4 take both. How many of the students take neither Spanish nor art?`,
    options: [`2`, `6`, `10`, `24`],
    correctAnswer: 1,
    explanation: `Spanish or art: $17 + 11 - 4 = 24$ students, so $30 - 24 = 6$ take neither. 2 comes from $30 - 28$, which counts the 4 students in both classes twice. 24 is the number who take at least one of the classes, and 10 subtracts the overlap twice.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A bag holds 4 red marbles and 6 blue marbles. A marble is drawn at random, its color is recorded, and it is returned to the bag. Then a second marble is drawn. What is the probability that the first marble is red and the second is blue?`,
    options: [`$\\frac{3}{5}$`, `$\\frac{12}{25}$`, `$\\frac{4}{15}$`, `$\\frac{6}{25}$`],
    correctAnswer: 3,
    explanation: `The marble goes back, so the draws are independent and the bag still holds 10 marbles: $\\frac{4}{10} \\times \\frac{6}{10} = \\frac{24}{100} = \\frac{6}{25}$. $\\frac{4}{15}$ uses $\\frac{6}{9}$ for the second draw, as if the first marble stayed out. $\\frac{12}{25}$ counts both orders (red then blue, and blue then red), and $\\frac{3}{5}$ is the probability of blue on a single draw.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `An integer from 1 to 60, inclusive, is chosen at random. What is the probability that it is a multiple of 4 or a multiple of 10?`,
    options: [`$\\frac{1}{20}$`, `$\\frac{1}{4}$`, `$\\frac{3}{10}$`, `$\\frac{7}{20}$`],
    correctAnswer: 2,
    explanation: `There are 15 multiples of 4 and 6 multiples of 10, and 3 numbers (20, 40, 60) are multiples of both, so $15 + 6 - 3 = 18$ numbers qualify and the probability is $\\frac{18}{60} = \\frac{3}{10}$. Skipping the overlap gives $\\frac{21}{60} = \\frac{7}{20}$. The value $\\frac{1}{4} = \\frac{15}{60}$ subtracts the overlap twice (it also equals the multiples of 4 alone), and $\\frac{1}{20}$ counts only the numbers in both groups.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A quiz has 3 multiple-choice questions, each with 4 answer choices, exactly one of which is correct. A student guesses randomly on all 3 questions, and the guesses are independent. What is the probability that the student answers at least one question correctly?`,
    options: [`$\\frac{1}{64}$`, `$\\frac{27}{64}$`, `$\\frac{37}{64}$`, `$\\frac{3}{4}$`],
    correctAnswer: 2,
    explanation: `Use the complement: the student misses all 3 with probability $\\left(\\frac{3}{4}\\right)^3 = \\frac{27}{64}$, so $P(\\text{at least one correct}) = 1 - \\frac{27}{64} = \\frac{37}{64}$. The value $\\frac{27}{64}$ is the probability of no correct answers, the opposite event. Adding $\\frac{1}{4}$ three times gives $\\frac{3}{4}$, which counts overlapping outcomes more than once, and $\\frac{1}{64}$ is the probability that all 3 are correct.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A box holds 6 chocolate cupcakes and 4 vanilla cupcakes. Three cupcakes are chosen at random. What is the probability that exactly 2 of the 3 are chocolate?`,
    options: [`$\\frac{1}{8}$`, `$\\frac{1}{6}$`, `$\\frac{1}{2}$`, `$\\frac{3}{5}$`],
    correctAnswer: 2,
    explanation: `There are $C(10, 3) = 120$ possible groups. A favorable group has 2 of the 6 chocolate and 1 of the 4 vanilla: $C(6, 2) \\times C(4, 1) = 15 \\times 4 = 60$, so the probability is $\\frac{60}{120} = \\frac{1}{2}$. Using only $C(6, 2) = 15$ in the numerator gives $\\frac{1}{8}$, which forgets the vanilla cupcake. The value $\\frac{1}{6} = \\frac{20}{120}$ is the probability that all 3 are chocolate, and $\\frac{3}{5}$ is the chance for a single cupcake.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A bag holds 5 red chips and 4 blue chips. Two chips are drawn at random without replacement. What is the probability that the two chips are the same color?`,
    options: [`$\\frac{5}{18}$`, `$\\frac{4}{9}$`, `$\\frac{41}{81}$`, `$\\frac{5}{9}$`],
    correctAnswer: 1,
    explanation: `There are two ways to match. Both red: $\\frac{5}{9} \\times \\frac{4}{8} = \\frac{20}{72}$. Both blue: $\\frac{4}{9} \\times \\frac{3}{8} = \\frac{12}{72}$. Add: $\\frac{32}{72} = \\frac{4}{9}$. $\\frac{5}{18}$ counts only the two-red case. $\\frac{41}{81}$ treats the first chip as put back, and $\\frac{5}{9}$ is the probability that the colors differ.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `In a survey of 80 people, 50 own a dog, 38 own a cat, and 6 own neither. If one of the 80 people is chosen at random, what is the probability that the person owns exactly one of the two kinds of pet?`,
    options: [`$\\frac{7}{40}$`, `$\\frac{9}{20}$`, `$\\frac{3}{4}$`, `$\\frac{37}{40}$`],
    correctAnswer: 2,
    explanation: `$80 - 6 = 74$ people own at least one. Since $50 + 38 = 88$, the overlap is $88 - 74 = 14$ people who own both. Exactly one: $74 - 14 = 60$, and $\\frac{60}{80} = \\frac{3}{4}$. $\\frac{37}{40}$ is the probability of owning at least one, which still includes the 14 who own both, and $\\frac{7}{40}$ is the probability of owning both. $\\frac{9}{20}$ counts only the 36 people who own a dog and no cat.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The probability of rain in a town is 0.7 on Saturday and 0.4 on Sunday, and the two days are independent. What is the probability that it rains on exactly one of the two days?`,
    options: [`0.28`, `0.42`, `0.54`, `0.82`],
    correctAnswer: 2,
    explanation: `There are two cases. Rain Saturday and none Sunday: $0.7 \\times 0.6 = 0.42$. None Saturday and rain Sunday: $0.3 \\times 0.4 = 0.12$. Add: $0.54$. 0.42 stops after the first case. 0.28 is the probability of rain on both days, and 0.82 is the probability of rain on at least one day, which includes both.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  // ───────────────────────── Part 3 — Two-Way Tables, Expected Value & Geometric Probability ─────────────────────────
  {
    question: `The table shows the club that each of 160 students chose.

| | Band | Art | Robotics | Total |
|---|---|---|---|---|
| Juniors | 24 | 18 | 38 | 80 |
| Seniors | 16 | 30 | 34 | 80 |
| Total | 40 | 48 | 72 | 160 |

If one of the 160 students is chosen at random, what is the probability that the student chose art?`,
    options: [`$\\frac{9}{40}$`, `$\\frac{3}{10}$`, `$\\frac{3}{8}$`, `$\\frac{5}{8}$`],
    correctAnswer: 1,
    explanation: `No condition is given, so divide the 48 art students by all 160 students: $\\frac{48}{160} = \\frac{3}{10}$. The value $\\frac{9}{40} = \\frac{18}{80}$ is the art rate among juniors only, and $\\frac{3}{8} = \\frac{30}{80}$ is the rate among seniors only. The value $\\frac{5}{8} = \\frac{30}{48}$ is the share of art students who are seniors.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `At an electronics store, the probability that a customer who buys a laptop also buys a warranty is 0.15, independently from customer to customer. Of the next 40 laptop buyers, how many are expected to buy a warranty?`,
    options: [`34`, `6`, `15`, `266.7`],
    correctAnswer: 1,
    explanation: `The expected count is $n \\times p = 40 \\times 0.15 = 6$. The value 34 is the expected number who do not buy a warranty, and 15 is the percent rather than a count of customers. The value 266.7 divides 40 by 0.15 instead of multiplying, giving more buyers than there are customers.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Of the 40 dogs at a shelter, 25 are large, and 10 of the large dogs are puppies. If one of the large dogs is chosen at random, what is the probability that it is a puppy?`,
    options: [`$\\frac{1}{4}$`, `$\\frac{2}{5}$`, `$\\frac{5}{8}$`, `$\\frac{2}{3}$`],
    correctAnswer: 1,
    explanation: `The choice is made from the 25 large dogs only, and 10 of them are puppies: $\\frac{10}{25} = \\frac{2}{5}$. $\\frac{1}{4}$ divides by all 40 dogs. $\\frac{5}{8}$ is the share of the dogs that are large, and $\\frac{2}{3}$ compares the 10 large puppies to the 15 large dogs that are not puppies.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A spinner has 8 equal sections, 3 of which are blue. If the spinner is spun 200 times, how many times is it expected to land on blue?`,
    options: [`25`, `67`, `75`, `125`],
    correctAnswer: 2,
    explanation: `Each spin lands on blue with probability $\\frac{3}{8}$, so the expected count is $200 \\times \\frac{3}{8} = 75$. 125 is the expected number of spins that are not blue. 25 divides 200 by 8 and forgets the 3 blue sections, and 67 divides 200 by 3.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A square game board has sides of 10 inches. A rectangle 4 inches wide and 5 inches long is painted on the board. A chip lands at a random point on the board. What is the probability that the point is inside the rectangle?`,
    options: [`$\\frac{1}{2}$`, `$\\frac{2}{5}$`, `$\\frac{9}{40}$`, `$\\frac{1}{5}$`],
    correctAnswer: 3,
    explanation: `Compare areas: the rectangle is $4 \\times 5 = 20$ square inches and the board is $10 \\times 10 = 100$, so the probability is $\\frac{20}{100} = \\frac{1}{5}$. $\\frac{2}{5}$ and $\\frac{1}{2}$ each compare one side of the rectangle to a side of the board. $\\frac{9}{40}$ compares perimeters (18 to 40).`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `The table shows the club that each of 160 students chose.

| | Band | Art | Robotics | Total |
|---|---|---|---|---|
| Juniors | 24 | 18 | 38 | 80 |
| Seniors | 16 | 30 | 34 | 80 |
| Total | 40 | 48 | 72 | 160 |

A student who chose robotics is chosen at random. What is the probability that the student is a senior?`,
    options: [`$\\frac{17}{80}$`, `$\\frac{17}{40}$`, `$\\frac{9}{20}$`, `$\\frac{17}{36}$`],
    correctAnswer: 3,
    explanation: `The condition is "chose robotics," so the denominator is the 72 robotics students, and 34 of them are seniors: $\\frac{34}{72} = \\frac{17}{36}$. The value $\\frac{17}{40} = \\frac{34}{80}$ reverses the condition, giving the robotics rate among seniors. The value $\\frac{17}{80} = \\frac{34}{160}$ is P(senior and robotics), and $\\frac{9}{20} = \\frac{72}{160}$ is the overall share of robotics students.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `The table shows the club that each of 160 students chose.

| | Band | Art | Robotics | Total |
|---|---|---|---|---|
| Juniors | 24 | 18 | 38 | 80 |
| Seniors | 16 | 30 | 34 | 80 |
| Total | 40 | 48 | 72 | 160 |

If one of the 160 students is chosen at random, what is the probability that the student is a junior or chose band?`,
    options: [`$\\frac{3}{20}$`, `$\\frac{9}{20}$`, `$\\frac{3}{4}$`, `$\\frac{3}{5}$`],
    correctAnswer: 3,
    explanation: `Add the junior total and the band total, then subtract the 24 junior band members counted in both: $\\frac{80 + 40 - 24}{160} = \\frac{96}{160} = \\frac{3}{5}$. Skipping the subtraction gives $\\frac{120}{160} = \\frac{3}{4}$, and subtracting the overlap twice gives $\\frac{72}{160} = \\frac{9}{20}$. The value $\\frac{3}{20} = \\frac{24}{160}$ is the probability of junior and band.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A bookstore surveyed 150 customers about the kind of book they prefer. Some cells of the table are missing.

| | Fiction | Nonfiction | Total |
|---|---|---|---|
| Adults | | 42 | 90 |
| Teens | 32 | | |
| Total | | 70 | 150 |

If a teen in the survey is chosen at random, what is the probability that the teen prefers nonfiction?`,
    options: [`$\\frac{14}{75}$`, `$\\frac{2}{5}$`, `$\\frac{7}{15}$`, `$\\frac{8}{15}$`],
    correctAnswer: 2,
    explanation: `The teens number $150 - 90 = 60$, and the teens who prefer nonfiction number $70 - 42 = 28$, so the probability is $\\frac{28}{60} = \\frac{7}{15}$. Dividing those 28 by the 70 nonfiction readers gives $\\frac{2}{5}$, which reverses the condition, and dividing by all 150 customers gives $\\frac{14}{75}$. The value $\\frac{8}{15} = \\frac{32}{60}$ is the share of teens who prefer fiction.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `The table shows whether 150 students used a study app and whether they passed an exam.

| | Passed | Did not pass | Total |
|---|---|---|---|
| Used the app | 45 | 15 | 60 |
| Did not use it | 63 | 27 | 90 |
| Total | 108 | 42 | 150 |

Which statement is best supported by the table?`,
    options: [`Students who used the app passed at a higher rate`, `Non-users of the app passed at a higher rate`, `Passing and app use appear independent here`, `Most of the students who passed had used the app`],
    correctAnswer: 0,
    explanation: `Compare rates, not counts: $\\frac{45}{60} = 75\\%$ of app users passed, compared with $\\frac{63}{90} = 70\\%$ of non-users. More non-users passed (63 versus 45) only because there are more non-users, so their rate is not higher. The rates differ, so the variables do not appear independent, and only 45 of the 108 students who passed used the app, which is not most.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `The number of pets, $x$, in a randomly chosen household in a town has the probability distribution below.

| Pets, $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Probability | 0.25 | 0.4 | $p$ | 0.15 |

What is the expected number of pets per household?`,
    options: [`0.85`, `1`, `1.5`, `1.25`],
    correctAnswer: 3,
    explanation: `The probabilities add to 1, so $p = 1 - (0.25 + 0.4 + 0.15) = 0.2$. Then $E(x) = 0(0.25) + 1(0.4) + 2(0.2) + 3(0.15) = 0.4 + 0.4 + 0.45 = 1.25$. Leaving out the term with $p$ gives 0.85, and 1.5 is the plain average of 0, 1, 2, and 3. The value 1 is the most likely number of pets, not the long-run average.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A game costs 4 points to play. The player rolls a fair six-sided die and is paid 9 points for a 6, is paid 3 points for a 4 or a 5, and is paid nothing otherwise. After the 4-point cost is subtracted, what is the player's expected net gain per game?`,
    options: [`$-2$ points`, `$-1.5$ points`, `$1.5$ points`, `$2.5$ points`],
    correctAnswer: 1,
    explanation: `Expected winnings are $9 \\cdot \\frac{1}{6} + 3 \\cdot \\frac{2}{6} = 1.5 + 1 = 2.5$ points, and subtracting the 4-point cost gives $-1.5$ points per game. A gain of 2.5 points forgets the cost, and a gain of 1.5 points has the sign backward, since the cost exceeds the expected winnings. A net gain of $-2$ points counts the 3-point prize for only one of the two faces that pay it.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A food truck makes a profit of 300 dollars on a sunny day and loses 50 dollars on a rainy day. On any day, the probability of sun is 0.8 and the probability of rain is 0.2. What is the truck's expected profit for one day?`,
    options: [`125 dollars`, `230 dollars`, `240 dollars`, `250 dollars`],
    correctAnswer: 1,
    explanation: `Multiply each result by its probability and add: $300(0.8) + (-50)(0.2) = 240 - 10 = 230$ dollars. 240 dollars leaves out the rainy-day loss. 250 dollars subtracts 50 from 300 without using the probabilities, and 125 dollars is the plain average of 300 and $-50$.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A point is chosen at random on the part of a number line from 0 to 20. What is the probability that the point is within 3 units of 8?`,
    options: [`$\\frac{3}{20}$`, `$\\frac{3}{10}$`, `$\\frac{2}{5}$`, `$\\frac{11}{20}$`],
    correctAnswer: 1,
    explanation: `Points within 3 units of 8 run from 5 to 11, a length of 6. The whole segment has length 20, so the probability is $\\frac{6}{20} = \\frac{3}{10}$. $\\frac{3}{20}$ counts only one side of 8. $\\frac{11}{20}$ counts everything from 0 to 11, and $\\frac{2}{5}$ is $\\frac{8}{20}$, which uses the location 8 as if it were a length.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `At a gym, 30% of the members are under 25 years old. Of the members under 25, 70% use the pool; of the members 25 or older, 30% use the pool. A member who uses the pool is chosen at random. What is the probability that the member is under 25?`,
    options: [`$\\frac{3}{10}$`, `$\\frac{21}{100}$`, `$\\frac{1}{2}$`, `$\\frac{7}{10}$`],
    correctAnswer: 2,
    explanation: `Imagine 1,000 members: 300 are under 25 and 700 are 25 or older. Pool users number $0.70(300) = 210$ and $0.30(700) = 210$, or 420 in all, so the probability is $\\frac{210}{420} = \\frac{1}{2}$. The value $\\frac{7}{10}$ is P(pool given under 25), the reverse condition, and $\\frac{21}{100} = \\frac{210}{1000}$ is P(under 25 and pool). The value $\\frac{3}{10}$ is the share of all members who are under 25, which ignores the condition.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A circular dartboard is divided into three regions by circles that share the board's center and have radii of 2 inches, 4 inches, and 8 inches. A dart lands at a random point on the board. What is the probability that it lands in the middle region, between the 2-inch circle and the 4-inch circle?`,
    options: [`$\\frac{3}{16}$`, `$\\frac{1}{4}$`, `$\\frac{1}{3}$`, `$\\frac{1}{2}$`],
    correctAnswer: 0,
    explanation: `The middle ring has area $\\pi(4)^2 - \\pi(2)^2 = 12\\pi$, and the whole board has area $\\pi(8)^2 = 64\\pi$, so the probability is $\\frac{12}{64} = \\frac{3}{16}$. $\\frac{1}{4}$ uses the whole 4-inch circle ($\\frac{16}{64}$) without removing the center, or compares the ring's 2-inch width to the 8-inch radius. $\\frac{1}{3}$ assumes the three regions are equally likely, and $\\frac{1}{2}$ compares the radii 4 and 8.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A circle is drawn inside a square with sides of 6 centimeters so that the circle touches all four sides of the square. A point inside the square is chosen at random. Which of the following is closest to the probability that the point is outside the circle?`,
    options: [`0.79`, `0.52`, `0.48`, `0.21`],
    correctAnswer: 3,
    explanation: `The circle's diameter equals the side of the square, so its radius is 3 and its area is $9\\pi \\approx 28.3$. The square's area is 36, so the region outside the circle has area about $36 - 28.3 = 7.7$, and $\\frac{7.7}{36} \\approx 0.21$. 0.79 is the probability of landing inside the circle. 0.52 and 0.48 come from using the circumference $6\\pi \\approx 18.8$ in place of the circle's area.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A prize wheel pays 0, 2, 5, or $x$ points, with probabilities 0.4, 0.3, 0.2, and 0.1, respectively. If the expected payout of one spin is 3 points, what is the value of $x$?`,
    options: [`1.4`, `5`, `14`, `30`],
    correctAnswer: 2,
    explanation: `Write the expected value and solve: $0(0.4) + 2(0.3) + 5(0.2) + x(0.1) = 3$, so $1.6 + 0.1x = 3$ and $x = 14$. 1.4 stops at $0.1x = 1.4$ without dividing by 0.1. 5 makes the plain average of the four payouts equal 3, ignoring the probabilities, and 30 sets $0.1x = 3$, ignoring the other payouts.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  // ───────────────────────── Last-ten-questions items (Dec 2026): the hardest of the section ─────────────────────────
  {
    question: `A committee of 4 people will be chosen from a club of 9 members that includes Ana and Ben. How many different committees include at least one of these two people?`,
    options: [`$21$`, `$70$`, `$91$`, `$112$`],
    correctAnswer: 2,
    explanation: `Count all committees and subtract those with neither: $\\binom{9}{4} - \\binom{7}{4} = 126 - 35 = 91$. Placing Ana or Ben and then choosing 3 from the other 8, $2\\binom{8}{3} = 112$, counts the committees with both of them twice. Committees with exactly one of them number $2\\binom{7}{3} = 70$, and committees with both number $\\binom{7}{2} = 21$.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `In how many different orders can the 7 letters of the word BALLOON be arranged if the two Os must be next to each other?`,
    options: [`$180$`, `$360$`, `$720$`, `$1{,}260$`],
    correctAnswer: 1,
    explanation: `Treat the two Os as one block. That leaves 6 things to arrange, B, A, L, L, N and OO, and the two Ls are identical, so there are $\\frac{6!}{2!} = 360$ orders. Forgetting that the Ls are identical gives 720, and dividing by another 2 for the Os inside the block gives 180, although swapping them changes nothing. With no condition on the Os there are $\\frac{7!}{2!\\,2!} = 1{,}260$ orders.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Box 1 holds 2 red and 3 blue marbles, and Box 2 holds 4 red and 1 blue marble. One of the boxes is picked at random, and one marble is drawn from it at random. Given that the marble is red, what is the probability that it came from Box 2?`,
    options: [`$\\frac{2}{5}$`, `$\\frac{1}{2}$`, `$\\frac{2}{3}$`, `$\\frac{4}{5}$`],
    correctAnswer: 2,
    explanation: `The chance of a red marble from Box 1 is $\\frac{1}{2} \\times \\frac{2}{5} = \\frac{1}{5}$, and from Box 2 it is $\\frac{1}{2} \\times \\frac{4}{5} = \\frac{2}{5}$. Given red, the probability of Box 2 is $\\frac{2}{5} \\div \\left(\\frac{1}{5} + \\frac{2}{5}\\right) = \\frac{2}{3}$. The value $\\frac{4}{5}$ is the chance of red given Box 2, the reverse question. Stopping at $\\frac{2}{5}$ gives the chance of both events, and $\\frac{1}{2}$ ignores that the marble is red.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
]

export const generateExitQuiz = makeLessonExitQuiz(EXIT_POOL, 'act-counting-probability-act')
