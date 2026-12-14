export const lessonData = {
  topicSlug: 'act-sequences-matrices-complex-thirty-plus-act',
  sections: [
    {
      id: 'smct2-products',
      type: 'text' as const,
      content: `# Sequences, Matrices, Complex Numbers & Vectors: 30+

**Part 2 of 3 — Matrix Products and Determinants**

Reminder: each entry of a product $AB$ is a row of $A$ times a column of $B$, multiplied entry by entry and added.

### Dimension bookkeeping

Write the sizes side by side in the order of the product: $(m \\times n)(n \\times p)$. The inner numbers must match, and the outer numbers give the size of the product, $m \\times p$. Order matters, so $AB$ can exist while $BA$ does not.

**Worked example.** $A$ is $2 \\times 3$ and $B$ is $3 \\times 4$. Which of $AB$, $BA$, and $A + B$ is defined?

- $AB$: $(2 \\times 3)(3 \\times 4)$, inner 3 and 3 match, so $AB$ is $2 \\times 4$.
- $BA$: $(3 \\times 4)(2 \\times 3)$, inner 4 and 2 differ, so it is undefined.
- $A + B$: sums need identical sizes, so it is undefined.

When letters stand in for dimensions, match the inner pair to get one unknown, then match the outer pair against the product's size to get the others.

**Traps.** Reading the product's size from the inner numbers, adding or multiplying the outer numbers, and setting up the sizes in the order the matrices were introduced instead of the order of the product.

### Squaring a matrix

$A^2$ means the product $AA$, row times column. Only a square matrix can be squared, and the result is never "square each entry."

**Worked example.** $A = \\begin{bmatrix} 2 & -1 \\\\ 3 & 1 \\end{bmatrix}$. Find $A^2$.

- Row 1: $2(2) + (-1)(3) = 1$ and $2(-1) + (-1)(1) = -3$.
- Row 2: $3(2) + 1(3) = 9$ and $3(-1) + 1(1) = -2$.

So $A^2$ has rows $1, -3$ and $9, -2$.

**Traps.** Squaring entries gives rows $4, 1$ and $9, 1$. A sign slip in a single product, usually a negative times a negative, changes one entry, so the wrong choices often differ from the answer in only one spot. Check each entry against all four options before moving on.`,
    },
    {
      id: 'smct2-q1',
      type: 'quiz' as const,
      question: `Matrix $M$ has dimensions $a \\times 5$, and matrix $N$ has dimensions $b \\times 3$. The product $NM$ is defined and has dimensions $2 \\times c$. What is the value of $a + c$?`,
      options: [`$5$`, `$6$`, `$7$`, `$8$`],
      correctAnswer: 3,
      explanation: `In the order of the product, $NM$ is $(b \\times 3)(a \\times 5)$. The inner numbers must match, so $a = 3$, and the size is $b \\times 5$, so $b = 2$ and $c = 5$, giving $a + c = 8$. Setting the sizes up as $MN$ gives $a = 2$ and $c = 3$, a sum of 5, and taking $c$ from the 3 columns of $N$ gives 6.`,
    },
    {
      id: 'smct2-q2',
      type: 'quiz' as const,
      question: `If $B = \\begin{bmatrix} 0 & 3 \\\\ -1 & 2 \\end{bmatrix}$, what is $B^2$?`,
      options: [
        `$\\begin{bmatrix} 0 & 9 \\\\ 1 & 4 \\end{bmatrix}$`,
        `$\\begin{bmatrix} 0 & 6 \\\\ -2 & 4 \\end{bmatrix}$`,
        `$\\begin{bmatrix} -3 & 6 \\\\ -2 & 7 \\end{bmatrix}$`,
        `$\\begin{bmatrix} -3 & 6 \\\\ -2 & 1 \\end{bmatrix}$`,
      ],
      correctAnswer: 3,
      explanation: `$B^2 = BB$, row times column. Row 1 gives $0(0) + 3(-1) = -3$ and $0(3) + 3(2) = 6$; row 2 gives $-1(0) + 2(-1) = -2$ and $-1(3) + 2(2) = 1$. Writing $(-1)(3)$ as $+3$ makes the last entry 7. Squaring each entry gives rows $0, 9$ and $1, 4$, and doubling each entry gives rows $0, 6$ and $-2, 4$.`,
    },
    {
      id: 'smct2-determinants',
      type: 'text' as const,
      content: `### Determinant equations

For $\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}$ the determinant is $ad - bc$. When unknowns appear, write that expression, set it equal to the given value, and solve. An unknown on both diagonals, or on one diagonal twice, makes a quadratic: solve it fully, then use the stated condition to keep one root.

**Worked example.** The determinant of $\\begin{bmatrix} x & 3 \\\\ x & x \\end{bmatrix}$ is 10, and $x < 0$. What is $x$?

- $x \\cdot x - 3 \\cdot x = 10$, so $x^2 - 3x - 10 = 0$.
- $(x - 5)(x + 2) = 0$ gives $x = 5$ or $x = -2$.
- The condition $x < 0$ keeps $x = -2$.

**Traps.** Choosing 5 ignores the condition. Adding the diagonal products gives $x^2 + 3x - 10 = 0$, with roots 2 and $-5$, and $-5$ then passes the condition, so this wrong answer always looks valid.

### Products in context: compute one entry

Word problems label rows and columns. Entry (row $i$, column $j$) of $AB$ is row $i$ of $A$ times column $j$ of $B$, so find the row the question names and compute only that entry.

**Worked example.** $T = \\begin{bmatrix} 3 & 5 \\\\ 4 & 2 \\end{bmatrix}$ gives the adult tickets (column 1) and child tickets (column 2) bought by Group 1 (row 1) and Group 2 (row 2). $C = \\begin{bmatrix} 12 \\\\ 7 \\end{bmatrix}$ gives the price in dollars of an adult ticket (row 1) and of a child ticket (row 2). What did Group 2 spend?

- Row 2 of $T$ times $C$: $4(12) + 2(7) = 48 + 14 = 62$ dollars.

**Traps.** Row 1 gives Group 1's 71 dollars. Pairing the adult price with the child count gives $4(7) + 2(12) = 52$. When a question asks for a difference or a total of two entries, compute both entries and then combine; the single entries are always among the wrong choices.`,
    },
    {
      id: 'smct2-q3',
      type: 'quiz' as const,
      question: `The determinant of the matrix $\\begin{bmatrix} x & 6 \\\\ 2 & x + 1 \\end{bmatrix}$ is 18, and $x < 0$. What is the value of $x$?`,
      options: [`$-6$`, `$-5$`, `$-3$`, `$5$`],
      correctAnswer: 0,
      explanation: `The determinant is $x(x + 1) - 6(2) = x^2 + x - 12$, so $x^2 + x - 30 = 0$ and $(x + 6)(x - 5) = 0$. The condition $x < 0$ keeps $x = -6$. Choosing 5 ignores the condition, and factoring as $(x - 6)(x + 5)$ gives $-5$. Adding the diagonal products gives $x^2 + x - 6 = 0$ and the negative root $-3$.`,
    },
    {
      id: 'smct2-q4',
      type: 'quiz' as const,
      question: `A bakery has a North store and a South store. The matrix $Q = \\begin{bmatrix} 40 & 25 & 10 \\\\ 30 & 35 & 20 \\end{bmatrix}$ gives the numbers of muffins (column 1), bagels (column 2), and pies (column 3) sold on Monday at the North store (row 1) and at the South store (row 2). The matrix $V = \\begin{bmatrix} 3 \\\\ 2 \\\\ 15 \\end{bmatrix}$ gives the price, in dollars, of a muffin (row 1), a bagel (row 2), and a pie (row 3). Each entry of $QV$ is one store's Monday sales in dollars. How many more dollars in sales did the South store have than the North store?`,
      options: [`$100$`, `$140$`, `$460$`, `$780$`],
      correctAnswer: 1,
      explanation: `Row 1 times $V$ gives North: $40(3) + 25(2) + 10(15) = 320$. Row 2 gives South: $30(3) + 35(2) + 20(15) = 460$, so the difference is 140. Stopping at South's sales gives 460, and adding the stores gives 780. Pairing the prices in reverse order gives 680 and 580, a gap of 100.`,
    },
  ],
}
