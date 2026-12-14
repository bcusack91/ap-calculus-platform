# Cards: science-combining-figures (act-science-combining-figures-act)

16 cards in `prisma/card-seeds/cards-act-science-combining-figures.json`, loaded locally (created 16). In lesson order:

Part 1, Bridging Two Figures
1. (concept) Table 1 gives the salinity of the water at four sites. Table 2 gives the percent of brine shrimp eggs that hatch at different salinities. How do you find the hatching rate at Site 3?
2. (concept) Going from Table 1 (month to water temperature) to Table 2 (water temperature to dissolved oxygen), you read 18°C for June. One answer choice is 18. Why is it there?
3. (concept) Table 1 lists altitudes from lowest to highest, so its pressures fall. Table 2 lists pressures from lowest to highest. Your altitude is in the third row of Table 1. Can you read the third row of Table 2?
4. (concept) A question gives the result (water boiled at 97°C) and asks for the altitude. ... Where do you start?
5. (concept) Figure 1's curve rises to a peak and then falls. A question gives a y-value on that curve and asks, through Table 1, for the matching condition. What should you expect?
6. (concept) Table 1 lists Samples W, X, Y, Z with their sand content. Figure 1's bars, left to right, are X, Z, W, Y. ... What do you do?

Part 2, Comparing and Ranking
7. (concept) Species 1's growth rises from Week 1 to Week 4. Species 2's ... Over which weeks did both rise, and what is the trap?
8. (calc) Enzyme P's activity ... Enzyme Q's ... At which temperature do the two activities differ most?
9. (concept) From Week 2 to Week 4, Plant A grew from 20 cm to 30 cm and Plant B from 8 cm to 24 cm. Which plant was taller at Week 4, and which increased more?
10. (concept) A question asks for the solutions 'from highest to lowest freezing point,' and the table's first column is salt content. ... what two things do you fix, and what shortcut cuts the choices?
11. (concept) Four freezing points are −2.4, −1.8, −1.2 and −0.6°C. Which is the lowest, and what happens if you rank by the size of the digits?
12. (calc) Samples are to be ranked by density (mass divided by volume). ... What do you do first?

Part 3, Using the Passage Text with a Figure
13. (concept) The passage says water is called hard when its calcium is 'above 120 mg/L.' One well has exactly 120 mg/L. ...
14. (concept) 'Of the wells with hard water, which had the lowest sodium?' Well 2 ... How do you work, and is Well 2 the answer?
15. (calc) Each dish started with 40 seeds. At 25°C, 34 seeds of grass 1 and 28 seeds of grass 2 germinated. How many grass seeds at 25°C had not germinated?
16. (concept) A question says 'Based on the passage and Table 1' and asks about 'the grasses,' ... What does the wording promise, and what do you do?

## Check questions
- First checks: 16 (`src/data/flashcard-checks/topics/act-science-combining-figures-act.ts`), key positions 4/4/4/4.
- Variants: 44 (`src/data/flashcard-checks/variants/act-science-combining-figures-act.p1.ts`): 3 calc cards x 6, 13 concept cards x 2; key positions 11/11/11/11.
- Total: 60. Every item carries its own markdown table(s) or a fully described graph (points listed); no calculator needed.

## Validators (final lines)
- `validate.ts act-science-combining-figures-act`: `16 checks for 16 cards | key positions 4/4/4/4` / `OK` (no warns)
- `validate-variants.ts act-science-combining-figures-act.p1`: `44 further questions for 16 of 16 cards (calc 3, concept 13) | key positions 11/11/11/11` / `OK` (3 warns left, all genuinely different: frog jump-distance rise-and-fall curve vs the exit/30+ lake-depth items at 0.46; floating-blocks density vs the exit mineral-density ranking at 0.47)

## Unsure
- Card 11 variant (elevations) uses real places (Dead Sea shore −430 m, Death Valley −86 m, Lake Eyre −15 m, New Orleans −2 m); the figures are standard rounded values but a reviewer may prefer invented labels.
- Card 15 variant (coolant, 2.0 L start): the "1,648 mL" distractor (subtracting 2 without converting) is the weakest distractor in the set.
- Card 12 is marked calc (derived value before ranking) per the brief's "how to compute X from a table" rule; its six variants each compute a different derived value (change, fraction, density, speed, increase across two tables, efficiency).
- Cards 8 and 11 fronts reuse the lesson's own worked examples (enzymes, freezing points) almost verbatim; the checks themselves use new data.
