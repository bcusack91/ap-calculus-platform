# Cards: act-english-pacing-strategy-act

16 cards (`prisma/card-seeds/cards-act-english-pacing-strategy.json`), loaded locally: created 16.

## Card fronts (lesson order)
1. [concept] The four choices are the same verb in different tenses, and each is good English on its own. Where is the answer?
2. [concept] The choices are 'it,' 'they,' 'this' and 'one.' Where do you look to decide?
3. [concept] A bracketed transition word opens a sentence. What must you read before you choose it?
4. [concept] Before you decide which choice sounds best, what one question do you ask about the four choices?
5. [concept] Three choices use a plural verb ('are,' 'were,' 'have been') and one uses a singular verb. What is tested, and what is your one job?
6. [concept] The choices differ in two places, such as an apostrophe and a verb. How do you work through them?
7. [concept] NO CHANGE is offered. How often is it the answer, and when do you choose it?
8. [concept] The original sounds stiff, like 'Had the rain stopped earlier' or 'the neighbor to whom the letter was addressed.' What do you ask?
9. [concept] All four choices are grammatical and mean the same thing. Which one wins, and which choice do you test first when it is offered?
10. [concept] A shorter choice is available. What three checks must it pass before you take it over a longer one?
11. [calc] ACT English gives 50 questions in 35 minutes. How long is that per question, and where should you be at 17 minutes?
12. [concept] On your first pass, a question still has you stuck after a minute. What do you do?
13. [concept] A question has a stem, such as 'Which choice best shows that the repair was difficult work?' How do you choose among three good sentences?
14. [concept] 'Me and my sister went,' 'could of' and 'the reason is because' all sound right. How do you check forms like these?
15. [concept] You spot an error and find a choice that fixes it. What must you do before moving on?
16. [concept] 'Should the writer add this sentence?' You decide the answer is No, and two choices say No. How do you pick?

## Check questions
- First checks: 16 (`src/data/flashcard-checks/topics/act-english-pacing-strategy-act.ts`), key positions 4/4/4/4.
- Variants: 36 (`src/data/flashcard-checks/variants/act-english-pacing-strategy-act.p1.ts`): 1 calc card × 6 + 15 concept cards × 2. Key positions 8/11/8/9.
- Total: 52.

## Validators (final lines)
- `validate.ts act-english-pacing-strategy-act`: `16 checks for 16 cards | key positions 4/4/4/4` / `OK` (no warns)
- `validate-variants.ts act-english-pacing-strategy-act.p1`: `36 further questions for 16 of 16 cards (calc 1, concept 15) | key positions 8/11/8/9` / `OK` (no warns)

## Unsure
- Card 11 (pacing) is marked calc because it states a numerical rule (42 s per question, the 17-minute checkpoint); its six variants are head-arithmetic pacing problems. The card's checkpoint is "near question 25 at 17 minutes" while the exact figure is 17.5 minutes; one variant ("20 minutes, question 25") uses the exact 17.5 and keys "2.5 minutes behind", with "3 minutes behind" (the rounded checkpoint) as a distractor.
- Several concept variants are scenario questions about the strategy (what to do next, which check a choice fails) instead of bracket items. The brief allows this for strategy cards, but they are less ACT-like than the bracket items.
- Card 2, variant 1 ("[their gears]" -> "its gears"): "its" refers back to "the clock" one sentence earlier. "The volunteers' gears" makes no sense, so the key should be safe, but the antecedent is a sentence away by design.
- Card 8, first check ("[Were the bridge] any narrower"): "Was the bridge any narrower" is marked wrong because a hypothetical takes the subjunctive "were". That is the ACT convention, though some speakers would accept "was".
