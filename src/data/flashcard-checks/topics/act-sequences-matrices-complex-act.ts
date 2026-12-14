import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-sequences-matrices-complex-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`How do you find the $n$th term of an arithmetic sequence? Find the 30th term of $7, 12, 17, 22, \ldots$`]: {
    question: r`Each month, Dev adds 3 minutes to his daily run. In month 1 he runs 20 minutes a day. How many minutes a day does he run in month 12?`,
    options: [r`$53$`, r`$56$`, r`$50$`, r`$33$`],
    correctAnswer: 0,
    explanation: r`Month 12 is 11 steps after month 1, so the time is $20 + 11(3) = 53$ minutes. The answer 56 takes 12 steps and 50 takes only 10. The answer 33 is $11(3)$ with the starting 20 minutes left off.`,
  },
  [r`In an arithmetic sequence the 3rd term is 11 and the 8th term is 46. How do you find the common difference and the 1st term?`]: {
    question: r`Along a hiking trail, the elevation shown on each marker is the same number of feet higher than on the marker before it. Marker 5 reads 230 feet and marker 12 reads 580 feet. What does marker 20 read?`,
    options: [r`$930$`, r`$980$`, r`$1{,}030$`, r`$1{,}000$`],
    correctAnswer: 1,
    explanation: r`From marker 5 to marker 12 is 7 steps covering $580 - 230 = 350$ feet, so each step is 50 feet. Marker 20 is 8 steps past marker 12: $580 + 8(50) = 980$. The value 1,030 takes 9 steps and 930 takes 7. The value 1,000 is just $20 \times 50$, which ignores where the markers start.`,
  },
  [r`How do you add up an arithmetic series? A display has 4 cans in the top row and 3 more cans in each row below. How many cans are in 12 rows?`]: {
    question: r`What is the sum of the even integers from 2 to 100, inclusive?`,
    options: [r`$5{,}100$`, r`$2{,}500$`, r`$2{,}550$`, r`$5{,}050$`],
    correctAnswer: 2,
    explanation: r`There are 50 even integers from 2 to 100, and the average of the first and last is $\frac{2 + 100}{2} = 51$, so the sum is $50 \times 51 = 2{,}550$. The value 5,100 forgets to halve, and 2,500 uses 50 as the average. The value 5,050 adds every integer from 1 to 100.`,
  },
  [r`How do you find the common ratio and the $n$th term of a geometric sequence? Find the 6th term of $3, 6, 12, \ldots$, and $r$ when $a_1 = 80$ and $a_4 = 10$.`]: {
    question: r`A tournament has 1,024 players in round 1, and each round after that keeps only $\frac{1}{4}$ of the players from the round before. How many players are in round 5?`,
    options: [r`$1$`, r`$16$`, r`$64$`, r`$4$`],
    correctAnswer: 3,
    explanation: r`Round 5 is 4 steps after round 1: $1{,}024 \cdot \left(\frac{1}{4}\right)^4 = \frac{1{,}024}{256} = 4$. The value 1 takes 5 steps, one too many. The value 16 is round 4 and 64 is round 3, from taking too few steps.`,
  },
  [r`How do you find the sum of the first few terms of a geometric sequence? A ball's first bounce is 54 inches and each bounce is $\frac{2}{3}$ of the one before. What is the total of the first 4 bounces?`]: {
    question: r`A company sold 2,000 units in its first year, and its yearly sales tripled each year after that. How many units did it sell in total over its first 4 years?`,
    options: [r`$54{,}000$`, r`$80{,}000$`, r`$26{,}000$`, r`$242{,}000$`],
    correctAnswer: 1,
    explanation: r`Write the years out: $2{,}000 + 6{,}000 + 18{,}000 + 54{,}000 = 80{,}000$. The value 54,000 is year 4 alone, a term rather than the sum. The value 26,000 adds only 3 years, and 242,000 adds 5 years.`,
  },
  [r`What are the dimensions of $\begin{bmatrix} 4 & -1 & 0 \\ 2 & 5 & 7 \end{bmatrix}$, and in which order are dimensions written?`]: {
    question: r`A teacher stores the scores of 4 students on 5 quizzes in a matrix, with one row for each student and one column for each quiz. What are the dimensions of the matrix?`,
    options: [r`$4 \times 5$`, r`$5 \times 4$`, r`$20 \times 1$`, r`$1 \times 20$`],
    correctAnswer: 0,
    explanation: r`Dimensions are rows × columns. There are 4 rows (students) and 5 columns (quizzes), so the matrix is $4 \times 5$. Writing $5 \times 4$ puts columns first. The matrix has 20 entries, but $20 \times 1$ and $1 \times 20$ describe a single column or a single row.`,
  },
  [r`If $A = \begin{bmatrix} 2 & 0 \\ -1 & 3 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & -4 \\ 5 & 2 \end{bmatrix}$, how do you find $3A - 2B$, and how do you solve a matrix equation for an unknown entry?`]: {
    question: r`Matrix $J = \begin{bmatrix} 12 & 30 \\ 8 & 25 \end{bmatrix}$ gives the numbers of large shirts (column 1) and small shirts (column 2) sold at Store 1 (row 1) and Store 2 (row 2) in June. Matrix $K = \begin{bmatrix} 15 & 22 \\ 10 & 31 \end{bmatrix}$ gives the same counts for July. Which matrix is $K - J$, the change from June to July?`,
    options: [r`$\begin{bmatrix} 27 & 52 \\ 18 & 56 \end{bmatrix}$`, r`$\begin{bmatrix} -3 & 8 \\ -2 & -6 \end{bmatrix}$`, r`$\begin{bmatrix} 3 & 8 \\ 2 & 6 \end{bmatrix}$`, r`$\begin{bmatrix} 3 & -8 \\ 2 & 6 \end{bmatrix}$`],
    correctAnswer: 3,
    explanation: r`Subtract entry by entry, July minus June: $15 - 12 = 3$, $22 - 30 = -8$, $10 - 8 = 2$, and $31 - 25 = 6$. Rows $-3, 8$ and $-2, -6$ are $J - K$, the reverse order. Rows $27, 52$ and $18, 56$ add the matrices, and rows $3, 8$ and $2, 6$ drop the negative sign.`,
  },
  [r`When can the matrix product $AB$ be found, and what size is it? Try $(2 \times 3)(3 \times 4)$ and $(3 \times 4)(2 \times 3)$.`]: {
    question: r`A grid of numbers with 4 rows and 2 columns is multiplied on the right by a grid with 2 rows and 5 columns. Written rows by columns, what size is the product?`,
    options: [r`$2 \times 2$`, r`$5 \times 4$`, r`$4 \times 5$`, r`$2 \times 5$`],
    correctAnswer: 2,
    explanation: r`Write the dimensions side by side, $(4 \times 2)(2 \times 5)$. The inner numbers match, so the product exists, and the outer numbers give its size: $4 \times 5$. The size $2 \times 2$ uses the inner numbers, $5 \times 4$ reverses the outer numbers, and $2 \times 5$ copies $B$.`,
  },
  [r`How do you multiply two matrices? Find $\begin{bmatrix} 2 & 1 \\ 0 & 3 \end{bmatrix}\begin{bmatrix} 4 & -1 \\ 5 & 2 \end{bmatrix}$.`]: {
    question: r`A row matrix is multiplied by a column matrix: $\begin{bmatrix} 2 & -1 & 3 \end{bmatrix}\begin{bmatrix} 4 \\ 5 \\ -2 \end{bmatrix}$. What single number results?`,
    options: [r`$-3$`, r`$7$`, r`$9$`, r`$19$`],
    correctAnswer: 0,
    explanation: r`Multiply matching numbers and add: $2(4) + (-1)(5) + 3(-2) = 8 - 5 - 6 = -3$. The value 7 drops the sign on $-1$, and 9 drops the sign on $-2$. The value 19 drops both.`,
  },
  [r`What is the determinant of $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$? Find it for $\begin{bmatrix} 5 & -2 \\ 3 & 4 \end{bmatrix}$.`]: {
    question: r`A student computes $ad - bc$ for the grid $\begin{bmatrix} -4 & -3 \\ 5 & 2 \end{bmatrix}$, which has two negative entries. What number should the student get?`,
    options: [r`$-23$`, r`$-7$`, r`$7$`, r`$23$`],
    correctAnswer: 2,
    explanation: r`$ad - bc = (-4)(2) - (-3)(5) = -8 + 15 = 7$. The value $-23$ is $-8 - 15$, which loses the double negative. The value $-7$ subtracts in the reverse order, and 23 treats both products as positive.`,
  },
  [r`What is $\sqrt{-36}$, and how do you find a large power of $i$ such as $i^{27}$?`]: {
    question: r`Rewrite each square root with $i$ first, then multiply: what is $\sqrt{-25} \cdot \sqrt{-4}$?`,
    options: [r`$10$`, r`$-10$`, r`$10i$`, r`$-10i$`],
    correctAnswer: 1,
    explanation: r`$\sqrt{-25} = 5i$ and $\sqrt{-4} = 2i$, so the product is $10i^2 = -10$. The value 10 multiplies under one root, $\sqrt{100}$, which fails for negatives. The values $10i$ and $-10i$ treat $i \cdot i$ as $i$ instead of $i^2 = -1$.`,
  },
  [r`How do you add and multiply complex numbers? Simplify $(3 + 2i)(4 - 5i)$.`]: {
    question: r`Squaring the complex number $3 - 2i$ gives which result? Use $i^2 = -1$.`,
    options: [r`$13 - 12i$`, r`$5$`, r`$5 + 12i$`, r`$5 - 12i$`],
    correctAnswer: 3,
    explanation: r`FOIL $(3 - 2i)(3 - 2i)$: $9 - 6i - 6i + 4i^2 = 9 - 12i - 4 = 5 - 12i$. The answer $13 - 12i$ treats $i^2$ as $+1$. The answer 5 squares each part separately and loses the middle terms, and $5 + 12i$ flips the sign of the middle terms.`,
  },
  [r`What is the conjugate of $a + bi$, what is a number times its conjugate, and how do you simplify $\frac{10}{3 + i}$?`]: {
    question: r`To clear $i$ from the denominator, multiply by a conjugate. Which complex number equals $\frac{5i}{2 - i}$? Use $i^2 = -1$.`,
    options: [r`$1 + 2i$`, r`$-5 + 10i$`, r`$-1 + 2i$`, r`$-1 + 10i$`],
    correctAnswer: 2,
    explanation: r`Multiply top and bottom by $2 + i$. The top is $5i(2 + i) = 10i + 5i^2 = -5 + 10i$, and the bottom is $4 + 1 = 5$, so the quotient is $-1 + 2i$. The answer $1 + 2i$ treats $i^2$ as $+1$, and $-5 + 10i$ forgets to divide by 5. The answer $-1 + 10i$ divides only the real part.`,
  },
  [r`What are the solutions of $x^2 - 4x + 13 = 0$, and what kind of solutions appear when the number under the square root is negative?`]: {
    question: r`The solutions of $x^2 + 8x + 20 = 0$ can be written as $a \pm bi$, where $a$ and $b$ are real and $b > 0$. What is $a + b$?`,
    options: [r`$-2$`, r`$0$`, r`$-6$`, r`$6$`],
    correctAnswer: 0,
    explanation: r`The quadratic formula gives $\frac{-8 \pm \sqrt{64 - 80}}{2} = \frac{-8 \pm 4i}{2} = -4 \pm 2i$, so $a + b = -4 + 2 = -2$. Dividing only the real part gives $-4 \pm 4i$ and a sum of 0. Dividing only the imaginary part gives $-8 \pm 2i$ and $-6$, and starting with $+8$ instead of $-b$ gives $4 \pm 2i$ and 6.`,
  },
  [r`What is the vector from $P(2, -1)$ to $Q(7, 3)$, and how do you find $3\mathbf{u} - 2\mathbf{v}$ for $\mathbf{u} = \langle 2, -3 \rangle$ and $\mathbf{v} = \langle -1, 4 \rangle$?`]: {
    question: r`In the standard $(x, y)$ coordinate plane, a robot starts at the point $(3, 5)$ and moves along the vector $\langle -7, 2 \rangle$. At what point does it stop?`,
    options: [r`$(10, 3)$`, r`$(4, -7)$`, r`$(-10, -3)$`, r`$(-4, 7)$`],
    correctAnswer: 3,
    explanation: r`A vector is end minus start, so the end is start plus vector: $(3 + (-7), 5 + 2) = (-4, 7)$. The point $(10, 3)$ subtracts the vector. The point $(-10, -3)$ is the vector minus the start, and $(4, -7)$ flips both signs of the answer.`,
  },
  [r`How do you find the magnitude of a vector? A boat's motor pushes it $\langle 9, 0 \rangle$ miles per hour and the current pushes it $\langle 0, 12 \rangle$. What is its actual speed?`]: {
    question: r`The vector $\langle 4, -3 \rangle$ is multiplied by the scalar 3. What is the magnitude of the result?`,
    options: [r`$5$`, r`$15$`, r`$21$`, r`$3$`],
    correctAnswer: 1,
    explanation: r`The result is $\langle 12, -9 \rangle$, and its magnitude is $\sqrt{144 + 81} = \sqrt{225} = 15$, which is also 3 times 5. The value 5 forgets the scalar. The value 21 adds the sizes of the components, and 3 adds them with their signs.`,
  },
}
