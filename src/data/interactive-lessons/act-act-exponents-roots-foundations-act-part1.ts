export const lessonData = {
  topicSlug: 'act-exponents-roots-foundations-act',
  sections: [
    {
      id: 'exrf1-intro',
      type: 'text' as const,
      content: `# Exponents, Roots & Scientific Notation: Foundations

**Part 1 of 2 — Exponent Rules and Powers of Ten**

An **exponent** tells you how many times to multiply a number by itself. In $2^4$, the 2 is the **base** and the 4 is the exponent: $2^4 = 2 \\cdot 2 \\cdot 2 \\cdot 2 = 16$. The exponent is not a multiplier. $2^4$ is 16, not $2 \\times 4 = 8$.

### Multiplying: add the exponents

$x^2 \\cdot x^3 = (x \\cdot x)(x \\cdot x \\cdot x) = x^5$. Count the factors: 2 plus 3 is 5. When the base is the same, **add** the exponents.

### Dividing: subtract the exponents

In $\\frac{x^6}{x^2}$, two of the six factors cancel, so four are left: $x^4$. When you divide, **subtract**: top exponent minus bottom exponent.

### A power of a power: multiply

$(x^2)^3$ means $x^2 \\cdot x^2 \\cdot x^2 = x^6$. So **multiply** the exponents: $2 \\times 3 = 6$. A power outside parentheses goes to **every** factor inside, numbers too: $(4x^3)^2 = 4^2 \\cdot x^6 = 16x^6$.

### Worked example 1

Which expression is equivalent to $3x^4 \\cdot 5x^2$?

- **Step 1.** The numbers in front are ordinary numbers. Multiply them: $3 \\times 5 = 15$.
- **Step 2.** Same base $x$, so add the exponents: $4 + 2 = 6$.
- **Answer:** $15x^6$.

Dividing works the same way. In $\\frac{12x^7}{4x^2}$, divide $12 \\div 4 = 3$ and subtract $7 - 2 = 5$ to get $3x^5$.

### Zero and negative exponents

- Any nonzero number to the power 0 is 1: $9^0 = 1$.
- A **negative exponent** means "one over": $3^{-2} = \\frac{1}{3^2} = \\frac{1}{9}$. It never makes the number negative.

### Scientific notation

**Scientific notation** writes a number as a number from 1 up to (not including) 10, times a power of 10.

- Positive exponent, big number. Move the decimal point right: $4.2 \\times 10^5 = 420{,}000$.
- Negative exponent, small number. Move it left: $3.8 \\times 10^{-2} = 0.038$.

To write 7,100 this way, slide the decimal point left until one digit is in front of it: 7.1. It moved 3 places, so the answer is $7.1 \\times 10^3$. Count the **moves**, not the zeros.

### Worked example 2

Which is equal to $(4 \\times 10^2)(2 \\times 10^6)$?

- **Step 1.** Multiply the front numbers: $4 \\times 2 = 8$.
- **Step 2.** Add the exponents of 10: $2 + 6 = 8$.
- **Answer:** $8 \\times 10^8$. To divide, divide the front numbers and subtract the exponents.

### The beginner trap

Multiplying exponents when you should add. $x^3 \\cdot x^4$ is $x^7$, not $x^{12}$. Multiply exponents **only** when a power sits outside parentheses, as in $(x^3)^4 = x^{12}$.`
    },
    {
      id: 'exrf1-q1',
      type: 'quiz' as const,
      question: `When $x \\neq 0$, which expression is equivalent to $\\frac{18x^{9}}{6x^{3}}$?`,
      options: [`$3x^{6}$`, `$3x^{3}$`, `$3x^{12}$`, `$12x^{6}$`],
      correctAnswer: 0,
      explanation: `Divide the front numbers and subtract the exponents: $18 \\div 6 = 3$ and $x^{9-3} = x^6$, so the answer is $3x^6$. $3x^{3}$ divides the exponents ($9 \\div 3$) instead of subtracting them, and $3x^{12}$ adds them as if multiplying. $12x^{6}$ subtracts the front numbers instead of dividing.`
    },
    {
      id: 'exrf1-q2',
      type: 'quiz' as const,
      question: `Which expression is equivalent to $(2x^5)^3$ for every real number $x$?`,
      options: [`$2x^{15}$`, `$6x^{15}$`, `$8x^{8}$`, `$8x^{15}$`],
      correctAnswer: 3,
      explanation: `The outside power goes to both factors: $2^3 = 8$ and $(x^5)^3 = x^{15}$, so the answer is $8x^{15}$. $2x^{15}$ forgets to cube the 2, and $6x^{15}$ multiplies 2 by 3 instead of cubing it. $8x^{8}$ adds the exponents 5 and 3 instead of multiplying them.`
    },
    {
      id: 'exrf1-q3',
      type: 'quiz' as const,
      question: `Which of the following numbers equals $5^{-2}$?`,
      options: [`$\\frac{1}{25}$`, `$\\frac{1}{10}$`, `$-10$`, `$-25$`],
      correctAnswer: 0,
      explanation: `A negative exponent means "one over": $5^{-2} = \\frac{1}{5^2} = \\frac{1}{25}$. $-25$ treats the negative exponent as a negative sign, and $-10$ multiplies 5 by $-2$. $\\frac{1}{10}$ takes the reciprocal but multiplies $5 \\times 2$ instead of squaring.`
    },
    {
      id: 'exrf1-q4',
      type: 'quiz' as const,
      question: `A city has about 4,800,000 residents. Which of the following expresses this number in scientific notation?`,
      options: [`$4.8 \\times 10^{-6}$`, `$4.8 \\times 10^{5}$`, `$4.8 \\times 10^{6}$`, `$4.8 \\times 10^{7}$`],
      correctAnswer: 2,
      explanation: `The decimal point moves 6 places left to sit after the 4, and the number is large, so it is $4.8 \\times 10^6$. $4.8 \\times 10^{5}$ counts the five zeros instead of the moves, and $4.8 \\times 10^{7}$ counts all seven digits. $4.8 \\times 10^{-6}$ has a negative exponent, which describes a number less than 1.`
    },
    {
      id: 'exrf1-q5',
      type: 'quiz' as const,
      question: `Which expression is equivalent to $6x^4 \\cdot 2x^5$ for every real number $x$?`,
      options: [`$8x^{9}$`, `$12x^{9}$`, `$12x^{20}$`, `$8x^{20}$`],
      correctAnswer: 1,
      explanation: `Multiply the numbers in front, $6 \\cdot 2 = 12$, and add the exponents, $4 + 5 = 9$: $12x^9$. Adding the 6 and the 2 gives 8 in front. Multiplying the exponents gives $x^{20}$, but that rule is for a power of a power, such as $(x^4)^5$.`,
    },
    {
      id: 'exrf1-q6',
      type: 'quiz' as const,
      question: `A grain of pollen has a mass of $7.4 \\times 10^{-4}$ gram. How is this mass written as an ordinary decimal, in grams?`,
      options: [`$0.0074$`, `$0.00074$`, `$0.000074$`, `$74{,}000$`],
      correctAnswer: 1,
      explanation: `The exponent is $-4$, so move the decimal point 4 places to the left: $7.4$ becomes $0.00074$. Moving 3 places gives 0.0074, and moving 5 places gives 0.000074. Moving 4 places to the right, as for a positive exponent, gives 74,000.`,
    },
    {
      id: 'exrf1-q7',
      type: 'quiz' as const,
      question: `A machine makes $4 \\times 10^3$ pins each minute. At this rate, how many pins does it make in $2 \\times 10^6$ minutes?`,
      options: [`$6 \\times 10^{9}$`, `$6 \\times 10^{18}$`, `$8 \\times 10^{9}$`, `$8 \\times 10^{18}$`],
      correctAnswer: 2,
      explanation: `Multiply the pins per minute by the number of minutes. The front numbers give $4 \\times 2 = 8$, and the exponents on 10 add, $3 + 6 = 9$: $8 \\times 10^9$. Multiplying the exponents gives $10^{18}$. Adding the front numbers gives 6 in place of 8.`,
    },
  ]
}
