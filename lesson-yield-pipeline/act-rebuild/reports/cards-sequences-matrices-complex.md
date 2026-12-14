# Cards: act-sequences-matrices-complex-act

Seed: `prisma/card-seeds/cards-act-sequences-matrices-complex.json` (16 cards, applied locally: created 16).
Checks: `src/data/flashcard-checks/topics/act-sequences-matrices-complex-act.ts` (16 first questions) and
`src/data/flashcard-checks/variants/act-sequences-matrices-complex-act.p1.ts` (92 further questions).
Total check questions: 108 (15 calc cards x 7, 1 concept card x 3).

## Card fronts (lesson order)

1. calc: How do you find the $n$th term of an arithmetic sequence? Find the 30th term of $7, 12, 17, 22, \ldots$
2. calc: In an arithmetic sequence the 3rd term is 11 and the 8th term is 46. How do you find the common difference and the 1st term?
3. calc: How do you add up an arithmetic series? (cans display, 12 rows)
4. calc: How do you find the common ratio and the $n$th term of a geometric sequence? (6th term of 3, 6, 12; $r$ from $a_1 = 80$, $a_4 = 10$)
5. calc: How do you find the sum of the first few terms of a geometric sequence? (bouncing ball)
6. concept: What are the dimensions of a 2 x 3 matrix, and in which order are dimensions written?
7. calc: How do you find $3A - 2B$, and how do you solve a matrix equation for an unknown entry?
8. calc: When can the matrix product $AB$ be found, and what size is it?
9. calc: How do you multiply two matrices? (2 x 2 product)
10. calc: What is the determinant of a 2 x 2 matrix? ($ad - bc$, double-negative trap)
11. calc: What is $\sqrt{-36}$, and how do you find a large power of $i$ such as $i^{27}$?
12. calc: How do you add and multiply complex numbers? Simplify $(3 + 2i)(4 - 5i)$.
13. calc: What is the conjugate of $a + bi$, what is a number times its conjugate, and how do you simplify $\frac{10}{3 + i}$?
14. calc: What are the solutions of $x^2 - 4x + 13 = 0$, and what kind of solutions appear when the number under the root is negative?
15. calc: Vector from $P$ to $Q$ (end minus start) and $3\mathbf{u} - 2\mathbf{v}$ component by component
16. calc: How do you find the magnitude of a vector? (boat and current)

## Validators (final lines)

- `validate.ts act-sequences-matrices-complex-act`: 16 checks for 16 cards | key positions 4/4/4/4, OK (no warnings)
- `validate-variants.ts act-sequences-matrices-complex-act.p1`: 92 further questions for 16 of 16 cards (calc 15, concept 1) | key positions 22/25/23/22, OK (one remaining 0.50 similarity warn: the conjugate-sum question against the 30+ track's complex-sum item; the asks are different)

All 648 strings render in KaTeX; no em dashes or exclamation marks.

## Notes and items to look at

- Many existing items share short LaTeX-heavy stems ("What is the determinant of the matrix ...", "the Nth term of the arithmetic sequence ..."), so the word-overlap check fires on any plain stem. Check stems are therefore worded as short contexts (lists, grids, rows of seats, tournaments) rather than the bare textbook form.
- Card 4 combines two lesson sections (nth term and ratio from non-neighbor terms, with negative ratios) to keep the deck at 16 cards; its back is the densest of the set.
- Slightly beyond the lesson's worked examples, but computed only with the card's rule: card 10 variant "swap the two rows, what does $ad - bc$ give" (answer $-9$); card 14 variants "which quadratic has roots $1 \pm 4i$" and "for which $k$ are the solutions non-real" ($k > 9$). Drop them if the owner wants strictly lesson-shaped items.
- Weaker distractors (definitely wrong but not tied to a specific mistake): card 3 variant on the block pattern (9, 11, 12 columns are test-the-choices values); card 12 variant "$(k + 2i)(3 - i)$ is real" (3 and $-3$).
