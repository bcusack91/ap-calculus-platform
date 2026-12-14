# Cards: act-reading-pacing-strategy-act

16 cards (`prisma/card-seeds/cards-act-reading-pacing-strategy.json`), loaded locally: created 16.

## Card fronts (lesson order)
1. [calc] ACT Reading gives 36 questions in 40 minutes on four passages. How long do you spend per passage, how does that time split, and when do you check the clock?
2. [concept] You have about 3 minutes to read a passage before its questions. What are you reading for, and what do you note after each paragraph?
3. [concept] On your first read of a passage, one sentence makes no sense to you. Do you reread it until it does?
4. [concept] Main-idea question: one choice covers only paragraph 2, one makes a claim about small towns in general, and one covers every paragraph's job. Which is right, and what are the other two called?
5. [concept] The four Reading passages usually come as literary narrative, social science, humanities, natural science. Must you work them in that order?
6. [concept] Inside one passage, which questions do you answer first, and which do you leave for last?
7. [concept] A question quotes a character's words and asks what they suggest. How much of the passage do you read, and which choices fail?
8. [concept] A detail question asks why something in the passage happened. What are the three steps of going back to the text?
9. [concept] A choice uses the passage's own words and states something the passage really says, but not what the stem asks. What is this trap, and what do you match instead?
10. [calc] A passage says a ferry first ran in 1948, 'six years after the bridge plan was dropped.' A question asks when the plan was dropped. What is the answer, and which wrong answers wait?
11. [concept] You know from a science class that a choice is true, but you cannot point to any words in the passage that support it. Do you pick it?
12. [concept] A stem reads 'The passage states all of the following EXCEPT that...'. How do you work it, and when in the passage do you do it?
13. [concept] A wrong choice is often nine-tenths right. Which kinds of words do you test first to find the one word that sinks it?
14. [concept] You are stuck between two choices on one question. What do you do, and how long may it take?
15. [concept] Five minutes are left and one passage is still unread. What do you do?
16. [concept] The final minute of the Reading section is running and six questions are still blank. What do you do?

## Check questions
- First checks: 16 (`src/data/flashcard-checks/topics/act-reading-pacing-strategy-act.ts`), key positions 4/4/4/4.
- Variants: 40 (`src/data/flashcard-checks/variants/act-reading-pacing-strategy-act.p1.ts`): 2 calc cards x 6 + 14 concept cards x 2. Key positions 10/10/10/10.
- Total: 56. Every passage is original.

## Validators (final lines)
- `validate.ts act-reading-pacing-strategy-act`: `16 checks for 16 cards | key positions 4/4/4/4` / `OK`
- `validate-variants.ts act-reading-pacing-strategy-act.p1`: `40 further questions for 16 of 16 cards (calc 2, concept 14) | key positions 10/10/10/10` / `OK`

## Unsure
- Card 1 (pacing) and card 10 (arithmetic the passage sets up) are marked calc. Card 1's variants are clock arithmetic scenarios; card 10's are short passages needing one step of arithmetic (ages, "three times as many", halving twice, counting every-four-years events, "a decade before"). Card 10 is a small point in the lesson to carry seven questions.
- Several concept checks are strategy scenarios (which question first, what went wrong, which order) rather than passage items. The brief allows this for strategy topics, but they are less ACT-like.
- Card 16, variant 1 uses expected value (8 random guesses on four choices give about 2 right). Fair, but slightly beyond the lesson's wording ("a blank can never score").
- Card 9, variant 2 (cheetah) uses real-world animal facts stated in an original passage; the question is answerable from the passage alone.
