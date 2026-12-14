# ACT Math 16 — Statistics & Data (act-statistics-data-act)

## Files written
- src/data/interactive-lessons/act-act-statistics-data-act-part1.ts (actStatsDataPart1Data, ids std1-)
- src/data/interactive-lessons/act-act-statistics-data-act-part2.ts (actStatsDataPart2Data, ids std2-)
- src/data/interactive-lessons/act-act-statistics-data-act-part3.ts (actStatsDataPart3Data, ids std3-)
- src/data/entrance-quizzes/act-statistics-data-act.ts (6 questions, ids std-ent-1a … 3b)
- src/data/exit-quizzes/lesson-built/act-statistics-data-act.ts (38 items)

No existing file was edited; nothing registered, committed or pushed.

## Parts
1. Mean, Median, Mode and Range — std1-center (four measures, effect of adding/changing a value), std1-sums (totals: missing value, score needed, value removed; weighted mean by group size and by percent)
2. Reading Graphs and Tables — std2-graphs (bar, line, circle graphs incl. working backward to the total), std2-tables (frequency tables, dot plots, unknown frequency, stem-and-leaf, histograms)
3. Spread, Box Plots and Scatterplots — std3-spread (five-number summary, IQR, 25% pieces, standard deviation as spread, shift/scale/add-at-mean), std3-scatter (association, line of best fit: predict, slope meaning, above/below, line from two points)

## Pool
38 items: easy 12, medium 15, hard 11. By part: 14 / 13 / 11.
Copied 17 (12 from act-statistics-probability-act parts 1-2, 5 from act-pre-algebra-basics-act part 6; wording kept), new 21.
Changes to copied items: yield MEDIUM set to HIGH on 4 (statprob #7, #9, #10, #11); difficulty re-judged hard to medium on statprob #3 and prealg #29 (two-step total problems); statprob #6 (range) moved to part 1; all prealg items part 6 to part 1. No source item was left out.

## Verified by running code
- `npx tsx scripts/act-rebuild/check-topic.ts math 16`: ok, no ✗ and no warnings (teaching text total below).
- Imported all five files with tsx; generateEntranceQuiz returns 6, generateExitQuiz(10) returns 10.
- Arithmetic of new items checked by hand, not by script.

## Sections and every question
(T = teaching section with character count; pool lines give difficulty, part, source, correct option)

T std1-center 1650
- std1-q1: practice, answer 9
- std1-q2: practice, answer The mean rises by 50, and the median rises by 5.
T std1-sums 1542
- std1-q3: practice, answer 21
- std1-q4: practice, answer 75
T std2-graphs 1729
- std2-q1: practice, answer $\frac{5}{12}$
- std2-q2: practice, answer 144
T std2-tables 1644
- std2-q3: practice, answer 1.44
- std2-q4: practice, answer 76.5
T std3-spread 1857
- std3-q1: practice, answer 30
- std3-q2: practice, answer 101, 102, 103, 104, 105
T std3-scatter 1566
- std3-q3: practice, answer 30
- std3-q4: practice, answer 92
total 9988
- std-ent-1a: entrance, part 1, answer 10
- std-ent-1b: entrance, part 1, answer 21
- std-ent-2a: entrance, part 2, answer 20
- std-ent-2b: entrance, part 2, answer 12
- std-ent-3a: entrance, part 3, answer 16
- std-ent-3b: entrance, part 3, answer 35
- std-pool-1: easy, part 1, prealg#26, answer $8$
- std-pool-2: easy, part 1, statprob#6, answer 22
- std-pool-3: easy, part 1, statprob#0, answer Both 5 and 8 are modes, and the median is 8
- std-pool-4: medium, part 1, prealg#27, answer $10$
- std-pool-5: medium, part 1, prealg#30, answer $10.5$
- std-pool-6: medium, part 1, statprob#4, answer The median, 48.5
- std-pool-7: medium, part 1, statprob#1, answer 100
- std-pool-8: medium, part 1, prealg#28, answer $86$
- std-pool-9: medium, part 1, statprob#3, answer 5
- std-pool-10: medium, part 1, prealg#29, answer $28$
- std-pool-11: medium, part 1, statprob#2, answer 83
- std-pool-12: medium, part 1, statprob#5, answer 82.5
- std-pool-13: hard, part 1, new, answer 6
- std-pool-14: hard, part 1, new, answer 96
- std-pool-15: easy, part 2, new, answer 27
- std-pool-16: easy, part 2, new, answer 1990 to 2000
- std-pool-17: easy, part 2, new, answer 50
- std-pool-18: easy, part 2, new, answer 11
- std-pool-19: easy, part 2, new, answer 25
- std-pool-20: easy, part 2, new, answer 8
- std-pool-21: medium, part 2, statprob#8, answer 2
- std-pool-22: medium, part 2, new, answer 3
- std-pool-23: medium, part 2, new, answer 108°
- std-pool-24: hard, part 2, new, answer 12
- std-pool-25: hard, part 2, new, answer 36
- std-pool-26: hard, part 2, new, answer The median score is from 20 to 29.
- std-pool-27: hard, part 2, new, answer 105
- std-pool-28: easy, part 3, new, answer 13
- std-pool-29: easy, part 3, new, answer Strong negative association
- std-pool-30: easy, part 3, new, answer 50
- std-pool-31: medium, part 3, statprob#7, answer 40
- std-pool-32: medium, part 3, statprob#9, answer 20
- std-pool-33: medium, part 3, statprob#11, answer Mean 65, standard deviation 8
- std-pool-34: hard, part 3, statprob#10, answer 75, 75, 100, 125, 125
- std-pool-35: hard, part 3, new, answer Class A has the greater interquartile range.
- std-pool-36: hard, part 3, new, answer The mean is 50, and the standard deviation is less than 6.
- std-pool-37: hard, part 3, new, answer 69
- std-pool-38: hard, part 3, new, answer 2
