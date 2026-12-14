# English 3 — Semicolons, Colons, Dashes & Apostrophes (act-english-punctuation-marks-act)

## Files written
- src/data/interactive-lessons/act-act-english-punctuation-marks-act-part1.ts (actEngPunctPart1Data, ids epm1-)
- src/data/interactive-lessons/act-act-english-punctuation-marks-act-part2.ts (actEngPunctPart2Data, ids epm2-)
- src/data/interactive-lessons/act-act-english-punctuation-marks-act-part3.ts (actEngPunctPart3Data, ids epm3-)
- src/data/entrance-quizzes/act-english-punctuation-marks-act.ts
- src/data/exit-quizzes/lesson-built/act-english-punctuation-marks-act.ts
- this report

No existing file was edited. Nothing committed; no database touched.

## Parts and teaching sections (characters)
| Part | Title | Section | Chars |
|---|---|---|---|
| 1 | Semicolons & Colons | epm1-semicolon (period test, however/therefore, cover-the-word, list semicolons) | 1,712 |
| 1 | | epm1-colon (complete sentence first; no colon after verb, preposition, such as/including) | 1,557 |
| 2 | Apostrophes | epm2-nouns (singular, plural, irregular plural, plain plural; two nouns in a row) | 1,679 |
| 2 | | epm2-pronouns (its/it's, their/they're/there, whose/who's; expand test) | 1,636 |
| 3 | Dashes, Parentheses & End Marks | epm3-pairs (matching pairs, lift-out test, single dash, no mark between subject and verb) | 1,790 |
| 3 | | epm3-endmarks (direct vs indirect questions, quotation marks) | 1,613 |
| | | **Total** | **9,987** |

Each teaching section is followed by exactly two practice questions (12 in all). No short opening or closing sections.

## Practice questions (answer text)
| id | level | correct |
|---|---|---|
| epm1-q1 | easy | rising, Nadia |
| epm1-q2 | hard | third, however, survived |
| epm1-q3 | medium | such as spelt, |
| epm1-q4 | medium | NO CHANGE (conclusion: people) |
| epm2-q1 | medium | room's windows |
| epm2-q2 | easy | rescuers searched |
| epm2-q3 | medium | NO CHANGE (it's) |
| epm2-q4 | easy | they're |
| epm3-q1 | medium | tower, never |
| epm3-q2 | medium | quarry floods |
| epm3-q3 | medium | ocean? Researchers |
| epm3-q4 | easy | "Closed until spring." |

## Entrance quiz
| id | part | level | correct |
|---|---|---|---|
| epm-ent-1a | 1 | easy | Friday; the |
| epm-ent-1b | 1 | medium | NO CHANGE (county: the) |
| epm-ent-2a | 2 | easy | dogs |
| epm-ent-2b | 2 | easy | their |
| epm-ent-3a | 3 | medium | teacher — hangs |
| epm-ent-3b | 3 | easy | lake. |

## Exit pool (36 items)
| # | part | difficulty | source | correct |
|---|---|---|---|---|
| 1 | 1 | easy | copied | region; crews |
| 2 | 1 | medium | copied | repairs, commuters |
| 3 | 1 | medium | copied | spring; nevertheless, attendance |
| 4 | 1 | medium | copied | contains a flashlight, |
| 5 | 1 | medium | copied | NO CHANGE (failure: a) |
| 6 | 1 | easy | new | skills: sketching, |
| 7 | 1 | easy | new | are Priya, |
| 8 | 1 | medium | new | 1950, leaving |
| 9 | 1 | hard | new | NO CHANGE (however, to) |
| 10 | 1 | hard | new | Ohio; Gale Creek, Iowa; and |
| 11 | 1 | hard | new | solve: they |
| 12 | 1 | hard | new | gold but |
| 13 | 2 | easy | copied | its |
| 14 | 2 | medium | copied | pilots' |
| 15 | 2 | medium | copied | NO CHANGE (children's) |
| 16 | 2 | easy | copied (was medium) | their |
| 17 | 2 | medium | copied | whose |
| 18 | 2 | easy | new | students |
| 19 | 2 | easy | new | captain's |
| 20 | 2 | hard | new | dancer's |
| 21 | 2 | hard | new | it's |
| 22 | 2 | hard | new | NO CHANGE (who's) |
| 23 | 2 | medium | new | NO CHANGE (they're sure their) |
| 24 | 2 | medium | new | island's lighthouses |
| 25 | 2 | hard | new | there |
| 26 | 3 | easy | copied | 1924 — still |
| 27 | 3 | medium | copied | NO CHANGE (wanted — a) |
| 28 | 3 | medium | copied | university) presented |
| 29 | 3 | easy | copied | NO CHANGE ("We leave at dawn,") |
| 30 | 3 | easy | copied | asked whether the meeting had been moved. |
| 31 | 3 | easy | new | player — a |
| 32 | 3 | medium | new | rain? Botanists |
| 33 | 3 | medium | new | most was |
| 34 | 3 | hard | new | sailor — met |
| 35 | 3 | hard | new | train? |
| 36 | 3 | hard | new | sealed? |

Counts: easy 11, medium 14, hard 11. By part: Part 1 = 12 (3/5/4), Part 2 = 13 (4/5/4), Part 3 = 11 (4/4/3).
Copied 15 (old pool parts 2-5), new 21. Yield: every item ULTRA_HIGH or HIGH (copied MEDIUM tags raised to HIGH).
NO CHANGE is first in every item and correct in 7 of 36 (19%). Correct positions 0/1/2/3 = 7/7/11/11.

### Old items left out (old pool parts 2-5), and why
- "(about 7 p.m. in summer,)" comma outside the parenthesis: turns on the comma-before-so rule (topic 2), rarely asked.
- Dashes vs parentheses "for strong emphasis": two grammatically correct choices; not an ACT item type.
- Semicolon outside a closing quotation mark; question mark outside a quoted statement; article title in quotation marks: beyond what the ACT asks.
- "Although the festival drew record crowds. Organizers": a fragment item (topic 1).
- The old review items (old part 7) were not in the source parts. I wrote no "NOT acceptable" items, since the current test rarely uses that stem.

## Verified by running code
- `npx tsx scripts/act-rebuild/check-topic.ts english 3`: ok, no ✗ and no warnings (text 9,987 chars, 12 practice, 6 entrance, 36 pool).
- `npx tsx -e` imports of all five files: entrance generator returns 6, parts list 3, exit generator returns 10.
- Section lengths, pool counts by part and difficulty, and answer positions computed by script (figures above).
- No full `tsc` run, as instructed.

## Notes and doubts
- Em dashes appear only as the punctuation being taught or tested (written with a space on each side, as in the old pool), plus the required "Part N of 3 —" line.
- Semicolons in a list whose items contain commas get one line in Part 1 and one hard pool item (10). The ACT asks this only occasionally; drop both if the owner considers it out of scope.
- Several items need a comma as the right answer (pool 2, 8; practice epm1-q1, epm3-q1). They test the semicolon or pair rule; the comma rule itself is not taught here.
- Pool 20 (dancer's) relies on "she ... herself" referring to the dancer; no other person is in the sentence.
- your/you're is left out because the scope lists only its, their and whose pairs.
