import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-numbers-fractions-percents-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`How do you test whether a number such as 91 is prime, and what is the only even prime?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Counting down from 100, a student checks each number in turn. Which is the first prime the student reaches?`,
        options: [r`$91$`, r`$93$`, r`$97$`, r`$99$`],
        correctAnswer: 2,
        explanation: r`Testing the primes up to 10 (2, 3, 5 and 7) finds no factor of 97, so it is prime. The others look prime but are not: $91 = 7 \times 13$, $93 = 3 \times 31$ and $99 = 9 \times 11$. The 7 test is the one most often skipped, which is how 91 slips through.`,
      },
      {
        question: r`Which of the following odd numbers can be written as the sum of two prime numbers?`,
        options: [r`$31$`, r`$23$`, r`$27$`, r`$35$`],
        correctAnswer: 0,
        explanation: r`An odd sum of two primes needs one even prime, and the only even prime is 2, so the test is whether the number minus 2 is prime. $31 - 2 = 29$ is prime, so $31 = 2 + 29$. For the others, $21 = 3 \times 7$, $25 = 5 \times 5$ and $33 = 3 \times 11$ are not prime, so 23, 27 and 35 cannot be split into two primes.`,
      },
      {
        question: r`To show that 113 is prime, a student divides it by primes in order. What is the largest prime the student must try?`,
        options: [r`$5$`, r`$11$`, r`$13$`, r`$7$`],
        correctAnswer: 3,
        explanation: r`Only primes up to the square root are needed, and $\sqrt{113}$ is between 10 and 11, so the last prime to try is 7 (and $113 \div 7$ is not whole). 11 and 13 are past the square root: $11^2 = 121$ is already more than 113. Stopping at 5 is too early, since $7^2 = 49$ is less than 113.`,
      },
      {
        question: r`Exactly one of the following numbers can be written as a product of two smaller primes. Which one?`,
        options: [r`$89$`, r`$119$`, r`$107$`, r`$131$`],
        correctAnswer: 1,
        explanation: r`Dividing by 7 finds $119 = 7 \times 17$, so 119 is not prime. 89, 107 and 131 have no prime factor up to their square roots (try 2, 3, 5, 7 and 11), so each is prime. 119 passes the quick tests for 2, 3 and 5, which is why it looks prime at first.`,
      },
      {
        question: r`Subtracting the smaller of two primes from the larger gives 15. What do the two primes multiply to?`,
        options: [r`$17$`, r`$34$`, r`$19$`, r`$30$`],
        correctAnswer: 1,
        explanation: r`Two odd numbers differ by an even number, so an odd difference means one prime is even, and the only even prime is 2. The other is $2 + 15 = 17$, and the product is $2 \times 17 = 34$. 17 is just the larger prime, 19 is the sum, and 30 multiplies 2 by the difference.`,
      },
      {
        question: r`Add together the first three primes in counting order. What total results?`,
        options: [r`$6$`, r`$9$`, r`$15$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`The smallest primes are 2, 3 and 5, so the sum is 10. 1 is not prime, so 6 ($1 + 2 + 3$) and 9 ($1 + 3 + 5$) both start from a number that does not count. 15 ($3 + 5 + 7$) skips 2, which is prime even though it is even.`,
      },
    ],
  },
  [r`With $24 = 2^3 \times 3$ and $60 = 2^2 \times 3 \times 5$, what are the GCF and the LCM, and which one does an equal-groups problem want?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two numbers are written in factored form as $2^3 \times 3^2 \times 5$ and $2^2 \times 3^4 \times 7$. Which is their GCF?`,
        options: [r`$6$`, r`$36$`, r`$648$`, r`$1{,}260$`],
        correctAnswer: 1,
        explanation: r`The GCF takes only the shared primes, 2 and 3, each at its lower power: $2^2 \times 3^2 = 36$. 648 is $2^3 \times 3^4$, the higher powers, which is the LCM rule. 1,260 also brings in the unshared primes 5 and 7, and 6 ignores the powers altogether.`,
      },
      {
        question: r`A teacher packs 54 pencils and 90 erasers into identical kits, using every item and making as many kits as possible. How many pencils go in each kit?`,
        options: [r`$5$`, r`$18$`, r`$3$`, r`$270$`],
        correctAnswer: 2,
        explanation: r`Equal groups that use everything call for the GCF: $54 = 2 \times 3^3$ and $90 = 2 \times 3^2 \times 5$ give $2 \times 3^2 = 18$ kits. Each kit gets $54 \div 18 = 3$ pencils. 18 is the number of kits, 5 is the erasers per kit, and 270 is the LCM, which answers a different question.`,
      },
      {
        question: r`Rae and Sol start together at the starting line of a track. Rae finishes a lap every 6 minutes and Sol every 8 minutes. When they are next at the starting line together, how many laps has Rae run?`,
        options: [r`$4$`, r`$3$`, r`$8$`, r`$24$`],
        correctAnswer: 0,
        explanation: r`Meeting again calls for the LCM: $6 = 2 \times 3$ and $8 = 2^3$ give $2^3 \times 3 = 24$ minutes, and Rae runs $24 \div 6 = 4$ laps in that time. 3 is Sol's laps and 24 is the time, not a lap count. 8 uses the product $6 \times 8 = 48$ minutes, which is a later meeting, not the next one.`,
      },
      {
        question: r`Hot dogs are sold in packs of 10 and buns in packs of 8. What is the smallest number of hot dogs a person can buy, in whole packs, to have exactly as many buns as hot dogs?`,
        options: [r`$2$`, r`$18$`, r`$80$`, r`$40$`],
        correctAnswer: 3,
        explanation: r`The number must be a multiple of both 10 and 8, so it is the LCM: $10 = 2 \times 5$ and $8 = 2^3$ give $2^3 \times 5 = 40$ (4 packs of hot dogs, 5 packs of buns). 80 is the product, which matches but is not the smallest. 2 is the GCF, and 18 adds the pack sizes.`,
      },
      {
        question: r`What is the least common multiple of 4, 6 and 10?`,
        options: [r`$2$`, r`$120$`, r`$60$`, r`$240$`],
        correctAnswer: 2,
        explanation: r`Take every prime at its highest power: $4 = 2^2$, $6 = 2 \times 3$ and $10 = 2 \times 5$ give $2^2 \times 3 \times 5 = 60$. 120 finds the LCM of 4 and 6, which is 12, then multiplies by 10 and counts the shared 2 again. 240 is the product of all three, and 2 is the GCF.`,
      },
      {
        question: r`Classes of 24 and 36 students are split into teams that are all the same size, each team from one class, with teams as large as possible. How many teams are there in all?`,
        options: [r`$5$`, r`$12$`, r`$6$`, r`$10$`],
        correctAnswer: 0,
        explanation: r`The team size must divide both 24 and 36, and the largest such number is the GCF, 12. That gives $24 \div 12 = 2$ teams plus $36 \div 12 = 3$ teams, 5 in all. 12 is the team size, 6 multiplies the team counts, and 10 uses teams of 6, a common factor that is not the greatest.`,
      },
    ],
  },
  [r`How many positive integers less than 100 are multiples of both 6 and 8?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the largest three-digit number that is a multiple of both 12 and 18?`,
        options: [r`$864$`, r`$990$`, r`$996$`, r`$972$`],
        correctAnswer: 3,
        explanation: r`Common multiples of 12 and 18 are the multiples of their LCM, 36. Since $36 \times 27 = 972$ and $36 \times 28 = 1{,}008$, the answer is 972. 864 is the largest three-digit multiple of the product $12 \times 18 = 216$. 990 is a multiple of 18 only, and 996 is a multiple of 12 only.`,
      },
      {
        question: r`A red light flashes every 15 seconds and a green light flashes every 20 seconds. They flash at the same instant. How many more times will they flash together in the next 6 minutes?`,
        options: [r`$6$`, r`$1$`, r`$7$`, r`$24$`],
        correctAnswer: 0,
        explanation: r`They flash together at every multiple of the LCM, 60 seconds, and 6 minutes is 360 seconds, so that happens at 60, 120, 180, 240, 300 and 360 seconds: 6 times. 1 uses the product, 300 seconds, as the gap. 7 also counts the starting flash, and 24 counts the red flashes alone.`,
      },
      {
        question: r`Which of the following is NOT a common multiple of 8 and 12?`,
        options: [r`$48$`, r`$72$`, r`$84$`, r`$120$`],
        correctAnswer: 2,
        explanation: r`Every common multiple of 8 and 12 is a multiple of their LCM, 24. 48, 72 and 120 are $24 \times 2$, $24 \times 3$ and $24 \times 5$, but $84 \div 24 = 3.5$. 84 is a multiple of 12, which is why it looks right, but $84 \div 8 = 10.5$.`,
      },
      {
        question: r`A club's members can be split evenly into groups of 8 or evenly into groups of 12. The club has between 50 and 80 members. How many members does it have?`,
        options: [r`$48$`, r`$72$`, r`$60$`, r`$64$`],
        correctAnswer: 1,
        explanation: r`The count is a common multiple of 8 and 12, so it is a multiple of their LCM, 24: 24, 48, 72, 96. Only 72 lies between 50 and 80. 48 is a common multiple but is under 50. 60 splits into groups of 12 only, and 64 into groups of 8 only.`,
      },
      {
        question: r`Of the multiples of 18 that are less than 100, how many are also multiples of 12?`,
        options: [r`$0$`, r`$5$`, r`$8$`, r`$2$`],
        correctAnswer: 3,
        explanation: r`A number that is a multiple of both is a multiple of the LCM, 36, and the ones below 100 are 36 and 72, so the answer is 2. 5 counts every multiple of 18 (18, 36, 54, 72, 90), and 8 counts the multiples of 12. 0 uses the product 216 in place of the LCM.`,
      },
      {
        question: r`A bag of marbles can be shared equally among 2, 3, 4, 5 or 6 children with none left over. What is the smallest number of marbles it could hold?`,
        options: [r`$30$`, r`$60$`, r`$120$`, r`$720$`],
        correctAnswer: 1,
        explanation: r`Take every prime at its highest power: $4 = 2^2$ brings $2^2$, and 3 and 5 appear once, so the LCM is $2^2 \times 3 \times 5 = 60$. 30 uses only one factor of 2, so it is not divisible by 4. 120 multiplies 30 by 4 instead of adding just the missing 2, and 720 is the product of all five numbers.`,
      },
    ],
  },
  [r`If $n$ is odd, which of $n^2$, $3n$, $n + 4$ and $7n + 1$ must be even?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The integers $p$ and $q$ add up to an odd number. Which expression is certain to be even?`,
        options: [r`$p - q$`, r`$p^2 + q^2$`, r`$p \cdot q$`, r`$p + q + 2$`],
        correctAnswer: 2,
        explanation: r`An odd sum means one of the two is even and the other is odd, and any product with an even factor is even, so $p \cdot q$ is even. $p - q$ is odd for the same reason the sum is. $p + q + 2$ is odd plus even, and $p^2 + q^2$ is an even square plus an odd square, which is odd.`,
      },
      {
        question: r`Try $k = 2$ and then $k = 3$. Which expression gives an odd result every time, for any integer $k$?`,
        options: [r`$k^2 + k + 1$`, r`$k^2 + 2k + 1$`, r`$k^2 + 3$`, r`$5k + 2$`],
        correctAnswer: 0,
        explanation: r`Test both kinds: with $k = 2$ the values are 7, 9, 7 and 12, and with $k = 3$ they are 13, 16, 12 and 17. Only $k^2 + k + 1$ stays odd, because $k^2 + k$ is either even + even or odd + odd, which is always even. The other three are odd for one kind of $k$ and even for the other.`,
      },
    ],
  },
  [r`What is $30 - 18 \div 3 \times 2 + 4$, and what is the order-of-operations trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Using the order of operations, evaluate $5 + 3 \times (8 - 2)^2 \div 9$.`,
        options: [r`$17$`, r`$25$`, r`$32$`, r`$41$`],
        correctAnswer: 0,
        explanation: r`Parentheses, then the exponent: $(8 - 2)^2 = 36$. Multiply and divide left to right, $3 \times 36 = 108$ and $108 \div 9 = 12$, then add: $5 + 12 = 17$. 32 adds $5 + 3$ first, 41 squares $3 \times 6$ instead of just the parentheses, and 25 treats $(8 - 2)^2$ as $8^2 - 2^2 = 60$.`,
      },
      {
        question: r`A fraction bar groups its top and its bottom. What is the value of $\dfrac{20 - 2 \times 4}{6 \div 3 \times 2}$?`,
        options: [r`$12$`, r`$18$`, r`$72$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`Top: $20 - 8 = 12$. Bottom, left to right: $6 \div 3 = 2$, then $2 \times 2 = 4$. So the value is $12 \div 4 = 3$. 12 multiplies $3 \times 2$ before dividing in the bottom, 18 subtracts before multiplying in the top ($18 \times 4 = 72$ over 4), and 72 makes both mistakes.`,
      },
      {
        question: r`Where should parentheses go in $8 + 4 \times 5 - 2$ so that its value is 36?`,
        options: [r`$(8 + 4) \times 5 - 2$`, r`$(8 + 4) \times (5 - 2)$`, r`$8 + 4 \times (5 - 2)$`, r`$8 + (4 \times 5) - 2$`],
        correctAnswer: 1,
        explanation: r`$(8 + 4) \times (5 - 2) = 12 \times 3 = 36$. The others follow the order of operations to different values: $(8 + 4) \times 5 - 2 = 58$, $8 + 4 \times (5 - 2) = 20$, and $8 + (4 \times 5) - 2 = 26$, the same as with no parentheses at all.`,
      },
      {
        question: r`Working from the inside out, find the value of $2 \times [15 - (3 + 2)^2 \div 5]$.`,
        options: [r`$-4$`, r`$25$`, r`$20$`, r`$40$`],
        correctAnswer: 2,
        explanation: r`Innermost first: $(3 + 2)^2 = 25$, and $25 \div 5 = 5$ comes before the subtraction, so the bracket is $15 - 5 = 10$ and the value is 20. $-4$ subtracts first, $(15 - 25) \div 5 = -2$. 25 ignores the brackets and computes $2 \times 15 - 5$, and 40 adds the 5 inside the bracket instead of subtracting it.`,
      },
      {
        question: r`An exponent applies only to what it touches. What is the value of $(2 \times 3)^2 - 2 \times 3^2$?`,
        options: [r`$18$`, r`$0$`, r`$24$`, r`$306$`],
        correctAnswer: 0,
        explanation: r`$(2 \times 3)^2 = 6^2 = 36$, but in $2 \times 3^2$ only the 3 is squared: $2 \times 9 = 18$. So the value is $36 - 18 = 18$. 0 squares the whole $2 \times 3$ in the second term too, 24 doubles the 3 instead of squaring it, and 306 subtracts $36 - 2$ before multiplying by 9.`,
      },
      {
        question: r`A student wants 90 divided by the product of 3 and 5, and types $90 \div 3 \times 5$ into a calculator. What does the calculator show, and what should the student type?`,
        options: [r`6; type $(90 \div 3) \times 5$`, r`150; type $(90 \div 3) \times 5$`, r`150; type $90 \div (3 \times 5)$`, r`6; type $90 \div (3 \times 5)$`],
        correctAnswer: 2,
        explanation: r`Division and multiplication go left to right, so the calculator does $90 \div 3 = 30$ and then $30 \times 5 = 150$. To divide by the product, the student needs parentheses, $90 \div (3 \times 5) = 6$. The calculator never shows 6 for the original entry, and $(90 \div 3) \times 5$ is just the same mistake written out.`,
      },
    ],
  },
  [r`What does $|a - b|$ mean on a number line, and which numbers are 5 units from $-2$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A thermostat is set to 68 degrees, and the room may differ from the setting by at most 3 degrees. What are the lowest and highest allowed temperatures?`,
        options: [r`62 and 74`, r`65 and 71`, r`68 and 71`, r`66.5 and 69.5`],
        correctAnswer: 1,
        explanation: r`A difference of at most 3 is a distance of at most 3 from 68, so move 3 each way: $68 - 3 = 65$ and $68 + 3 = 71$. 62 and 74 move 6 each way, and 68 and 71 move in one direction only. 66.5 and 69.5 split the 3 degrees between the two sides instead of using 3 on each.`,
      },
      {
        question: r`Which of the following numbers is exactly 10 units from 6 on a number line?`,
        options: [r`$4$`, r`$-16$`, r`$10$`, r`$-4$`],
        correctAnswer: 3,
        explanation: r`The two points 10 units from 6 are $6 + 10 = 16$ and $6 - 10 = -4$, and $|-4 - 6| = 10$ confirms it. 4 is $10 - 6$, which is only 2 units from 6. $-16$ is 22 units away (it treats the center as $-6$), and 10 is the distance itself, only 4 units from 6.`,
      },
      {
        question: r`How far apart are the numbers $-9$ and $-2$ on a number line?`,
        options: [r`$7$`, r`$-7$`, r`$11$`, r`$-11$`],
        correctAnswer: 0,
        explanation: r`The distance is $|-9 - (-2)| = |-7| = 7$: from $-9$, move 7 units right to reach $-2$. 11 and $-11$ come from $-9 - 2$, which drops the negative on the $-2$. $-7$ forgets the absolute value, and a distance is never negative.`,
      },
      {
        question: r`Point $A$ is at $-6$ on a number line. Point $B$ is 15 units from $A$ and lies to the left of $A$. Where is $B$?`,
        options: [r`$9$`, r`$21$`, r`$-21$`, r`$-9$`],
        correctAnswer: 2,
        explanation: r`Moving left lowers the coordinate: $-6 - 15 = -21$, and $|-21 - (-6)| = 15$. 9 is the point 15 units to the right, $-6 + 15$. 21 drops the sign, and $-9$ subtracts 6 from 15 and then attaches a negative sign.`,
      },
      {
        question: r`Which of the following numbers is farthest from 3 on a number line?`,
        options: [r`$10$`, r`$-5$`, r`$9$`, r`$-3$`],
        correctAnswer: 1,
        explanation: r`Compare distances: $|-5 - 3| = 8$, $|10 - 3| = 7$, $|9 - 3| = 6$ and $|-3 - 3| = 6$, so $-5$ is farthest. Picking 10 confuses the largest number with the one farthest away. $-3$ and 9 are both 6 units away, closer than either of the others.`,
      },
      {
        question: r`A diver is at $-14$ meters (14 meters below sea level), and a gull flies at 9 meters above sea level. How many meters apart vertically are they?`,
        options: [r`$5$`, r`$-23$`, r`$-5$`, r`$23$`],
        correctAnswer: 3,
        explanation: r`The distance is $|9 - (-14)| = |23| = 23$ meters: 14 meters up to sea level and 9 more to the gull. 5 and $-5$ come from adding $-14 + 9$, which finds a sum, not a distance. $-23$ subtracts in the other order and forgets the absolute value.`,
      },
    ],
  },
  [r`How do you add $\frac{5}{6} + \frac{3}{8}$, and how do you subtract mixed numbers such as $3\frac{1}{4} - 1\frac{2}{3}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A hiking trail is $4\frac{2}{3}$ miles long, and Kim has hiked $1\frac{5}{6}$ miles of it. How many miles does Kim have left?`,
        options: [r`$3\frac{1}{6}$`, r`$6\frac{1}{2}$`, r`$2\frac{5}{6}$`, r`$2\frac{1}{6}$`],
        correctAnswer: 2,
        explanation: r`As improper fractions with denominator 6: $\frac{28}{6} - \frac{11}{6} = \frac{17}{6} = 2\frac{5}{6}$. $3\frac{1}{6}$ subtracts the fraction parts backwards ($\frac{5}{6} - \frac{4}{6}$) to avoid borrowing. $2\frac{1}{6}$ borrows the 1 but still subtracts the fractions backwards, and $6\frac{1}{2}$ adds the two distances.`,
      },
      {
        question: r`What number must be added to $\frac{2}{9}$ to give a total of $\frac{5}{6}$?`,
        options: [r`$\frac{19}{18}$`, r`$\frac{11}{18}$`, r`$\frac{1}{6}$`, r`$\frac{5}{27}$`],
        correctAnswer: 1,
        explanation: r`Subtract with the common denominator 18: $\frac{15}{18} - \frac{4}{18} = \frac{11}{18}$. $\frac{19}{18}$ adds the fractions instead. $\frac{1}{6}$ changes both denominators to 18 without scaling the numerators ($\frac{5 - 2}{18}$), and $\frac{5}{27}$ multiplies the two fractions instead of subtracting.`,
      },
      {
        question: r`From a board $6\frac{1}{4}$ feet long, a carpenter cuts pieces of $2\frac{1}{2}$ feet and $1\frac{3}{8}$ feet. How many feet of board are left?`,
        options: [r`$3\frac{3}{4}$`, r`$10\frac{1}{8}$`, r`$3\frac{5}{8}$`, r`$2\frac{3}{8}$`],
        correctAnswer: 3,
        explanation: r`In eighths: $\frac{50}{8} - \frac{20}{8} - \frac{11}{8} = \frac{19}{8} = 2\frac{3}{8}$ feet. $3\frac{5}{8}$ takes the $3\frac{7}{8}$ feet cut from $6\frac{1}{4}$ by subtracting the smaller fraction from the larger instead of borrowing. $3\frac{3}{4}$ leaves out the second cut, and $10\frac{1}{8}$ adds everything.`,
      },
      {
        question: r`Rain fell on three days: $\frac{1}{2}$ inch, $\frac{3}{5}$ inch and $\frac{3}{4}$ inch. What was the total rainfall, in inches?`,
        options: [r`$1\frac{17}{20}$`, r`$\frac{7}{12}$`, r`$\frac{7}{20}$`, r`$1\frac{1}{10}$`],
        correctAnswer: 0,
        explanation: r`With the common denominator 20: $\frac{10}{20} + \frac{12}{20} + \frac{15}{20} = \frac{37}{20} = 1\frac{17}{20}$ inches. $\frac{7}{12}$ adds straight across, and $\frac{7}{20}$ changes the denominators to 20 without scaling the numerators. $1\frac{1}{10}$ leaves out the third day.`,
      },
      {
        question: r`How much greater is $\frac{7}{9}$ than $\frac{5}{12}$?`,
        options: [r`$\frac{43}{36}$`, r`$\frac{1}{18}$`, r`$\frac{13}{36}$`, r`$-\frac{2}{3}$`],
        correctAnswer: 2,
        explanation: r`"How much greater" means subtract, using the common denominator 36: $\frac{28}{36} - \frac{15}{36} = \frac{13}{36}$. $\frac{43}{36}$ adds instead. $\frac{1}{18}$ uses 36 without scaling the numerators ($\frac{2}{36}$), and $-\frac{2}{3}$ subtracts straight across, $\frac{7 - 5}{9 - 12}$.`,
      },
      {
        question: r`Sam ran $2\frac{3}{4}$ kilometers, and Jo ran $\frac{5}{8}$ kilometer less than Sam. How many kilometers did they run together?`,
        options: [r`$4\frac{7}{8}$`, r`$2\frac{1}{8}$`, r`$3\frac{3}{8}$`, r`$5\frac{1}{2}$`],
        correctAnswer: 0,
        explanation: r`Jo ran $\frac{22}{8} - \frac{5}{8} = \frac{17}{8} = 2\frac{1}{8}$ kilometers, so together they ran $\frac{22}{8} + \frac{17}{8} = \frac{39}{8} = 4\frac{7}{8}$. $2\frac{1}{8}$ is Jo's distance alone. $3\frac{3}{8}$ adds the $\frac{5}{8}$ to Sam's distance, and $5\frac{1}{2}$ doubles Sam's distance.`,
      },
    ],
  },
  [r`A ribbon $5\frac{1}{4}$ yards long is cut into pieces $\frac{3}{8}$ yard long. Which operation finds the number of pieces, and how is it done?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Flip the divisor and multiply: what is $3\frac{3}{4} \div 1\frac{1}{2}$?`,
        options: [r`$5\frac{5}{8}$`, r`$\frac{2}{5}$`, r`$4\frac{1}{2}$`, r`$2\frac{1}{2}$`],
        correctAnswer: 3,
        explanation: r`As improper fractions: $\frac{15}{4} \div \frac{3}{2} = \frac{15}{4} \times \frac{2}{3} = \frac{30}{12} = 2\frac{1}{2}$. $5\frac{5}{8}$ multiplies without flipping. $\frac{2}{5}$ flips the first fraction instead of the second, and $4\frac{1}{2}$ divides the whole numbers and the fractions separately ($3 \div 1$ and $\frac{3}{4} \div \frac{1}{2}$).`,
      },
      {
        question: r`A snail crawls $\frac{3}{8}$ meter each minute. How many minutes does it take the snail to crawl $2\frac{1}{2}$ meters?`,
        options: [r`$\frac{15}{16}$`, r`$\frac{3}{20}$`, r`$6\frac{2}{3}$`, r`$1\frac{1}{15}$`],
        correctAnswer: 2,
        explanation: r`Time is distance divided by the distance per minute: $\frac{5}{2} \div \frac{3}{8} = \frac{5}{2} \times \frac{8}{3} = \frac{40}{6} = 6\frac{2}{3}$ minutes. $\frac{15}{16}$ multiplies the two amounts. $\frac{3}{20}$ flips the first fraction instead of the second, and $1\frac{1}{15}$ flips both.`,
      },
      {
        question: r`A rope $7\frac{1}{2}$ feet long is cut into 6 pieces of equal length. How long is each piece, in feet?`,
        options: [r`$1\frac{1}{4}$`, r`$\frac{4}{5}$`, r`$1\frac{1}{6}$`, r`$1\frac{1}{2}$`],
        correctAnswer: 0,
        explanation: r`Divide the length by 6, which is multiplying by $\frac{1}{6}$: $\frac{15}{2} \times \frac{1}{6} = \frac{15}{12} = 1\frac{1}{4}$ feet. $\frac{4}{5}$ divides the other way, $6 \div \frac{15}{2}$. $1\frac{1}{6}$ drops the half foot, and $1\frac{1}{2}$ divides by 5, the number of cuts, instead of the 6 pieces.`,
      },
      {
        question: r`Two fifths of an unknown quantity equals $\frac{6}{7}$. Find the quantity.`,
        options: [r`$\frac{12}{35}$`, r`$2\frac{1}{7}$`, r`$\frac{7}{15}$`, r`$\frac{16}{35}$`],
        correctAnswer: 1,
        explanation: r`Divide the known amount by the fraction: $\frac{6}{7} \div \frac{2}{5} = \frac{6}{7} \times \frac{5}{2} = \frac{30}{14} = 2\frac{1}{7}$. Check: $\frac{2}{5} \times \frac{15}{7} = \frac{6}{7}$. $\frac{12}{35}$ multiplies instead of dividing, $\frac{7}{15}$ flips the wrong fraction, and $\frac{16}{35}$ subtracts.`,
      },
      {
        question: r`A block of cheese weighing $3\frac{1}{3}$ pounds costs 12 dollars. What is the price per pound, in dollars?`,
        options: [r`$40.00$`, r`$4.00$`, r`$0.28$`, r`$3.60$`],
        correctAnswer: 3,
        explanation: r`Price per pound is dollars divided by pounds: $12 \div \frac{10}{3} = 12 \times \frac{3}{10} = 3.60$ dollars. 40.00 multiplies by $\frac{10}{3}$ instead of dividing. 4.00 divides by 3 and ignores the extra third of a pound, and 0.28 divides pounds by dollars.`,
      },
      {
        question: r`Write $\frac{3}{8} \div \frac{9}{16}$ as a single fraction in lowest terms.`,
        options: [r`$\frac{3}{2}$`, r`$\frac{2}{3}$`, r`$\frac{27}{128}$`, r`$\frac{15}{16}$`],
        correctAnswer: 1,
        explanation: r`Multiply by the reciprocal of the second fraction: $\frac{3}{8} \times \frac{16}{9} = \frac{48}{72} = \frac{2}{3}$. $\frac{3}{2}$ flips the first fraction instead, which gives the reciprocal of the answer. $\frac{27}{128}$ multiplies without flipping, and $\frac{15}{16}$ adds the fractions.`,
      },
    ],
  },
  [r`Dev reads $\frac{2}{5}$ of a book, then $\frac{1}{3}$ of the remaining pages, and 80 pages are left. How long is the book?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A gardener plants $\frac{1}{4}$ of a field with corn and then $\frac{2}{3}$ of the unplanted part with beans. What fraction of the whole field is still unplanted?`,
        options: [r`$\frac{1}{4}$`, r`$\frac{1}{12}$`, r`$\frac{1}{2}$`, r`$\frac{1}{3}$`],
        correctAnswer: 0,
        explanation: r`After the corn, $\frac{3}{4}$ is unplanted, and the beans leave $\frac{1}{3}$ of that: $\frac{3}{4} \times \frac{1}{3} = \frac{1}{4}$ of the field. $\frac{1}{12}$ subtracts both fractions from the whole field, but the $\frac{2}{3}$ is of the remainder. $\frac{1}{2}$ is the part planted with beans, and $\frac{1}{3}$ is the unplanted share of the remainder, not of the whole field.`,
      },
      {
        question: r`Rosa spends $\frac{1}{4}$ of her savings on a bike, then $\frac{1}{3}$ of the remaining savings on a helmet that costs 60 dollars. How much were her savings at the start, in dollars?`,
        options: [r`$80$`, r`$180$`, r`$720$`, r`$240$`],
        correctAnswer: 3,
        explanation: r`The helmet is $\frac{1}{3}$ of the $\frac{3}{4}$ left after the bike: $\frac{1}{3} \times \frac{3}{4} = \frac{1}{4}$ of her savings. So $\frac{1}{4}$ of the savings is 60 dollars, and the savings were $60 \div \frac{1}{4} = 240$ dollars. 180 treats the helmet as $\frac{1}{3}$ of all her savings, 80 treats the 60 dollars as the $\frac{3}{4}$ left after the bike, and 720 multiplies the two fractions as given.`,
      },
      {
        question: r`A pizza has 24 slices. Ann eats $\frac{1}{4}$ of the slices, Ben eats $\frac{1}{3}$ of the slices left, and Cal eats $\frac{1}{2}$ of the slices left after that. How many slices remain?`,
        options: [r`$0$`, r`$6$`, r`$3$`, r`$12$`],
        correctAnswer: 1,
        explanation: r`Ann leaves 18 slices, Ben eats $\frac{1}{3}$ of 18, which is 6, leaving 12, and Cal eats half of 12, leaving 6. 0 takes each fraction of all 24 slices ($6 + 8 + 12$ is more than 24). 12 stops before Cal eats, and 3 has Cal eat half of 18, skipping Ben's share.`,
      },
      {
        question: r`A school spends $\frac{1}{2}$ of its budget on salaries and $\frac{1}{3}$ of the rest on supplies, leaving 18,000 dollars. What is the whole budget, in dollars?`,
        options: [r`$27{,}000$`, r`$36{,}000$`, r`$54{,}000$`, r`$108{,}000$`],
        correctAnswer: 2,
        explanation: r`After salaries, $\frac{1}{2}$ remains, and supplies leave $\frac{2}{3}$ of that: $\frac{1}{2} \times \frac{2}{3} = \frac{1}{3}$ of the budget is 18,000 dollars, so the budget is 54,000 dollars. 108,000 subtracts $\frac{1}{2} + \frac{1}{3}$ from the whole, as if both were of the whole budget. 27,000 ignores the salaries, and 36,000 ignores the supplies.`,
      },
      {
        question: r`A reader finishes $\frac{3}{8}$ of a novel on Friday and $\frac{4}{5}$ of the remaining pages on Saturday. What fraction of the whole novel was read on Saturday?`,
        options: [r`$\frac{1}{2}$`, r`$\frac{4}{5}$`, r`$\frac{1}{8}$`, r`$\frac{3}{10}$`],
        correctAnswer: 0,
        explanation: r`Friday leaves $\frac{5}{8}$, and Saturday covers $\frac{4}{5}$ of that: $\frac{4}{5} \times \frac{5}{8} = \frac{1}{2}$ of the novel. $\frac{4}{5}$ is Saturday's share of the remainder, not of the whole book. $\frac{1}{8}$ is what is still unread, and $\frac{3}{10}$ multiplies by Friday's fraction instead of the remainder.`,
      },
      {
        question: r`Pia gives away $\frac{2}{5}$ of her stamps and then $\frac{1}{2}$ of the stamps she has left. She now has 90 stamps. How many stamps did she give away in all?`,
        options: [r`$120$`, r`$300$`, r`$210$`, r`$810$`],
        correctAnswer: 2,
        explanation: r`She keeps $\frac{3}{5} \times \frac{1}{2} = \frac{3}{10}$ of her stamps, so $\frac{3}{10}$ of the total is 90 and she started with 300. She gave away $300 - 90 = 210$. 300 is the starting number, and 120 counts only the first gift. 810 comes from subtracting $\frac{2}{5} + \frac{1}{2}$ from the whole, which gives a start of 900.`,
      },
    ],
  },
  [r`Order $\frac{4}{7}$, $0.56$, $\frac{5}{9}$ and $0.6$ from least to greatest. What is the reliable method?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Ranked from largest to smallest, which arrangement of $0.4$, $\frac{3}{8}$, $0.38$ and $\frac{5}{13}$ is correct?`,
        options: [r`$0.4,\ 0.38,\ \frac{5}{13},\ \frac{3}{8}$`, r`$0.4,\ \frac{5}{13},\ 0.38,\ \frac{3}{8}$`, r`$\frac{5}{13},\ 0.4,\ \frac{3}{8},\ 0.38$`, r`$0.38,\ 0.4,\ \frac{5}{13},\ \frac{3}{8}$`],
        correctAnswer: 1,
        explanation: r`To four places: $0.4000$, $\frac{5}{13} \approx 0.3846$, $0.3800$ and $\frac{3}{8} = 0.3750$, so the order is $0.4$, $\frac{5}{13}$, $0.38$, $\frac{3}{8}$. Putting 0.38 above $\frac{5}{13}$ misjudges $5 \div 13$ by eye, and putting 0.38 above 0.4 assumes more digits means larger. Putting $\frac{5}{13}$ first assumes bigger numbers in a fraction make it bigger.`,
      },
      {
        question: r`Which of the following fractions is closest in value to $0.7$?`,
        options: [r`$\frac{9}{13}$`, r`$\frac{2}{3}$`, r`$\frac{5}{7}$`, r`$\frac{11}{16}$`],
        correctAnswer: 0,
        explanation: r`As decimals: $\frac{9}{13} \approx 0.692$, $\frac{2}{3} \approx 0.667$, $\frac{5}{7} \approx 0.714$ and $\frac{11}{16} = 0.6875$. Their distances from 0.700 are about 0.008, 0.033, 0.014 and 0.013, so $\frac{9}{13}$ is closest. $\frac{5}{7}$ and $\frac{11}{16}$ look close by eye but are farther once every number has three places.`,
      },
      {
        question: r`Rank $0.09$, $0.1$, $\frac{2}{21}$ and $\frac{1}{12}$ by size. Which one is smallest?`,
        options: [r`$0.09$`, r`$0.1$`, r`$\frac{2}{21}$`, r`$\frac{1}{12}$`],
        correctAnswer: 3,
        explanation: r`To four places: $0.0900$, $0.1000$, $\frac{2}{21} \approx 0.0952$ and $\frac{1}{12} \approx 0.0833$, so $\frac{1}{12}$ is the least. 0.09 looks smallest because it starts with a 0 after the point, but $0.0833 < 0.0900$. 0.1 is actually the greatest of the four.`,
      },
      {
        question: r`How many of the numbers $0.49$, $\frac{5}{11}$, $0.505$, $\frac{6}{13}$ and $\frac{7}{13}$ are greater than $\frac{1}{2}$?`,
        options: [r`$1$`, r`$3$`, r`$2$`, r`$4$`],
        correctAnswer: 2,
        explanation: r`As decimals: $0.490$, $\frac{5}{11} \approx 0.455$, $0.505$, $\frac{6}{13} \approx 0.462$ and $\frac{7}{13} \approx 0.538$. Only 0.505 and $\frac{7}{13}$ are above 0.500, so the answer is 2. Counting 1 misses 0.505 by reading it as less than 0.5, and counting 3 or 4 adds fractions that only look close to one half.`,
      },
      {
        question: r`Four runners finished a race in these times, in hours: Ana $0.43$, Ben $\frac{5}{12}$, Cy $0.42$ and Di $\frac{3}{7}$. Who finished first?`,
        options: [r`Ana`, r`Ben`, r`Cy`, r`Di`],
        correctAnswer: 1,
        explanation: r`First place has the least time. To four places, $\frac{5}{12} \approx 0.4167$, $0.4200$, $\frac{3}{7} \approx 0.4286$ and $0.4300$, so Ben's time is the least. Cy has the least of the two decimals given, but $\frac{5}{12}$ is smaller still. Ana has the greatest time, which is last place, not first.`,
      },
      {
        question: r`Among the negative values $-0.6$, $-\frac{5}{8}$, $-0.59$ and $-\frac{7}{12}$, which sits farthest to the right on a number line?`,
        options: [r`$-0.6$`, r`$-\frac{5}{8}$`, r`$-0.59$`, r`$-\frac{7}{12}$`],
        correctAnswer: 3,
        explanation: r`As decimals: $-0.600$, $-0.625$, $-0.590$ and $-\frac{7}{12} \approx -0.583$. For negatives, the one closest to 0 is greatest, so $-\frac{7}{12}$ wins. $-0.59$ is close but just below $-0.583$, and $-\frac{5}{8}$ is the least because 0.625 is the largest size.`,
      },
    ],
  },
  [r`$\frac{1}{7} = 0.142857142857...$, with the block 142857 repeating. What is the 20th digit after the decimal point?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In $\frac{6}{7} = 0.857142857142...$, the block 857142 repeats. Which of the following places after the decimal point holds a 7?`,
        options: [r`the 40th`, r`the 42nd`, r`the 45th`, r`the 44th`],
        correctAnswer: 2,
        explanation: r`The 7 is the 3rd digit of the 6-digit block, so it sits in places whose remainder on division by 6 is 3. $45 \div 6 = 7$ remainder 3, so the 45th place holds a 7. The 40th has remainder 4 (a 1), the 44th has remainder 2 (a 5), and the 42nd has remainder 0, the last digit of the block (a 2).`,
      },
      {
        question: r`Written as a decimal, $\frac{5}{37}$ is $0.135135135...$. Which digit sits in the 60th place after the decimal point?`,
        options: [r`$1$`, r`$5$`, r`$3$`, r`$0$`],
        correctAnswer: 1,
        explanation: r`The block 135 has 3 digits, and $60 \div 3 = 20$ remainder 0. A remainder of 0 means the place ends a block, so the digit is the last one, 5. 1 treats a remainder of 0 as the first digit, and 3 is the middle digit. 0 reads the remainder itself as the digit.`,
      },
      {
        question: r`A decimal starts $0.25932593...$, with the block 2593 repeating forever. What is the sum of the 50th and 51st digits after the decimal point?`,
        options: [r`$14$`, r`$7$`, r`$12$`, r`$5$`],
        correctAnswer: 0,
        explanation: r`The block has 4 digits. $50 \div 4 = 12$ remainder 2, so the 50th digit is the 2nd in the block, 5, and the 51st is the 3rd, 9. Their sum is 14. 7 is $2 + 5$ and 12 is $9 + 3$, each one place off. 5 is $3 + 2$, two places off.`,
      },
      {
        question: r`In $\frac{1}{7} = 0.142857142857...$, how many times does the digit 8 appear in the first 100 digits after the decimal point?`,
        options: [r`$6$`, r`$17$`, r`$25$`, r`$16$`],
        correctAnswer: 1,
        explanation: r`$100 \div 6 = 16$ remainder 4, so the first 100 digits are 16 full blocks plus 1428. Each full block has one 8, and the partial block 1428 ends in an 8, so the count is $16 + 1 = 17$. 16 forgets to check the partial block, and 25 assumes an 8 every 4 places because 8 is the 4th digit. 6 is the block length.`,
      },
      {
        question: r`Dividing 1 by 13 gives $0.076923076923...$, and the six digits 076923 keep cycling. Find the digit in place number 1,000 after the point.`,
        options: [r`$2$`, r`$6$`, r`$9$`, r`$3$`],
        correctAnswer: 2,
        explanation: r`The block has 6 digits, and $1{,}000 \div 6 = 166$ remainder 4, so the digit is the 4th in the block, 9. 6 and 2 are the 3rd and 5th digits, each one place off. 3 is the last digit, which would need a remainder of 0.`,
      },
      {
        question: r`Written out, $\frac{8}{11} = 0.727272...$. Add up the first 15 digits after the decimal point. What total do you get?`,
        options: [r`$70$`, r`$63$`, r`$72$`, r`$65$`],
        correctAnswer: 0,
        explanation: r`The block 72 has 2 digits with sum 9, and $15 \div 2 = 7$ remainder 1. Seven full blocks give 63, and the remainder adds the first digit of the next block, 7, for 70. 63 ignores the remainder, 72 counts an eighth full block, and 65 adds the 2 instead of the 7.`,
      },
    ],
  },
  [r`Translate "42 is 30% of what number?" into an equation. What is the number, and what is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A 250-gram batch of granola contains 40 grams of sugar. What percent of the batch is sugar?`,
        options: [r`$0.16\%$`, r`$6.25\%$`, r`$625\%$`, r`$16\%$`],
        correctAnswer: 3,
        explanation: r`Part over whole: $\frac{40}{250} = 0.16$, which is $16\%$. $0.16\%$ forgets to multiply the decimal by 100. $625\%$ divides the whole by the part, and $6.25\%$ does the same and then misplaces the decimal point.`,
      },
      {
        question: r`Knowing that 15% of $x$ equals 21, compute 40% of $x$.`,
        options: [r`$140$`, r`$8.4$`, r`$56$`, r`$61$`],
        correctAnswer: 2,
        explanation: r`Translate: $0.15x = 21$, so $x = 21 \div 0.15 = 140$, and $0.40 \times 140 = 56$. 140 is $x$ itself, not 40% of it. 8.4 takes 40% of 21 instead of 40% of $x$, and 61 adds 40 to 21.`,
      },
      {
        question: r`A town has 8 residents over 100 years old, and they make up 0.5% of the town's population. What is the population?`,
        options: [r`$16$`, r`$1600$`, r`$160$`, r`$0.04$`],
        correctAnswer: 1,
        explanation: r`$0.5\% = 0.005$, so $8 = 0.005x$ and $x = 8 \div 0.005 = 1{,}600$. 160 uses 0.05, and 16 uses 0.5, each misplacing the decimal point. 0.04 multiplies $8 \times 0.005$, but the whole follows "of" and must be larger than the part.`,
      },
      {
        question: r`A recipe's 48 grams of flour is increased to 125% of the original amount. How many grams of flour does the new recipe use?`,
        options: [r`$60$`, r`$6$`, r`$173$`, r`$600$`],
        correctAnswer: 0,
        explanation: r`125% is 1.25, so the new amount is $1.25 \times 48 = 60$ grams. 6 uses 0.125, and 600 uses 12.5, each misplacing the decimal point. 173 adds 125 to 48 as if the percent were a number of grams.`,
      },
      {
        question: r`A team scored 72 points this game and 48 points last game. This game's score is what percent of last game's score?`,
        options: [r`$66.7\%$`, r`$50\%$`, r`$24\%$`, r`$150\%$`],
        correctAnswer: 3,
        explanation: r`"Of last game's score" makes 48 the whole: $72 = p \times 48$, so $p = 1.5 = 150\%$. $66.7\%$ divides the other way, $\frac{48}{72}$. $50\%$ is the percent increase, not the percent of, and $24\%$ treats the 24-point gap as a percent.`,
      },
      {
        question: r`Which equation can be solved to answer the question "What percent of 80 is 12?"`,
        options: [r`$\frac{p}{100} \cdot 12 = 80$`, r`$\frac{p}{100} \cdot 80 = 12$`, r`$\frac{12}{100} \cdot 80 = p$`, r`$\frac{80}{100} \cdot 12 = p$`],
        correctAnswer: 1,
        explanation: r`"What percent" is $\frac{p}{100}$, "of" means times, so "of 80" is $\cdot\ 80$, and "is 12" means $= 12$. That gives $\frac{p}{100} \cdot 80 = 12$, so $p = 15$. Swapping 12 and 80 puts the whole after "is". The other two compute 12% of 80 and 80% of 12, which answer different questions.`,
      },
    ],
  },
  [r`An 80-dollar coat is 25% off, and a 6% tax is charged on the sale price. What is the total, and how do percent changes made one after another combine?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A store marks up a 240-dollar television by 35%. Using a single multiplier, what is the new price, in dollars?`,
        options: [r`$324$`, r`$84$`, r`$275$`, r`$156$`],
        correctAnswer: 0,
        explanation: r`Adding 35% multiplies by $1 + 0.35 = 1.35$: $240 \times 1.35 = 324$ dollars. 84 is the markup alone, not the new price. 275 adds 35 dollars instead of 35 percent, and 156 multiplies by 0.65, which takes 35% off.`,
      },
      {
        question: r`A store takes 25% off a price and then takes 20% off the sale price. What single discount gives the same final price?`,
        options: [r`$45\%$`, r`$60\%$`, r`$22.5\%$`, r`$40\%$`],
        correctAnswer: 3,
        explanation: r`Multiply the multipliers: $0.75 \times 0.80 = 0.60$, so the final price is 60% of the original, a 40% discount. 45% adds the two discounts, but the 20% is taken of the already reduced price. 60% is what the customer pays, not the discount, and 22.5% averages the two percents.`,
      },
      {
        question: r`A bank account holds 1,000 dollars and earns 10% interest at the end of each year, added to the balance. What is the balance after 2 years, in dollars?`,
        options: [r`$1{,}100$`, r`$1{,}200$`, r`$1{,}210$`, r`$1{,}331$`],
        correctAnswer: 2,
        explanation: r`Each year multiplies the balance by 1.10: $1{,}000 \times 1.10 \times 1.10 = 1{,}210$ dollars. 1,200 adds the two 10% changes, but the second year's interest is earned on 1,100 dollars. 1,100 stops after one year, and 1,331 runs for three years.`,
      },
      {
        question: r`A meal costs 50 dollars. An 8% tax is added, and then a 20% tip is figured on the total with tax. What is the final amount paid, in dollars?`,
        options: [r`$54.00$`, r`$64.80$`, r`$64.00$`, r`$60.00$`],
        correctAnswer: 1,
        explanation: r`Each percent is taken of the amount before it, so chain the multipliers: $50 \times 1.08 \times 1.20 = 64.80$ dollars. 64.00 adds 28% to 50, which would be right only if the tip were figured on the pre-tax 50 dollars. 54.00 leaves out the tip, and 60.00 leaves out the tax.`,
      },
      {
        question: r`A car loses 20% of its value each year. If it is worth 25,000 dollars today, what will it be worth in 2 years, in dollars?`,
        options: [r`$16{,}000$`, r`$15{,}000$`, r`$20{,}000$`, r`$9{,}000$`],
        correctAnswer: 0,
        explanation: r`Each year multiplies the value by 0.80: $25{,}000 \times 0.80 \times 0.80 = 16{,}000$ dollars. 15,000 takes 40% off at once, but the second 20% comes off the lower value of 20,000 dollars. 20,000 stops after one year, and 9,000 is the total loss, not the value.`,
      },
      {
        question: r`A price is raised by 25%, and then the new price is lowered by 20%. What is the overall change from the original price?`,
        options: [r`a 5% increase`, r`a 5% decrease`, r`no net change`, r`a 45% increase`],
        correctAnswer: 2,
        explanation: r`Multiply the multipliers: $1.25 \times 0.80 = 1.00$, so the final price equals the original. A 5% increase subtracts the percents, $25 - 20$, as if they were taken of the same amount. A 5% decrease assumes an increase and a decrease always lose ground, and a 45% increase adds both percents.`,
      },
    ],
  },
  [r`A club has 200 members, and 70% are students. 20% of the students and 50% of the other members ran a race. What percent of all members ran?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A school has 300 freshmen, 200 sophomores and 500 juniors. Of these, 10% of the freshmen, 20% of the sophomores and 30% of the juniors joined a club. What percent of the 1,000 students joined?`,
        options: [r`$20\%$`, r`$22\%$`, r`$60\%$`, r`$30\%$`],
        correctAnswer: 1,
        explanation: r`Find the counts: $30 + 40 + 150 = 220$ students, and $\frac{220}{1{,}000} = 22\%$. 20% averages the three percents, which ignores that the juniors are the largest group. 60% adds them, and 30% uses only the juniors' rate.`,
      },
      {
        question: r`In a class, 60% of the students are girls. Half of the girls and a quarter of the boys wear glasses. What percent of the students who wear glasses are girls?`,
        options: [r`$75\%$`, r`$50\%$`, r`$60\%$`, r`$30\%$`],
        correctAnswer: 0,
        explanation: r`Picture 100 students: 60 girls, 30 of whom wear glasses, and 40 boys, 10 of whom wear glasses. Girls are 30 of the 40 glasses-wearers, which is 75%. 50% is the share of girls who wear glasses, 60% is the share of the class who are girls, and 30% is girls with glasses as a share of the whole class.`,
      },
      {
        question: r`A store sold 500 items, and 40% of them were shirts. Customers returned 15% of the shirts and 5% of the other items. How many items were returned in all?`,
        options: [r`$30$`, r`$50$`, r`$100$`, r`$45$`],
        correctAnswer: 3,
        explanation: r`Shirts: $0.40 \times 500 = 200$, and 15% of 200 is 30. Other items: 300, and 5% of 300 is 15. That is 45 returns. 30 counts the shirts only, 50 applies the average rate of 10% to all 500 items, and 100 applies the sum, 20%.`,
      },
      {
        question: r`Class A has 20 students, and 90% of them passed a test. Class B has 30 students, and 60% of them passed. What percent of the 50 students passed?`,
        options: [r`$75\%$`, r`$36\%$`, r`$72\%$`, r`$150\%$`],
        correctAnswer: 2,
        explanation: r`Class A: $0.90 \times 20 = 18$ passed. Class B: $0.60 \times 30 = 18$ passed. That is 36 of 50, or 72%. 75% averages the two percents, but the classes differ in size. 36% treats the count as a percent, and 150% adds the percents.`,
      },
      {
        question: r`A town has 1,000 voters, and 40% of them are under 30. In an election, 52% of all voters voted, including 70% of the voters under 30. What percent of the other voters voted?`,
        options: [r`$34\%$`, r`$40\%$`, r`$18\%$`, r`$60\%$`],
        correctAnswer: 1,
        explanation: r`Work in counts: 520 voted in all, and 70% of the 400 under 30 is 280, so $520 - 280 = 240$ of the other 600 voted, which is 40%. 34% assumes 52% is the plain average of the two rates. 18% subtracts 52% from 70%, and 60% divides 240 by the wrong group, the 400 under 30.`,
      },
      {
        question: r`At a college, 40% of the students live on campus, and 25% of the on-campus students have cars. What percent of all students are on-campus students with cars?`,
        options: [r`$15\%$`, r`$65\%$`, r`$32.5\%$`, r`$10\%$`],
        correctAnswer: 3,
        explanation: r`The 25% is of the on-campus group, so take it of 40%: $0.25 \times 0.40 = 0.10$, which is 10% of all students. Picture 100 students: 40 on campus, and 10 of those have cars. 65% adds the percents, 32.5% averages them, and 15% subtracts them.`,
      },
    ],
  },
  [r`A price rises from 60 dollars to 75 dollars, then falls back to 60 dollars. What are the two percent changes, and why do they differ?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The price of a gallon of milk fell from 4.00 dollars to 3.40 dollars. By what percent did the price decrease?`,
        options: [r`$17.6\%$`, r`$60\%$`, r`$15\%$`, r`$85\%$`],
        correctAnswer: 2,
        explanation: r`Divide the change by the original price: $\frac{0.60}{4.00} = 0.15 = 15\%$. $17.6\%$ divides by the new price, 3.40. $60\%$ treats the 60-cent drop as a percent, and $85\%$ is the new price as a percent of the old one.`,
      },
      {
        question: r`Stock X rose from 20 dollars to 25 dollars, and Stock Y rose from 50 dollars to 60 dollars. Which had the greater percent increase, and by how much?`,
        options: [r`Stock Y, by 5 percentage points`, r`Stock X, by 5 percentage points`, r`Stock X, by 3.3 percentage points`, r`Stock Y, by 10 percentage points`],
        correctAnswer: 1,
        explanation: r`Stock X rose $\frac{5}{20} = 25\%$ and Stock Y rose $\frac{10}{50} = 20\%$, so X is ahead by 5 percentage points. Choosing Y looks at the dollar gains, 10 dollars against 5, instead of dividing by each starting price. The 3.3 comes from dividing by the new prices: $\frac{5}{25} = 20\%$ and $\frac{10}{60} \approx 16.7\%$.`,
      },
      {
        question: r`A town's population grew from 4,000 to 10,000. By what percent did the population increase?`,
        options: [r`$250\%$`, r`$60\%$`, r`$40\%$`, r`$150\%$`],
        correctAnswer: 3,
        explanation: r`The increase is 6,000, and the original is 4,000: $\frac{6{,}000}{4{,}000} = 1.5 = 150\%$. 250% is the new population as a percent of the old, not the increase. 60% divides the increase by the new population, and 40% is the old population as a percent of the new.`,
      },
      {
        question: r`After an increase of 12 dollars, the price of a pair of shoes is 60 dollars. By what percent did the price increase?`,
        options: [r`$25\%$`, r`$20\%$`, r`$12\%$`, r`$125\%$`],
        correctAnswer: 0,
        explanation: r`The original price was $60 - 12 = 48$ dollars, and the change is divided by the original: $\frac{12}{48} = 25\%$. 20% divides by the new price, 60. 12% treats the dollar change as a percent, and 125% is the new price as a percent of the old.`,
      },
      {
        question: r`A school's pass rate on a test rose from 50% to 60%. By what percent did the pass rate increase?`,
        options: [r`$10\%$`, r`$16.7\%$`, r`$20\%$`, r`$120\%$`],
        correctAnswer: 2,
        explanation: r`The change is 10 percentage points, and the original rate is 50: $\frac{10}{50} = 20\%$. $10\%$ is the change in percentage points, not the percent change. $16.7\%$ divides by the new rate, 60, and $120\%$ is the new rate as a percent of the old.`,
      },
      {
        question: r`A cup of coffee went up in price from 2.40 dollars to 2.70 dollars. What was the percent increase?`,
        options: [r`$12.5\%$`, r`$11.1\%$`, r`$30\%$`, r`$112.5\%$`],
        correctAnswer: 0,
        explanation: r`The change is 0.30 dollars, and the original price is 2.40 dollars: $\frac{0.30}{2.40} = 0.125 = 12.5\%$. $11.1\%$ divides by the new price, 2.70. $30\%$ treats the 30-cent change as a percent, and $112.5\%$ is the new price as a percent of the old.`,
      },
    ],
  },
  [r`After a 15% discount, a bike costs 340 dollars. What was the original price, and what is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Including a 6% sales tax, the receipt for a pair of headphones totals 79.50 dollars. What were the headphones priced at before the tax was added, in dollars?`,
        options: [r`$73.50$`, r`$74.73$`, r`$84.27$`, r`$75.00$`],
        correctAnswer: 3,
        explanation: r`The total is 106% of the price: $1.06x = 79.50$, so $x = 79.50 \div 1.06 = 75.00$ dollars. 74.73 takes 6% off the total, but the tax was 6% of the lower price. 84.27 multiplies by 1.06 instead of dividing, and 73.50 subtracts 6 dollars.`,
      },
      {
        question: r`After a 10% decrease, a town's population is 5,400. What was the population before the decrease?`,
        options: [r`$6{,}000$`, r`$5{,}940$`, r`$4{,}860$`, r`$4{,}909$`],
        correctAnswer: 0,
        explanation: r`The new population is 90% of the old: $0.90x = 5{,}400$, so $x = 6{,}000$. 5,940 adds 10% of 5,400, but the decrease was 10% of the old population. 4,860 takes another 10% off, and 4,909 divides by 1.10, the multiplier for an increase.`,
      },
      {
        question: r`A lamp's price is marked up 20%, and then the new price is discounted 25%. The lamp now sells for 45 dollars. What was the original price, in dollars?`,
        options: [r`$45.00$`, r`$54.00$`, r`$50.00$`, r`$47.37$`],
        correctAnswer: 2,
        explanation: r`The combined multiplier is $1.20 \times 0.75 = 0.90$, so $0.90x = 45$ and $x = 50.00$ dollars. 47.37 nets the percents to a 5% cut and divides by 0.95. 54.00 multiplies 45 by 1.20, and 45.00 assumes the two changes cancel.`,
      },
      {
        question: r`A store marks up the cost of a chair by 40% and sells it for 84 dollars. What did the chair cost the store, in dollars?`,
        options: [r`$50.40$`, r`$60.00$`, r`$117.60$`, r`$44.00$`],
        correctAnswer: 1,
        explanation: r`The selling price is 140% of the cost: $1.40x = 84$, so $x = 84 \div 1.40 = 60.00$ dollars. 50.40 takes 40% off 84, but the markup was 40% of the cost. 117.60 multiplies by 1.40 instead of dividing, and 44.00 subtracts 40 dollars.`,
      },
      {
        question: r`After 2.5% interest is added, a savings balance is 820 dollars. What was the balance before the interest, in dollars?`,
        options: [r`$799.50$`, r`$817.50$`, r`$840.50$`, r`$800.00$`],
        correctAnswer: 3,
        explanation: r`The new balance is 102.5% of the old: $1.025x = 820$, so $x = 820 \div 1.025 = 800.00$ dollars. 799.50 takes 2.5% of 820 off, but the interest was 2.5% of the old balance. 840.50 multiplies by 1.025, and 817.50 subtracts 2.5 dollars.`,
      },
      {
        question: r`A used car sold for 12,750 dollars, which was 15% less than the asking price. What was the asking price, in dollars?`,
        options: [r`$14{,}662.50$`, r`$15{,}000.00$`, r`$10{,}837.50$`, r`$85{,}000.00$`],
        correctAnswer: 1,
        explanation: r`The selling price is 85% of the asking price: $0.85x = 12{,}750$, so $x = 15{,}000$ dollars. 14,662.50 adds 15% of 12,750, but the 15% was of the asking price. 10,837.50 takes another 15% off, and 85,000.00 divides by 0.15 instead of 0.85.`,
      },
    ],
  },
}
