# Tracks report: Sequences, Matrices, Complex Numbers & Vectors (math 11, prefix `smc`)

Gate: `npx tsx scripts/act-rebuild/check-tracks.ts math 11` → ok, 20 practice questions, no ✗. `scripts/check-lesson-math.ts` on both twins: GARBLE 0, DANGLE 0. Every answer and every distractor was re-derived by hand.

## Files
- src/data/interactive-lessons/act-act-sequences-matrices-complex-foundations-act-part1.ts
- src/data/interactive-lessons/act-act-sequences-matrices-complex-foundations-act-part2.ts
- src/data/interactive-lessons/act-act-sequences-matrices-complex-thirty-plus-act-part1.ts
- src/data/interactive-lessons/act-act-sequences-matrices-complex-thirty-plus-act-part2.ts
- src/data/interactive-lessons/act-act-sequences-matrices-complex-thirty-plus-act-part3.ts

## Foundations (`act-sequences-matrices-complex-foundations-act`)

### Part 1 of 2: Sequences and Matrix Basics (smcf1-basics, 2,368 chars)
Covers these pool easy types: arithmetic nth term (25th term of 13, 9, 5, 1); arithmetic next term (5th term of 8, 15, 22); geometric next term with a negative ratio; the common ratio (including a fraction ratio); matrix dimensions; matrix addition; scalar multiple of a matrix.
Worked examples: 30th term of 4, 9, 14, 19; 5th term of 5, -10, 20, -40. Plus a worked sum and a worked scalar multiple.

| id | difficulty | correct option |
|---|---|---|
| smcf1-q1 | easy | $64$ (20th term of 7, 10, 13, ...) |
| smcf1-q2 | easy | $768$ (5th term, ratio -4) |
| smcf1-q3 | easy | $2 \times 4$ (dimensions) |
| smcf1-q4 | easy | rows $5, 1$ and $-6, 3$ (matrix sum) |

### Part 2 of 2: Determinants, Complex Numbers and Vectors (smcf2-basics, 2,281 chars)
Covers these pool easy types: 2 × 2 determinant; square root of a negative; adding complex numbers; adding vectors; magnitude of a vector.
Worked examples: determinant of [5 2; 3 4] = 14; (6 - 2i) + (-1 + 5i) = 5 + 3i; magnitude of <3, 4>.

| id | difficulty | correct option |
|---|---|---|
| smcf2-q1 | easy | $8$ (determinant) |
| smcf2-q2 | easy | $7i$ (sqrt(-16) + sqrt(-9)) |
| smcf2-q3 | easy | $4 + 2i$ (complex sum) |
| smcf2-q4 | easy | $10$ (magnitude of <-6, 8>) |

## 30+ (`act-sequences-matrices-complex-thirty-plus-act`)
Teaching total: 10,414 chars (1,752 + 1,733 + 1,842 + 1,709 + 1,735 + 1,643).

### Part 1 of 3: Hidden Terms in Sequences
- smct1-arithmetic (1,752): a sum of an odd number of terms gives the middle term, then step between known terms (pool hard "sum of first 3 is 27, 5th term 21, find a1"); consecutive terms written as expressions, 2q = p + r (pool hard "k + 1, 3k - 1, 4k + 2").
- smct1-geometric (1,733): non-neighbor geometric terms, r^2 with a sign condition, odd gaps fix the sign, geometric-mean shortcut, counting the final steps (pool hard "3rd term 20, 5th term 80, positive, find 6th").

| id | difficulty | correct option |
|---|---|---|
| smct1-q1 | hard | $-3$ (sum of first 7 is 63, 10th term 33, find 1st) |
| smct1-q2 | hard | $10$ (common difference from expressions) |
| smct1-q3 | hard | $1{,}215$ (positive terms, 2nd and 4th known, find 7th) |
| smct1-q4 | hard | $96$ (r^3 = -8, find 7th) |

### Part 2 of 3: Matrix Products and Determinants
- smct2-products (1,842): dimension bookkeeping with letters, order of the product (pool hard "3 × m times 5 × 4 is 3 × n, find m + n"); squaring a matrix as AA (pool hard "A^2").
- smct2-determinants (1,709): determinant equations that become quadratics with a sign condition (pool hard "det [x 2; 4 x] = 17, x > 0"); matrix products in context, computing only the named entry (pool hard "pizza sales on Saturday").

| id | difficulty | correct option |
|---|---|---|
| smct2-q1 | hard | $8$ (NM dimensions, a + c) |
| smct2-q2 | hard | rows $-3, 6$ and $-2, 1$ (B^2) |
| smct2-q3 | hard | $-6$ (det quadratic, x < 0) |
| smct2-q4 | hard | $140$ (South minus North sales, 2 × 3 times 3 × 1) |

### Part 3 of 3: Complex Roots, Quotients and Vector Chains
- smct3-complex (1,735): complex solutions with a ≠ 1, dividing every numerator term by 2a, sum/product check (pool hard "x^2 - 2x + 10 = 0"); division by the conjugate with a multiply-back check (pool hard "(4 + 2i)/(1 - i)").
- smct3-cycles-vectors (1,643): runs of consecutive powers of i (pool hard "i + i^2 + ... + i^5"); vector combination then magnitude, with an unknown component and a sign condition (pool hard "magnitude of 2u + v" and "<k, 6> has magnitude 10, k < 0").

| id | difficulty | correct option |
|---|---|---|
| smct3-q1 | hard | $1 \pm 2i$ (3x^2 - 6x + 15 = 0) |
| smct3-q2 | hard | $3 - 4i$ ((10 - 5i)/(2 + i)) |
| smct3-q3 | hard | $-1 - i$ (i^2 + ... + i^11) |
| smct3-q4 | hard | $-9$ (magnitude of u + 3v is 10, k < 0) |

Correct positions: Foundations 0/1/2/3 twice each; 30+ three each of 0, 1, 2 and 3.

## Notes
- All 12 easy and all 12 hard pool item types are taught. The Foundations quizzes cover 8 of the easy types; taught but not quizzed: arithmetic next term (same skill as the nth term), the common ratio on its own (step 1 of smcf1-q2), scalar multiple of a matrix, and vector addition.
- smct3-q4 merges two pool hard types (magnitude of a combination and an unknown component with a sign condition) into one item, so both are practiced.
- smct2-q4 uses a 2 × 3 by 3 × 1 product and asks for a difference of two entries, one notch past the pool's 2 × 2 single-entry item.
- 30+ teaching total is 10,414, inside the 8,500-10,500 band but near the top.
