# Tracks report: circles-area-volume (Circles, Area & Volume), section math, n = 13

Regular slug `act-circles-area-volume-act`; twins `act-circles-area-volume-foundations-act` and `act-circles-area-volume-thirty-plus-act`. Id prefix `cav`.

Files:
- src/data/interactive-lessons/act-act-circles-area-volume-foundations-act-part1.ts
- src/data/interactive-lessons/act-act-circles-area-volume-foundations-act-part2.ts
- src/data/interactive-lessons/act-act-circles-area-volume-thirty-plus-act-part1.ts
- src/data/interactive-lessons/act-act-circles-area-volume-thirty-plus-act-part2.ts
- src/data/interactive-lessons/act-act-circles-area-volume-thirty-plus-act-part3.ts

Gate: `npx tsx scripts/act-rebuild/check-tracks.ts math 13` gives `ok math 13 circles-area-volume: 20 practice questions`, no ✗. `npx tsx scripts/check-lesson-math.ts act-act-circles-area-volume` gives 8 files, GARBLE 0, DANGLE 0. No em dashes outside the Part lines, no exclamation marks.

## Foundations (2 parts)

| Part | Title | Teaching section | Chars |
|---|---|---|---|
| 1 | Perimeter and Area of Flat Shapes | cavf1-intro | 2,422 |
| 2 | Circle Angles, Circle Equations and Solids | cavf2-intro | 2,429 |

Pool EASY items (12) by part:
- Part 1 (flat shapes and circle measurement, 7 items): rectangle perimeter to area (banner); trapezoid area; triangle area with a slanted-side distractor; square perimeter to area; circumference to area (fountain); wheel distance from diameter; circle area from diameter (tabletop). Worked examples: rectangle perimeter 30, width 6 to area 54; circumference $16\pi$ to area $64\pi$ (plus the wheel-turn line and a triangle mini-example). Trap: diameter used as radius.
- Part 2 (5 items): inscribed angle from central angle; center and radius from standard form; box volume; cylinder volume; cube surface area. Worked examples: center/radius of $(x - 3)^2 + (y + 5)^2 = 49$; cylinder r = 2, h = 5; plus cube and box surface-area mini-examples. Trap: volume vs surface area.

Practice questions (all easy):

| Id | Correct option text | Type |
|---|---|---|
| cavf1-q1 | 96 | rectangle perimeter to area |
| cavf1-q2 | 48 | triangle area, slanted sides given |
| cavf1-q3 | 72 | trapezoid area |
| cavf1-q4 | $25\pi$ | circle area from diameter |
| cavf2-q1 | 70° | inscribed angle from central angle |
| cavf2-q2 | Center $(-2, 7)$, radius $6$ | circle equation center and radius |
| cavf2-q3 | $100\pi$ | cylinder volume |
| cavf2-q4 | 72 | box volume (surface-area distractor) |

Correct positions: 1, 2, 0, 1, 0, 3, 3, 2.

## 30+ (3 parts)

| Part | Title | Teaching sections (chars) |
|---|---|---|
| 1 | Composite Figures and Polygons in Circles | cavt1-composite 1,716; cavt1-inscribed 1,422 |
| 2 | Tangents, Segments and Circle Equations | cavt2-tangent 1,614; cavt2-equations 1,478 |
| 3 | Scaling Solids and Matching Volumes | cavt3-similar 1,381; cavt3-matching 1,366 |

Total teaching text: 8,977 characters.

Pool HARD items (12), one practice question per type:
- Part 1: L-shaped notch perimeter (invariance); walkway width from walkway area (reverse border); right triangle inscribed with a diameter side (Thales); square inscribed in a circle. Worked examples: middle slot in a 30-by-18 rectangle (perimeter 108); 10-by-6 garden plus path = 140 (width 2, backsolve); diameter 13, AB = 5 triangle area 30; circumference $20\pi$ to inscribed-square area 200.
- Part 2: tangent and nearest point; segment area (sector minus triangle); diameter from general form by completing the square; unknown constant $k$ from a given radius. Worked examples: r = 5, PT = 12, nearest 8; 90° segment, r = 10, $25\pi - 50$; $c$ from diameter 12 ($c = -10$); circumference of $3x^2 + 3y^2 + 18x - 12y - 9 = 0$ (leading-coefficient twist).
- Part 3: similar boxes volume from length ratio; paint (area) on a scaled model; cone poured into a cylinder; cylinder with $3r$ and $h/3$ (unequal scaling). Worked examples: jars 16 and 54 oz, label 20 to 45; radius tripled, height halved (×4.5) plus percent factors; cone funnel poured into a cylinder (7.5).

Practice questions (all hard):

| Id | Correct option text | Type |
|---|---|---|
| cavt1-q1 | 74 | slot cut from the middle of an edge (perimeter twist on the notch item) |
| cavt1-q2 | 2 | frame width when frame area equals painting area |
| cavt1-q3 | 120 | Thales triangle area from radius and one leg |
| cavt1-q4 | 144 | inscribed square area from circle area $72\pi$ |
| cavt2-q1 | 50 | tangent, farthest point on the circle |
| cavt2-q2 | $6\pi - 9\sqrt{3}$ | 60° segment area |
| cavt2-q3 | $25\pi$ | circle area from $2x^2 + 2y^2 - 8x + 12y - 24 = 0$ |
| cavt2-q4 | $24$ | unknown $k$ from a given diameter |
| cavt3-q1 | 135 | similar vases: area ratio to volume |
| cavt3-q2 | 80 | similar figurines: weight (volume) ratio to glaze (area) |
| cavt3-q3 | It increases by 12.5% | cone, radius +50%, height −50% |
| cavt3-q4 | 18 | sphere melted into a cylinder |

Correct positions: 3, 0, 1, 2, 3, 0, 2, 1, 2, 2, 0, 1.
