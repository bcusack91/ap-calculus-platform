# Tracks report: systems-word-problems (Systems & Linear Word Problems), section math, n = 5

Regular slug `act-systems-word-problems-act`; twins `act-systems-word-problems-foundations-act` and `act-systems-word-problems-thirty-plus-act`. Id prefix `swp`.

Files:
- src/data/interactive-lessons/act-act-systems-word-problems-foundations-act-part1.ts
- src/data/interactive-lessons/act-act-systems-word-problems-foundations-act-part2.ts
- src/data/interactive-lessons/act-act-systems-word-problems-thirty-plus-act-part1.ts
- src/data/interactive-lessons/act-act-systems-word-problems-thirty-plus-act-part2.ts
- src/data/interactive-lessons/act-act-systems-word-problems-thirty-plus-act-part3.ts

Gate: `npx tsx scripts/act-rebuild/check-tracks.ts math 5` → `ok math 5 systems-word-problems: 20 practice questions`, no ✗. `npx tsx scripts/check-lesson-math.ts` on both file sets: GARBLE 0, DANGLE 0.

## Foundations (2 parts)

| Part | Title | Teaching section | Chars |
|---|---|---|---|
| 1 | Words into Equations | swpf1-intro | 2,526 |
| 2 | Two Equations at Once | swpf2-intro | 2,382 |

Pool EASY item types covered (12 easy items in the pool):
- Part 1: translating a sentence into an equation with "less than" order (pool "Seven less than three times"); start amount plus rate expression (pool "60 dollars ... adds 15 dollars"); translate then solve two steps (pool "doubled and then decreased by 9", worked example 1); fixed fee plus rate, solve for units (pool parking garage, worked example 2); consecutive integers sum (pool "two consecutive integers is 61").
- Part 2: substitution, ask for the other variable (pool "$y = x + 3$", "$y = x - 4$" ordered pair; solution must satisfy both); elimination by adding when $y$-terms are opposites (pool "$3x + 2y = 16$"); sum and difference of two numbers (pool "sum 30, difference 8"); writing the count + money system (pool snack bar); two plans cost the same (pool kayak shops); number of solutions from slopes in $y = mx + b$ form (pool "$y = 2x + 3$ and $y = 2x - 1$").

Practice questions (all easy):

| Id | Correct option text | Type |
|---|---|---|
| swpf1-q1 | $x - 10 = \frac{x}{2}$ | translate "less than" sentence |
| swpf1-q2 | $18 - 2h$ | start amount and (decreasing) rate expression |
| swpf1-q3 | 9 | fee plus rate, solve |
| swpf1-q4 | 15 | three consecutive integers |
| swpf2-q1 | 15 | substitution, find $y$ |
| swpf2-q2 | 10 | sum and difference (elimination by adding) |
| swpf2-q3 | $m + b = 40$ and $2m + 5b = 116$ | model the system |
| swpf2-q4 | 6 | two plans cost the same |

Correct positions: 2, 0, 3, 1, 3, 0, 2, 1.

## 30+ (3 parts)

| Part | Title | Teaching sections (chars) |
|---|---|---|
| 1 | One-Unknown Twists | swpt1-mix 1,600; swpt1-relations 1,490 |
| 2 | Shortcuts and Unknown Coefficients | swpt2-target 1,390; swpt2-params 1,457 |
| 3 | Hard Two-Unknown Stories | swpt3-values 1,450; swpt3-compare 1,527 |

Total teaching text: 8,914 characters.

Pool HARD item types covered (12 hard items in the pool):
- Part 1: mixture where the total changes (pool "pure juice must be added"; table of add pure / add water / evaporate / drain-and-refill, worked drain-and-refill example); one quantity described two ways, short vs left over (pool gift "9 dollars short ... 6 dollars more"); consecutive odd/even integers with a condition tied to one specific integer (pool "four consecutive odd integers ... three times the largest"); ages at two different times, shift both people (pool father/daughter "five years ago").
- Part 2: target combination by adding, subtracting or scaling whole equations (pool "$x + 2y$"); three cyclic equations, add and divide by each variable's coefficient (pool "$x + y$, $y + z$, $x + z$"); given solution makes coefficients the unknowns (pool "solution is $(2, 3)$ ... $a + b$"); two-parameter infinitely-many / no-solution matching with a negative multiplier (pool "$3x - 4y = 6$ and $ax + 8y = b$").
- Part 3: penalty scoring with the swing shortcut (pool quiz game "+5, -2"); counts tied to one another, answer the total count (pool quarters and dimes "3 times as many"); least whole number past a break-even point (pool phone plans "least whole number of minutes"); swapped purchases, add for the sum and subtract for the difference (pool apples and pears).

Practice questions (all hard):

| Id | Correct option text | Type |
|---|---|---|
| swpt1-q1 | 20 | mixture, evaporation (total shrinks) |
| swpt1-q2 | 54 | same total two ways (tables, 2 empty) |
| swpt1-q3 | 43 | five consecutive odd integers with a condition |
| swpt1-q4 | 26 | ages at two times |
| swpt2-q1 | 4 | target $2x - y$ by subtracting and dividing |
| swpt2-q2 | 12 | three cyclic equations, coefficient 3 each |
| swpt2-q3 | $-1$ | given intersection point, coefficients as unknowns |
| swpt2-q4 | $p = -6$ and $q = -20$ | infinitely many, one equation in slope-intercept form |
| swpt3-q1 | 8 | penalty scoring (6 earned, 4 fined) |
| swpt3-q2 | 41 | three bill types tied by relations, total count |
| swpt3-q3 | 13 | least whole number past a decimal break-even (12.8) |
| swpt3-q4 | 5 | swapped purchases, difference of prices |

Correct positions: 2, 0, 3, 2, 1, 1, 0, 1, 0, 2, 3, 3.
