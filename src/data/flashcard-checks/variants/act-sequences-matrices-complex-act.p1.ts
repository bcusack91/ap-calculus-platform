import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-sequences-matrices-complex-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`How do you find the $n$th term of an arithmetic sequence? Find the 30th term of $7, 12, 17, 22, \ldots$`]: {
    kind: 'calc',
    more: [
      {
        question: r`The odd-numbered houses on one side of a street are numbered 101, 103, 105, and so on, in order. What is the number of the 60th house on that side?`,
        options: [r`$221$`, r`$219$`, r`$217$`, r`$118$`],
        correctAnswer: 1,
        explanation: r`The house numbers go up by $d = 2$, and the 60th house is 59 steps from the first: $101 + 59(2) = 219$. The number 221 takes 60 steps and 217 takes 58. The number 118 is $59(2)$ without the starting 101.`,
      },
      {
        question: r`A list starts $-15, -11, -7, \ldots$ and keeps adding the same amount. Counting from the start, which entry is the first positive number?`,
        options: [r`The 4th entry`, r`The 6th entry`, r`The 3rd entry`, r`The 5th entry`],
        correctAnswer: 3,
        explanation: r`The common difference is $-11 - (-15) = 4$, so the entries are $-15, -11, -7, -3, 1$. The 5th entry, 1, is the first positive one. The 4th entry is still $-3$, and the 3rd is $-7$. The 6th entry, 5, is positive but is not the first.`,
      },
      {
        question: r`A finite list of numbers starts at 6, goes up by 4 each time, and ends at 150. How many numbers are in the list?`,
        options: [r`$36$`, r`$38$`, r`$37$`, r`$39$`],
        correctAnswer: 2,
        explanation: r`With $d = 4$, the climb from 6 to 150 is $144 \div 4 = 36$ steps, and 36 steps join 37 numbers. The answer 36 counts the steps instead of the numbers. The answer 39 divides $150 + 6$ by 4, and 38 adds 2 to the steps instead of 1.`,
      },
      {
        question: r`A savings balance grows by 4 dollars every week. In week 20 the balance is 110 dollars. What was the balance, in dollars, in week 1?`,
        options: [r`$34$`, r`$30$`, r`$38$`, r`$91$`],
        correctAnswer: 0,
        explanation: r`Week 20 is 19 steps after week 1, so the week-1 balance is $110 - 19(4) = 34$. The value 30 subtracts 20 differences and 38 subtracts only 18. The value 91 subtracts 19 without multiplying it by the common difference.`,
      },
      {
        question: r`A runner covers 3.2 kilometers on day 1 of a training plan and adds 400 meters each day after that. How many kilometers does the runner cover on day 10?`,
        options: [r`$7.2$`, r`$3.6$`, r`$6.4$`, r`$6.8$`],
        correctAnswer: 3,
        explanation: r`The daily increase is 400 meters, or 0.4 kilometer, and day 10 is 9 steps after day 1: $3.2 + 9(0.4) = 6.8$. The value 7.2 takes 10 steps and 6.4 takes 8. The value 3.6 is $9(0.4)$ with the first day's 3.2 left off.`,
      },
      {
        question: r`Which formula produces the numbers $5, 9, 13, 17, \ldots$ when $n = 1, 2, 3, 4, \ldots$ is substituted?`,
        options: [r`$4n + 5$`, r`$4n + 1$`, r`$5n + 4$`, r`$4n - 1$`],
        correctAnswer: 1,
        explanation: r`Here $a_1 = 5$ and $d = 4$, so $a_n = 5 + (n - 1)(4) = 4n - 4 + 5 = 4n + 1$. Check: $n = 1$ gives 5. The expression $4n + 5$ takes $n$ steps instead of $n - 1$, and $5n + 4$ swaps the first term and the difference. The expression $4n - 1$ comes from a sign slip when distributing.`,
      },
    ],
  },
  [r`In an arithmetic sequence the 3rd term is 11 and the 8th term is 46. How do you find the common difference and the 1st term?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A thermometer reading changes by the same amount every hour. It reads 7 degrees at hour 2 and $-13$ degrees at hour 6. By how many degrees does the reading change each hour?`,
        options: [r`$-4$`, r`$5$`, r`$-5$`, r`$4$`],
        correctAnswer: 2,
        explanation: r`From hour 2 to hour 6 is 4 steps, and the change is $-13 - 7 = -20$, so each step is $-20 \div 4 = -5$. Dividing by 5, the number of hours counted, gives $-4$. The values 5 and 4 drop the negative sign, but the reading is falling.`,
      },
      {
        question: r`A gym raises its monthly fee by the same number of dollars each year. The fee is 34 dollars in year 2 and 49 dollars in year 7. In which year will the fee be 70 dollars?`,
        options: [r`Year 14`, r`Year 12`, r`Year 13`, r`Year 15`],
        correctAnswer: 0,
        explanation: r`Years 2 to 7 are 5 steps covering 15 dollars, so the fee rises 3 dollars a year. Reaching 70 from 34 takes $36 \div 3 = 12$ more steps, so year $2 + 12 = 14$. Year 12 is the number of steps, not the year. Year 13 adds the 12 steps to year 1 instead of year 2, and year 15 goes one step too far.`,
      },
      {
        question: r`Fence posts climb a slope, each post the same height above the one before it. Post 4 stands 10 meters up and post 10 stands 28 meters up. How high up is post 7?`,
        options: [r`$16$`, r`$22$`, r`$38$`, r`$19$`],
        correctAnswer: 3,
        explanation: r`Six steps cover $28 - 10 = 18$ meters, so each step is 3 meters, and post 7 is 3 steps past post 4: $10 + 3(3) = 19$. It is also the average of 10 and 28, since it sits halfway. The value 16 takes 2 steps and 22 takes 4. The value 38 adds the two terms without halving.`,
      },
      {
        question: r`A tank drains so that its water level drops by the same amount each hour. At the end of hour 2 the level is 140 centimeters, and at the end of hour 9 it is 98 centimeters. By how many millimeters does the level drop each hour?`,
        options: [r`$6$ millimeters`, r`$60$ millimeters`, r`$600$ millimeters`, r`$52.5$ millimeters`],
        correctAnswer: 1,
        explanation: r`Hours 2 to 9 are 7 steps, and the level drops $140 - 98 = 42$ centimeters, so it drops 6 centimeters, or 60 millimeters, each hour. The value 6 millimeters skips the conversion, and 600 millimeters multiplies by 100 instead of 10. The value 52.5 divides 42 by 8, the number of hours counted, instead of 7 steps.`,
      },
      {
        question: r`In a stadium section, each row's first seat number is the same amount higher than the row before. Row 3 starts with seat 17 and row 9 starts with seat 47. Which row starts with seat 102?`,
        options: [r`$19$`, r`$21$`, r`$20$`, r`$17$`],
        correctAnswer: 2,
        explanation: r`Six steps cover 30, so each row adds 5. Reaching 102 from 17 takes $85 \div 5 = 17$ steps, so the row is $3 + 17 = 20$. The value 17 is the number of steps, not the row. The value 19 counts steps from row 1 (seat 7) and forgets to add 1, and 21 goes one too far.`,
      },
      {
        question: r`A list adds the same number at each step. Its 4th entry is 2 and its 9th entry is $-18$. What do its 1st and 2nd entries add up to?`,
        options: [r`$24$`, r`$-16$`, r`$32$`, r`$28$`],
        correctAnswer: 0,
        explanation: r`Five steps cover $-20$, so $d = -4$. Stepping back from the 4th entry: the 2nd is $2 + 2(4) = 10$ and the 1st is 14, so the sum is 24. Using $d = +4$ gives $-10$ and $-6$, a sum of $-16$. Stepping back 4 times instead of 3 gives 18 and 14, a sum of 32, and 28 is just twice the 1st entry.`,
      },
    ],
  },
  [r`How do you add up an arithmetic series? A display has 4 cans in the top row and 3 more cans in each row below. How many cans are in 12 rows?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A pile of logs has 20 logs in its bottom row, and each row above has 1 fewer log than the row below it. The top row has 6 logs. How many logs are in the pile?`,
        options: [r`$182$`, r`$210$`, r`$390$`, r`$195$`],
        correctAnswer: 3,
        explanation: r`The rows run from 20 down to 6, which is 15 rows, so the total is $\frac{15}{2}(20 + 6) = 15 \times 13 = 195$. The value 182 counts only 14 rows, and 210 continues the pile up to a top row of 1 log. The value 390 forgets to divide by 2.`,
      },
      {
        question: r`A stair-step pattern uses 3 blocks in column 1, 7 in column 2, 11 in column 3, and so on. A finished pattern uses 210 blocks in all. How many columns does it have?`,
        options: [r`$9$`, r`$10$`, r`$11$`, r`$12$`],
        correctAnswer: 1,
        explanation: r`For 10 columns the last column has $3 + 9(4) = 39$ blocks, and the total is $\frac{10}{2}(3 + 39) = 5 \times 42 = 210$. Nine columns give $\frac{9}{2}(3 + 35) = 171$, 11 columns give $\frac{11}{2}(3 + 43) = 253$, and 12 columns give $6(3 + 47) = 300$. Only 10 works.`,
      },
      {
        question: r`Nine numbers are evenly spaced. The smallest is 5, and together they add up to 153. What is the largest of the nine?`,
        options: [r`$34$`, r`$17$`, r`$29$`, r`$12$`],
        correctAnswer: 2,
        explanation: r`Set $\frac{9}{2}(5 + L) = 153$: then $5 + L = 34$, so $L = 29$. The value 34 is the smallest plus the largest, before subtracting 5. The value 17 is the average number, $153 \div 9$, and 12 subtracts 5 from that average without doubling it.`,
      },
      {
        question: r`A worker's yearly bonus starts at 200 dollars and rises by 50 dollars each year. What is the total, in dollars, of the worker's first 8 bonuses?`,
        options: [r`$3{,}000$`, r`$3{,}200$`, r`$6{,}000$`, r`$550$`],
        correctAnswer: 0,
        explanation: r`The 8th bonus is $200 + 7(50) = 550$ dollars, so the total is $\frac{8}{2}(200 + 550) = 4 \times 750 = 3{,}000$. The value 550 is the 8th bonus alone. Using 8 steps makes the last bonus 600 and the total 3,200, and 6,000 forgets to halve.`,
      },
      {
        question: r`On day 1 of a plan, a swimmer swims 800 meters. Each day after that, the swimmer swims 200 meters more than the day before. How many kilometers does the swimmer swim in total over the first 10 days?`,
        options: [r`$18$`, r`$34$`, r`$2.6$`, r`$17$`],
        correctAnswer: 3,
        explanation: r`Day 10 is $800 + 9(200) = 2{,}600$ meters, so the total is $\frac{10}{2}(800 + 2{,}600) = 17{,}000$ meters, which is 17 kilometers. The value 2.6 is day 10 alone. Taking 10 steps gives a last day of 2,800 meters and a total of 18 kilometers, and 34 forgets to halve.`,
      },
      {
        question: r`A list of 20 evenly spaced numbers has a smallest and a largest number that add to 47. What is the total of all 20 numbers?`,
        options: [r`$940$`, r`$470$`, r`$235$`, r`$893$`],
        correctAnswer: 1,
        explanation: r`The total is the count times the average of the smallest and largest: $\frac{20}{2}(47) = 470$. The value 940 forgets to halve, and 235 halves twice. The value 893 uses 19 numbers instead of 20.`,
      },
    ],
  },
  [r`How do you find the common ratio and the $n$th term of a geometric sequence? Find the 6th term of $3, 6, 12, \ldots$, and $r$ when $a_1 = 80$ and $a_4 = 10$.`]: {
    kind: 'calc',
    more: [
      {
        question: r`A list starts at $-2$, and each later number is $-3$ times the number before it. What is the 4th number in the list?`,
        options: [r`$-54$`, r`$-162$`, r`$54$`, r`$-11$`],
        correctAnswer: 2,
        explanation: r`Three steps: $-2 \cdot (-3)^3 = -2 \cdot (-27) = 54$. A negative ratio flips the sign each step: $-2, 6, -18, 54$. The value $-54$ treats $(-3)^3$ as 27, and $-162$ is the 5th number. The value $-11$ adds $-3$ three times, as if the sequence were arithmetic.`,
      },
      {
        question: r`A colony of cells doubles every day. On day 4 it has 96 cells. How many cells did it have on day 1?`,
        options: [r`$12$`, r`$24$`, r`$48$`, r`$90$`],
        correctAnswer: 0,
        explanation: r`Day 4 is 3 steps after day 1, so the day-1 count times $2^3$ is 96, and $96 \div 8 = 12$. Dividing by $2^2$ gives 24 and dividing by 2 once gives 48. The value 90 subtracts 2 three times, treating the sequence as arithmetic.`,
      },
      {
        question: r`Starting with 5 and multiplying by 3 each time gives the list $5, 15, 45, \ldots$. Counting 5 as entry 1, which entry is $3{,}645$?`,
        options: [r`Entry 6`, r`Entry 7`, r`Entry 8`, r`Entry 9`],
        correctAnswer: 1,
        explanation: r`The ratio is 3, and $3{,}645 \div 5 = 729 = 3^6$. So the number is 6 steps after entry 1, which makes it entry 7. Entry 6 mistakes the exponent (the number of steps) for the position. Entries 8 and 9 are $5 \cdot 3^7$ and $5 \cdot 3^8$, which are much larger.`,
      },
      {
        question: r`A sheet of paper is 0.1 millimeter thick. Each time the stack is folded in half, its thickness doubles. How many centimeters thick is the stack after 8 folds?`,
        options: [r`$1.28$`, r`$25.6$`, r`$5.12$`, r`$2.56$`],
        correctAnswer: 3,
        explanation: r`Each fold multiplies by 2, so after 8 folds the thickness is $0.1 \cdot 2^8 = 25.6$ millimeters, which is 2.56 centimeters. The value 25.6 skips the conversion from millimeters. The value 1.28 uses $2^7$, and 5.12 uses $2^9$.`,
      },
      {
        question: r`A town's monthly internet traffic doubles each month. How many times as much traffic does it carry in month 10 as in month 7?`,
        options: [r`$6$`, r`$16$`, r`$8$`, r`$3$`],
        correctAnswer: 2,
        explanation: r`From month 7 to month 10 is 3 steps, and each step multiplies by 2, so the factor is $2^3 = 8$. The value 6 multiplies 2 by 3 instead of raising 2 to the 3rd power. The value 16 counts 4 steps, and 3 is the number of steps itself.`,
      },
      {
        question: r`Each number in a list is the previous number multiplied by the same constant. The 2nd number is 48 and the 5th is $-6$. What is the constant?`,
        options: [r`$-0.5$`, r`$0.5$`, r`$-0.125$`, r`$-2$`],
        correctAnswer: 0,
        explanation: r`From the 2nd number to the 5th is 3 steps, so $48r^3 = -6$, $r^3 = -\frac{1}{8}$, and $r = -\frac{1}{2} = -0.5$. The value 0.5 drops the sign, and the numbers must alternate in sign. The value $-0.125$ forgets the cube root, and $-2$ divides 48 by $-6$, flipping the ratio.`,
      },
    ],
  },
  [r`How do you find the sum of the first few terms of a geometric sequence? A ball's first bounce is 54 inches and each bounce is $\frac{2}{3}$ of the one before. What is the total of the first 4 bounces?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In the list $6, -12, 24, \ldots$, each number is $-2$ times the one before. What is the total of the first 5 numbers?`,
        options: [r`$186$`, r`$96$`, r`$-30$`, r`$66$`],
        correctAnswer: 3,
        explanation: r`The numbers are $6, -12, 24, -48, 96$, and they add to 66. The value 186 ignores the negative signs. The value 96 is the 5th number alone, and $-30$ adds only the first 4.`,
      },
      {
        question: r`A pendulum's first swing covers 64 centimeters, and each swing after that covers $\frac{3}{4}$ of the distance of the swing before it. What is the total distance of the first 4 swings?`,
        options: [r`$148$`, r`$256$`, r`$175$`, r`$27$`],
        correctAnswer: 2,
        explanation: r`The swings are $64, 48, 36, 27$, and they add to 175 centimeters. The value 27 is the 4th swing alone, and 148 adds only 3 swings. The value 256, from $64 \div \frac{1}{4}$, is the total the swings approach if they go on forever, not the first 4.`,
      },
      {
        question: r`A plant's height is multiplied by the same positive factor each month. It measures 5 centimeters at first, and its first 3 monthly measurements add to 65 centimeters. What is the factor?`,
        options: [r`$3$`, r`$2$`, r`$4$`, r`$6$`],
        correctAnswer: 0,
        explanation: r`Write out the measurements for each choice. A factor of 3 gives $5 + 15 + 45 = 65$. A factor of 2 gives $5 + 10 + 20 = 35$, a factor of 4 gives $5 + 20 + 80 = 105$, and a factor of 6 gives $5 + 30 + 180 = 215$.`,
      },
      {
        question: r`In round 1 of a phone tree, 4 people are called. In each later round, every person called in the round before calls 4 new people. After 4 rounds, how many people have been called in all?`,
        options: [r`$256$`, r`$340$`, r`$84$`, r`$1{,}364$`],
        correctAnswer: 1,
        explanation: r`The rounds call $4, 16, 64, 256$ people, and the total is 340. The value 256 is round 4 alone. The value 84 adds only 3 rounds, and 1,364 adds a 5th round of 1,024.`,
      },
      {
        question: r`A savings game puts 1 cent in a jar on day 1 and doubles the amount added each day: 2 cents on day 2, 4 cents on day 3, and so on. How many dollars are in the jar after day 10?`,
        options: [r`$5.12$`, r`$102.30$`, r`$10.23$`, r`$20.47$`],
        correctAnswer: 2,
        explanation: r`The deposits are $1, 2, 4, \ldots, 512$ cents, and they add to 1,023 cents, which is 10.23 dollars. The value 5.12 is the day-10 deposit alone. The value 102.30 divides by 10 instead of 100, and 20.47 adds an 11th day.`,
      },
      {
        question: r`A charity raises 10 thousand dollars in its first month, and each later month brings in half as much as the month before. How many thousand dollars does it raise in its first 4 months?`,
        options: [r`$1.25$`, r`$17.5$`, r`$20$`, r`$18.75$`],
        correctAnswer: 3,
        explanation: r`The months bring in $10, 5, 2.5, 1.25$ thousand, which add to 18.75. The value 1.25 is month 4 alone, and 17.5 adds only 3 months. The value 20 is the total the sums approach but never reach.`,
      },
    ],
  },
  [r`What are the dimensions of $\begin{bmatrix} 4 & -1 & 0 \\ 2 & 5 & 7 \end{bmatrix}$, and in which order are dimensions written?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A matrix has 12 entries arranged in exactly 3 columns. What are the dimensions of the matrix?`,
        options: [r`$3 \times 4$`, r`$4 \times 3$`, r`$12 \times 3$`, r`$1 \times 12$`],
        correctAnswer: 1,
        explanation: r`Three columns holding 12 entries means $12 \div 3 = 4$ rows, and dimensions are rows × columns: $4 \times 3$. Writing $3 \times 4$ puts the columns first. The shape $12 \times 3$ would hold 36 entries, and $1 \times 12$ has 12 columns, not 3.`,
      },
      {
        question: r`In the matrix $\begin{bmatrix} 9 & 2 & 4 & 1 \\ 0 & 6 & 3 & 8 \end{bmatrix}$, which entry is in row 2, column 3?`,
        options: [r`$4$`, r`$6$`, r`$3$`, r`$8$`],
        correctAnswer: 2,
        explanation: r`Rows run across and columns run down. Row 2 is $0, 6, 3, 8$, and its 3rd entry is 3. The entry 4 is in row 1, column 3. The entry 6 is in row 2, column 2, and 8 is the last entry of row 2.`,
      },
    ],
  },
  [r`If $A = \begin{bmatrix} 2 & 0 \\ -1 & 3 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & -4 \\ 5 & 2 \end{bmatrix}$, how do you find $3A - 2B$, and how do you solve a matrix equation for an unknown entry?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Let $M = \begin{bmatrix} -2 & 6 \\ 3 & -5 \end{bmatrix}$ and $N = \begin{bmatrix} 4 & -1 \\ -3 & 2 \end{bmatrix}$. In the matrix $3M - 2N$, what number sits in row 2, column 1?`,
        options: [r`$3$`, r`$6$`, r`$15$`, r`$12$`],
        correctAnswer: 2,
        explanation: r`Only the matching entries matter: $3(3) - 2(-3) = 9 + 6 = 15$. The value 3 is $9 - 6$, which loses the double negative. The value 6 is $3 - (-3)$ with both scalars skipped, and 12 is $9 - (-3)$ with the scalar on $N$ skipped.`,
      },
      {
        question: r`Suppose $-2\begin{bmatrix} x & 4 \\ 1 & y \end{bmatrix} + \begin{bmatrix} 3 & 8 \\ 2 & 1 \end{bmatrix} = \begin{bmatrix} -5 & 0 \\ 0 & 9 \end{bmatrix}$. Find $x$ and $y$ by matching entries. What is $xy$?`,
        options: [r`$16$`, r`$-16$`, r`$-64$`, r`$-4$`],
        correctAnswer: 1,
        explanation: r`Match entries: $-2x + 3 = -5$ gives $x = 4$, and $-2y + 1 = 9$ gives $y = -4$, so $xy = -16$. Ignoring the scalar gives $x = -8$ and $y = 8$, a product of $-64$. Dropping the sign of $y$ gives 16, and writing $-2x = -2$ in the first equation gives $x = 1$ and a product of $-4$.`,
      },
      {
        question: r`Two matrices $A$ and $B$ satisfy $A + B = \begin{bmatrix} 5 & 1 \\ -2 & 7 \end{bmatrix}$, and $A = \begin{bmatrix} 2 & -3 \\ 4 & 7 \end{bmatrix}$. Which matrix is $B$?`,
        options: [r`$\begin{bmatrix} 3 & 4 \\ -6 & 0 \end{bmatrix}$`, r`$\begin{bmatrix} 7 & -2 \\ 2 & 14 \end{bmatrix}$`, r`$\begin{bmatrix} -3 & -4 \\ 6 & 0 \end{bmatrix}$`, r`$\begin{bmatrix} 3 & -2 \\ -6 & 0 \end{bmatrix}$`],
        correctAnswer: 0,
        explanation: r`Subtract $A$ from the sum, entry by entry, to get $5 - 2 = 3$, $1 - (-3) = 4$, $-2 - 4 = -6$, and $7 - 7 = 0$. Rows $7, -2$ and $2, 14$ add $A$ instead of subtracting it, and rows $-3, -4$ and $6, 0$ subtract in the reverse order. Rows $3, -2$ and $-6, 0$ lose the double negative in the top-right entry.`,
      },
      {
        question: r`Find the scalar $c$ that makes this equation true, comparing entry by entry: $\begin{bmatrix} 6 & -1 \\ 2 & 4 \end{bmatrix} + c\begin{bmatrix} 1 & 3 \\ 0 & -2 \end{bmatrix} = \begin{bmatrix} 3 & -10 \\ 2 & 10 \end{bmatrix}$.`,
        options: [r`$3$`, r`$-9$`, r`$9$`, r`$-3$`],
        correctAnswer: 3,
        explanation: r`The top-left entries give $6 + c = 3$, so $c = -3$, and the others agree: $-1 + 3(-3) = -10$ and $4 - 2(-3) = 10$. The value 3 drops the sign. The value $-9$ is $3c$ from the top-right entry, before dividing by 3, and 9 makes both mistakes.`,
      },
      {
        question: r`A furniture maker's daily output is $D = \begin{bmatrix} 40 & 25 \\ 30 & 12 \end{bmatrix}$ (rows: chairs, tables; columns: oak, pine). In a 5-day week it builds $5D$ and ships $S = \begin{bmatrix} 180 & 110 \\ 150 & 36 \end{bmatrix}$. In $5D - S$, the items left at the end of the week, what is the entry for pine tables?`,
        options: [r`$-24$`, r`$24$`, r`$96$`, r`$60$`],
        correctAnswer: 1,
        explanation: r`Pine tables are row 2, column 2: $5(12) - 36 = 60 - 36 = 24$. The value $-24$ skips the scalar, $12 - 36$. The value 96 adds instead of subtracting, and 60 is the week's pine tables built, before subtracting the ones shipped.`,
      },
      {
        question: r`Subtracting entry by entry, which matrix equals the difference $\begin{bmatrix} -3 & 7 \\ 2 & -6 \end{bmatrix} - \begin{bmatrix} -5 & 9 \\ -4 & -1 \end{bmatrix}$?`,
        options: [r`$\begin{bmatrix} -8 & 16 \\ -2 & -7 \end{bmatrix}$`, r`$\begin{bmatrix} 2 & -2 \\ -2 & -5 \end{bmatrix}$`, r`$\begin{bmatrix} 2 & -2 \\ 6 & -5 \end{bmatrix}$`, r`$\begin{bmatrix} -2 & 2 \\ -6 & 5 \end{bmatrix}$`],
        correctAnswer: 2,
        explanation: r`Entry by entry: $-3 - (-5) = 2$, $7 - 9 = -2$, $2 - (-4) = 6$, and $-6 - (-1) = -5$. Rows $-8, 16$ and $-2, -7$ add the matrices. Rows $2, -2$ and $-2, -5$ write $2 - (-4)$ as $-2$, and rows $-2, 2$ and $-6, 5$ subtract in the reverse order.`,
      },
    ],
  },
  [r`When can the matrix product $AB$ be found, and what size is it? Try $(2 \times 3)(3 \times 4)$ and $(3 \times 4)(2 \times 3)$.`]: {
    kind: 'calc',
    more: [
      {
        question: r`Matrix $A$ is a single column with 3 entries ($3 \times 1$), and matrix $B$ is a single row with 3 entries ($1 \times 3$). What are the dimensions of the product $BA$?`,
        options: [r`$3 \times 3$`, r`$3 \times 1$`, r`$1 \times 3$`, r`$1 \times 1$`],
        correctAnswer: 3,
        explanation: r`For $BA$, write $B$ first: $(1 \times 3)(3 \times 1)$. The inner 3s match, and the outer numbers give a $1 \times 1$ product, a single number. The size $3 \times 3$ belongs to $AB$, the other order. The sizes $3 \times 1$ and $1 \times 3$ just copy one of the factors.`,
      },
      {
        question: r`Matrices $P$ and $Q$ both have dimensions $2 \times 3$. Which of the products $PQ$ and $QP$ can be found?`,
        options: [r`Neither product`, r`$PQ$ only`, r`$QP$ only`, r`Both products`],
        correctAnswer: 0,
        explanation: r`Either order gives $(2 \times 3)(2 \times 3)$, and the inner numbers 3 and 2 do not match, so neither product is defined. Matching dimensions are what addition needs, not multiplication. Since both orders look the same, one order cannot work while the other fails.`,
      },
      {
        question: r`A grid $R$ has 5 rows and 3 columns. Another grid $S$ must multiply with $R$ in either order, as $RS$ and as $SR$. What size, rows by columns, must $S$ be?`,
        options: [r`$5 \times 3$`, r`$3 \times 5$`, r`$3 \times 3$`, r`$5 \times 5$`],
        correctAnswer: 1,
        explanation: r`For $RS$, $(5 \times 3)(m \times n)$ needs $m = 3$. For $SR$, $(m \times n)(5 \times 3)$ needs $n = 5$. So $S$ is $3 \times 5$. A $5 \times 3$ matrix fails both orders, a $3 \times 3$ matrix allows only $RS$, and a $5 \times 5$ matrix allows only $SR$.`,
      },
      {
        question: r`How many entries are in the product $\begin{bmatrix} 1 \\ 2 \\ 3 \\ 4 \end{bmatrix}\begin{bmatrix} 5 & 6 & 7 & 8 \end{bmatrix}$, a column times a row?`,
        options: [r`$1$`, r`$4$`, r`$16$`, r`$8$`],
        correctAnswer: 2,
        explanation: r`The dimensions are $(4 \times 1)(1 \times 4)$. The inner 1s match, and the outer numbers make the product $4 \times 4$, with 16 entries. One entry is what the other order, a row times a column, would give. The values 4 and 8 count one factor's entries or add the two.`,
      },
      {
        question: r`A grid $A$ with $m$ rows and 3 columns times a grid $B$ with 3 rows and 6 columns gives a result holding 24 numbers. What is $m$?`,
        options: [r`$8$`, r`$6$`, r`$3$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`The product's size is the outer numbers, $m \times 6$, so $6m = 24$ and $m = 4$. The value 8 divides 24 by the inner 3 instead of the outer 6. The values 6 and 3 are dimensions already given, not the missing one.`,
      },
      {
        question: r`Grid $C$ has 2 rows and 4 columns. What size must grid $D$ be so that $CD$ comes out with 2 rows and 7 columns?`,
        options: [r`$4 \times 7$`, r`$7 \times 4$`, r`$2 \times 7$`, r`$7 \times 2$`],
        correctAnswer: 0,
        explanation: r`In $(2 \times 4)(m \times n)$, the inner numbers must match, so $m = 4$, and the outer numbers give $2 \times n = 2 \times 7$, so $n = 7$. A $7 \times 4$ matrix reverses the order. The sizes $2 \times 7$ and $7 \times 2$ copy the product's size instead of matching the inner 4.`,
      },
    ],
  },
  [r`How do you multiply two matrices? Find $\begin{bmatrix} 2 & 1 \\ 0 & 3 \end{bmatrix}\begin{bmatrix} 4 & -1 \\ 5 & 2 \end{bmatrix}$.`]: {
    kind: 'calc',
    more: [
      {
        question: r`In the product $\begin{bmatrix} 3 & 0 \\ -2 & 5 \end{bmatrix}\begin{bmatrix} 1 & 4 \\ 6 & -1 \end{bmatrix}$, which number sits in row 2, column 2?`,
        options: [r`$-5$`, r`$-13$`, r`$28$`, r`$-3$`],
        correctAnswer: 1,
        explanation: r`Row 2 of the first matrix times column 2 of the second: $(-2)(4) + 5(-1) = -8 - 5 = -13$. The value $-5$ multiplies only the matching entries. The value 28 uses column 1 instead, and $-3$ is $-8 + 5$, a sign slip.`,
      },
      {
        question: r`A final grade multiplies the weights $\begin{bmatrix} 0.5 & 0.3 & 0.2 \end{bmatrix}$ (tests, homework, quizzes) by a student's averages $\begin{bmatrix} 90 \\ 80 \\ 70 \end{bmatrix}$ (tests, homework, quizzes). What is the student's final grade?`,
        options: [r`$80$`, r`$77$`, r`$82$`, r`$83$`],
        correctAnswer: 3,
        explanation: r`Row times column: $0.5(90) + 0.3(80) + 0.2(70) = 45 + 24 + 14 = 83$. The value 80 is the plain average of the three scores. The value 77 pairs the weights with the scores in reverse order, and 82 swaps the homework and quiz weights.`,
      },
      {
        question: r`Row-times-column multiplication gives $\begin{bmatrix} x & 2 \\ 1 & 3 \end{bmatrix}\begin{bmatrix} 4 \\ -1 \end{bmatrix} = \begin{bmatrix} 10 \\ 1 \end{bmatrix}$. Solve for the unknown entry $x$.`,
        options: [r`$2.5$`, r`$2$`, r`$3$`, r`$12$`],
        correctAnswer: 2,
        explanation: r`Row 1 times the column gives $4x + 2(-1) = 4x - 2$, so $4x - 2 = 10$ and $x = 3$. Row 2 checks: $4 - 3 = 1$. The value 2.5 sets $4x = 10$, ignoring the second product, and 2 uses $+2$ instead of $-2$. The value 12 stops at $4x = 12$.`,
      },
      {
        question: r`A row matrix times a square matrix: what is $\begin{bmatrix} 3 & -2 \end{bmatrix}\begin{bmatrix} 4 & 1 \\ 5 & -3 \end{bmatrix}$?`,
        options: [r`$\begin{bmatrix} 2 & 9 \end{bmatrix}$`, r`$\begin{bmatrix} 2 & -3 \end{bmatrix}$`, r`$\begin{bmatrix} 22 & 9 \end{bmatrix}$`, r`$\begin{bmatrix} 10 & 21 \end{bmatrix}$`],
        correctAnswer: 0,
        explanation: r`The row times column 1 gives $3(4) + (-2)(5) = 2$, and times column 2 gives $3(1) + (-2)(-3) = 9$. The row $2, -3$ loses the double negative in the second entry, and $22, 9$ drops the sign in the first. The row $10, 21$ multiplies by the rows of the square matrix instead of its columns.`,
      },
      {
        question: r`A shop sells pens for 150 cents each and notebooks for 400 cents each. The product $\begin{bmatrix} 150 & 400 \end{bmatrix}\begin{bmatrix} 20 \\ 30 \end{bmatrix}$ gives the cost, in cents, of 20 pens and 30 notebooks. What is that cost in dollars?`,
        options: [r`$125$`, r`$150$`, r`$275$`, r`$15$`],
        correctAnswer: 1,
        explanation: r`Row times column: $150(20) + 400(30) = 3{,}000 + 12{,}000 = 15{,}000$ cents, which is 150 dollars. The value 125 swaps the quantities, and 275 multiplies the sum of the prices by the sum of the quantities. The value 15 divides the cents by 1,000 instead of 100.`,
      },
      {
        question: r`Multiplying on the left by $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$, what is $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 3 & 7 \\ -2 & 5 \end{bmatrix}$?`,
        options: [r`$\begin{bmatrix} 0 & 7 \\ -2 & 0 \end{bmatrix}$`, r`$\begin{bmatrix} 7 & 3 \\ 5 & -2 \end{bmatrix}$`, r`$\begin{bmatrix} 3 & 7 \\ -2 & 5 \end{bmatrix}$`, r`$\begin{bmatrix} -2 & 5 \\ 3 & 7 \end{bmatrix}$`],
        correctAnswer: 3,
        explanation: r`Row 1, $(0, 1)$, times each column picks the bottom entry: $-2$ and 5. Row 2, $(1, 0)$, picks the top entry: 3 and 7. So the rows swap. Rows $0, 7$ and $-2, 0$ multiply matching entries, and rows $7, 3$ and $5, -2$ multiply in the other order. Leaving the matrix unchanged treats the first matrix as if it did nothing.`,
      },
    ],
  },
  [r`What is the determinant of $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$? Find it for $\begin{bmatrix} 5 & -2 \\ 3 & 4 \end{bmatrix}$.`]: {
    kind: 'calc',
    more: [
      {
        question: r`When $ad - bc$ is computed for the grid $\begin{bmatrix} 3 & x \\ -2 & 5 \end{bmatrix}$, the result is 27. Solve for $x$.`,
        options: [r`$-6$`, r`$6$`, r`$12$`, r`$-12$`],
        correctAnswer: 1,
        explanation: r`$ad - bc = 3(5) - x(-2) = 15 + 2x$. Setting $15 + 2x = 27$ gives $2x = 12$ and $x = 6$. The value $-6$ comes from $15 - 2x = 27$, losing the double negative. The value 12 stops at $2x$, and $-12$ makes both mistakes.`,
      },
      {
        question: r`Only one of these four $2 \times 2$ matrices has a determinant of zero. Which one?`,
        options: [r`$\begin{bmatrix} 2 & 6 \\ 3 & 9 \end{bmatrix}$`, r`$\begin{bmatrix} 2 & -6 \\ 3 & 9 \end{bmatrix}$`, r`$\begin{bmatrix} 2 & 6 \\ 9 & 3 \end{bmatrix}$`, r`$\begin{bmatrix} -2 & 6 \\ 3 & 9 \end{bmatrix}$`],
        correctAnswer: 0,
        explanation: r`For rows $2, 6$ and $3, 9$: $2(9) - 6(3) = 18 - 18 = 0$. Rows $2, -6$ and $3, 9$ give $18 + 18 = 36$. Rows $2, 6$ and $9, 3$ give $6 - 54 = -48$, and rows $-2, 6$ and $3, 9$ give $-18 - 18 = -36$.`,
      },
      {
        question: r`For which values of $k$ is the determinant of $\begin{bmatrix} 2 & k \\ k & 8 \end{bmatrix}$ equal to zero?`,
        options: [r`$4$ only`, r`$16$ or $-16$`, r`$2$ or $-2$`, r`$4$ or $-4$`],
        correctAnswer: 3,
        explanation: r`$ad - bc = 2(8) - k \cdot k = 16 - k^2$, and $16 - k^2 = 0$ gives $k^2 = 16$, so $k = 4$ or $k = -4$. Both work because $k$ is squared, so "4 only" misses one. The pair 16 or $-16$ stops at $k^2$, and 2 or $-2$ uses $4 - k^2$, multiplying 2 by 2 instead of by 8.`,
      },
      {
        question: r`A $2 \times 2$ matrix has a determinant of 5. Every entry of the matrix is doubled. What is the determinant of the new matrix?`,
        options: [r`$10$`, r`$40$`, r`$20$`, r`$25$`],
        correctAnswer: 2,
        explanation: r`Each product in $ad - bc$ becomes $(2a)(2d) - (2b)(2c) = 4(ad - bc)$, so the new determinant is $4(5) = 20$. The value 10 doubles the determinant once, as if only one factor changed. The value 40 multiplies by 8, and 25 squares the determinant.`,
      },
      {
        question: r`For the grid $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$, the quantity $ad - bc$ equals 9. Swapping its two rows gives $\begin{bmatrix} c & d \\ a & b \end{bmatrix}$. What does the same rule give for the new grid?`,
        options: [r`$9$`, r`$-9$`, r`$0$`, r`$81$`],
        correctAnswer: 1,
        explanation: r`Apply the rule to the new matrix: its main diagonal is $c$ and $b$, and its other diagonal is $d$ and $a$, so the determinant is $cb - da = -(ad - bc) = -9$. The value 9 assumes swapping rows changes nothing. The value 0 assumes the products cancel, and 81 squares 9.`,
      },
      {
        question: r`A $2 \times 2$ grid contains the decimal 1.5: $\begin{bmatrix} 1.5 & -4 \\ 2 & 6 \end{bmatrix}$. Compute $ad - bc$ for it.`,
        options: [r`$17$`, r`$1$`, r`$-17$`, r`$27$`],
        correctAnswer: 0,
        explanation: r`$ad - bc = 1.5(6) - (-4)(2) = 9 + 8 = 17$. The value 1 is $9 - 8$, which loses the double negative. The value $-17$ subtracts in the reverse order, and 27 pairs the entries by column, $1.5(2) - (-4)(6) = 3 + 24$.`,
      },
    ],
  },
  [r`What is $\sqrt{-36}$, and how do you find a large power of $i$ such as $i^{27}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Using the repeating cycle of powers of $i$ (with $i^2 = -1$), simplify $i^{6} + i^{11}$.`,
        options: [r`$1 - i$`, r`$-1 + i$`, r`$-1 - i$`, r`$1 + i$`],
        correctAnswer: 2,
        explanation: r`$6 \div 4$ leaves 2, so $i^6 = i^2 = -1$, and $11 \div 4$ leaves 3, so $i^{11} = i^3 = -i$. The sum is $-1 - i$. The answer $1 - i$ reads $i^6$ as 1, and $-1 + i$ reads $i^{11}$ as $i$. The answer $1 + i$ makes both mistakes.`,
      },
      {
        question: r`Which quadratic is solved by both $5i$ and $-5i$, with $i = \sqrt{-1}$, and by no other numbers?`,
        options: [r`$x^2 + 25 = 0$`, r`$x^2 - 25 = 0$`, r`$x^2 + 5 = 0$`, r`$x^2 - 5 = 0$`],
        correctAnswer: 0,
        explanation: r`$(5i)^2 = 25i^2 = -25$, so the solutions satisfy $x^2 = -25$, which is $x^2 + 25 = 0$. The equation $x^2 - 25 = 0$ has the real solutions 5 and $-5$. The equation $x^2 + 5 = 0$ has solutions $\pm i\sqrt{5}$, and $x^2 - 5 = 0$ has real solutions.`,
      },
      {
        question: r`Let $k$ be any positive integer, and let $i^2 = -1$. The power $i^{4k + 2}$ always equals which number?`,
        options: [r`$1$`, r`$i$`, r`$-i$`, r`$-1$`],
        correctAnswer: 3,
        explanation: r`Any exponent of the form $4k$ is a multiple of 4, so $4k + 2$ leaves a remainder of 2 when divided by 4, and $i^{4k+2} = i^2 = -1$. The value 1 belongs to a remainder of 0. The values $i$ and $-i$ belong to remainders 1 and 3.`,
      },
      {
        question: r`Raise the imaginary number $2i$ to the fourth power. What is $(2i)^4$, given $i^2 = -1$?`,
        options: [r`$-16$`, r`$16$`, r`$16i$`, r`$8$`],
        correctAnswer: 1,
        explanation: r`$(2i)^4 = 2^4 \cdot i^4 = 16 \cdot 1 = 16$, since a remainder of 0 means $i^4 = 1$. The value $-16$ treats $i^4$ as $-1$, and $16i$ leaves the $i$ in place. The value 8 multiplies 2 by 4 instead of raising it to the 4th power.`,
      },
      {
        question: r`Multiplying two powers of $i$ adds their exponents. With $i^2 = -1$, what is $i^{3} \cdot i^{9}$?`,
        options: [r`$-i$`, r`$-1$`, r`$1$`, r`$i$`],
        correctAnswer: 2,
        explanation: r`$i^3 \cdot i^9 = i^{12}$, and 12 leaves remainder 0 when divided by 4, so the value is 1. The answer $-i$ multiplies the exponents to get $i^{27}$. The answer $-1$ writes $(-i)(i)$ as $-1$, forgetting that $-i^2 = 1$, and $i$ is $i^9$ alone.`,
      },
      {
        question: r`For $i^2 = -1$, the power $i^n$ equals $-i$. Which of these could be the exponent $n$?`,
        options: [r`$43$`, r`$41$`, r`$42$`, r`$44$`],
        correctAnswer: 0,
        explanation: r`The value $-i$ is $i^3$, so $n$ must leave a remainder of 3 when divided by 4. Only 43 does: $43 = 4(10) + 3$. The exponent 41 leaves 1 and gives $i$, 42 leaves 2 and gives $-1$, and 44 leaves 0 and gives 1.`,
      },
    ],
  },
  [r`How do you add and multiply complex numbers? Simplify $(3 + 2i)(4 - 5i)$.`]: {
    kind: 'calc',
    more: [
      {
        question: r`If $(a + 3i) + (5 - bi) = 8 - 4i$, where $a$ and $b$ are real numbers, what is $a + b$?`,
        options: [r`$10$`, r`$-4$`, r`$20$`, r`$6$`],
        correctAnswer: 0,
        explanation: r`Real parts: $a + 5 = 8$, so $a = 3$. Imaginary parts: $3 - b = -4$, so $b = 7$, and $a + b = 10$. Writing $3 + b = -4$ gives $b = -7$ and a sum of $-4$. Adding 5 to 8 gives $a = 13$ and a sum of 20, and 6 makes both mistakes.`,
      },
      {
        question: r`Distribute and simplify the product $2i(5 - 3i)$, using $i^2 = -1$.`,
        options: [r`$-6 + 10i$`, r`$5 - i$`, r`$10 - 6i$`, r`$6 + 10i$`],
        correctAnswer: 3,
        explanation: r`$2i(5) = 10i$ and $2i(-3i) = -6i^2 = 6$, so the product is $6 + 10i$. The answer $-6 + 10i$ treats $i^2$ as $+1$. The answer $5 - i$ adds $2i$ instead of multiplying, and $10 - 6i$ drops the $i$ from $2i \cdot 5$.`,
      },
      {
        question: r`A student squares $1 + i$. With $i^2 = -1$, what does $(1 + i)^2$ simplify to?`,
        options: [r`$2 + 2i$`, r`$2i$`, r`$0$`, r`$2$`],
        correctAnswer: 1,
        explanation: r`$(1 + i)(1 + i) = 1 + 2i + i^2 = 1 + 2i - 1 = 2i$. The answer $2 + 2i$ treats $i^2$ as $+1$. The answer 0 squares each part, $1 + i^2$, and loses the middle term, and 2 loses the middle term and subtracts $i^2$ instead of adding it.`,
      },
      {
        question: r`Combine real parts and imaginary parts: what is $(6 - 2i) - (-1 + 5i)$?`,
        options: [r`$5 + 3i$`, r`$7 + 3i$`, r`$7 - 7i$`, r`$5 - 7i$`],
        correctAnswer: 2,
        explanation: r`The minus sign applies to both parts: $6 - (-1) = 7$ and $-2i - 5i = -7i$, so the result is $7 - 7i$. The answer $5 + 3i$ adds the numbers. The answer $7 + 3i$ subtracts only the real part, and $5 - 7i$ subtracts only the imaginary part.`,
      },
      {
        question: r`For a real number $k$, the product $(k + 2i)(3 - i)$ is a real number. Using $i^2 = -1$, what is $k$?`,
        options: [r`$-6$`, r`$6$`, r`$3$`, r`$-3$`],
        correctAnswer: 1,
        explanation: r`FOIL: $3k - ki + 6i - 2i^2 = (3k + 2) + (6 - k)i$. The product is real when the imaginary part is zero, so $6 - k = 0$ and $k = 6$. The value $-6$ is a sign slip. The values 3 and $-3$ divide 6 by the 2 in $2i$, which is not part of the imaginary coefficient.`,
      },
      {
        question: r`For a positive real number $x$, $(x + 2i)^2 = 5 + 12i$. Using $i^2 = -1$, what is $x$?`,
        options: [r`$3$`, r`$9$`, r`$1$`, r`$\sqrt{5}$`],
        correctAnswer: 0,
        explanation: r`$(x + 2i)^2 = x^2 + 4xi + 4i^2 = (x^2 - 4) + 4xi$. Matching imaginary parts, $4x = 12$, so $x = 3$, and the real part checks: $9 - 4 = 5$. The value 9 is $x^2$. The value 1 uses $i^2 = +1$, so $x^2 + 4 = 5$, and $\sqrt{5}$ squares each part separately.`,
      },
    ],
  },
  [r`What is the conjugate of $a + bi$, what is a number times its conjugate, and how do you simplify $\frac{10}{3 + i}$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`For a positive real number $a$, the product $(a + 3i)(a - 3i)$ equals 25. What is $a$?`,
        options: [r`$5$`, r`$34$`, r`$16$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`A number times its conjugate is the sum of squares: $a^2 + 9 = 25$, so $a^2 = 16$ and $a = 4$. The value 5 takes $\sqrt{25}$ and ignores the 9. The value 34 uses $a^2 - 9 = 25$, treating $i^2$ as $+1$, and stops at $a^2$. The value 16 stops at $a^2$ too.`,
      },
      {
        question: r`Add the complex number $3 - 4i$ to its own conjugate. What is the sum?`,
        options: [r`$6$`, r`$25$`, r`$-8i$`, r`$6 - 8i$`],
        correctAnswer: 0,
        explanation: r`The conjugate of $3 - 4i$ is $3 + 4i$, and the imaginary parts cancel: $(3 - 4i) + (3 + 4i) = 6$. The value 25 is the product of the pair, $9 + 16$, not the sum. The value $-8i$ is the difference, and $6 - 8i$ adds the number to itself.`,
      },
      {
        question: r`Write the quotient $\frac{1 + i}{1 - i}$ in simplest form, using $i^2 = -1$.`,
        options: [r`$-i$`, r`$i$`, r`$1 + i$`, r`$0$`],
        correctAnswer: 1,
        explanation: r`Multiply top and bottom by $1 + i$. The top is $(1 + i)^2 = 1 + 2i + i^2 = 2i$, and the bottom is $1 + 1 = 2$, so the quotient is $i$. The answer $-i$ has the wrong sign. The answer $1 + i$ treats $i^2$ as $+1$ in the top, and 0 squares the top as $1 + i^2$ and loses the middle term.`,
      },
      {
        question: r`The reciprocal of $i$, $\frac{1}{i}$, is equal to which number? Use $i^2 = -1$.`,
        options: [r`$i$`, r`$1$`, r`$-i$`, r`$-1$`],
        correctAnswer: 2,
        explanation: r`Multiply top and bottom by the conjugate $-i$: $\frac{-i}{i(-i)} = \frac{-i}{-i^2} = \frac{-i}{1} = -i$. Check: $i(-i) = -i^2 = 1$. The answer $i$ treats $\frac{1}{i}$ as $i$, but $i \cdot i = -1$, not 1. The answers 1 and $-1$ lose the $i$ altogether.`,
      },
      {
        question: r`Simplify the quotient $\frac{4 - 3i}{2i}$ to the form $a + bi$, using $i^2 = -1$.`,
        options: [r`$1.5 - 2i$`, r`$-1.5 + 2i$`, r`$2 - 1.5i$`, r`$-1.5 - 2i$`],
        correctAnswer: 3,
        explanation: r`Multiply top and bottom by $-2i$. The bottom is $2i(-2i) = -4i^2 = 4$, and the top is $(4 - 3i)(-2i) = -8i + 6i^2 = -6 - 8i$, so the quotient is $-1.5 - 2i$. The answer $1.5 - 2i$ treats $i^2$ as $+1$, and $-1.5 + 2i$ is a sign slip. The answer $2 - 1.5i$ divides each part by 2 and ignores the $i$ in the denominator.`,
      },
      {
        question: r`A complex number $a + bi$ has $a = 5$ and $b > 0$. The number times its conjugate is 34. What is the number?`,
        options: [r`$5 + 9i$`, r`$5 + 3i$`, r`$3 + 5i$`, r`$5 + 29i$`],
        correctAnswer: 1,
        explanation: r`A number times its conjugate is $a^2 + b^2$, so $25 + b^2 = 34$, $b^2 = 9$, and $b = 3$. The answer $5 + 9i$ stops at $b^2$, and $3 + 5i$ swaps the parts even though the real part is 5. The answer $5 + 29i$ subtracts 5 from 34 instead of 25.`,
      },
    ],
  },
  [r`What are the solutions of $x^2 - 4x + 13 = 0$, and what kind of solutions appear when the number under the square root is negative?`]: {
    kind: 'calc',
    more: [
      {
        question: r`One solution of $x^2 - 6x + c = 0$ is $3 + 2i$, and $c$ is a real number. What is the value of $c$?`,
        options: [r`$5$`, r`$9$`, r`$13$`, r`$6$`],
        correctAnswer: 2,
        explanation: r`The solutions come as a conjugate pair, $3 + 2i$ and $3 - 2i$, and $c$ is their product: $9 + 4 = 13$. Substituting checks it: $(3 + 2i)^2 - 6(3 + 2i) = 5 + 12i - 18 - 12i = -13$, so $c = 13$. The value 5 treats $i^2$ as $+1$, 9 squares only the real part, and 6 is the sum of the solutions.`,
      },
      {
        question: r`Without solving it, decide which statement describes the solutions of $2x^2 - 3x + 5 = 0$.`,
        options: [r`Two different real solutions`, r`Two non-real complex solutions`, r`One repeated real solution`, r`One real and one non-real solution`],
        correctAnswer: 1,
        explanation: r`The number under the square root is $b^2 - 4ac = 9 - 40 = -31$, which is negative, so the solutions are complex and come as a conjugate pair. Two different real solutions need a positive value there, and one repeated solution needs zero. A quadratic with real coefficients can never have exactly one non-real solution.`,
      },
      {
        question: r`Which quadratic has the roots $1 + 4i$ and $1 - 4i$?`,
        options: [r`$x^2 + 2x + 17 = 0$`, r`$x^2 - 2x - 15 = 0$`, r`$x^2 - 2x + 15 = 0$`, r`$x^2 - 2x + 17 = 0$`],
        correctAnswer: 3,
        explanation: r`Multiply $(x - 1 - 4i)(x - 1 + 4i) = (x - 1)^2 - 16i^2 = x^2 - 2x + 1 + 16 = x^2 - 2x + 17$. The equation with $+2x$ has solutions $-1 \pm 4i$. The constant $-15$ treats $i^2$ as $+1$, and $+15$ subtracts 1 from 16 instead of adding.`,
      },
      {
        question: r`For which values of $k$ does $x^2 + 6x + k = 0$ have two non-real complex solutions?`,
        options: [r`$k > 9$`, r`$k < 9$`, r`$k > 36$`, r`$k < 36$`],
        correctAnswer: 0,
        explanation: r`The solutions are non-real when the number under the square root is negative: $36 - 4k < 0$, so $k > 9$. The answer $k < 9$ gives real solutions. The answers $k > 36$ and $k < 36$ forget the 4 in $4ac$.`,
      },
      {
        question: r`The quadratic $x^2 - 10x + 41 = 0$ has solutions $a \pm bi$ with $b > 0$. What is $b$?`,
        options: [r`$8$`, r`$5$`, r`$4$`, r`$32$`],
        correctAnswer: 2,
        explanation: r`The quadratic formula gives $\frac{10 \pm \sqrt{100 - 164}}{2} = \frac{10 \pm 8i}{2} = 5 \pm 4i$, so $b = 4$. The value 8 forgets to divide the imaginary part by 2. The value 5 is the real part $a$, and 32 halves $-64$ before taking the square root.`,
      },
      {
        question: r`The two solutions of $x^2 + 2x + 5 = 0$ are complex numbers. What is the product of the two solutions?`,
        options: [r`$-3$`, r`$5$`, r`$1$`, r`$-5$`],
        correctAnswer: 1,
        explanation: r`The solutions are $\frac{-2 \pm \sqrt{4 - 20}}{2} = -1 \pm 2i$, a conjugate pair, so the product is $(-1)^2 + 2^2 = 5$. The value $-3$ treats $i^2$ as $+1$, giving $1 - 4$. The value 1 multiplies only the real parts, and $-5$ has the wrong sign.`,
      },
    ],
  },
  [r`What is the vector from $P(2, -1)$ to $Q(7, 3)$, and how do you find $3\mathbf{u} - 2\mathbf{v}$ for $\mathbf{u} = \langle 2, -3 \rangle$ and $\mathbf{v} = \langle -1, 4 \rangle$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The vector $\langle 6, -4 \rangle$ goes from point $P$ to the point $Q(1, 2)$. What are the coordinates of $P$?`,
        options: [r`$(7, -2)$`, r`$(-5, 6)$`, r`$(5, -6)$`, r`$(-7, 2)$`],
        correctAnswer: 1,
        explanation: r`End minus start: $Q - P = \langle 6, -4 \rangle$, so $P = (1 - 6, 2 - (-4)) = (-5, 6)$. The point $(7, -2)$ adds the vector to $Q$, treating $Q$ as the start. The point $(5, -6)$ subtracts the other way, and $(-7, 2)$ is the opposite of $(7, -2)$.`,
      },
      {
        question: r`If $\langle 2a, 5 \rangle + \langle 3, b \rangle = \langle 11, -1 \rangle$, what is $a + b$?`,
        options: [r`$10$`, r`$2$`, r`$-2$`, r`$1$`],
        correctAnswer: 2,
        explanation: r`Component by component: $2a + 3 = 11$ gives $a = 4$, and $5 + b = -1$ gives $b = -6$, so $a + b = -2$. The value 10 uses $b = 6$. The value 2 stops at $2a = 8$ and uses 8 for $a$, and 1 adds 3 to 11 to get $a = 7$.`,
      },
      {
        question: r`Vectors are written $\mathbf{u} = 3\mathbf{i} - 2\mathbf{j}$ and $\mathbf{v} = -\mathbf{i} + 5\mathbf{j}$. Which is $\mathbf{u} - 2\mathbf{v}$?`,
        options: [r`$5\mathbf{i} - 12\mathbf{j}$`, r`$\mathbf{i} + 8\mathbf{j}$`, r`$5\mathbf{i} + 8\mathbf{j}$`, r`$\mathbf{i} - 12\mathbf{j}$`],
        correctAnswer: 0,
        explanation: r`First $2\mathbf{v} = -2\mathbf{i} + 10\mathbf{j}$. Then subtract each part: $3 - (-2) = 5$ and $-2 - 10 = -12$, giving $5\mathbf{i} - 12\mathbf{j}$. The answer $\mathbf{i} + 8\mathbf{j}$ adds $2\mathbf{v}$. The answers $5\mathbf{i} + 8\mathbf{j}$ and $\mathbf{i} - 12\mathbf{j}$ each subtract in only one component.`,
      },
      {
        question: r`Starting at the origin of a grid marked in kilometers, a drone makes two moves: $\langle 300, 400 \rangle$ meters and then $\langle -100, 200 \rangle$ meters. At what point, in kilometers, does it end?`,
        options: [r`$(0.4, 0.2)$`, r`$(2, 6)$`, r`$(20, 60)$`, r`$(0.2, 0.6)$`],
        correctAnswer: 3,
        explanation: r`Add the moves component by component: $\langle 300 - 100, 400 + 200 \rangle = \langle 200, 600 \rangle$ meters, which is $(0.2, 0.6)$ in kilometers. The point $(0.4, 0.2)$ subtracts the second move. The points $(2, 6)$ and $(20, 60)$ divide by 100 and by 10 instead of 1,000.`,
      },
      {
        question: r`For some scalar $k$, $\langle 4, -2 \rangle = k\langle -6, 3 \rangle$. What is $k$?`,
        options: [r`$\frac{2}{3}$`, r`$-\frac{3}{2}$`, r`$-\frac{2}{3}$`, r`$\frac{3}{2}$`],
        correctAnswer: 2,
        explanation: r`A scalar multiplies each component: $-6k = 4$ gives $k = -\frac{2}{3}$, and $3k = -2$ agrees. The value $\frac{2}{3}$ drops the sign. The value $-\frac{3}{2}$ divides $-6$ by 4, the wrong way round, and $\frac{3}{2}$ makes both mistakes.`,
      },
      {
        question: r`Let $\mathbf{u} = \langle x, 3 \rangle$ and $\mathbf{v} = \langle 2, y \rangle$. If $3\mathbf{u} - \mathbf{v} = \langle 10, 5 \rangle$, what is $x + y$?`,
        options: [r`$10$`, r`$8$`, r`$0$`, r`$16$`],
        correctAnswer: 1,
        explanation: r`First component: $3x - 2 = 10$, so $x = 4$. Second: $9 - y = 5$, so $y = 4$, and $x + y = 8$. Ignoring the scalar gives $x = 12$ and $y = -2$, a sum of 10. Solving the second as $y = -4$ gives 0, and skipping the scalar only on $x$ gives 16.`,
      },
    ],
  },
  [r`How do you find the magnitude of a vector? A boat's motor pushes it $\langle 9, 0 \rangle$ miles per hour and the current pushes it $\langle 0, 12 \rangle$. What is its actual speed?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two forces act on a crate: $\langle 2, 7 \rangle$ newtons and $\langle 3, 5 \rangle$ newtons. What is the magnitude, in newtons, of the combined force?`,
        options: [r`$13$`, r`$17$`, r`$169$`, r`$7$`],
        correctAnswer: 0,
        explanation: r`Add the forces first: $\langle 5, 12 \rangle$. Its magnitude is $\sqrt{25 + 144} = \sqrt{169} = 13$ newtons. The value 17 adds the components, 169 stops before the square root, and 7 subtracts the components.`,
      },
      {
        question: r`A vector in the coordinate plane has a magnitude of 17 and a horizontal component of $-15$. Its vertical component is positive. What is the vertical component?`,
        options: [r`$2$`, r`$32$`, r`$64$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`The magnitude is the hypotenuse: $(-15)^2 + b^2 = 17^2$, so $b^2 = 289 - 225 = 64$ and $b = 8$. The values 2 and 32 subtract or add 15 and 17 without squaring. The value 64 is $b^2$, before taking the square root.`,
      },
      {
        question: r`A tugboat pulls with a force vector of magnitude 6 kilonewtons. A second tugboat's force vector is $-2$ times the first. What is the magnitude of the second force?`,
        options: [r`$-12$`, r`$4$`, r`$12$`, r`$36$`],
        correctAnswer: 2,
        explanation: r`Multiplying by $-2$ doubles each component and reverses the direction, so the length doubles: $2(6) = 12$ kilonewtons. A magnitude is a length and is never negative, so $-12$ is impossible. The value 4 adds $-2$ to 6, and 36 squares 6.`,
      },
      {
        question: r`On a field marked in meters, a ball moves along the displacement vector $\langle 1.2, 0.5 \rangle$. How many centimeters from its starting point does it end up?`,
        options: [r`$170$`, r`$130$`, r`$13$`, r`$169$`],
        correctAnswer: 1,
        explanation: r`The distance is $\sqrt{1.44 + 0.25} = \sqrt{1.69} = 1.3$ meters, which is 130 centimeters. The value 170 adds the components, 1.7 meters. The value 13 converts by 10 instead of 100, and 169 stops before the square root.`,
      },
      {
        question: r`Two displacement vectors, $\langle 5, -3 \rangle$ and $\langle -2, 7 \rangle$, are added. How long is the resulting vector?`,
        options: [r`$5$`, r`$7$`, r`$25$`, r`$1$`],
        correctAnswer: 0,
        explanation: r`Add first: $\langle 5 - 2, -3 + 7 \rangle = \langle 3, 4 \rangle$, and its length is $\sqrt{9 + 16} = 5$. The value 7 adds the components $3 + 4$, and 25 stops before the square root. The value 1 subtracts the components.`,
      },
      {
        question: r`Four arrows on a map are given in component form. Which arrow is the longest?`,
        options: [r`$\langle 6, 6 \rangle$`, r`$\langle 2, -8 \rangle$`, r`$\langle 7, 5 \rangle$`, r`$\langle -9, 0 \rangle$`],
        correctAnswer: 3,
        explanation: r`Compare the squares of the lengths: $81 + 0 = 81$, $36 + 36 = 72$, $4 + 64 = 68$, and $49 + 25 = 74$, so $\langle -9, 0 \rangle$, with length 9, is longest. Adding the components would wrongly favor $\langle 6, 6 \rangle$ or $\langle 7, 5 \rangle$, which both total 12. A negative component still counts, because it is squared.`,
      },
    ],
  },
}
