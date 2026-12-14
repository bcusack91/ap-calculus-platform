# Math 7 — Quadratics & Polynomials (act-quadratics-polynomials-act)

## Files written
- src/data/interactive-lessons/act-act-quadratics-polynomials-act-part1.ts (actQuadPolyPart1Data, ids qdp1-)
- src/data/interactive-lessons/act-act-quadratics-polynomials-act-part2.ts (actQuadPolyPart2Data, ids qdp2-)
- src/data/interactive-lessons/act-act-quadratics-polynomials-act-part3.ts (actQuadPolyPart3Data, ids qdp3-)
- src/data/entrance-quizzes/act-quadratics-polynomials-act.ts (ids qdp-ent-)
- src/data/exit-quizzes/lesson-built/act-quadratics-polynomials-act.ts

No existing file was edited; nothing committed; no database touched. Running the gate with `--export` also wrote lesson-yield-pipeline/act-rebuild/solve/math-7-questions.json and math-7-key.json (the gate's own output).

## Parts
1. Polynomial Operations & Factoring
2. Solving Quadratic Equations
3. Parabolas, Zeros & Quadratic Models

## Teaching sections (characters)
| Section | Covers | Chars |
|---|---|---|
| qdp1-operations | adding/subtracting (distributing the minus), FOIL, binomial times trinomial, the three special products, plug-in-a-number check | 1688 |
| qdp1-factoring | order of attack, GCF, trinomials (sign guide), difference of squares, "which is a factor", leading coefficient not 1, complete factorization | 1692 |
| qdp2-factoring | zero on one side and zero-product rule, square-root method with both roots, rectangle-area word problem, backsolving | 1590 |
| qdp2-formula | quadratic formula with simplification, calculator route, discriminant table (negative = two complex solutions, named only), value of k for one solution, sum and product of solutions | 1662 |
| qdp3-vertex | opens up/down, x = -b/(2a), min/max value vs where it happens, vertex form and expanding it, axis halfway between zeros, mirror points, projectile model (start, maximum, landing) | 1756 |
| qdp3-zeros | zero = factor = x-intercept, zeros from factored form (lone x), cubic with a common factor, polynomial from zeros, unknown coefficient from a factor, testing choices for a zero, remainder shortcut | 1605 |
| **Total** | | **9993** |

Each part is text, quiz, quiz, text, quiz, quiz (no separate opening/closing sections). 12 practice questions; correct positions 3/3/3/3.

## Every question (id | part or kind | difficulty | yield | copied/new | correct option)
Practice and entrance questions have no difficulty field; entrance items are easy to medium (1a, 1b, 2a, 3a easy; 2b, 3b medium).

```
qdp1-q1 | practice | $-3x^2 + 10x - 10$
qdp1-q2 | practice | $6x^2 - 7x - 20$
qdp1-q3 | practice | $x - 8$
qdp1-q4 | practice | $3x(x + 4)(x - 4)$
qdp2-q1 | practice | $x = -3$ and $x = 7$
qdp2-q2 | practice | 13
qdp2-q3 | practice | $-2 \pm \sqrt{7}$
qdp2-q4 | practice | 9
qdp3-q1 | practice | $(-4, -6)$
qdp3-q2 | practice | 250
qdp3-q3 | practice | $9$
qdp3-q4 | practice | $y = x^2 - x - 12$
qdp-ent-1a | entrance | $x^2 + 4x - 12$
qdp-ent-1b | entrance | $(x + 3)(x + 6)$
qdp-ent-2b | entrance | 0
qdp-ent-3b | entrance | $P(9) = 0$
qdp-ent-3a | entrance | $(5, 2)$
qdp-ent-2a | entrance | $x = 3$ and $x = 5$
qdp-pool-1 | part 1 | easy | HIGH | copied | $3x^2 - 5x + 12$
qdp-pool-2 | part 1 | easy | ULTRA_HIGH | new | $x^2 + 5x - 36$
qdp-pool-3 | part 1 | easy | ULTRA_HIGH | new | $(x + 8)(x - 8)$
qdp-pool-4 | part 1 | easy | ULTRA_HIGH | new | $(x + 3)(x + 8)$
qdp-pool-5 | part 1 | easy | HIGH | new | $6x^2(2x + 3)$
qdp-pool-6 | part 1 | medium | ULTRA_HIGH | new | $9x^2 - 30x + 25$
qdp-pool-7 | part 1 | medium | HIGH | new | $x^3 + x^2 - x + 15$
qdp-pool-8 | part 1 | medium | HIGH | new | $3x + 2$
qdp-pool-9 | part 1 | medium | HIGH | new | $x^2 + 12x + 19$
qdp-pool-10 | part 1 | hard | HIGH | new | 36
qdp-pool-11 | part 1 | hard | HIGH | new | 28
qdp-pool-12 | part 1 | hard | HIGH | new | 16
qdp-pool-13 | part 2 | easy | ULTRA_HIGH | copied | $x = -6$ and $x = 5$
qdp-pool-14 | part 2 | medium | HIGH | copied | $\frac{2 \pm \sqrt{10}}{2}$
qdp-pool-15 | part 2 | medium | HIGH | copied | $8$
qdp-pool-16 | part 2 | medium | HIGH | copied | $49$; two real solutions
qdp-pool-17 | part 2 | medium | HIGH | copied | $-4$
qdp-pool-18 | part 2 | easy | ULTRA_HIGH | new | $x = 3$ and $x = -8$
qdp-pool-19 | part 2 | easy | HIGH | new | $x = 7$ and $x = -7$
qdp-pool-20 | part 2 | easy | HIGH | new | 2
qdp-pool-21 | part 2 | easy | ULTRA_HIGH | new | 8
qdp-pool-22 | part 2 | hard | HIGH | new | $x = 0$ and $x = 8$
qdp-pool-23 | part 2 | hard | HIGH | new | $-\frac{3}{2}$
qdp-pool-24 | part 2 | hard | HIGH | new | $k < 9$
qdp-pool-25 | part 2 | hard | HIGH | new | 30
qdp-pool-26 | part 3 | medium | HIGH | copied | $4$
qdp-pool-27 | part 3 | medium | HIGH | copied | $16$
qdp-pool-28 | part 3 | hard | HIGH | copied | $3$
qdp-pool-29 | part 3 | medium | HIGH | copied | $x = 0$, $x = 5$, and $x = -3$
qdp-pool-30 | part 3 | easy | HIGH | new | $8$
qdp-pool-31 | part 3 | easy | ULTRA_HIGH | new | $-2$ and $9$
qdp-pool-32 | part 3 | easy | HIGH | new | $x = 5$
qdp-pool-33 | part 3 | easy | HIGH | new | 6
qdp-pool-34 | part 3 | medium | ULTRA_HIGH | new | 5
qdp-pool-35 | part 3 | medium | HIGH | new | 3
qdp-pool-36 | part 3 | medium | ULTRA_HIGH | new | 104
qdp-pool-37 | part 3 | hard | HIGH | new | $(7, 5)$
qdp-pool-38 | part 3 | hard | HIGH | new | $-3$
qdp-pool-39 | part 3 | hard | HIGH | new | 5
qdp-pool-40 | part 3 | hard | HIGH | new | $7$
```

## Pool counts
- 40 items: easy 14, medium 14, hard 12.
- By part (easy/medium/hard): part 1 = 5/4/3 (12); part 2 = 5/4/4 (13); part 3 = 4/6/5 (15).
- Correct positions 0/1/2/3: 9/12/10/9.
- Copied 10 from the old act-intermediate-algebra-act pool (all 6 of old part 1, 4 of the 5 of old part 3), 30 new.

Changes to copied items (wording untouched):
- Discriminant of 3x^2 - 5x - 2: easy -> medium (signs on b and c, then an interpretation).
- Ball hits the ground (h = -16t^2 + 48t + 64): hard -> medium (factor and solve, no twist); filed under part 3 (models).
- Zeros of x^3 - 2x^2 - 15x: easy -> medium (two factoring steps).
- Sum of the solutions of 3x^2 + 12x - 7 = 0: yield MEDIUM -> HIGH, because the brief allows only ULTRA_HIGH or HIGH.
- Left out: the expansion of (x - 3)^3 (old yield MEDIUM; the ACT rarely asks for a cubed binomial, and the lesson does not teach it).

## Verified by running code
- `npx tsx scripts/act-rebuild/check-topic.ts math 7 --export`: ok, no problem lines and no warnings (text 9993 chars, 12 practice, 6 entrance, 40 pool).
- All five files import under tsx; section lengths and pool tallies above were printed from the loaded modules.
- Every answer was worked by hand while writing (products multiplied back, solutions substituted); no separate blind solve was run.

## Unsure / for the owner
- Sum and product of solutions is taught briefly (one slide) because two pool items use it; it is a lower-frequency ACT skill.
- The remainder shortcut is kept (one worked example, one copied pool item); it appears on the ACT only occasionally.
- Total teaching text is 9,993 characters, at the top of the 9,000-10,000 target.
- Pool 10 (x^2 - y^2 from x + y and x - y) is rated hard for the insight; it is one line once the pattern is seen.
