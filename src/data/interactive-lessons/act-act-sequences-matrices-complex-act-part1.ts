export const actSeqMatCxPart1Data = {
  topicSlug: 'act-sequences-matrices-complex-act',
  sections: [
    {
      id: 'smc1-arithmetic',
      type: 'text' as const,
      content: `
# Sequences, Matrices, Complex Numbers & Vectors

**Part 1 of 3 — Arithmetic & Geometric Sequences**

### Arithmetic sequences: add the same number

An **arithmetic sequence** adds the same number, the **common difference** $d$, at every step. Find $d$ by subtracting any term from the one after it.

To reach the $n$th term, start at the first term and take $n - 1$ steps:

$$a_n = a_1 + (n - 1)d$$

**Worked example.** What is the 30th term of $7, 12, 17, 22, \\ldots$?

- $d = 12 - 7 = 5$.
- From term 1 to term 30 is 29 steps, not 30.
- $a_{30} = 7 + 29(5) = 152$.

**Trap:** multiplying $d$ by $n$ instead of $n - 1$. That gives 157 here.

### Finding the difference from two terms

When the ACT gives two terms that are not neighbors, count the steps between them.

**Worked example.** In an arithmetic sequence, the 3rd term is 11 and the 8th term is 46. What is the 1st term?

- From term 3 to term 8 is $8 - 3 = 5$ steps, and the terms rise by $46 - 11 = 35$. So $d = 35 \\div 5 = 7$.
- Term 1 is 2 steps back from term 3: $11 - 2(7) = -3$.

### Adding up an arithmetic series

The sum of an arithmetic sequence is the **number of terms times the average of the first and last terms**:

$$S_n = \\frac{n}{2}(a_1 + a_n)$$

**Worked example.** A display of cans has 4 cans in the top row, and each row below has 3 more cans than the row above it. How many cans are in a display of 12 rows?

- Last row: $a_{12} = 4 + 11(3) = 37$.
- Sum: $\\frac{12}{2}(4 + 37) = 6(41) = 246$.

**Trap:** stopping at 37. That is the last row, not the total.
`,
    },
    {
      id: 'smc1-q1',
      type: 'quiz' as const,
      question: 'The first 4 terms of an arithmetic sequence are $46, 39, 32, 25$. What is the 15th term of the sequence?',
      options: ['$-98$', '$-59$', '$-52$', '$144$'],
      correctAnswer: 2,
      explanation: 'The common difference is $39 - 46 = -7$, and the 15th term is 14 steps from the 1st: $46 + 14(-7) = 46 - 98 = -52$. Taking 15 steps gives $-59$. Using $d = +7$ gives $144$, and $-98$ is only $14d$ with the first term left off.',
    },
    {
      id: 'smc1-q2',
      type: 'quiz' as const,
      question: 'Mara puts 15 dollars into a savings jar in week 1. Each week after that, she puts in 4 dollars more than she did the week before. How many dollars has she put into the jar in total after 10 weeks?',
      options: ['$51$', '$330$', '$350$', '$660$'],
      correctAnswer: 1,
      explanation: 'In week 10 she puts in $15 + 9(4) = 51$ dollars, so the total is $\\frac{10}{2}(15 + 51) = 5(66) = 330$. The value 51 is week 10 alone. Using 10 steps for the last week gives 55 and a total of 350, and forgetting to halve gives 660.',
    },
    {
      id: 'smc1-geometric',
      type: 'text' as const,
      content: `
### Geometric sequences: multiply by the same number

A **geometric sequence** multiplies by the same number, the **common ratio** $r$, at every step. Find $r$ by dividing any term by the one before it.

$$a_n = a_1 \\cdot r^{n-1}$$

**Worked example.** What is the 6th term of $3, 6, 12, 24, \\ldots$?

- $r = 6 \\div 3 = 2$.
- Five steps from term 1: $a_6 = 3 \\cdot 2^5 = 3 \\cdot 32 = 96$.

**Trap:** using $2^6$ (one step too many), which gives 192.

To tell the two types apart, check the gaps: equal differences mean arithmetic, equal ratios mean geometric.

### Ratios that are fractions or negative

The ratio can shrink the terms or flip their signs.

**Worked example.** The 1st term of a geometric sequence is 80 and the 4th term is 10. What is the common ratio?

- Three steps: $80 \\cdot r^3 = 10$, so $r^3 = \\frac{1}{8}$ and $r = \\frac{1}{2}$.

With $r = -2$ the signs alternate: $3, -6, 12, -24, \\ldots$

### Sums of short geometric series

The ACT asks for the sum of only a few geometric terms. The fastest reliable method is to **write the terms out and add them**.

**Worked example.** A dropped ball rises 54 inches on its first bounce. Each bounce is $\\frac{2}{3}$ as high as the one before. What is the total of the first 4 bounce heights?

- Terms: $54, 36, 24, 16$.
- Sum: $54 + 36 + 24 + 16 = 130$ inches.

**Trap:** answering 16, the 4th height alone. Read whether the question wants a **term** or a **sum**.
`,
    },
    {
      id: 'smc1-q3',
      type: 'quiz' as const,
      question: 'The 2nd term of a geometric sequence is 12 and the 3rd term is 18. What is the 5th term?',
      options: ['$27$', '$30$', '$40.5$', '$60.75$'],
      correctAnswer: 2,
      explanation: 'The common ratio is $18 \\div 12 = 1.5$, so the 4th term is $18(1.5) = 27$ and the 5th is $27(1.5) = 40.5$. The value 27 stops one term early and 60.75 goes one term too far. Adding 6 each time, as if the sequence were arithmetic, gives 30.',
    },
    {
      id: 'smc1-q4',
      type: 'quiz' as const,
      question: 'A young tree grew 32 inches in its first year. In each year after that, it grew half as many inches as it did the year before. How many inches did the tree grow in total during its first 5 years?',
      options: ['$64$', '$62$', '$60$', '$2$'],
      correctAnswer: 1,
      explanation: 'List the yearly growth: $32, 16, 8, 4, 2$. The total is $32 + 16 + 8 + 4 + 2 = 62$ inches. The value 2 is the 5th year alone, and 60 adds only the first 4 years. Doubling the first year gives 64, which the total gets close to but never reaches.',
    },
  ],
}
