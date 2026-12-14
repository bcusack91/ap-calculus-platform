# Tracks report: Trends, Interpolation & Extrapolation (science 2)

Gate: `npx tsx scripts/act-rebuild/check-tracks.ts science 2` → `ok science 2 science-trends-predictions: 20 practice questions` (no ✗).
Also checked by script: no em dashes outside the Part lines, no exclamation marks, correct option never strictly the longest (ties in strf2-q2 and strt1-q4), explanations 3-4 sentences. All arithmetic is mental-math friendly (no calculator on ACT Science); every practice question carries its own table or fully described graph.

## Files
- src/data/interactive-lessons/act-act-science-trends-predictions-foundations-act-part1.ts
- src/data/interactive-lessons/act-act-science-trends-predictions-foundations-act-part2.ts
- src/data/interactive-lessons/act-act-science-trends-predictions-thirty-plus-act-part1.ts
- src/data/interactive-lessons/act-act-science-trends-predictions-thirty-plus-act-part2.ts
- src/data/interactive-lessons/act-act-science-trends-predictions-thirty-plus-act-part3.ts

## Foundations (`act-science-trends-predictions-foundations-act`)

| Part | Title | Teaching text |
|---|---|---|
| 1 | Which Way the Data Go | strf1-direction 2,553 |
| 2 | Estimating Values Nobody Measured | strf2-estimate 2,423 |

Part 1 covers pool easy types: steady decrease from a table (boiling point vs altitude), decreases only (light vs distance), remains constant / no relationship (marbles), direct trend from a described scatterplot (leaf area), matching a table to a straight-line graph (toy train) and to a bar graph (tomato fertilizer). Worked examples: sugar cube dissolving vs temperature (arrow method), shoe-sole grip bar graph. Trap: x listed largest to smallest.
Part 2 covers: halfway interpolation (spring 250 g), interpolation as a range (crickets 35°C), new trial between tested values (ramp 25°, voltage 10 V), extrapolation by constant difference from a table or extended line (ice Day 6, rock temperature 600 m), extrapolation by halving (tinted sheets). Worked examples: water pressure at 15 m (halfway), pond depth on Day 6 (constant difference); halving pattern shown. Trap: copying a neighbor, stopping one step short.

| Id | Diff | Correct option |
|---|---|---|
| strf1-q1 | easy | decreases only (1) |
| strf1-q2 | easy | stays the same (3) |
| strf1-q3 | easy | Higher stations tended to be colder (0) |
| strf1-q4 | easy | A straight line that rises from 0 cm to 16 cm (2) |
| strf2-q1 | easy | 340 m/s (1) |
| strf2-q2 | easy | between 1.4 V and 2.0 V (3) |
| strf2-q3 | easy | 70°C (0) |
| strf2-q4 | easy | 4 cm (2) |

## 30+ (`act-science-trends-predictions-thirty-plus-act`)

| Part | Title | Teaching sections |
|---|---|---|
| 1 | Multi-Column Trends and Rates | strt1-columns 1,559; strt1-rates 1,610 |
| 2 | Hard Interpolation and Extrapolation | strt2-limits 1,671; strt2-uneven 1,517 |
| 3 | Hard New Trials and Graph Matching | strt3-trials 1,766; strt3-graphs 1,478 |

Total teaching text: 9,601.

Part 1 covers pool hard types: "all/every" claims across several columns (seeds in three soils), peak shift between two conditions (photosynthesis at two CO₂ levels), derived difference column (lake summer minus winter), reversed table with rate words and uneven x-steps (algae nutrient). Worked examples: two species vs salinity (peak shift + an "every" claim that fails on a near-tie row), oxygen vs light listed in reverse with doubling x-steps; Tank A minus Tank B for derived columns.
Part 2 covers: threshold of a halving/doubling pattern (radioactive mass below 1 mg), physical limits on extrapolation (seeds sprouted capped at 100%; here a warming drink capped at room temperature), per-unit rate with unevenly spaced x (soil temperature at 40 cm), working backward on a peaked curve where the value occurs twice (bacteria growth 16 units). Worked examples: duckweed doubling past 300 m², hot-spring temperature at 32 m, enzyme activity 35 at pH 5.25 and 7.25.
Part 3 covers: new trial changing a variable from another series (string length and tension), zero crossing / "no change" (potato slices), two lines and whether/where they cross (two insect species), curve shape with unevenly spaced x (gas pressure and volume). Worked examples: electromagnet coils and current, distance with doubling time steps (straight line), two algae ponds crossing between Weeks 4 and 5.

| Id | Diff | Correct option |
|---|---|---|
| strt1-q1 | hard | Yield rose with nitrogen for Varieties A and C only (0) |
| strt1-q2 | hard | a lower temperature, and that activity was higher (2) |
| strt1-q3 | hard | decreases slowly at first, then quickly (3) |
| strt1-q4 | hard | increases, then decreases (1) |
| strt2-q1 | hard | between 36 and 42 h (2) |
| strt2-q2 | hard | between 20°C and 22°C (0) |
| strt2-q3 | hard | 120 m (1) |
| strt2-q4 | hard | About 25°C and about 45°C (3) |
| strt3-q1 | hard | greater than 151 cm (3) |
| strt3-q2 | hard | 3.2 µg/mL (1) |
| strt3-q3 | hard | Hot line falls, cold line rises, and they never cross (0) |
| strt3-q4 | hard | A curve that rises steeply at first, then flattens (2) |

Correct positions: Foundations 0/1/2/3 twice each; 30+ 0/1/2/3 three times each.

## Notes
- strt3-q3 is a twist on the pool's two-lines item: the correct graph has the lines converging without crossing (both cubes approach the 50°C bath). The worked example teaches the crossing case and states that a rising and a falling line need not cross.
- strt3-q2 asks for a specific interpolated zero (3.2) rather than the pool's range format, so it is a step harder than the pool item.
