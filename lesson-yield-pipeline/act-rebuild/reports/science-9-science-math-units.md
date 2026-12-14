# Science 9: Science Math & Units (act-science-math-units-act)

All content is new (no existing lesson or pool for this topic). Nothing copied.

## Files written
- src/data/interactive-lessons/act-act-science-math-units-act-part1.ts (actSciMathPart1Data, ids smu1-)
- src/data/interactive-lessons/act-act-science-math-units-act-part2.ts (actSciMathPart2Data, ids smu2-)
- src/data/interactive-lessons/act-act-science-math-units-act-part3.ts (actSciMathPart3Data, ids smu3-)
- src/data/entrance-quizzes/act-science-math-units-act.ts (6 questions, ids smu-ent-)
- src/data/exit-quizzes/lesson-built/act-science-math-units-act.ts (33 items)

## Parts and teaching sections
| Part | Title | Section | Chars | Teaches |
|---|---|---|---|---|
| 1 | Units, Prefixes and Scientific Notation | smu1-units | 1,670 | reading units, metric prefixes, time units, converting the question's values to the table's units |
| 1 | | smu1-scinot | 1,642 | scientific notation (compare, order, "how many times"), estimating and rounding |
| 2 | Ratios, Percents and Averages | smu2-ratios | 1,631 | "per", ratios, scaling rows to a common basis, proportional scaling |
| 2 | | smu2-percent | 1,630 | percent (part of whole), percent change, average, missing value from an average, counts vs rates |
| 3 | Rates, Slope and Formulas | smu3-rates | 1,687 | rate and slope from two points, slope units, whole-trip average vs average of segment rates, amount = rate × time |
| 3 | | smu3-formulas | 1,680 | substituting into a passage formula, solving for another letter, effect of changing one value (squared terms, denominators) |

Total teaching text: 9,940 characters. Each teaching section is followed by exactly two practice questions (12 in all).

## Practice questions (id | correct option)
- smu1-q1 | 5.7 cm (difference in mm, then convert)
- smu1-q2 | Fiber Q (0.1 mm = 100 μm)
- smu1-q3 | 20 (ratio of two values in scientific notation)
- smu1-q4 | 1,000 m (estimate 343 × 2.9)
- smu2-q1 | Alloy 3 (copper to tin 5 to 1)
- smu2-q2 | 15 min (constant ratio 15 L per min)
- smu2-q3 | a 40% decrease
- smu2-q4 | 2.1 s (mean of four trials)
- smu3-q1 | 25 mL/min (slope between two points)
- smu3-q2 | Day 0 to Day 2 (greatest rate, unequal intervals)
- smu3-q3 | 1,200 Pa (P = F/A)
- smu3-q4 | 180 W (P = I²R, current tripled)

## Entrance quiz (id | part | difficulty | correct option)
- smu-ent-1a | 1 | easy | 0.42 g
- smu-ent-1b | 1 | easy | X-ray
- smu-ent-2a | 2 | medium | 25 g
- smu-ent-2b | 2 | easy | 75%
- smu-ent-3a | 3 | medium | 7 cm/min
- smu-ent-3b | 3 | easy | 15 N

## Exit pool (index | part | difficulty | yield | correct option)
- 1 | 1 | easy | ULTRA_HIGH | 1,400 g
- 2 | 1 | easy | ULTRA_HIGH | 800
- 3 | 1 | easy | HIGH | Planet W
- 4 | 1 | easy | HIGH | 100 g
- 5 | 1 | medium | HIGH | 2, 1, 4, 3
- 6 | 1 | medium | ULTRA_HIGH | Rod B
- 7 | 1 | medium | HIGH | Sample 4
- 8 | 1 | medium | HIGH | 4
- 9 | 1 | hard | HIGH | 500
- 10 | 1 | hard | HIGH | 18 L
- 11 | 1 | hard | HIGH | Green
- 12 | 2 | easy | ULTRA_HIGH | 25%
- 13 | 2 | easy | ULTRA_HIGH | 45 cm
- 14 | 2 | easy | ULTRA_HIGH | 20 g
- 15 | 2 | easy | ULTRA_HIGH | 25%
- 16 | 2 | medium | ULTRA_HIGH | Species 4
- 17 | 2 | medium | ULTRA_HIGH | 20%
- 18 | 2 | medium | HIGH | 10.0 g
- 19 | 2 | hard | HIGH | 13 s
- 20 | 2 | hard | ULTRA_HIGH | No, because Group C's rate of 80% was the highest
- 21 | 2 | hard | HIGH | Deer had the greater increase in number; foxes had the greater percent increase.
- 22 | 2 | hard | HIGH | Solution 1
- 23 | 3 | easy | ULTRA_HIGH | 6 L/min
- 24 | 3 | easy | HIGH | 60 J
- 25 | 3 | easy | ULTRA_HIGH | 3 m/s
- 26 | 3 | medium | ULTRA_HIGH | 5 °C/min
- 27 | 3 | medium | HIGH | 30 Ω
- 28 | 3 | medium | HIGH | 15 h
- 29 | 3 | medium | HIGH | 2,000 J
- 30 | 3 | hard | HIGH | 4.5 m/s
- 31 | 3 | hard | HIGH | 2 times as great
- 32 | 3 | hard | HIGH | between the lines for the two liquids
- 33 | 3 | hard | HIGH | Lamp 4

## Pool counts
- By difficulty: easy 11, medium 11, hard 11 (33 total).
- By part (easy/medium/hard): Part 1 4/4/3, Part 2 4/3/4, Part 3 3/4/4 (11 per part).
- Copied 0, new 33.
- Correct positions across practice + pool (45 questions): index 0 ten, index 1 thirteen, index 2 eleven, index 3 eleven.

## Verified by running code
- `npx tsx scripts/act-rebuild/check-topic.ts science 9`: ok, no ✗ and no warnings (text 9,940 chars, 12 practice, 6 entrance, 33 pool).
- `npx tsx scripts/check-lesson-math.ts act-act-science-math-units-act`: 3 files, GARBLE 0, DANGLE 0.
- A tsx import of all five files (exports load, generateEntranceQuiz returns 6, generateExitQuiz(10) returns 10); section lengths and answer texts above were printed from that import.
- grep for em dashes, en dashes and exclamation marks: none apart from the three "Part N of 3" lines the brief requires.
- Every calculation was worked by hand while writing; no independent blind solve was run.

## Notes and judgement calls
- Pool items 18 and 28 (scaling a proportional table to a new amount; using a constant rate to find when a barrel empties) sit next to topic 2's extrapolation. They are framed as ratio and rate calculations, which is this topic's scope.
- Pool item 20 uses the Yes/No plus reason format; the deciding step is the percent calculation, so it stays here and not in topic 7.
- Pool item 11 defines the nanometer in the stem (the lesson's prefix table stops at micro), as the ACT does with an unfamiliar unit; that is part of why it is rated hard.
- Pool item 19 (missing trial from a given average) is less common on the ACT than the other types; tagged HIGH, rated hard.
