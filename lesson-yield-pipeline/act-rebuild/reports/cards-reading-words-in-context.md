# Cards: act-reading-words-in-context-act

16 cards (prisma/card-seeds/cards-act-reading-words-in-context.json), loaded locally: created 16.
All cards are concept (2 further questions each). Lesson order: Part 1 method (1-3), Part 1 clues (4-7), Part 2 phrases (8-9), Part 2 figurative (10-11), Part 3 word choice (12-14), Part 3 close choices (15-16).

1. concept: A Reading stem asks what a word 'most nearly means'... What kind of word should you expect, and what is the real question?
2. concept: What are the four steps of substitute and reread on a words-in-context question?
3. concept: Rock is 'sound enough to carry a road'... Why can you not answer from memory?
4. concept: 'Her reply was terse: three words.' What kind of clue follows the colon...?
5. concept: 'Although the first act dragged, the second was brisk.' What kind of clue is 'although'...?
6. concept: 'Thin' describes a person in one sentence and a piece of evidence in another...
7. concept: A passage praises a short book as 'economical'... A choice says 'stingy'... Keep it or reject it?
8. concept: A stem asks what a phrase such as 'the long way round' most nearly refers to...
9. concept: What are the two traps on a 'the phrase X most nearly refers to' question?
10. concept: A writer says 'the meeting was a storm'. What three steps turn a metaphor or simile into plain terms?
11. concept: A captain says ... he 'had seen this weather before'. One choice says he had sailed through many storms...
12. concept: The same small room can be called 'cozy' or 'cramped'...
13. concept: What is the swap test for a question such as 'the author's use of the word X most strongly suggests'?
14. concept: A council 'processed forty residents' at a hearing... What trap is this?
15. concept: Two choices on a words-in-context question both seem close. What three tests separate them?
16. concept: Mockery fades into 'guarded respect'... Why is 'wholehearted' wrong...?

## Check questions
- First checks: 16 (src/data/flashcard-checks/topics/act-reading-words-in-context-act.ts), key positions 4/4/4/4.
- Variants: 32 (src/data/flashcard-checks/variants/act-reading-words-in-context-act.p1.ts), key positions 8/8/8/8.
- Every item carries an original 40-90 word passage; every tested word is new to the topic (none of the exit-pool, lesson or entrance words reused).

## Validators
- validate.ts: `act-reading-words-in-context-act: 16 checks for 16 cards | key positions 4/4/4/4` / `OK` (no warns)
- validate-variants.ts: `act-reading-words-in-context-act.p1: 32 further questions for 16 of 16 cards (calc 0, concept 16) | key positions 8/8/8/8` / `OK` (no warns)

## Possibly unsure
- Card 9 variant ("the toll we paid"): asks which trap a student fell into; "nearest noun" is the intended wrong option, but "highway" does appear in the passage, so a solver could hesitate. The student's reading (a road fee) is clearly the literal dictionary sense.
- Card 11 variant (Coach Ferris) and card 14 variant ("crowned") ask which choice is the trap, so three options are acceptable readings and the key is the one flawed reading. Fair, but a different shape from the usual item.
