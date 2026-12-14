# Cards + card checks: act-english-commas-act (pilot)

## Cards (16, all concept), lesson order
1. Every choice keeps the same words and only the commas move. How do you pick the answer? (concept)
2. Where does the comma go after an opener such as 'After a long climb' or 'When the bell rang'? (concept)
3. 'The crew patched the roof, replaced two windows, and, painted the porch.' Where is the error? (concept)
4. 'The hiker packed a map, and a compass.' Does the comma before 'and' belong? (concept)
5. What test decides whether two adjectives before a noun take a comma between them? (concept)
6. 'two old stone bridges': how many commas, and why? (concept)
7. 'The Rialto, which opened in 1931, still shows films.' What test proves the two commas are right? (concept)
8. Extra information comes at the very end of a sentence. How many commas does it need? (concept)
9. The choices move commas around a describing phrase in the middle of a sentence. Which wrong answer does the ACT offer most often? (concept)
10. 'The trail that follows the creek is closed.' Why are there no commas around 'that follows the creek'? (concept)
11. 'the poet Mira Castellan' has no commas, but 'the festival's founder, Mira Castellan,' has two. Why? (concept)
12. 'The trees along the river, lose their leaves early.' What is wrong, and how do you check a long subject? (concept)
13. One choice has no commas and the others put a comma in different places. What do you do first? (concept)
14. 'a basket, of apples' and 'fruits such as, plums': what rule does each break? (concept)
15. 'The shop was small, but, it was always busy.' Which comma must go? (concept)
16. 'The crew sealed the cracks, and repainted the deck.' Does the comma before 'and' belong? (concept)

Sections covered: ecm1-intro (1-2), ecm1-lists (3-6), ecm2-extra (7-9), ecm2-essential (10-11), ecm3-core (12-13), ecm3-more (14-16).

## Check questions
48 in total: 16 first checks plus 32 variants (2 per concept card).

## Validators (final lines)
- `validate.ts act-english-commas-act`: `16 checks for 16 cards | key positions 4/4/4/4` / `OK`
- `validate-variants.ts act-english-commas-act.p1`: `32 further questions for 16 of 16 cards (calc 0, concept 16) | key positions 8/8/8/8` / `OK`
- Both also pass against an extended context that adds the 12 lesson practice questions and 6 entrance questions (see pipeline notes).

## Unsure
- Card 2, variant 2: the key is "late when" (no comma before a trailing "when" clause). The lesson says such a clause "usually" takes no comma.
- Card 4, variant 2: depends on the serial comma being required ("a light, a whistle and a map" is keyed as missing a comma). The lesson teaches it that way.
- Card 5, variant 2: "a rich, chocolate cake" is a distractor; "chocolate" is a noun used as an adjective (material-like).
- Card 11, first check: "The library's director Ada Brandt" is wrong because the lesson's founder rule needs two commas there.
- Card 15, variant 2: keys a comma before "or" between two complete clauses. The comma-plus-conjunction rule for joining clauses belongs to the sentence-structure topic; this topic only implies it ("the comma before 'but' can stay").
- Cards 1 and 13 overlap (both come down to "name the rule"). Card 1 is about recognizing the question type, card 13 about testing the no-comma choice first.

## Pipeline notes (pilot)
1. **NO CHANGE can be the key only once per card.** validate-variants rejects a variant whose correct text matches the first question's or another variant's (`SAME CORRECT ANSWER ... "NO CHANGE"`). Workaround: across a card's first check and variants, use NO CHANGE as the key at most once.
2. **Length tell when NO CHANGE is the key.** "NO CHANGE" is 9 characters. If it is keyed, the shortest other option must be about 13 characters or less, or `LENGTH TELL: correct option is the shortest` fires. Any option over about 20 characters next to NO CHANGE gives an `uneven option lengths` warn. Workaround: keep bracketed portions short (2-3 words), and for longer items use a "which version / which sentence" format without NO CHANGE.
3. **With NO CHANGE always first, position 0 means "NO CHANGE is the answer."** To get a 25% key spread without breaking note 1, some position-0 items have to use a format with no NO CHANGE option (for example "which version is correct" or "which sentence opens a pair that never closes").
4. **dump-context does not include the lesson practice or entrance questions.** It writes only the exit pool (37 questions here), but the brief forbids copying any of the three. Workaround: a scratch script added the 12 lesson quiz items and 6 entrance items to a copy of the context in a scratch folder, and both validators were rerun against it (OK). Fix: have dump-context also add the topic's lesson quiz sections and entrance quiz.
5. **The key-spread check starts at 20 questions**, so a 16-card first-check file is never spread-checked. I balanced it by hand (4/4/4/4).
6. **Lesson examples can break the house style.** The lesson's own example "She packed a map and a compass" goes against the they/them rule. I reworded the card front to "The hiker". Changing a front after loading took `renameFrom` → apply → remove `renameFrom` → re-dump context → re-split the part. All of that worked.
7. Naming: this report is `cards-english-commas.md` as the brief says. The lesson reports in the same folder use `english-2-english-commas.md`. There is no clash.
