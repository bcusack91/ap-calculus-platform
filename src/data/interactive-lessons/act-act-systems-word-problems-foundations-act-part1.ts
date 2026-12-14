export const lessonData = {
  topicSlug: 'act-systems-word-problems-foundations-act',
  sections: [
    {
      id: 'swpf1-intro',
      type: 'text' as const,
      content: `# Systems & Linear Word Problems: Foundations

**Part 1 of 2 — Words into Equations**

A **variable** is a letter, such as $n$, that stands for a number you do not know yet. An **expression** is math with no equals sign, such as $2n + 3$. An **equation** has an equals sign and says two amounts are the same, such as $2n + 3 = 11$.

### Words that mean add, subtract, multiply

| Words | Math |
|---|---|
| sum, more than, increased by | $+$ |
| difference, less than, decreased by | $-$ |
| times, twice, doubled, product | $\\times$ |
| is, equals, the result is | $=$ |

"Twice" and "doubled" mean times 2. "Tripled" means times 3. "Half of a number" is $\\frac{n}{2}$.

### The "less than" trap

"5 less than a number" means start with the number and take 5 away: $n - 5$. The words say 5 first, but the 5 goes second. "5 **more** than a number" is $n + 5$.

### Worked example 1: translate, then solve

*A number is tripled and then decreased by 4. The result is 17. What is the number?*

- **Step 1.** "Tripled" is $3n$. "Decreased by 4" makes it $3n - 4$. "The result is 17" gives $3n - 4 = 17$.
- **Step 2.** Undo the subtracting. Add 4 to both sides: $3n = 21$.
- **Step 3.** Undo the multiplying. Divide both sides by 3: $n = 7$.
- **Check.** $3(7) - 4 = 21 - 4 = 17$. It works.

### A start amount plus a rate

Many questions have a **fixed amount**, paid once, and a **rate**, paid again and again:

**total = fixed amount + rate × number of times**

A tank holds 50 gallons and drains 3 gallons per minute. After $m$ minutes it holds $50 - 3m$ gallons. When the amount goes down, the rate is subtracted. To check an expression, test $m = 2$: the tank should hold 44 gallons.

### Worked example 2: a fee and a rate

*A bowling alley charges 6 dollars for shoes plus 4 dollars per game. Kai paid 26 dollars. How many games did Kai bowl?*

- **Step 1.** Let $g$ be the number of games. Shoes are paid once. Games cost 4 each. So $6 + 4g = 26$.
- **Step 2.** Subtract 6 from both sides: $4g = 20$.
- **Step 3.** Divide both sides by 4: $g = 5$.
- **Check.** $6 + 4(5) = 26$.

**Trap:** 20 is the money spent on games, not the number of games. Always finish the last step.

### Consecutive integers

**Integers** are whole numbers, such as $-2$, 0 and 7. **Consecutive** integers come one after another, such as 8, 9, 10. Call the first one $n$. The next ones are $n + 1$ and $n + 2$.

If two consecutive integers add to 45, then $n + (n + 1) = 45$. So $2n + 1 = 45$, $2n = 44$ and $n = 22$. The integers are 22 and 23.`,
    },
    {
      id: 'swpf1-q1',
      type: 'quiz' as const,
      question: `Which equation represents the statement "Ten less than a number $x$ is equal to half of the number"?`,
      options: [`$10 - x = \\frac{x}{2}$`, `$x - 10 = 2x$`, `$x - 10 = \\frac{x}{2}$`, `$\\frac{x - 10}{2} = x$`],
      correctAnswer: 2,
      explanation: `"Ten less than a number" starts at $x$ and takes 10 away, which is $x - 10$, and "half of the number" is $\\frac{x}{2}$. So the equation is $x - 10 = \\frac{x}{2}$. Writing $10 - x$ keeps the English word order, which "less than" reverses. $2x$ doubles the number instead of halving it, and $\\frac{x - 10}{2} = x$ takes half of the wrong side.`,
    },
    {
      id: 'swpf1-q2',
      type: 'quiz' as const,
      question: `A candle is 18 inches tall when it is lit. It burns down 2 inches each hour. Which expression gives the height of the candle, in inches, after $h$ hours?`,
      options: [`$18 - 2h$`, `$16h$`, `$2h - 18$`, `$18h - 2$`],
      correctAnswer: 0,
      explanation: `The candle starts at 18 inches and loses 2 inches every hour, so the height is $18 - 2h$. Test $h = 2$: the candle should be 14 inches tall, and only $18 - 2h$ gives 14. $16h$ gives 32 because it multiplies the one-hour height by the hours, and $18h - 2$ swaps the roles of the two numbers. $2h - 18$ subtracts in the wrong order and gives a negative height.`,
    },
    {
      id: 'swpf1-q3',
      type: 'quiz' as const,
      question: `A taxi ride costs 4 dollars to start plus 2 dollars for each mile. Jordan's ride cost 22 dollars in all. How many miles long was the ride?`,
      options: [`$18$`, `$13$`, `$11$`, `$9$`],
      correctAnswer: 3,
      explanation: `The equation is $4 + 2m = 22$. Subtract 4 to get $2m = 18$, then divide by 2 to get $m = 9$. 18 is the cost of the miles, one step short of the answer. 11 divides 22 by 2 and forgets the 4-dollar start, and 13 adds the 4 instead of subtracting it.`,
    },
    {
      id: 'swpf1-q4',
      type: 'quiz' as const,
      question: `The sum of three consecutive integers is 48. What is the smallest of the three integers?`,
      options: [`$14$`, `$15$`, `$16$`, `$17$`],
      correctAnswer: 1,
      explanation: `Write the integers as $n$, $n + 1$ and $n + 2$. Then $3n + 3 = 48$, so $3n = 45$ and $n = 15$, which makes the integers 15, 16 and 17. 16 is $48 \\div 3$, the middle integer, and 17 is the largest. 14 spaces the integers 2 apart, as $n$, $n + 2$ and $n + 4$.`,
    },
  ],
}
