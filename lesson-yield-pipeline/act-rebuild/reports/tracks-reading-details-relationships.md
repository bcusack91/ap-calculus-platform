# Tracks report: Details & Relationships (reading 2)

Gate: `npx tsx scripts/act-rebuild/check-tracks.ts reading 2` → ok, 20 practice questions, no ✗.

Files:
- src/data/interactive-lessons/act-act-reading-details-relationships-foundations-act-part1.ts
- src/data/interactive-lessons/act-act-reading-details-relationships-foundations-act-part2.ts
- src/data/interactive-lessons/act-act-reading-details-relationships-thirty-plus-act-part1.ts
- src/data/interactive-lessons/act-act-reading-details-relationships-thirty-plus-act-part2.ts
- src/data/interactive-lessons/act-act-reading-details-relationships-thirty-plus-act-part3.ts

Every practice question carries its own original passage (Foundations 80-100 words, 30+ 90-125 words).

## Foundations (`act-reading-details-relationships-foundations-act`)

### Part 1 of 2 — Finding What the Passage Says
Teaching text `rdrf1-details`: 2,440 characters. Worked examples: sea otter rock (stated detail, paraphrase match); garden club (EXCEPT, T/F marking). Trap: "in the passage" is not "true".
Pool easy types covered: stated detail (#0 glass frog, #2 monarchs, #3 brass key, #27 Jonah, #29 sloth paraphrase) and EXCEPT (#1 world's fair, #4 honeybees).

| id | difficulty | correct option |
|---|---|---|
| rdrf1-q1 | easy (detail) | the ice on the lake becomes thin. (index 2) |
| rdrf1-q2 | easy (detail, paraphrase) | looked like each child's first initial. (index 0) |
| rdrf1-q3 | easy (EXCEPT) | a hump that stores water. (index 3) |
| rdrf1-q4 | easy (NOT) | An orchestra plays during each show. (index 1) |

### Part 2 of 2 — Order, Causes and Comparisons
Teaching text `rdrf2-relationships`: 2,635 characters. Worked examples: Rosa's bakery (sequence told out of order), flooded bridge (cause vs effect), ducks and geese (comparison: both / swap / contradicted). Trap: arrow direction and the right side of a comparison.
Pool easy types covered: cause (#13 Ridgeway Bridge, #15 Tallis Shoe), sequence (#14 Marcus flashback, #16 coin steps "immediately after"), difference (#26 alligator/crocodile), similarity (#28 Kellan/Westbrook).

| id | difficulty | correct option |
|---|---|---|
| rdrf2-q1 | easy (cause) | they could see the stripes from far away. (index 1) |
| rdrf2-q2 | easy (sequence) | Amir's doctor suggests swimming. (index 3) |
| rdrf2-q3 | easy (difference) | have dry skin covered in bumps. (index 0) |
| rdrf2-q4 | easy (similarity) | painted the city's fishing boats. (index 2) |

## 30+ (`act-reading-details-relationships-thirty-plus-act`)

Teaching text total: 10,430 characters.

### Part 1 of 3 — Exact Details in Dense Passages
- `rdrt1-precise` 1,721 chars: mechanism passages, story-then-record corrections; worked example pitcher plant.
- `rdrt1-except-when` 1,708 chars: EXCEPT items whose false choice changes one verb; "first/when" chain details; worked example sugar maple pigments.
Pool hard types covered: #9 wood frog glucose mechanism, #10 wood frog EXCEPT (one-piece change), #11 Aldous 1908 measure (myth vs record), #12 glacier photos first used to study (exact-verb timeline).

| id | difficulty | correct option |
|---|---|---|
| rdrt1-q1 | hard (mechanism detail) | the gill covers snapping suddenly shut. (index 3) |
| rdrt1-q2 | hard (myth vs record) | paid for the library's stone building. (index 1) |
| rdrt1-q3 | hard (EXCEPT, near-match) | eyes that sense many separate colors. (index 0) |
| rdrt1-q4 | hard ("first" in a chain) | two retired dockhands sang them for Holm. (index 2) |

### Part 2 of 3 — Disputed Causes and Tangled Timelines
- `rdrt2-causes` 1,881 chars: popular vs researcher explanation, reversed causes; worked example Brask canal.
- `rdrt2-timelines` 1,631 chars: stacked "had" clauses, reported events, strength of causal claims; worked example Dev's email.
Pool hard types covered: #23 Okonkwo mills (researcher's cause), #24 Sant Aubin quarry (reversed cause), #22 Ilse bakery (tangled timeline), #21 Pell Harbor car ban (hedged "one of several causes").

| id | difficulty | correct option |
|---|---|---|
| rdrt2-q1 | hard (researcher's cause) | foreign trawlers had fished out the banks. (index 2) |
| rdrt2-q2 | hard (reversed/too-late cause) | the railway had ended passenger service. (index 0) |
| rdrt2-q3 | hard (tangled timeline) | Hana's father poses beside a car. (index 3) |
| rdrt2-q4 | hard (hedged causal claim) | The later start was probably one of several causes. (index 1) |

### Part 3 of 3 — Comparisons of Degree and Exact Paraphrase
- `rdrt3-compare` 1,799 chars: comparisons of degree, two scholars' disagreement vs the "both" sentence; worked example Kell fir botanists.
- `rdrt3-paraphrase` 1,690 chars: a person's view vs the view they reject, strength and scope checks; worked example Ines Varga.
Pool hard types covered: #33 Halasz drought (degree comparison), #35 Vlach/Haddad (disagreement), #34 Demir (own view vs critics' label).

| id | difficulty | correct option |
|---|---|---|
| rdrt3-q1 | hard (degree comparison) | left less ash than a lesser-known earlier one. (index 1) |
| rdrt3-q2 | hard (two scholars disagree) | what the towers were first built to do. (index 2) |
| rdrt3-q3 | hard (view vs rejected label) | let walkers come on each room as a surprise. (index 0) |
| rdrt3-q4 | hard (paraphrase strength/scope) | may overstate how well farmers adapted. (index 3) |

## Checks
- Correct positions: Foundations 2,0,3,1 / 1,3,0,2; 30+ 3,1,0,2 / 2,0,3,1 / 1,2,0,3.
- Scripted scan: no correct option is the longest of its four; no exclamation marks; no em dashes outside the Part lines; all explanations 2-3 sentences naming at least two wrong-option mistakes.
- Not run: full `npx tsc` (per brief).
