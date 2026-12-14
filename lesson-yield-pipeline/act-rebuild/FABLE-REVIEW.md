# For Fable: review of the ACT parity work done on Opus

The owner asked (2026-12-14) for Fable to review this work once Fable credits return (Wednesday 2026-12-16). The Fable limit was hit near the end of the content build; everything below was done on Opus 5.5. Nothing here has gone to production: the rebuilt course is behind `ACT_REBUILD_LIVE` and every production step waits for the owner.

## What to review, in priority order

### 1. Science 6 fix pass (in commit 971809c0)
Five conflicting-viewpoint items were tightened after a blind solver found answers resting on a view's silence (scv-ent-3b, scv-pool-4, scv-pool-14, scv-pool-15, scv-pool-36), then two more after a re-solve (scv-pool-9: Scientist 1 now says bird numbers held steady; scv-pool-33: distractor replaced). Shared view constants changed, so other items using them were re-solved (56/56 agree). Check the views still read naturally and that no item now gives its answer away.

### 2. Flashcards and card checks for the 46 topics
Files: `prisma/card-seeds/cards-act-*.json`, `src/data/flashcard-checks/topics/act-*-act.ts`, `src/data/flashcard-checks/variants/act-*-act.p1.ts`. Brief: `ACT-CARDS-BRIEF.md`. Reports: `reports/cards-*.md`.
(Status and blind-solve results are filled in below as they land.)

### 3. Everything else built for parity after commit 971809c0
(Filled in as it lands: tracks, decks, note sheets, go-live code.)

## Judgement calls the owner or Fable should confirm
- (filled in as made)
