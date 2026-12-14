# Cards: act-science-pacing-strategy-act

16 cards (`prisma/card-seeds/cards-act-science-pacing-strategy.json`), loaded locally: created 16.

## Card fronts (lesson order)
1. [calc] ACT Science gives 40 questions in 40 minutes. How much time does a passage with 7 questions get, and when do you check the clock?
2. [concept] A Science passage is either data representation, research summaries or conflicting viewpoints. On which formats do you go straight to the questions, and on which do you read everything first?
3. [concept] A stem reads 'According to Table 2, what was the oxygen level (mg/L) at 30°C?' What three directions does it give you?
4. [concept] You find one of the four choices printed in the table. Why is that not enough to pick it?
5. [concept] A passage has three figures, and the stem does not say which one to use. How do you find the right figure?
6. [concept] A stem reads 'For the mass that stretched the spring 8 cm, how long did 10 bounces take?' The stretch and the bounce times are in different tables. How do you work it?
7. [concept] A passage is about an enzyme, a mineral or a species you have never heard of. Do you need to understand the name?
8. [concept] A choice states a fact you know is true from biology class, but the passage never measures or mentions it. Do you pick it?
9. [concept] On a conflicting-viewpoints passage, what do you write down after reading each scientist's view?
10. [concept] A question describes a new finding and asks which scientist's explanation it supports. How do you test it?
11. [concept] A conflicting-viewpoints choice states an idea from the passage correctly. What trap must you still check for?
12. [concept] Inside one Science passage, which questions do you answer first, and what do you do when the passage runs over its budget?
13. [concept] Each choice joins two claims, such as 'the time fell, and it was shorter in stirred water.' How do you check them quickly?
14. [concept] A question asks for the result at a condition between two tested ones, 'most likely closest to'. How do you cut choices before you calculate?
15. [concept] The choices are two 'Yes, because...' and two 'No, because...'. What do you check first?
16. [concept] You have been stuck on one Science question for a minute, and later the last minute of the section arrives with questions still blank. What do you do in each case?

## Check questions
- First checks: 16 (`src/data/flashcard-checks/topics/act-science-pacing-strategy-act.ts`), key positions 4/4/4/4.
- Variants: 36 (`src/data/flashcard-checks/variants/act-science-pacing-strategy-act.p1.ts`): 1 calc card × 6 + 15 concept cards × 2. Key positions 9/9/9/9.
- Total: 52.

## Validators (final lines)
- `validate.ts act-science-pacing-strategy-act`: `16 checks for 16 cards | key positions 4/4/4/4` / `OK` (no warns)
- `validate-variants.ts act-science-pacing-strategy-act.p1`: `36 further questions for 16 of 16 cards (calc 1, concept 15) | key positions 9/9/9/9` / `OK` (no warns)

## Unsure
- Card 1 is marked calc because it states a numerical rule (a minute per question, the set's question count as its budget); its seven checks are head-arithmetic pacing problems. One variant (31 minutes used, 9 questions left, "exactly on pace") has a weak "1 minute behind" distractor.
- Several concept checks are strategy scenarios (what to do next, which plan, which note) rather than ACT-style data items; the brief allows this for strategy cards. Card 13's second variant ("why checking only the first half loses the point") and Card 12's second variant (hard question vs three lookups) lean toward recall of the reason.
- Card 10, second variant: the finding matches both students' predictions, keyed "both students." The stem says "consistent with" rather than "supports" to keep the key safe.
- Card 8, first variant: "drought week" means less than 1.0 cm, so a week with exactly 1.0 cm does not count (key: 2 weeks). This depends on reading "less than" strictly, which is the point of the card.
