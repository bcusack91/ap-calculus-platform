export const lessonData = {
  topicSlug: 'sat-linear-equations-inequalities-advanced',
  sections: [
    {
      id: 'advlei2-traps',
      type: 'text' as const,
      content: `# Traps & Speed: Linear Equations & Inequalities

**Part 2 of 3 — How the Wrong Answers Are Built**

The remaining item types are inequalities with a twist in the last sentence. Solve the inequality, then reread what is being asked for.

### Trap 1: The Answer Is a Sum or a Count, Not a Bound

**Example 1.** If $4(x - 3) \\le x + 9$ and $x$ is a positive integer, what is the sum of all possible values of $x$?

$3x \\le 21$, so $x \\le 7$. Sum: $1 + 2 + \\dots + 7 = 28$. **Traps:** $7$ (the greatest value) and $21$ (leaving out $7$, as if the inequality were strict).

### Counting the Possible Values

**Example 2.** A charter boat costs $240$ dollars flat plus $18$ dollars per passenger, and it will not sail with fewer than $12$ passengers. The budget is $700$ dollars. How many different numbers of passengers are possible?

$18p \\le 460$, so $p \\le 25$. From $12$ to $25$ there are $25 - 12 + 1 = 14$ values. **Traps:** $13$ (no $+1$) and $25$ (the maximum, not the count).

### Trap 2: Only Some Integers Count

**Example 3.** A dial setting $w$ must satisfy $|w - 90| \\le 13$ and must be a multiple of $6$. How many settings are allowed?

$|w - 90| \\le 13$ means $77 \\le w \\le 103$. Multiples of $6$ in that range: $78$, $84$, $90$, $96$, $102$. Answer: $5$. **Trap:** $27$, the count of all integers in the range.

### Consecutive Integers

**Example 4.** The sum of three consecutive odd integers is greater than $60$ and less than $80$. What is the greatest possible value of the SMALLEST of the three?

With smallest integer $n$, the sum is $3n + 6$. So $60 < 3n + 6 < 80$, which gives $18 < n < 24.7$. The greatest odd $n$ is $23$ (sum: $75$). **Traps:** $24$ (not odd) and $27$ (the largest of the three). Check which of the three the question names.`
    },
    {
      id: 'advlei2-q1',
      type: 'quiz' as const,
      question: `If $6(x - 1) < 2x + 22$ and $x$ is a positive integer, what is the sum of all possible values of $x$?`,
      options: ['$6$', '$15$', '$21$', '$28$'],
      correctAnswer: 2,
      explanation: `$6x - 6 < 2x + 22$ gives $4x < 28$, so $x < 7$ and the possible values are $1$ through $6$, which add to $21$. $28$ includes $7$, which the strict inequality leaves out. $6$ is the greatest value, not the sum, and $15$ comes from distributing to $6x - 1$, which gives $x \\le 5$.`
    },
    {
      id: 'advlei2-q2',
      type: 'quiz' as const,
      question: `The sum of three consecutive even integers is greater than $50$ and less than $72$. What is the greatest possible value of the SMALLEST of the three integers?`,
      options: ['$20$', '$22$', '$24$', '$26$'],
      correctAnswer: 0,
      explanation: `With smallest integer $n$, the sum is $3n + 6$, and $3n + 6 < 72$ gives $n < 22$. The greatest even integer below $22$ is $20$ (the integers $20$, $22$, $24$ add to $66$). $22$ treats the boundary as allowed, but $22 + 24 + 26 = 72$ is not less than $72$. $24$ is the largest of the three integers, not the smallest.`
    },
    {
      id: 'advlei2-thresholds',
      type: 'text' as const,
      content: `### Trap 3: The Inequality Bounds One Quantity, the Question Asks Another

**Example 1.** A coach buys $5$ more water bottles than towels. Towels cost $8$ dollars and bottles cost $3.50$ dollars, and the coach spends at most $120$ dollars. What is the greatest number of BOTTLES?

$8t + 3.50(t + 5) \\le 120$, so $11.5t \\le 102.5$ and $t \\le 8.9$: $8$ towels, $13$ bottles. **Trap:** $8$.

### A Whole-Number Side, Then the Area

**Example 2.** A frame's perimeter is at most $70$ inches. Its length is $5$ inches more than $3$ times its width, and the width is a whole number of inches. What is the greatest possible area?

$2(4w + 5) \\le 70$, so $w \\le 7.5$: width $7$, length $26$, area $182$ square inches. **Traps:** $7$, $26$ and $206.25$ (from a width of $7.5$).

### Trap 4: A Minimum Rounds UP

**Example 3.** A grade is the average of five values: three quiz scores and a project score counted twice. The quiz scores are $82$, $90$ and $77$, and scores are whole numbers. What is the lowest project score that gives a grade of at least $86$?

$249 + 2p \\ge 5(86) = 430$, so $p \\ge 90.5$. Answer: $91$. **Traps:** $90$ (rounded down; the grade would be $85.8$) and $90.5$ (not a whole number).

### An Average That Falls Below a Target

**Example 4.** A club charges a one-time $85$ dollar fee, then $40$ dollars a month for the first $5$ months and $25$ dollars a month after that. After how many total months does the average cost per month first drop below $35$ dollars?

Total after $m$ months: $85 + 200 + 25(m - 5) = 160 + 25m$. Need $160 + 25m < 35m$, so $m > 16$. Answer: $17$. **Trap:** $16$, where the average is exactly $35$.

### Trap 5: A Threshold That Removes a Fee

**Example 5.** Delivery is free on orders of $60$ dollars or more and costs $7.50$ dollars otherwise. Candles cost $8.75$ dollars each, and a customer will spend at most $65$ dollars in all. What is the greatest number of candles?

With delivery: $8.75n + 7.50 \\le 65$ gives $n = 6$. But $7$ candles cost $61.25$, which earns free delivery and fits the limit; $8$ cost $70$. Answer: $7$. **Trap:** $6$.

### Speed

- Read the last sentence first and note what it asks for.
- Keep the $x$-terms on the side where the coefficient is positive, and no inequality needs flipping.
- On "greatest" or "least" items, test the integer on each side of your cutoff.`
    },
    {
      id: 'advlei2-q3',
      type: 'quiz' as const,
      question: `A coach buys $4$ more jerseys than balls. Balls cost $\\$13.50$ each and jerseys cost $\\$9$ each, and the coach can spend at most $\\$250$. What is the greatest number of jerseys the coach can buy?`,
      options: ['$9$', '$13$', '$14$', '$15$'],
      correctAnswer: 1,
      explanation: `With $b$ balls, $13.50b + 9(b + 4) \\le 250$ gives $22.5b \\le 214$, so $b \\le 9.5$ and $b = 9$. Jerseys: $9 + 4 = 13$ (total cost: $238.50$). $9$ is the number of balls, $14$ rounds $b$ up to $10$, which would cost $261$, and $15$ leaves the $4$ extra jerseys out of the cost.`
    },
    {
      id: 'advlei2-q4',
      type: 'quiz' as const,
      question: `A shared office charges a one-time $\\$120$ key fee, then $\\$75$ per month for the first $4$ months and $\\$50$ per month after that. After how many total months does the average cost per month (total paid divided by months) first drop below $\\$60$?`,
      options: ['$11$', '$22$', '$23$', '$43$'],
      correctAnswer: 2,
      explanation: `After $m$ months the total is $120 + 300 + 50(m - 4) = 220 + 50m$. The average is below $60$ when $220 + 50m < 60m$, so $m > 22$, and the first such month is $23$. At $22$ months the average is exactly $60$, which is not below it. $11$ leaves out the key fee, and $43$ charges $50$ dollars for all $m$ months on top of the first four.`
    }
  ]
};
