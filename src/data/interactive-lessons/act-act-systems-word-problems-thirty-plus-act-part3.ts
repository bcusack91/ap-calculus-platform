export const lessonData = {
  topicSlug: 'act-systems-word-problems-thirty-plus-act',
  sections: [
    {
      id: 'swpt3-values',
      type: 'text' as const,
      content: `# Systems & Linear Word Problems: 30+

**Part 3 of 3 — Hard Two-Unknown Stories**

### Penalties and the swing shortcut

Reminder: one count equation, one value equation. Hard items make one value negative or hide the count.

**Worked example.** *A quiz awards 4 points for each correct answer and takes off 1 point for each wrong answer. Blank answers score 0. Dana left 5 of the 35 questions blank and scored 80. How many answers were wrong?*

Answered: $35 - 5 = 30$, so $c + w = 30$ and $4c - w = 80$. Substitute $c = 30 - w$: $120 - 5w = 80$, so $w = 8$.

**Shortcut:** all 30 right would score 120. Each wrong answer costs $4 + 1 = 5$ points (the 4 not earned and the 1 taken off), so the 40-point gap means $40 \\div 5 = 8$ wrong.

**Trap:** using 35 as the count, or a swing of $4 - 1 = 3$ points. Both give a clean-looking wrong choice.

### Counts tied to one another

When one count is described in terms of another, write every count with one letter. Work in cents for coins.

**Worked example.** *A jar holds quarters and dimes worth 5.70 dollars. There are 8 more dimes than quarters. How many coins are in the jar?*

With $q$ quarters and $q + 8$ dimes: $25q + 10(q + 8) = 570$, so $35q + 80 = 570$, $35q = 490$ and $q = 14$. There are 22 dimes and $14 + 22 = 36$ coins.

**Trap:** stopping at $q$. The question asks for all the coins, so 14 and 22 are planted choices. Forgetting to distribute the 10 to the 8 is the other common slip.`,
    },
    {
      id: 'swpt3-q1',
      type: 'quiz' as const,
      question: `A delivery driver earns 6 dollars for each on-time delivery and pays a 4-dollar penalty for each late delivery. After 50 deliveries, the driver has earned a net total of 220 dollars. How many of the deliveries were late?`,
      options: [`$8$`, `$20$`, `$40$`, `$42$`],
      correctAnswer: 0,
      explanation: `With $n$ on-time and $L$ late deliveries, $n + L = 50$ and $6n - 4L = 220$, so $300 - 10L = 220$ and $L = 8$. Each late delivery costs 10 dollars compared with an on-time one: the 6 not earned plus the 4 penalty. 40 divides the 80-dollar gap by $6 - 4 = 2$ and 20 divides it by the penalty alone, while 42 is the number of on-time deliveries.`,
    },
    {
      id: 'swpt3-q2',
      type: 'quiz' as const,
      question: `A cash drawer holds only 5-dollar, 10-dollar and 20-dollar bills, worth 410 dollars in all. There are twice as many 5-dollar bills as 20-dollar bills, and there are 3 fewer 10-dollar bills than 20-dollar bills. How many bills are in the drawer?`,
      options: [`$11$`, `$22$`, `$41$`, `$44$`],
      correctAnswer: 2,
      explanation: `With $t$ twenty-dollar bills, there are $2t$ fives and $t - 3$ tens, so $5(2t) + 10(t - 3) + 20t = 410$. That gives $40t - 30 = 410$, so $t = 11$: 22 fives, 8 tens and 11 twenties, or 41 bills. 11 and 22 each count only one kind of bill, and 44 counts the tens as $t$ instead of $t - 3$.`,
    },
    {
      id: 'swpt3-compare',
      type: 'text' as const,
      content: `### Past the break-even point

"The least number for which one plan costs less" is an inequality. Solve the equation first, then step past it in the right direction.

**Worked example.** *Van A rents for 25 dollars plus 0.40 dollars per mile. Van B rents for 55 dollars plus 0.15 dollars per mile. What is the least whole number of miles for which van B costs less?*

The costs are equal when $25 + 0.40m = 55 + 0.15m$, so $0.25m = 30$ and $m = 120$. At 120 miles both cost 73 dollars. Past that point the lower rate wins, so B is cheaper from **121** miles on.

- A whole-number break-even point is a tie, so step to the next whole number.
- A decimal break-even point, such as 120.4, gives 121. Rounding down to 120 lands on the side where B still costs more.

**Trap:** answering with the break-even point itself, or dividing the 30-dollar gap by one plan's rate instead of the difference of the rates.

### Swapped purchases

When two purchases swap their numbers, add the equations for the sum of the prices and subtract them for the difference.

**Worked example.** *Four bagels and 2 coffees cost 13 dollars. Two bagels and 4 coffees cost 14 dollars. What is the total cost of 1 bagel and 1 coffee?*

Add: $6b + 6c = 27$, so $b + c = 4.50$ dollars. Subtract: $2c - 2b = 1$, so a coffee costs 0.50 dollars more than a bagel. Together these give $c = 2.50$ and $b = 2$.

**Trap:** dividing 27 by 2, the number of purchases, instead of by 6, or answering with one price when the question asks for the sum or the difference.`,
    },
    {
      id: 'swpt3-q3',
      type: 'quiz' as const,
      question: `Gym P charges a 64-dollar joining fee plus 22 dollars per month. Gym Q charges no joining fee and 27 dollars per month. What is the least whole number of months for which the total cost at Gym P is less than the total cost at Gym Q?`,
      options: [`$2$`, `$3$`, `$12$`, `$13$`],
      correctAnswer: 3,
      explanation: `Gym P costs less when $64 + 22m < 27m$, so $64 < 5m$ and $m > 12.8$, which makes 13 the least whole number (at 13 months P costs 350 dollars and Q costs 351). 12 rounds 12.8 down, and at 12 months P still costs more, 328 dollars against 324. 3 rounds up $64 \\div 22$, using one gym's rate, and 2 rounds up $64 \\div 49$, which adds the rates.`,
    },
    {
      id: 'swpt3-q4',
      type: 'quiz' as const,
      question: `At a hardware store, 5 hammers and 2 wrenches cost 81 dollars, and 2 hammers and 5 wrenches cost 66 dollars. How many dollars more does one hammer cost than one wrench?`,
      options: [`$21$`, `$15$`, `$13$`, `$5$`],
      correctAnswer: 3,
      explanation: `Subtract the second purchase from the first: $3h - 3w = 15$, so $h - w = 5$. 15 is $3h - 3w$ before dividing by 3, and 21 is $h + w$, found by adding the purchases instead of subtracting. 13 is the price of a hammer alone, since $h = 13$ and $w = 8$.`,
    },
  ],
}
