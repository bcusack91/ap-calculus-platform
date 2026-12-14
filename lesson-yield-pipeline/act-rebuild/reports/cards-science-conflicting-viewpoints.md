# Cards: act-science-conflicting-viewpoints-act

Seed: `prisma/card-seeds/cards-act-science-conflicting-viewpoints.json` (16 cards, loaded locally: created 16).

## Card fronts (lesson order)
1. On a data passage you go straight to the questions. What do you do first on a Conflicting Viewpoints passage, and what do you write? (concept)
2. 'According to Scientist 2...' One choice is exactly what Scientist 1 says. Why is it so tempting, and how do you avoid it? (concept)
3. A view says something you learned in science class is false. A question asks what that view says. Which answer do you pick? (concept)
4. 'Scientist 1 and Scientist 2 would most likely agree that...' Where does the right answer usually come from? (concept)
5. On an agreement question, a choice is stated clearly by Scientist 1 and never mentioned by Scientist 2. Does it count? (concept)
6. 'The two scientists differ most clearly about whether...' Where do you look? (concept)
7. A new finding is about something a view never mentions. Does it weaken that view? (concept)
8. The choices are 'supports 1 and weakens 2', 'supports 2 and weakens 1', 'supports both' and 'irrelevant to both'. How do you decide? (concept)
9. 'Which finding would support Scientist 1's view but not Scientist 2's view?' What two tests must the right finding pass? (concept)
10. On a 'supports X but not Y' question, what three kinds of wrong choice keep appearing? (concept)
11. Three students give views. 'This result is consistent with the explanations of which students?' How do you work it? (concept)
12. 'Based on Scientist 2's explanation, if X were done, the result would most likely be...' What are the three steps? (concept)
13. 'Which explanation of this result is most consistent with Scientist 2's view?' How do you choose, and what is the trap? (concept)
14. 'Scientist 2's view depends on the assumption that...' How do you test each choice? (concept)
15. 'Does this finding support Scientist 1's view?' with two Yes and two No choices. What are the two steps? (concept)
16. How long do you read a Conflicting Viewpoints passage, and which of its questions do you answer first? (concept)

## Check questions
- First checks: 16 (`src/data/flashcard-checks/topics/act-science-conflicting-viewpoints-act.ts`), key positions 4/4/4/4.
- Variants: 32 (`src/data/flashcard-checks/variants/act-science-conflicting-viewpoints-act.p1.ts`), 2 per concept card, key positions 8/8/8/8.
- Total: 48. Every question carries its own short original set of views (two or three students, scientists or hypotheses); no calculation needed.

## Validators (final lines)
- `validate.ts`: `act-science-conflicting-viewpoints-act: 16 checks for 16 cards | key positions 4/4/4/4` / `OK` (no warns)
- `validate-variants.ts`: `act-science-conflicting-viewpoints-act.p1: 32 further questions for 16 of 16 cards (calc 0, concept 16) | key positions 8/8/8/8` / `OK` (no warns)

## Notes / unsure
- Card 3 (outside-knowledge trap) questions deliberately key a scientifically false claim as the view's answer (Earth nearest the Sun in July; heavier ball falls faster; maggots from rotting meat). The explanations say so; a reviewer should confirm this framing is wanted.
- Card 16 (pacing) questions are about question order and reading time; they carry a short three-hypothesis passage but do not test its content.
- Card 10's checks ask the student to label a wrong choice by kind (shared observation, views swapped), which is a little meta for the ACT but is the card's point.
