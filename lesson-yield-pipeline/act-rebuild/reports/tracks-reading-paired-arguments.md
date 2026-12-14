# Tracks report: reading-paired-arguments (Paired Passages & Arguments)

Gate: `npx tsx scripts/act-rebuild/check-tracks.ts reading 7` → `ok reading 7 reading-paired-arguments: 20 practice questions` (no ✗).

## Files
- src/data/interactive-lessons/act-act-reading-paired-arguments-foundations-act-part1.ts
- src/data/interactive-lessons/act-act-reading-paired-arguments-foundations-act-part2.ts
- src/data/interactive-lessons/act-act-reading-paired-arguments-thirty-plus-act-part1.ts
- src/data/interactive-lessons/act-act-reading-paired-arguments-thirty-plus-act-part2.ts
- src/data/interactive-lessons/act-act-reading-paired-arguments-thirty-plus-act-part3.ts

## Foundations (`act-reading-paired-arguments-foundations-act`)
| Part | Title | Teaching section | Chars |
|---|---|---|---|
| 1 | Two Passages on One Topic | rpaf1-pairs | 2,481 |
| 2 | Arguments, Facts and Tables | rpaf2-arguments | 2,379 |

Two worked examples per part (Part 1: "According to Passage B" detail; "both" questions on the same pair: agree, raised-in-B-only, question both address, relationship. Part 2: claim + evidence; table lookup, plus fact/opinion and graph-in-words method).

Pool EASY item types covered:
- Part 1: according to Passage A / Passage B detail (#6, #9); raised in B but not A (#2); question both address (#3, taught in text); both agree (#4); relationship, B agrees in part but prefers another policy (#19).
- Part 2: central claim (#22); evidence for the claim (#23); opinion vs fact, both directions (#25, #27); table value (#29); graph-in-words, which decade rose (#32).

## 30+ (`act-reading-paired-arguments-thirty-plus-act`)
| Part | Title | Teaching sections (chars) |
|---|---|---|
| 1 | Hidden Agreement and Exact Relationships | rpat1-agree 1,735; rpat1-relation 1,755 |
| 2 | How One Author Answers the Other | rpat2-respond 1,861; rpat2-cite 1,731 |
| 3 | Testing Arguments and Figures | rpat3-weaken 1,733; rpat3-figures 1,688 |

Total 30+ teaching text: 10,493 characters. Each teaching section has one complete worked hard example with reasoning and the trap.

Pool HARD item types covered:
- Part 1: agreement inside a concession (#7); relationship: qualifies (#11), challenges/disputes vs other explanation (#14).
- Part 2: how B responds to A's quoted claim, point or analogy (#15, #17, #21); finding A would cite against B's rival explanation (#18); applying A's principle to a new case (#20).
- Part 3: weaken the evidence via a simultaneous rival cause (#24); strengthen the reasoning by closing an alternative (#26); why conditions were held the same in a study (#31); what a figure alone can NOT confirm (#33).

## Practice questions (id, difficulty, correct index: correct option text)
- `rpaf1-q1` (easy, 2): are students who attend high school
- `rpaf1-q2` (easy, 0): Who will water the garden in summer
- `rpaf1-q3` (easy, 3): teaches children to be responsible
- `rpaf1-q4` (easy, 1): B agrees in part but prefers a different plan
- `rpaf2-q1` (easy, 1): The number of bottles sold last summer
- `rpaf2-q2` (easy, 3): The fair is the most fun event of the summer.
- `rpaf2-q3` (easy, 2): 10 minutes
- `rpaf2-q4` (easy, 0): 2020
- `rpat1-q1` (hard, 0): August heat has caused problems at the fair
- `rpat1-q2` (hard, 2): phones can pull students' focus from lessons
- `rpat1-q3` (hard, 3): B accepts A's case for new buildings but not old ones
- `rpat1-q4` (hard, 1): B disputes A's claim that teenagers do not read
- `rpat2-q1` (hard, 3): forced service seldom delivers that experience
- `rpat2-q2` (hard, 1): tools wear out with use in a way that books do not
- `rpat2-q3` (hard, 0): Scores rose most among students who never saw a specialist
- `rpat2-q4` (hard, 2): Paving the shortcut students wear across a lawn
- `rpat3-q1` (hard, 2): The mall closed for repairs from March to fall
- `rpat3-q2` (hard, 0): Nearby ponds with no road kept steady frog counts
- `rpat3-q3` (hard, 1): a harvest gap could be credited to the shells
- `rpat3-q4` (hard, 3): Hale grew in the 1840s because the canal opened

Correct positions: Foundations 0/1/2/3 twice each; 30+ 0/1/2/3 three times each. No correct option is the uniquely longest. No em dashes outside the Part lines, no exclamation marks, no bare dollar signs.

## Notes
- The easy "question both passages address" type (#3) is taught in Foundations Part 1 but has no dedicated practice question (four slots for five Part 1 types); likewise the easy "central claim" (#22) is taught in the Part 2 worked example, with practice on the evidence item instead.
- `rpat3-q3` (why conditions were held equal) shares its item type and answer logic with pool #31 by design; context, setup and wording are new.
