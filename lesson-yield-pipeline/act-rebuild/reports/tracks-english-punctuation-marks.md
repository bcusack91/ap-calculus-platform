# Tracks report: english-punctuation-marks (Semicolons, Colons, Dashes & Apostrophes), section english, n = 3

Regular slug `act-english-punctuation-marks-act`; twins `act-english-punctuation-marks-foundations-act` and `act-english-punctuation-marks-thirty-plus-act`. Id prefix `epm`.

Files:
- src/data/interactive-lessons/act-act-english-punctuation-marks-foundations-act-part1.ts
- src/data/interactive-lessons/act-act-english-punctuation-marks-foundations-act-part2.ts
- src/data/interactive-lessons/act-act-english-punctuation-marks-thirty-plus-act-part1.ts
- src/data/interactive-lessons/act-act-english-punctuation-marks-thirty-plus-act-part2.ts
- src/data/interactive-lessons/act-act-english-punctuation-marks-thirty-plus-act-part3.ts

Gate: `npx tsx scripts/act-rebuild/check-tracks.ts english 3` → `ok english 3 english-punctuation-marks: 20 practice questions`, no ✗.

## Foundations (2 parts)

| Part | Title | Teaching section | Chars |
|---|---|---|---|
| 1 | Apostrophes, End Marks and Quotation Marks | epmf1-teach | 2,492 |
| 2 | Semicolons, Colons and Dashes | epmf2-teach | 2,544 |

Pool EASY item types covered (11 easy items in the pool):
- Part 1: apostrophe never makes a plural (pool "student's" → students); singular owner with a pronoun clue (pool "captains" → captain's); possessive pronouns its / their vs it's / they're (pool "it's annual seed swap", "they're hive"); indirect question ends with a period (pool "asked whether the meeting had been moved"); comma inside the closing quotation mark (pool "We leave at dawn,").
- Part 2: semicolon joins two complete sentences, fixing a comma splice (pool "region; crews"); colon after a complete sentence before a list (pool "skills: sketching"); no colon after a verb (pool "are Priya"); matching dash pair, closing and opening (pool "1924 — still", "player — a").

Two worked examples with every step in each part (part 1: "players", "nurse's", plus a short its example; part 2: "out; everyone", "things: flour,").

Practice questions (all easy):

| Id | Correct option text | Type |
|---|---|---|
| epmf1-q1 | bakers | plain plural, no apostrophe |
| epmf1-q2 | mechanic's | singular owner, pronoun clue |
| epmf1-q3 | their | their / there / they're |
| epmf1-q4 | NO CHANGE (late.) | reported question ends with a period |
| epmf2-q1 | canceled; we | semicolon fixes comma splice |
| epmf2-q2 | snacks: popcorn, | colon after complete sentence before list |
| epmf2-q3 | NO CHANGE (include a) | no colon after a verb |
| epmf2-q4 | farmers — washed | close a dash pair |

Correct positions: 2, 3, 1, 0, 2, 3, 0, 1.

## 30+ (3 parts)

| Part | Title | Teaching sections (chars) |
|---|---|---|
| 1 | Semicolons and Colons Under Pressure | epmt1-semicolons 1,771; epmt1-colons 1,661 |
| 2 | Apostrophes With Hidden Clues | epmt2-nouns 1,834; epmt2-pronouns 1,597 |
| 3 | Dash Pairs, Parentheses and Hard End Marks | epmt3-pairs 1,786; epmt3-questions 1,733 |

Total teaching text: 10,382 characters.

Pool HARD item types covered (11 hard items in the pool):
- Part 1: conjunctive adverb interrupting a single clause after an earlier semicolon (pool "however, to"); semicolons in a list whose items contain commas (pool "Ohio; Gale Creek, Iowa; and"); colon introducing a full explanatory sentence (pool "solve: they"); unsplittable units such as "not X but Y" and "so ... that" (pool "gold but").
- Part 2: number of owners revealed by a later clue (pool "dancer's"); irregular plurals and two nouns in a row (teaching extension of pool "children's", "island's lighthouses"); it's / who's meaning "has" (pool "it's been years", "who's kept"); "there" in reversed sentences, and there's (pool "there stand two oaks").
- Part 3: dash pair around a list with internal commas (pool "sailor — met"); punctuation after a closing parenthesis (extension of pool "university) presented"); direct question split by an interrupter (pool "How, the engineers asked themselves, ... train?"); direct question containing a reported question (pool "Did anyone ... sealed?").

Practice questions (all hard):

| Id | Correct option text | Type |
|---|---|---|
| epmt1-q1 | decided, therefore, to | adverb inside one clause |
| epmt1-q2 | sophomore; Ben Ortiz, a junior; and | semicolon list with internal commas |
| epmt1-q3 | fact: the | colon before a full explanatory sentence |
| epmt1-q4 | NO CHANGE (thick that) | "so ... that" unit takes no mark |
| epmt2-q1 | brothers' | late clue, plural owners |
| epmt2-q2 | children's librarian's | irregular plural + two owners in a row, late clue |
| epmt2-q3 | who's | who's = who has |
| epmt2-q4 | There's | there's = there has, reversed order |
| epmt3-q1 | peppers — came | dash pair around a list |
| epmt3-q2 | miles) opened | no mark after closing parenthesis between subject and verb |
| epmt3-q3 | sound? | direct question split by interrupter |
| epmt3-q4 | NO CHANGE (last?) | direct question containing a reported question |

Correct positions: 1, 2, 3, 0, 1, 3, 2, 3, 3, 1, 2, 0.

NO CHANGE is correct in 5 of 20 practice questions (2 Foundations, 3 30+).

Notes: in two dash items (epmf2-q4, epmt3-q1) the correct option is one character longer than the others because the dash takes spaces, the same as the regular pool's dash items.
