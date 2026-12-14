export const lessonData = {
  topicSlug: 'act-numbers-fractions-percents-thirty-plus-act',
  sections: [
    {
      id: 'nfpt1-lcm',
      type: 'text' as const,
      content: `# Numbers, Fractions & Percents: 30+

**Part 1 of 3 — Factors, Multiples and Primes**

Reminder: the LCM takes every prime at its highest power; the GCF takes the shared primes at their lowest powers.

### The LCM hidden in "must" and "how many"

Hard items never say "find the LCM." They hide it in one of two questions.

- **Must divide.** If $a$ and $b$ both divide $n$, then $\\text{LCM}(a, b)$ divides $n$, and nothing larger is guaranteed. Test $n = \\text{LCM}$ itself: if 6 and 15 divide $n$, then 30 must divide $n$, but 60 and 90 need not, since $n = 30$ works.
- **Counting.** The multiples of both $a$ and $b$ are exactly the multiples of $\\text{LCM}(a, b)$. The number of multiples of $k$ from 1 to $N$ is the whole-number part of $N \\div k$.

### Worked hard example

How many integers from 100 to 400, inclusive, are multiples of both 6 and 15?

1. $6 = 2 \\times 3$ and $15 = 3 \\times 5$, so the LCM is $2 \\times 3 \\times 5 = 30$, not $6 \\times 15 = 90$.
2. Up to 400: $400 \\div 30 = 13.3$, so 13 multiples. Below 100, that is up to 99: $99 \\div 30 = 3.3$, so 3 multiples.
3. In the range: $13 - 3 = 10$. Check with the ends: the first is 120 and the last is 390, and $(390 - 120) \\div 30 + 1 = 10$.

> Trap: multiplying 6 by 15. The shared 3 gets counted twice, and the multiples of 90 (180, 270 and 360) give only 3. Second trap: for a range that starts at $A$, subtract the count up to $A - 1$, so that $A$ itself stays in when it is a multiple.`,
    },
    {
      id: 'nfpt1-q1',
      type: 'quiz' as const,
      question: `How many integers from 48 to 250, inclusive, are divisible by both 8 and 12?`,
      options: [`$2$`, `$8$`, `$9$`, `$10$`],
      correctAnswer: 2,
      explanation: `The LCM of 8 and 12 is 24. There are 10 multiples of 24 up to 250 and 1 up to 47, so $10 - 1 = 9$, running from 48 to 240. $8$ subtracts the 2 multiples up to 48 and so drops 48 itself, and $10$ ignores the lower bound. $2$ uses $8 \\times 12 = 96$ in place of the LCM.`,
    },
    {
      id: 'nfpt1-q2',
      type: 'quiz' as const,
      question: `A positive integer $n$ leaves no remainder when divided by 14 and no remainder when divided by 21. Which of the following must also divide $n$ with no remainder?`,
      options: [`$28$`, `$42$`, `$147$`, `$294$`],
      correctAnswer: 1,
      explanation: `$14 = 2 \\times 7$ and $21 = 3 \\times 7$, so the LCM is $2 \\times 3 \\times 7 = 42$, and 42 must divide $n$. $n = 42$ itself shows the others can fail. $294$ is $14 \\times 21$, which counts the shared 7 twice, and $147 = 3 \\times 7^2$ also assumes a second 7. $28$ assumes a second 2.`,
    },
    {
      id: 'nfpt1-primes',
      type: 'text' as const,
      content: `### Parity: 2 is the only even prime

Every prime except 2 is odd. That one fact cracks most hard prime items.

- Two primes with an **odd sum** or an **odd difference**: one of them must be 2.
- Two primes with an **even product**: one of them must be 2.
- If both primes are larger than 2, their sum and difference are even and their product is odd.

### Worked hard example

Primes $p$ and $q$, with $p > q$, differ by 21. What is $p + q$?

1. An odd difference needs one even number and one odd number, so $q = 2$.
2. Then $p = 23$, which is prime. So $p + q = 25$.

> Trap: trying 1 and 22. The number 1 is not prime.

### GCF that ends in a count

If identical pieces must fit two or three lengths exactly and be as large as possible, the piece size is the **GCF**. Hard items then ask for the **number** of pieces.

### Worked hard example

A board 90 cm by 150 cm is cut into identical squares, as large as possible, with nothing left over. How many squares are there?

1. $90 = 2 \\times 3^2 \\times 5$ and $150 = 2 \\times 3 \\times 5^2$, so the GCF is $2 \\times 3 \\times 5 = 30$ cm.
2. Along the sides: $90 \\div 30 = 3$ and $150 \\div 30 = 5$.
3. A grid of 3 by 5 holds $3 \\times 5 = 15$ squares.

For a box, multiply all three counts. For separate ropes cut into equal pieces, add the counts instead.

> Trap: stopping at the side length, 30. Also, adding $3 + 5$ for a grid, or using the LCM, 450, which is larger than the board.`,
    },
    {
      id: 'nfpt1-q3',
      type: 'quiz' as const,
      question: `A storage crate has inside dimensions of 24 inches by 36 inches by 60 inches. It is packed completely with identical cubes, using whole cubes only, and the cubes are as large as possible. How many cubes fit in the crate?`,
      options: [`$10$`, `$12$`, `$30$`, `$240$`],
      correctAnswer: 2,
      explanation: `The GCF of 24, 36 and 60 is 12, so each cube is 12 inches on a side. That gives $2 \\times 3 \\times 5 = 30$ cubes. $12$ is the edge of a cube, not the count, and $10$ adds $2 + 3 + 5$ instead of multiplying. $240$ uses 6-inch cubes, a common factor that is not the greatest.`,
    },
    {
      id: 'nfpt1-q4',
      type: 'quiz' as const,
      question: `The numbers $p$ and $q$ are different primes, and $p + q$ is odd. Which of the following must be true?`,
      options: [`$pq$ is even`, `$p - q$ is even`, `$p > 2$ and $q > 2$`, `$p + q > 10$`],
      correctAnswer: 0,
      explanation: `An odd sum needs one even prime, and the only one is 2, so $pq$ has a factor of 2 and is even. Odd minus even is odd, so $p - q$ is not even. Requiring both to exceed 2 forgets that 2 is prime, and $2 + 3 = 5$ shows the sum can be less than 10.`,
    },
  ],
}
