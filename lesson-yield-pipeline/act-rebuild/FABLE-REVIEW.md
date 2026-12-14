# For Fable: review of the ACT parity work done on Opus

The owner asked (2026-12-14) for Fable to review this work once Fable credits return (Wednesday 2026-12-16). The Fable limit was hit near the end of the content build; everything below was done on Opus 5.5. Nothing here has gone to production: the rebuilt course is behind `ACT_REBUILD_LIVE` (false) and every production step waits for the owner.

How every item was checked: an Opus author wrote it and ran the gate script, then a separate keyless Opus solver answered it blind (`ACT-SOLVER-BRIEF.md`), and `scripts/act-rebuild/accept.ts` compared the solver with the key. Any disagreement or solver flag was fixed and either re-solved or checked by hand. `verified.json` lists what passed. A second, independent model has not yet looked at any of it: that is what this review is for.

## What to review, in priority order

### 1. Science 6 fix pass (commit 971809c0)
Five conflicting-viewpoint items were tightened after a blind solver found answers resting on a view's silence (scv-ent-3b, scv-pool-4, scv-pool-14, scv-pool-15, scv-pool-36), then two more after a re-solve (scv-pool-9: Scientist 1 now says bird numbers held steady; scv-pool-33: distractor replaced). Shared view constants changed, so other items using them were re-solved (56/56 agree). Check the views still read naturally and that no item now gives its answer away.

### 2. Flashcards and card checks: 46 topics, 736 cards, 3,392 check questions
Files: `prisma/card-seeds/cards-act-*.json`, `src/data/flashcard-checks/topics/act-*-act.ts`, `src/data/flashcard-checks/variants/act-*-act.p1.ts`, generated JSON in `src/data/flashcard-checks/generated/act-*-act.json`. Brief: `ACT-CARDS-BRIEF.md`. One report per topic: `reports/cards-*.md` (each lists the author's own doubts).
- 16 cards per topic. Calc cards carry 7 checks, concept cards 3. Every check was blind-solved; all 46 topics agree with the key after fixes.
- Key errors the solver caught (fixed): Math 1 c11v4 (count of 8s in 1/7's first 100 digits is 17, not 16).
- Two-answer or wording problems fixed after the solve: Math 5 c10v5, Math 14 c16v1 (triangle was over-determined: two sides and two angles that disagreed; now sides plus included angle), Math 15 c2v1, Math 18 c2v2 ("when minute 31 begins" was ambiguous), Reading 4 c14v1, Reading 5 c6v2, Reading 9 c3v1, c10v2, c15v2, Science 2 c14v2 (a second interval option was also true), Science 4 c15v2 (criteria vs constraints now defined in the stem), Science 6 c9 and c9v1 ("supports X but not Y" now "supports X and weakens Y"; then a full re-solve, 48/48), Science 6 c16 and c16v2 (strategy order now stated), Science 8 c16 (rock now clearly igneous).
- Please read the reports for: Math 7 card 11 #5 and card 16 #5, Math 9 card 15 (a hole's height, past the lesson), Math 11 (complex-root items past the lesson), Math 13 card 10 v5 (two tangents), Math 16 two-point variants close to an exit item, the strategy topics' scenario checks (Math 18, Reading 9, Science 10: less ACT-like than data items), Science 3 (uses real place elevations), Science 8 (osmosis, enzymes, the 10% rule, natural selection, V = IR, sound vs light, water cycle, plate tectonics and planet order have no card).
- Card-check options are shuffled on display (`shuffledOrder` in `src/lib/flashcard-check.ts`), so the authors' strict answer-position rotation is not visible to students.

### 3. Foundations and 30+ tracks: 42 topics x 2 twins = 84 lessons (commits bf644351, 6b59fbec)
Files: `src/data/interactive-lessons/act-act-*-{foundations,thirty-plus}-act-part*.ts`. Brief: `ACT-TRACKS-BRIEF.md`. Reports: `reports/tracks-*.md`. Foundations: 2 parts, one teaching section and 4 easy questions each. 30+: 3 parts, two teaching sections and 4 hard questions each. Strategy topics (Math 18, English 9, Reading 9, Science 10) have no twins. Exit quizzes reuse the base pool's easy tier (Foundations) or hard tier (30+).
- All 840 practice questions blind-solved and agree with the key. Fixes after the solve: Math 17 30+ (added "without replacement"), Science 6 30+ T-scvt1-q4 ("a small hole" now "a hole a few centimeters wide"), Science 9 30+ T-smut2-q3 (a wrong option was also a true refutation; now gives a false rate).
- Worth a look: several 30+ items deliberately reuse a pool hard item's structure with a new context (reports name them); Foundations parts cannot give every easy item type its own practice question (4 slots), so some types are taught by worked example only.

### 4. Go-live code (commit bf644351, behind the switch)
`src/lib/act-topic-split.ts` (old slug to successors, credit slugs, twin helpers), `src/lib/act-plan-rebuild.ts` (lane placement), `src/lib/act-plan.ts`, `src/lib/legacy-topic-redirects.ts`, `src/lib/flashcard-unlock.ts`, `src/lib/flashcard-deck-sync.ts`, `src/data/unit-tests/act.ts`, `src/data/exit-quizzes/lesson-built.ts` (`lessonTierQuizModule`), the class-plan route and `ClassPlan.tsx` ACT track selector, `prisma/add-act-rebuild-topics.ts`. Tests: `tests/lib/act-rebuild-golive.test.ts`.

### 5. Slide decks
Generated locally for all 157 ACT topics (46 new, 84 twins, 27 existing): 0 thin, 0 failed. Foundations 19-30 slides, 30+ 27-52, new base topics 30+. Production decks are generated as a go-live step.

## Judgement calls the owner or Fable should confirm
- **Note sheets dropped from parity.** SAT has none, so ACT gets none.
- **Track thresholds.** Section score below 18 goes to Foundations, 28 and up to 30+, otherwise regular (`ACT_FOUNDATIONS_BELOW`, `ACT_THIRTY_PLUS_FROM` in `src/lib/act-plan-rebuild.ts`). Placement is per section.
- **Teacher override reuses `ApTrackOverride`** with courseSlug `act-prep` and track `foundations | regular | thirty-plus`. No schema change.
- **Twins share their base topic's flashcards.** A Foundations or 30+ twin earns the base topic's cards instead of having its own deck.
- **English NO CHANGE in card checks.** English items put NO CHANGE first where the ACT would; the validators' answer-position balance was satisfied without moving it.
- **Strategy topics get cards** (Math 18, English 9, Reading 9, Science 10), with scenario-style checks.
- **Old topics kept, not split:** act-essay-writing-strategy, act-timing-test-strategies, act-test-day-strategy-act.

## Open items (also in OPEN-ITEMS.md)
- Rotations and dilations of points have no home in the new Math topics.
- Answer-length and em-dash sweeps over items copied verbatim from the old pools.
- `scripts/check-lesson-math.ts` does not read named-export lesson files, so it checks none of the rebuilt ACT lessons.

## Production rollout, after this review and the owner's go (in order)
1. `PROD=1 npx tsx prisma/add-act-rebuild-topics.ts` (dry run), then with `APPLY=1`: 46 topics, 84 twins, 8 track categories. Before the deploy.
2. Deploy with `ACT_REBUILD_LIVE` still false.
3. `PROD=1 DRY_RUN=1 npx tsx scripts/act-rebuild/apply-cards.ts --all`, then without `DRY_RUN`.
4. `PROD=1 npx tsx scripts/generate-topic-slide-decks.ts act-prep`.
5. Flip `ACT_REBUILD_LIVE` to true in BOTH `src/lib/act-rebuild-topics.ts` and the template string in `scripts/act-rebuild/register.ts` (otherwise the next register run writes it back to false), then deploy.
