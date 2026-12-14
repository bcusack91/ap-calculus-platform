# Cards + card checks: act-english-sentence-structure-act

## Cards (16, all concept), lesson order
1. What three things must a group of words have to be a complete sentence (an independent clause)? (concept)
2. 'The ferry leaving at noon.' and 'To carry forty cars.' Why is neither one a sentence? (concept)
3. The choices differ only in the mark at one spot: 'spring. Covering', 'spring; covering', 'spring, covering'. How do you decide? (concept)
4. 'The river froze.' is a sentence. Why is 'When the river froze.' not, and how is it fixed? (concept)
5. 'The old mill that stands beside the river, grinding corn.' The choices swap verb forms (grinding, which grinds, grinds). What check finds the error? (concept)
6. 'The bell rang the hall filled.' and 'The bell rang, the hall filled.' Name each error. (concept)
7. What are the four legal ways to join two independent clauses? (concept)
8. 'The pools are shallow, they warm quickly.' Why is this error easy to miss? (concept)
9. 'Dana tuned the guitar, and began to play.' Does the comma before 'and' belong? (concept)
10. 'The trail was steep, however the view was worth it.' What is wrong, and where does the semicolon go? (concept)
11. 'Because the road flooded, the bus was late.' has a comma, but 'The bus was late because the road flooded.' has none. What is the rule? (concept)
12. 'Although the road flooded, but the bus arrived on time.' What is wrong? (concept)
13. 'The orchard has forty trees, most of them are pears.' Name two ways to fix this splice by changing words. (concept)
14. Only the connecting word changes across the choices (and, so, because, even though). How do you choose? (concept)
15. 'Because' and 'so' both signal cause. Which introduces the cause and which the result? (concept)
16. 'The lights stayed on; although the game had ended.' The connector means the right thing. Why is it still wrong? (concept)

Sections covered: ess1-complete (1-3), ess1-dependent (4-5, with the length trap folded into 5 and the "stronger mark never repairs a fragment" trap into 11), ess2-splices (6-8), ess2-fanboys (9-10), ess3-openers (11-13), ess3-logic (14-16). Not given its own card: the period/semicolon "shortcut" (ess2-splices) and "; and tried again" (ess2-fanboys trap; card 3 carries the both-sides rule).

## Check questions
48 in total: 16 first checks plus 32 variants (2 per concept card). Bracket + NO CHANGE used at most once per card; NO CHANGE is keyed once in all (card 11, variant 1).

## Validators (final lines)
- `validate.ts act-english-sentence-structure-act`: `16 checks for 16 cards | key positions 4/4/4/4` / `OK`
- `validate-variants.ts act-english-sentence-structure-act.p1`: `32 further questions for 16 of 16 cards (calc 0, concept 16) | key positions 8/8/8/8` / `OK`
- Context includes the exit pool (34) plus the lesson practice and entrance questions (52 in all).

## Unsure
- Card 9, variant 2: keys "Lena wrote the song, but never recorded it" as wrong (comma before "but" with one subject). Some style guides allow a contrast comma there; the lesson's rule (no new subject, no comma) says wrong.
- Card 14, first check: "thick, and" is keyed wrong on logic only ("and" only adds, misses the contrast), as in the lesson's own worked example.
- Card 11 front mixes two lesson points (opener comma placement and "never a period or semicolon after an opener"); its checks test both.
