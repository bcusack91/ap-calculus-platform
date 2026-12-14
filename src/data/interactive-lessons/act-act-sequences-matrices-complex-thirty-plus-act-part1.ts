export const lessonData = {
  topicSlug: 'act-sequences-matrices-complex-thirty-plus-act',
  sections: [
    {
      id: 'smct1-arithmetic',
      type: 'text' as const,
      content: `# Sequences, Matrices, Complex Numbers & Vectors: 30+

**Part 1 of 3 — Hidden Terms in Sequences**

Reminder: arithmetic $a_n = a_1 + (n - 1)d$; geometric $a_n = a_1 r^{n - 1}$.

### Count steps between the terms you know

From term $p$ to term $q$ is $q - p$ steps, so $a_q = a_p + (q - p)d$. Work directly between the two given terms; detouring through $a_1$ adds a chance to miscount.

### A sum hides the middle term

The sum of an odd number of evenly spaced terms is (number of terms) × (middle term). So "the first 5 terms add to 40" really says $a_3 = 8$.

**Worked example.** In an arithmetic sequence, the first 5 terms add to 40 and the 9th term is 26. What is the 2nd term?

- Middle term: $a_3 = 40 \\div 5 = 8$.
- Term 3 to term 9 is 6 steps: $8 + 6d = 26$, so $d = 3$.
- One step back from term 3: $a_2 = 8 - 3 = 5$.

**Traps.** Answering 8, which is the 3rd term, or 2, which steps back twice and lands on the 1st term. Treating 8 as $a_1$ is the most common slip of all.

### Terms written as expressions

If $p$, $q$, $r$ are consecutive terms of an arithmetic sequence, the two gaps are equal. Faster: the middle term is the average of its neighbors, so $2q = p + r$. One linear equation, no gap bookkeeping.

**Worked example.** For some $x$, the expressions $2x$, $x + 7$, and $3x - 1$ are consecutive terms of an arithmetic sequence. What is the common difference?

- $2(x + 7) = 2x + (3x - 1)$, so $2x + 14 = 5x - 1$ and $x = 5$.
- The terms are $10, 12, 14$, so $d = 2$.

**Traps.** Stopping at $x = 5$ when the question asks for $d$ or a term. With the gap method, a dropped parenthesis is the usual slip: $(3x - 1) - (x + 7)$ is $2x - 8$, not $2x + 6$. The average form never subtracts a binomial, so it avoids that sign error.`,
    },
    {
      id: 'smct1-q1',
      type: 'quiz' as const,
      question: `In an arithmetic sequence, the sum of the first 7 terms is 63 and the 10th term is 33. What is the 1st term?`,
      options: [`$-3$`, `$1$`, `$5$`, `$9$`],
      correctAnswer: 0,
      explanation: `Seven evenly spaced terms add to 7 times the middle one, so $a_4 = 63 \\div 7 = 9$. Term 4 to term 10 is 6 steps: $9 + 6d = 33$ gives $d = 4$, and $a_1 = 9 - 3(4) = -3$. Treating 9 as the first term gives 9, and stepping back only once or twice gives 5 or 1.`,
    },
    {
      id: 'smct1-q2',
      type: 'quiz' as const,
      question: `For some value of $m$, the expressions $m + 4$, $3m$, and $4m + 3$ are, in that order, consecutive terms of an arithmetic sequence. What is the common difference of the sequence?`,
      options: [`$7$`, `$10$`, `$11$`, `$21$`],
      correctAnswer: 1,
      explanation: `The middle term is the average of its neighbors: $2(3m) = (m + 4) + (4m + 3)$, so $6m = 5m + 7$ and $m = 7$. The terms are $11, 21, 31$, so the common difference is 10. Stopping at $m$ gives 7, and 11 and 21 are the first and middle terms, not the difference.`,
    },
    {
      id: 'smct1-geometric',
      type: 'text' as const,
      content: `### Geometric terms that are not neighbors

From term $p$ to term $q$ you multiply by $r$ a total of $q - p$ times: $a_q = a_p \\cdot r^{q - p}$. Divide the later term by the earlier one, then take the matching root.

**Worked example.** In a geometric sequence the terms alternate in sign, the 3rd term is 18, and the 5th term is 162. What is the 4th term?

- Two steps: $18r^2 = 162$, so $r^2 = 9$.
- Alternating signs force $r < 0$, so $r = -3$.
- $a_4 = 18(-3) = -54$.

**Traps.** Dividing $162 \\div 18 = 9$ and using $r = 9$ treats the terms as neighbors and gives 162 for the 4th term. Taking $r = 3$ ignores the sign condition and gives 54. The arithmetic midpoint, 90, treats the sequence as arithmetic.

### Odd gaps settle the sign; even gaps need a condition

- $r^3$, $r^5$, and so on have exactly one real root, and it keeps the sign: $r^3 = -64$ means $r = -4$.
- $r^2$, $r^4$, and so on have two roots, $\\pm$. The question must tell you which: "all terms positive," "terms alternate in sign," or "$r < 0$." If it says nothing and asks for a term an even number of steps away, both signs give the same answer.

### Shortcut: the geometric mean

For three consecutive geometric terms $p$, $q$, $r$, the middle one satisfies $q^2 = pr$. With 18 and 162, $q^2 = 2{,}916$ and $q = \\pm 54$; the sign condition picks $-54$. This also handles expressions: if $x$, 12, and $4x$ are consecutive terms, $4x^2 = 144$ and $x = \\pm 6$.

### The last step is where points are lost

Once $r$ is known, count the remaining steps to the term asked for. A 7th term from the 4th term is $r^3$, not $r^4$. Writing the steps out, such as "4 to 7 is 3 steps," takes two seconds and removes the off-by-one choice that the test always includes.`,
    },
    {
      id: 'smct1-q3',
      type: 'quiz' as const,
      question: `Every term of a geometric sequence is positive. The 2nd term is 5 and the 4th term is 45. What is the 7th term?`,
      options: [`$105$`, `$405$`, `$1{,}215$`, `$3{,}645$`],
      correctAnswer: 2,
      explanation: `Term 2 to term 4 is 2 steps, so $5r^2 = 45$, $r^2 = 9$, and $r = 3$ because the terms are positive. Term 4 to term 7 is 3 more steps: $45 \\cdot 3^3 = 1{,}215$. Using $3^2$ or $3^4$ for the last stretch gives 405 or 3,645, and treating the sequence as arithmetic with a difference of 20 gives 105.`,
    },
    {
      id: 'smct1-q4',
      type: 'quiz' as const,
      question: `In a geometric sequence, the 3rd term is 6 and the 6th term is $-48$. What is the 7th term?`,
      options: [`$-96$`, `$-66$`, `$96$`, `$384$`],
      correctAnswer: 2,
      explanation: `Term 3 to term 6 is 3 steps, so $6r^3 = -48$, $r^3 = -8$, and $r = -2$. Then the 7th term is $-48(-2) = 96$. Using $r = 2$ drops the sign of the cube root and gives $-96$, using $r = -8$ treats the terms as neighbors and gives 384, and an arithmetic difference of $-18$ gives $-66$.`,
    },
  ],
}
