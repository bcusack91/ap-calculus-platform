export const lessonData = {
  topicSlug: 'act-numbers-fractions-percents-foundations-act',
  sections: [
    {
      id: 'nfpf1-basics',
      type: 'text' as const,
      content: `# Numbers, Fractions & Percents: Foundations

**Part 1 of 2 — Number Rules and Adding Fractions**

### Prime numbers

A **factor** of a number divides it with nothing left over. The factors of 6 are 1, 2, 3 and 6.

A **prime number** has exactly two factors: 1 and itself. The first primes are 2, 3, 5, 7, 11, 13, 17 and 19. The number 1 is **not** prime. The number 2 is the only even prime.

To test a number under 100, try dividing it by 2, 3, 5 and 7. If one of them divides evenly, the number is not prime.

**Worked example.** Is 69 prime?

**Step 1.** 69 is odd, so 2 does not divide it.

**Step 2.** Try 3: $69 \\div 3 = 23$, a whole number.

**Step 3.** So $69 = 3 \\times 23$. It is **not prime**.

> Trap: an odd number is not always prime. Always test 3 and 7. For example, $77 = 7 \\times 11$.

### Order of operations

When an expression has several steps, do them in this order:

1. **Parentheses** and absolute value bars
2. **Exponents**
3. **Multiply and divide**, from left to right
4. **Add and subtract**, from left to right

**Worked example.** What is $20 - 3 \\times 4 + 1$?

**Step 1.** Multiply first: $3 \\times 4 = 12$.

**Step 2.** Now go left to right: $20 - 12 = 8$, then $8 + 1 = 9$.

> Trap: working left to right from the start. $20 - 3 = 17$ and then $17 \\times 4 = 68$ is wrong.

### Absolute value

The **absolute value** of a number is its distance from 0 on the number line. A distance is never negative, so $|-5| = 5$ and $|5| = 5$.

**Worked example.** What is $|2 - 8| + |-4|$?

**Step 1.** Do the arithmetic inside the first bars: $2 - 8 = -6$.

**Step 2.** Take each absolute value: $|-6| = 6$ and $|-4| = 4$.

**Step 3.** Add: $6 + 4 = 10$.

> Trap: making each number positive before you subtract. $|2 - 8|$ is 6, not 10.

### Adding fractions

A fraction has a **numerator** on top and a **denominator** on the bottom. You can add fractions only when the denominators match. Pick a **common denominator**, a number both bottoms divide into. Then multiply each top by the same number as its bottom.

**Worked example.** What is $\\frac{1}{2} + \\frac{2}{5}$?

**Step 1.** Both 2 and 5 divide into 10.

**Step 2.** $\\frac{1}{2} = \\frac{5}{10}$ and $\\frac{2}{5} = \\frac{4}{10}$.

**Step 3.** Add the tops and keep the bottom: $\\frac{5}{10} + \\frac{4}{10} = \\frac{9}{10}$.

> Trap: adding straight across. $\\frac{1}{2} + \\frac{2}{5}$ is not $\\frac{3}{7}$.`,
    },
    {
      id: 'nfpf1-q1',
      type: 'quiz' as const,
      question: `Which of the following numbers has exactly two factors, 1 and itself?`,
      options: [`$39$`, `$49$`, `$69$`, `$79$`],
      correctAnswer: 3,
      explanation: `79 is prime: it is odd, and 3, 5 and 7 do not divide it evenly. $39 = 3 \\times 13$ and $69 = 3 \\times 23$, so they fail the test for 3. $49 = 7 \\times 7$, which is missed by testing only 2, 3 and 5.`,
    },
    {
      id: 'nfpf1-q2',
      type: 'quiz' as const,
      question: `What is the value of $18 + 12 \\div 3 - 2 \\times 4$?`,
      options: [`$2$`, `$14$`, `$32$`, `$66$`],
      correctAnswer: 1,
      explanation: `Divide and multiply first: $12 \\div 3 = 4$ and $2 \\times 4 = 8$. Then $18 + 4 - 8 = 14$. $32$ works strictly left to right, and $2$ adds $18 + 12$ before dividing. $66$ does $3 - 2$ first, which turns $12 \\div 3$ into $12 \\div 1$.`,
    },
    {
      id: 'nfpf1-q3',
      type: 'quiz' as const,
      question: `What is the value of $|-4| + |2 - 7|$?`,
      options: [`$9$`, `$1$`, `$-1$`, `$-9$`],
      correctAnswer: 0,
      explanation: `Inside the second bars, $2 - 7 = -5$, and $|-5| = 5$. Also $|-4| = 4$, so the sum is $4 + 5 = 9$. $1$ keeps the $-4$ negative, and $-1$ leaves $2 - 7$ as $-5$. $-9$ ignores both sets of bars.`,
    },
    {
      id: 'nfpf1-q4',
      type: 'quiz' as const,
      question: `A recipe uses $\\frac{1}{3}$ cup of milk and $\\frac{3}{8}$ cup of water. How many cups of liquid is that in all?`,
      options: [`$\\frac{1}{8}$`, `$\\frac{1}{6}$`, `$\\frac{4}{11}$`, `$\\frac{17}{24}$`],
      correctAnswer: 3,
      explanation: `With the common denominator 24: $\\frac{8}{24} + \\frac{9}{24} = \\frac{17}{24}$. $\\frac{4}{11}$ adds straight across. $\\frac{1}{8}$ multiplies the fractions instead of adding, and $\\frac{1}{6}$ changes the bottoms to 24 without changing the tops.`,
    },
  ],
}
