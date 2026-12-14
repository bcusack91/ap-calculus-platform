# Site overhaul (December 2026): Fable review list

**Reviewer:** Fable. **When:** this week, when the Fable credits reset (Wednesday 2026-12-16).

**Why this review exists:** the owner asked for it. All of this work was done on Opus 5.5 after the site review in SITE-REVIEW-2026-12.md (Plans A–I plus the owner decisions at its end).

**Status:** nothing is pushed and nothing is written to production. Production steps (migrations, imports, flag flips) are listed at the end and wait for this review and the owner's go-ahead.

Each workstream below gets these entries as it lands: commit(s), files, what was verified (tests, blind solves) and the judgement calls to check.

## Workstreams

**Wave 1** (started 2026-12-14):

| ID | Plan items | Area |
|---|---|---|
| W1 | A1, A12, B engine, D (KaTeX/TTS) | Lesson engine |
| W2 | A2, A14, E3, E8, E12 | Ratings, course ladders, bots, leaderboards and weekly leagues |
| W3 | A3, owner rule #9 | Student name privacy, aliases with moderation, forced rename, profile basics |
| W4 | A4, E5 | Squads replacing Study Groups |
| W5 | A5, A6, A13, F, H | Student dashboard, navigation, onboarding, landing page, contrast |
| W6 | G1–G6 | Teacher dashboard (demo class, Assign, Class games merge, /for-teachers) |
| W7 | A7–A11, Plan C small items | Content fix-now: keys, lint, ACT test retired, trademarks, rainbow figure, labels, APUSH plans, MCAT retag |
| W8 | D | Rendering and flashcard sweep (units, carets, cards, audit tool) |
| W9 | I | Market research: DAT, then state end-of-course exams (docs/markets/) |
| W13a/b | C | Humanities question-bank answer-length rebalance (8 banks), with blind re-solve |
| W14a/b | C | AP Physics and AP Chemistry practice-form difficulty rewrite, with blind re-solve |
| W15a/b | C | Missing AP Physics 2 lessons (capacitance, RC, kinetic theory; wave properties, sound, standing waves) |

**Wave 2** (after W2/W3, W8 and W1 land):

| Item | Plan |
|---|---|
| Ghost matches and the learning AI Rival | E10 |
| Playable challenge links for guests, share cards, notifications, seasons | E1, E2, E6, E7, E9 |
| Class battles between schools (invite-only) and class-vs-class | E4, E11 |
| Lesson chunking (Gov, MCAT, APUSH, Lit/Lang) and diagrams | B content |
| SAT R&W drills, extra practice forms, SAT form v5 form-only pool, 2027 AP format check | Rest of Plan C |

## Per-workstream review notes

### W9: market research (docs/markets/DAT-OPPORTUNITY.md, STATE-EOC-OPPORTUNITY.md)
**Claims to spot-check against the sources cited in the docs:**
- DAT examinees: 17,099 in 2025 (ADA report, March 2026), up 41% since 2021.
- 200–600 score scale since March 2025.
- Orgo specifications revised in April 2026.
- Fee $580.

**Recommendations:**
- DAT: free PAT generators first, then an MVP in about 10–12 weeks at about $99.
- State EOC exams: Florida first, Texas second, New York for SEO only.

**Estimates, not reported figures:** the NY, GA, NC and LA volumes.

**Judgement calls to check:**
- Released state items are treated as not reusable commercially, so all items would be original.
- Revenue estimate: about $25k–$100k a year.

## Production rollout steps (after review)
(filled in as each one lands)
