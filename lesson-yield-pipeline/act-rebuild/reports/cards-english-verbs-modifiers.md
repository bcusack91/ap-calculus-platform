# Cards + card checks: act-english-verbs-modifiers-act

## Cards (16, all concept), lesson order
1. Every choice is a form of the same verb (walks, walked, has walked, will walk). How do you choose? (concept)
2. 'The mill closed in 1970, but the building still stands today.' Why is the change from past to present correct? (concept)
3. 'By the time the bus arrived, the rain ___ stopped.' Which helping verb fills the blank, and why? (concept)
4. 'Rafael has lived here since 2019' but 'Rafael moved here in 2019.' What decides between has and the simple past? (concept)
5. 'The crew had went home' and 'They begun late.' What verb-form rule does each break? (concept)
6. 'If they had checked the forecast, they would of chose a different trail.' What are the two errors? (concept)
7. A sentence opens 'Hoping to win the scholarship,'. What must come right after the comma? (concept)
8. 'The waiter served a steak to the customer that was undercooked.' What is wrong, and how is it fixed? (concept)
9. The choices differ only by -ly ('quick' or 'quickly'). How do you decide? (concept)
10. 'The soup tastes good' or 'tastes well'? 'I feel bad' or 'I feel badly'? (concept)
11. 'Of the two routes, the coast road is the ___.' Shorter or shortest, and what is the rule? (concept)
12. 'The camp offers hiking, swimming, and to canoe.' How do you fix a list? (concept)
13. 'Noor is not only a talented singer but also dances well.' What rule does it break? (concept)
14. 'The streets of Lisbon are steeper than Madrid.' What is wrong, and what fixes it? (concept)
15. 'Mia runs faster than any player on the team.' Mia is on the team. What word is missing? (concept)
16. 'Unlike most desert plants, the roots of the mesquite reach deep water.' What is wrong? (concept)

Sections covered: evm1-tense (1-2), evm1-forms (3-6), evm2-place (7-8), evm2-adj (9-11), evm3-parallel (12-13), evm3-compare (14-16).

## Check questions
48 in total: 16 first checks plus 32 variants (2 per concept card). Bracket + NO CHANGE format used at most once per card; NO CHANGE is never the key.

## Validators (final lines)
- `validate.ts act-english-verbs-modifiers-act`: `16 checks for 16 cards | key positions 4/4/4/4` / `OK`
- `validate-variants.ts act-english-verbs-modifiers-act.p1`: `32 further questions for 16 of 16 cards (calc 0, concept 16) | key positions 8/8/8/8` / `OK`
- Context includes the 42 exit-pool items plus lesson practice and entrance questions (60 in all).

## Unsure
- Card 8 merges misplaced modifiers with limiting-word placement (one rule: put the modifier next to what it describes); its first variant tests "nearly". Card 12 likewise carries the lesson's "to plan, shop, and cook" trap in its back and first check.
- Card 10, first variant: "The road becomes icy late in the night" is keyed; the distractors use -ly after tastes/seems/feels. Clean, but all four are short and a bit artificial.
- Card 15, second variant: tests the reverse case (no "other" when the subject is outside the group), using invented places (Port Avel, Norland, Sudra). Slightly beyond the card's wording, but follows from it.
- Card 3, first variant: "announced that the visiting team [scores]" keys "had scored"; plain "scored" would also be acceptable English, so it is deliberately not offered.
