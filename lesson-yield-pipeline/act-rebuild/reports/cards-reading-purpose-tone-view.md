# Cards: act-reading-purpose-tone-view-act (Purpose, Tone & Point of View)

Cards: `prisma/card-seeds/cards-act-reading-purpose-tone-view.json` (16, loaded locally: created 16).
Checks: `src/data/flashcard-checks/topics/act-reading-purpose-tone-view-act.ts` (16) and
`src/data/flashcard-checks/variants/act-reading-purpose-tone-view-act.p1.ts` (32). 48 check questions in all, every one with its own original passage.

## Card fronts (in lesson order)
Part 1, purpose
1. [concept] A main-purpose choice is a verb plus a subject. How do you pick the right verb family?
2. [concept] A purpose choice has a fitting verb, but its subject matches only one sentence of the passage. Keep it or reject it?
3. [concept] 'The author most likely mentions X in order to...' What is the deletion test?
4. [concept] A passage states a cost or drawback, and the next sentence begins 'Yet' and lists benefits. What job does the drawback do?
5. [concept] A choice for 'The author mentions the 1953 storm in order to...' reads 'give the date of a storm'. Why is it a trap?

Part 2, tone
6. [concept] A tone question asks for the author's attitude. What two things do you judge, and in what order?
7. [concept] An author praises someone calmly, through plain facts. Two choices are 'quiet admiration' and 'breathless worship'. Which fits, and what is the trap?
8. [concept] A tone choice is a pair, such as 'admiring, with reservations'. How do you test it?
9. [concept] An author writes 'Admittedly, the plan is expensive' and spends the rest of the passage backing the plan. What is the main attitude?
10. [concept] A narrator jokes about a relative's odd habits but has kept every note the relative wrote. Mockery or affection?
11. [concept] A writer calls a parking plan 'a masterpiece', then notes nine thousand fans and four thousand spaces. How do you read 'masterpiece'?

Part 3, point of view
12. [concept] An adult narrator recalls being fifteen. A question asks how the narrator felt at fifteen. What is the trap, and what marks the gap?
13. [concept] A passage uses 'she' throughout and reports only one character's thoughts, while other people's feelings are only guessed at. What point of view is it?
14. [concept] A character calls a family quilt 'just an old blanket' but will not let anyone else fold it. Which shows the real attitude, the words or the actions?
15. [concept] On an author's-view question, a choice repeats a claim that appears almost word for word in the passage. Why might it still be wrong?
16. [concept] In a passage that reports other people's opinions, where does the author's own view usually appear, and what do you ask about each reported view?

## Validators (final lines)
- `validate.ts`: `act-reading-purpose-tone-view-act: 16 checks for 16 cards | key positions 4/4/4/4` / `OK`
- `validate-variants.ts`: `act-reading-purpose-tone-view-act.p1: 32 further questions for 16 of 16 cards (calc 0, concept 16) | key positions 8/8/8/8` / `OK`
No warnings.

## Notes / unsure
- Card 6 also carries "no charged words means objective" (no separate objective card, to stay at 16 cards).
- Card 5 ("is vs does" trap): to keep keys unambiguous, its checks ask which choice names the detail's job, or diagnose a student's content-only answer, instead of planting a true-but-content-only option as the lone wrong choice. In the Brisco fair item the content-only distractor ("record the date of a fair") is also factually unsupported (no date given).
- Card 13 first check asks which added sentence keeps the point of view; one variant ("the narrator is best described as") is the same question type as an exit item (Ama passage) but with a different passage and differently worded options.
- Card 12 variant (sister: "bitter then; sympathetic now") shares its then/now pair format with an exit item; the passage and wording differ.
