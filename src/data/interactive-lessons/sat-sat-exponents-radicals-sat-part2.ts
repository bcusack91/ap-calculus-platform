export const satExponentsPart2Data = {
  topicSlug: 'sat-exponents-radicals-sat',
  sections: [
    {
      id: 'er2-intro',
      type: 'text' as const,
      content: `# Exponents & Radicals

**Part 2 of 7 — Radicals and Rational Exponents**

### Radical ↔ Exponent Conversion

$$a^{1/n} = \\sqrt[n]{a} \\qquad a^{m/n} = \\sqrt[n]{a^m} = (\\sqrt[n]{a})^m$$

**Examples:**
- $x^{1/2} = \\sqrt{x}$
- $x^{2/3} = \\sqrt[3]{x^2}$
- $8^{2/3} = (\\sqrt[3]{8})^2 = 2^2 = 4$

### Simplifying Radicals

$$\\sqrt{50} = \\sqrt{25 \\cdot 2} = 5\\sqrt{2}$$

Look for **perfect square factors**: 4, 9, 16, 25, 36, 49, 64, 81, 100...

### Rationalizing the Denominator

$$\\frac{3}{\\sqrt{5}} = \\frac{3}{\\sqrt{5}} \\cdot \\frac{\\sqrt{5}}{\\sqrt{5}} = \\frac{3\\sqrt{5}}{5}$$

---

### Worked Example 1

**Evaluate $16^{3/4}$.**

| Step | Work |
|------|------|
| Root first (denominator = 4) | $\\sqrt[4]{16} = 2$ |
| Then power (numerator = 3) | $2^3 = 8$ |
| Answer | $16^{3/4} = 8$ |

### Worked Example 2

**Rationalize $\\frac{2}{3 + \\sqrt{2}}$.**

| Step | Work |
|------|------|
| Multiply by conjugate | $\\frac{2}{3+\\sqrt{2}} \\cdot \\frac{3-\\sqrt{2}}{3-\\sqrt{2}}$ |
| Numerator | $2(3 - \\sqrt{2}) = 6 - 2\\sqrt{2}$ |
| Denominator | $(3)^2 - (\\sqrt{2})^2 = 9 - 2 = 7$ |
| Answer | $\\frac{6 - 2\\sqrt{2}}{7}$ |`
    },
    {
      id: 'er2-quiz1',
      type: 'multiple-choice' as const,
      content: '**Radicals & Rational Exponents** 🎯',
      exercise: {
        questions: [
          {
            question: 'What is $27^{2/3}$?',
            options: ['$9$', '$18$', '$3$', '$81$'],
            correctAnswer: 0,
            explanation: '$27^{2/3} = (\\sqrt[3]{27})^2 = 3^2 = 9$. Take the cube root first, then square.'
          },
          {
            question: 'Simplify: $\\sqrt{72}$',
            options: ['$6\\sqrt{2}$', '$8\\sqrt{2}$', '$3\\sqrt{8}$', '$36\\sqrt{2}$'],
            correctAnswer: 0,
            explanation: '$\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt{2}$.'
          },
          {
            question: 'Which expression equals $x^{-3/4}$?',
            options: ['$\\frac{1}{\\sqrt[4]{x^3}}$', '$\\sqrt[4]{x^3}$', '$-\\sqrt[4]{x^3}$', '$\\frac{1}{x^3}$'],
            correctAnswer: 0,
            explanation: '$x^{-3/4} = 1/x^{3/4} = 1/\\sqrt[4]{x^3}$. Negative exponent → reciprocal; fractional exponent → radical.'
          }
        ]
      }
    },
    {
      id: 'er2-text2',
      type: 'text' as const,
      content: `### Converting Between Forms

The SAT often asks you to rewrite an expression. Know these equivalences:

| Radical Form | Exponent Form |
|-------------|---------------|
| $\\sqrt{x}$ | $x^{1/2}$ |
| $\\sqrt[3]{x}$ | $x^{1/3}$ |
| $\\frac{1}{\\sqrt{x}}$ | $x^{-1/2}$ |
| $x\\sqrt{x}$ | $x^{3/2}$ |
| $\\sqrt{x^3}$ | $x^{3/2}$ |

### Worked Example 3

**Rewrite $\\frac{x^2}{\\sqrt[3]{x}}$ using a single exponent.**

| Step | Work |
|------|------|
| Rewrite radical | $\\frac{x^2}{x^{1/3}}$ |
| Subtract exponents | $x^{2 - 1/3} = x^{5/3}$ |

### Worked Example 4

**Simplify $\\sqrt{x^4 y^6}$.**

| Step | Work |
|------|------|
| Apply $\\sqrt{}$ to each | $\\sqrt{x^4} \\cdot \\sqrt{y^6}$ |
| Simplify | $x^2 \\cdot |y^3| = x^2 y^3$ (assuming $y \\geq 0$) |

### Worked Example 5 — A Negative Fractional Exponent on a Fraction

**For positive $x$ and $y$, simplify $\\left(\\frac{32x^{10}}{y^{-5}}\\right)^{-2/5}$.**

| Step | Work |
|------|------|
| The negative exponent flips the fraction | $\\left(\\frac{y^{-5}}{32x^{10}}\\right)^{2/5}$ |
| Apply $\\frac{2}{5}$ to the number | $32^{2/5} = (\\sqrt[5]{32})^{2} = 4$ |
| Apply it to each variable | $(x^{10})^{2/5} = x^{4}$ and $(y^{-5})^{2/5} = y^{-2}$ |
| Result | $\\frac{y^{-2}}{4x^{4}} = \\frac{1}{4x^{4}y^{2}}$ |

### Worked Example 6 — A Cube Root With Variables

**For positive $a$ and $b$, write $\\sqrt[3]{40a^{5}b^{9}}$ in simplest radical form.**

| Step | Work |
|------|------|
| Split off perfect cubes | $40 = 8 \\cdot 5$, $a^{5} = a^{3} \\cdot a^{2}$, $b^{9} = (b^{3})^{3}$ |
| Take the cube roots | $\\sqrt[3]{8a^{3}b^{9}} = 2ab^{3}$ |
| What stays inside | $\\sqrt[3]{5a^{2}}$ |
| Result | $2ab^{3}\\sqrt[3]{5a^{2}}$ |

> **SAT Tip:** The index is $3$, so exponents come out in groups of THREE. Taking $a^{2}$ out of $a^{5}$ treats it as a square root.

### Worked Example 7 — A Radical Inside a Radical

**If $\\sqrt{3\\sqrt[3]{3}} = 3^{k}$, what is $k$?**

| Step | Work |
|------|------|
| Innermost radical | $\\sqrt[3]{3} = 3^{1/3}$ |
| Multiply by the $3$ beside it | $3 \\cdot 3^{1/3} = 3^{4/3}$ |
| Outer square root halves the exponent | $\\left(3^{4/3}\\right)^{1/2} = 3^{2/3}$ |
| Answer | $k = \\frac{2}{3}$ |

### Worked Example 8 — Two Conjugate Fractions

**What is the value of $\\frac{1}{\\sqrt{3} - 1} - \\frac{1}{\\sqrt{3} + 1}$?**

| Step | Work |
|------|------|
| Rationalize the first | $\\frac{\\sqrt{3} + 1}{3 - 1} = \\frac{\\sqrt{3} + 1}{2}$ |
| Rationalize the second | $\\frac{\\sqrt{3} - 1}{3 - 1} = \\frac{\\sqrt{3} - 1}{2}$ |
| Subtract | $\\frac{(\\sqrt{3} + 1) - (\\sqrt{3} - 1)}{2} = \\frac{2}{2} = 1$ |

### Worked Example 9 — Solving With a Negative Fractional Exponent

**For positive $x$ and $y$, $x^{1/3}y^{-1/2} = 12$ and $x = 64$. What is $y$?**

| Step | Work |
|------|------|
| Substitute | $64^{1/3} = 4$, so $4y^{-1/2} = 12$ |
| Isolate the power | $y^{-1/2} = 3$ |
| The negative exponent is a reciprocal | $y^{1/2} = \\frac{1}{3}$ |
| Square | $y = \\frac{1}{9}$ |

> **SAT Tip:** Ignoring the negative sign gives $y = 9$, which will be a choice. So will $3$ and $\\frac{1}{3}$, the values on the way.

> **Estimating a square root:** find the perfect squares on each side. $49 < 50 < 64$, so $\\sqrt{50}$ is between $7$ and $8$, and close to $7$: about $7.1$.`
    },
    {
      id: 'er2-quiz2',
      type: 'multiple-choice' as const,
      content: '**Conversion Practice** 🎯',
      exercise: {
        questions: [
          {
            question: 'For $x > 0$, which expression is equivalent to $x^{5/2}$?',
            options: ['$x^2\\sqrt{x}$', '$\\sqrt[5]{x^2}$', '$\\sqrt{x^{10}}$', '$\\frac{x^5}{\\sqrt{x}}$'],
            correctAnswer: 0,
            explanation: '$x^{5/2} = x^{2 + 1/2} = x^2 \\cdot x^{1/2} = x^2\\sqrt{x}$. The others: $\\sqrt[5]{x^2} = x^{2/5}$ swaps the root and the power, $\\sqrt{x^{10}} = x^5$ multiplies by 2 instead of dividing, and $\\frac{x^5}{\\sqrt{x}} = x^{9/2}$.'
          },
          {
            question: 'Simplify: $(x^{1/3})^6$',
            options: ['$x^2$', '$x^{18}$', '$x^{1/2}$', '$x^3$'],
            correctAnswer: 0,
            explanation: '$(x^{1/3})^6 = x^{6/3} = x^2$. Multiply the exponents.'
          },
          {
            question: 'What is $\\frac{\\sqrt{32}}{\\sqrt{8}}$?',
            options: ['$4$', '$\\sqrt{2}$', '$2\\sqrt{2}$', '$2$'],
            correctAnswer: 3,
            explanation: '$\\frac{\\sqrt{32}}{\\sqrt{8}} = \\sqrt{32/8} = \\sqrt{4} = 2$. The $4$ option forgets the square root: $32/8 = 4$, but $\\sqrt{4} = 2$.'
          }
        ]
      }
    },
    {
      id: 'er2-dropdown',
      type: 'dropdown-select' as const,
      content: '**Radical or Exponent?** 🔍\n\nConvert each expression to the other form.',
      exercise: {
        dropdowns: [
          { label: '$\\sqrt[3]{x^2}$ in exponent form', options: ['$x^{2/3}$', '$x^{3/2}$', '$\\frac{2}{3}x$', '$x^{6}$'] },
          { label: '$x^{-1/2}$ in radical form', options: ['$1/\\sqrt{x}$', '$\\sqrt{x}$', '$-\\sqrt{x}$', '$1/x^{2}$'] },
          { label: '$\\sqrt{x} \\cdot \\sqrt[3]{x}$ as single power', options: ['$x^{5/6}$', '$x^{1/6}$', '$x^{2/3}$', '$x^{1/5}$'] },
          { label: '$(\\sqrt{x})^3$ as single power', options: ['$x^{3/2}$', '$x^{2/3}$', '$x^{3}$', '$x^{1/3}$'] }
        ],
        correctAnswers: ['$x^{2/3}$', '$1/\\sqrt{x}$', '$x^{5/6}$', '$x^{3/2}$'],
        hint1: 'The index (root) goes in the denominator of the fraction exponent.',
        hint2: 'Negative exponent → reciprocal.',
        hint3: '$x^{1/2} \\cdot x^{1/3} = x^{1/2 + 1/3}$. Find a common denominator.',
        explanation: '$\\sqrt[3]{x^2} = x^{2/3}$. $x^{-1/2} = 1/x^{1/2} = 1/\\sqrt{x}$. $x^{1/2} \\cdot x^{1/3} = x^{3/6 + 2/6} = x^{5/6}$. $(x^{1/2})^3 = x^{3/2}$.'
      }
    },
    {
      id: 'er2-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 2

| Concept | Key Rule |
|---------|----------|
| $a^{m/n}$ | Denominator = root, numerator = power |
| Order | Root first, then power (usually easier) |
| Simplify radicals | Extract perfect square/cube factors |
| Rationalize | Multiply by $\\frac{\\sqrt{a}}{\\sqrt{a}}$ or conjugate |
| $x \\cdot \\sqrt{x}$ | $= x^{3/2}$ |
| $\\frac{1}{\\sqrt{x}}$ | $= x^{-1/2}$ |`
    }
  ]
};
