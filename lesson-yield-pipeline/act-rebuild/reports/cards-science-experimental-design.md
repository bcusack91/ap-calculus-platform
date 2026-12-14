# Cards: science-experimental-design (act-science-experimental-design-act)

Seed: `prisma/card-seeds/cards-act-science-experimental-design.json` (16 cards, loaded locally: created 16).
Checks: `src/data/flashcard-checks/topics/act-science-experimental-design-act.ts` (16 first checks) and
`src/data/flashcard-checks/variants/act-science-experimental-design-act.p1.ts` (36 further: 1 calc × 6 + 15 concept × 2).
Total check questions: 52.

## Cards (lesson order)
Part 1, Variables, Controls and Purpose
1. [concept] Watering amounts 10-80 mL, same pot size, recorded height: pick, record, keep labels
2. [calc] Seeds sprayed with 0, 1, 2, 4 g/L salt: which dish is the control, and the effect of 2 g/L
3. [concept] Pain drug in sweet syrup, expectation effect: what the control group should receive
4. [concept] "Which question was the experiment designed to answer?": how to build it, what to cross out

Part 2, Procedures and Fair Tests
5. [concept] Rinsing a probe / zeroing a balance: find a step's job by asking what goes wrong if skipped
6. [concept] Scorers not told who got the treatment: blinding and what it prevents
7. [concept] Weigh empty beaker, add sample, weigh again: measured vs calculated
8. [concept] Four trials varying surface, mass, angle: picking the pair that isolates one variable
9. [concept] Trial 3 felt/400 g/30°: designing the added trial (copy and change one variable)
10. [concept] Brand A outdoors morning, Brand B indoors afternoon: hidden confounds, "why can't conclude"

Part 3, Improving a Design, Error and Engineering
11. [concept] Volunteers chose whether to take a vitamin: groups differed before, random assignment
12. [concept] Sleep survey of the swim team only: sampling bias; a bigger biased sample does not fix it
13. [concept] Stopwatch reaction time vs balance reading 2 g high: which error averaging reduces
14. [concept] Hot metal in open cup, heat escapes: direction of a systematic error
15. [concept] Bridge: hold at least 5 kg, at most 60 sticks, lowest mass: criterion, constraint, choosing
16. [concept] Prototype 2 changed foam and shell: credit neither alone; change one feature per redesign

## Validators (final lines)
- `validate.ts act-science-experimental-design-act`: 16 checks for 16 cards | key positions 4/4/4/4, OK (no warns)
- `validate-variants.ts act-science-experimental-design-act.p1`: 36 further questions for 16 of 16 cards (calc 1, concept 15) | key positions 9/9/9/9, OK (no warns)

## Notes / unsure
- Card 2 is the only calc card (effect = difference from the control); its 7 questions are all subtraction-from-control with different traps (lowest dose, raw value, placebo vs no-pill, control listed last, percent of control, cm to mm). The percent and mm variants stretch the card slightly beyond the lesson, which only teaches "difference from the control".
- Card 13 variant 2 (balance readings 101.8-102.2 g for a 100.0 g mass) asks for the "main" error: the readings also show a tiny random scatter, so "Random, because the readings differ" is partly true; the stem's "main error" keeps the systematic answer the only defensible key.
- Card 3 (control matched to the question) overlaps the exit pool's placebo and carrier items in idea; its checks use new scenarios (gummy, alcohol carrier, no-pill comparison).
- Validator gotcha: "30°C)" in an explanation trips the option-letter check (reads as "C)"); reworded.
