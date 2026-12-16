export const lessonData = {
  topicSlug: 'act-exponents-roots-foundations-act',
  sections: [
    {
      id: 'exrf2-intro',
      type: 'text' as const,
      content: `# Exponents, Roots & Scientific Notation: Foundations

**Part 2 of 2 — Square Roots, Cube Roots and Estimating**

### Square roots

A **square root** undoes squaring. $\\sqrt{36} = 6$ because $6 \\times 6 = 36$. The **perfect squares** are the results of squaring whole numbers: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144. Learn them.

### Cube roots

A **cube root** undoes cubing. $\\sqrt[3]{8} = 2$ because $2 \\times 2 \\times 2 = 8$. The small **perfect cubes** are 1, 8, 27, 64 and 125. The little 3 on the root sign tells you to look for three equal factors, not two.

### Simplifying a square root

Split the number into a perfect square times something else. Then take the root of the perfect square and leave the rest inside.

**Worked example 1.** Simplify $\\sqrt{98}$.

- **Step 1.** Find the largest perfect square that divides 98. Try 49: $98 = 49 \\times 2$.
- **Step 2.** Split the root: $\\sqrt{98} = \\sqrt{49} \\cdot \\sqrt{2}$.
- **Step 3.** $\\sqrt{49} = 7$, so the answer is $7\\sqrt{2}$.

The number in front is the **root** of 49, which is 7, not 49.

### Multiplying square roots

You may multiply under one root sign: $\\sqrt{a} \\cdot \\sqrt{b} = \\sqrt{ab}$. For example, $\\sqrt{2} \\cdot \\sqrt{8} = \\sqrt{16} = 4$.

### Fraction exponents

An exponent that is a fraction with 1 on top is a root. The bottom number names the root:

- $x^{1/2} = \\sqrt{x}$
- $x^{1/3} = \\sqrt[3]{x}$

So $8^{1/3} = \\sqrt[3]{8} = 2$. It does not mean $8 \\div 3$.

### Estimating a square root

When a number is not a perfect square, trap it between the two perfect squares around it.

**Worked example 2.** $\\sqrt{40}$ is between which two consecutive integers?

- **Step 1.** Find the perfect squares on either side of 40: $36 < 40 < 49$.
- **Step 2.** Take their roots: $\\sqrt{36} = 6$ and $\\sqrt{49} = 7$.
- **Answer:** $\\sqrt{40}$ is between 6 and 7. A calculator agrees: $\\sqrt{40} \\approx 6.32$.

Cube roots work the same way with perfect cubes: $27 < 40 < 64$, so $\\sqrt[3]{40}$ is between 3 and 4.

### The beginner trap

Dividing instead of taking a root. $\\sqrt{40}$ is not 20, and $\\sqrt[3]{27}$ is not 9. A root asks "what number times itself gives this?" Test an answer by multiplying it back: $3 \\times 3 \\times 3 = 27$, so $\\sqrt[3]{27} = 3$.`
    },
    {
      id: 'exrf2-q1',
      type: 'quiz' as const,
      question: `A cube-shaped box has a volume of 216 cubic inches. What is the length of one edge of the box, in inches?`,
      options: [`$72$`, `$36$`, `$14.70$`, `$6$`],
      correctAnswer: 3,
      explanation: `The edge is $\\sqrt[3]{216}$, the number that cubed gives 216, and $6 \\times 6 \\times 6 = 216$, so the edge is 6 inches. $72$ divides 216 by 3, and $14.70$ is the square root of 216, not the cube root. $36$ is $216 \\div 6$, one division short of the root.`
    },
    {
      id: 'exrf2-q2',
      type: 'quiz' as const,
      question: `When $\\sqrt{50}$ is written in simplest radical form, what is it?`,
      options: [`$2\\sqrt{5}$`, `$5\\sqrt{2}$`, `$25$`, `$25\\sqrt{2}$`],
      correctAnswer: 1,
      explanation: `The largest perfect square that divides 50 is 25: $\\sqrt{50} = \\sqrt{25} \\cdot \\sqrt{2} = 5\\sqrt{2}$. $25\\sqrt{2}$ pulls out 25 itself instead of its square root, and $25$ halves 50 instead of taking a root. $2\\sqrt{5}$ swaps the two numbers and equals only $\\sqrt{20}$.`
    },
    {
      id: 'exrf2-q3',
      type: 'quiz' as const,
      question: `Between which two consecutive whole numbers does $\\sqrt{55}$ lie?`,
      options: [`3 and 4`, `6 and 7`, `7 and 8`, `27 and 28`],
      correctAnswer: 2,
      explanation: `$7^2 = 49$ and $8^2 = 64$, and 55 is between them, so $\\sqrt{55}$ is between 7 and 8. 27 and 28 comes from halving 55 instead of taking a root. 3 and 4 traps 55 between the cubes 27 and 64, and 6 and 7 would need a number between 36 and 49.`
    },
    {
      id: 'exrf2-q4',
      type: 'quiz' as const,
      question: `Which expression has the same value as $x^{1/4}$ for every positive number $x$?`,
      options: [`$\\sqrt[4]{x}$`, `$\\frac{x}{4}$`, `$\\frac{1}{x^4}$`, `$4\\sqrt{x}$`],
      correctAnswer: 0,
      explanation: `The bottom number of a fraction exponent names the root, so $x^{1/4}$ is the fourth root of $x$. $\\frac{x}{4}$ treats the exponent as dividing by 4, and $\\frac{1}{x^4}$ is $x^{-4}$, a negative exponent. $4\\sqrt{x}$ turns the 4 into a number in front instead of the kind of root.`
    },
    {
      id: 'exrf2-q5',
      type: 'quiz' as const,
      question: `A rectangle is $\\sqrt{32}$ inches long and $\\sqrt{2}$ inches wide. What is its area, in square inches?`,
      options: [`$\\sqrt{34}$`, `$8$`, `$34$`, `$64$`],
      correctAnswer: 1,
      explanation: `Multiply under one root: $\\sqrt{2} \\cdot \\sqrt{32} = \\sqrt{64} = 8$. Forgetting to take the root gives 64. Adding under the root gives $\\sqrt{34}$, and adding with no root at all gives 34.`,
    },
  ]
}
