# Math topic 1: Numbers, Fractions & Percents (act-numbers-fractions-percents-act)

## Files written
- src/data/interactive-lessons/act-act-numbers-fractions-percents-act-part1.ts (actNumFracPctPart1Data, ids nfp1-)
- src/data/interactive-lessons/act-act-numbers-fractions-percents-act-part2.ts (actNumFracPctPart2Data, ids nfp2-)
- src/data/interactive-lessons/act-act-numbers-fractions-percents-act-part3.ts (actNumFracPctPart3Data, ids nfp3-)
- src/data/entrance-quizzes/act-numbers-fractions-percents-act.ts (6 questions, ids nfp-ent-)
- src/data/exit-quizzes/lesson-built/act-numbers-fractions-percents-act.ts (35 items)

No existing file was edited. Nothing committed; no database touched.

## Parts and teaching sections (content.length)
| Part | Title | Section | Chars | Slides (### headings) |
|---|---|---|---|---|
| 1 | Integers & Number Properties | nfp1-factors (factors, primes, GCF/LCM, common multiples) | 1819 | 3 |
| 1 | | nfp1-ops (even/odd, order of operations, absolute value as distance) | 1659 | 3 |
| 2 | Fractions & Decimals | nfp2-ops (add/subtract, multiply/divide, fraction of what is left) | 1741 | 3 |
| 2 | | nfp2-compare (converting, comparing/ordering, halfway, repeating decimals) | 1505 | 3 |
| 3 | Percents | nfp3-partwhole (percent equation, tax/tip/discount, percents of different groups) | 1777 | 3 |
| 3 | | nfp3-change (percent change, successive percents, working back to the original) | 1439 | 3 |

Total teaching text: 9,940 characters. 18 teaching slides + 12 practice questions. No separate intro/closing sections.

## Pool summary
- 35 items: easy 11, medium 12, hard 12. Part 1: 11, Part 2: 12, Part 3: 12. Yield: ULTRA_HIGH 12, HIGH 23.
- Copied 15 (old pool indexes 0, 2-15 of act-pre-algebra-basics-act, parts 1-3; pool0-pool14 below), new 20 (pool15-pool34).
- Changes to copied items: three had yield 'MEDIUM', re-tagged 'HIGH' (old indexes 4 and 9; the third was the dropped item); one em dash in the explanation of old index 7 replaced by a semicolon. Difficulties kept as they were. Parts unchanged (1-3 map to 1-3).
- Left out: old index 1 ("Which number is divisible by 6?"): bare divisibility-rule recall, originally MEDIUM yield, and its rule was cut from the lesson to stay inside the character limit.
- Correct-answer positions: pool 8/10/8/9, practice 2/4/3/3, entrance 2/2/1/1 (positions 0-3).

## Every question (id | difficulty | part | correct option)
Practice questions carry no difficulty. Entrance questions are easy to medium.
```
nfp1-q1 |  | p | 60
nfp1-q2 |  | p | 4
nfp1-q3 |  | p | $-8$
nfp1-q4 |  | p | $m + n$
nfp2-q1 |  | p | $4\frac{7}{12}$
nfp2-q2 |  | p | $6$
nfp2-q3 |  | p | $\frac{7}{12}$
nfp2-q4 |  | p | 6
nfp3-q1 |  | p | 75%
nfp3-q2 |  | p | 75
nfp3-q3 |  | p | 15%
nfp3-q4 |  | p | 360
nfp-ent-1a |  | p1 | 12
nfp-ent-1b |  | p1 | $19$
nfp-ent-2a |  | p2 | $\frac{9}{10}$
nfp-ent-2b |  | p2 | $\frac{5}{7}$
nfp-ent-3a |  | p3 | 12
nfp-ent-3b |  | p3 | 25%
pool0 | easy | p1 | $101$
pool1 | medium | p1 | 10:30 a.m.
pool2 | medium | p1 | $24$
pool3 | hard | p1 | $12$
pool4 | easy | p2 | $\frac{11}{12}$
pool5 | medium | p2 | $2\frac{5}{12}$
pool6 | medium | p2 | $12$
pool7 | easy | p2 | $\frac{9}{20}$
pool8 | medium | p2 | $\frac{7}{12},\ 0.6,\ \frac{5}{8},\ 0.63$
pool9 | easy | p3 | $56$
pool10 | medium | p3 | $16\%$
pool11 | medium | p3 | $76.20$
pool12 | medium | p3 | $66.15$
pool13 | hard | p3 | $84\%$
pool14 | easy | p3 | $15\%$
pool15 | easy | p1 | $24$
pool16 | easy | p1 | $4$
pool17 | medium | p1 | $5n + 1$
pool18 | medium | p1 | $-6$
pool19 | hard | p1 | $8$
pool20 | hard | p1 | $86$
pool21 | hard | p1 | $6$
pool22 | easy | p2 | $\frac{3}{5}$
pool23 | easy | p2 | $0.1875$
pool24 | medium | p2 | $4\frac{2}{3}$
pool25 | medium | p2 | $\frac{11}{24}$
pool26 | hard | p2 | $720$
pool27 | hard | p2 | 2
pool28 | hard | p2 | $36$
pool29 | easy | p3 | $36$
pool30 | easy | p3 | $159.00$
pool31 | hard | p3 | $85.00$
pool32 | hard | p3 | $37.5\%$
pool33 | hard | p3 | $62.5\%$
pool34 | hard | p3 | $19\%$
```

## Verified by running code
- `npx tsx` import of all five files: exports load, 6 entrance questions and 3 parts, `generateExitQuiz()` returns 10.
- Script checks over every question: 4 distinct options, valid answer index, no em dash or exclamation mark, KaTeX delimiter check (the `inspect` function from scripts/check-lesson-math.ts) on every question, option, explanation and text section: 0 garbled, 0 dangling.
- `npx tsx scripts/check-lesson-math.ts act-act-numbers-fractions-percents`: GARBLE 0, DANGLE 0. Note that this script reads `mod.lessonData`, which these files (like the model files) do not export, so the direct `inspect` run above is the real check.
- Section lengths, pool counts and answer positions above come from the same script.
- Not run: full `npx tsc` (per the brief). Arithmetic in every item was checked by hand, not by a blind solver.

## Notes and judgment calls
- First draft ran to 11,006 characters; cut the divisibility rules for 3 and 6, the complex-fraction example, the fraction/decimal table and two repeats to reach 9,940. The matching pool item was dropped rather than left untaught.
- Prime factorizations use small powers ($2^3 \times 3$) silently; exponent rules are not taught (topic 3). "Halfway between two fractions" uses an average silently (mean belongs to topic 16).
- The four hard percent items (reverse discount, "what percent less", 40% of a = 25% of b, mixed groups) each have a worked example of the same type in Part 3. The hard tile item (GCF then count tiles) extends the GCF boxes example by one step.
- Entrance nfp-ent-1b and practice nfp1-q3 are the same type (absolute value inside order of operations) with different numbers.
- Some explanations for hard items run to five short sentences.
