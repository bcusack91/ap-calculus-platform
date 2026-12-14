export const actExpRootPart3Data = {
  topicSlug: 'act-exponents-roots-act',
  sections: [
    {
      id: 'exr3-form',
      type: 'text' as const,
      content: `# Exponents, Roots & Scientific Notation

**Part 3 of 3 — Scientific Notation**

**Scientific notation** writes a number as $a \\times 10^n$, where $a$ is at least 1 and less than 10 and $n$ is an integer.

### Converting

The exponent tells you how many places the decimal point moves.

- **Positive exponent:** a large number. $3.2 \\times 10^5 = 320{,}000$ (5 places right).
- **Negative exponent:** a small number between 0 and 1. $4.7 \\times 10^{-3} = 0.0047$ (3 places left).

To go the other way, slide the decimal point until one nonzero digit sits in front of it, and count the moves.

**Worked example.** The Sun is about 149,600,000 kilometers from Earth. In scientific notation, the decimal point moves 8 places to land after the 1: $1.496 \\times 10^8$. Likewise $0.00052 = 5.2 \\times 10^{-4}$ (4 moves).

### Fixing the front number

$45 \\times 10^6$ is not in scientific notation because 45 is not less than 10. Write $45 = 4.5 \\times 10^1$, so the number is $4.5 \\times 10^7$. In the same way, $0.3 \\times 10^5 = 3 \\times 10^4$. The two parts balance: when the front number gets **smaller**, the exponent gets **bigger**.

### Comparing

Compare the exponents first. The larger exponent wins, whatever the front numbers are: $2 \\times 10^7$ is greater than $9 \\times 10^6$. Only when the exponents match do you compare front numbers.

**Worked example.** Order $3.1 \\times 10^{-4}$, $8 \\times 10^{-5}$ and $0.0004$ from least to greatest. As decimals they are 0.00031, 0.00008 and 0.0004, so the order is $8 \\times 10^{-5}$, $3.1 \\times 10^{-4}$, $0.0004$.

### The traps

- Counting zeros instead of decimal moves: 320,000 has four zeros, but the exponent is 5.
- Reading a negative exponent as a negative number: $4.7 \\times 10^{-3}$ is positive and small.`
    },
    {
      id: 'exr3-q1',
      type: 'quiz' as const,
      question: `A human hair is about 0.000075 meter wide. Which of the following expresses this width, in meters, in scientific notation?`,
      options: [`$7.5 \\times 10^{-6}$`, `$7.5 \\times 10^{-5}$`, `$7.5 \\times 10^{-4}$`, `$7.5 \\times 10^{5}$`],
      correctAnswer: 1,
      explanation: `The decimal point moves 5 places right to sit after the 7, and the number is less than 1, so the width is $7.5 \\times 10^{-5}$. $7.5 \\times 10^{-4}$ counts the four zeros after the decimal point instead of the moves, and $7.5 \\times 10^{-6}$ counts every digit after it. $7.5 \\times 10^{5}$ is 750,000, a large number.`
    },
    {
      id: 'exr3-q2',
      type: 'quiz' as const,
      question: `Which of the following numbers is the greatest?`,
      options: [`$9.8 \\times 10^{-4}$`, `$0.00089$`, `$45 \\times 10^{-5}$`, `$1.2 \\times 10^{-3}$`],
      correctAnswer: 3,
      explanation: `Write each as a decimal: 0.00098, 0.00089, 0.00045 and 0.0012. The greatest is $1.2 \\times 10^{-3}$, because $-3$ is the largest exponent once every number is in scientific notation. $9.8 \\times 10^{-4}$ has a larger front number but a smaller exponent, and $45 \\times 10^{-5}$ is only $4.5 \\times 10^{-4}$.`
    },
    {
      id: 'exr3-ops',
      type: 'text' as const,
      content: `### Multiplying and dividing

Work with the front numbers and the powers of ten separately, using the exponent rules from Part 1. Then fix the front number if needed.

- $(3 \\times 10^4)(5 \\times 10^7) = 15 \\times 10^{11} = 1.5 \\times 10^{12}$
- $\\frac{8.4 \\times 10^9}{2 \\times 10^3} = 4.2 \\times 10^6$
- $(2 \\times 10^3)^4 = 16 \\times 10^{12} = 1.6 \\times 10^{13}$

**Worked example.** Light travels about $3 \\times 10^8$ meters per second. How far does it travel in $4 \\times 10^3$ seconds?

Distance $= (3 \\times 10^8)(4 \\times 10^3) = 12 \\times 10^{11} = 1.2 \\times 10^{12}$ meters.

A reciprocal or a fraction of a power works the same way. $\\frac{1}{5 \\times 10^{-4}} = 0.2 \\times 10^4 = 2 \\times 10^3$, and half of $10^{12}$ is $0.5 \\times 10^{12} = 5 \\times 10^{11}$.

### Adding and subtracting

The powers of ten must **match** before you combine front numbers.

**Worked example.** $4.2 \\times 10^6 + 3 \\times 10^5$: rewrite $3 \\times 10^5$ as $0.3 \\times 10^6$. The sum is $4.5 \\times 10^6$.

The same idea handles bare powers: $10^9 - 10^7 = 100 \\times 10^7 - 1 \\times 10^7 = 99 \\times 10^7$.

### On the calculator

Put each number in parentheses: $(8.4 \\times 10^9) \\div (2 \\times 10^3)$. Without them, the calculator divides by 2 and then multiplies by $10^3$. A display of 4.2E6 means $4.2 \\times 10^6$.

### The traps

- Stopping at $15 \\times 10^{11}$ when the choices are in scientific notation.
- Adding front numbers when the exponents differ: $4.2 \\times 10^6 + 3 \\times 10^5$ is not $7.2 \\times 10^6$.
- Dividing with a negative exponent: $\\frac{10^4}{10^{-2}} = 10^{4-(-2)} = 10^6$.`
    },
    {
      id: 'exr3-q3',
      type: 'quiz' as const,
      question: `Each server in a data center stores $6 \\times 10^{12}$ bytes, and the center has $4.5 \\times 10^3$ servers. How many bytes can the data center store in all?`,
      options: [`$1.05 \\times 10^{16}$`, `$2.7 \\times 10^{15}$`, `$2.7 \\times 10^{16}$`, `$2.7 \\times 10^{36}$`],
      correctAnswer: 2,
      explanation: `Multiply the front numbers and add the exponents: $27 \\times 10^{15}$, which is $2.7 \\times 10^{16}$ in scientific notation. $2.7 \\times 10^{15}$ moves the decimal point in 27 without raising the exponent. $2.7 \\times 10^{36}$ multiplies the exponents, and $1.05 \\times 10^{16}$ adds the front numbers ($6 + 4.5$) instead of multiplying.`
    },
    {
      id: 'exr3-q4',
      type: 'quiz' as const,
      question: `Which of the following is equal to $\\frac{3.6 \\times 10^{-2}}{9 \\times 10^{4}}$?`,
      options: [`$4 \\times 10^{-7}$`, `$4 \\times 10^{-6}$`, `$4 \\times 10^{-5}$`, `$4 \\times 10^{1}$`],
      correctAnswer: 0,
      explanation: `$3.6 \\div 9 = 0.4$ and $10^{-2-4} = 10^{-6}$, giving $0.4 \\times 10^{-6} = 4 \\times 10^{-7}$. $4 \\times 10^{-6}$ changes 0.4 to 4 without lowering the exponent, and $4 \\times 10^{-5}$ moves the exponent the wrong way. $4 \\times 10^{1}$ adds the exponents ($-2 + 4$) instead of subtracting.`
    }
  ]
}
