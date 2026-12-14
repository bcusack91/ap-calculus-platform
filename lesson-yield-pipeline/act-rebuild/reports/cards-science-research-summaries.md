# Cards: science-research-summaries (act-science-research-summaries-act)

Seed file: `prisma/card-seeds/cards-act-science-research-summaries.json` (16 cards, loaded locally: created 16).
Checks: `src/data/flashcard-checks/topics/act-science-research-summaries-act.ts` (16 first checks),
`src/data/flashcard-checks/variants/act-science-research-summaries-act.p1.ts` (36 further: 1 calc x 6, 15 concept x 2).
Total check questions: 52. Every question carries its own short study description and small markdown tables (no calculator needed).

## Cards (lesson order)
Part 1, How the Experiments Differ
1. concept: The "except" sentence: what three things it tells you
2. concept: The one-line map, and the "describes Experiment 1" trap
3. concept: The measured result is never "varied" (rise of the dough)
4. concept: Stem names only a condition: find the experiment that varied it
5. concept: An experiment cannot show the effect of a condition it held fixed
6. concept: "Always" claim: read the whole column (2.0, 4.5, 3.0)
7. concept: Yes/No with true numbers: reason must come from the right experiment, read the right way
Part 2, Combining Results Across Experiments
8. concept: Cross-match: find each number in its own table, units, then compare (antacid)
9. concept: "Of all the trials": scan every table
10. concept: The shared trial: what it is and what it is for
11. calc: The two-link chain for a trial nobody ran (solar panel, 480 mA)
12. concept: The adding-two-readings trap (360 mA)
Part 3, Predicting New Trials
13. concept: Bracket a new value between its true neighbors (5 V)
14. concept: Beyond the table: continue the trend (500 g load)
15. concept: Modified procedure: use the experiment that varied the changed condition
16. concept: Planning the next experiment: change only the new factor, keep shared-trial values, same result

## Validators (final lines)
- `validate.ts act-science-research-summaries-act`: 16 checks for 16 cards | key positions 4/4/4/4 / OK (no warns)
- `validate-variants.ts act-science-research-summaries-act.p1`: 36 further questions for 16 of 16 cards (calc 1, concept 15) | key positions 9/9/9/9 / OK (no warns)

## Unsure
- Card 14 (beyond the table) is marked concept even though its back gives "about 18 min"; its checks ask for the range or one step past the table, which overlaps a little with the extrapolation cards of act-science-trends-predictions.
- Variant for card 10 (earthworms, a lost count for the shared trial) keys 6 as "most likely"; it relies on the shared-trial idea, not interpolation (5 is the averaging distractor).
- Variant for card 11 (phone charging) mixes hours and minutes on purpose for the unit-conversion question.
