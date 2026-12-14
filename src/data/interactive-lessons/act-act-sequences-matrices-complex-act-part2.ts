export const actSeqMatCxPart2Data = {
  topicSlug: 'act-sequences-matrices-complex-act',
  sections: [
    {
      id: 'smc2-basics',
      type: 'text' as const,
      content: `
# Sequences, Matrices, Complex Numbers & Vectors

**Part 2 of 3 — Matrices**

### Rows, columns and dimensions

A **matrix** is a rectangular grid of numbers. Its **dimensions** are always given as **rows × columns**: rows run across, columns run down.

$$A = \\begin{bmatrix} 4 & -1 & 0 \\\\ 2 & 5 & 7 \\end{bmatrix}$$

Matrix $A$ has 2 rows and 3 columns, so it is a $2 \\times 3$ matrix with 6 entries.

**Trap:** writing columns first. A $2 \\times 3$ matrix and a $3 \\times 2$ matrix are different shapes.

### Adding and subtracting

You can add or subtract two matrices **only when they have the same dimensions**. Each entry combines with the entry in the same position.

**Worked example.**

$$\\begin{bmatrix} 3 & -2 \\\\ 5 & 1 \\end{bmatrix} - \\begin{bmatrix} 1 & 4 \\\\ -6 & 1 \\end{bmatrix} = \\begin{bmatrix} 2 & -6 \\\\ 11 & 0 \\end{bmatrix}$$

**Trap:** subtracting a negative. $5 - (-6)$ is 11, not $-1$.

### Scalar multiples

A number in front of a matrix (a **scalar**) multiplies **every** entry.

**Worked example.** If $A = \\begin{bmatrix} 2 & 0 \\\\ -1 & 3 \\end{bmatrix}$ and $B = \\begin{bmatrix} 1 & -4 \\\\ 5 & 2 \\end{bmatrix}$, what is $3A - 2B$?

- $3A = \\begin{bmatrix} 6 & 0 \\\\ -3 & 9 \\end{bmatrix}$ and $2B = \\begin{bmatrix} 2 & -8 \\\\ 10 & 4 \\end{bmatrix}$.
- Subtract entry by entry: $\\begin{bmatrix} 4 & 8 \\\\ -13 & 5 \\end{bmatrix}$. The top-right entry is $0 - (-8) = 8$.

### Matrix equations with an unknown

Two matrices are equal only when every pair of matching entries is equal.

**Worked example.** Suppose

$$\\begin{bmatrix} x & 5 \\\\ 2 & y \\end{bmatrix} + \\begin{bmatrix} 3 & 1 \\\\ 4 & -2 \\end{bmatrix} = \\begin{bmatrix} 10 & 6 \\\\ 6 & 9 \\end{bmatrix}$$

The top-left entries give $x + 3 = 10$, so $x = 7$. The bottom-right entries give $y - 2 = 9$, so $y = 11$.
`,
    },
    {
      id: 'smc2-q1',
      type: 'quiz' as const,
      question: 'If $P = \\begin{bmatrix} 4 & -3 \\\\ 0 & 2 \\end{bmatrix}$ and $Q = \\begin{bmatrix} -1 & 5 \\\\ 6 & -2 \\end{bmatrix}$, what is $2P + Q$?',
      options: [
        '$\\begin{bmatrix} 3 & 2 \\\\ 6 & 0 \\end{bmatrix}$',
        '$\\begin{bmatrix} 6 & 4 \\\\ 12 & 0 \\end{bmatrix}$',
        '$\\begin{bmatrix} 7 & -1 \\\\ 6 & 0 \\end{bmatrix}$',
        '$\\begin{bmatrix} 7 & -1 \\\\ 6 & 2 \\end{bmatrix}$',
      ],
      correctAnswer: 3,
      explanation: 'Double every entry of $P$ to get rows $8, -6$ and $0, 4$, then add $Q$ entry by entry: rows $7, -1$ and $6, 2$. Skipping the scalar gives $P + Q$, with rows $3, 2$ and $6, 0$, and doubling $Q$ as well gives rows $6, 4$ and $12, 0$. Doubling only the top row of $P$ leaves a 0 in the bottom-right corner.',
    },
    {
      id: 'smc2-q2',
      type: 'quiz' as const,
      question: 'If $2\\begin{bmatrix} a & 3 \\\\ -1 & b \\end{bmatrix} = \\begin{bmatrix} 14 & 6 \\\\ -2 & -10 \\end{bmatrix}$, what is the value of $a + b$?',
      options: ['$2$', '$4$', '$12$', '$24$'],
      correctAnswer: 0,
      explanation: 'The scalar multiplies every entry, so $2a = 14$ and $2b = -10$. That gives $a = 7$ and $b = -5$, and $a + b = 2$. Ignoring the scalar gives $14 + (-10) = 4$, and dropping the negative sign on $b$ gives $7 + 5 = 12$.',
    },
    {
      id: 'smc2-products',
      type: 'text' as const,
      content: `
### When can two matrices be multiplied?

Write the dimensions side by side. The product exists only when the **two inner numbers match**, and the **two outer numbers** give the size of the answer.

- $(2 \\times 3)(3 \\times 4)$: the inner numbers 3 and 3 match. The product is $2 \\times 4$.
- $(3 \\times 4)(2 \\times 3)$: the inner numbers 4 and 2 do not match. The product is undefined.

So order matters: $AB$ can exist when $BA$ does not.

### Multiplying: row times column

Each entry of the product comes from one **row of the first** matrix and one **column of the second**. Multiply the matching numbers and add.

**Worked example.**

$$\\begin{bmatrix} 2 & 1 \\\\ 0 & 3 \\end{bmatrix}\\begin{bmatrix} 4 & -1 \\\\ 5 & 2 \\end{bmatrix}$$

- Row 1, column 1: $2(4) + 1(5) = 13$.
- Row 1, column 2: $2(-1) + 1(2) = 0$.
- Row 2, column 1: $0(4) + 3(5) = 15$.
- Row 2, column 2: $0(-1) + 3(2) = 6$.

The product is $\\begin{bmatrix} 13 & 0 \\\\ 15 & 6 \\end{bmatrix}$.

**Trap:** multiplying matching entries, which gives $\\begin{bmatrix} 8 & -1 \\\\ 0 & 6 \\end{bmatrix}$.

The same rule handles a row times a column. Prices $\\begin{bmatrix} 3 & 5 \\end{bmatrix}$ times quantities $\\begin{bmatrix} 10 \\\\ 4 \\end{bmatrix}$ gives $3(10) + 5(4) = 50$, the total cost.

### The determinant of a 2 × 2 matrix

For $\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}$, the **determinant** is one number:

$$ad - bc$$

**Worked example.** The determinant of $\\begin{bmatrix} 5 & -2 \\\\ 3 & 4 \\end{bmatrix}$ is $5(4) - (-2)(3) = 20 + 6 = 26$.

**Trap:** losing the double negative. $20 - 6 = 14$ is the usual wrong choice.

The ACT also asks this backward: if the determinant of $\\begin{bmatrix} x & 2 \\\\ 6 & 3 \\end{bmatrix}$ is 9, then $3x - 12 = 9$ and $x = 7$.
`,
    },
    {
      id: 'smc2-q3',
      type: 'quiz' as const,
      question: 'What is the matrix product $\\begin{bmatrix} 1 & -2 \\\\ 3 & 4 \\end{bmatrix}\\begin{bmatrix} 5 \\\\ 2 \\end{bmatrix}$?',
      options: [
        '$\\begin{bmatrix} 1 \\\\ 23 \\end{bmatrix}$',
        '$\\begin{bmatrix} 9 \\\\ 23 \\end{bmatrix}$',
        '$\\begin{bmatrix} 1 \\\\ 7 \\end{bmatrix}$',
        '$\\begin{bmatrix} 5 \\\\ 8 \\end{bmatrix}$',
      ],
      correctAnswer: 0,
      explanation: 'Row 1 times the column is $1(5) + (-2)(2) = 1$, and row 2 times the column is $3(5) + 4(2) = 23$. Losing the negative sign in row 1 gives $5 + 4 = 9$ on top. Subtracting in row 2 gives $15 - 8 = 7$, and the column $5, 8$ multiplies only one pair of numbers in each row.',
    },
    {
      id: 'smc2-q4',
      type: 'quiz' as const,
      question: 'What is the determinant of the matrix $\\begin{bmatrix} -3 & 4 \\\\ 2 & 6 \\end{bmatrix}$?',
      options: ['$26$', '$10$', '$-10$', '$-26$'],
      correctAnswer: 3,
      explanation: 'The determinant is $ad - bc = (-3)(6) - (4)(2) = -18 - 8 = -26$. Adding the second product instead of subtracting it gives $-18 + 8 = -10$. Subtracting in the reverse order, $8 - (-18)$, gives $26$.',
    },
  ],
}
