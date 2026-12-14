# Cards: reading-inferences (act-reading-inferences-act)

16 cards in `prisma/card-seeds/cards-act-reading-inferences.json`, loaded locally (created 16). All concept (ACT Reading), in lesson order:

Part 1, The Supported Inference
1. (concept) A stem reads 'It can reasonably be inferred that...'. How far beyond the passage's words may the right answer go?
2. (concept) In the prove-it test, what sentence do you finish for each inference choice, and what must fill the blank?
3. (concept) A passage mentions a dusty trophy case and, separately, that the newest championship banner is dated 1987. How do inference answers usually get built?
4. (concept) An inference choice would very likely be true in real life (a new bridge could bring tourists), but no sentence in the passage points to it. Keep it or cross it out?
5. (concept) Two inference choices point the same way, but one says 'every' and the other says 'many'. A trend held in five of six years. Which wording wins, and why?
6. (concept) What are the three kinds of wrong answer on an inference question?
7. (concept) A study finds two things together (frogs did better at ponds beside unmowed fields), and the scientist names another possible reason. What may the supported answer say?

Part 2, Feelings and Motives in Narrative
8. (concept) A narrative question asks what a character feels. What do you do before reading the answer choices?
9. (concept) A character says the recital 'didn't matter' but practices the same bars before six and cannot eat breakfast. Which do you trust, the words or the actions?
10. (concept) A man goes pale while reading a letter. What may you infer, and what is the tempting wrong answer?
11. (concept) A stem asks why a character most likely does something ('in order to...'). Where in the passage do you look for the motive?
12. (concept) A shopkeeper who 'could find any bolt in the dark' keeps asking his grandson where things are, and by March the boy knows the whole store. Why is 'his memory is failing' the trap?

Part 3, Assumptions and Generalizations
13. (concept) A stem asks what a scientist's conclusion 'depends on the assumption that...'. What question do you ask to find the assumption?
14. (concept) How do you test whether an answer choice is the assumption an argument needs?
15. (concept) A stem says 'Based on the passage, X can best be described as...'. What must the right answer do with the details?
16. (concept) A description of a person or pattern fits the passage's most vivid detail but clashes with two other details. Is it the generalization?

## Check questions
- First checks: 16 (`src/data/flashcard-checks/topics/act-reading-inferences-act.ts`), key positions 4/4/4/4.
- Variants: 32 (`src/data/flashcard-checks/variants/act-reading-inferences-act.p1.ts`), 2 per concept card, key positions 8/8/8/8.
- Total: 48. Every item carries an original passage of roughly 40-90 words.

## Validators (final lines)
- `validate.ts act-reading-inferences-act`: `16 checks for 16 cards | key positions 4/4/4/4` / `OK` (no warns)
- `validate-variants.ts act-reading-inferences-act.p1`: `32 further questions for 16 of 16 cards (calc 0, concept 16) | key positions 8/8/8/8` / `OK` (no warns)

## Unsure
- Card 12 variant (Coach Dalla): "keep her street clothes dry" is a surface distractor; the ending (swimmers can explain the turn) and her morning swims make the teaching motive the clear answer, but it is the softest distractor in the set.
- Card 14 variant (Ferris parking fee): keyed assumption "Many downtown drivers live near a bus line" is the best of the four, though a reviewer might prefer an assumption phrased as "drivers would switch rather than pay".
- Cards 5 and 7 overlap a little (both touch "causes" as too strong); card 5 focuses on quantity words, card 7 on linked vs caused.
