# Tracks report: Research Summaries (science 5)

Gate: `npx tsx scripts/act-rebuild/check-tracks.ts science 5` → ok, 20 practice questions, no ✗. Also checked by script: no em dashes outside the Part line, no exclamation marks, correct option never the unique longest.

## Files
- src/data/interactive-lessons/act-act-science-research-summaries-foundations-act-part1.ts
- src/data/interactive-lessons/act-act-science-research-summaries-foundations-act-part2.ts
- src/data/interactive-lessons/act-act-science-research-summaries-thirty-plus-act-part1.ts
- src/data/interactive-lessons/act-act-science-research-summaries-thirty-plus-act-part2.ts
- src/data/interactive-lessons/act-act-science-research-summaries-thirty-plus-act-part3.ts

## Foundations (`act-science-research-summaries-foundations-act`)

### Part 1 of 2 — What Each Experiment Changed (srsf1-teach, 2,749 chars)
Terms from zero (trial, condition, varied, held constant, result); headings = fixed conditions, left column = varied, right column = result; worked example 1 (toy boat: how Experiment 2 differs, one-line map); which experiment answers a question; worked example 2 (boat tables: which results support "bigger sail is faster"); trap = true numbers from the wrong experiment, and the result is never "varied".
Pool easy types covered: how Experiment N differed from Experiment M (pondweed, PLATES Exp 3 vs 2); factor varied in one experiment but fixed in another (RAMP mass); which experiment gives the information (CHALK concentration); which results support a prediction (BEANS light).

| id | difficulty | correct option |
|---|---|---|
| srsf1-q1 | easy | The number of dye drops was varied, and the lamp was held at 10 cm. (1) [how Exp 2 differs] |
| srsf1-q2 | easy | Type of paper (2) [varied in Exp 3, fixed in Exp 1] |
| srsf1-q3 | easy | Experiment 2 only (0) [which experiment answers] |
| srsf1-q4 | easy | Experiment 1: sprouting rose from 4 to 18 as the soil got warmer. (3) [results supporting a prediction] |

### Part 2 of 2 — Comparing Trials and Predicting New Ones (srsf2-teach, 2,401 chars)
Best/worst "of all the trials" = every table, compare the winners (worked example 1, spinning tops; shared trial noted); a new trial between two tested values (worked example 2, fertilizer and grass height, between and halfway); a new trial beyond the table (continue the pattern); trap = wrong neighbors.
Pool easy types covered: overall maximum across tables (pondweed 44, BEANS tallest); overall minimum (PLATES fewest colonies); interpolation, numeric and range (foam 2.5 cm, PLATES 3%, CHALK 25°C, BEANS 15 mL); extrapolation beyond the table (foam 6 cm, TRAYS 5 L/min).

| id | difficulty | correct option |
|---|---|---|
| srsf2-q1 | easy | Experiment 2, band stretched 15 cm (1) [overall maximum] |
| srsf2-q2 | easy | 1 mm hole, water 10 cm deep (0) [overall minimum] |
| srsf2-q3 | easy | between 20 min and 28 min. (2) [interpolation] |
| srsf2-q4 | easy | greater than 8 cm. (3) [extrapolation] |

## 30+ (`act-science-research-summaries-thirty-plus-act`)
Teaching total 10,459 chars (6 sections).

### Part 1 of 3 — What the Experiments Can Prove
- srst1-scope (1,856): coverage (every condition in a claim must be varied; two-part claims need two experiments) and range (a result at one fixed value does not generalize); worked example (rust on nails, "paint protects in salt water", limit = paint tested only at 0% salt); traps = false-about-design choices, true-but-harmless choices, half coverage. Pool hard: TRAYS "grass tested only at 10°".
- srst1-design (1,813): four tests for a comparable follow-up (one change, conditions already used / shared trial, same result, old version included); worked example (iron vs steel nails at the shared 2% salt, 20°C); traps = two changes, fresh baseline, new measurement, no comparison group. Pool hard: salt-water evaporation design.

| id | difficulty | correct option |
|---|---|---|
| srst1-q1 | hard | Species Q was grown at only one nitrate level, 5 mg/L. (3) [limit of a conclusion] |
| srst1-q2 | hard | No; in Experiment 3 the roots rose from 5 to 8 between 10°C and 20°C. (0) [multi-part claim, full coverage] |
| srst1-q3 | hard | 1 cm and 2 cm cubes, each with 1 mL of enzyme at 40°C for 30 min, measuring juice volume (2) [comparable design] |
| srst1-q4 | hard | Unsoaked and 12 h soaked seeds, both watered with 1% salt water at 25°C (1) [trials that isolate a new combination] |

### Part 2 of 3 — Chaining Two Experiments
- srst2-match (1,755): a modified procedure may land exactly on a tested trial in another table; a flat (no-effect) condition can be swapped; worked example (ball sinking in syrup: repeat at 10°C = Exp 3 trial; wider tube irrelevant); traps = unchanged value, scaling a flat variable, wrong row. Pool hard: PLATES Exp 2 at 15°C (90), BEANS Exp 2 at 80 mL (9), RAMP 1,000 g on felt, RAMP Exp 2 at 40 cm.
- srst2-factor (1,534): chains under a stated "same factor" assumption, forward and reverse; worked example (milk curdling, ÷3 per 10°C; forward 2 h, reverse 30°C); traps = differences instead of factors, one link only, miscounted steps, wrong direction. Pool hard: evaporation 16 g, CHALK 10 s, CHALK lump 60 s at 40°C.

| id | difficulty | correct option |
|---|---|---|
| srst2-q1 | hard | 26 mm (1) [modified procedure = existing trial] |
| srst2-q2 | hard | about 2.0 s for every bob mass. (3) [no-effect variable carried over] |
| srst2-q3 | hard | 160 mL (2) [forward factor chain] |
| srst2-q4 | hard | 40°C (0) [reverse factor chain, two halvings] |

### Part 3 of 3 — Predictions Without a Matching Trial
- srst3-bound (1,852): bounding with two walls from two experiments when no factor is given; direction-with-reason questions (reason must cite the experiment that varied the changed condition); worked example (potted plants, film plus high fan, between 12 g and 50 g); traps = one wall only, true reason from the wrong experiment, intuition over data. Pool hard: TRAYS grass at 4 L/min, CHALK Exp 2 at 2.0 mol/L.
- srst3-peak (1,649): peaked data, "more is not better", extend only steady trends, best single change from the shared trial; worked example (tomatoes: 40 g fertilizer = 350 g; only more water helps); traps = doubling, reading half a column, more of a peaked factor. Pool hard: BEANS Exp 2 at 80 mL (9 cm, doubling trap 30 cm); also the pool's medium "single change" item.

| id | difficulty | correct option |
|---|---|---|
| srst3-q1 | hard | between 50 mL and 110 mL. (2) [bounding with two experiments] |
| srst3-q2 | hard | longer, because Experiment 2 shows that a warmer refrigerator lengthens the time. (1) [direction + correct experiment as reason, counterintuitive direction] |
| srst3-q3 | hard | 50 (3) [modified procedure past a peak lands on a tested trial] |
| srst3-q4 | hard | Raising the temperature to 45°C (0) [best single change, both factors peak] |

## Correct-position spread
Foundations: 1, 2, 0, 3, 1, 0, 2, 3. 30+: 3, 0, 2, 1, 1, 3, 2, 0. Each position used 5 times overall.
