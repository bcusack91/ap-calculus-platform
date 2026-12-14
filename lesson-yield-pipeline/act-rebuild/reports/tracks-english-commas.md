# Tracks report: english-commas (Commas), section english, n = 2

Regular slug `act-english-commas-act`; twins `act-english-commas-foundations-act` and `act-english-commas-thirty-plus-act`. Id prefix `ecm`.

Files:
- src/data/interactive-lessons/act-act-english-commas-foundations-act-part1.ts
- src/data/interactive-lessons/act-act-english-commas-foundations-act-part2.ts
- src/data/interactive-lessons/act-act-english-commas-thirty-plus-act-part1.ts
- src/data/interactive-lessons/act-act-english-commas-thirty-plus-act-part2.ts
- src/data/interactive-lessons/act-act-english-commas-thirty-plus-act-part3.ts

Gate: `npx tsx scripts/act-rebuild/check-tracks.ts english 2` → `ok english 2 english-commas: 20 practice questions`, no ✗.

## Foundations (2 parts)

| Part | Title | Teaching section | Chars |
|---|---|---|---|
| 1 | Openers, Lists and Pairs | ecmf1-teach | 2,448 |
| 2 | Extra Information and Splitting Commas | ecmf2-teach | 2,666 |

Pool EASY item types covered (13 easy items in the pool):
- Part 1: comma after an opener, one-word and phrase (pool "night, Marisol", "Surprisingly, the"); list of three with the serial comma, including NO CHANGE (pool "a pencil, and", "wipe the tables, and"); a two-item pair takes no comma (pool "bread and its"); no comma after a conjunction (pool "but the view"); no comma before a preposition (pool "jars of honey").
- Part 2: closing comma of a nonessential "which" clause (pool "which freezes every winter, is"); appositive in mid-sentence takes two commas (pool "Okafor, the clinic's only surgeon,"); "that" clause is essential, no commas (pool "recipe that my aunt uses"); no comma between subject and verb (pool "towns painted"); no comma between verb and object (pool "revealed that", "built a small").

Practice questions (all easy):

| Id | Correct option text | Type |
|---|---|---|
| ecmf1-q1 | break, my cousin | phrase opener |
| ecmf1-q2 | NO CHANGE (scissors, glue, and) | list of three |
| ecmf1-q3 | car and the | pair; no comma after "and" |
| ecmf1-q4 | letters under her | no comma before/after a preposition |
| ecmf2-q1 | June, stays | close a "which" clause |
| ecmf2-q2 | Mr. Lopez, the school's music teacher, | appositive, two commas |
| ecmf2-q3 | NO CHANGE (sandwich that I ordered) | essential "that" clause |
| ecmf2-q4 | explained that the | verb and object |

Correct positions: 1, 0, 2, 3, 2, 3, 0, 1.

## 30+ (3 parts)

| Part | Title | Teaching sections (chars) |
|---|---|---|
| 1 | Adjective Stacks, Lists and Long Openers | ecmt1-adjectives 1,577; ecmt1-lists-openers 1,588 |
| 2 | Names, Titles and Long Asides | ecmt2-nested 1,726; ecmt2-long 1,721 |
| 3 | Hidden Subjects and Legal Comma Pairs | ecmt3-subjects 1,780; ecmt3-objects 1,808 |

Total teaching text: 10,200 characters.

Pool HARD item types covered (11 hard items in the pool):
- Part 1: three-adjective stacks tested pair by pair, material/number/describing-word rules (pool "heavy, old-fashioned iron"); list item that contains its own "and" (pool "bread and butter, and"); long opener whose end is disguised by a noun that looks like the opener's object (pool "left, the island's shopkeepers").
- Part 2: title + name inside a nonessential renaming phrase (pool "marine biologist Tessa Lindqvist,"); title + name followed by a nonessential "who" clause (pool "sculptor Renata Mbeki, who"); long aside containing its own list or "and" must still close (pool "later, now"); essential "who" clause inside a renaming phrase (pool "engineer who designed the footbridge,").
- Part 3: noun-clause subject that looks like an opener (pool "contestant was"); pair inside a long subject (pool "village and the crowded resort"); comma pair around an interrupter between verb and object (pool "decided, after two hours of debate, that"); two "that" clauses joined by "and" take no comma (pool "year and that").

Practice questions (all hard):

| Id | Correct option text | Type |
|---|---|---|
| ecmt1-q1 | three tall, narrow brick | adjective stack with number and material |
| ecmt1-q2 | newly painted wooden | adverb before adjective; material word |
| ecmt1-q3 | chicken, macaroni and cheese, and | list item containing "and" |
| ecmt1-q4 | practices, the old concert hall | disguised end of a long opener |
| ecmt2-q1 | photographer Keiko Tanaka, who | title + name, then extra "who" clause |
| ecmt2-q2 | NO CHANGE (retired firefighter Dolores Vega,) | title + name inside extra phrase |
| ecmt2-q3 | weekends, is | long "which" aside with an inner list |
| ecmt2-q4 | pilot who landed the damaged plane, | essential clause inside renaming phrase |
| ecmt3-q1 | NO CHANGE (festival goes) | "Whatever" clause as subject |
| ecmt3-q2 | repairs nor the delay they caused | "neither...nor" pair inside subject |
| ecmt3-q3 | showed, perhaps surprisingly, that | interrupter pair between verb and object |
| ecmt3-q4 | early and that | two "that" objects joined by "and" |

Correct positions: 1, 3, 2, 1, 3, 0, 1, 2, 0, 3, 2, 1. NO CHANGE is right in 4 of 20 practice questions across both twins.

## Checks run
- Gate passes with no ✗.
- A short `npx tsx -e` script confirmed every file loads, printed each teaching section's length, found no em dash outside the `**Part N of …**` line and no exclamation mark, and confirmed that no correct option is strictly the longest.

## Notes on the brief and gate (pilot)
- The gate's length windows are looser than the brief's: Foundations 2,000-3,500 (brief 2,200-3,200), 30+ total 8,000-11,000 (brief 8,500-10,500), and it does not check the 1,300-2,000 range for each 30+ section. These files meet the brief's tighter numbers.
- The gate does not check em dashes, exclamation marks, NO CHANGE placed first, the frequency of NO CHANGE, option lengths, or the spread of correct positions. Its repeat check catches exact (normalized) duplicates only, not near-copies. I checked the first four by script and the rest by hand.
- The gate has an `--export` flag (it writes to solve/) that the brief does not mention. I did not run it, because the brief allows only the files it names.
