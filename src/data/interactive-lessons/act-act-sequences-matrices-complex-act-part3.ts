export const actSeqMatCxPart3Data = {
  topicSlug: 'act-sequences-matrices-complex-act',
  sections: [
    {
      id: 'smc3-complex',
      type: 'text' as const,
      content: `
# Sequences, Matrices, Complex Numbers & Vectors

**Part 3 of 3 — Complex Numbers & Vectors**

### The number i

Define $i = \\sqrt{-1}$, so $i^2 = -1$. A **complex number** has the form $a + bi$: a real part $a$ and an imaginary part $bi$. Square roots of negatives become multiples of $i$: $\\sqrt{-36} = 6i$.

The powers of $i$ repeat in a cycle of 4:

| $i^1$ | $i^2$ | $i^3$ | $i^4$ |
|---|---|---|---|
| $i$ | $-1$ | $-i$ | $1$ |

For a large power, divide the exponent by 4 and keep the **remainder**. For $i^{27}$: $27 \\div 4 = 6$ remainder 3, so $i^{27} = i^3 = -i$. Remainder 0 means the value is 1.

### Adding and multiplying

Treat $i$ like a variable, then replace every $i^2$ with $-1$.

- **Add or subtract:** combine real parts and imaginary parts. $(5 - 2i) - (3 - 7i) = 2 + 5i$.
- **Multiply:** FOIL.

**Worked example.** $(3 + 2i)(4 - 5i) = 12 - 15i + 8i - 10i^2 = 12 - 7i + 10 = 22 - 7i$.

**Trap:** leaving $-10i^2$ as $-10$. Since $i^2 = -1$, it becomes $+10$.

### Conjugates

The **conjugate** of $a + bi$ is $a - bi$. A number times its conjugate is always real: $(a + bi)(a - bi) = a^2 + b^2$. For example, $(3 + 2i)(3 - 2i) = 9 + 4 = 13$.

To clear $i$ from a denominator, multiply top and bottom by the conjugate of the bottom:

$$\\frac{10}{3 + i} = \\frac{10(3 - i)}{(3 + i)(3 - i)} = \\frac{10(3 - i)}{10} = 3 - i$$

### Complex solutions of quadratics

When the quadratic formula puts a negative under the square root, the solutions are complex, and they come as a conjugate pair.

**Worked example.** Solve $x^2 - 4x + 13 = 0$.

$$x = \\frac{4 \\pm \\sqrt{16 - 52}}{2} = \\frac{4 \\pm \\sqrt{-36}}{2} = \\frac{4 \\pm 6i}{2} = 2 \\pm 3i$$

**Trap:** dividing only one term by 2, which gives $2 \\pm 6i$ or $4 \\pm 3i$.
`,
    },
    {
      id: 'smc3-q1',
      type: 'quiz' as const,
      question: 'For $i^2 = -1$, which of the following is equal to $(2 - 3i)(1 + 4i)$?',
      options: ['$-10 + 5i$', '$2 - 12i$', '$14 + 5i$', '$14 + 11i$'],
      correctAnswer: 2,
      explanation: 'FOIL: $2 + 8i - 3i - 12i^2 = 2 + 5i + 12 = 14 + 5i$. Treating $i^2$ as $+1$ gives $2 + 5i - 12 = -10 + 5i$. Multiplying only the real parts and only the imaginary parts gives $2 - 12i$, and adding $3i$ instead of subtracting it gives $14 + 11i$.',
    },
    {
      id: 'smc3-q2',
      type: 'quiz' as const,
      question: 'What are the solutions of the equation $x^2 + 6x + 25 = 0$?',
      options: ['$-6 \\pm 4i$', '$-3 \\pm 4i$', '$-3 \\pm 8i$', '$3 \\pm 4i$'],
      correctAnswer: 1,
      explanation: 'The quadratic formula gives $x = \\frac{-6 \\pm \\sqrt{36 - 100}}{2} = \\frac{-6 \\pm 8i}{2} = -3 \\pm 4i$. Dividing only the real part by 2 gives $-3 \\pm 8i$, and dividing only the imaginary part gives $-6 \\pm 4i$. Starting with $+6$ instead of $-b = -6$ gives $3 \\pm 4i$.',
    },
    {
      id: 'smc3-vectors',
      type: 'text' as const,
      content: `
### Vectors and components

A **vector** is a move with a size and a direction. In **component form**, $\\langle a, b \\rangle$ means $a$ units horizontally and $b$ units vertically. The same vector can be written $a\\mathbf{i} + b\\mathbf{j}$, where $\\mathbf{i}$ is one unit right and $\\mathbf{j}$ is one unit up.

The vector from point $P$ to point $Q$ is **end minus start**. From $P(2, -1)$ to $Q(7, 3)$: $\\langle 7 - 2,\\ 3 - (-1) \\rangle = \\langle 5, 4 \\rangle$.

**Trap:** subtracting in the other order gives $\\langle -5, -4 \\rangle$, which points the opposite way.

### Adding vectors and scalar multiples

Work component by component, the same way you add matrices.

- **Add:** $\\langle 3, -2 \\rangle + \\langle -5, 6 \\rangle = \\langle -2, 4 \\rangle$.
- **Scalar multiple:** $4\\langle 3, -2 \\rangle = \\langle 12, -8 \\rangle$.

**Worked example.** If $\\mathbf{u} = \\langle 2, -3 \\rangle$ and $\\mathbf{v} = \\langle -1, 4 \\rangle$, what is $3\\mathbf{u} - 2\\mathbf{v}$?

- $3\\mathbf{u} = \\langle 6, -9 \\rangle$ and $2\\mathbf{v} = \\langle -2, 8 \\rangle$.
- Subtract: $\\langle 6 - (-2),\\ -9 - 8 \\rangle = \\langle 8, -17 \\rangle$.

### Magnitude

The **magnitude** (length) of $\\langle a, b \\rangle$ is the hypotenuse of a right triangle with legs $a$ and $b$:

$$|\\langle a, b \\rangle| = \\sqrt{a^2 + b^2}$$

**Worked example.** A boat's motor pushes it $\\langle 9, 0 \\rangle$ miles per hour, and the current pushes it $\\langle 0, 12 \\rangle$ miles per hour. What is the boat's actual speed?

- Add the vectors: $\\langle 9, 12 \\rangle$.
- Magnitude: $\\sqrt{9^2 + 12^2} = \\sqrt{225} = 15$ miles per hour.

**Trap:** adding the components ($9 + 12 = 21$) instead of using the Pythagorean theorem. For the magnitude of a sum, add the vectors first, then take one magnitude.
`,
    },
    {
      id: 'smc3-q3',
      type: 'quiz' as const,
      question: 'If $\\mathbf{u} = \\langle 4, -1 \\rangle$ and $\\mathbf{v} = \\langle -3, 5 \\rangle$, what is $2\\mathbf{u} + \\mathbf{v}$?',
      options: ['$\\langle 1, 4 \\rangle$', '$\\langle 2, 8 \\rangle$', '$\\langle 11, -7 \\rangle$', '$\\langle 5, 3 \\rangle$'],
      correctAnswer: 3,
      explanation: 'Double $\\mathbf{u}$ to get $\\langle 8, -2 \\rangle$, then add $\\mathbf{v}$: $\\langle 8 - 3, -2 + 5 \\rangle = \\langle 5, 3 \\rangle$. Skipping the scalar gives $\\mathbf{u} + \\mathbf{v} = \\langle 1, 4 \\rangle$, and doubling both vectors gives $\\langle 2, 8 \\rangle$. Subtracting $\\mathbf{v}$ instead of adding it gives $\\langle 11, -7 \\rangle$.',
    },
    {
      id: 'smc3-q4',
      type: 'quiz' as const,
      question: 'On a grid marked in kilometers, a drone flies in a straight line from the point $(-2, 1)$ to the point $(4, 9)$. What is the magnitude, in kilometers, of the vector that describes this flight?',
      options: ['$2\\sqrt{7}$', '$10$', '$14$', '$100$'],
      correctAnswer: 1,
      explanation: 'End minus start gives the vector $\\langle 4 - (-2), 9 - 1 \\rangle = \\langle 6, 8 \\rangle$, and its magnitude is $\\sqrt{36 + 64} = \\sqrt{100} = 10$. Adding the components gives 14, and stopping before the square root gives 100. Subtracting the squares, $\\sqrt{64 - 36}$, gives $2\\sqrt{7}$.',
    },
  ],
}
