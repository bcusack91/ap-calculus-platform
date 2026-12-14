# Cards + card checks: act-english-word-choice-concision-act

## Cards (16, all concept), lesson order
1. All four choices say the same thing, some in more words and some in fewer. What is being tested, and which choice wins? (concept)
2. 'returned back', 'first began', 'an annual event each year': what error do these share, and how do you fix it? (concept)
3. 'The barn was built in 1902. [More than a century old, the] building still shelters forty cows.' Why is 'The' the best choice? (concept)
4. Give the concise form of 'due to the fact that', 'in order to', 'at this point in time', 'has the ability to' and 'the reason is because'. (concept)
5. One choice reads 'DELETE the bracketed portion.' How do you test it? (concept)
6. When is the shortest choice wrong on a concision question, and in what order do you check the choices? (concept)
7. 'The drought had a lasting [affect] on the orchards.' Affect or effect, and what is the quick test? (concept)
8. 'fewer' or 'less', 'number' or 'amount': how do you choose? (concept)
9. 'The river is wider then the creek' and 'They could of won': what is wrong with each? (concept)
10. The four choices differ only in a preposition (of, to, on, for). How do you decide? (concept)
11. 'The lighthouse lamp [emits] a beam.' The other choices are 'expels', 'ejects' and 'evicts'. How do you choose among near-synonyms? (concept)
12. 'Over thousands of years, the river [made] a deep canyon.' The choices are 'made', 'carved', 'did' and 'chopped'. Which wins, and why? (concept)
13. 'Which choice best maintains the tone of the passage?' What are the two kinds of wrong answer? (concept)
14. 'The coach admired how [stubborn] the players were.' Three choices have the right dictionary meaning. How do you pick? (concept)
15. 'Which choice most effectively combines the sentences?' What does the best answer do, and what four wrong-answer types do you check for? (concept)
16. The two sentences to be combined state a contrast. What must a correct combination keep? (concept)

Sections covered: ewc1-redundancy (1-3), ewc1-wordy (4-6), ewc2-confused (7-10), ewc2-precise (11-12), ewc3-tone (13-14), ewc3-combine (15-16).

## Check questions
48 in total: 16 first checks plus 32 variants (2 per concept card). Context included the 38 exit-pool items plus the 12 lesson practice and 6 entrance items (56).

## Validators (final lines)
- `validate.ts act-english-word-choice-concision-act`: `16 checks for 16 cards | key positions 4/4/4/4` / `OK` (no warns)
- `validate-variants.ts act-english-word-choice-concision-act.p1`: `32 further questions for 16 of 16 cards (calc 0, concept 16) | key positions 8/8/8/8` / `OK` (no warns)

## Unsure
- Card 4 bundles five wordy phrases plus "the reason is because" (merged to stay at 16 cards); it is a list card, though its checks apply each item.
- Card 16 front was reworded once after loading (renameFrom used, then removed); the local DB holds the new front.
- Card 6, variant 2 ("free for children under twelve"): "for children" is keyed wrong because it drops the age limit; grammatical, so the call rests on meaning.
- Card 11, variant 1: "extracted" (dentist) as the near-synonym keep; "evicted/expelled/deported" all mean removing, but belong with other objects.
- Card 13, variant 2 asks which phrase is too inflated; "the way the bridge was built" is plain but slightly wordier, keyed as fitting the tone.
