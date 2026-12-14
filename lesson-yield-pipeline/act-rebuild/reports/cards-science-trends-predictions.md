# Cards: science-trends-predictions (act-science-trends-predictions-act)

Files:
- prisma/card-seeds/cards-act-science-trends-predictions.json (16 cards, loaded locally: created 16)
- src/data/flashcard-checks/topics/act-science-trends-predictions-act.ts (16 first checks)
- src/data/flashcard-checks/variants/act-science-trends-predictions-act.p1.ts (56 further questions)

## Card fronts (lesson order)
Part 1, describing trends
1. [concept] A table gives y-values 50, 38, 29, 23 as x goes 1, 2, 3, 4. How do you decide whether the trend is direct or inverse?
2. [concept] A table lists depth as 20, 15, 10, 5 m and light as 40, 90, 210, 480 lux. What trap does the column order set?
3. [concept] Every choice says y increases. How do you choose between 'at a constant rate', 'then levels off' and 'faster and faster'?
4. [concept] Plant height is 12, 20, 31, 34, 18 cm at fertilizer 0, 2, 4, 6, 8 g/L. What is the trend, and where is the peak?
5. [concept] As concentration goes 1, 2, 4, 8, 16 g/L, reaction time reads 31, 29, 32, 30, 31 s. What does that say about the relationship?
6. [concept] A table varies string length in some trials and bob mass in others. Which trials show the effect of mass on swing time?

Part 2, interpolation and extrapolation
7. [calc] Salt dissolved is 30 g at 40°C and 54 g at 80°C. How do you interpolate the mass at 60°C?
8. [calc] Salt dissolved is 22 g at 20°C and 30 g at 40°C. At about what temperature would 26 g dissolve, and what is the trap?
9. [calc] A candle is 24, 21, 18, 15 cm tall at 0, 10, 20, 30 min. How do you extrapolate its height at 50 min?
10. [calc] Bacteria counts are 5, 10, 20, 40 thousand at hours 0, 1, 2, 3. What is the count at hour 5, and what is the trap?
11. [concept] The gains in a table are shrinking (40, 20, 10), or the quantity is a percent, a mass or a cooling temperature. What limits your extrapolation?
12. [calc] The x-values in a table are unevenly spaced (0, 5, 15, 30 or 1, 2, 4, 8). What must you do before extending or judging the trend?
13. [calc] A tank drains 3 L/min and holds 30 L at minute 10. When is it empty, and what is the trap?

Part 3, new trials and matching graphs
14. [concept] 'If a seventh trial had been run with...' The table has trials on two floors at several ramp heights. Which rows do you use?
15. [concept] A new trial changes two conditions at once, beyond anything tested. How do you predict its result?
16. [concept] A question gives a table and four graphs. What four checks pick the matching graph?

## Check questions
- First checks: 16 (key positions 4/4/4/4)
- Variants: 56 (6 calc cards x 6 + 10 concept cards x 2; key positions 14/14/14/14)
- Total: 72. Every Science item carries its own small markdown table or a fully described graph; all arithmetic is head arithmetic.

## Validators (final lines)
- validate.ts: `act-science-trends-predictions-act: 16 checks for 16 cards | key positions 4/4/4/4` / `OK` (no warns)
- validate-variants.ts: `act-science-trends-predictions-act.p1: 56 further questions for 16 of 16 cards (calc 6, concept 10) | key positions 14/14/14/14` / `OK` (no warns)

## Unsure
- Card 11 first check (sugar cube, "0.0 g at 5 min"): the key rests on the physical limit; a literal "trend continues" reader could argue −2.0 g, though the card and lesson teach the limit explicitly.
- Card 11 variant 1 (clover, "between 79% and 90%"): the key is an estimate from shrinking gains (about 85%); the next range starts at 90%, so the margin is fair but not huge.
- Card 15 variant 1 (ramp height + ball mass): one change has no effect rather than both pushing the same way; this is a small stretch of the lesson's worked example, which only shows two changes in the same direction.
- Card 13 has one variant (laptop charge) that asks for the extra minutes on purpose, so "report the extra time" is correct there; this tests reading the question, the reverse of the card's trap.
