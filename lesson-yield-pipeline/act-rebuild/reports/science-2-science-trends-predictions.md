# Science 2: Trends, Interpolation & Extrapolation (act-science-trends-predictions-act)

## Files written
- src/data/interactive-lessons/act-act-science-trends-predictions-act-part1.ts (actSciTrendsPart1Data, ids str1-)
- src/data/interactive-lessons/act-act-science-trends-predictions-act-part2.ts (actSciTrendsPart2Data, ids str2-)
- src/data/interactive-lessons/act-act-science-trends-predictions-act-part3.ts (actSciTrendsPart3Data, ids str3-)
- src/data/entrance-quizzes/act-science-trends-predictions-act.ts (6 questions, ids str-ent-1a to 3b)
- src/data/exit-quizzes/lesson-built/act-science-trends-predictions-act.ts (41 items)

## Parts and teaching sections (characters)
| Part | Title | Section | Chars |
|---|---|---|---|
| 1 | Describing Trends | str1-direction (direct, inverse, steady vs leveling off, table listed backward) | 1,611 |
| 1 | | str1-shape (peak, lowest point, no relationship, one variable at a time in a two-variable table) | 1,663 |
| 2 | Interpolation and Extrapolation | str2-interpolate (true neighbors, fraction of the way, working backward) | 1,586 |
| 2 | | str2-extrapolate (constant difference, constant ratio, leveling off, physical limits, uneven steps, time to reach a target) | 1,654 |
| 3 | New Trials and Matching Graphs | str3-newtrial (matching rows, ranges, a trial that changes two things) | 1,762 |
| 3 | | str3-graph (axes, direction, shape, one point; bars and two lines; uneven x) | 1,681 |
| | | Total | 9,957 |

Each teaching section is followed by exactly two quiz sections (12 practice questions).

## Practice questions (all medium level, lesson practice)
- str1-q1: decreases only (table listed from largest depth to smallest)
- str1-q2: Distance increases by a larger amount each second
- str1-q3: increases, then decreases
- str1-q4: stays about the same
- str2-q1: 55 kPa
- str2-q2: Day 15
- str2-q3: 5 mg
- str2-q4: 28°C
- str3-q1: between 19 cm and 27 cm
- str3-q2: greater than 14.0 s
- str3-q3: A straight line that starts at 0°C and slopes downward
- str3-q4: A curve that rises to a peak at 15°C, then falls

## Entrance quiz (easy to medium)
- str-ent-1a (part 1, easy): increases only
- str-ent-1b (part 1, medium): Hatching is greatest at 30 parts per thousand, then decreases
- str-ent-2a (part 2, easy): 350 kPa
- str-ent-2b (part 2, medium): 5.5 m
- str-ent-3a (part 3, easy): between 18 min and 26 min
- str-ent-3b (part 3, medium): A curve that rises steeply at first, then flattens out

## Exit pool (index, part, difficulty, correct option; C = copied from act-science-data-act)
1. P1 easy: decreases at a steady rate (C, old part 3)
2. P1 medium: Activity peaks at 40°C and then falls (C, old part 3)
3. P1 easy: decreases only
4. P1 easy: remains constant
5. P1 easy: Leaves with larger areas tended to lose more water
6. P1 medium: decreases only (table listed backward)
7. P1 medium: It increases by a smaller amount in each interval
8. P1 medium: Fuel use is lowest at 70 km/h and higher on either side
9. P1 medium: decreases only (two-variable table)
10. P1 hard: Germination rose with temperature in dry and moist soil only
11. P1 hard: decreases only (difference between two columns)
12. P1 hard: a higher temperature, and that rate was higher
13. P1 hard: increases quickly at first, then levels off (backward table, uneven steps)
14. P2 easy: 10.0 cm (C, old part 5)
15. P2 medium: 79 dB (C, old part 5)
16. P2 medium: 25% (C, old part 5)
17. P2 hard: Between 88% and 100% (C, old part 5)
18. P2 easy: 30 lux (C, old part 5)
19. P2 easy: 20 kg
20. P2 easy: between 124 and 160
21. P2 easy: 33°C
22. P2 medium: between 37.5 g and 40 g
23. P2 medium: 84 beats per minute
24. P2 medium: 10 h
25. P2 medium: 273 mL
26. P2 hard: between 48 and 56 days
27. P2 hard: About 25°C and about 37°C
28. P2 hard: 12°C
29. P3 easy: between 2.4 s and 3.0 s
30. P3 easy: 50 mA
31. P3 medium: between 24 min and 31 min
32. P3 medium: between 150 s and 480 s
33. P3 hard: greater than 150 Hz
34. P3 medium: 40 units per minute
35. P3 hard: between 1% and 2%
36. P3 easy: A straight line that rises from 0 m to 12 m
37. P3 easy: The bar for C is tallest and the bar for B is shortest
38. P3 medium: A curve that rises slowly at first, then steeply
39. P3 medium: A straight line that starts at 80 g and rises
40. P3 hard: Line X rises, line Y falls, and they cross between Months 3 and 4
41. P3 hard: A curve that falls steeply at first, then flattens

### Counts
- Total 41: easy 13, medium 16, hard 12.
- By part (easy/medium/hard): Part 1 4/5/4 (13); Part 2 5/6/4 (15); Part 3 4/5/4 (13).
- Correct positions in the pool: 11/10/10/10. Practice: 2/3/4/3.
- Copied 7, new 34.

### Old pool items left out (act-science-data-act, old parts 3 and 5)
- Tree cover and surface temperature (association versus cause): belongs to topic 7.
- Container mass direct proportion (yield MEDIUM), cart speed and time (constant product), drug concentration greatest rate with unequal intervals: proportional reasoning and rates belong to topic 9.
- Cart prediction absolute error: not in this topic's scope, and rarely asked.

## Verified by running code
- `npx tsx scripts/act-rebuild/check-topic.ts science 2`: ok, no ✗ and no warnings (text 9,957 chars, 12 practice, 6 entrance, 41 pool).
- Loaded all five files with tsx and printed section lengths, every correct option, pool counts by part and difficulty, and answer positions.
- grep for em dashes: only the three `**Part N of 3 — title**` lines.
- No tsc run, no database, no commit, no existing file edited.

## Notes and doubts
- Pool item 11 (trend in the difference between two columns) has no dedicated worked example; the lesson teaches the differences method and reading several columns, but not that exact stem. Drop it or add a line if strict coverage is wanted.
- Pool item 13 and item 28 depend on uneven x-steps; the per-unit rule is taught in Part 2 (traps) and Part 3 (trap), not in Part 1 where item 13 sits.
- All explanations were worked by hand; no independent blind solve was run.
- Topic 1 (tables and graphs) was not yet on disk, so overlap with it was judged from the scope list only.
