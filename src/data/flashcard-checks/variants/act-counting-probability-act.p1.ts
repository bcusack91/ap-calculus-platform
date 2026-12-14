import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-counting-probability-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A locker code is 2 letters from A through E (repeats allowed) followed by 2 different digits. How many codes are possible, and how do you count them?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A garage door keypad code is 4 digits long. Each digit is 0 through 9, and digits may repeat. How many codes are possible?`,
        options: [r`5,040`, r`10,000`, r`40`, r`210`],
        correctAnswer: 1,
        explanation: r`Repeats are allowed, so every slot keeps all 10 digits: $10 \times 10 \times 10 \times 10 = 10{,}000$. 5,040 drops a digit in each later slot as if repeats were banned, and 40 adds the slots. 210 counts groups of 4 different digits with no order.`,
      },
      {
        question: r`A sandwich shop offers 5 free extras: lettuce, tomato, onion, pickles and peppers. A customer may add any of them, including none or all five. How many different sets of extras are possible?`,
        options: [r`10`, r`25`, r`120`, r`32`],
        correctAnswer: 3,
        explanation: r`Each extra is a yes or no choice, so each of the 5 slots holds 2: $2^5 = 32$. 10 multiplies 2 by 5 instead of raising it to the fifth power, and 25 is $5^2$. 120 is $5!$, the number of orders of the 5 extras, but the extras are not being lined up.`,
      },
      {
        question: r`A username starts with 2 different letters from A to Z and ends with one odd digit (1, 3, 5, 7 or 9). How many usernames are possible?`,
        options: [r`3,250`, r`3,380`, r`56`, r`6,500`],
        correctAnswer: 0,
        explanation: r`Slots: 26 choices, then 25 because the letters differ, then 5 odd digits: $26 \times 25 \times 5 = 3{,}250$. 3,380 lets the letters repeat ($26 \times 26 \times 5$), and 6,500 allows all 10 digits. 56 adds the slots instead of multiplying.`,
      },
      {
        question: r`Five friends each choose one of 3 movies to watch on a plane, and each friend chooses independently. In how many ways can the five choices be made?`,
        options: [r`125`, r`15`, r`243`, r`60`],
        correctAnswer: 2,
        explanation: r`There is one slot per friend, and each slot holds 3 movies: $3^5 = 243$. 125 flips the base and the exponent ($5^3$), and 15 multiplies 3 by 5. 60 is $5 \times 4 \times 3$, which assigns different friends to the movies.`,
      },
      {
        question: r`A shelf label is made of 4 different letters chosen from P, Q, R, S, T and U. How many labels are possible?`,
        options: [r`1,296`, r`18`, r`15`, r`360`],
        correctAnswer: 3,
        explanation: r`The letters must differ, so each later slot drops by one: $6 \times 5 \times 4 \times 3 = 360$. 1,296 is $6^4$, which lets letters repeat, and 18 adds the slots. 15 counts sets of 4 letters with no order, but a label's letters are in order.`,
      },
      {
        question: r`A raffle ticket number has 3 digits. The first digit cannot be 0, and digits may repeat. How many ticket numbers are possible?`,
        options: [r`900`, r`1,000`, r`648`, r`29`],
        correctAnswer: 0,
        explanation: r`The first slot has 9 choices (1 through 9) and the other two keep all 10: $9 \times 10 \times 10 = 900$. 1,000 allows 0 in front, and 648 is $9 \times 9 \times 8$, which bans repeats that the rule allows. 29 adds the slots.`,
      },
    ],
  },
  [r`Five runners are assigned to 5 lanes, and Maya must take one of the two outside lanes. How many lineups are possible, and which slot do you fill first?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A 4-digit number is made from the digits 1 through 6, no digit is used twice, and the number must be even. How many such numbers are possible?`,
        options: [r`360`, r`180`, r`60`, r`648`],
        correctAnswer: 1,
        explanation: r`Fill the restricted slot first: the last digit is 2, 4 or 6, so 3 choices. The other three slots then take $5 \times 4 \times 3 = 60$, so $3 \times 60 = 180$. 360 ignores the even rule, 60 forgets the 3 choices for the last digit, and 648 ($3 \times 6^3$) lets digits repeat.`,
      },
      {
        question: r`Six speakers will give talks one after another at a conference, and the keynote speaker must speak last. In how many orders can the talks be scheduled?`,
        options: [r`720`, r`600`, r`24`, r`120`],
        correctAnswer: 3,
        explanation: r`The last slot is fixed for the keynote, so the other 5 speakers fill the first 5 slots in $5! = 120$ orders. 720 is $6!$, which ignores the rule, and 600 is $720 - 120$, the orders in which the keynote is not last. 24 is $4!$, which leaves out one speaker.`,
      },
      {
        question: r`Five students sit in a row of 5 chairs, and Ana refuses to sit in the first chair. In how many ways can the five students be seated?`,
        options: [r`96`, r`120`, r`48`, r`24`],
        correctAnswer: 0,
        explanation: r`Fill the restricted chair first: any of the other 4 students can take the first chair. The remaining 4 students, Ana included, fill the other chairs in $4! = 24$ ways, so $4 \times 24 = 96$. 120 ignores the rule, 24 counts the seatings with Ana in the first chair, and 48 gives the first chair only 2 choices.`,
      },
      {
        question: r`A club of 8 members will choose a president, a vice president and a secretary, and no one may hold two offices. Only the club's 3 seniors may serve as president. In how many ways can the offices be filled?`,
        options: [r`336`, r`56`, r`126`, r`168`],
        correctAnswer: 2,
        explanation: r`Fill the president first: 3 choices. Then 7 members remain for vice president and 6 for secretary: $3 \times 7 \times 6 = 126$. 336 ignores the rule ($8 \times 7 \times 6$), and 168 is $3 \times 8 \times 7$, which forgets the president is already used. 56 counts groups of 3 with no offices.`,
      },
      {
        question: r`How many different arrangements of all 5 letters of the word PLANT begin with a vowel?`,
        options: [r`48`, r`24`, r`96`, r`120`],
        correctAnswer: 1,
        explanation: r`The first slot must be A, the only vowel, so it has 1 choice. The other 4 letters fill the rest in $4! = 24$ ways. 120 ignores the rule, 96 counts the arrangements that begin with a consonant, and 48 treats the first slot as having 2 vowels.`,
      },
      {
        question: r`Six friends ride in a van with 6 seats. Only 3 of them have a license, and one of those 3 must take the driver's seat. In how many ways can the 6 friends be seated?`,
        options: [r`2,160`, r`720`, r`120`, r`360`],
        correctAnswer: 3,
        explanation: r`Fill the driver's seat first: 3 choices. The other 5 friends fill the other 5 seats in $5! = 120$ ways, so $3 \times 120 = 360$. 720 ignores the rule, 120 forgets the 3 choices of driver, and 2,160 is $3 \times 6!$, which seats the driver a second time.`,
      },
    ],
  },
  [r`How many 3-digit codes that use the digits 1 through 5, with repeats allowed, have at least one repeated digit?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Four different coins are tossed, and each lands heads or tails. Of the 16 possible results, how many show at least one head?`,
        options: [r`16`, r`1`, r`15`, r`4`],
        correctAnswer: 2,
        explanation: r`At least one = total minus none. The only result with no head is all tails, so $16 - 1 = 15$. 16 is every result and 1 is the result with none. 4 counts only the results with exactly one head.`,
      },
      {
        question: r`Of all the four-digit numbers, how many have a 0 somewhere among their digits?`,
        options: [r`2,439`, r`6,561`, r`2,187`, r`3,439`],
        correctAnswer: 0,
        explanation: r`There are 9,000 such numbers, and those with no 0 have 9 choices in every slot: $9^4 = 6{,}561$. So $9{,}000 - 6{,}561 = 2{,}439$. 6,561 is the count with no 0, and 3,439 subtracts from 10,000 instead of 9,000. 2,187 counts only the numbers with exactly one 0.`,
      },
      {
        question: r`Of all the three-digit numbers, how many include the digit 7 at least once?`,
        options: [r`648`, r`252`, r`225`, r`900`],
        correctAnswer: 1,
        explanation: r`There are 900 three-digit numbers. With no 7, the first digit has 8 choices (not 0 or 7) and the others 9 each: $8 \times 9 \times 9 = 648$. So $900 - 648 = 252$. 648 is the count with none, 900 is every number, and 225 counts only the numbers with exactly one 7.`,
      },
      {
        question: r`A student guesses on 3 multiple-choice questions, each with answer choices A through E. How many of the possible answer patterns include at least one A?`,
        options: [r`61`, r`64`, r`125`, r`48`],
        correctAnswer: 0,
        explanation: r`All patterns: $5^3 = 125$. Patterns with no A use only the other 4 letters: $4^3 = 64$. At least one A: $125 - 64 = 61$. 125 is every pattern and 64 is the patterns with none, and 48 counts only the patterns with exactly one A.`,
      },
      {
        question: r`A 4-digit PIN uses the digits 0 through 9, and digits may repeat. How many PINs have at least two digits that are the same?`,
        options: [r`5,040`, r`4,320`, r`10,000`, r`4,960`],
        correctAnswer: 3,
        explanation: r`All PINs: $10^4 = 10{,}000$. PINs with four different digits: $10 \times 9 \times 8 \times 7 = 5{,}040$. At least one repeat: $10{,}000 - 5{,}040 = 4{,}960$. 5,040 is the PINs with no repeat, 10,000 is all of them, and 4,320 counts only the PINs with exactly one pair.`,
      },
      {
        question: r`Two of the 10 volunteers at a food bank, 6 adults and 4 teens, will be picked to drive the van together. How many of the possible pairs include at least one teen?`,
        options: [r`45`, r`30`, r`15`, r`24`],
        correctAnswer: 1,
        explanation: r`All pairs: $\frac{10 \times 9}{2} = 45$. Pairs with no teen are two adults: $\frac{6 \times 5}{2} = 15$. At least one teen: $45 - 15 = 30$. 45 is every pair and 15 is the pairs with none, and 24 counts only the pairs with exactly one teen ($6 \times 4$).`,
      },
    ],
  },
  [r`Choosing a president and a treasurer from a club, or choosing a 2-person committee from it: which is a permutation, which is a combination, and what test decides?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which of the following selections should be counted as a combination?`,
        options: [
          r`Assigning 4 of 12 nurses to four different shifts`,
          r`Ranking 4 of 12 nurses for first through fourth awards`,
          r`Picking 4 of 12 nurses to attend the same training`,
          r`Setting a door code of 4 different keypad symbols`,
        ],
        correctAnswer: 2,
        explanation: r`Apply the swap test. Swapping two nurses who attend the same training changes nothing, so that selection is a combination. Swapping two nurses between different shifts, swapping two award places, or swapping two symbols in a door code gives a different result, so those are permutations.`,
      },
      {
        question: r`A count of 2-person selections from 8 players came out to $8 \times 7 = 56$, with no division. Which selection does that count fit?`,
        options: [
          r`Choosing a captain and a co-captain from the 8`,
          r`Choosing 2 of the 8 players to share a hotel room`,
          r`Choosing 2 of the 8 players as a doubles team`,
          r`Choosing 2 of the 8 players to carry the team bag`,
        ],
        correctAnswer: 0,
        explanation: r`$8 \times 7$ counts ordered pairs, which is right only when swapping the two people gives a different result, as with a captain and a co-captain. Roommates, a doubles team and two bag carriers are the same pair in either order, so each of those needs $\frac{8 \times 7}{2} = 28$.`,
      },
    ],
  },
  [r`A coach picks 3 of 10 players to carry equipment. How many groups are possible, and why is the answer not $10 \times 9 \times 8$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Nine points are marked on a circle. How many different line segments can be drawn that join two of the points?`,
        options: [r`72`, r`36`, r`81`, r`18`],
        correctAnswer: 1,
        explanation: r`A segment is an unordered pair of points: $\frac{9 \times 8}{2} = 36$. 72 counts each segment twice, once from each end, and 81 is $9^2$, which pairs points with themselves. 18 multiplies 9 by 2.`,
      },
      {
        question: r`At a reunion, each person shook hands once with every other person, and there were 45 handshakes in all. How many people were at the reunion?`,
        options: [r`9`, r`90`, r`45`, r`10`],
        correctAnswer: 3,
        explanation: r`Handshakes are pairs, so $\frac{n(n - 1)}{2} = 45$, which gives $n(n - 1) = 90$ and $n = 10$. 9 people make only $\frac{9 \times 8}{2} = 36$ handshakes, and 90 stops at the doubled count. 45 is the number of handshakes, not people.`,
      },
      {
        question: r`A florist will choose 5 of 10 kinds of flowers for a bouquet, one stem of each kind. How many different bouquets are possible?`,
        options: [r`252`, r`1,260`, r`30,240`, r`6,048`],
        correctAnswer: 0,
        explanation: r`Ordered picks: $10 \times 9 \times 8 \times 7 \times 6 = 30{,}240$. Each bouquet was counted $5! = 120$ times, so $30{,}240 \div 120 = 252$. 30,240 keeps the order, 6,048 divides by 5 instead of $5!$, and 1,260 divides by $4!$ instead of $5!$.`,
      },
      {
        question: r`A gardener will plant 3 of her 8 seed varieties in a new bed. How many different sets of 3 varieties can she choose?`,
        options: [r`336`, r`112`, r`512`, r`56`],
        correctAnswer: 3,
        explanation: r`Ordered picks: $8 \times 7 \times 6 = 336$, and each set of 3 was counted $3! = 6$ times, so $336 \div 6 = 56$. 336 keeps the order, 112 divides by 3 instead of $3!$, and 512 is $8^3$, which lets a variety be picked more than once.`,
      },
      {
        question: r`Six finalists compete. How many times as many ways are there to award first, second and third place as there are ways to choose 3 of the finalists to advance?`,
        options: [r`3`, r`20`, r`6`, r`120`],
        correctAnswer: 2,
        explanation: r`Places: $6 \times 5 \times 4 = 120$. Groups: $120 \div 3! = 20$. The ratio is $120 \div 20 = 6$, the $3!$ orders of each chosen group. 3 divides by 3 instead of $3!$, and 20 and 120 are the two counts themselves, not their ratio.`,
      },
      {
        question: r`A deli lets each customer pick 2 different cheeses from 11 kinds for a sandwich. How many different cheese pairs are possible?`,
        options: [r`110`, r`55`, r`121`, r`22`],
        correctAnswer: 1,
        explanation: r`A pair of cheeses has no order: $\frac{11 \times 10}{2} = 55$. 110 counts each pair twice, once in each order. 121 is $11^2$, which allows the same cheese twice, and 22 multiplies 11 by 2.`,
      },
    ],
  },
  [r`A panel needs 2 of 4 teachers and 3 of 6 students. How many panels are possible?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A quiz bowl team will include 4 of a school's 7 seniors and 1 of its 5 juniors. How many different teams are possible?`,
        options: [r`40`, r`175`, r`4,200`, r`792`],
        correctAnswer: 1,
        explanation: r`Seniors: $\frac{7 \times 6 \times 5 \times 4}{24} = 35$ groups. Juniors: 5 choices. Multiply: $35 \times 5 = 175$. 40 adds the counts, 4,200 keeps the seniors' order ($840 \times 5$), and 792 picks any 5 of the 12 students without keeping 4 and 1.`,
      },
      {
        question: r`A bakery gift box holds 3 different muffins chosen from 5 kinds and 2 different cookies chosen from 7 kinds. How many different boxes are possible?`,
        options: [r`31`, r`2,520`, r`792`, r`210`],
        correctAnswer: 3,
        explanation: r`Muffins: $\frac{5 \times 4 \times 3}{6} = 10$. Cookies: $\frac{7 \times 6}{2} = 21$. The box needs both, so $10 \times 21 = 210$. 31 adds the counts, 2,520 keeps the order in both groups ($60 \times 42$), and 792 picks any 5 of the 12 kinds.`,
      },
      {
        question: r`A panel will have 2 of the $n$ teachers on a staff and 1 of 6 parents. If 90 different panels are possible, what is the value of $n$?`,
        options: [r`6`, r`15`, r`5`, r`8`],
        correctAnswer: 0,
        explanation: r`Panels = (teacher pairs) $\times 6 = 90$, so there are 15 teacher pairs, and $\frac{n(n - 1)}{2} = 15$ gives $n = 6$. 15 stops at the number of pairs. With 5 teachers there are $10 \times 6 = 60$ panels, and with 8 there are $28 \times 6 = 168$.`,
      },
      {
        question: r`A tasting plate has 1 of 4 jams, 2 different cheeses from 5 kinds, and 2 different crackers from 6 kinds. How many different plates are possible?`,
        options: [r`29`, r`600`, r`2,400`, r`3,003`],
        correctAnswer: 1,
        explanation: r`Count each group: 4 jams, $\frac{5 \times 4}{2} = 10$ cheese pairs and $\frac{6 \times 5}{2} = 15$ cracker pairs. Multiply: $4 \times 10 \times 15 = 600$. 29 adds the counts, 2,400 keeps the order of the pairs ($4 \times 20 \times 30$), and 3,003 picks any 5 of the 15 items.`,
      },
      {
        question: r`Of the 12 members of a club, 7 are sophomores and 5 are juniors. How many 3-member groups contain exactly 2 sophomores?`,
        options: [r`220`, r`26`, r`105`, r`210`],
        correctAnswer: 2,
        explanation: r`Exactly 2 sophomores means 2 sophomores and 1 junior: $\frac{7 \times 6}{2} = 21$ pairs times 5 juniors gives 105. 220 counts every group of 3, and 26 adds $21 + 5$. 210 keeps the order of the two sophomores ($42 \times 5$).`,
      },
      {
        question: r`A hockey coach will choose 3 of 9 forwards and 2 of 4 defenders for a drill. How many different groups of 5 players are possible?`,
        options: [r`1,287`, r`90`, r`6,048`, r`504`],
        correctAnswer: 3,
        explanation: r`Forwards: $\frac{9 \times 8 \times 7}{6} = 84$. Defenders: $\frac{4 \times 3}{2} = 6$. Multiply: $84 \times 6 = 504$. 90 adds the counts, 6,048 keeps the order in both groups ($504 \times 12$), and 1,287 picks any 5 of the 13 players.`,
      },
    ],
  },
  [r`A jar holds 6 red, 9 blue, and 5 yellow chips. One chip is drawn at random. What is the probability that it is not blue, and what rule gives a shortcut?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A bag of 36 marbles holds only red, white and blue marbles. The probability of drawing red is $\frac{1}{4}$ and the probability of drawing white is $\frac{1}{3}$. How many blue marbles are in the bag?`,
        options: [r`21`, r`12`, r`15`, r`24`],
        correctAnswer: 2,
        explanation: r`By the complement rule, $P(\text{blue}) = 1 - \frac{1}{4} - \frac{1}{3} = \frac{5}{12}$, and $\frac{5}{12} \times 36 = 15$. 21 is the red and white marbles together, and 12 is the white marbles. 24 subtracts only the white share.`,
      },
      {
        question: r`A box holds only red and green pens. The probability of picking a green pen at random is $\frac{2}{5}$, and the box holds 12 red pens. How many pens are in the box?`,
        options: [r`8`, r`20`, r`30`, r`5`],
        correctAnswer: 1,
        explanation: r`$P(\text{red}) = 1 - \frac{2}{5} = \frac{3}{5}$, so 12 pens are $\frac{3}{5}$ of the box and the box holds $12 \div \frac{3}{5} = 20$. 30 treats the 12 red pens as $\frac{2}{5}$ of the box, and 8 is the number of green pens. 5 is the denominator of the fraction, not a count.`,
      },
      {
        question: r`A two-digit whole number from 10 to 99 is chosen at random. What is the probability that it is not a multiple of 10?`,
        options: [r`$\frac{9}{10}$`, r`$\frac{1}{10}$`, r`$\frac{9}{11}$`, r`$\frac{8}{9}$`],
        correctAnswer: 0,
        explanation: r`There are 90 numbers from 10 to 99, and 9 of them (10, 20, up to 90) are multiples of 10, so $1 - \frac{9}{90} = \frac{9}{10}$. $\frac{1}{10}$ is the probability of a multiple of 10, and $\frac{9}{11}$ uses 99 numbers in the total. $\frac{8}{9}$ misses one of the multiples of 10.`,
      },
      {
        question: r`A raffle sells 250 tickets, and one winning ticket is drawn at random. Jo bought 15 of the tickets. What is the probability that Jo does not win?`,
        options: [r`$\frac{3}{50}$`, r`$\frac{3}{47}$`, r`$\frac{249}{250}$`, r`$\frac{47}{50}$`],
        correctAnswer: 3,
        explanation: r`Jo wins with probability $\frac{15}{250} = \frac{3}{50}$, so Jo does not win with probability $1 - \frac{3}{50} = \frac{47}{50}$. $\frac{3}{50}$ is the chance of winning, and $\frac{3}{47}$ compares Jo's tickets with the other 235 instead of all 250. $\frac{249}{250}$ treats Jo as holding one ticket.`,
      },
      {
        question: r`In a store, the probability that a randomly chosen phone is not refurbished is 0.85. The store has 240 phones. How many of them are refurbished?`,
        options: [r`204`, r`36`, r`85`, r`15`],
        correctAnswer: 1,
        explanation: r`$P(\text{refurbished}) = 1 - 0.85 = 0.15$, and $0.15 \times 240 = 36$. 204 is the number of phones that are not refurbished. 15 and 85 are percents, not numbers of phones.`,
      },
      {
        question: r`A whole number from 1 to 50 is chosen at random. What is the probability that it is a perfect square?`,
        options: [r`$\frac{43}{50}$`, r`$\frac{3}{25}$`, r`$\frac{7}{50}$`, r`$\frac{7}{43}$`],
        correctAnswer: 2,
        explanation: r`The perfect squares are 1, 4, 9, 16, 25, 36 and 49, 7 of the 50 numbers, so the probability is $\frac{7}{50}$. $\frac{3}{25} = \frac{6}{50}$ misses the square 1. $\frac{43}{50}$ is the probability of not a square, and $\frac{7}{43}$ compares squares with non-squares instead of with all 50.`,
      },
    ],
  },
  [r`Two fair dice are rolled. What is the probability that the sum is 5, and what counting mistake must you avoid?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Ravi tosses a red die and a green die, both fair and six-sided. How likely is it that the two dice land on matching numbers?`,
        options: [r`$\frac{1}{36}$`, r`$\frac{2}{7}$`, r`$\frac{1}{6}$`, r`$\frac{1}{3}$`],
        correctAnswer: 2,
        explanation: r`Of the 36 ordered outcomes, 6 are matches, (1,1) through (6,6), so $\frac{6}{36} = \frac{1}{6}$. $\frac{2}{7}$ divides by the 21 unordered pairs, which are not equally likely. $\frac{1}{36}$ is one particular match, and $\frac{1}{3}$ adds $\frac{1}{6}$ twice.`,
      },
      {
        question: r`A red die and a blue die are tossed. What is the chance that the product of the two numbers showing is 6?`,
        options: [r`$\frac{1}{9}$`, r`$\frac{1}{18}$`, r`$\frac{1}{12}$`, r`$\frac{1}{36}$`],
        correctAnswer: 0,
        explanation: r`A product of 6 comes from (1,6), (6,1), (2,3) and (3,2), 4 of the 36 ordered outcomes, so $\frac{4}{36} = \frac{1}{9}$. $\frac{1}{18}$ counts (1,6) and (6,1) as one outcome and (2,3) and (3,2) as one. $\frac{1}{12}$ misses one of the four, and $\frac{1}{36}$ counts only one.`,
      },
      {
        question: r`Two dice, one white and one black, are tossed. How many of the 36 equally likely outcomes give a total of at least 10?`,
        options: [r`4`, r`3`, r`8`, r`6`],
        correctAnswer: 3,
        explanation: r`Totals of 10: (4,6), (5,5), (6,4). Totals of 11: (5,6), (6,5). Total of 12: (6,6). That is 6 outcomes. 4 counts unordered pairs, and 3 counts only the totals of 10. 8 doubles all 4 unordered pairs, but (5,5) and (6,6) can happen only one way.`,
      },
      {
        question: r`Two fair dice are thrown together. What is the probability that their total is an odd number?`,
        options: [r`$\frac{5}{11}$`, r`$\frac{1}{2}$`, r`$\frac{1}{4}$`, r`$\frac{3}{4}$`],
        correctAnswer: 1,
        explanation: r`An odd total needs one odd die and one even die: 3 × 3 = 9 outcomes with the odd number first and 9 with it second, so $\frac{18}{36} = \frac{1}{2}$. $\frac{1}{4}$ counts only one order, and $\frac{5}{11}$ treats the 11 totals as equally likely. $\frac{3}{4}$ is the chance that at least one die is odd.`,
      },
      {
        question: r`A fair six-sided die is rolled, and a spinner with 4 equal sections numbered 1 to 4 is spun. What is the probability that the die shows a greater number than the spinner?`,
        options: [r`$\frac{1}{4}$`, r`$\frac{1}{2}$`, r`$\frac{7}{12}$`, r`$\frac{1}{6}$`],
        correctAnswer: 2,
        explanation: r`There are $6 \times 4 = 24$ ordered outcomes. The die is greater in $5 + 4 + 3 + 2 = 14$ of them (spinner 1, 2, 3, 4), so $\frac{14}{24} = \frac{7}{12}$. $\frac{1}{4}$ is the chance the spinner is greater, and $\frac{1}{6}$ is the chance of a tie. $\frac{1}{2}$ ignores the 4 ties.`,
      },
      {
        question: r`Mia tosses two standard dice at the start of a board game, and she moves first if at least one die lands on 6. What is the probability that she moves first?`,
        options: [r`$\frac{1}{3}$`, r`$\frac{11}{36}$`, r`$\frac{25}{36}$`, r`$\frac{1}{6}$`],
        correctAnswer: 1,
        explanation: r`Of the 36 ordered outcomes, 25 have no 6 ($5 \times 5$), so $1 - \frac{25}{36} = \frac{11}{36}$. Listing works too: 6 outcomes with a 6 on the first die and 6 with a 6 on the second, minus (6,6) counted twice. $\frac{1}{3}$ adds $\frac{1}{6}$ twice and counts (6,6) twice, $\frac{25}{36}$ is the chance of no 6, and $\frac{1}{6}$ uses one die.`,
      },
    ],
  },
  [r`An integer from 1 to 20 is chosen at random. What is the probability that it is a multiple of 2 or a multiple of 5?`]: {
    kind: 'calc',
    more: [
      {
        question: r`At a dog show, 50 dogs are entered: 28 are long-haired, 20 are large, and 11 are neither. How many dogs are both long-haired and large?`,
        options: [r`39`, r`19`, r`9`, r`2`],
        correctAnswer: 2,
        explanation: r`At least one trait: $50 - 11 = 39$ dogs. Long-haired plus large counts $28 + 20 = 48$, so the overlap, counted twice, is $48 - 39 = 9$. 39 is the dogs with at least one trait, and 19 is the long-haired dogs that are not large. 2 is $50 - 48$, which forgets the 11 dogs with neither trait.`,
      },
      {
        question: r`At a café, 50% of customers buy coffee, 40% buy a muffin, and 70% buy coffee or a muffin. What percent of customers buy both?`,
        options: [r`90%`, r`30%`, r`10%`, r`20%`],
        correctAnswer: 3,
        explanation: r`P(coffee or muffin) = P(coffee) + P(muffin) - P(both), so $70 = 50 + 40 - x$ and $x = 20$, or 20%. 90% adds the two groups and ignores the overlap. 30% is $70 - 40$ and 10% is $50 - 40$, neither of which uses the rule.`,
      },
      {
        question: r`Jo rolls one standard six-sided die. What is the chance that the number that comes up is even, or less than 3, or both?`,
        options: [r`$\frac{2}{3}$`, r`$\frac{5}{6}$`, r`$\frac{1}{2}$`, r`$\frac{1}{6}$`],
        correctAnswer: 0,
        explanation: r`Even: 2, 4, 6. Less than 3: 1, 2. The 2 is in both, so $\frac{3 + 2 - 1}{6} = \frac{4}{6} = \frac{2}{3}$. $\frac{5}{6}$ skips the subtraction and counts the 2 twice, and $\frac{1}{2}$ subtracts it twice. $\frac{1}{6}$ is the chance of both.`,
      },
      {
        question: r`Of 80 diners at a restaurant, 45 ordered soup, 30 ordered salad, and 12 ordered both. One diner is chosen at random. What is the probability that the diner ordered exactly one of the two?`,
        options: [r`$\frac{63}{80}$`, r`$\frac{51}{80}$`, r`$\frac{3}{20}$`, r`$\frac{15}{16}$`],
        correctAnswer: 1,
        explanation: r`Fill the Venn diagram from the inside: soup only is $45 - 12 = 33$ and salad only is $30 - 12 = 18$, so exactly one is $\frac{51}{80}$. $\frac{63}{80}$ is soup or salad, which still includes the 12 who had both, and $\frac{3}{20}$ is the chance of both. $\frac{15}{16} = \frac{75}{80}$ adds 45 and 30 without removing the overlap.`,
      },
      {
        question: r`Each of 40 students owns a bike, a skateboard, or both. If 18 own a bike and 25 own a skateboard, how many own both?`,
        options: [r`43`, r`15`, r`22`, r`3`],
        correctAnswer: 3,
        explanation: r`Everyone owns at least one, so $40 = 18 + 25 - \text{both}$, which gives both $= 3$. 43 is $18 + 25$, which counts the overlap twice. 15 is the bike-only owners ($18 - 3$) and 22 is the skateboard-only owners ($25 - 3$).`,
      },
      {
        question: r`In a survey of 200 commuters, 120 use the train, 90 use the bus, and 50 use both. One commuter is chosen at random. What is the probability that the commuter uses the train but not the bus?`,
        options: [r`$\frac{3}{5}$`, r`$\frac{1}{4}$`, r`$\frac{7}{20}$`, r`$\frac{1}{5}$`],
        correctAnswer: 2,
        explanation: r`Fill the overlap first: train only is $120 - 50 = 70$ commuters, and $\frac{70}{200} = \frac{7}{20}$. $\frac{3}{5}$ uses all 120 train riders, including the 50 who also ride the bus. $\frac{1}{4}$ is the chance of both, and $\frac{1}{5}$ is the chance of bus only ($\frac{40}{200}$).`,
      },
    ],
  },
  [r`A bag holds 3 green and 7 white tiles, and two tiles are drawn. What is the probability that both are green with replacement, and without replacement?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A music app picks a song at random from a 12-song playlist, and 3 of the songs are by one band. It then picks again from all 12 songs, so the same song can repeat. What is the probability that both picks are by that band?`,
        options: [r`$\frac{1}{22}$`, r`$\frac{1}{16}$`, r`$\frac{1}{2}$`, r`$\frac{1}{4}$`],
        correctAnswer: 1,
        explanation: r`The song can repeat, so this is with replacement and the picks are independent: $\frac{3}{12} \times \frac{3}{12} = \frac{1}{16}$. $\frac{1}{22} = \frac{3}{12} \times \frac{2}{11}$ treats the first song as removed. $\frac{1}{2}$ adds the two probabilities, and $\frac{1}{4}$ is one pick alone.`,
      },
      {
        question: r`A stack holds 5 red cards and 5 black cards. Three cards are dealt at random without replacement. What is the probability that all three are red?`,
        options: [r`$\frac{1}{8}$`, r`$\frac{2}{9}$`, r`$\frac{1}{2}$`, r`$\frac{1}{12}$`],
        correctAnswer: 3,
        explanation: r`Update the counts for each draw: $\frac{5}{10} \times \frac{4}{9} \times \frac{3}{8} = \frac{60}{720} = \frac{1}{12}$. $\frac{1}{8} = \left(\frac{1}{2}\right)^3$ treats each card as put back. $\frac{2}{9}$ stops after two cards, and $\frac{1}{2}$ is one card alone.`,
      },
      {
        question: r`From a group of 4 women and 2 men, one person is chosen at random to chair a meeting, and then a different person is chosen at random to take notes. What is the probability that both are women?`,
        options: [r`$\frac{2}{5}$`, r`$\frac{4}{9}$`, r`$\frac{2}{3}$`, r`$\frac{3}{5}$`],
        correctAnswer: 0,
        explanation: r`The chair cannot also take notes, so this is without replacement: $\frac{4}{6} \times \frac{3}{5} = \frac{12}{30} = \frac{2}{5}$. $\frac{4}{9} = \left(\frac{4}{6}\right)^2$ lets the same person be chosen twice. $\frac{2}{3}$ and $\frac{3}{5}$ are each only one of the two choices.`,
      },
      {
        question: r`A jar holds 8 marbles, some of them red. Two marbles are drawn without replacement, and the probability that both are red is $\frac{3}{14}$. How many red marbles are in the jar?`,
        options: [r`3`, r`5`, r`4`, r`6`],
        correctAnswer: 2,
        explanation: r`With $k$ red marbles, $\frac{k}{8} \times \frac{k - 1}{7} = \frac{3}{14}$, so $k(k - 1) = 12$ and $k = 4$ (check: $\frac{4}{8} \times \frac{3}{7} = \frac{3}{14}$). With 3 red the probability is $\frac{3}{28}$, with 5 it is $\frac{5}{14}$, and with 6 it is $\frac{15}{28}$.`,
      },
      {
        question: r`A box holds 2 defective fuses and 8 good ones. An electrician takes out 2 fuses at random, one after the other, without replacement. What is the probability that neither fuse is defective?`,
        options: [r`$\frac{16}{25}$`, r`$\frac{28}{45}$`, r`$\frac{7}{9}$`, r`$\frac{1}{45}$`],
        correctAnswer: 1,
        explanation: r`First fuse good: $\frac{8}{10}$. Then 7 good fuses remain among 9: $\frac{7}{9}$. Multiply: $\frac{56}{90} = \frac{28}{45}$. $\frac{16}{25} = \left(\frac{8}{10}\right)^2$ treats the first fuse as put back, $\frac{7}{9}$ is the second draw alone, and $\frac{1}{45}$ is the chance that both are defective.`,
      },
      {
        question: r`In a dark room, Lee grabs two socks from a drawer of 4 black and 3 white socks. What is the chance that both socks are white?`,
        options: [r`$\frac{9}{49}$`, r`$\frac{3}{7}$`, r`$\frac{1}{3}$`, r`$\frac{1}{7}$`],
        correctAnswer: 3,
        explanation: r`Two socks are pulled out, so the first is not put back: $\frac{3}{7} \times \frac{2}{6} = \frac{6}{42} = \frac{1}{7}$. $\frac{9}{49}$ treats the first sock as put back. $\frac{3}{7}$ and $\frac{1}{3}$ are each only one of the two draws.`,
      },
    ],
  },
  [r`Two tiles are drawn without replacement from a bag of 3 green and 7 white tiles. What is the probability that exactly one is green?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Each part from a machine is defective with probability 0.1, independently of the others. An inspector checks 2 parts. What is the probability that exactly one of them is defective?`,
        options: [r`0.09`, r`0.19`, r`0.18`, r`0.20`],
        correctAnswer: 2,
        explanation: r`Two cases: defective then good, $0.1 \times 0.9 = 0.09$, and good then defective, $0.9 \times 0.1 = 0.09$. Add: $0.18$. 0.09 counts only one order, and 0.19 is the chance of at least one, which also includes both defective. 0.20 adds $0.1 + 0.1$.`,
      },
      {
        question: r`A basket holds 5 apples and 3 pears. Two pieces of fruit are taken at random without replacement. What is the probability of getting one apple and one pear?`,
        options: [r`$\frac{15}{56}$`, r`$\frac{15}{28}$`, r`$\frac{15}{32}$`, r`$\frac{5}{14}$`],
        correctAnswer: 1,
        explanation: r`Apple then pear: $\frac{5}{8} \times \frac{3}{7} = \frac{15}{56}$. Pear then apple: $\frac{3}{8} \times \frac{5}{7} = \frac{15}{56}$. Add: $\frac{30}{56} = \frac{15}{28}$. $\frac{15}{56}$ counts only one order, $\frac{15}{32}$ adds both orders but puts the fruit back, and $\frac{5}{14}$ is the chance of two apples.`,
      },
      {
        question: r`A fair die is rolled twice. What is the probability that exactly one of the two rolls is a 6?`,
        options: [r`$\frac{5}{36}$`, r`$\frac{11}{36}$`, r`$\frac{1}{3}$`, r`$\frac{5}{18}$`],
        correctAnswer: 3,
        explanation: r`Six then not six: $\frac{1}{6} \times \frac{5}{6} = \frac{5}{36}$. Not six then six: another $\frac{5}{36}$. Add: $\frac{10}{36} = \frac{5}{18}$. $\frac{5}{36}$ counts one order, $\frac{11}{36}$ is at least one 6, which includes a double 6, and $\frac{1}{3}$ adds $\frac{1}{6} + \frac{1}{6}$.`,
      },
      {
        question: r`A bag holds 2 red, 3 green and 5 yellow tiles. Two tiles are pulled out one after the other, and the first is not returned. How likely is it that the two tiles match in color?`,
        options: [r`$\frac{14}{45}$`, r`$\frac{2}{9}$`, r`$\frac{19}{50}$`, r`$\frac{1}{3}$`],
        correctAnswer: 0,
        explanation: r`Add the three cases: red $\frac{2}{10} \times \frac{1}{9} = \frac{2}{90}$, green $\frac{3}{10} \times \frac{2}{9} = \frac{6}{90}$, yellow $\frac{5}{10} \times \frac{4}{9} = \frac{20}{90}$, total $\frac{28}{90} = \frac{14}{45}$. $\frac{2}{9}$ counts only yellow, and $\frac{19}{50}$ returns the first tile. $\frac{1}{3}$ treats the three colors as equally likely.`,
      },
      {
        question: r`Tomorrow, machine A will work with probability 0.9 and machine B with probability 0.8, independently. What is the probability that exactly one of the two machines works?`,
        options: [r`0.18`, r`0.72`, r`0.26`, r`0.98`],
        correctAnswer: 2,
        explanation: r`A works and B fails: $0.9 \times 0.2 = 0.18$. A fails and B works: $0.1 \times 0.8 = 0.08$. Add: $0.26$. 0.18 stops after the first case, 0.72 is the chance that both work, and 0.98 is the chance that at least one works.`,
      },
      {
        question: r`Two cards are drawn without replacement from five cards numbered 1 through 5. What is the probability that the sum of the two numbers is odd?`,
        options: [r`$\frac{3}{10}$`, r`$\frac{3}{5}$`, r`$\frac{12}{25}$`, r`$\frac{1}{2}$`],
        correctAnswer: 1,
        explanation: r`An odd sum needs one odd card (3 of them) and one even card (2 of them). Odd then even: $\frac{3}{5} \times \frac{2}{4} = \frac{3}{10}$, and even then odd: $\frac{2}{5} \times \frac{3}{4} = \frac{3}{10}$, so $\frac{3}{5}$. $\frac{3}{10}$ counts one order, $\frac{12}{25}$ puts the first card back, and $\frac{1}{2}$ assumes odd and even sums are equally likely.`,
      },
    ],
  },
  [r`A player makes 80% of their free throws, and the shots are independent. What is the probability that the player makes at least one of 3 shots?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A fair coin is flipped 4 times. What is the probability of getting at least one tail?`,
        options: [r`$\frac{1}{16}$`, r`$\frac{1}{4}$`, r`$\frac{15}{16}$`, r`$\frac{1}{2}$`],
        correctAnswer: 2,
        explanation: r`The only way to get no tail is four heads: $\left(\frac{1}{2}\right)^4 = \frac{1}{16}$. So at least one tail is $1 - \frac{1}{16} = \frac{15}{16}$. $\frac{1}{16}$ is the chance of none, $\frac{1}{4}$ is the chance of exactly one tail, and $\frac{1}{2}$ is a single flip.`,
      },
      {
        question: r`A fair die is rolled 3 times. What is the probability that at least one of the rolls is a 6?`,
        options: [r`$\frac{125}{216}$`, r`$\frac{1}{2}$`, r`$\frac{1}{216}$`, r`$\frac{91}{216}$`],
        correctAnswer: 3,
        explanation: r`No 6 on any roll: $\left(\frac{5}{6}\right)^3 = \frac{125}{216}$. At least one 6: $1 - \frac{125}{216} = \frac{91}{216}$. $\frac{125}{216}$ is the chance of none, and $\frac{1}{2}$ adds $\frac{1}{6}$ three times. $\frac{1}{216}$ is the chance of three 6s.`,
      },
      {
        question: r`On each day, a bus is late with the same probability, independently of other days. The probability that it is late on at least one of 2 days is 0.36. What is the probability that it is late on a given day?`,
        options: [r`0.2`, r`0.18`, r`0.6`, r`0.8`],
        correctAnswer: 0,
        explanation: r`On time both days: $1 - 0.36 = 0.64 = (0.8)^2$, so the bus is on time with probability 0.8 each day and late with probability 0.2. 0.18 halves 0.36, as if the two days simply added, and 0.6 is the square root of 0.36 rather than of 0.64. 0.8 is the on-time probability.`,
      },
      {
        question: r`A player enters 3 independent prize drawings and has a 0.1 chance of winning each one. What is the probability that the player wins at least one prize?`,
        options: [r`0.3`, r`0.271`, r`0.729`, r`0.001`],
        correctAnswer: 1,
        explanation: r`Losing all three: $0.9 \times 0.9 \times 0.9 = 0.729$. At least one win: $1 - 0.729 = 0.271$. 0.3 adds the three chances and counts overlapping wins more than once. 0.729 is the chance of no win, and 0.001 is the chance of winning all three.`,
      },
      {
        question: r`A box of 10 light bulbs contains 3 that are burned out. Two bulbs are taken at random without replacement. What is the probability that at least one of them is burned out?`,
        options: [r`$\frac{7}{15}$`, r`$\frac{51}{100}$`, r`$\frac{8}{15}$`, r`$\frac{3}{5}$`],
        correctAnswer: 2,
        explanation: r`Both good: $\frac{7}{10} \times \frac{6}{9} = \frac{42}{90} = \frac{7}{15}$. At least one burned out: $1 - \frac{7}{15} = \frac{8}{15}$. $\frac{7}{15}$ is the chance of none, $\frac{51}{100} = 1 - \left(\frac{7}{10}\right)^2$ puts the first bulb back, and $\frac{3}{5}$ adds $\frac{3}{10}$ twice.`,
      },
      {
        question: r`Three alarm clocks are set independently. They ring with probabilities 0.5, 0.6 and 0.8. What is the probability that at least one of them rings?`,
        options: [r`0.24`, r`0.04`, r`0.76`, r`0.96`],
        correctAnswer: 3,
        explanation: r`None rings: $0.5 \times 0.4 \times 0.2 = 0.04$. At least one: $1 - 0.04 = 0.96$. 0.24 is the chance that all three ring, and 0.04 is the chance that none does. 0.76 subtracts the all-ring chance from 1 instead of the none chance.`,
      },
    ],
  },
  [r`In a two-way table, 48 students ride the bus, 18 of them are in Grade 10, and Grade 10 has 50 students. A bus rider is chosen at random. What is the probability that the student is in Grade 10?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The table shows how 200 people in a taste test rated a new snack.

| | Liked it | Did not like it | Total |
|---|---|---|---|
| City | 45 | 30 | 75 |
| Suburb | 60 | 65 | 125 |
| Total | 105 | 95 | 200 |

A person who did not like the snack is chosen at random. What is the probability that the person lives in the city?`,
        options: [r`$\frac{6}{19}$`, r`$\frac{2}{5}$`, r`$\frac{3}{20}$`, r`$\frac{19}{40}$`],
        correctAnswer: 0,
        explanation: r`The condition "did not like it" makes the denominator 95, and 30 of those people live in the city: $\frac{30}{95} = \frac{6}{19}$. $\frac{2}{5} = \frac{30}{75}$ reverses the condition, and $\frac{3}{20} = \frac{30}{200}$ divides by everyone. $\frac{19}{40}$ is the share of all people who did not like it.`,
      },
      {
        question: r`The table shows 120 bookings at a sports center.

| | Indoor | Outdoor | Total |
|---|---|---|---|
| Weekday | 36 | 44 | 80 |
| Weekend | 14 | 26 | 40 |
| Total | 50 | 70 | 120 |

One booking is chosen at random. What is the probability that it is on a weekend or outdoors?`,
        options: [r`$\frac{11}{12}$`, r`$\frac{29}{60}$`, r`$\frac{13}{60}$`, r`$\frac{7}{10}$`],
        correctAnswer: 3,
        explanation: r`Add the weekend and outdoor totals and subtract the 26 weekend outdoor bookings counted in both: $\frac{40 + 70 - 26}{120} = \frac{84}{120} = \frac{7}{10}$. $\frac{11}{12}$ skips the subtraction, and $\frac{29}{60}$ subtracts the overlap twice. $\frac{13}{60}$ is the chance of weekend and outdoor.`,
      },
      {
        question: r`The table shows 140 trips, but some cells are blank.

| | Walk | Drive | Total |
|---|---|---|---|
| Weekday | 24 | | 80 |
| Weekend | | 20 | |
| Total | 64 | | 140 |

A weekend trip is chosen at random. What is the probability that it was a walk?`,
        options: [r`$\frac{5}{8}$`, r`$\frac{2}{3}$`, r`$\frac{2}{7}$`, r`$\frac{1}{3}$`],
        correctAnswer: 1,
        explanation: r`Fill the blanks: weekend trips number $140 - 80 = 60$, and weekend walks number $64 - 24 = 40$, so $\frac{40}{60} = \frac{2}{3}$. $\frac{5}{8} = \frac{40}{64}$ reverses the condition, and $\frac{2}{7} = \frac{40}{140}$ divides by all trips. $\frac{1}{3}$ is the share of weekend trips that were drives.`,
      },
      {
        question: r`The table shows how 300 voters view a measure.

| | For | Against | Total |
|---|---|---|---|
| Renters | 72 | 48 | 120 |
| Owners | 81 | 99 | 180 |
| Total | 153 | 147 | 300 |

A voter who is against the measure is chosen at random. What is the probability that the voter is an owner?`,
        options: [r`$\frac{11}{20}$`, r`$\frac{33}{100}$`, r`$\frac{33}{49}$`, r`$\frac{49}{100}$`],
        correctAnswer: 2,
        explanation: r`Only the 147 voters against the measure count, and 99 of them are owners: $\frac{99}{147} = \frac{33}{49}$. $\frac{11}{20} = \frac{99}{180}$ reverses the condition, and $\frac{33}{100} = \frac{99}{300}$ divides by all voters. $\frac{49}{100}$ is the share of all voters who are against.`,
      },
      {
        question: r`A school surveyed 100 students. Of the 64 who play an instrument, 40 sing in the choir; of the 36 who do not play, 9 sing in the choir. A choir singer from the survey is chosen at random. What is the probability that the singer plays an instrument?`,
        options: [r`$\frac{40}{49}$`, r`$\frac{5}{8}$`, r`$\frac{2}{5}$`, r`$\frac{49}{100}$`],
        correctAnswer: 0,
        explanation: r`The choir has $40 + 9 = 49$ singers, and 40 of them play: $\frac{40}{49}$. $\frac{5}{8} = \frac{40}{64}$ reverses the condition, and $\frac{2}{5} = \frac{40}{100}$ divides by all students. $\frac{49}{100}$ is the share of students who sing.`,
      },
      {
        question: r`A restaurant's morning shift delivered 48 of its 60 orders on time. Its evening shift delivered 63 of its 90 orders on time. Which shift had the higher on-time rate, and what was that rate?`,
        options: [r`Evening, at 70%`, r`Evening, at 63%`, r`Morning, at 48%`, r`Morning, at 80%`],
        correctAnswer: 3,
        explanation: r`Compare rates, not counts: morning is $\frac{48}{60} = 80\%$ and evening is $\frac{63}{90} = 70\%$, so morning is higher. Evening at 70% has the right rate for the wrong shift, and evening at 63% mistakes the larger count for a rate. Morning at 48% reads a count as a percent.`,
      },
    ],
  },
  [r`At a clinic, 40% of the patients are children; 50% of the children and 25% of the adults got a flu shot. A patient who got a shot is chosen at random. What is the probability that the patient is a child?`]: {
    kind: 'calc',
    more: [
      {
        question: r`At a store, 60% of customers pay by card and the rest pay cash. Of the card payers, 30% buy a gift card; of the cash payers, 10% do. A customer who bought a gift card is chosen at random. What is the probability that the customer paid by card?`,
        options: [r`$\frac{3}{10}$`, r`$\frac{9}{11}$`, r`$\frac{9}{50}$`, r`$\frac{11}{50}$`],
        correctAnswer: 1,
        explanation: r`Of 100 customers, 60 pay by card and 18 of them buy a gift card; 40 pay cash and 4 of them do. Of the 22 gift card buyers, 18 paid by card: $\frac{18}{22} = \frac{9}{11}$. $\frac{3}{10}$ is the reverse question, $\frac{9}{50} = \frac{18}{100}$ divides by everyone, and $\frac{11}{50}$ is the share who buy a gift card.`,
      },
      {
        question: r`At a shelter, 70% of the animals are dogs and 30% are cats. Within a week, 20% of the dogs and 50% of the cats are adopted. What percent of all the animals are adopted within a week?`,
        options: [r`35%`, r`70%`, r`29%`, r`15%`],
        correctAnswer: 2,
        explanation: r`Of 100 animals, $0.2 \times 70 = 14$ dogs and $0.5 \times 30 = 15$ cats are adopted, so 29 of 100, or 29%. 35% averages 20% and 50% without weighting them by group size. 15% counts only the cats, and 70% is the share of animals that are dogs.`,
      },
      {
        question: r`A company ships 40% of its packages by truck and 60% by van. Of the truck packages, 15% arrive late; of the van packages, 5% arrive late. One of the late packages is picked at random. How likely is it that the package went by truck?`,
        options: [r`$\frac{2}{3}$`, r`$\frac{3}{20}$`, r`$\frac{2}{5}$`, r`$\frac{3}{50}$`],
        correctAnswer: 0,
        explanation: r`Of 100 packages, 40 go by truck and 6 of them are late; 60 go by van and 3 of them are late. Of the 9 late packages, 6 went by truck: $\frac{6}{9} = \frac{2}{3}$. $\frac{3}{20}$ is the truck late rate, the reverse question, $\frac{2}{5}$ is the truck share of all packages, and $\frac{3}{50} = \frac{6}{100}$ divides by everything.`,
      },
      {
        question: r`Of a club's members, 45% are adults and 55% are minors. Of the adults, 80% attended a meeting; of the minors, 40% attended. A member who did not attend is chosen at random. What is the probability that the member is an adult?`,
        options: [r`$\frac{1}{5}$`, r`$\frac{9}{100}$`, r`$\frac{3}{14}$`, r`$\frac{21}{50}$`],
        correctAnswer: 2,
        explanation: r`Of 100 members, 45 are adults and 9 of them missed the meeting; 55 are minors and 33 of them missed it. Of the 42 who missed it, 9 are adults: $\frac{9}{42} = \frac{3}{14}$. $\frac{1}{5}$ is the adults' miss rate, the reverse question, $\frac{9}{100}$ divides by everyone, and $\frac{21}{50}$ is the share who missed.`,
      },
      {
        question: r`In a town, 30% of the residents are over 60. Of those over 60, 50% voted in an election; of the other residents, 40% voted. A resident who voted is chosen at random. What is the probability that the resident is 60 or younger?`,
        options: [r`$\frac{2}{5}$`, r`$\frac{7}{10}$`, r`$\frac{7}{25}$`, r`$\frac{28}{43}$`],
        correctAnswer: 3,
        explanation: r`Of 100 residents, 30 are over 60 and 15 of them voted; 70 are 60 or younger and 28 of them voted. Of the 43 voters, 28 are 60 or younger: $\frac{28}{43}$. $\frac{2}{5}$ is that group's voting rate, the reverse question, $\frac{7}{10}$ is its share of all residents, and $\frac{7}{25} = \frac{28}{100}$ divides by everyone.`,
      },
      {
        question: r`In a class, 40% of the students are juniors, and 75% of the juniors passed a test. Half of the students who passed are juniors. What percent of the students who are not juniors passed?`,
        options: [r`75%`, r`50%`, r`30%`, r`60%`],
        correctAnswer: 1,
        explanation: r`Of 100 students, 40 are juniors and 30 of them passed. Juniors are half of the passers, so 60 passed, and 30 of the passers are among the 60 non-juniors: $\frac{30}{60} = 50\%$. 75% assumes both groups pass at the same rate, 30% divides the 30 non-junior passers by all 100 students, and 60% is the share of all students who passed.`,
      },
    ],
  },
  [r`A team scores 0, 1, 2 or 3 goals with probabilities 0.2, 0.4, $p$ and 0.1. What is the expected number of goals?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A fair die is rolled 90 times. How many of the rolls are expected to show a number greater than 4?`,
        options: [r`15`, r`45`, r`30`, r`60`],
        correctAnswer: 2,
        explanation: r`Each roll is greater than 4 (a 5 or a 6) with probability $\frac{2}{6} = \frac{1}{3}$, so expect $90 \times \frac{1}{3} = 30$ rolls. 15 counts only the 6s, and 45 also counts the 4s. 60 is the expected number of rolls of 4 or less.`,
      },
      {
        question: r`A food stand sells 10, 20 or 30 portions of a dish on a given day, with probabilities 0.3, 0.5 and 0.2. What is the expected number of portions sold per day?`,
        options: [r`19`, r`20`, r`9`, r`30`],
        correctAnswer: 0,
        explanation: r`Multiply each value by its probability and add: $10(0.3) + 20(0.5) + 30(0.2) = 3 + 10 + 6 = 19$. 20 is the plain average of 10, 20 and 30 (and the most likely value), and 9 leaves out the middle term. 30 is the largest possible value.`,
      },
      {
        question: r`A prize wheel pays out either 2 points or 8 points on each turn. Over many turns, the average payout is 3.5 points per turn. What is the chance of the 8-point payout?`,
        options: [r`0.75`, r`0.25`, r`0.4375`, r`0.5`],
        correctAnswer: 1,
        explanation: r`With $q$ the chance of 8, the chance of 2 is $1 - q$, so $2(1 - q) + 8q = 3.5$, which gives $6q = 1.5$ and $q = 0.25$. 0.75 is the chance of 2 points, and 0.4375 divides 3.5 by 8 without using the 2-point outcome. With 0.5 the expected value would be 5 points, not 3.5.`,
      },
      {
        question: r`An insurance company sells a one-year policy for 150 dollars. It pays out 5,000 dollars on the policy with probability 0.02 and pays nothing otherwise. What is the company's expected profit per policy?`,
        options: [r`150 dollars`, r`100 dollars`, r`$-50$ dollars`, r`50 dollars`],
        correctAnswer: 3,
        explanation: r`Expected payout: $5{,}000 \times 0.02 = 100$ dollars. Expected profit: $150 - 100 = 50$ dollars. 150 dollars ignores the payouts, and 100 dollars is the expected payout itself. $-50$ dollars subtracts in the wrong order.`,
      },
      {
        question: r`In each round of a game, a player gains 5 points with probability 0.4 and otherwise loses 2 points. What is the player's expected total after 10 rounds?`,
        options: [r`20`, r`8`, r`30`, r`0.8`],
        correctAnswer: 1,
        explanation: r`Expected change per round: $5(0.4) + (-2)(0.6) = 2 - 1.2 = 0.8$ points, so 10 rounds give $10 \times 0.8 = 8$ points. 20 counts the gains and forgets the losses, and 30 is $10 \times (5 - 2)$, which ignores the probabilities. 0.8 is one round only.`,
      },
      {
        question: r`A website shows an ad 20,000 times, and 0.3% of the views lead to a click. How many clicks are expected?`,
        options: [r`60`, r`600`, r`6,000`, r`6`],
        correctAnswer: 0,
        explanation: r`An expected count is $n \times p$: 0.3% is 0.003, and $20{,}000 \times 0.003 = 60$. 600 uses 3% (0.03), and 6,000 uses 30% (0.3). 6 uses 0.03% (0.0003).`,
      },
    ],
  },
  [r`A circular target has a radius of 10 inches and a bullseye of radius 2 inches with the same center. What is the probability that a dart landing at a random point on the target hits the bullseye?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A bus arrives at a random time between 8:00 and 8:30. What is the probability that it arrives between 8:12 and 8:18?`,
        options: [r`$\frac{2}{5}$`, r`$\frac{3}{5}$`, r`$\frac{1}{5}$`, r`$\frac{4}{5}$`],
        correctAnswer: 2,
        explanation: r`Time works like a segment: the target window is 6 minutes long and the whole window is 30 minutes, so $\frac{6}{30} = \frac{1}{5}$. $\frac{2}{5}$ and $\frac{3}{5}$ use the clock positions 12 and 18 as if they were lengths. $\frac{4}{5}$ is the chance of arriving outside the window.`,
      },
      {
        question: r`A circular pool with a radius of 6 feet is surrounded by a deck, so the pool and deck together form a circle of radius 10 feet with the same center. A leaf lands at a random point on the pool or the deck. What is the probability that it lands on the deck?`,
        options: [r`$\frac{16}{25}$`, r`$\frac{2}{5}$`, r`$\frac{9}{25}$`, r`$\frac{3}{5}$`],
        correctAnswer: 0,
        explanation: r`The deck is a ring: $\pi(10)^2 - \pi(6)^2 = 64\pi$ out of $100\pi$, so $\frac{64}{100} = \frac{16}{25}$. $\frac{2}{5}$ compares the deck's 4-foot width with the radius 10, and $\frac{3}{5}$ compares the radii. $\frac{9}{25}$ is the chance of landing in the pool.`,
      },
      {
        question: r`On a circular target, the bullseye is a smaller circle with the same center. If the bullseye's radius is doubled while the target stays the same size, how does the probability of hitting the bullseye at a random point change?`,
        options: [r`It becomes 2 times as large`, r`It becomes half as large`, r`It becomes 8 times as large`, r`It becomes 4 times as large`],
        correctAnswer: 3,
        explanation: r`The probability is the bullseye's area over the target's area, and area grows with the square of the radius: $(2)^2 = 4$. "2 times" treats the probability as a ratio of radii, and "8 times" cubes the factor as if it were a volume. "Half as large" moves the wrong way.`,
      },
      {
        question: r`A right triangle with legs of 6 inches and 8 inches is drawn inside a rectangle that is 10 inches by 8 inches. A point inside the rectangle is chosen at random. What is the probability that the point lies inside the triangle?`,
        options: [r`$\frac{3}{5}$`, r`$\frac{3}{10}$`, r`$\frac{7}{10}$`, r`$\frac{4}{5}$`],
        correctAnswer: 1,
        explanation: r`Compare areas: the triangle is $\frac{1}{2}(6)(8) = 24$ square inches and the rectangle is $10 \times 8 = 80$, so $\frac{24}{80} = \frac{3}{10}$. $\frac{3}{5}$ forgets the $\frac{1}{2}$ in the triangle's area, and $\frac{7}{10}$ is the chance of landing outside it. $\frac{4}{5}$ compares the 8-inch leg with the 10-inch side.`,
      },
      {
        question: r`A circular target has a radius of 12 centimeters. The probability that a dart landing at a random point on the target hits the bullseye, a circle with the same center, is $\frac{1}{9}$. What is the radius of the bullseye?`,
        options: [r`16 cm`, r`1.33 cm`, r`4 cm`, r`6 cm`],
        correctAnswer: 2,
        explanation: r`Set the ratio of areas equal to $\frac{1}{9}$: $\frac{\pi r^2}{\pi (12)^2} = \frac{1}{9}$, so $r^2 = 16$ and $r = 4$ cm. 16 cm stops at $r^2$, and 1.33 cm is $\frac{12}{9}$, which treats the probability as a ratio of radii. A 6 cm bullseye would give a probability of $\frac{1}{4}$.`,
      },
      {
        question: r`On a number line, a point is picked at random between 0 and 12. How likely is it that the point lies more than 2 units away from both 0 and 12?`,
        options: [r`$\frac{2}{3}$`, r`$\frac{1}{3}$`, r`$\frac{5}{6}$`, r`$\frac{1}{6}$`],
        correctAnswer: 0,
        explanation: r`The allowed points run from 2 to 10, a length of 8, so the probability is $\frac{8}{12} = \frac{2}{3}$. $\frac{1}{3}$ is the chance of landing within 2 units of an end. $\frac{5}{6}$ removes only one end, and $\frac{1}{6}$ is the length near one end alone.`,
      },
    ],
  },
}
