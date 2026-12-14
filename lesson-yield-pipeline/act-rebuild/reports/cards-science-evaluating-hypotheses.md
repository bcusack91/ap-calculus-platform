# Cards: act-science-evaluating-hypotheses-act

16 cards (prisma/card-seeds/cards-act-science-evaluating-hypotheses.json), loaded locally: created 16.

## Card fronts (lesson order)
1. concept: A Science question gives a claim, a table and four choices: two begin 'Yes' and two begin 'No'. What are the four steps of the method?
2. concept: Two choices give the same true reason ... one after 'Yes' and one after 'No'. How do you choose?
3. concept: A claim says seeds sprout 'sooner' with more water, and the table column is 'Days to germinate'. What does a larger number mean?
4. concept: A hypothesis says, 'As X increases, Y increases.' What does it predict, and which results contradict it?
5. concept: A hypothesis says, 'X has no effect on Y.' Which results contradict it, and do 2.00 s and 2.01 s count as a change?
6. concept: A hypothesis says, 'Y depends only on X.' What kind of result contradicts it?
7. concept: A hypothesis links two variables, and one choice reports a result about a third variable ... support or contradict?
8. concept: 'Which conclusion is supported by the results?' What four faults let you reject a choice at once?
9. concept: One choice says only 'mass was greater at 600 lux than at 200 lux' ... Why is the modest one often right?
10. concept: Every trial was run at 25°C, and only plant height was recorded. What can the results not show?
11. concept: Researchers only counted lakes (motorboats vs frogs). What kind of conclusion is justified?
12. concept: A question asks for 'another explanation' of a pattern found in records. What must the right choice do, and what two traps sit beside it?
13. concept: 'Suppose a later trial showed...' How do you decide whether a new finding supports or weakens a hypothesis?
14. calc: The stem gives a rule (cutoff or ratio). How do you test a row against it?
15. concept: Alloy S both denser and higher melting point. When is a claim joined by 'and' or 'both' supported?
16. calc: A claim names an amount ('more than twice', 'cut in half each time the length doubled'). How do you test it?

## Check questions
- First checks: 16 (src/data/flashcard-checks/topics/act-science-evaluating-hypotheses-act.ts), key positions 4/4/4/4.
- Variants: 40 (src/data/flashcard-checks/variants/act-science-evaluating-hypotheses-act.p1.ts): 14 concept x 2 + 2 calc x 6, key positions 10/10/10/10.
- Total 56. Every question has its own short study, a claim, and a markdown table or a fully described graph (3 described graphs). Head arithmetic only.

## Validators (final lines)
- validate.ts: `act-science-evaluating-hypotheses-act: 16 checks for 16 cards | key positions 4/4/4/4` / `OK` (no warns)
- validate-variants.ts: `act-science-evaluating-hypotheses-act.p1: 40 further questions for 16 of 16 cards (calc 2, concept 14) | key positions 10/10/10/10` / `OK` (no warns; a water-hardness rule item that drew a 0.50 warn against the Foundations lesson was replaced with a sports-drink item)

## Unsure
- Card 7 (unmentioned variable) and card 10 (constant factor / unmeasured) are close cousins; their questions take different angles but a reviewer may want them merged.
- Card 5 first check and its music-volume variant rest on judging 1-2 point differences as scatter; fair per the lesson, but the judgement is qualitative.
- Card 11 variant "Which follow-up study could best show cause" (add lights to matched streets) assumes students accept a field experiment as a controlled experiment.
- Two "NOT" stems (card 7 variant 2, card 12 variant 2; card 10 variant 2 uses "can NOT answer").
