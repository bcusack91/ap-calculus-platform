# Cards + card checks: act-english-punctuation-marks-act

## Cards (16, all concept), lesson order
1. "Although the trail was steep; the view was worth it." What test shows the semicolon is wrong? (concept)
2. "However" or "therefore" sits in the bracketed part. How do you choose between "X; however," and "X, however,"? (concept)
3. "The kit holds: a wrench, a file, and a level." What test shows the colon is wrong? (concept)
4. "The winners are: Ana and Raj" and "herbs, including: basil and mint." After which words can a colon never come? (concept)
5. A complete sentence comes before the mark and a list with no verb comes after it. Semicolon or colon? (concept)
6. "Both sister's recipe's won ribbons." How do you decide which noun gets an apostrophe? (concept)
7. The maps belong to several pilots, and the coats belong to several children. How is each owner written? (concept)
8. The choices are "farmer's," "farmers" and "farmers'." Where do you look to tell how many owners there are? (concept)
9. "The owl turned it's head." How do you choose between "its" and "it's"? (concept)
10. "The guide, who's led this climb forty times, went first." Is "who's" correct? (concept)
11. "The geese return in March, and their usually gone by the first frost." Which of there, their and they're fits? (concept)
12. Extra information in the middle of a sentence opens with a dash and closes with a comma. What rule is broken? (concept)
13. "The crew had one goal — reaching camp before dark." Why is a single dash correct here? (concept)
14. "The bridge near the old mill — still carries trains." What is wrong with the dash? (concept)
15. "The children asked where the river went?" Should it end with a question mark or a period? (concept)
16. "The gates open at nine", the guard said. What is wrong? (concept)

Sections covered: epm1-semicolon (1-2), epm1-colon (3-5), epm2-nouns (6-8), epm2-pronouns (9-11), epm3-pairs (12-14), epm3-endmarks (15-16).

## Check questions
48 in total: 16 first checks plus 32 variants (2 per concept card). Bracket + NO CHANGE format used at most once per card; NO CHANGE is the key only once in the whole topic (card 1, variant 1).

## Validators (final lines)
- `validate.ts act-english-punctuation-marks-act`: `16 checks for 16 cards | key positions 4/4/4/4` / `OK` (no warns)
- `validate-variants.ts act-english-punctuation-marks-act.p1`: `32 further questions for 16 of 16 cards (calc 0, concept 16) | key positions 8/8/8/8` / `OK` (no warns)
- Context includes the exit pool (36), lesson practice (12) and entrance (6) questions: 54 in all.

## Unsure / notes
- Em dashes appear in cards 13-14 and in the dash-card questions, because the dash is the subject being taught. Everywhere else the prose has none.
- Quoted words in this deck use double quotes, not the single quotes the commas deck uses, because single quotes clash with the apostrophes being taught.
- Card 8: the lesson names "she" or "they" as later clues. To keep to the they/them house rule, the card says "its" (one owner) or "their" (several). Its pronoun-clue check (bakery variant) rests on "its" referring back to the bakery.
- Card 7 first check ("The players' meeting ... all twelve of them") also leans on card 8's number-clue idea.
- Number-plus-plural phrases ("two team's uniforms") were avoided on purpose, because they can be read as a singular owner.
- Cards 3 and 4 overlap a little (both are colon-after-unfinished-words). Card 3 is the period test; card 4 is the list of words a colon never follows.
- Stems: the first-check file's "Which version of the sentence is correct?" items had to name their subject ("...about the icy road...") because the validator rejects identical question text across cards.
