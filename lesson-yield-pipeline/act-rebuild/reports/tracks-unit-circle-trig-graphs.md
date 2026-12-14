# Tracks report: Unit Circle, Trig Graphs & Identities (math 15, prefix `uct`)

Gate: `npx tsx scripts/act-rebuild/check-tracks.ts math 15` gives ok, 20 practice questions, no ✗. `npx tsx scripts/check-lesson-math.ts act-act-unit-circle-trig-graphs-` (8 files: regular lesson and both twins) gives GARBLE 0, DANGLE 0. Every answer was re-derived by hand, including the distractors and the identity items, which were spot-checked at 30° or 60°.

## Files
- src/data/interactive-lessons/act-act-unit-circle-trig-graphs-foundations-act-part1.ts
- src/data/interactive-lessons/act-act-unit-circle-trig-graphs-foundations-act-part2.ts
- src/data/interactive-lessons/act-act-unit-circle-trig-graphs-thirty-plus-act-part1.ts
- src/data/interactive-lessons/act-act-unit-circle-trig-graphs-thirty-plus-act-part2.ts
- src/data/interactive-lessons/act-act-unit-circle-trig-graphs-thirty-plus-act-part3.ts

## Pool item types
Easy (11): degrees to radians (105°); radians to degrees (5π/9); cos θ from a unit-circle point; reference angle (250°); sec θ from cos θ; 1 − cos²θ equivalent; tan θ from sin θ in Quadrant I; period of 3cos(5x) + 2; minimum of a sinusoid with negative A; period of a buoy model; range of 2cos x − 7.
Hard (12): all solutions of 2 sin x + 1 = 0 on [0, 2π); which expression must be negative in Quadrant II; quadrant of 4 radians; cos x from tan x = k; sin²θ/(1 − cos θ) simplification; sec θ from sin θ with a tan θ > 0 condition; sin θ for a terminal side on y = −2x; Ferris wheel model boarding at the bottom; spring model starting on the midline moving down; number of maxima of 3 sin(4x) on [0, 2π]; tide depth at an in-between time.

## Foundations (`act-unit-circle-trig-graphs-foundations-act`)

### Part 1 of 2: Angles, Radians and the Unit Circle (uctf1-intro, 2,440 chars)
Covers pool easy types: degrees to radians; radians to degrees; a trig value from a unit-circle point; reference angles.
Worked examples: 120° to radians; 3π/4 to degrees; sin θ from the point (0.8, −0.6); the reference angle of 300°.

| id | difficulty | correct option |
|---|---|---|
| uctf1-q1 | easy | $\frac{7\pi}{6}$ (210° in radians) |
| uctf1-q2 | easy | 144° (4π/5 in degrees) |
| uctf1-q3 | easy | $0.96$ (sin θ from (−0.28, 0.96)) |
| uctf1-q4 | easy | 50° (reference angle of 130°) |

### Part 2 of 2: Trig Values, Identities and Wave Graphs (uctf2-intro, 2,489 chars)
Covers pool easy types: one value from another in Quadrant I (SOH CAH TOA); reciprocal functions; the Pythagorean identity and its rearranged forms; period, maximum, minimum and range of a sinusoid; the period of a model in context.
Worked examples: tan θ from sin θ = 5/13; period and range of 5cos(2x) + 1.

| id | difficulty | correct option |
|---|---|---|
| uctf2-q1 | easy | $\frac{15}{8}$ (tan θ from cos θ = 8/17) |
| uctf2-q2 | easy | $4$ (4sin²θ + 4cos²θ) |
| uctf2-q3 | easy | $6$ (period of a carousel-horse model, seconds) |
| uctf2-q4 | easy | $-5 \le y \le 3$ (range of 4cos x − 1) |

## 30+ (`act-unit-circle-trig-graphs-thirty-plus-act`)

Teaching text total: 9,009 chars.

### Part 1 of 3: Solving on an Interval and Quadrant Logic
- uctt1-solve (1,528 chars): every solution on an interval (sign, reference angle, every matching quadrant), squared equations with ± roots. Worked example: 2cos x + √3 = 0 on [0, 2π), with three named traps. Pool types: solving 2 sin x + 1 = 0.
- uctt1-quadrants (1,585 chars): locating radian angles with no π against 1.57 / 3.14 / 4.71 / 6.28; signs of products, sums and differences; two conditions that pin a quadrant. Worked example: which expression must be negative in Quadrant III, with the difference-of-negatives trap. Pool types: quadrant of 4 radians; which expression must be negative.

| id | difficulty | correct option |
|---|---|---|
| uctt1-q1 | hard | $\frac{3\pi}{4}$ and $\frac{5\pi}{4}$ (√2 cos x + 1 = 0) |
| uctt1-q2 | hard | 60°, 120°, 240° and 300° (4sin²x = 3) |
| uctt1-q3 | hard | $\sin\theta < 0$ and $\cos\theta > 0$ (θ = 5.5 radians) |
| uctt1-q4 | hard | $\frac{4\pi}{3}$ (sin θ cos θ > 0 and sin θ + cos θ < 0) |

### Part 2 of 3: One Value from Another, and Identity Algebra
- uctt2-values (1,603 chars): two sign conditions fix the quadrant; a terminal side on a line; a value given as a letter. Worked example: csc θ from tan θ = 7/24 with cos θ < 0, plus short worked line (y = 3x, Quadrant III) and letter (sin x = a) cases. Pool types: sec θ with a tan θ > 0 condition; terminal side on y = −2x; cos x from tan x = k.
- uctt2-identities (1,505 chars): four simplifying moves (sines and cosines, Pythagorean forms, factoring differences of squares, common denominators), plug-in check at 60°. Worked example: sec θ − cos θ = sin θ tan θ. Pool types: sin²θ/(1 − cos θ) simplification.

| id | difficulty | correct option |
|---|---|---|
| uctt2-q1 | hard | $-\frac{13}{12}$ (csc θ from cos θ = 5/13, cot θ < 0) |
| uctt2-q2 | hard | $\frac{3}{5}$ (cos θ on 4x + 3y = 0, Quadrant IV) |
| uctt2-q3 | hard | $\sec\theta - 1$ (tan²θ/(sec θ + 1)) |
| uctt2-q4 | hard | $\sec\theta$ (cos θ/(1 − sin θ) − tan θ) |

### Part 3 of 3: Building and Reading Sinusoidal Models
- uctt3-build (1,346 chars): choosing ±sin or ±cos from the state at t = 0, horizontal shift to a later maximum. Worked example: Ferris wheel boarding at the bottom, −20cos(πt/6) + 23. Pool types: Ferris wheel model; spring model starting on the midline.
- uctt3-read (1,442 chars): values between landmarks (no straight-line guesses), counting waves, peaks and solutions, endpoint maxima. Worked examples: time a buoy spends above 11.5 feet; number of solutions of 2 sin(3x) = 1. Pool types: tide depth at an in-between time; number of maxima on an interval.

| id | difficulty | correct option |
|---|---|---|
| uctt3-q1 | hard | $10\sin\left(\frac{2\pi}{5}t\right) + 22$ (windmill tip, midline rising) |
| uctt3-q2 | hard | $4\cos\left(\frac{\pi}{6}(t - 3)\right) + 10$ (harbor depth, high at 3:00 a.m.) |
| uctt3-q3 | hard | 74°F (server room at 6:00 p.m.) |
| uctt3-q4 | hard | 3 (maxima of 5cos(4x) + 1 on [0, π]) |

## Correct-position spread
Position 0: 5, position 1: 5, position 2: 5, position 3: 5.

## Notes
- Foundations practice covers 8 of the 11 easy item types directly; reciprocals (sec from cos), the minimum value and the period of a plain equation are taught with worked examples but not drilled (uctf2-q1 has a secant distractor; uctf2-q3 drills the period formula in a model).
- The 30+ letter-value type (tan x = k) is taught with a worked case in uctt2-values but has no practice question of its own (two questions per section).
