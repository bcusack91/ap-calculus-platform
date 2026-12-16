export const lessonData = {
  topicSlug: 'act-sequences-matrices-complex-foundations-act',
  sections: [
    {
      id: 'smcf2-basics',
      type: 'text' as const,
      content: `# Sequences, Matrices, Complex Numbers & Vectors: Foundations

**Part 2 of 2 — Determinants, Complex Numbers and Vectors**

### The determinant of a 2 × 2 matrix

A $2 \\times 2$ matrix has one special number called its **determinant**. For the matrix

$$\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}$$

the determinant is $ad - bc$. In words: multiply down the main diagonal (top left to bottom right), multiply along the other diagonal, then subtract.

**Worked example.** Find the determinant of $\\begin{bmatrix} 5 & 2 \\\\ 3 & 4 \\end{bmatrix}$.

**Step 1.** Main diagonal: $5 \\times 4 = 20$.

**Step 2.** Other diagonal: $2 \\times 3 = 6$.

**Step 3.** Subtract: $20 - 6 = 14$.

**Trap.** Adding the two products, $20 + 6 = 26$. The determinant always subtracts, main diagonal first.

### The number i

No real number squared gives a negative answer. So mathematicians use a new number, $i$, where

$$i = \\sqrt{-1} \\quad \\text{and} \\quad i^2 = -1$$

To take the square root of a negative number, split off the $-1$ first:

$$\\sqrt{-25} = \\sqrt{25} \\cdot \\sqrt{-1} = 5i$$

### Adding complex numbers

A **complex number** looks like $a + bi$. The $a$ is the **real part** and the $bi$ is the **imaginary part**. Add or subtract by combining the real parts with each other and the $i$ parts with each other, just like combining like terms.

**Worked example.** What is $(6 - 2i) + (-1 + 5i)$?

**Step 1.** Real parts: $6 + (-1) = 5$.

**Step 2.** Imaginary parts: $-2i + 5i = 3i$.

**Step 3.** The sum is $5 + 3i$.

### Vectors and adding them

A **vector** has a size and a direction. We write it with **components**: $\\langle 3, 4 \\rangle$ means 3 units right and 4 units up. A negative component means left or down.

To add vectors, add the first components together and the second components together:

$$\\langle 3, 4 \\rangle + \\langle 1, -6 \\rangle = \\langle 4, -2 \\rangle$$

### Magnitude: the length of a vector

The **magnitude** is the vector's length. It comes from the Pythagorean theorem:

$$|\\langle a, b \\rangle| = \\sqrt{a^2 + b^2}$$

For $\\langle 3, 4 \\rangle$: $\\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$.

**Trap.** Just adding the components, $3 + 4 = 7$. Square each one, add, and then take the square root. A negative component squares to a positive number.`,
    },
    {
      id: 'smcf2-q1',
      type: 'quiz' as const,
      question: `What is the determinant of the matrix $\\begin{bmatrix} 6 & 5 \\\\ 2 & 3 \\end{bmatrix}$?`,
      options: [`$-8$`, `$-3$`, `$8$`, `$28$`],
      correctAnswer: 2,
      explanation: `Multiply the main diagonal and subtract the other diagonal: $6(3) - 5(2) = 18 - 10 = 8$. Adding the two products gives 28, and subtracting in the reverse order gives $-8$. Pairing the numbers by column, $6(2) - 5(3)$, gives $-3$.`,
    },
    {
      id: 'smcf2-q2',
      type: 'quiz' as const,
      question: `For $i = \\sqrt{-1}$, which of the following is equal to $\\sqrt{-16} + \\sqrt{-9}$?`,
      options: [`$-7$`, `$5i$`, `$25i$`, `$7i$`],
      correctAnswer: 3,
      explanation: `Split off the $-1$ in each root: $\\sqrt{-16} = 4i$ and $\\sqrt{-9} = 3i$, so the sum is $7i$. Writing the roots as $-4$ and $-3$ gives $-7$, but $(-4)^2$ is $+16$, not $-16$. Adding under one root first gives $\\sqrt{-25} = 5i$, and $25i$ also skips the square root.`,
    },
    {
      id: 'smcf2-q3',
      type: 'quiz' as const,
      question: `Which of the following is the sum of the complex numbers $7 - 4i$ and $-3 + 6i$?`,
      options: [`$4 + 2i$`, `$4 - 10i$`, `$10 - 10i$`, `$-21 - 24i$`],
      correctAnswer: 0,
      explanation: `Real parts: $7 + (-3) = 4$. Imaginary parts: $-4i + 6i = 2i$. So the sum is $4 + 2i$. Subtracting $6i$ instead of adding it gives $4 - 10i$, subtracting the whole second number gives $10 - 10i$, and multiplying the matching parts gives $-21 - 24i$.`,
    },
    {
      id: 'smcf2-q4',
      type: 'quiz' as const,
      question: `What is the magnitude of the vector $\\langle -6, 8 \\rangle$?`,
      options: [`$2$`, `$10$`, `$14$`, `$100$`],
      correctAnswer: 1,
      explanation: `Square each component, add, then take the root: $\\sqrt{(-6)^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10$. Adding the components, $-6 + 8$, gives 2, and adding them without the sign gives 14. The value 100 stops before taking the square root.`,
    },
    {
      id: 'smcf2-q5',
      type: 'quiz' as const,
      question: `A robot moves along the vector $\\langle -3, 8 \\rangle$ and then along the vector $\\langle 5, -2 \\rangle$. Which single vector describes its total move?`,
      options: [`$\\langle -8, 10 \\rangle$`, `$\\langle 2, -6 \\rangle$`, `$\\langle 2, 6 \\rangle$`, `$\\langle -15, -16 \\rangle$`],
      correctAnswer: 2,
      explanation: `Add the first numbers and add the second numbers: $-3 + 5 = 2$ and $8 + (-2) = 6$. Subtracting gives $\\langle -8, 10 \\rangle$, and multiplying gives $\\langle -15, -16 \\rangle$. Taking the sign of the $-2$ for the whole answer gives $-6$ in place of 6.`,
    },
  ],
}
