# Tracks report: ratios-rates-proportions (Ratios, Rates & Proportions), section math, n = 2

Regular slug `act-ratios-rates-proportions-act`; twins `act-ratios-rates-proportions-foundations-act` and `act-ratios-rates-proportions-thirty-plus-act`. Id prefix `rrp`.

Files:
- src/data/interactive-lessons/act-act-ratios-rates-proportions-foundations-act-part1.ts
- src/data/interactive-lessons/act-act-ratios-rates-proportions-foundations-act-part2.ts
- src/data/interactive-lessons/act-act-ratios-rates-proportions-thirty-plus-act-part1.ts
- src/data/interactive-lessons/act-act-ratios-rates-proportions-thirty-plus-act-part2.ts
- src/data/interactive-lessons/act-act-ratios-rates-proportions-thirty-plus-act-part3.ts

Gate: `npx tsx scripts/act-rebuild/check-tracks.ts math 2` gives `ok math 2 ratios-rates-proportions: 20 practice questions`, no ✗. `npx tsx scripts/check-lesson-math.ts` on both file sets: GARBLE 0, DANGLE 0.

## Foundations (2 parts)

| Part | Title | Teaching section | Chars |
|---|---|---|---|
| 1 | Ratios, Proportions and Unit Rates | rrpf1-intro | 2,688 |
| 2 | Speed, Units, Work and Variation | rrpf2-intro | 2,490 |

Pool EASY item types covered (14 easy items in the pool):
- Part 1: part-to-whole ratio (pool "won to total games"); ratio with one amount given (pool "adults to children 2 : 5"); solving a proportion by cross-multiplying (pool "6/x = 15/35"); recipe proportion (pool "3 cups of rice for 8 servings"); unit rate (pool "miles per gallon"); unit rate then scale up (pool "printer 96 pages in 4 minutes"); map scale (pool "1 inch represents 15 miles"). Worked examples: cats to dogs given dogs; recipe proportion.
- Part 2: distance = rate × time with a minutes-to-hours change (pool "train at 64 mph for 2.5 hours"); unit conversion before dividing (pool "7.5-foot board into 9-inch pieces"); fraction of a job in part of the time (pool "packs the order in 5 hours, fraction in 2"); identical workers via worker-hours (pool "3 pumps in 12 hours"); direct variation (pool "y = 12 when x = 3"); inverse variation (pool "y = 6 when x = 4"); recognizing an inverse-variation equation (pool "which equation shows inverse variation"). Worked examples: runner 6 mph for 40 minutes; rope cut into 4-inch pieces; direct variation finding k.

Practice questions (all easy):

| Id | Correct option text | Type |
|---|---|---|
| rrpf1-q1 | $2 : 5$ | part-to-whole ratio |
| rrpf1-q2 | 18 | ratio with one amount given |
| rrpf1-q3 | 7.00 | unit rate then scale (pens) |
| rrpf1-q4 | 22.5 | map scale (2 cm for 5 km) |
| rrpf2-q1 | 18 | d = rt with 90 minutes |
| rrpf2-q2 | 32 | unit conversion (gallons to 12-ounce glasses) |
| rrpf2-q3 | 35 | direct variation in context |
| rrpf2-q4 | 6 | identical pumps, pump-hours |

Correct positions: 0, 2, 1, 2, 2, 1, 3, 0.

## 30+ (3 parts)

| Part | Title | Teaching sections (chars) |
|---|---|---|
| 1 | Ratio Twists | rrpt1-changing 1,560; rrpt1-linked 1,594 |
| 2 | Rate Chains | rrpt2-units 1,647; rrpt2-speed 1,676 |
| 3 | Work and Variation Twists | rrpt3-work 1,523; rrpt3-variation 1,472 |

Total teaching text: 9,472 characters.

Pool HARD item types covered (13 hard items in the pool):
- Part 1: ratio that changes after one group grows (pool "juniors to seniors 4 : 7 then 2 : 3"); adding one ingredient to change a mixture ratio (pool "acid and water 3 : 5, add water for 1 : 3"); linking two ratios through a shared term (pool "a : b = 3 : 2, b : c = 5 : 4"); scale applied to area (pool "1 cm = 20 m, pond of 6 sq cm"), extended to volume. Worked examples: vinegar added to a 2 : 3 mix (anchor method plus algebra); red/blue/green linked ratios; floor-plan area at 1 inch to 8 feet.
- Part 2: cubic/square unit conversion (pool "patio concrete in cubic yards"); rate expression with letters (pool "w widgets in m minutes, h hours"); speed needed to reach a target average (pool "first half at 30 mph, average 40"); catch-up with a head start (pool "freight train and passenger train"). Worked examples: packing cubes in a bin; printer p pages in m minutes, hours for 3,000 pages; courier needing 80 mph; trains toward each other with a late start.
- Part 3: finding one rate from a combined rate (pool "together 6 hours, faster alone 9"); work in stages (pool "Ana alone 2 hours, then Raj joins"); crew change mid-job in worker-days (pool "8 workers, 4 more join after 5 days"); inverse-square scaling (pool "brightness when distance tripled"); joint variation (pool "z varies directly with x and inversely with y"). Worked examples: hose A then A and B together; joint variation with an inverse square; multiplier shortcut; solving for d inside a square.

Practice questions (all hard):

| Id | Correct option text | Type |
|---|---|---|
| rrpt1-q1 | 24 | ratio changes when one group shrinks |
| rrpt1-q2 | 6 | mixture: remove water to change ratio |
| rrpt1-q3 | 18 | linked ratios with a difference clue |
| rrpt1-q4 | 1,080 | scale model, volume (cubed factor) |
| rrpt2-q1 | 972 | square-unit conversion (tiles on a wall) |
| rrpt2-q2 | $\frac{500gd}{m}$ | rate chain with letters and a price |
| rrpt2-q3 | 24 | speed needed for a target average |
| rrpt2-q4 | 12:20 p.m. | catch-up with a head start, clock time |
| rrpt3-q1 | 12 | inlet against drain (subtracting rates) |
| rrpt3-q2 | 9 | crew change mid-job (roofer-days) |
| rrpt3-q3 | 6 | inverse square, solve for distance |
| rrpt3-q4 | $\frac{4}{3}$ | joint variation, multiplier shortcut |

Correct positions: 2, 1, 0, 3, 0, 3, 1, 2, 0, 1, 2, 1.

## Notes
- The pool hard type "work in stages" (Ana then Raj) and "find the slower worker from the combined time" are taught with worked examples in rrpt3-work but are practiced through the related drain and crew-change items rather than a same-shape question.
- Foundations part 1 teaches unit rates (miles per gallon, printer) which the regular lesson and pool place in part 2, because they are the most basic easy types.
