# Tracks report: english-sentence-structure (Sentence Structure), section english, n = 1

Regular slug `act-english-sentence-structure-act`; twins `act-english-sentence-structure-foundations-act` and `act-english-sentence-structure-thirty-plus-act`. Id prefix `ess`.

Files:
- src/data/interactive-lessons/act-act-english-sentence-structure-foundations-act-part1.ts
- src/data/interactive-lessons/act-act-english-sentence-structure-foundations-act-part2.ts
- src/data/interactive-lessons/act-act-english-sentence-structure-thirty-plus-act-part1.ts
- src/data/interactive-lessons/act-act-english-sentence-structure-thirty-plus-act-part2.ts
- src/data/interactive-lessons/act-act-english-sentence-structure-thirty-plus-act-part3.ts

Gate: `npx tsx scripts/act-rebuild/check-tracks.ts english 1` → `ok english 1 english-sentence-structure: 20 practice questions`, no ✗. Also checked by script: no em dashes outside the Part line, no exclamation marks, no correct option is uniquely the longest.

## Foundations (2 parts)

| Part | Title | Teaching section | Chars |
|---|---|---|---|
| 1 | What Makes a Complete Sentence | essf1-teach | 2,741 |
| 2 | Joining Two Sentences | essf2-teach | 2,609 |

Worked examples: part 1 "geese ... [flying]" (give the subject a real verb) and "Mara saved ... [summer. To pay]" (attach the piece); part 2 "Kai forgot his [umbrella, he]" (comma splice) and "After the game [ended the]" (opener comma). Traps: part 1 a long "because" fragment; part 2 a splice whose second clause starts with a pronoun.

Pool EASY item types covered (11 easy items in the pool):
- Part 1: missing main verb (pool "[migrating]"); -ing phrase after a period vs attached with a comma, including NO CHANGE (pool "[March. Offering]", "[Thursday, filling]"); to-phrase fragment fixed with no punctuation (pool "[months. To buy]"); "because" clause fragment fixed with no punctuation (pool "[sale. Because]").
- Part 2: comma splice fixed with a semicolon (pool "[storm, rangers]"); run-on fixed with comma + FANBOYS (pool "[whistle Priya]", NO CHANGE "[simple, but it]"); pronoun-start splice (pool "[sleep, this]"); dependent opener + comma (pool "[stopped the]"); simple connector choice so / but (pool "[so] Farah").

| Id | Difficulty | Correct option text | Type |
|---|---|---|---|
| essf1-q1 | easy | practices | missing main verb |
| essf1-q2 | easy | NO CHANGE (kitchen, baking) | -ing phrase attached with comma |
| essf1-q3 | easy | morning to get | to-phrase fragment |
| essf1-q4 | easy | day because | "because" fragment |
| essf2-q1 | easy | swim; she | comma splice, semicolon |
| essf2-q2 | easy | questions, but it | run-on, comma + FANBOYS |
| essf2-q3 | easy | ended, we | dependent opener comma |
| essf2-q4 | easy | NO CHANGE (pieces, but) | connector choice, contrast |

## 30+ (3 parts)

| Part | Title | Teaching sections (chars) | Part total |
|---|---|---|---|
| 1 | Buried Subjects and Phrases That Fake a Clause | esst1-buried 1,797; esst1-fakes 1,809 | 3,606 |
| 2 | Finding Where One Clause Ends | esst2-boundary 1,891; esst2-and 1,815 | 3,706 |
| 3 | Choosing the Connector by Logic | esst3-logic 1,548; esst3-context 1,634 | 3,182 |

Total 30+ teaching text: 10,494 characters.

Pool HARD item types covered (11 hard items in the pool):
- Part 1: verb missing inside a "that" clause behind a "which" interrupter (pool "honeybees ... [becoming]"); noun-clause subject with interrupter, NO CHANGE (pool "What surprised the engineers ... [repairs, was]"); gerund subject behind an interrupter (pool "Restoring the mural ... [taking]", taught in the worked example); appositive noun phrase with a "that" clause after a semicolon (pool "[entrance; a marker that honors]"); absolute phrase, -ing vs past tense (pool "[century, each shift left]").
- Part 2: semicolon at the clause boundary with a mid-clause conjunctive adverb (pool "[months, on opening night, however, the]"); inverted independent clause (pool "[chisels, only then does she]"); compound sentence and compound predicate in one sentence (pool "[night, and crews worked until dawn, and restored]"); semicolon followed by a sentence that opens with a dependent clause (pool "[floods; although]").
- Part 3: precise subordinator logic beyond cause/contrast: condition, purpose, time limit (pool "[because] ... until"); connector decided by the surrounding sentence (pool glassblowers "[but]" → so). Also a one-line note on doubled connectors (although ... but).

| Id | Difficulty | Correct option text | Type |
|---|---|---|---|
| esst1-q1 | hard | remember | verb inside "that" clause behind interrupter |
| esst1-q2 | hard | NO CHANGE (opened, will) | "What" clause subject with interrupter |
| esst1-q3 | hard | lighthouse, a tower that guided | appositive phrase vs semicolon/period |
| esst1-q4 | hard | autumn, each tree yielding | absolute phrase |
| esst2-q1 | hard | contaminated; the second batch, therefore, had | semicolon at the boundary, "therefore" mid-clause |
| esst2-q2 | hard | 1962. Not until a decade later did | inverted clause |
| esst2-q3 | hard | sorted the donated books and shelved them by subject, and the | two kinds of "and" in one sentence |
| esst2-q4 | hard | NO CHANGE (2019; because the recipe) | semicolon + dependent-opening sentence |
| esst3-q1 | hard | so that | purpose connector |
| esst3-q2 | hard | until | time-limit connector |
| esst3-q3 | hard | but | context decides: contrast |
| esst3-q4 | hard | so | context decides: result |

Correct positions over all 20: index 0 ×4 (all NO CHANGE, 1 in 5), index 1 ×4, index 2 ×6, index 3 ×6.

## Unsure

- esst3-q3 (stone bridge, answer "but"): "so" is wrong because a higher price does not cause durability, but a reader could argue the cost reflected the strength. The context sentence (builders chose stone anyway) is meant to settle it as a drawback set against a benefit.
- The 30+ worked example in part 2 section 1 (tunnel, "by late summer, however") shares its structure with esst2-q1; the practice item moves "therefore" after the subject so the boundary sits elsewhere.
