# Tracks report: Quadratics & Polynomials (math 7, prefix `qdp`)

Gate: `npx tsx scripts/act-rebuild/check-tracks.ts math 7` → `ok math 7 quadratics-polynomials: 20 practice questions`. `scripts/check-lesson-math.ts` on both twins: GARBLE 0, DANGLE 0.

## Files
- src/data/interactive-lessons/act-act-quadratics-polynomials-foundations-act-part1.ts
- src/data/interactive-lessons/act-act-quadratics-polynomials-foundations-act-part2.ts
- src/data/interactive-lessons/act-act-quadratics-polynomials-thirty-plus-act-part1.ts
- src/data/interactive-lessons/act-act-quadratics-polynomials-thirty-plus-act-part2.ts
- src/data/interactive-lessons/act-act-quadratics-polynomials-thirty-plus-act-part3.ts

## Foundations (`act-quadratics-polynomials-foundations-act`)

### Part 1 of 2: Combining, Multiplying and Factoring
Teaching `qdpf1-basics`: 2,359 chars. Worked examples: subtracting a polynomial, FOIL; plus GCF, trinomial and difference-of-squares examples.
Pool easy types covered: subtracting polynomials; product of two binomials; GCF; trinomial factoring $x^2 + bx + c$; difference of squares.

| id | difficulty | correct option |
|---|---|---|
| qdpf1-q1 | easy | $2x^2 + 7x - 7$ (index 2) |
| qdpf1-q2 | easy | $x^2 + 4x - 12$ (index 0) |
| qdpf1-q3 | easy | $4x(2x + 5)$ (index 1) |
| qdpf1-q4 | easy | $(x + 9)(x - 9)$ (index 3) |

### Part 2 of 2: Solving Quadratics and Reading Parabolas
Teaching `qdpf2-solving`: 2,325 chars. Worked examples: solving by factoring, solving with a square root; plus discriminant count, intercepts, axis of symmetry, vertex-form maximum, starting height.
Pool easy types covered: zero product rule from factored form; solving a trinomial by factoring (incl. picking the positive solution); square-root solving with both signs; number of real solutions from the discriminant; $x$-intercepts of $y = (x - p)(x - q)$; axis of symmetry $x = -\frac{b}{2a}$; maximum value from vertex form; starting height at $t = 0$.

| id | difficulty | correct option |
|---|---|---|
| qdpf2-q1 | easy | $x = 5$ and $x = -4$ (index 1) |
| qdpf2-q2 | easy | $5$ and $-5$ (index 3) |
| qdpf2-q3 | easy | It is $-12$, so there are no real solutions (index 0) |
| qdpf2-q4 | easy | $x = -3$ (index 2) |

## 30+ (`act-quadratics-polynomials-thirty-plus-act`)
Total teaching text: 8,866 chars.

### Part 1 of 3: Identities and Matching Coefficients
`qdpt1-identities` 1,472 chars; `qdpt1-matching` 1,390 chars.
Pool hard types covered: $x^2 - y^2$ from $x + y$ and $x - y$; $(x - y)^2$ / $x^2 + y^2$ from a sum of squares and a product; $(ax + 3)^2 = 16x^2 + bx + 9$ coefficient matching (plus perfect-square condition).

| id | difficulty | correct option |
|---|---|---|
| qdpt1-q1 | hard | 4 (index 1) |
| qdpt1-q2 | hard | 97 (index 3) |
| qdpt1-q3 | hard | 16 (index 2) |
| qdpt1-q4 | hard | $-9$ (index 0) |

### Part 2 of 3: Solving Twists and Root Relationships
`qdpt2-twists` 1,566 chars; `qdpt2-roots` 1,446 chars.
Pool hard types covered: $(x - 3)^2 = 2x + 9$ (expand, do not divide by $x$); two-stage rectangle word problem (patio perimeter); discriminant inequality for a parameter; missing second solution from root relationships.

| id | difficulty | correct option |
|---|---|---|
| qdpt2-q1 | hard | 6.5 (index 2) |
| qdpt2-q2 | hard | 52 (index 0) |
| qdpt2-q3 | hard | $c > 3$ (index 3) |
| qdpt2-q4 | hard | $-\frac{3}{4}$ (index 1) |

### Part 3 of 3: Parabola Structure and Polynomial Zeros
`qdpt3-parabolas` 1,585 chars; `qdpt3-zeros` 1,407 chars.
Pool hard types covered: mirror point across the axis $x = 2$; revenue maximum from the zeros of a factored model; vertex given, find $c$; factor theorem with unknown $k$ in a cubic (taught with the remainder generalization); third zero of a cubic.

| id | difficulty | correct option |
|---|---|---|
| qdpt3-q1 | hard | 26 dollars (index 1) |
| qdpt3-q2 | hard | $16$ (index 3) |
| qdpt3-q3 | hard | $3$ (index 2) |
| qdpt3-q4 | hard | $\frac{1}{2}$ (index 1) |

Correct-position spread over all 20: index 0 ×4, 1 ×6, 2 ×5, 3 ×5.

## Notes
- The mirror-point hard type (pool part 3) is taught with a worked example in `qdpt3-parabolas` but has no dedicated practice question; its 4 slots in part 3 went to revenue, vertex-to-$c$, remainder/factor $k$ and third zero.
- `qdpt3-q3` uses a nonzero remainder (18) rather than a factor condition, a slightly harder variant of the pool's factor-theorem item.
