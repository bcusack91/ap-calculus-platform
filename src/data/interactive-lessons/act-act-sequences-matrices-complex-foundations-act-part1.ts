export const lessonData = {
  topicSlug: 'act-sequences-matrices-complex-foundations-act',
  sections: [
    {
      id: 'smcf1-basics',
      type: 'text' as const,
      content: `# Sequences, Matrices, Complex Numbers & Vectors: Foundations

**Part 1 of 2 — Sequences and Matrix Basics**

A **sequence** is a list of numbers in a set order. Each number is a **term**. We call the first term $a_1$, the second term $a_2$, and so on. The small number tells the term's place in line, not its value.

### Arithmetic sequences: add the same number

In an **arithmetic sequence**, you add the same number every time. That number is the **common difference**, $d$. To find it, subtract any term from the term right after it.

In $4, 9, 14, 19, \\ldots$ the common difference is $9 - 4 = 5$.

To jump to a far-away term, use this rule:

$$a_n = a_1 + (n - 1)d$$

**Worked example.** What is the 30th term of $4, 9, 14, 19, \\ldots$?

**Step 1.** The first term is $a_1 = 4$ and $d = 5$.

**Step 2.** Going from term 1 to term 30 takes $30 - 1 = 29$ steps.

**Step 3.** $a_{30} = 4 + 29(5) = 4 + 145 = 149$.

**Trap.** Multiplying $d$ by 30 instead of 29. You start standing on term 1, so you only take 29 steps.

### Geometric sequences: multiply by the same number

In a **geometric sequence**, you multiply by the same number every time. That number is the **common ratio**, $r$. To find it, divide a term by the term right before it.

**Worked example.** What is the 5th term of $5, -10, 20, -40, \\ldots$?

**Step 1.** $r = -10 \\div 5 = -2$.

**Step 2.** Multiply the 4th term by $r$: $-40 \\times (-2) = 80$.

Signs that flip back and forth mean the ratio is negative. A ratio between 0 and 1, such as $\\frac{1}{2}$, makes the terms shrink.

### Matrices and their dimensions

A **matrix** is a grid of numbers inside brackets. **Rows** go across. **Columns** go down. The **dimensions** are always written rows × columns.

$$\\begin{bmatrix} 1 & 0 & 6 \\\\ 2 & 7 & 3 \\end{bmatrix}$$

This matrix has 2 rows and 3 columns, so it is a $2 \\times 3$ matrix.

### Adding and scaling matrices

To add two matrices of the same size, add the numbers that sit in the same spot. To subtract, subtract the numbers in the same spot.

$$\\begin{bmatrix} 2 & 5 \\\\ -1 & 3 \\end{bmatrix} + \\begin{bmatrix} 4 & -2 \\\\ 6 & 0 \\end{bmatrix} = \\begin{bmatrix} 6 & 3 \\\\ 5 & 3 \\end{bmatrix}$$

A **scalar** is one plain number written in front of a matrix. It multiplies every entry: $3\\begin{bmatrix} 1 & -2 \\\\ 0 & 4 \\end{bmatrix} = \\begin{bmatrix} 3 & -6 \\\\ 0 & 12 \\end{bmatrix}$.`,
    },
    {
      id: 'smcf1-q1',
      type: 'quiz' as const,
      question: `What is the 20th term of the arithmetic sequence $7, 10, 13, 16, \\ldots$?`,
      options: [`$57$`, `$60$`, `$64$`, `$67$`],
      correctAnswer: 2,
      explanation: `The common difference is $10 - 7 = 3$, and term 1 to term 20 is 19 steps, so $a_{20} = 7 + 19(3) = 7 + 57 = 64$. Taking 20 steps instead of 19 gives 67. The value 57 is only the 19 steps, with the first term left off, and 60 is just $20 \\times 3$.`,
    },
    {
      id: 'smcf1-q2',
      type: 'quiz' as const,
      question: `The first 4 terms of a geometric sequence are $3, -12, 48, -192$. What is the 5th term?`,
      options: [`$768$`, `$48$`, `$-432$`, `$-768$`],
      correctAnswer: 0,
      explanation: `The common ratio is $-12 \\div 3 = -4$, so the 5th term is $-192 \\times (-4) = 768$. Multiplying by 4 and keeping the minus sign gives $-768$. Adding the last gap again, $-192 + (-240)$, gives $-432$, which treats the list as arithmetic, and dividing by $-4$ goes backward to 48.`,
    },
    {
      id: 'smcf1-q3',
      type: 'quiz' as const,
      question: `A matrix is shown below.

$$\\begin{bmatrix} 5 & 0 & -2 & 9 \\\\ 1 & 3 & 8 & -4 \\end{bmatrix}$$

What are the dimensions of this matrix?`,
      options: [`$4 \\times 2$`, `$2 \\times 4$`, `$1 \\times 8$`, `$8 \\times 1$`],
      correctAnswer: 1,
      explanation: `Dimensions are rows × columns. The matrix has 2 rows going across and 4 columns going down, so it is $2 \\times 4$. Writing the columns first gives $4 \\times 2$. Both $1 \\times 8$ and $8 \\times 1$ come from counting the 8 entries instead of the rows and columns.`,
    },
    {
      id: 'smcf1-q4',
      type: 'quiz' as const,
      question: `What is $\\begin{bmatrix} 3 & -4 \\\\ 1 & 6 \\end{bmatrix} + \\begin{bmatrix} 2 & 5 \\\\ -7 & -3 \\end{bmatrix}$?`,
      options: [
        `$\\begin{bmatrix} 1 & -9 \\\\ 8 & 9 \\end{bmatrix}$`,
        `$\\begin{bmatrix} 5 & 1 \\\\ 8 & 3 \\end{bmatrix}$`,
        `$\\begin{bmatrix} 6 & -20 \\\\ -7 & -18 \\end{bmatrix}$`,
        `$\\begin{bmatrix} 5 & 1 \\\\ -6 & 3 \\end{bmatrix}$`,
      ],
      correctAnswer: 3,
      explanation: `Add the numbers in matching spots: $3 + 2 = 5$, $-4 + 5 = 1$, $1 + (-7) = -6$, and $6 + (-3) = 3$. Writing $1 + (-7)$ as $1 + 7 = 8$ gives the matrix with an 8 in the bottom left. Subtracting the second matrix gives rows $1, -9$ and $8, 9$, and multiplying matching numbers gives rows $6, -20$ and $-7, -18$.`,
    },
    {
      id: 'smcf1-q5',
      type: 'quiz' as const,
      question: `A ball's bounce heights, in inches, form the geometric sequence $80, 40, 20, 10, \\ldots$. Each height is multiplied by what number to get the next one?`,
      options: [`$-40$`, `$\\frac{1}{4}$`, `$\\frac{1}{2}$`, `$2$`],
      correctAnswer: 2,
      explanation: `Divide any height by the height right before it: $40 \\div 80 = \\frac{1}{2}$, and $20 \\div 40 = \\frac{1}{2}$. Dividing in the wrong order gives 2, but the terms are getting smaller. Subtracting gives $-40$, which is how you check an arithmetic sequence, and $\\frac{1}{4}$ skips a term.`,
    },
    {
      id: 'smcf1-q6',
      type: 'quiz' as const,
      question: `If $M = \\begin{bmatrix} 3 & 0 \\\\ -5 & 4 \\end{bmatrix}$, which matrix equals $-2M$?`,
      options: [`$\\begin{bmatrix} -6 & 0 \\\\ 10 & -8 \\end{bmatrix}$`, `$\\begin{bmatrix} -6 & 0 \\\\ -10 & -8 \\end{bmatrix}$`, `$\\begin{bmatrix} 1 & -2 \\\\ -7 & 2 \\end{bmatrix}$`, `$\\begin{bmatrix} -6 & 0 \\\\ -5 & 4 \\end{bmatrix}$`],
      correctAnswer: 0,
      explanation: `Multiply every entry by $-2$: $-2(3) = -6$, $-2(0) = 0$, $-2(-5) = 10$ and $-2(4) = -8$. A sign slip on $-2(-5)$ gives $-10$. Multiplying only the top row leaves $-5$ and 4 unchanged, and adding $-2$ to each entry gives the matrix that starts with 1.`,
    },
  ],
}
