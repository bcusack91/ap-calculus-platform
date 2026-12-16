export const lessonData = {
  topicSlug: 'act-systems-word-problems-foundations-act',
  sections: [
    {
      id: 'swpf2-intro',
      type: 'text' as const,
      content: `# Systems & Linear Word Problems: Foundations

**Part 2 of 2 — Two Equations at Once**

A **system** is two equations that share the same two letters, usually $x$ and $y$. Its **solution** is the pair of numbers that makes **both** equations true at the same time. It is written $(x, y)$. A pair that works in only one equation is not the solution.

### Substitution: when a letter is already alone

If one equation says "$y =$ something," put that something in place of $y$ in the other equation.

**Worked example 1.** If $y = 2x - 1$ and $x + y = 11$, what is $y$?

- **Step 1.** Replace $y$ with $2x - 1$: $x + (2x - 1) = 11$.
- **Step 2.** Combine: $3x - 1 = 11$, so $3x = 12$ and $x = 4$.
- **Step 3.** Go back for $y$: $y = 2(4) - 1 = 7$.
- **Check.** $4 + 7 = 11$. Both equations work.

**Trap:** 4 is $x$. The question asked for $y$, so the answer is 7.

### Elimination: add the equations

If one equation has $+y$ and the other has $-y$, add the two equations. The $y$ terms cancel.

**Worked example 2.** The sum of two numbers is 20 and their difference is 4. What is the larger number?

- **Step 1.** Call the larger $x$ and the smaller $y$: $x + y = 20$ and $x - y = 4$.
- **Step 2.** Add the left sides and the right sides: $2x = 24$, so $x = 12$.
- **Step 3.** Then $y = 20 - 12 = 8$. Check: $12 - 8 = 4$.

### Writing a system from a story

Most stories give two totals: **how many** items, and **how much money**.

A shop sold 30 pens and pencils for 48 dollars. Pens cost 2 dollars and pencils cost 1 dollar. With $p$ pens and $c$ pencils, the count is $p + c = 30$ and the money is $2p + 1c = 48$. Each price sits next to its own item.

### When two plans cost the same

Plan A costs 10 dollars plus 3 dollars per hour. Plan B costs 4 dollars plus 5 dollars per hour. Set the costs equal: $10 + 3h = 4 + 5h$. Subtract $3h$ and 4 from both sides: $6 = 2h$, so $h = 3$. Both plans cost 19 dollars.

### How many solutions?

Write both equations as $y = mx + b$. The number in front of $x$ is the **slope**.

- Different slopes: exactly **one** solution.
- Same slope, different $b$: **no** solution (the lines are parallel).
- Same slope, same $b$: **infinitely many** (it is the same line).

For $y = 3x + 1$ and $y = 3x - 4$, both slopes are 3 but the $b$ values differ, so the system has **no** solution. Setting them equal gives $1 = -4$, which is never true.`,
    },
    {
      id: 'swpf2-q1',
      type: 'quiz' as const,
      question: `If $y = 3x$ and $x + y = 20$, what is the value of $y$?`,
      options: [`$5$`, `$\\frac{20}{3}$`, `$10$`, `$15$`],
      correctAnswer: 3,
      explanation: `Replace $y$ with $3x$: $x + 3x = 20$, so $4x = 20$ and $x = 5$. Then $y = 3(5) = 15$. 5 is the value of $x$, not $y$. $\\frac{20}{3}$ drops the lone $x$ and solves $3x = 20$, and 10 splits 20 evenly, which ignores that $y$ is 3 times $x$.`,
    },
    {
      id: 'swpf2-q2',
      type: 'quiz' as const,
      question: `Ana and Ben have 26 trading cards in all. Ana has 6 more cards than Ben. How many cards does Ben have?`,
      options: [`$10$`, `$13$`, `$16$`, `$20$`],
      correctAnswer: 0,
      explanation: `Write $a + b = 26$ and $a - b = 6$. Adding gives $2a = 32$, so Ana has 16 cards and Ben has $26 - 16 = 10$. 16 is Ana's number of cards, not Ben's. 13 splits the cards evenly, and 20 subtracts 6 from 26 but never divides by 2.`,
    },
    {
      id: 'swpf2-q3',
      type: 'quiz' as const,
      question: `One morning a bakery sold 40 items, all muffins and loaves of bread, and took in 116 dollars. Muffins cost 2 dollars each and loaves cost 5 dollars each. If $m$ is the number of muffins and $b$ is the number of loaves, which system models this situation?`,
      options: [
        `$m + b = 116$ and $2m + 5b = 40$`,
        `$m + b = 40$ and $5m + 2b = 116$`,
        `$m + b = 40$ and $2m + 5b = 116$`,
        `$m + b = 40$ and $7(m + b) = 116$`,
      ],
      correctAnswer: 2,
      explanation: `The count of items is $m + b = 40$, and the money is 2 dollars per muffin plus 5 dollars per loaf: $2m + 5b = 116$. Writing $m + b = 116$ swaps the item total with the dollar total. $5m + 2b$ puts each price next to the wrong item, and $7(m + b)$ adds the prices as if every item cost 7 dollars.`,
    },
    {
      id: 'swpf2-q4',
      type: 'quiz' as const,
      question: `Phone plan A costs 20 dollars a month plus 3 dollars for each gigabyte of data. Phone plan B costs 8 dollars a month plus 5 dollars for each gigabyte. For how many gigabytes of data in a month do the two plans cost the same?`,
      options: [`$14$`, `$6$`, `$4$`, `$2.4$`],
      correctAnswer: 1,
      explanation: `Set the costs equal: $20 + 3g = 8 + 5g$. Subtract $3g$ and 8 from both sides to get $12 = 2g$, so $g = 6$, and both plans cost 38 dollars. 4 and 2.4 divide the 12-dollar gap by only one plan's rate, 3 or 5. 14 adds the two monthly fees and halves 28, when the fees should be subtracted.`,
    },
    {
      id: 'swpf2-q5',
      type: 'quiz' as const,
      question: `If $4x + y = 19$ and $2x - y = 5$, what is the value of $x$?`,
      options: [`$3$`, `$4$`, `$7$`, `$12$`],
      correctAnswer: 1,
      explanation: `One equation has $+y$ and the other has $-y$, so add them: $6x = 24$ and $x = 4$. The value 3 is $y$. Subtracting the equations and dropping the $y$ terms gives $2x = 14$ and 7. Adding the right sides but subtracting on the left gives $2x = 24$ and 12.`,
    },
    {
      id: 'swpf2-q6',
      type: 'quiz' as const,
      question: `The lines $y = 4x + 1$ and $y = 4x + 6$ are drawn on the same graph. At how many points do they cross?`,
      options: [`Zero`, `Exactly one`, `Exactly two`, `Infinitely many`],
      correctAnswer: 0,
      explanation: `Both lines have slope 4 but they cross the $y$-axis at different places, 1 and 6. Lines with the same slope and different starting points are parallel and never meet, so they share no point. Crossing once needs two different slopes, and infinitely many shared points needs the same line written twice. Two straight lines can never cross exactly twice.`,
    },
  ],
}
