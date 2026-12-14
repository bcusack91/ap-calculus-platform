# StudyMondo: full site review and recommended plans (December 2026)

## Context
You asked for a complete review of StudyMondo, covering:
- text lessons (format and teaching approach);
- user interface (UI) and user experience (UX), and math rendering;
- copyright and factual accuracy;
- flashcards;
- competitive mode and how it spreads (virality);
- the student and teacher dashboards;
- study groups and leaderboard bots;
- course scope and question difficulty across AP, SAT, ACT and MCAT;
- new test-prep markets.

You asked for plans, not changes. Nothing has been changed.

Added at your request during the review:
- **Empty-queue opponents (E10):** ghost matches first, then an openly-AI Rival that learns from real play.
- **Rating-padding prevention (E12):** ratings per course ladder, tier ceilings and anti-farming guards.
- **Class battles between teachers at different schools (E11):** teacher directory, messaging and a battle builder.

Method:
- Three read-only review passes: lessons and flashcards; dashboards and competitive; content quality.
- I re-checked every High finding in the code myself.
- Read-only queries of the production database (with your OK).
- Your earlier traffic and funnel data, and a short market search.

The plans run roughly in order: fix-now bugs first, then the changes that matter most for growth.

---

## The big picture (read this first)

1. **Getting people to the site is the bottleneck, not the product.** About 12 signed-in organic users a day. 29% of sign-ups return after 7 or more days. 15 outside teachers have signed up, and only one ever got students into a class.
   - Lots of content is already built. What's missing is an easy first visit and reasons for people to share it.
2. **Competitive mode can't take off as a live queue.** Production, last 30 days:
   - 16 matches;
   - 3 of those between two people;
   - 7 people in total.

   At that volume a live queue almost never finds a partner, which is why the bots get used. To spread, it has to work without both players online at the same time: challenge links, weekly contests, class against class.
3. **Study groups have never been used.** Zero student-created groups in production, and "Join" is broken (it posts to `/api/join-class`, which doesn't exist). Rebuild them; don't patch them.
4. **The text lessons are the weakest part of the learning experience,** next to the MCAT video player you like:
   - long reading with no checks;
   - a wrong answer is revealed on the first click and the section still counts as done;
   - almost no diagrams in the sciences;
   - one bug hides every in-lesson quiz in AP Physics C.
5. **Content quality is uneven.**
   - Excellent: the MCAT full-lengths, the Enhanced ACT forms, the SAT 700–800 tier and the AP Calc forms.
   - Weak:
     - the humanities question banks: the right answer is the longest option 83–89% of the time;
     - AP Physics and Chemistry practice: mostly one-step formula plugging, easier than the real exam;
     - the old 60-question ACT test, which still produces a 1–36 score.

---

## Production data gathered (read-only)
- **Leaderboard:**
  - The practice bot is #1 in the data (rating 1212, 85 matches), but the live page already hides it. The filter `REAL_PLAYER_PROFILE` in `src/lib/ai-opponent.ts` has been live since commit 4a860816.
  - What the page actually shows at #1 is **your own account ("Cusack")**. Four of your accounts are in the top 25: personal Gmail, Yahoo, the cusackprep ADMIN account and the TEACHER account.
  - Most other entries have a single match from April to July 2026.
  - The board shows first name plus last initial publicly, with no under-13 filter.
- **Matches:** 16 in 30 days (3 between two people, 7 humans). 63 in 90 days (11 between people, 23 humans). 320 in 365 days.
- **Friend challenges (sent but not played live):** 2 in 30 days, 8 in 90 days.
- **Study groups:** 0 ever.

---

## Plan A: fix-now bugs and risks (about 1–2 days, one commit set)
These are verified, cheap, and either visible to students or a safety risk.

| # | Problem | Where | Fix |
|---|---|---|---|
| A1 | AP Physics C in-lesson quizzes don't render. 126 files use `type: 'mcq'`; the renderer shows "Unknown section type" and lets students skip about 529 checks. | `src/components/InteractiveLessonRenderer.tsx:2014` (quiz adapter), `:1344` (completion list) | Route `mcq` through the existing `quiz` adapter and add it to the completion list. Add a test that every section `type` in `src/data/interactive-lessons` has a renderer. |
| A2 | Leaderboard shows your accounts and test accounts. Bots aren't flagged at the data level. 2v2 bots appear as students in class rosters ("AI T."). | `src/lib/ai-opponent.ts`, `practice-ai/route.ts:66-88`, `class-pool-server.ts:498`, `api/stats/route.ts` | Add `User.isBot` plus a `User.hideFromRankings` flag (set for bots, the ADMIN account and your test accounts). Make `isAIOpponent` match the whole `@studyai.com` domain. Filter the homepage stats too. Reset the bot profiles. Add a test that every ranking query uses the filter. |
| A3 | Children's privacy: Open Lobbies show hosts' full names to strangers. Study-group creators get "teacher" views of members' full names. Under-13 users appear on the public leaderboard. | `api/competitive/open-lobbies/route.ts:102,118`, `class-pool-server.ts`, leaderboard query | Show first name + initial in lobbies. Leave under-13 users (`birthYear`) off public boards. Add a profile setting "Hide me from public leaderboards". |
| A4 | Study group Join is broken (posts to a route that doesn't exist). | `src/app/study-groups/page.tsx:68` | Hide the page until Plan E rebuilds it (it has zero users). |
| A5 | Developer placeholder shown to students: "Interactive control chart visualization will render here". | `src/components/SixSigmaDashboard.tsx:251` | Remove the Six Sigma panel. |
| A6 | Four 2025 "Seasonal Events" shown as ended, with prizes never awarded. | `src/components/SeasonalEvents.tsx:24-75` | Remove now; seasons come back in Plan E. |
| A7 | Wrong or broken answer keys: torque "Both B and C" (τ = Iα, not mass × α); "Both A and B" items that break once options are shuffled. | `ap-physics-1-diagnostic.ts:204,214`; `competitive-questions/ap-physics-c-mech-bank.ts` ids 39, 53; `ap-physics1-bank.ts` id 419; `ap-statistics-bank.ts` id 1515; `act-practice/mcqs.ts:13,19` | Rewrite as single-answer items. Add a lint rule for `(Both\|Neither\|All of) [A-D]` and for explanations that say "Option X". |
| A8 | The old 60-question ACT test (sin 30°, "30% of 250") still gives a 1–36 score and is where the score predictor links. | `src/data/act-practice/*`, `src/app/act-practice/page.tsx` | Point `/act-practice` at the Enhanced full-length forms and retire the old test. |
| A9 | Trademark notices missing for ACT®, MCAT®/AAMC and ASVAB. | `src/components/footer.tsx:114`, `src/app/terms/page.tsx:36` | Add them to the footer and Terms. |
| A10 | Wrong physics in the rainbow image (AI-generated): rainbow on the sun's side, teardrop-shaped raindrop. | `public/optics/rainbow-formation-example.png` | Replace with a hand-drawn SVG (the deck-figures pattern). |
| A11 | Wrong exam-format labels: Physics C pages say "2025+" over 2027 numbers; bot pacing uses old ACT timings. | `ap-physics-c-mech-practice/config.ts:43` (check E&M too); `src/lib/bot-pacing.ts:110-114` | Fix the labels and use Enhanced ACT timing. |
| A12 | 442 hints authored as `hint2`/`hint3` never show. Per-question hints are dropped in Format D (Gov/APUSH/World). | `InteractiveLessonRenderer.tsx:4697-4718, 4527` | Show the hints in sequence and carry `hint` through Format D. |
| A13 | Premium upsells everywhere, but checkout is off, so every upsell ends at an error. | Dashboard Progress/Extras locks, profile | Hide the upsells until Stripe live keys are in. |
| A14 | Accuracy column on the leaderboard always shows 0% (never written). | `leaderboard/page.tsx:136`, `PlayerCard.tsx:64` | Calculate it, or drop the column. |

---

## Plan B: text lessons v2, bringing the video player's strengths to text (largest learning impact)
Measured problems:
- **Reading before the first check, per course:**

  | Course | Words per part | Longest stretch before a check |
  |---|---|---|
  | AP Gov | ~1,500 | up to 3,060 |
  | MCAT | ~980 | up to 2,810 |
  | APUSH, English Lit, English Lang | 1,280–1,370 | — |
  | Calc and Physics 1 | ≤412 | <660 (fine) |

- **Checks:** a wrong answer is revealed on the first click and the section still counts as done.
- **Worked examples:** solutions show immediately, with no "try it first" and no partly worked steps.
- **Diagrams:**

  | Course | Diagrams |
  |---|---|
  | Physics 1 | 0 |
  | Physics C | 0 |
  | Biology | 0 |
  | Statistics | 0 |
  | Chemistry | 1 |
  | MCAT | 4 |

  ACT Science lessons describe graphs in words instead of showing them.
- **Mobile:** about 30 characters per line on a phone (`p-10`), quiz cards don't support dark mode, and the H1 plus "Part N of M —" line is repeated.
- **Naming:** 640 in-lesson blocks are called "Exit Quiz", which clashes with the real 80% exit quiz.

**Engine changes (one renderer pass, every course benefits):**
1. **Check loop from the video player.**
   - A miss offers "Reread this section" and a second try; the answer is revealed only after the second miss.
   - Score first-try accuracy.
   - A section is complete only after a right answer or the reveal.
   - Reuse the logic in `src/lib/video-lesson-core.ts` (`solutionExcused`, `gradeNumeric`, `numericQuestionSchema`).
2. **Try-first worked examples.** Show the problem with each part's solution collapsed. A student who gets every part right can skip the solution; a miss shows only that part ("Show part (b)"). Typed numeric answers use tolerance grading.
3. **One zod schema for every section shape** (`multiple-choice`/`quiz`/`mcq` and typed-answer Formats A–D). It is checked in tests, and it would have caught A1 and A12.
4. **Module navigator** like the video player's: clickable sections with done/skipped state, time estimates, and resume at the first unfinished step.
5. **Mobile and naming pass:**
   - `p-4 sm:p-10`;
   - drop the repeated H1 and "Part N of M —" line (this also removes most em dashes);
   - tighter table cells and dark-mode quiz cards;
   - rename in-lesson "Exit Quiz" to "Part check";
   - remove the CDN KaTeX 0.16.9 script (`src/app/topics/[slug]/interactive/page.tsx:172`).
6. **Open each part with a short warm-up** of 2–3 questions on the previous part (spaced retrieval). ASVAB already does this.

**Content changes (rolled out course by course, through the usual author → check → blind-solve pipeline):**
- Limit text to about 350 words per screen, with a check at least every 500 words.
  - Order: AP Gov (89/98 parts too long) → MCAT (split each 5-question block into checks after each heading) → APUSH → English Lit and Lang.
  - The old ACT lessons are replaced by the rebuild at go-live; no work needed there.
- Diagrams where the skill depends on them:
  - Physics 1, 2 and C: free-body diagrams and motion graphs;
  - Chemistry: titration and energy diagrams;
  - Statistics: distributions;
  - ACT and SAT data: real graphs.

  Use the existing `figure` support (`src/lib/lesson-figure.ts`) and hand-drawn SVGs (deck-figures copyright rule).
- More typed recall in SAT math (about 25% of real SAT math answers are typed, i.e. student-produced) and in Calc derivatives.

**Pilot first:** AP Calc AB (your own students), then Physics 1. Compare first-try accuracy and exit-quiz pass rate before and after.

---

## Plan C: content quality, difficulty and scope

| Priority | Item | Detail |
|---|---|---|
| High | Humanities game banks give the answer away by length | Correct option is longest in 83–89% of items: `competitive-questions/ap-{african-american-studies,world-history,english-lit,english-lang,us-history}-bank.ts`; APES 72%, Gov 69%, Psych 57%. These banks feed competitive mode, teacher games and the daily question. Rebalance them with the length-audit process already used on the AP forms. Lessons too: Organic Chem 61%, Bio 34%. |
| High | AP Physics 1, Physics C and Chemistry forms are too easy | Mostly one-step plug-ins (e.g. `ap-physics1-practice/mcqs.ts:22,141,258`; `ap-chem-practice/mcqs.ts:629,692,763`). Rewrite them as multi-step, symbolic, graph, particle-diagram and experimental-design items. Move the plug-ins to the exit pools. |
| High | AP Physics 2 has no lessons for capacitance/RC circuits or for waves, sound and standing waves (CED Unit 14) | The lesson list ends at thin film. The planned Unit 13–15 videos will cover these; add text lessons in the meantime. |
| Med | MCAT exit pool is padded with game-bank recall items tagged "hard" | "Isoelectronic with Ne", "Balance H₂ + O₂". Re-tag the difficulty and give passage-style standalone questions most of the weight. |
| Med | AP Bio and Chem exit pools include middle-school items | E.g. `exit-quizzes/ap-chemistry.ts:955` (states of matter). Remove or move them down a level. |
| Med | SAT forms draw from the lesson exit pools | So a practice score is partly recall. Build a form-only pool, as MCAT does, as form v5 (v1–v4 stay frozen). |
| Med | APUSH study plans stop at 1945 | Periods 8–9 lessons exist but aren't scheduled. Add them to `src/data/ap-us-history-study-plans.ts`. |
| Med | One practice form only | All humanities APs, Physics 2, Physics C, Stats, CSA/CSP. Add forms 2–3, starting with the highest-traffic courses. |
| Med | SAT R&W exit drills are lesson checks, not SAT-format items | E.g. `sat-transitions-organization.ts` "Which set contains contrast transitions?" Replace them with SAT-format items. |
| Low | Duplicate or retired topics | CSA duplicates (`array`/`arrays`, `2d-array`/`2d-arrays`…); Chem entropy ×3; Calc AB `limits-at-infinity` ×2; Physics C `variable-mass` is beyond the CED. |
| Low | ACT form late math is a little flat | fl1 Q41–45. Add log, conic, matrix and vector items at the end of new forms. |
| Check | 2027 AP formats | The site uses 42 MCQ for Calc, Physics and Precalc. These differ from 2025–26, which may be correct for 2027. Verify every course config once against the College Board 2026–27 exam pages. |

**Scorecard (1–5; coverage / difficulty realism / quality):**

| Course | Coverage | Difficulty | Quality |
|---|---|---|---|
| Calc AB | 5 | 4 | 5 |
| Calc BC | 4 | 3 | 4 |
| Physics 1 | 5 | 2 | 3 |
| Physics 2 | 3 | 2 | 3 |
| Physics C | 4 | 2 | 3 |
| Chemistry | 4 | 2 | 4 |
| Biology | 4 | 3 | 4 |
| Precalc | 5 | 3 | 4 |
| Stats | 4 | 3 | 4 |
| History and Gov | 4 | 3 | 2–4 |
| Lang and Lit | 4 | 3 | 3 |
| CSA and CSP | 4 | 3 | 3 |
| SAT | 5 | 4 (hard tier), 2 (drills) | 4 |
| ACT (rebuild) | 4 | 4 | 4 |
| ACT (old test) | — | 1 | 1 |
| MCAT | 5 | 5 (full-lengths), 2 (exit pool) | 5 |
| ASVAB | 4 | 4 | 4 |

---

## Plan D: math rendering and flashcards
**Rendering** (none of these is a crash; they look sloppy and sometimes give away answers):
- 1,252 units set as italic math (`$m/s^{2}$`). Physics 1 has 856; most likely from the old automatic LaTeX conversion. Change them to `\text{m/s}^2`.
- 505 raw `^`/`_` outside math (`10^-6`, `K_sp`, "4.2 x 10^7"); MCAT has 189.
- Options that mix rendered math with plain text, which makes one option stand out. Example: `sat-sat-exponential-functions-sat-part1.ts:136`.
- 60 unicode operators inside math. 12 long `\text{}` blocks in display math that can't wrap on a phone (`calcab-chain-rule-calcab-part2.ts:121`).
- Raw TeX can flash on screen while KaTeX lazy-loads (`src/lib/katex-lazy.ts:36`). `InlineLatex` should re-render once it loads.
- Flashcard formatter: it bails out if any `$` appears (`src/lib/format-flashcard-content.ts:10`), so cards that mix styles show raw TeX.
- Text-to-speech says "math expression" for every formula. Use the existing `latexToPlain`.
- **Audit tool:** `content:audit` writes temp files and only scans `src/data/**/*.ts`. Give it a stdout-only mode, add UNIT, CARET and MIXED-OPTION rules, and extend it to `prisma/card-seeds`, `prisma/flashcard-exports` and DB exports.

**Flashcards:**
- **Factual errors:**
  - `prisma/flashcard-exports/ap-physics-1/dynamics.json#17` says "N = mg cos θ" as a general rule (and #15 assumes the same for friction).
  - `kinematics.json#21` has "a = −g downward" (double sign).
  - `#30` uses the arctan formula with no warning about which quadrant the angle is in.
- **Fill-in-the-blank cards that give away the answer:** 47, e.g. MCAT `mcat-bio-biochem-foundations.json` #23, #159, #207.
- **Vague prompts:** 317 MCAT fronts end in ":" ("Prokaryotes lack:"). Give each one a real question.
- **More than one fact per card** (AP Chem acids-bases #0, Precalc #47): split them.
- **SAT and ACT card backs average about 40 words** (strategy mini-lessons). Keep the strategy content in decks and lessons; cut card backs to a bold answer of 25 words or fewer plus one line of why.
- **Duplicates:** 58 MCAT parent/subtopic duplicates; SAT seed duplicates (`cards-sat-advanced.json` re-holds the per-topic files).
- **Images:** add an image field to `Flashcard` for anatomy, physics and figure cards (none exist today).
- **Em dashes:** 942 in card exports and 91 in seeds; also in UI strings (`ExitQuiz.tsx:377,593,613`, `TopicEntranceQuiz.tsx:505-525`, `FlashcardStudySession.tsx:228,234`). Remove them, consistent with your style rule.

---

## Plan E: competitive mode and virality, redesigned to work without both players online at once
The goal is a loop where a student shares, a friend plays without an account, and then signs up.

1. **Playable challenge links.**
   - Replace `ChallengeAFriend` (which only unlocks a subject) with the working async challenge (`/competitive/async/[id]`).
   - A friend who isn't signed in plays the same 10 questions as a guest and sees "You beat Maya 8–6". Signing up saves the win.
   - Reuse the guest pattern from `src/lib/video-lesson-guest.ts`.
   - Don't apply the unlock gate (`competitive/page.tsx:179-288`) to people arriving from a link.
2. **A shareable result card after every match, diagnostic, exit-quiz pass and rank-up.**
   - Use the phone's native share sheet (`navigator.share`), plus copy link.
   - Reuse the single image renderer in `src/lib/og`. `ShareScoreCard.tsx` currently shares only the page URL.
3. **Weekly leagues instead of one all-time list.**
   - Groups of about 30 by course, reset every Monday, with promotion and relegation.
   - Bots, staff and under-13 users are excluded.
   - New players can place in the first week.
4. **Class-vs-class and school leaderboards that teachers start.** One teacher challenges another teacher's class. This is the main way teachers would bring in other teachers.
5. **Squads, replacing study groups.**
   - A separate `Squad` model, not stored as `Classroom`, so there's no leak of teacher rights.
   - Shared weekly goal, group streak, squad leaderboard and squad async challenges.
   - **No free-text chat** (minors): fixed reactions only; name filter; report, leave and remove.
6. **Seasons tied to the exam calendar, run from the server** ("AP May Season", "SAT March Season"), with a soft rating reset and cosmetic rewards from the existing PowerUps shop.
7. **Notifications:** email and push when someone challenges you; tell a student when a friend passes their weekly score. Reuse the Resend cron infrastructure.
8. **Bots:** keep them as clearly labelled practice opponents ("Practice bot · Alex"). Never show them as classmates.
9. **Diagnostic challenge cards** are on only 10 of about 33 diagnostics: add them to all.

### E10. Empty-queue opponents: ghosts first, then a learning AI Rival (decided)
**Goal:** a student whose queue is empty still gets an opponent they beat about 50–60% of the time.

**Order of fallback:**
1. **Live queue:** wait about 20 s, then widen the rating range as the queue does today.
2. **Ghost match:**
   - The opponent is a real recorded run by another real student, on the same course ladder (see E12), replayed answer by answer with its real timing.
   - Pick the ghost whose rating puts the student's expected win chance near 55%, about 35 rating points below the student's ladder rating.
   - Avoid the student's own runs and any run they've already faced.
   - Shown honestly ("Maya R.'s run · Tuesday"; first name + initial; never under-13 runners).
   - Rated normally: the ghost's rating at the time of its run is the opponent rating.
3. **AI Rival:** used when no suitable ghost exists.
   - An openly AI, persistent character with a name, avatar and personality, and a head-to-head record ("You vs Rival: 7–5 this week").
   - Unrated, and never on leaderboards.
   - Rewards: Rival wins count for streaks, XP and quests, so they still feel worth playing.

**How the Rival learns to play like a student at a given rating** (it evolves as real data grows):
- **What it learns from:** every real human-vs-human and ghost match answer: rating band, course ladder, the question's difficulty, correct or not, and seconds taken. The sources are the match `gameData` and the answer log (`QuestionActivity`).
- **The model it learns, per course ladder:**
  - **Accuracy:** P(correct) = logistic(skill(rating) − difficulty(item)).
    - Each question gets its own learned difficulty value, from all attempts on it. This is a standard one-parameter item-response model.
    - Rating maps to skill through a learned slope.
    - Until data exists, the prior comes from today's hand-set tables in `src/lib/bot-pacing.ts` (`botAnswerPlan` / `planBotMove`).
  - **Speed:** seconds per question follow a log-normal distribution with parameters per rating band × difficulty tier. They are fitted from real timings, with a slower fallback on wrong answers.
  - **Smoothing:** estimates are shrunk toward the prior when there are few observations, so early data can't swing the bot.
- **When it updates:**
  - A nightly cron job refits the parameters (reuse the existing `CRON_SECRET` cron routes).
  - The parameters are versioned in a `RivalModel` row per ladder, so any change can be rolled back.
- **Playing a match:**
  - Pick a target rating about 35 points below the student's ladder rating (expected win near 55%).
  - Simulate each answer from the model at that rating on the actual questions in the match, with human-like timing variation.
- **Per-student adjustment:** a small `RivalState` per user and ladder nudges the target rating up after a student win and down after a loss. It keeps the student's rolling 10-match win rate against the Rival within 50–60%.
- **Self-check:** each week, compare the model's predicted accuracy and timing with what real students at each rating actually did. Flag any ladder where the error is over 5 points or the 50–60% band is missed.
- **Reuses:** the bot-pacing tables (as the prior), `ai-opponent-identity.ts` (avatar art only, for the Rival's fixed look), the queue fallback in `QueueSearchPanel.tsx`, and the async-challenge rating code (for ghosts).
- **New data:**
  - `RivalModel` (per ladder, versioned parameters);
  - `ItemDifficulty` (per question key; the question-key hash already exists);
  - `RivalState` (per user × ladder);
  - a `source` field on matches: `live | ghost | rival | class | async`.

### E12. Stopping rating-padding on easy material
**The problem:**
- `CompetitiveProfile.overallMMR` is one rating for every course.
- The queue pairs within ±50 rating regardless of subject (`api/competitive/queue/route.ts:111`).
- So an AP Calc BC student at 1,100 can queue in Grade 8 ratios against 8th graders at 1,100 and win nearly every match.
- The formula (`calculateMMRChange`, `src/lib/competitive-utils.ts:1800`) does shrink gains against much lower-rated players. But here the ratings *look* equal, so every win pays full value.

**The fix, in layers:**
1. **A separate rating per course ladder.**
   - Each course (or course group, such as "Middle-school math" or "AP Calculus AB/BC") gets its own rating in a new `LadderRating` table (user × ladder: rating, matches, last played).
   - Matches move only the rating for that ladder.
   - Matchmaking, ghosts and Rivals all use the ladder rating.
   - Existing players start every ladder at their current overall rating, then each ladder calibrates on its own.
2. **Course tiers with rating ceilings.** Each ladder gets a level tier:

   | Tier | Courses |
   |---|---|
   | 1 | Grades 4–8 |
   | 2 | Pre-algebra, Algebra 1, Geometry |
   | 3 | Algebra 2, PSAT, ASVAB |
   | 4 | SAT, ACT, most APs |
   | 5 | Calc BC, Physics C, Organic Chem |
   | 6 | MCAT |

   - Each tier has a rating ceiling. Above the ceiling, wins on that ladder pay a sharply smaller amount (for example ×0.25, then 0 within 100 points of the ceiling).
   - A student can still play easy ladders for fun or practice, but can't climb indefinitely there.
3. **The headline rating combines ladders, weighted by tier.**
   - The rating on leaderboards and profiles is a weighted average over the ladders the student has played enough (5+ matches), with higher tiers weighted more. Easy ladders can't lift it much.
   - Leaderboards and weekly leagues (E3) are per ladder anyway, so an 8th-grade ratios leaderboard only ranks people playing that ladder.
4. **Matchmaking guards.**
   - **Same ladder only.**
   - **Age gap:** players more than about 3 grade levels apart aren't paired in the open queue (using `birthYear` or the course grade band). That also protects younger students.
   - **Easy-ladder play is unrated:** a student whose highest-tier ladder is two or more tiers above the queue's ladder plays it "for practice" (shown up front), and it doesn't change ratings for either side.
5. **Farming and collusion checks.**
   - **Repeat opponents:** each additional rated result against the same opponent within 24 h counts for less (100% → 50% → 25% → 0).
   - **Async challenges:** win-trading between two accounts is detected (alternating wins, many matches) and those results are made unrated.
   - **Daily cap:** at most about 25 rated matches per day per ladder.
   - **Ghosts:** a student can't face the same ghost twice, or their own past runs.
6. **Gains weighted by question difficulty** (optional, later): with learned question difficulty (E10), a win built on hard questions moves the rating a little more than one built on easy questions.
7. **Moving to the new system:**
   - Keep `overallMMR` as the combined rating, so existing code and pages work.
   - Create one `LadderRating` per course each player has played, starting at their current rating.
   - Rebuild ratings by replaying recorded match history under the new rules (a script with a dry run first).

**How E12 will be checked:**
- A simulated "BC student farming Grade 8" scenario: after 200 easy-ladder wins, the headline rating rises by no more than the tier allows, and by 0 once the gap rule applies.
- Unit tests for the tier ceilings, the repeat-opponent discount, and the daily cap.
- A dry run of the replay on production data, compared before and after, before any write.


### E11. Class battles between teachers at different schools (your request)
**Goal:** a teacher finds another teacher of the same course elsewhere, messages them, and schedules a class-vs-class battle. Every battle recruits a second teacher, so this is the strongest teacher-to-teacher growth loop available.

1. **Teacher directory (opt-in):**
   - "Find a class to battle": filter by course (e.g. AP Chemistry), level, time zone, and size of class.
   - Each listing shows the teacher's display name, school (optional), state, course and class size, never student data.
   - Only verified teachers are listed. Reuse `/api/teacher/activate`; add a school-email-domain check or a manual approval queue.
2. **Teacher-to-teacher messaging:**
   - A simple in-app thread between two teachers (adults only), with email notifications through Resend.
   - Teachers' own emails stay hidden until they choose to share.
   - Report and block, rate limits, and an admin view of reported threads.
   - Students never see or join these threads.
3. **Battle builder** inside the thread: propose course, topic(s), date window, format and number of questions. The other teacher accepts or edits. An accepted battle creates a `ClassBattle` linked to both classrooms.
4. **Formats:**
   - **Async window (default):** each student plays the same set at any time over 1–7 days, so time zones and bell schedules don't matter.
   - **Live:** both classes play at an agreed time, reusing the class match pool and live session infrastructure (`class-pool-server.ts`, `ClassMatchLive.tsx`).
5. **Fair scoring:**
   - The class score is the average of each participant's best score, multiplied by a participation factor (share of the roster who played), so class size doesn't decide it.
   - Bots and ghosts never count.
   - Teachers see their own students' item-level results (flows into the gradebook as an optional assignment); the other class only sees the totals.
6. **Battle page and share card:** live scoreboard, final result, MVP badge per class (first names only within your own class), and a share card the teachers can post (reuse `src/lib/og`).
7. **Safety:**
   - No student-to-student contact across schools.
   - Students on the other side appear as "Westfield HS · Student 14", never by name.
   - Under-13 classes allowed only if both teachers say yes.
   - Shared data is limited to aggregate scores (consistent with the DPA).
8. **New data:** `TeacherDirectoryListing`, `TeacherThread` and `TeacherMessage`, `ClassBattle` (with `ClassBattleParticipant` per classroom and per-student results). Battle questions come from the existing pools via the same question generator as class games.
9. **Seeding while the teacher base is small:**
   - a "House League": your own classes, and later invited teachers, start a monthly AP Chem/Calc battle;
   - you can personally match the first teachers who list themselves;
   - tie it to the Seasons (E6) so there's always a battle to join.

---

## Plan F: student dashboard and navigation (cut clutter)
Today `src/app/dashboard/page.tsx` (1,184 lines, about 11 fetches) shows up to six banners above "Your next step":
- one readiness bar and one goal card per course;
- five flashcard entry points;
- three streak displays;
- four tabs.

**Target layout:**
1. **"Your next step" card at the top.** Resolver: `src/lib/dashboard-next-step.ts`.
2. **One "Your exams" card.** One row per course: predicted score, days to the exam, and the next readiness step. This replaces the repeated per-course cards.
3. **"Today" strip:** cards due, daily question, class work.
4. Everything else (progress charts, achievements, schedules, notes, Pomodoro) moves to **Progress** and **Tools** pages, not tabs on the dashboard.

**Details:**
- New users see only the next-step card plus a "here's what you'll get" preview; no zero-value stats.
- One flashcard entry point and one streak display.
- One meaning of "plan", following the vocabulary in `src/lib/mcat-nav.ts`.
- Bottom tab bar on mobile: Today · Learn · Practice · Compete · Me.

**Navigation:**
- Give every course hub the MCAT grouped navigation (Learn / Practice / Test / Track) in place of the equal 8-card grid (`CourseToolGrid.tsx`). Move ASVAB and Geometry off the old `CourseHub`.
- Keep the course list in one place (it's duplicated in `navbar.tsx:28-68`, `onboarding/page.tsx:19-100` and `course-metadata`).
- Fix the duplicate Profile item in the mobile menu.
- Pick one brand spelling ("StudyMondo" or "Study Mondo") everywhere.

**Onboarding:** move the avatar picker to after the first study session, and drop or merge the "goal" step. Aim for two screens from sign-up to the first question.

---

## Plan G: teacher dashboard (adoption)
**Clicks today:**

| Job | Clicks |
|---|---|
| See who's struggling | 0 (good) |
| Assign work | 4–5 plus a long form |
| Review a student's answers | 2–3 |

1. **A demo class on first visit.** Sample students with realistic progress, Needs Attention items and a gradebook, so a new teacher sees the product working before inviting anyone. This addresses "1 in 15 teachers ever got students".
2. **"Assign" button** on the teacher dashboard (with a class picker) and on every topic page.
3. **Merge the three game systems** (Class games lobby, Scheduled class games, Class match pool) plus the "Competitive practice" assignment into one "Class games" area with Live and Scheduled modes.
4. **Split the 2,353-line class page.** Settings becomes its own page. Remove "Avg Mastery" across classes. Show readable names, not raw `ACTIVE` statuses or topic slugs (`teacher/page.tsx:797-802`).
5. **Rebuild `/for-teachers`** (104 lines today): screenshots, a 90-second walkthrough video, the demo class, the DPA (data privacy agreement) and privacy story, and "free for teachers".
6. **Contrast fixes** across teacher pages (`text-gray-400` metadata on white is about 2.5:1).
7. **Rostering and grade sync** (Edlink) and Microsoft sign-in stay deferred; they're still the district-level gate.

---

## Plan H: general UI, accessibility and the landing page
- **Landing page (`src/app/page.tsx`):** the hero says "Master Math & Science", but there are about 39 courses including humanities, SAT, ACT, MCAT and ASVAB. Add:
  - a teacher section;
  - a competitive-mode hook ("Challenge a friend; no account needed");
  - real screenshots;
  - your credentials (MCAT 517, SAT 1600);
  - social proof that doesn't count bots.
- **Contrast (accessibility standard WCAG AA):**
  - accent `#0284c7` on white is about 4.1:1 for small text;
  - white text on the gradient buttons is about 3.7:1;
  - focus ring is about 2.8:1;
  - about 380 uses of `text-gray-400`.

  Darken the tokens in `src/app/globals.css:72-81,511-515`.
- **Design-system consistency:** `src/components/ui` has zero imports; hard-coded indigo/purple appears in 114/117 files; 145 files draw their own inline SVG icons. Migrate gradually as each page is touched.
- **Profile basics:** edit name, change password, email preferences, hide from leaderboards.
- **Lesson UI strings:** remove em dashes (see D).

---

## Plan I: new markets (ranked by fit with what already exists)

| Rank | Market | Size and fit | Why |
|---|---|---|---|
| 1 | **DAT (Dental Admission Test)** | Size unconfirmed: the ADA's annual examinee report has the count; my rough sense is about 13–15k a year (check before deciding). High willingness to pay; 66 US + 10 Canadian schools. | Biology, general chemistry and organic chemistry overlap heavily with MCAT content you already have. The new parts are perceptual ability (spatial, a good fit for interactive tools) and quantitative reasoning (SAT/ACT math). Cheapest high-value expansion. |
| 2 | **State end-of-course exams (NY Regents, Texas STAAR EOC, Florida B.E.S.T./EOC) for Algebra 1, Geometry, Biology, Chemistry, US History** | Hundreds of thousands of students a year in those three states alone. Teacher-driven. | Algebra 1/2, Geometry, Bio and Chem content already exists. Feeds the teacher channel (Plan G) and class-vs-class growth; teachers must cover these exams. |
| 3 | **ATI TEAS (nursing school entrance)** | National volume not published (ATI). Large, steady pre-nursing market, many repeat takers (ATI says about 40% of takers in a typical year are repeating). | Reading, math, science (anatomy and physiology heavy) and English. You have most of the science and math. |
| 4 | **PSAT 8/9 and middle-school math** | Feeds the SAT pipeline | Grade 4–8 math is already built; mostly packaging. |
| 5 | **GRE Quant** | About 220k takers in 2024–25 (down from about 319k in 2021–22) | Pure math reuse from SAT. A shrinking market; low priority. |
| Skip | NCLEX (about 193k first-time US candidates in 2025, but clinical judgement content needs nurse authors), USMLE, LSAT, GMAT, bar exam | Outside your expertise or credibility | |
| Skip | PCAT | | Discontinued by Pearson (last tests in early 2024). |

Within current scope: **IB** (Math AA/AI, Physics, Chem, Bio) reuses AP content and is worth adding as course "lenses" later. CLEP is low priority.

---

## Recommended order
1. **This week (after the Fable ACT review):** Plan A in full; ACT go-live (retires the old ACT lessons and test).
2. **Next 2–3 weeks:**
   - Plan E1–E2 (playable challenge links and share cards);
   - Plan E12 course-ladder ratings and anti-padding guards (must ship before or with ghosts, since ghosts are rated);
   - Plan E10 ghosts, and the AI Rival starting from the bot-pacing prior, with the learning refit switched on as data builds up;
   - Plan F (dashboard trim);
   - Plan G1–G2 (demo class and Assign button);
   - Plan B engine changes, piloted on Calc AB.
3. **Next 1–2 months:**
   - Plan B content chunking (Gov → MCAT → APUSH → Lit/Lang) and diagrams;
   - Plan C humanities banks and Physics/Chem difficulty;
   - Plan E3–E7 (leagues, class-vs-class, squads, seasons);
   - Plan E11 class battles between schools: an invite-only House League first, then the open directory;
   - Plan H landing page.
4. **Spring:** Plan C additional forms; Plan I DAT pilot (bio and chem sections from MCAT material first).

## Decisions only you can make
1. Hide your own accounts from rankings: just the ADMIN and test accounts, or every staff account?
2. Remove study groups now and rebuild them as squads later (recommended), or fix Join now?
3. Retire the old 60-question ACT test entirely (recommended), or keep it as an "ACT warm-up" with no score?
4. Bots: keep human names labelled "Practice bot · Alex" (recommended), or plain "Practice bot"?
5. Allow guest play from challenge links (no account; recommended)? This is a privacy-policy check: no personal data is collected until sign-up.
6. Which new market to look into first: DAT (recommended) or state end-of-course exams?
7. ~~How the rival bot should appear~~ **Decided:** ghosts first, then an openly-AI Rival that learns, which is unrated (E10). Still open: which ladders count as which tier (E12; draft table above).
8. Class battles between schools (E11): directory open to every verified teacher, or invite-only at first (recommended while the teacher base is small)?

## Standing items (still open)
- Fable review of the ACT work, Wednesday 12/16.
- MCAT score pairs.
- MCAT pricing decision.
- Stripe live keys (also unblocks A13).
- Upstash paid plan.
- Turn on DKIM signing for Microsoft 365 email.
- YouTube end screens.
- Resubmit the sitemap.
- Saturday rollout:
  - vocabulary trim;
  - FRQ import;
  - SAT track split;
  - content re-imports;
  - push 17 commits.

## How each plan will be checked
- **Plan A:** each fix gets a unit test where possible:
  - every section type has a renderer;
  - every ranking query uses the real-player filter;
  - lint for letter-referencing answers.
  Then a full typecheck, `vitest run`, the content audit, and a Playwright pass of a Physics C lesson, the leaderboard (as a signed-out visitor) and the `/act-practice` page.
- **Plan B pilot:** first-try accuracy and exit-quiz pass rate on Calc AB before and after (from `QuestionActivity`); Playwright screenshots on a phone.
- **Plans C and D content:** the existing author → check → blind-solve pipeline; length-bias audit to near 25%; rendering audit with the new rules shows zero hits.
- **E10:**
  - A simulation test runs 1,000 matches against simulated students of different skill levels. Each skill band must settle at a 50–60% win rate against the Rival within 10 matches.
  - The model fit is tested on held-out real matches: predicted vs actual accuracy within 5 points per rating band.
  - Ghost selection never picks the student's own runs, runs already faced, or under-13 runners.
  - Then a weekly self-check report.
- **E11:** end-to-end Playwright run of two teacher accounts: list → message → propose → accept → two classes play → scores fair across class sizes. A privacy test: no student name crosses classes.
- **Plans E–G:** funnel report (`scripts/funnel-report.ts`) and GA4 key events, 2–4 weeks after each ship. Watch these numbers:
  - challenge-link → sign-up rate;
  - 7-day return rate (29% now);
  - share of teachers with at least one student (1/15 now).

---

## Owner decisions (2026-12-14), binding for the build
1. Hide the owner's own accounts from rankings (ADMIN, TEACHER, and personal test accounts).
2. Remove Study Groups now and rebuild them as Squads (E5).
3. Retire the legacy 60-question ACT test entirely.
4. Bots keep human names but are labelled ("Practice bot · Alex").
5. Empty queue: a ghost match first, then an openly-AI Rival that learns (E10).
6. Guests may play from challenge links.
7. Markets: research DAT first, then state end-of-course exams.
8. Class battles between schools (E11): invite-only at first.
9. **New rule: no student last names anywhere on the site.**
   - Show a first name or an approved alias only.
   - Aliases must be appropriate for under-18s.
   - A student with an inappropriate name must change it before playing.
   - Exception: a student's own teacher still sees the student's real name inside private class views (roster and gradebook).
10. Everything here goes to Fable for review this week (SITE-OVERHAUL-FABLE-REVIEW.md).
