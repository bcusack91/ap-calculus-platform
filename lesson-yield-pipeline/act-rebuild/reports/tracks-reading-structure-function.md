# Tracks report: Text Structure & Function (reading 6)

Gate: `npx tsx scripts/act-rebuild/check-tracks.ts reading 6` → ok, 20 practice questions, no ✗.

Files:
- src/data/interactive-lessons/act-act-reading-structure-function-foundations-act-part1.ts
- src/data/interactive-lessons/act-act-reading-structure-function-foundations-act-part2.ts
- src/data/interactive-lessons/act-act-reading-structure-function-thirty-plus-act-part1.ts
- src/data/interactive-lessons/act-act-reading-structure-function-thirty-plus-act-part2.ts
- src/data/interactive-lessons/act-act-reading-structure-function-thirty-plus-act-part3.ts

Every practice question carries its own original passage (Foundations 66-95 words, 30+ 86-124 words). Extra checks run by script: no em dashes outside the Part line, no exclamation marks, correct option never the strictly longest, correct positions spread (Foundations 2 per index; 30+ 3 per index).

## Foundations (`act-reading-structure-function-foundations-act`)

### Part 1 of 2 — How a Passage Is Built
Teaching text `rsff1-build`: 2,839 characters. Paragraph jobs, passage map, four patterns table. Worked examples: Rook town pool (map → "moves from" chain), bread-making (time order / process). Trap: real pieces in the wrong order.
Pool easy types covered: whole-passage organization, problem-response-result (#5 Harlan bus), compare-contrast (#9 weavers), process sequence (#13 glacier), claim + examples (#39 octopus), "moving from" chain (#32 Dunmore mill).

| id | difficulty | correct option |
|---|---|---|
| rsff1-q1 | easy (problem-fix-result) | an account of a problem, a fix for it, and the result (index 1) |
| rsff1-q2 | easy (compare-contrast) | contrasting the ways two people kept their gardens (index 3) |
| rsff1-q3 | easy (claim + examples) | a claim followed by examples that support it (index 0) |
| rsff1-q4 | easy ("moving from" chain) | a long-standing business, to a drop in sales, to a failed fix, to a better one (index 2) |

### Part 2 of 2 — What a Part Does and Where a Passage Turns
Teaching text `rsff2-parts`: 2,784 characters. Paragraph function (cover-up test), sentence function (first sentence sets up; But/Yet turns), shifts. Worked examples: Marrow Beach (function of paragraph 2), desert bloom (shift from belief to bloom). Trap: true of a different paragraph; shift halves backward.
Pool easy types covered: paragraph function (#0 cranberry, #20 Tamber rail, #33 Dunmore, #36 Sorvino), first-sentence function (#14 glacier), shift general/belief → specific (#15 endowment), pivot sentence "signals a shift from" (#34), reception shift (#35 Sorvino), repeated past → one recent visit (#37 Castillo).

| id | difficulty | correct option |
|---|---|---|
| rsff2-q1 | easy (paragraph function) | establish that the squid was long seen as a legend (index 2) |
| rsff2-q2 | easy (first sentence function) | state what the whole process begins with (index 0) |
| rsff2-q3 | easy (sentence signals shift) | Vance's loud early music to his quiet later music (index 3) |
| rsff2-q4 | easy (shift in time) | repeated childhood trips to one recent morning (index 1) |

## 30+ (`act-reading-structure-function-thirty-plus-act`)

Teaching text total: 10,425 characters.

### Part 1 of 3 — Mapping Argument Passages
- `rsft1-chains` 1,944 chars: strength words on each link (granted limited force vs rejected, conceded vs dismissed, qualified vs firm); worked example library late fees.
- `rsft1-findings` 1,746 chars: finding / explanation / alternative / test; two experts then a verdict that credits each; worked example breakfast and grades (function of paragraph 4).
Pool hard types covered: #22 four-day week (granted limited force, conceded, qualified), #7 brain (old view, challenged, defended, undermined), #41 trees (finding, reading questioned, test), #3 canal/railroad (paragraph credits part of each expert).

| id | difficulty | correct option |
|---|---|---|
| rsft1-q1 | hard (argument organization, strength words) | A popular claim is granted a small effect, a better argument follows, a drawback is admitted, and the conclusion is limited (index 1) |
| rsft1-q2 | hard (old view challenged/defended/weakened) | An old view is stated, challenged by a proposal, defended by its holders, and then weakened by new evidence (index 3) |
| rsft1-q3 | hard (finding, explanation questioned, test) | A finding is reported, its usual explanation is questioned, and a study weighing two explanations is described (index 0) |
| rsft1-q4 | hard (paragraph weighs two experts) | show that each historian's account explains part of the decline (index 2) |

### Part 2 of 3 — The Function of Key Sentences
- `rsft2-endings` 1,713 chars: final sentences that complicate, balance change with continuity, or weigh evidence; go-with vs push-against test; worked example two rival newspapers.
- `rsft2-pivots` 1,668 chars: pivot sentences that doubt the explanation not the finding; narrative sentences linking memory and action; worked example Marisol at the pool.
Pool hard types covered: #10 weavers (final sentence complicates), #29 banjo (continuity against change), #43 trees (each explanation has support), #42 trees (pivot introduces doubt), #12 Priya (last sentence shows past shaping present).

| id | difficulty | correct option |
|---|---|---|
| rsft2-q1 | hard (final sentence: continuity vs change) | set a lasting feature against the many changes (index 3) |
| rsft2-q2 | hard (final sentence weighs evidence) | show that the evidence lends support to both ideas (index 0) |
| rsft2-q3 | hard (pivot sentence raises alternative) | offer a different reason the score gap might exist (index 2) |
| rsft2-q4 | hard (narrative last sentence links past habit) | show Nadia carrying on her grandfather's quiet habit (index 1) |

### Part 3 of 3 — Shifts in Focus and Time
- `rsft3-focus` 1,695 chars: same subject, new purpose (describe → reconsider, report debate → take a side); worked example the sister's hatchback.
- `rsft3-time` 1,659 chars: flash-forward / flashback / return signals, NOW-BEFORE-AFTER marking, frames; worked example Jun's recital eve.
Pool hard types covered: #17 grandmother's kitchen (description → rethinking), #25 Odile (one sentence steps out of the main time), #26 Odile (whole-passage handling of time).

| id | difficulty | correct option |
|---|---|---|
| rsft3-q1 | hard (shift: account → reinterpretation) | an account of skills learned to a new view of the job's real value (index 0) |
| rsft3-q2 | hard (shift: debate → author's challenge) | a summary of a debate to the author's challenge to its premise (index 2) |
| rsft3-q3 | hard (sentence steps out of time: flashback) | turns back to a time well before the scene narrated (index 1) |
| rsft3-q4 | hard (whole-passage time: present frames memory) | A scene from childhood is framed by the narrator's present (index 3) |

## Notes
- Worked examples deliberately mirror the hard pool structures (e.g. the breakfast and library examples share skeletons with #3 and #22); all practice passages use fresh contexts and option wording.
- Real-science facts used: giant squid first photographed live in 2004 off Japan; deltas form where rivers slow; appendix "bacterial reservoir" proposal and independent evolution across mammals; eggshell pigment and calcium. The speckled-egg study in rsft2-q2 and the dog-owner study in rsft1-q3 are invented and unattributed.
- rsft1-q4 refers to petroleum displacing whale oil (historically accurate); Calder Bay and both historians are invented.
