# Cards: act-math-pacing-strategy-act

16 cards (`prisma/card-seeds/cards-act-math-pacing-strategy.json`), loaded locally: created 16.

## Card fronts (lesson order)
1. [concept] First pass on ACT Math: you have read a question twice, or spent about 90 seconds, and still have no plan. What do you do?
2. [calc] ACT Math gives 45 questions in 50 minutes. About how long is that per question, and which question should you have reached by minutes 19, 31 and 43?
3. [concept] A rectangle problem asks for the area, and the width and length you find on the way are both answer choices. How do you avoid the partial answer?
4. [calc] The question gives $3x + 1 = 13$ and asks for the value of $3x - 5$. Do you solve for $x$?
5. [calc] 1 yard = 3 feet. How many square feet are in 1 square yard, and how many cubic feet are in 1 cubic yard?
6. [concept] A question asks which choice is NOT a solution (or uses EXCEPT or LEAST). How do you work it, and what is the trap?
7. [concept] The choices are plain numbers and the question asks for one value, such as how many adult tickets were sold. What is the backsolving method?
8. [concept] The choices are solution sets for an equation with a square root, such as $\sqrt{x + 12} = x$. Why test each value in the original equation?
9. [concept] The choices contain variables, or the question says 'in terms of'. How do you plug in numbers, and which numbers do you avoid?
10. [calc] A price is raised 20% and then cut 20%. What is the overall change, and what number do you start with?
11. [concept] If $0 < x < 1$, which is greatest: $x$, $x^2$, $x^3$ or $\sqrt{x}$? How do you decide fast?
12. [concept] The choices are 2, 20, 200 and 2,000. What do you do before you compute?
13. [concept] You type $8 + 12 \div 7 - 2$ for $\frac{8 + 12}{7 - 2}$, type $-3^2$ for $(-3)^2$, and get about $-39.5$ for $40 \sin 30^{\circ}$. What fixes each?
14. [concept] Your answer is $\sqrt{48}$ but the choices are in simplest radical form, or a question asks for a maximum height. How can the calculator settle it?
15. [concept] A word or geometry problem gives no figure, or a ladder's base slides out. What do you draw, and what do you never do with a given figure?
16. [calc] Of 40 students, 22 play a sport, 15 are in band and 6 do both. How many do neither, and what is the trap?

## Check questions
- First checks: 16 (`src/data/flashcard-checks/topics/act-math-pacing-strategy-act.ts`), key positions 4/4/4/4.
- Variants: 52 (`src/data/flashcard-checks/variants/act-math-pacing-strategy-act.p1.ts`): 5 calc cards x 6 + 11 concept cards x 2. Key positions 13/13/12/14.
- Total: 68.

## Validators (final lines)
- `validate.ts act-math-pacing-strategy-act`: `16 checks for 16 cards | key positions 4/4/4/4` / `OK` (no warns)
- `validate-variants.ts act-math-pacing-strategy-act.p1`: `52 further questions for 16 of 16 cards (calc 5, concept 11) | key positions 13/13/12/14` / `OK` (no warns)

## Unsure
- Card 2 (pacing) is calc; its checks are head-arithmetic pacing scenarios built on the lesson's checkpoints (20 by 19, 30 by 31, 40 by 43). They use "a 45-question, 50-minute math test" so the stems do not name the exam.
- Card 3's checks are short word problems where the trap is a partial answer ("how many more", "remain", minutes vs hours). They test the strategy through math, not by asking about it.
- Card 1, variant 2 (second-pass order): keyed "12, then 27, then 38" (easiest first). "27, then 12, then 38" would also be defensible, so it is deliberately not offered as a choice.
- Card 15 merges three lesson moves (draw and label, draw both positions / shared segment, not to scale) into one card, and card 14 merges decimal matching with graphing; both backs are near the three-sentence limit.
- Card 11's first check (if $a^2 = b^2$, which must be true) is a "must be true" item that relies on trying negatives, the card's second sentence rather than its headline example.
