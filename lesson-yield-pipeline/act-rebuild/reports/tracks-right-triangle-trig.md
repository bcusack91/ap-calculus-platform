# Tracks report: right-triangle-trig (Right-Triangle Trigonometry), section math, n = 14

Regular slug `act-right-triangle-trig-act`; twins `act-right-triangle-trig-foundations-act` and `act-right-triangle-trig-thirty-plus-act`. Id prefix `rtt`.

Files:
- src/data/interactive-lessons/act-act-right-triangle-trig-foundations-act-part1.ts
- src/data/interactive-lessons/act-act-right-triangle-trig-foundations-act-part2.ts
- src/data/interactive-lessons/act-act-right-triangle-trig-thirty-plus-act-part1.ts
- src/data/interactive-lessons/act-act-right-triangle-trig-thirty-plus-act-part2.ts
- src/data/interactive-lessons/act-act-right-triangle-trig-thirty-plus-act-part3.ts

Gate: `npx tsx scripts/act-rebuild/check-tracks.ts math 14` → `ok math 14 right-triangle-trig: 20 practice questions`, no ✗. `npx tsx scripts/check-lesson-math.ts act-act-right-triangle-trig` → 8 files, GARBLE 0, DANGLE 0. No em dashes outside the Part lines, no exclamation marks. All numeric answers and distractors recomputed in Python.

## Foundations (2 parts)

| Part | Title | Teaching section | Chars |
|---|---|---|---|
| 1 | Naming the Sides and Finding a Side | rttf1-intro | 2,734 |
| 2 | Finding Angles and Using the Given Formulas | rttf2-intro | 2,542 |

Pool EASY items (13) by part:
- Part 1 (side names, SOH-CAH-TOA, finding a side): tan E from three sides; cos P from three sides; zip line horizontal distance 26 cos 22° (expression); ladder height 15 sin 70° (numeric); leg opposite from adjacent 10 tan 35° (expression); tree height by angle of elevation 40 tan 50° (numeric). Worked examples: tan A in a 6-8-10 triangle; pole height 16 sin 60°; building height 50 tan 35° by elevation.
- Part 2 (angles and printed formulas): angle from opposite and hypotenuse via sin⁻¹; complementary sin S = cos R; sin 37° = cos x°; area with 30° (exact); area with 72° (numeric); law of sines setup equation; law of cosines expression. Worked examples: tan⁻¹(5/9) ≈ 29°; sin 25° = cos 65°; area (1/2)(6)(10) sin 30° = 15; law of sines setup with 50°, 70°, a = 8; law of cosines with 4, 6, 60° giving √28.

Practice questions (all easy):

| Id | Correct option text | Type |
|---|---|---|
| rttf1-q1 | $\frac{28}{53}$ | read sin P from three sides |
| rttf1-q2 | 50 sin 40° | side from hypotenuse, expression |
| rttf1-q3 | 6.9 | adjacent from hypotenuse, numeric (cos) |
| rttf1-q4 | 16 | angle of elevation, tan, numeric |
| rttf2-q1 | 43° | inverse trig (cos⁻¹) for an angle |
| rttf2-q2 | 0.6 | complementary: cos K = sin G |
| rttf2-q3 | $35$ | area with 30°, exact |
| rttf2-q4 | $\sqrt{40^2 + 25^2 - 2(40)(25)\cos 75^\circ}$ | law of cosines expression |

Correct positions: 3, 2, 0, 1, 1, 2, 0, 3.

## 30+ (3 parts)

| Part | Title | Teaching sections (chars) |
|---|---|---|
| 1 | Scaling a Ratio and Hidden Right Triangles | rttt1-scale 1,433; rttt1-hidden 1,448 |
| 2 | Angle Equations and Offset Triangles | rttt2-angles 1,731; rttt2-two 1,657 |
| 3 | The Laws Under Pressure | rttt3-laws 1,764; rttt3-area 1,347 |

Total 30+ teaching text: 9,380 characters.

Pool HARD items (13) by part:
- Part 1: area from cos A and the hypotenuse (scale a ratio); rectangle perimeter from a diagonal; isosceles third side 20 sin 40°. Worked examples: tan B = 8/15 with hypotenuse 51 → area 540; isosceles base 24 sin 35°; rectangle from a diagonal (area and perimeter).
- Part 2: sin(4x)° = cos(x + 15)°; angle of elevation from eye height; statue on a pedestal (difference of two tangents); lighthouse and two boats (difference of distances); sliding ladder (difference of two positions). Worked examples: sin(3x − 10)° = cos(2x + 25)°; elevation from a 30-foot window; two cars on opposite sides of a tower (add distances, with the same-side and up/down variants in a table); sliding-ladder method.
- Part 3: law of cosines largest angle from three sides; law of sines with the third angle and two-letter side names (river); angle from a given area; parallelogram area; isosceles area needing the third angle. Worked examples: buoy at C with AB = 300 (third angle, two-letter names); sides 7, 8, 13 → 120°; isosceles area with 65° base angles; backward area with an obtuse angle (150°); parallelogram rule stated.

Practice questions (all hard):

| Id | Correct option text | Type |
|---|---|---|
| rttt1-q1 | 1,620 | scale sin P = 9/41 to a real leg, then area |
| rttt1-q2 | 60 | scale cos A = 0.6, then perimeter |
| rttt1-q3 | 900 sin 34° cos 34° | rectangle area from a diagonal |
| rttt1-q4 | 30 tan 20° | isosceles base from the height (half angle, half base) |
| rttt2-q1 | 16 | complementary-angle equation |
| rttt2-q2 | 24° | angle of elevation from a raised eye level |
| rttt2-q3 | 98 | elevation and depression from a roof (add heights) |
| rttt2-q4 | 4.1 | sliding ladder, change in the foot's distance |
| rttt3-q1 | 7.9 | law of sines, third angle and two-letter side name |
| rttt3-q2 | 119° | law of cosines, obtuse largest angle |
| rttt3-q3 | 143° | angle from area, obtuse case |
| rttt3-q4 | 101 | isosceles area needing the angle between the equal sides |

Correct positions: 1, 2, 0, 3, 2, 0, 1, 1, 2, 1, 3, 0.

## Notes
- The pool's parallelogram-area hard item is taught (rttt3-area bullet) but has no dedicated practice question; rttt3-q4 practises the closely related "angle must sit between the sides" twist.
- rttt3-q3 (obtuse angle from area) goes one step past the pool's acute version; it is taught in rttt3-area worked example 2.
