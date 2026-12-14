# Tracks — Math 4 Linear Equations & Inequalities

Regular slug act-linear-equations-inequalities-act; id prefix `lei`.

## Files written
- src/data/interactive-lessons/act-act-linear-equations-inequalities-foundations-act-part1.ts
- src/data/interactive-lessons/act-act-linear-equations-inequalities-foundations-act-part2.ts
- src/data/interactive-lessons/act-act-linear-equations-inequalities-thirty-plus-act-part1.ts
- src/data/interactive-lessons/act-act-linear-equations-inequalities-thirty-plus-act-part2.ts
- src/data/interactive-lessons/act-act-linear-equations-inequalities-thirty-plus-act-part3.ts

No existing file edited; nothing committed; no database touched.

## Foundations (act-linear-equations-inequalities-foundations-act)

| Part | Title | Section | Chars |
|---|---|---|---|
| 1 | Equations, Formulas and Inequality Words | leif1-intro | 2617 |
| 2 | Flipping the Sign, Number Lines and Absolute Value | leif2-intro | 2499 |

Pool EASY item types covered (13 easy items):
- Part 1: two-step equation ($6x - 11 = 25$), parentheses ($2(x + 7) = 30$), fraction coefficient ($\frac{3x}{4} = 18$), variable on both sides with a negative answer ($9x + 4 = 3x - 20$), solving a formula ($A = \frac{1}{2}bh$ for $h$), inequality with a positive divisor ($3x + 5 < 20$), inequality words ("no more than 2,000"). Worked examples: two-step, $x$ on both sides (plus short worked parentheses, fraction, formula and inequality examples). Trap: stopping one step early.
- Part 2: dividing by a negative flips the sign ($7 - 3x \ge 22$), number-line graph after a flip ($-2x + 8 > 2$), compound inequality ($-3 < x + 2 < 6$), absolute value equation ($|x + 6| = 4$; "which is a solution" of $|2x + 1| = 9$), number-line graph of $|x| \le 2$. Worked examples: flip-rule solve with test value, $|x - 3| = 5$ in two cases (plus short compound and between/outside examples). Trap: forgetting to flip.

| id | difficulty | correct option |
|---|---|---|
| leif1-q1 | easy | $15$ |
| leif1-q2 | easy | $13$ |
| leif1-q3 | easy | $-6$ |
| leif1-q4 | easy | $\frac{d}{r}$ |
| leif2-q1 | easy | Closed circle at $2$, shaded to the right |
| leif2-q2 | easy | $-3 \le x < 5$ |
| leif2-q3 | easy | $x = -13$ or $x = 5$ |
| leif2-q4 | easy | Shaded outside $-3$ and $3$, open circles at both |

Correct positions: 2, 3, 1, 0, 3, 0, 2, 1 (each position twice).

## 30+ (act-linear-equations-inequalities-thirty-plus-act)

| Part | Title | Section | Chars |
|---|---|---|---|
| 1 | Parameters and Fraction Equations | leit1-parameters | 1598 |
| 1 | | leit1-fractions | 1464 |
| 2 | Hard Formulas and Inequality Reasoning | leit2-formulas | 1436 |
| 2 | | leit2-inequalities | 1468 |
| 3 | Absolute Value at the Hard End | leit3-abs-equations | 1764 |
| 3 | | leit3-abs-inequalities | 1540 |
| | **Total** | | **9270** |

Pool HARD item types covered (13 hard items):
- Part 1: parameters for infinitely many / no solution ($a(2x + 3) = 10x + b$), binomial-numerator fractions with subtraction ($\frac{2x+1}{3} - \frac{x-1}{2} = 2$), cross-multiplying binomial denominators ($\frac{4}{x-3} = \frac{6}{x+1}$). Also taught: the no-value twist, given-solution parameter, "reread the last line" expression shortcut.
- Part 2: target letter in two terms, factor it out ($A = P + Prt$), solving $y = \frac{2x+1}{x-3}$ for $x$, greatest integer with fractions and a strict sign ($\frac{x}{3} - 2 < \frac{x}{5}$), "if $a < b$ which must be true".
- Part 3: absolute value with a variable on the other side, extraneous answers, both failing or one failing ($|2x + 1| = x - 4$, $|x - 6| = 2x$), parameter for the number of solutions ($|x - 3| + k = 5$), compound inequality with a negative coefficient ($-4 < 6 - 2x \le 10$), negative coefficient outside the absolute value ($5 - 2|x + 1| > -3$), range to absolute value ($|t - 71| \le 7$). Range-to-absolute-value is taught with a worked example (outside version) but has no practice question.

| id | difficulty | correct option |
|---|---|---|
| leit1-q1 | hard | $16$ |
| leit1-q2 | hard | $k = 3$ and $c \neq -6$ |
| leit1-q3 | hard | $-11$ |
| leit1-q4 | hard | $27$ |
| leit2-q1 | hard | $\frac{m}{1 - mk}$ |
| leit2-q2 | hard | $\frac{4y + 2}{3 - y}$ |
| leit2-q3 | hard | $-7$ |
| leit2-q4 | hard | $kp < kq$ |
| leit3-q1 | hard | $\frac{14}{3}$ |
| leit3-q2 | hard | $k < 7$ |
| leit3-q3 | hard | $x < -6$ or $x > 0$ |
| leit3-q4 | hard | $-2 < x \le 4$ |

Correct positions: 3, 0, 1, 0, 2, 1, 2, 3, 2, 1, 3, 0 (each position three times).

## Verified by running code
- `npx tsx scripts/act-rebuild/check-tracks.ts math 4`: ok, 20 practice questions, no ✗.
- `npx tsx scripts/check-lesson-math.ts act-act-linear-equations-inequalities`: 8 files, GARBLE 0, DANGLE 0.
- Every 30+ answer re-solved with exact fractions or brute-force integer search in Python (t1q3, t1q4, t2q1, t2q2, t2q3, t3q1-q4).
- grep: no em dashes outside the Part line, no exclamation marks, no gendered pronouns.

## Pilot notes
- `check-tracks.ts` worked as written. Note for authors: a quick `npx tsx -e "import('./file.ts')"` returns the module under `default` (CJS interop), so `m.lessonData` is undefined there; a small script file with `pathToFileURL` imports works (as the gate does).
- `check-lesson-math.ts` takes a bare filename prefix, not a path (a path prefix silently reports "0 files").
- The gate does not check option-length balance, position spread, em dashes or the 2-4 sentence explanation rule; those were checked by hand/script.
