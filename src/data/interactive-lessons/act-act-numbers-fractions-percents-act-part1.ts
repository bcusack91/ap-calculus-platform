export const actNumFracPctPart1Data = {
  topicSlug: 'act-numbers-fractions-percents-act',
  sections: [
    {
      id: 'nfp1-factors',
      type: 'text' as const,
      content: `# Numbers, Fractions & Percents

**Part 1 of 3 — Integers & Number Properties**

### Factors, multiples and primes

A **factor** of a number divides it evenly. A **multiple** is the number times a positive integer. A **prime** has exactly two factors, 1 and itself: 2, 3, 5, 7, 11, 13, and so on. 1 is not prime, and 2 is the only even prime.

To test for a prime, divide by the primes up to the square root. For 91, try 2, 3, 5, 7. Since $91 = 7 \\times 13$, it is not prime.

### GCF and LCM

The **greatest common factor (GCF)** is the largest number that divides both numbers. The **least common multiple (LCM)** is the smallest number both divide into. Split each into primes: $24 = 2^3 \\times 3$ and $60 = 2^2 \\times 3 \\times 5$.

- **GCF:** shared primes, lowest powers: $2^2 \\times 3 = 12$
- **LCM:** every prime, highest powers: $2^3 \\times 3 \\times 5 = 120$

**Worked example.** A baker packs 24 muffins and 60 cookies into identical boxes, using everything. What is the greatest number of boxes? It must divide both 24 and 60, so it is the GCF: **12 boxes**, each with 2 muffins and 5 cookies.

**Worked example.** One light blinks every 24 seconds and another every 60 seconds. They blink together now. When is the next time? It must be a multiple of both, so it is the LCM: **120 seconds** from now.

### Common multiples

Every common multiple of two numbers is a multiple of their LCM.

**Worked example.** How many positive integers less than 100 are multiples of both 6 and 8? Count multiples of the LCM, 24: they are 24, 48, 72 and 96, so the answer is **4**.

Likewise, a number divisible by 6 and 8 must be divisible by 24, but not always by 48 (test 24 itself).

> Trap: equal groups means GCF; events repeating together means LCM. Multiplying the two numbers rarely gives the least common multiple.`
    },
    {
      id: 'nfp1-q1',
      type: 'quiz' as const,
      question: `Ana goes to the gym every 12 days and Ben goes every 20 days. They are both at the gym today. In how many days will they next be at the gym on the same day?`,
      options: [`4`, `32`, `60`, `240`],
      correctAnswer: 2,
      explanation: `The answer must be a multiple of both 12 and 20, so find the LCM: $12 = 2^2 \\times 3$ and $20 = 2^2 \\times 5$, giving $2^2 \\times 3 \\times 5 = 60$ days. 4 is the GCF, which answers an equal-groups question instead. 32 adds the two numbers, and 240 multiplies them, which is a shared day but not the next one.`
    },
    {
      id: 'nfp1-q2',
      type: 'quiz' as const,
      question: `How many prime numbers are there between 20 and 40?`,
      options: [`3`, `4`, `5`, `6`],
      correctAnswer: 1,
      explanation: `Only odd numbers can qualify: 23, 29, 31 and 37 are prime, so there are 4. Counting 5 or 6 comes from including odd numbers such as 21, 27, 33 or 39, which are all multiples of 3, or 25 and 35, which are multiples of 5. Counting 3 misses one of the four, often 37.`
    },
    {
      id: 'nfp1-ops',
      type: 'text' as const,
      content: `### Even and odd

| Operation | Result |
|---|---|
| even ± even, or odd ± odd | even |
| even ± odd | odd |
| any integer × even | even |
| odd × odd | odd |

If you forget a rule, test small numbers such as 2 and 3.

**Worked example.** If $n$ is odd, which of $n^2$, $3n$, $n + 4$ and $7n + 1$ must be even? Test $n = 3$: the values are 9, 9, 7 and 22. Only $7n + 1$ is even, because odd × odd is odd and adding 1 makes it even.

**Worked example.** Two prime numbers add to 21. An odd sum needs one even number and one odd number, and the only even prime is 2. The primes are **2 and 19**.

### Order of operations

Work in this order:

1. **Parentheses** and absolute value bars
2. **Exponents**
3. **Multiplication and division** together, left to right
4. **Addition and subtraction** together, left to right

**Worked example.** $30 - 18 \\div 3 \\times 2 + 4$

Divide and multiply first, left to right: $18 \\div 3 = 6$, then $6 \\times 2 = 12$. Now $30 - 12 + 4 = 22$.

> Trap: multiplication does not come before division. Doing $3 \\times 2$ first gives $30 - 3 + 4 = 31$. On a calculator, type the whole expression at once.

### Absolute value as distance

$|x|$ is the distance from $x$ to 0, so it is never negative: $|-6| = 6$. In the same way, $|a - b|$ is the **distance between $a$ and $b$** on the number line. The distance between $-4$ and 9 is $|-4 - 9| = 13$.

**Worked example.** Which numbers are 5 units from $-2$? Move 5 units each way: $-2 + 5 = 3$ and $-2 - 5 = -7$.

Simplify inside the bars first, then take the positive value: $|3 - 10| - |-2| = 7 - 2 = 5$.

> Trap: the bars do not change each sign inside. $|3 - 10|$ is 7, not 13.`
    },
    {
      id: 'nfp1-q3',
      type: 'quiz' as const,
      question: `What is the value of $6 - |2 - 9| \\times 2$?`,
      options: [`$-16$`, `$-8$`, `$-2$`, `$20$`],
      correctAnswer: 1,
      explanation: `Inside the bars, $2 - 9 = -7$, and $|-7| = 7$. Multiply before subtracting: $7 \\times 2 = 14$, and $6 - 14 = -8$. $-2$ subtracts first, $(6 - 7) \\times 2$. $20$ leaves the bars as $-7$, and $-16$ changes the sign inside the bars to get 11.`
    },
    {
      id: 'nfp1-q4',
      type: 'quiz' as const,
      question: `If $m$ is an even integer and $n$ is an odd integer, which of the following must be an odd integer?`,
      options: [`$m + n$`, `$mn$`, `$m + 2n$`, `$n + 1$`],
      correctAnswer: 0,
      explanation: `Even plus odd is odd, so $m + n$ is odd. Test $m = 2$ and $n = 3$: $m + n = 5$, $mn = 6$, $m + 2n = 8$ and $n + 1 = 4$. $mn$ is even because any product with an even factor is even, and $m + 2n$ is even because $2n$ is even no matter what $n$ is.`
    },
  ]
}
