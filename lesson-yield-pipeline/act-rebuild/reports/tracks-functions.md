# Tracks report: Functions (math 8, prefix `fun`)

Gate: `npx tsx scripts/act-rebuild/check-tracks.ts math 8` → ok, 20 practice questions, no ✗. `scripts/check-lesson-math.ts` on both twins: GARBLE 0, DANGLE 0. Every answer was re-derived by hand, distractors included.

## Files
- src/data/interactive-lessons/act-act-functions-foundations-act-part1.ts
- src/data/interactive-lessons/act-act-functions-foundations-act-part2.ts
- src/data/interactive-lessons/act-act-functions-thirty-plus-act-part1.ts
- src/data/interactive-lessons/act-act-functions-thirty-plus-act-part2.ts
- src/data/interactive-lessons/act-act-functions-thirty-plus-act-part3.ts

## Foundations (`act-functions-foundations-act`)

### Part 1 of 2: Inputs, Outputs and Graphs (funf1-basics, 2,296 chars)
Covers these pool easy types: evaluating a polynomial at a negative input; working backward from f(a) = k; reading a table from output to input; f(0) as the y-intercept and zeros on a graph; the maximum and minimum value from the highest and lowest points.
Worked examples: f(-2) for x^2 + 3x - 1; f(a) = 17 for 2x + 5.

| id | difficulty | correct option |
|---|---|---|
| funf1-q1 | easy | $23$ (evaluate g(-3)) |
| funf1-q2 | easy | $9$ (taxi cost, solve for the input) |
| funf1-q3 | easy | $4$ (table, h(x) = 2) |
| funf1-q4 | easy | $-3$ (minimum value from the lowest point) |

### Part 2 of 2: Domain, Range and New Functions (funf2-building, 2,269 chars)
Covers these pool easy types: the domain of a rational function (denominator zero); the range of a segment graph; numeric composition; f^{-1} from a list of values; the inverse of x + c; evaluating a piecewise function; a vertical shift equation; reflecting a point over an axis.
Worked examples: the excluded value of (x + 4)/(x - 3); g(f(5)).

| id | difficulty | correct option |
|---|---|---|
| funf2-q1 | easy | $-5$ (undefined value) |
| funf2-q2 | easy | $7$ (f(g(10))) |
| funf2-q3 | easy | $-1$ (h^{-1}(5) from values) |
| funf2-q4 | easy | $y = \|x\| - 5$ (shift down) |

## 30+ (`act-functions-thirty-plus-act`)
Teaching total: 8,644 chars (1,319 + 1,416 + 1,529 + 1,313 + 1,472 + 1,595).

### Part 1 of 3: Expression Inputs and Domain Counting
- funt1-expressions (1,319): f(a + h) - f(a), which is pool hard "f(a+1) - f(a)"; finding a hidden constant and then evaluating, which is pool hard "f(2) = 8 for b, then f(-3)".
- funt1-domain (1,416): counting the integers in a domain with several restrictions (strict for a root in a denominator, denominator zeros inside the interval only), which is pool hard "integers in the domain of a sum of roots".

| id | difficulty | correct option |
|---|---|---|
| funt1-q1 | hard | $6t + 24$ |
| funt1-q2 | hard | $15$ |
| funt1-q3 | hard | $12$ |
| funt1-q4 | hard | $7$ |

### Part 2 of 3: Composition, Inverses and Piecewise Equations
- funt2-composition (1,529): self-composition with a constant (pool hard "f(f(1)) = 25, find k"); the equation f(g(x)) = g(f(x)) (pool hard).
- funt2-inverse-piecewise (1,313): turning f^{-1}(p) = q into f(q) = p to find a constant (pool hard "f^{-1}(11) = 3, find a"); solving a piecewise equation and checking each answer against its rule's condition (pool hard "f(x) = 23, all values").

| id | difficulty | correct option |
|---|---|---|
| funt2-q1 | hard | $3$ (k positive; quadratic in k) |
| funt2-q2 | hard | $-\frac{1}{2}$ |
| funt2-q3 | hard | $17$ (inverse statement, then a further output) |
| funt2-q4 | hard | $-3$ and $2$ (includes a boundary solution) |

### Part 3 of 3: Transformations and Reading Graphs
- funt3-transform-sets (1,472): the range under -a·f(x) + b (pool hard "range of -3f(x) + 1"); zeros under inside and outside changes (pool hard "zeros of 2f(x + 3)").
- funt3-graphs (1,595): the order of reflection and shift in an equation (pool hard "reflect over the x-axis, then shift up 3"); counting the solutions of f(x) = k on a segment graph (pool hard "exactly three solutions").

| id | difficulty | correct option |
|---|---|---|
| funt3-q1 | hard | $-5 \leq y \leq 9$ |
| funt3-q2 | hard | $-1$ and $7$ |
| funt3-q3 | hard | $y = -x^2 + 2x + 8$ (reflect, then shift left) |
| funt3-q4 | hard | $2$ (exactly four solutions) |

Correct positions: Foundations 0/1/2/3 twice each; 30+ three each of 0, 1, 2 and 3.

## Notes
- All 13 easy and all 11 hard pool item types are taught. The Foundations quizzes cover 8 of the 13 easy types. The other five are taught with examples but not quizzed: range from a graph, the inverse formula, piecewise evaluation, reflecting a point, and f(0) from intercepts.
- The 30+ worked example on zeros uses f(2x), a horizontal stretch. That is inside the topic scope, but it is a little beyond the pool, which uses only shifts. The practice items use only shifts.
- funt3-q3 combines a reflection with a horizontal shift. The pool item uses a vertical shift, so this one is a slightly harder variant of the same type.
