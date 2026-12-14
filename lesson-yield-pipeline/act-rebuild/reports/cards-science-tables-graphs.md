# Cards: act-science-tables-graphs-act (ACT Science, Reading Tables & Graphs)

16 cards in `prisma/card-seeds/cards-act-science-tables-graphs.json`, loaded locally (created 16).

## Card fronts (lesson order)
1. (concept) Table 1 has columns for height at Day 10 / Day 20 / leaves... three steps of the look-up?
2. (concept) A question gives a result ('the eggs took 14 days to hatch')... how do you read the table? (reverse look-up)
3. (calc) Column headed 'Total mass of sediment in trap (g)', 12, 33, 40... how much entered during Week 3?
4. (concept) A table cell reads 'ND' and another value carries an asterisk (*)...
5. (concept) 'Of the wells deeper than 30 m, which had the highest nitrate level?' order of work, 30 m well?
6. (calc) Axis labeled 0, 20, 40, 60 with one unlabeled gridline between... gridline value, halfway reading?
7. (concept) Bar graph with two bars per soil (dark daily, light weekly)... what do you check first?
8. (concept) Scatterplot of body mass vs heart rate: what one dot stands for, counting with two conditions
9. (concept) Solid, dashed and dotted lines on the same axes: comparing at one time, meaning of a crossing
10. (concept) Left y-axis in °C for the solid line, right y-axis in mg/L for the dashed line
11. (concept) Two graphs with the same axes, stem does not name a figure: picking the right one
12. (concept) Stem describes a result ('began at 1.5 V and was still above 1.1 V after 10 h'): testing choices
13. (concept) Region diagram (temperature vs pressure, 'liquid'/'gas'): state at 200°C and 50 atm
14. (concept) Reversed depth axis (0 m at top): where the surface and deepest water are
15. (calc) Log-scale axis 1, 10, 100, 1,000: effect of one step, fourth vs second gridline
16. (calc) Stacked bar sand/silt/clay: percent silt

## Check questions
- First checks: 16 (`src/data/flashcard-checks/topics/act-science-tables-graphs-act.ts`), key positions 4/4/4/4.
- Variants: 48 (`src/data/flashcard-checks/variants/act-science-tables-graphs-act.p1.ts`): 4 calc cards x 6 + 12 concept cards x 2, key positions 12/13/12/11.
- Total 64. Every question carries its own markdown table or a fully described graph; no calculator needed.

## Validators (final lines)
- `validate.ts act-science-tables-graphs-act`: `16 checks for 16 cards | key positions 4/4/4/4` then `OK` (no warnings).
- `validate-variants.ts act-science-tables-graphs-act.p1`: `48 further questions for 16 of 16 cards (calc 4, concept 12) | key positions 12/13/12/11` then `OK` (no warnings).

## Unsure
- Card 13 first check (hydrangea flower color region diagram): the "deep blue" distractor's trap (guessing from aluminum alone) is weaker than the others.
- Card 11 variant 2 (antibiotic plates, 24 h vs 48 h figures) keeps the lesson's "the asked-for figure is listed second" template by design; it replaced a bean-soaking version that drew a 0.45 similarity warning against the lesson's salt-dissolving item.
- Card 14 variant 2 (ice core) asks where on the graph a point sits rather than for a value; fair but light.
