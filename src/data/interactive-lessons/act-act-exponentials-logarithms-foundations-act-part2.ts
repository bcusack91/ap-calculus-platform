export const lessonData = {
  topicSlug: 'act-exponentials-logarithms-foundations-act',
  sections: [
    {
      id: 'exlf2-intro',
      type: 'text' as const,
      content: `# Exponentials & Logarithms: Foundations

**Part 2 of 2 — What a Logarithm Is and the Three Log Rules**

A **logarithm** (log) is an exponent. $\\log_2 8$ asks one question: "2 to what power gives 8?" Since $2^3 = 8$, the answer is 3.

### Switching forms

$\\log_b a = c$ means the same thing as $b^c = a$.

| Log form | Exponential form |
|------|------|
| $\\log_3 9 = 2$ | $3^2 = 9$ |
| $\\log_5 125 = 3$ | $5^3 = 125$ |

The small number $b$ is the **base**. It stays the base in both forms. The answer to the log is the **exponent**.

### Special values

- $\\log$ with no base written means base 10. $\\log 1{,}000 = 3$ because $10^3 = 1{,}000$. For a 1 followed by zeros, count the zeros.
- $\\log_b 1 = 0$ for every base, because $b^0 = 1$.
- $\\log_b b = 1$, because $b^1 = b$.

### Same question, two ways

$5^x = 25$ and $\\log_5 25$ ask the same thing: what power of 5 gives 25? Both answers are 2. So counting factors solves both kinds. $3^x = 27$ gives $x = 3$, and $\\log_3 27 = 3$.

### Worked example 1

If $\\log_3 x = 4$, what is $x$?

- **Step 1.** Switch forms. The base 3 is raised to the answer 4: $x = 3^4$.
- **Step 2.** $3 \\cdot 3 \\cdot 3 \\cdot 3 = 81$.
- **Answer:** $x = 81$. It is not $3 \\cdot 4 = 12$ and not $4^3 = 64$.

### The three log rules

Each rule needs the **same base** on every log.

- **Product rule.** Adding logs multiplies the numbers inside: $\\log_2 4 + \\log_2 5 = \\log_2 20$.
- **Quotient rule.** Subtracting logs divides them: $\\log_2 18 - \\log_2 3 = \\log_2 6$.
- **Power rule.** An exponent inside comes down in front: $\\log_2(x^3) = 3\\log_2 x$. It also works backward: $2\\log_2 5 = \\log_2 5^2 = \\log_2 25$.

### Worked example 2

What is the value of $\\log_3 6 + \\log_3 \\frac{3}{2}$?

- **Step 1.** Adding logs, so multiply inside: $6 \\cdot \\frac{3}{2} = 9$.
- **Step 2.** Now find $\\log_3 9$. Since $3^2 = 9$, the value is 2.
- **Answer:** 2.

### Worked example 3

If $\\log_5 x = \\log_5 12 - \\log_5 4$, what is $x$?

- Subtracting logs, so divide inside: $12 \\div 4 = 3$.
- The right side is $\\log_5 3$, so $x = 3$.

### The beginner trap

Doing the same operation inside the log that you see outside. $\\log_2 4 + \\log_2 5$ is $\\log_2 20$, not $\\log_2 9$. Adding outside means **multiplying** inside, and subtracting outside means **dividing** inside.`
    },
    {
      id: 'exlf2-q1',
      type: 'quiz' as const,
      question: `Which equation is equivalent to $\\log_3 81 = 4$?`,
      options: [`$4^3 = 81$`, `$3^4 = 81$`, `$81^4 = 3$`, `$3^{81} = 4$`],
      correctAnswer: 1,
      explanation: `$\\log_b a = c$ means $b^c = a$, so the base 3 is raised to the answer 4: $3^4 = 81$. $4^3 = 81$ switches the base and the exponent, and it is false since $4^3 = 64$. $81^4 = 3$ and $3^{81} = 4$ put the number inside the log in the wrong place.`
    },
    {
      id: 'exlf2-q2',
      type: 'quiz' as const,
      question: `If $\\log_2 x = 5$, what is the value of $x$?`,
      options: [`$7$`, `$10$`, `$25$`, `$32$`],
      correctAnswer: 3,
      explanation: `In exponential form, $x = 2^5 = 2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 = 32$. $10$ multiplies the base by the answer, and $7$ adds them. $25$ is $5^2$, with the base and the exponent switched.`
    },
    {
      id: 'exlf2-q3',
      type: 'quiz' as const,
      question: `What is the value of $\\log_4 2 + \\log_4 8$?`,
      options: [`$2$`, `$10$`, `$16$`, `$\\log_4 10$`],
      correctAnswer: 0,
      explanation: `Adding logs multiplies inside: $\\log_4(2 \\cdot 8) = \\log_4 16$, and $4^2 = 16$, so the value is 2. $16$ stops at the number inside the log. $\\log_4 10$ adds 2 and 8 inside instead of multiplying, and $10$ makes the same error and drops the log.`
    },
    {
      id: 'exlf2-q4',
      type: 'quiz' as const,
      question: `Which expression is equivalent to $3\\log_2 5$?`,
      options: [`$\\log_2 8$`, `$\\log_2 15$`, `$\\log_2 125$`, `$\\log_2 243$`],
      correctAnswer: 2,
      explanation: `The power rule moves the 3 up as an exponent: $3\\log_2 5 = \\log_2 5^3 = \\log_2 125$. $\\log_2 15$ multiplies 3 by 5 instead of cubing 5, and $\\log_2 8$ adds them. $\\log_2 243$ is $\\log_2 3^5$, with the base and the exponent switched.`
    },
    {
      id: 'exlf2-q5',
      type: 'quiz' as const,
      question: `The number 1 can be written as a power of 8. Which number does $\\log_8 1$ equal?`,
      options: [`$0$`, `$1$`, `$\\frac{1}{8}$`, `$8$`],
      correctAnswer: 0,
      explanation: `The question is: 8 to what power equals 1? Any base to the power 0 is 1, so $\\log_8 1 = 0$. The value 1 is $\\log_8 8$. The values $\\frac{1}{8}$ and 8 come from dividing or multiplying 1 and 8, but a log is an exponent.`,
    },
    {
      id: 'exlf2-q6',
      type: 'quiz' as const,
      question: `Written as a single logarithm, what is $\\log_3 40 - \\log_3 5$?`,
      options: [`$\\log_3 35$`, `$\\log_3 8$`, `$\\log_3 200$`, `$\\frac{40}{5}$`],
      correctAnswer: 1,
      explanation: `Subtracting logs with the same base means dividing the numbers inside: $\\log_3 \\frac{40}{5} = \\log_3 8$. Subtracting inside gives $\\log_3 35$, and multiplying, the rule for adding logs, gives $\\log_3 200$. The log must stay, so $\\frac{40}{5}$ alone is not equal to it.`,
    },
    {
      id: 'exlf2-q7',
      type: 'quiz' as const,
      question: `When no base is written, $\\log$ means base 10. What number does $\\log 1{,}000{,}000$ equal?`,
      options: [`$5$`, `$6$`, `$7$`, `$100{,}000$`],
      correctAnswer: 1,
      explanation: `The log asks for the power of 10 that gives 1,000,000. That number is a 1 followed by 6 zeros, so $10^6 = 1{,}000{,}000$ and the log is 6. Counting all 7 digits gives 7, and missing a zero gives 5. Dividing by 10 gives 100,000.`,
    },
  ]
}
