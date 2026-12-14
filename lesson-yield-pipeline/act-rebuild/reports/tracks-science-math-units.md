# Tracks report: Science Math & Units (science 9)

Gate: `npx tsx scripts/act-rebuild/check-tracks.ts science 9` → ok, 20 practice questions, no ✗. Also checked: no em or en dashes outside the Part line, no exclamation marks, correct option never the unique longest, all arithmetic re-checked by hand (mental-math friendly, no calculator needed).

## Files
- src/data/interactive-lessons/act-act-science-math-units-foundations-act-part1.ts
- src/data/interactive-lessons/act-act-science-math-units-foundations-act-part2.ts
- src/data/interactive-lessons/act-act-science-math-units-thirty-plus-act-part1.ts
- src/data/interactive-lessons/act-act-science-math-units-thirty-plus-act-part2.ts
- src/data/interactive-lessons/act-act-science-math-units-thirty-plus-act-part3.ts

## Foundations (`act-science-math-units-foundations-act`)

### Part 1 of 2 — Units, Powers of Ten and Easy Estimates (smuf1-teach, 2,555 chars)
What a unit is; kilo/centi/milli; time (60 s, 60 min); big-to-small multiply, small-to-big divide (worked example 1: 2.5 L to mL; worked example 2: 2 h to 120 min for a table look-up); scientific notation, exponent first (2 × 10⁵ vs 9 × 10⁴); estimating by rounding (worked example 3: four masses near 30 g); average (12, 15, 18 s); trap = converting the wrong way.
Pool easy types covered: kg to g conversion (rock sample B), minutes to hours table look-up (yeast at 90 min), comparing values in scientific notation (closest planet), estimating a total by rounding (five copper samples), plus mean (bounce height) taught here.

| id | difficulty | correct option |
|---|---|---|
| smuf1-q1 | easy | 45 cm (2) [m to cm] |
| smuf1-q2 | easy | Cluster D (3) [sci notation, largest] |
| smuf1-q3 | easy | 8 (0) [mean of five counts] |
| smuf1-q4 | easy | 1,000 L (1) [estimate product by rounding] |

### Part 2 of 2 — Percents, Rates and Formulas (smuf2-teach, 2,304 chars)
Percent = part ÷ whole (worked example 1: 10 g sand in 40 g); percent change divides by the old value (worked example 2: 20 to 25 cm); "per 100 mL" scaling (6 g per 100 mL, 300 mL); rate = change ÷ time (worked example 3: tank 15 L to 35 L in 4 min) and slope of a line through the origin; formula substitution, side-by-side letters multiply (worked example 4: D = m/V); trap = dividing by the wrong number, not subtracting first.
Pool easy types covered: percent of a whole (clay), percent increase (balloon), per-100 mL scaling (tea sugar), rate from a table (tank), formula substitution (W = Fd), slope from a graph through (0, 0) (toy cart).

| id | difficulty | correct option |
|---|---|---|
| smuf2-q1 | easy | 20% (1) [percent of whole] |
| smuf2-q2 | easy | 50% (2) [percent increase] |
| smuf2-q3 | easy | 4 °C/min (1) [rate from table, nonzero start] |
| smuf2-q4 | easy | 70 N (3) [formula W = mg] |

## 30+ (`act-science-math-units-thirty-plus-act`)

Teaching text total: 9,316 chars (1,606 + 1,394 + 1,483 + 1,567 + 1,650 + 1,616).

### Part 1 of 3 — Powers of Ten and Chained Conversions
- smut1-ratios (1,606 chars): sci-notation ratios with a front ratio below 1 and negative exponents; prefixes as powers of ten including nano and micro; worked example: pollen grain vs a 40 nm particle (625 times); traps 6,250 and 0.0016.
- smut1-chains (1,394 chars): two-unit rates converted top and bottom; factor-of-1 chains; squared and cubed units; worked example: 0.4 mg/min to 0.576 g per day; rates used backward (2 L at 40 mL/min); trap = converting only one unit, not cubing the factor.
Pool hard types covered: ratio in scientific notation with negative exponents (sand/dust grain), nm to m conversion to match a table (laser color), compound rate conversion (mL/s to L in an hour).

| id | difficulty | correct option |
|---|---|---|
| smut1-q1 | hard | 400 (2) [ratio, front ratio 0.4, negative exponents] |
| smut1-q2 | hard | Particles B and D only (0) [μm to m, compare with table] |
| smut1-q3 | hard | 2 h (2) [L to mL, min to h, rate used backward] |
| smut1-q4 | hard | 1,030 kg/m³ (1) [g/cm³ to kg/m³, cubed unit] |

### Part 2 of 3 — Percents and Rates with a Twist
- smut2-wholes (1,483 chars): mixture whole = every component; start of the interval; number change vs percent change; worked example: three bird species, greatest percent decrease is the smallest drop in number; trap = biggest count, percentage points vs percent change.
- smut2-averages (1,567 chars): rates from counts with unequal groups; Yes/No claim method (reason must be true and relevant); sum = mean × n; combining groups total ÷ total; worked example: fourth trial to bring the mean to 15 s (18 s) with shortcut; traps 15 s, 16 s, 3 s.
Pool hard types covered: percent of a mixture whose whole is part + rest (salt solutions), number vs percent increase (deer/fox), Yes/No claim on a rate from counts (germination), missing value from an average (tablet trial 4).

| id | difficulty | correct option |
|---|---|---|
| smut2-q1 | hard | Blend 2 (1) [percent of mixture, whole = part + rest] |
| smut2-q2 | hard | Species 3 (2) [greatest percent decrease vs biggest drop] |
| smut2-q3 | hard | No, because Trap C caught 13 moths per night (3) [Yes/No rate claim] |
| smut2-q4 | hard | 20 cm (0) [missing value from average] |

### Part 3 of 3 — Slopes and Formulas Under Pressure
- smut3-slopes (1,650 chars): average rate over pieces = total ÷ total; worked example: drone 220 m in 50 s = 4.4 m/s vs mean of segment speeds 6; comparing slopes through the origin; swapped axes (volume vs mass, steeper = less dense); trap = averaging unequal pieces, bigger coordinates read as steeper.
- smut3-formulas (1,616 chars): scaling by factors (first power, squared, denominator); worked example: E = I/d², twice the intensity at three times the distance = 2/9; solving for another letter with friendly decimal division and a kHz conversion (v = fλ, 0.68 m); trap = ranking table rows by the largest input.
Pool hard types covered: piecewise average speed (runner), slope comparison of density lines (liquids X and Y), formula scaling with a squared letter (KE), formula with a table and division by decimals (lamp intensity).

| id | difficulty | correct option |
|---|---|---|
| smut3-q1 | hard | 2.5 mm/h (0) [piecewise average rate] |
| smut3-q2 | hard | Metal P is denser, and Q's line is steeper. (1) [slope comparison, swapped axes] |
| smut3-q3 | hard | 4 times as great (2) [F = mv²/r scaling] |
| smut3-q4 | hard | 2, 1, 4, 3 (3) [R = V/I from table, ranking] |

## Correct-position spread
Foundations: 0 ×1, 1 ×3, 2 ×2, 3 ×2. 30+: 0 ×3, 1 ×3, 2 ×4, 3 ×2.

## Notes / unsure
- Foundations has 11 easy item types for 8 practice questions. Mean, per-100 mL scaling and graph slope are taught with worked steps but get no dedicated Foundations practice question (time-unit look-up is taught via worked example 2).
- smut2-q1 (fertilizer blends) and smut3-q3 (F = mv²/r) follow the pool's hard item types closely in structure, with new context and numbers; smut3-q2 deliberately uses swapped axes (volume on y) so it differs from the pool's "between the lines" density item.
