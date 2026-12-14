# Science 6: Conflicting Viewpoints (act-science-conflicting-viewpoints-act)

## Files written
- src/data/interactive-lessons/act-act-science-conflicting-viewpoints-act-part1.ts (actSciViewpointsPart1Data, ids scv1-)
- src/data/interactive-lessons/act-act-science-conflicting-viewpoints-act-part2.ts (actSciViewpointsPart2Data, ids scv2-)
- src/data/interactive-lessons/act-act-science-conflicting-viewpoints-act-part3.ts (actSciViewpointsPart3Data, ids scv3-)
- src/data/entrance-quizzes/act-science-conflicting-viewpoints-act.ts (6 questions, ids scv-ent-1a to 3b)
- src/data/exit-quizzes/lesson-built/act-science-conflicting-viewpoints-act.ts (38 items)

## Parts and teaching sections
- Part 1, Mapping Each Viewpoint: scv1-map (reading method, one-view questions; Moon origin example), scv1-agree (agreement and disagreement; tree line example)
- Part 2, Testing Views Against New Evidence: scv2-evidence (supports / weakens / fits both / irrelevant; cold ball example), scv2-butnot ("supports X but not Y", three views tested in turn; acidic soil example)
- Part 3, Predictions and Assumptions: scv3-predict (run the mechanism forward, "which explanation fits Scientist 2"; roadside tomato example), scv3-assume (assumptions by denial test, Yes/No with a reason, pacing; bats and wind farm example)

Teaching text total: 10,343 characters (gate range 8,500-10,500; above the 10,000 target, under the 10,500 limit). Each teaching section is followed by exactly two practice questions (12 in all).

## Pool
- 38 items: easy 11, medium 16, hard 11. Part 1: 11, Part 2: 16, Part 3: 11.
- Copied 12 (all 6 of science-experiments part 4 and all 6 of science-reasoning part 6, wording kept; none had em dashes): pool items 10, 11, 20-27, 37, 38. New: 26.
- Difficulty re-judged on copied items: asteroid/iridium hard to easy (the finding is the stated prediction); spoon thermometer medium to easy; puddle prediction medium to easy; fish survey hard to medium. Others unchanged.
- New items use five view sets (crater, crushed can, earthquakes, seedling, Keru birds), held as constants at the top of the pool file and interpolated, so every item's question string repeats its views in full. New views are 40-53 words each. The 12 copied items keep their original shorter views (8-37 words), because the brief says to keep copied wording.
- Correct positions in the pool: 10 / 10 / 9 / 9; practice: 3 / 3 / 3 / 3.

## Verified by running code
- `npx tsx scripts/act-rebuild/check-topic.ts science 6`: ok, no problems, no warnings.
- Stats script: per-section character counts, counts by difficulty/part/position, option lengths, word count of every view statement, no em dashes outside the three "Part N of 3" lines, no exclamation marks.
- `generateExitQuiz()` imports and returns a quiz. No math in this topic, so check-lesson-math was not needed. No tsc run, per the brief.

## Unsure / notes
- Teaching text is 343 characters over the 10,000 target (within the 10,500 maximum).
- Copied items have views shorter than the 40-90 word guide (see above).
- In scv2-butnot the two worked questions use two different hypothetical findings about unfertilized land (one acidic, one unchanged); each is introduced as its own "which finding would" case.

## Every question (id | part | difficulty | correct index | correct option)
- TEXT scv1-map 1789
- PRACTICE scv1-q1 | 3 | loses water to the air
- PRACTICE scv1-q2 | 2 | Eggs only
- TEXT scv1-agree 1593
- PRACTICE scv1-q3 | 1 | are born able to find their route
- PRACTICE scv1-q4 | 0 | cave fish with smaller eyes left more offspring
- TEXT scv2-evidence 1666
- PRACTICE scv2-q1 | 0 | The cliff above the valley is limestone, with no granite in it.
- PRACTICE scv2-q2 | 2 | Caterpillars from dark parents, fed only clean leaves, became dark moths.
- TEXT scv2-butnot 1795
- PRACTICE scv2-q3 | 3 | Above the farms the rivers are as full as in 1990; below, they are low.
- PRACTICE scv2-q4 | 2 | Students 2 and 3 only
- TEXT scv3-predict 1810
- PRACTICE scv3-q1 | 1 | much more slowly, since the oxygen is missing
- PRACTICE scv3-q2 | 0 | The water never became warm enough for algae to multiply.
- TEXT scv3-assume 1690
- PRACTICE scv3-q3 | 1 | an oak that loses its leaves adds less wood that year
- PRACTICE scv3-q4 | 3 | Yes, because Student 2 says the crust squeezed and folded the layers.
- ENT scv-ent-1a | part 1 | helium slipped out through the rubber
- ENT scv-ent-1b | part 1 | a smaller balloon gives less lift
- ENT scv-ent-2a | part 2 | supports Student 1 and weakens Student 2
- ENT scv-ent-2b | part 2 | Ants placed in total darkness wander off the line.
- ENT scv-ent-3a | part 3 | about as soon as in the cupboard, since the air is as humid
- ENT scv-ent-3b | part 3 | Yes, because Student 1 says darkness is what speeds up mold.
- POOL 1 | p1 | easy | 3 | the ground sank into an emptied magma chamber
- POOL 2 | p1 | medium | 0 | Quartz grains crossed by fine fracture patterns
- POOL 3 | p1 | easy | 2 | outside air pushes harder than the gas inside
- POOL 4 | p1 | medium | 2 | the can must hold steam in order to crumple
- POOL 5 | p1 | easy | 0 | natural stress released along an old fault
- POOL 6 | p1 | medium | 3 | the earthquakes are becoming shallower over time
- POOL 7 | p1 | easy | 1 | grow longer than cells on the lit side
- POOL 8 | p1 | medium | 2 | people reached Keru while some birds were still alive
- POOL 9 | p1 | hard | 2 | about the same for Scientist 1 and much lower for Scientist 2
- POOL 10 | p1 | easy | 0 | The puddle dries faster in wind
- POOL 11 | p1 | medium | 2 | salt from outside has entered the aquifer feeding the wells
- POOL 12 | p2 | easy | 0 | supports Scientist 2 and weakens Scientist 1
- POOL 13 | p2 | easy | 0 | Hypothesis 1 only
- POOL 14 | p2 | medium | 2 | Hypotheses 1 and 3 only
- POOL 15 | p2 | hard | 0 | Student 1 only
- POOL 16 | p2 | hard | 1 | Student 2 only
- POOL 17 | p2 | medium | 3 | Seedlings whose tips were cut off still bent toward the window.
- POOL 18 | p2 | hard | 3 | fits both views, since each one expects no bending here
- POOL 19 | p2 | hard | 3 | Bird bones grow steadily scarcer in layers from 3,000 to 700 years old.
- POOL 20 | p2 | medium | 1 | Water temperature stayed constant while fish declined
- POOL 21 | p2 | medium | 2 | It supports Scientist 2 and weakens Scientist 1
- POOL 22 | p2 | medium | 1 | Hypothesis 1 only
- POOL 23 | p2 | hard | 2 | Hypotheses 1 and 2
- POOL 24 | p2 | easy | 3 | supports Scientist 1's view more than Scientist 2's view
- POOL 25 | p2 | easy | 1 | weakens Student 1's explanation but is consistent with Student 2's
- POOL 26 | p2 | hard | 2 | Coastal wells turned salty first; inland wells by busy roads stayed fresh
- POOL 27 | p2 | hard | 1 | Student 2 only
- POOL 28 | p3 | easy | 0 | become shallower from year to year
- POOL 29 | p3 | medium | 3 | Hypotheses 2 and 3 only
- POOL 30 | p3 | medium | 3 | crumple as before, since the walls still shrink
- POOL 31 | p3 | medium | 1 | grow straight up, since the tip cannot sense the light
- POOL 32 | p3 | medium | 0 | No side of the stem received more growth substance than another.
- POOL 33 | p3 | hard | 3 | a volcanic eruption cannot fracture quartz in the same way
- POOL 34 | p3 | hard | 0 | the birds could not find enough food outside the forests
- POOL 35 | p3 | medium | 0 | Yes, because Scientist 2 says the forests shrank over that time.
- POOL 36 | p3 | hard | 1 | Scientist 1: the birds lived on there. Scientist 2: the birds died out too.
- POOL 37 | p3 | easy | 1 | The exposed puddle's water ends up warmer than the sheltered one's
- POOL 38 | p3 | medium | 1 | decrease, since lizards would no longer live as long
