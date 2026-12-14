# Tracks report: statistics-data (Statistics & Data), section math, n = 16

Regular slug `act-statistics-data-act`; twins `act-statistics-data-foundations-act` and `act-statistics-data-thirty-plus-act`. Id prefix `std`.

Files:
- src/data/interactive-lessons/act-act-statistics-data-foundations-act-part1.ts
- src/data/interactive-lessons/act-act-statistics-data-foundations-act-part2.ts
- src/data/interactive-lessons/act-act-statistics-data-thirty-plus-act-part1.ts
- src/data/interactive-lessons/act-act-statistics-data-thirty-plus-act-part2.ts
- src/data/interactive-lessons/act-act-statistics-data-thirty-plus-act-part3.ts

Gate: `npx tsx scripts/act-rebuild/check-tracks.ts math 16` → `ok math 16 statistics-data: 20 practice questions`, no ✗. `npx tsx scripts/check-lesson-math.ts act-act-statistics-data` → 8 files, GARBLE 0, DANGLE 0. No em dashes outside the Part lines, no exclamation marks.

## Foundations (2 parts)

| Part | Title | Teaching section | Chars |
|---|---|---|---|
| 1 | Mean, Median, Mode and Range | stdf1-intro | 2,323 |
| 2 | Graphs, Box Plots and Scatterplots | stdf2-intro | 2,468 |

Pool EASY items (12) by part:
- Part 1 (6 types): mean of a list; range of a list; modes (including a tie) and median of an unsorted odd list; mode from a frequency table; count of values in a dot plot; range from a stem-and-leaf plot. Worked examples: mean of 4, 7, 2, 5, 7; median of an unsorted even list (with the unsorted-middle trap); mode from a frequency table.
- Part 2 (6 types): bar graph difference; line graph largest increase; circle graph percent to count; box plot IQR; scatterplot association (direction and strength); line-of-best-fit prediction. Worked examples: line graph largest rise; circle graph 30% of 300; best-fit prediction.

Practice questions (all easy):

| Id | Correct option text | Type |
|---|---|---|
| stdf1-q1 | 5 | mean of a list |
| stdf1-q2 | 14 | median of an unsorted even list |
| stdf1-q3 | 9 | mode from a frequency table |
| stdf1-q4 | 21 | range from a stem-and-leaf plot |
| stdf2-q1 | January to February | line graph largest increase |
| stdf2-q2 | 60 | circle graph percent to count |
| stdf2-q3 | 15 | box plot IQR |
| stdf2-q4 | 30 | line-of-best-fit prediction |

Correct positions: 0, 2, 1, 2, 0, 1, 2, 3.

## 30+ (3 parts)

| Part | Title | Teaching sections (chars) |
|---|---|---|
| 1 | Totals, Chains and Missing Values | stdt1-chains 1,601; stdt1-weighted 1,379 |
| 2 | Medians, Histograms and Circle Graphs | stdt2-median 1,765; stdt2-circle 1,498 |
| 3 | Spread, Box Plots and Lines of Fit | stdt3-spread 1,637; stdt3-fit 1,328 |

Total teaching text: 9,208 characters.

Pool HARD items (11) by part:
- Part 1: chained means (7th number from three successive means); two unknown scores from a total plus a difference; missing frequency from a mean in a frequency table (pool part 2 item, taught here with the weighted-mean balance method). Extra: group size from a combined mean.
- Part 2: added stem-and-leaf value that sets a target median; histogram "must be true" (median interval, range, mean, mode); circle graph total from a difference of two sectors (plus the central-angle version).
- Part 3: largest standard deviation among sets with equal means; standard deviation after adding values (at the mean, or far from it) and linear transformations; box plot comparison "must be true"; prediction from a line of fit through two points (taught forward and in reverse); counting points above or below a line of best fit (residuals).

Practice questions (all hard):

| Id | Correct option text | Type |
|---|---|---|
| stdt1-q1 | 12 | chained means |
| stdt1-q2 | 93 | two unknowns: sum from totals, split by difference |
| stdt1-q3 | 9 | missing frequency from a given mean |
| stdt1-q4 | 8 | group size from a combined mean |
| stdt2-q1 | 27 | added value to reach a target median |
| stdt2-q2 | The median commute time is from 10 to 29 minutes. | histogram must-be-true (middle positions straddle two bars) |
| stdt2-q3 | 1,980 | circle graph total from a difference of sectors |
| stdt2-q4 | 180 | circle graph total from a difference of central angles |
| stdt3-q1 | The mean is 40, and the standard deviation is more than 5. | SD after adding values far from the mean |
| stdt3-q2 | At least half of Team Y's players are taller than 71 inches. | box plot comparison must-be-true |
| stdt3-q3 | 21 | line of fit through two points, reverse prediction |
| stdt3-q4 | 1 | points the line overestimates (below the line) |

Correct positions: 0, 2, 1, 1, 0, 1, 2, 3, 3, 0, 1, 3.

Notes: the largest-SD comparison is taught with a worked example (stdt3-spread) but has no practice question of its own; the practice in that section covers the SD-after-adding-values and box-plot types instead.
