# Tracks report: Angles, Triangles & Polygons (math 12, prefix `atp`)

Gate: `npx tsx scripts/act-rebuild/check-tracks.ts math 12` → ok, 20 practice questions, no ✗. `scripts/check-lesson-math.ts` on both twins: GARBLE 0, DANGLE 0. No em dashes outside the Part lines, no exclamation marks (scripted check). Every answer and every distractor was re-derived by hand.

## Files
- src/data/interactive-lessons/act-act-angles-triangles-polygons-foundations-act-part1.ts
- src/data/interactive-lessons/act-act-angles-triangles-polygons-foundations-act-part2.ts
- src/data/interactive-lessons/act-act-angles-triangles-polygons-thirty-plus-act-part1.ts
- src/data/interactive-lessons/act-act-angles-triangles-polygons-thirty-plus-act-part2.ts
- src/data/interactive-lessons/act-act-angles-triangles-polygons-thirty-plus-act-part3.ts

## Foundations (`act-angles-triangles-polygons-foundations-act`)

### Part 1 of 2: Angles (atpf1-angles, 2,319 chars)
Covers these pool easy types: supplementary angles with a given difference; alternate interior angles set equal to solve for x; the triangle angle sum; angles in a ratio; the polygon interior-angle sum (pentagon item); neighboring angles of a parallelogram.
Worked examples: supplementary angles 20° apart (larger = 100°); alternate interior angles (3x + 10) and (x + 50), x = 20; a 1 : 2 : 3 ratio shown step by step. Trap: stopping at x.

| id | difficulty | correct option |
|---|---|---|
| atpf1-q1 | easy | 75° (smaller of two supplementary angles 30° apart) |
| atpf1-q2 | easy | 18 (alternate interior angles, solve for x) |
| atpf1-q3 | easy | 80° (largest angle, ratio 2 : 3 : 4) |
| atpf1-q4 | easy | 720° (hexagon interior sum) |

### Part 2 of 2: Side Lengths (atpf2-sides, 2,431 chars)
Covers these pool easy types: the triangle inequality (which third side is possible); Pythagorean hypotenuse from two legs; Pythagorean leg from the hypotenuse (wire/pole item); 45°-45°-90° hypotenuse from a leg; 30°-60°-90° sides from the hypotenuse; similar triangles with shadows.
Worked examples: legs 6 and 8 give 10; hypotenuse 13 and leg 5 give 12; stick and flagpole shadows (24 ft). Trap: adding squares when the hypotenuse is given.

| id | difficulty | correct option |
|---|---|---|
| atpf2-q1 | easy | 13 (third side between 6 and 16) |
| atpf2-q2 | easy | $30$ (TV height from 50 diagonal, 40 width) |
| atpf2-q3 | easy | $16$ (30-60-90 hypotenuse from short leg 8) |
| atpf2-q4 | easy | 18 (barn height from shadows) |

Correct positions over the 8: 2, 1, 3, 1, 2, 0, 3, 0.

## 30+ (`act-angles-triangles-polygons-thirty-plus-act`)
Teaching total: 9,912 chars (1,971 + 1,583 + 1,712 + 1,354 + 1,698 + 1,594).

### Part 1 of 3: Angle Chasing with Parallels and Isosceles Triangles
- atpt1-parallels (1,971): the bent path between parallel lines (pool hard "angle APB between lines m and n"); a parallel line through a triangle's vertex (pool hard "line k through Y parallel to XZ"), plus the isosceles twist that turns the two copied angles into an equation.
- atpt1-isosceles (1,583): the two-case isosceles analysis (pool hard "could NOT be another angle"); chains of isosceles triangles with an exterior angle (extends the pool's isosceles/exterior-angle items to the hard level).

| id | difficulty | correct option |
|---|---|---|
| atpt1-q1 | hard | 50° (bent path, solve for x then the angle at n) |
| atpt1-q2 | hard | 88° (parallel through vertex, isosceles, solve for x) |
| atpt1-q3 | hard | 75° or 120° (both isosceles cases) |
| atpt1-q4 | hard | 96° (QS = PS = PR chain) |

### Part 2 of 3: Right-Triangle Chains
- atpt2-special (1,712): equilateral altitude as the long leg (pool hard "altitude 9, perimeter"); splitting a 30°/45°/60° triangle with an altitude (pool hard "angles 45° and 30°, BD = 6, find AC").
- atpt2-variables (1,354): a side described by another side, x^2 terms cancel (pool hard "shorter leg 8, hypotenuse 2 more than longer leg"); same length, new position: ladder and pulley-rope versions (pool hard "25-foot ladder slides 4 feet").

| id | difficulty | correct option |
|---|---|---|
| atpt2-q1 | hard | $10\sqrt{3}$ (equilateral side from altitude 15) |
| atpt2-q2 | hard | $9 + 3\sqrt{3}$ (45° and 60° split, QS = 9) |
| atpt2-q3 | hard | $20$ (brace 4 longer than width, height 12) |
| atpt2-q4 | hard | 51 (boat pulled in over a 16-ft pulley, 65 ft to 20 ft of rope) |

### Part 3 of 3: Similar Triangles and Polygon Angles
- atpt3-similar (1,698): the unknown is part of a side, small side over whole side (pool hard "DB = 6, DE = 8, BC = 12, find AD"); light, person and shadow (pool hard "6-foot person, 15-foot lamppost").
- atpt3-polygons (1,594): angles cut off by a diagonal in a regular polygon (pool hard "regular hexagon, angle BAC"); rectangle diagonals make isosceles triangles (pool hard "angle AEB = 124°, find EAD").

| id | difficulty | correct option |
|---|---|---|
| atpt3-q1 | hard | 15 (PQ, whole side, from SQ = 6, ST = 12, QR = 20) |
| atpt3-q2 | hard | 26 (child's distance when the shadow tip is 36 ft out) |
| atpt3-q3 | hard | 126° (regular decagon, angle ACD) |
| atpt3-q4 | hard | 30° (rectangle, AEB = 3x and AED = x + 20) |

Correct positions over the 12: 1, 2, 3, 1, 2, 0, 3, 2, 1, 2, 1, 0.

## Notes
- All 11 pool hard types and all 12 pool easy types are taught with an example. With 4 questions per Foundations part, three easy types are taught but not drilled on their own: the parallelogram neighbor-angle item, the 45°-45°-90° hypotenuse (the 30°-60°-90° pattern is drilled instead), and the plain triangle angle sum (used inside the ratio question).
- atpt2-q4 moves the pool's ladder item into a pulley-rope setting (taught as the "Variant" in atpt2-variables), to avoid reusing the only small two-triple hypotenuse (25) the pool already uses.
