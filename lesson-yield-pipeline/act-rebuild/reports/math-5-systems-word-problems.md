# ACT Math topic 5: Systems & Linear Word Problems (act-systems-word-problems-act)

## Files written
- src/data/interactive-lessons/act-act-systems-word-problems-act-part1.ts (actSysWordPart1Data, ids swp1-)
- src/data/interactive-lessons/act-act-systems-word-problems-act-part2.ts (actSysWordPart2Data, ids swp2-)
- src/data/interactive-lessons/act-act-systems-word-problems-act-part3.ts (actSysWordPart3Data, ids swp3-)
- src/data/entrance-quizzes/act-systems-word-problems-act.ts (6 questions, ids swp-ent-)
- src/data/exit-quizzes/lesson-built/act-systems-word-problems-act.ts (38 items)
- this report

No existing file was edited. A throwaway script (scripts/__dump5.tmp.ts) was created once to print the old pool items and deleted in the same command.

## Parts and teaching sections (characters, trimmed content)
| Part | Title | Section | Chars | Covers |
|---|---|---|---|---|
| 1 | Translating Words and One-Variable Problems | swp1-translate | 1,593 | phrase table, "less than" reversal, "times the sum", sentence to equation, fixed + rate cost expression |
| 1 | | swp1-onevar | 1,856 | method, cost (incl. first unit + each additional), age (in n years / years ago), consecutive integers, mixtures (total given, total not given, pure = 100%) |
| 2 | Solving Systems of Two Equations | swp2-methods | 1,523 | meaning of a solution, substitution, elimination (add, multiply first), backsolving ordered pairs |
| 2 | | swp2-special | 1,659 | solving for a combination (x + y, x - y), number of solutions, finding k for none / infinitely many |
| 3 | Word Problems with Two Unknowns | swp3-setup | 1,736 | count + value systems, shortcut, coins, points lost, blends by price, "which system models" |
| 3 | | swp3-compare | 1,560 | sum and difference, relation equations, two plans equal cost, two purchases, backsolving |

Total teaching text: 9,927 characters. Each teaching section is followed by exactly two quiz sections (12 practice questions). No separate intro or closing sections.

## Practice questions (correct option)
- swp1-q1 medium: n/2 + 9 = n - 5
- swp1-q2 medium: 45 + 60h
- swp1-q3 medium: 27
- swp1-q4 hard: 12
- swp2-q1 easy: 4
- swp2-q2 medium: 5
- swp2-q3 medium: 4
- swp2-q4 medium: -6
- swp3-q1 medium: 20
- swp3-q2 easy: r + l = 55 and 4r + 6l = 260
- swp3-q3 medium: 2,000
- swp3-q4 medium: 3.00

Correct positions: 3 each at index 0, 1, 2, 3.

## Entrance quiz (correct option)
- swp-ent-1a easy: 17
- swp-ent-1b easy: 25
- swp-ent-2a easy: 4
- swp-ent-2b easy: 3
- swp-ent-3a medium: 4
- swp-ent-3b medium: 3

Correct positions: index 0 x1, 1 x2, 2 x2, 3 x1.

## Exit pool (index, part, difficulty, yield, correct option; C = copied from old pool)
1. P1 easy ULTRA_HIGH: 3n - 7 = 26 (C, old index 15)
2. P1 easy ULTRA_HIGH: 60 + 15w
3. P1 easy ULTRA_HIGH: 20
4. P1 easy ULTRA_HIGH: 7
5. P1 easy HIGH: 31
6. P1 medium HIGH: 5 (C, old 18)
7. P1 medium HIGH: 28 (C, old 19)
8. P1 medium HIGH: 24
9. P1 medium ULTRA_HIGH: 14
10. P1 medium ULTRA_HIGH: 12
11. P1 hard HIGH: 3
12. P1 hard HIGH: 11
13. P1 hard HIGH: 15
14. P1 hard HIGH: 69
15. P2 easy ULTRA_HIGH: (5, 1) (C, old 5)
16. P2 easy ULTRA_HIGH: 5 (C, old 6; re-judged medium to easy, one addition and one division)
17. P2 easy HIGH: Zero
18. P2 easy ULTRA_HIGH: 7
19. P2 medium HIGH: 6 (C, old 7)
20. P2 medium HIGH: -1 (C, old 9; re-judged hard to medium, it is longer arithmetic and not a twist)
21. P2 medium HIGH: 15
22. P2 medium ULTRA_HIGH: 2
23. P2 hard HIGH: a = -6 and b = -12
24. P2 hard HIGH: 3
25. P2 hard HIGH: 7
26. P2 hard HIGH: 18
27. P3 medium ULTRA_HIGH: 50 (C, old 8)
28. P3 easy ULTRA_HIGH: 19
29. P3 easy ULTRA_HIGH: h + p = 80 and 3h + 2p = 190
30. P3 easy ULTRA_HIGH: 6
31. P3 medium ULTRA_HIGH: 5
32. P3 medium ULTRA_HIGH: 10
33. P3 medium ULTRA_HIGH: 38
34. P3 medium HIGH: 8
35. P3 hard HIGH: 10
36. P3 hard HIGH: 101
37. P3 hard HIGH: 1.70
38. P3 hard HIGH: 48

Counts: 38 items. Easy 12, medium 14, hard 12. Part 1: 14, Part 2: 12, Part 3: 12. ULTRA_HIGH 17, HIGH 21. Correct positions: 9 / 11 / 10 / 8.
Copied 8, new 30. Old items left out: index 16 (cyclists closing speed) and 17 (round-trip average speed), both rates, which belong to topic 2.

## Verified by running code
- `npx tsx -e` import of all five data files: they load; exports present; generateExitQuiz returns 10 items; entrance quiz returns 6 questions and 3 parts.
- Script checks: section ids unique; every teaching section followed by two quiz sections; every question has 4 distinct options; teaching character counts; pool counts by difficulty, part and yield; the 8 copied items match the old pool's question, options, answer and explanation exactly; no exclamation marks, no emoji; the only em dashes are the three "Part N of 3" lines.
- `npx tsx scripts/check-lesson-math.ts act-act-systems-word-problems`: GARBLE 0, DANGLE 0.
- Answers were worked and checked by hand (substituting back), not by a solver script. No full tsc run, as instructed.

## Notes and things I was unsure about
- Pool item 36 ("least whole number of minutes for which plan A costs less") leans on an inequality idea; the lesson covers it with the "past the break-even point the lower rate is cheaper" sentence. Drop it if topic 4 should own all inequality reasoning.
- Pool item 26 uses three equations in three unknowns (add all three). It is taught only through the "add the whole equations" method, not a dedicated worked example.
- Pool item 25 (find a + b from a given solution) rests on one sentence in swp2-methods ("If a question gives you the solution, substitute it into both equations"), not a full worked example.
- Mixture with an unknown total (pool 11, practice swp1-q4) is taught by one line plus the practice explanation; the full worked example is the total-given type.
- swp2-special mentions the y = mx + b form in one sentence for number of solutions (needed for pool 17); no graphing is taught.
