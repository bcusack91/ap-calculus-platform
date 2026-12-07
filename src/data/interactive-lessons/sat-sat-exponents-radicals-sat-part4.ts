export const satExponentsPart4Data = {
  topicSlug: 'sat-exponents-radicals-sat',
  sections: [
    {
      id: 'er4-intro',
      type: 'text' as const,
      content: `# Exponents & Radicals

**Part 4 of 7 — Solving Equations with Exponents**

### Strategy 1: Make the Bases Match

If $2^{3x} = 8^{x+1}$:
- Rewrite $8 = 2^3$: $2^{3x} = (2^3)^{x+1} = 2^{3x+3}$
- Bases match → $3x = 3x + 3$? That gives $0 = 3$, so **no solution**.

### Strategy 2: Bracket the Answer with Whole-Number Powers

If $3^x = 15$, no whole-number exponent works, because $15$ is not a power of $3$. The SAT will not ask for an exact value here, but it might ask:
- "Between which two integers is $x$?" Since $3^2 = 9 < 15 < 27 = 3^3$, $x$ is between 2 and 3.

### Strategy 3: Exponential Equations from Context

"A population doubles every 5 years. Starting at 1000, when will it reach 8000?"

$1000 \\cdot 2^{t/5} = 8000$ → $2^{t/5} = 8 = 2^3$ → $t/5 = 3$ → $t = 15$ years.

---

### Worked Example 1

**Solve $25^{x-1} = 125$.**

| Step | Work |
|------|------|
| Rewrite as powers of 5 | $5^{2(x-1)} = 5^3$ |
| Set exponents equal | $2(x-1) = 3$ |
| Solve | $2x - 2 = 3$ → $x = 5/2$ |

### Worked Example 2

**If $2^a = 5$, express $2^{3a}$ in terms of a number.**

| Step | Work |
|------|------|
| Use power rule | $2^{3a} = (2^a)^3$ |
| Substitute | $= 5^3 = 125$ |`
    },
    {
      id: 'er4-quiz1',
      type: 'multiple-choice' as const,
      content: '**Exponential Equations** 🎯',
      exercise: {
        questions: [
          {
            question: 'If $4^x = 32$, what is $x$?',
            options: ['$5/2$', '$8$', '$3$', '$4$'],
            correctAnswer: 0,
            explanation: '$4^x = 32$ → $(2^2)^x = 2^5$ → $2^{2x} = 2^5$ → $2x = 5$ → $x = 5/2$.'
          },
          {
            question: 'A population of bacteria triples every 4 hours. Starting with 500 bacteria, the population after $t$ hours is $P(t) = 500 \\cdot 3^{t/4}$. After 12 hours, the population is:',
            options: ['$13{,}500$', '$4{,}500$', '$1{,}500$', '$40{,}500$'],
            correctAnswer: 0,
            explanation: '$P(12) = 500 \\cdot 3^{12/4} = 500 \\cdot 3^3 = 500 \\cdot 27 = 13{,}500$.'
          },
          {
            question: 'If $9^{a} = 3^{a+4}$, what is $a$?',
            options: ['$4$', '$2$', '$8$', '$-4$'],
            correctAnswer: 0,
            explanation: '$9^a = (3^2)^a = 3^{2a}$. So $3^{2a} = 3^{a+4}$ → $2a = a + 4$ → $a = 4$.'
          }
        ]
      }
    },
    {
      id: 'er4-text2',
      type: 'text' as const,
      content: `### More Exponential Equations

Several bases, a fraction as the base, or a quadratic hiding in the exponent: write everything in ONE base, then set the exponents equal.

### Worked Example 3

**$2^x \\cdot 4^{x+1} = 8^3$. Find $x$.**

| Step | Work |
|------|------|
| Convert to base 2 | $2^x \\cdot 2^{2(x+1)} = 2^9$ |
| Simplify left side | $2^{x + 2x + 2} = 2^9$ |
| Set exponents equal | $3x + 2 = 9$ |
| Solve | $x = 7/3$ |

### Worked Example 4 — A Fraction as the Base

**If $\\left(\\frac{1}{2}\\right)^{x} = 4^{x-3}$, what is the value of $4^{x-3}$?**

| Step | Work |
|------|------|
| Write both sides in base $2$ | $2^{-x} = 2^{2(x-3)} = 2^{2x-6}$ |
| Set exponents equal | $-x = 2x - 6$ → $x = 2$ |
| Answer the question | $4^{x-3} = 4^{-1} = \\frac{1}{4}$ |

> **SAT Tip:** A reciprocal is a negative exponent: $\\frac{1}{2} = 2^{-1}$ and $\\frac{1}{32} = 2^{-5}$, so $2^{x} = \\frac{1}{32}$ gives $x = -5$. Here $x = 2$ is a step on the way, not the answer.

### Worked Example 5 — A Quadratic in the Exponent

**The equation $3^{x^{2}} \\cdot 3^{5} = \\left(3^{x}\\right)^{6}$ has two solutions. What is the positive difference between them?**

| Step | Work |
|------|------|
| Left side: add exponents | $3^{x^{2}+5}$ |
| Right side: multiply exponents | $3^{6x}$ |
| Set exponents equal | $x^{2} + 5 = 6x$ → $x^{2} - 6x + 5 = 0$ |
| Factor | $(x - 1)(x - 5) = 0$ → $x = 1$ or $x = 5$ |
| Positive difference | $5 - 1 = 4$ |`
    },
    {
      id: 'er4-quiz2',
      type: 'multiple-choice' as const,
      content: '**Exponential Equations** 🎯',
      exercise: {
        questions: [
          {
            question: 'If $9^{x} = 27^{x-1}$, what is the value of $x$?',
            options: ['$3$', '$1$', '$-3$', '$\\frac{3}{2}$'],
            correctAnswer: 0,
            explanation: 'Write both sides in base $3$: $3^{2x} = 3^{3(x-1)}$, so $2x = 3x - 3$ and $x = 3$. Getting $1$ forgets to distribute the $3$ over $x - 1$.'
          },
          {
            question: 'If $2^x = 10$, what is $2^{x+3}$?',
            options: ['$80$', '$30$', '$13$', '$1000$'],
            correctAnswer: 0,
            explanation: '$2^{x+3} = 2^x \\cdot 2^3 = 10 \\cdot 8 = 80$.'
          },
          {
            question: 'If $5^{2x-1} = 125$, what is the value of $x$?',
            options: ['$2$', '$1$', '$3$', '$63$'],
            correctAnswer: 0,
            explanation: '$125 = 5^3$, so $2x - 1 = 3$ and $x = 2$. Getting $63$ treats the equation as $2x - 1 = 125$.'
          }
        ]
      }
    },
    {
      id: 'er4-dropdown',
      type: 'dropdown-select' as const,
      content: '**Match the Base** 🔍\n\nRewrite each number as a power of 2 or 3.',
      exercise: {
        dropdowns: [
          { label: '$64$ as a power of 2', options: ['$2^{6}$', '$2^{5}$', '$2^{8}$', '$2^{4}$'] },
          { label: '$\\frac{1}{27}$ as a power of 3', options: ['$3^{-3}$', '$3^{-2}$', '$3^{3}$', '$(-3)^{3}$'] },
          { label: '$\\sqrt{8}$ as a power of 2', options: ['$2^{3/2}$', '$2^{1/2}$', '$2^{3}$', '$2^{2/3}$'] },
          { label: '$16^{1/2}$ simplified', options: ['4', '8', '2', '256'] }
        ],
        correctAnswers: ['$2^{6}$', '$3^{-3}$', '$2^{3/2}$', '4'],
        hint1: '$64 = 2 \\times 2 \\times 2 \\times 2 \\times 2 \\times 2$.',
        hint2: '$\\frac{1}{27} = \\frac{1}{3^3} = 3^{-3}$.',
        hint3: '$\\sqrt{8} = 8^{1/2} = (2^3)^{1/2} = 2^{3/2}$.',
        explanation: '$64 = 2^6$. $1/27 = 3^{-3}$. $\\sqrt{8} = (2^3)^{1/2} = 2^{3/2}$. $16^{1/2} = \\sqrt{16} = 4$.'
      }
    },
    {
      id: 'er4-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 4

| Strategy | When to Use |
|----------|-------------|
| Match bases | Both sides can be written as same base |
| "Between which integers" | Can't match bases; evaluate at integer exponents |
| $2^{x+k} = 2^x \\cdot 2^k$ | "If $2^x = n$, find $2^{x+k}$" |
`
    }
  ]
};
