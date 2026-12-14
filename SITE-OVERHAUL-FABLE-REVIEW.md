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

### W3: student name privacy, aliases, profile basics
**What it changed:**
- `src/lib/name-moderation.ts`: `checkName` and `checkAlias`.
- `src/lib/display-name.ts`: `publicDisplayName` now returns the first name only. New: `studentPublicName`, `PUBLIC_USER_SELECT` and `toPublicUser`.
- `src/lib/name-gate-server.ts`: `requirePlayableName` returns 403 `NAME_CHANGE_REQUIRED`. It is wired into the queue, team queue, practice-AI, lobbies, open lobbies, async challenges, class pool, teacher lobby, diagnostic challenges and squads.
- Profile APIs: `api/user/{profile,alias,password,name-status}`.
- The `NameChangeGate` modal, and a first-name check at signup.
- `scripts/overhaul/flag-bad-names.ts`.
- The allowlist test `src/lib/__tests__/name-select-allowlist.test.ts`.
- Migration `20261214200000_w3_name_privacy`: `alias`, `aliasKey`, `aliasStatus`, `nameFlagged` and `hideFromRankings`.

**Fixed along the way:**
- Open lobbies were sending the host's full name.
- Diagnostic-challenge create and submit stored the email local-part as the player's name.
- Teacher-lobby payloads sent every participant's email to students.

**Judgement calls to review:**
- Teachers and admins are shown by their full name and are never gated.
- Full student names are shown only to an adult class teacher (role TEACHER or ADMIN).
- Profile photos are removed from peer views.
- Name filter choices: "Dick" on its own is blocked (an alias is available instead); identity words are not blocked; 69, 420 and 1488 are blocked; aliases are one word and approved automatically once they pass the filter.
- Under-13s always show as "Student", and their leaderboard toggle is locked on.
- Email preferences are one master switch.

**Not done:**
- There is no teacher "flag this name" button (flagging is by script only).
- The session JWT name doesn't refresh after an edit.

**Production steps:**
1. Apply the migration before the deploy.
2. Run `flag-bad-names.ts --prod` as a dry run and review the list.
3. Run it again with `--apply`.

### W4: Squads replace Study Groups
**What it changed:**
- **Schema:** `Squad`, `SquadMember`, `SquadReaction` and `SquadReport`, plus 4 enums. Migration `20261214300000_squads`.
- **Code:** `src/lib/squads/*` and `src/app/api/squads/*`.
- **Pages:** `/squads`, `/squads/[id]`, `/squads/join/[code]`, and `/squads/reports` (admin only).
- **Dashboard card:** `SquadSummaryCard`.
- **Old study groups:** `/study-groups` now redirects to `/squads` (308), and the old API is deleted.
- **Script:** `scripts/overhaul/retire-study-groups.ts`.

**Tests:** 28/28.

**Judgement calls to review:**
- A day counts toward the streak when at least half the squad (minimum 2) has 5 or more active minutes.
- At most 5 squads per student, 8 members per squad, and a default goal of 300 minutes a week.
- Under-13s can join but not create.
- Avatars show initials only.
- Reactions are capped at 30 a day per squad.
- Teachers and adults are not blocked from joining.

**Not done:** squad async challenges (needs W11).

**Production steps:**
1. Apply the migration before the deploy.
2. Run `retire-study-groups.ts --prod` as a dry run.
3. Run it with `--apply` only after the W6 `isDemo` migration is applied.

### W14a: AP Physics practice forms made harder (50 items rewritten)
**One-step items, before → after:**

| Form | Before | After |
|---|---|---|
| Physics 1, form 1 | 31% | 10% |
| Physics 1, form 2 | 10% | 0% |
| Physics 1, form 3 | 17% | 7% |
| Physics C Mechanics | 48% | 17% |
| Physics C E&M | 60% | 12% |

**Checks:**
- Every quantitative key was checked numerically in Python.
- Answer-length check: the correct answer is the longest 17–26% of the time and the shortest 12–21%.
- 147/147 tests pass.
- Blind re-solve by a separate agent without the key: **50/50 agree**. Its one flag: Physics C Mechanics Q36, exact answer 1.04 m/s against the option "1.0 m/s". That is a rounding note only and was left as is.

**Judgement calls to review:** the replaced originals were NOT moved into the exit pools.

**Production step:** run `npx tsx prisma/import-practice.ts` after the deploy. The ContentItem rows in the database override the data files until then.

### W2: ratings, course ladders, bots, leaderboards, weekly leagues
**What it changed:**
- **Migration** `20261214100000_w2_ratings_ladders_leagues`:
  - `User.isBot`;
  - `CompetitiveProfile.accuracyMatches`;
  - new tables `LadderRating`, `LadderResult`, `WeeklyLeague` and `WeeklyLeagueMember`;
  - bots are flagged in the migration itself.
- **Rating code:** `src/lib/ladders.ts` and `src/lib/rating/*`. `settle-server.ts` is now the only rating path.
- **Leaderboard:** three tabs (This week / Course ladders / All-time), plus a Monday league cron in `vercel.json`.
- **Bots:** labelled "Practice bot · Alex".
- **Filtering:** `/api/stats` and the progress comparison exclude bots, hidden accounts, demo accounts and under-13 users.

**Tests:** 52/52.

**Judgement calls to review:**
- **Ceiling rule:** full value below the ceiling; ×0.25 up to 100 above it; 0 beyond. Losses are never reduced.
- **Win-trading:** flagged at 7 or more results in 7 days with the winner changing at least 85% of the time.
- **Tiers:** unknown topics are tier 3. A mixed-topic match uses the ladder most of its topics share (ties go to the easier tier).
- **Headline weights:** 0.25 (tier 1) to 1.5 (tier 6). The headline needs 5 matches on a ladder.
- **League rules:**
  - Points: win 10, tie 5, loss 2.
  - Promotion and relegation: top and bottom 20%; nobody moves down from groups under 5.
  - Diamond can only be earned.
- **Homepage "students" count:** excludes teachers and admins.

**Not done:**
- The 2v2 age guard checks only the joining player against each candidate.
- The match screen "why unrated" note went to W10.

**Production steps, in order:**
1. Apply the migration.
2. `hide-owner-accounts.ts <owner test/teacher emails> --prod` (dry run), then with `--apply`. The emails will be looked up read-only from production at rollout.
3. `reset-bot-profiles.ts --prod` (dry run), then with `--apply`.
4. Deploy.
5. `backfill-ladders.ts --prod` (before/after dry run for the owner), then with `--apply`.

### W15a: new AP Physics 2 lessons on capacitance, RC circuits and kinetic theory
**What it added:**
- 21 parts in `src/data/interactive-lessons/physics2-{capacitance,rc-circuits,kinetic-theory}-part1..7.ts`, with 15 hand-drawn SVG figures.
- The lessons are registered in `lessons-manifest.json` and `registry-extra.ts`.
- Script `prisma/add-ap-physics2-missing-topics.ts`.

**Checks:** blind solve by three fresh agents, 169/169 agree (95 multiple choice, 74 typed).

**Judgement calls to review:**
- RC is taught mainly with the 63/37% rules (exponentials given for reference).
- P = ⅓ρv_rms² is taught because the existing entrance quiz tests it.
- Capacitance: the key is the longest option only 6% of the time (mostly numeric options).

**Production steps:**
1. `PROD=1 APPLY=1 npx tsx prisma/add-ap-physics2-missing-topics.ts`.
2. Then remove the three redirects in `src/lib/ap-topic-canonical.ts` and add the slugs to `tests/fixtures/ap-lesson-topic-slugs.json`, as one follow-up commit.

Until both steps are done, the topics are not reachable as their own pages.

### W6: teacher dashboard adoption (G1–G6)
**What it built:**
- **Demo class.** In `src/lib/demo-class/`, `/api/teacher/demo-class` and `DemoClass.tsx`.
  - It creates 12 sample students (no passwords, `isDemo`, `hideFromRankings`, on the `@demo.studymondo.invalid` domain), with seeded progress, assignments and Needs Attention cases.
  - Demo classes cannot be joined or used for roster imports. Deleting one is a hard delete, limited to `isDemo` users on the demo domain.
- **Assign button** on the teacher dashboard (`QuickAssign`) and on topic pages (`AssignThisTopic`). The cross-class "Avg Mastery" is gone.
- **One Class games hub,** `/teacher/games` (Live and Scheduled). `/teacher/lobby` now redirects there.
- **Class page split:** 2,353 lines down to about 480, with panels in `components/teacher/classroom/*` and settings at `/teacher/classroom/[id]/settings`.
- **Plain labels:** `src/lib/teacher-labels.ts` replaces raw statuses and slugs with readable wording.
- **/for-teachers rebuilt:** demo, privacy and DPA, FAQ, "Free for teachers".
- **Contrast:** gray-400 text became gray-600 in teacher pages. Em dashes removed.
- **Shared files with small `isDemo` filters:** four crons, admin analytics and impact, and the topic page.

**Migration:** `20261214400000_demo_class` (isDemo on User and Classroom). Apply it to production BEFORE the deploy.

**Checks:** 49/49 tests pass and `prisma validate` passes. Demo create and delete worked end to end on a throwaway database.

**Judgement calls to review:**
- Sample students were first name + last initial. Changed to first name only at integration to follow the no-last-names rule.
- Demo rows show in Needs Attention, labelled and sorted last.
- `COMPETITIVE_PRACTICE` is relabelled "Game practice (homework)".
- /for-teachers no longer makes any ads claim. The owner had "no third-party ads" removed (2026-12-14) and chose to leave "No ads" off even though the site is currently ad-free.
- Clever and ClassLink are listed as "Not yet" supported.

**Not done:** walkthrough video, and Playwright screenshots (blocked until the local migration is applied).

### W14b: AP Chemistry practice forms made harder
**Files changed:** `src/data/ap-chem-practice/{mcqs.ts, form-2/mcqs.ts, form-3/mcqs.ts}`. The forms weren't frozen (no fingerprint fixtures), so they were edited in place.

**Item mix per form:**

| Form | Items rewritten | One-step | Stimulus | Multi-step |
|---|---|---|---|---|
| Form 1 (was the problem) | 31 | 7 | 40 | 13 |
| Form 2 | 1 | 6 | 26 | 28 |
| Form 3 | 7 | 11 | 28 | 21 |

**Checks:**
- `check-ap-practice-form.ts`: 0 failures and 0 warnings on all three forms (blueprint, answer length, stimulus sets, overlap with the exit, diagnostic and FRQ banks).
- Blind re-solve: 60/60 on every form.
- vitest: 43/43.

**Judgement calls to review:**
- Particle diagrams are described in text, not drawn as SVG.
- Two form-1 keys (KCl water orientation, real gas) were shortened for length balance and are now noticeably short.
- Data is made up where labelled ("a real gas", "compound X"). The Cl₂ mass spectrum is idealized to 9:6:1.
- Small points not fixed:
  - Form 1: an old titration distractor reads "0.044 M" (2 significant figures).
  - Form 2: older prose items lean slightly toward the longest option being correct, though they pass at 25%.

**Production step:** run `npx tsx prisma/import-practice.ts` after deploy. ContentItem rows `exam-1`, `exam-2` and `exam-3` shadow the files.

### W5: student dashboard, navigation, onboarding, course hubs, landing page
**Dashboard** (1,184 lines down to about 370):
- Top to bottom: the next-step card, one alert strip, "Your exams", "Today" (the single flashcard entry point), then the squad card.
- One streak display.
- New users see only the next-step card and a preview of what they'll get.
- Charts, goals and achievements moved to `/progress`; tools moved to the new `/tools` page. Old `?tab=` links redirect.
- The Six Sigma panel and the 2025 Seasonal Events were deleted.

**Checkout gating (A13):** `/api/premium/checkout-status`. While checkout is off, premium locks open and upgrade banners and the Pricing link are hidden.

**Navigation:**
- New order: Dashboard, Courses, Flashcards, Compete, then My Class or For Teachers, then More.
- The mobile menu is grouped and has one profile row.
- New phone tab bar: Today · Learn · Practice · Compete · Me.
- The brand reads "StudyMondo".
- `course-metadata.ts` is the one course list (`courseList()`).

**Onboarding:** one screen; picking a course goes straight to its diagnostic. The signup avatar step was removed.

**Course hubs:** grouped Learn / Practice / Test / Track grid (`src/lib/course-nav.ts`), placed under the hero on 27 hubs.

**Landing page:**
- Repositioned.
- Social proof is shown only above set minimums.
- Contrast: accent changed from #0284c7 to #0369a1 (5.9:1), focus ring 4.1:1, with a token test.

**Checks:** 130 tests pass, ESLint is clean, and there are no type errors in the W5 files.

**Judgement calls to review:**
- Paid analytics (peer comparison, heatmap) are open to everyone while checkout is off.
- The tab bar sends Practice to /flashcards and Me to /profile.
- The landing promise "Challenge a friend, no account needed" depends on guest challenge play (W11) shipping in the same deploy.
- The legacy `organic-chemistry` entry was dropped from menus.
- The landing `<title>` changed, which may affect SEO.

**Not done:**
- ASVAB and Geometry still use CourseHub (it now includes the grouped navigation).
- Dark-mode gradient buttons are about 2:1 contrast and need their own button tokens.
- About 528 "Study Mondo" strings remain in metadata and OG images.
- No screenshots.

### W7: content fixes to do now (A7–A11, plus C items)
**What changed:**
- **Answer keys:**
  - Physics 1 diagnostic: the SHM-energy and torque items each have one correct answer.
  - Physics C Mechanics bank: ids 39 and 53 fixed.
  - Physics 1 bank: id 419 fixed. Id 971's explanation corrected to 0.62 m.
  - Statistics bank: id 1515 fixed.
  - 42 explanations now describe options by content, not by letter.
- **New lint:** `scripts/lint/letter-reference-lint.ts` with a baseline of 246 hits; it fails only on new hits.
- **Old ACT test retired:** `/act-practice` now redirects (308) to `/act-practice/full-length`. The old config and questions are deleted, and the ACT scoring branch was removed from `FullLengthPracticeExam`. `import-practice.ts` now lists act under RETIRED_COURSES.
- **Trademark lines** for ACT®, MCAT®, ASVAB, SAT® and PSAT/NMSQT® in the footer and Terms.
- **Rainbow:** a hand-drawn SVG (`src/data/lesson-figures/optics-rainbow.ts`). It is not wired into any lesson, because no registered lesson teaches rainbows.
- **Labels and pacing:** Physics C configs say "May 2027". Bot pacing uses Enhanced ACT times.
- **APUSH:** Periods 8–9 added to all three study plans. Weeks 2–3 of the 4-week plan were restructured.
- **Exit pools:** 7 Chemistry and 6 Biology middle-school items replaced in place. Biology diagnostic exception keys re-keyed.
- **MCAT difficulty re-tag:** 1,705 values changed across 12 files, with nothing else touched.

**⚠ Please review:** the MCAT game bank's hard tier is now **11 items** (1,534 easy, 676 medium, 11 hard). Competitive "hard" MCAT matches will fill from medium. That's probably right, since the old hard items were recall, but it may need a batch of real hard discretes.

**Also flagged:**
- The unregistered `reflection-refraction-part6-dispersion.ts` has a wrong total-internal-reflection claim. It's not live.
- The 246 remaining letter-reference hits are mostly in the Calc AB (38) and BC (37) banks, Psychology (21), World History (13) and CSA (11).

**Production steps:**
1. Run `import-practice.ts`. It archives the act row and refreshes the Physics C configs.
2. Re-import the interactive lessons. The old rainbow PNG reference likely survives only in a production ContentItem row.
3. Re-import the exit pools and banks if production rows shadow them.

### W15b: new AP Physics 2 lessons on wave properties, sound waves and standing waves
**What it added:**
- 21 parts: `src/data/interactive-lessons/physics2-{wave-properties,sound-waves,standing-waves}-part1..7.ts` plus one aggregator per lesson.
- 18 hand-drawn SVG figures in `physics2-waves-figures.ts`.
- Text chunks are 300 words or less, with a check at least every 550 words. Worked examples are try-first. There are 135 multiple-choice items and 64 typed inputs.
- Registered in `lessons-manifest.json` and `registry-extra.ts`.

**Checks:**
- tsc: 0 errors. Rendering audit: 0 findings.
- Blind solve agreed with every key.
- Answer length: the key is the longest option 14% of the time and the shortest 11%.

**Judgement calls to review:**
- Decibels are taught as patterns only (+10 dB means 10 times the intensity), with no log formula. The solver asked whether dB is in the CED at all.
- Doppler is qualitative; light uses Δλ/λ ≈ v/c.
- The resonance-tube lab explains its first measured resonance with an end effect.

**Gaps (follow-up W15c launched):**
- Exit pools have only 9, 7 and 9 items (the rule is 15+).
- No entrance quizzes.
- No production Topic rows, and `ap-topic-canonical.ts` still sends the slugs to `interference-diffraction`.

### W1: lesson engine v2 (Plan B engine, plus A1 and A12)
**New files:**
- `src/lib/lesson-section-schema.ts`: a zod schema for every section shape. All 46,989 sections in 5,577 files validate.
- `src/lib/lesson-engine.ts`.
- `ModuleNavigator.tsx`, `speech-text.ts`, `use-katex-ready.ts`.

**Renderer changes:**
- **A1:** `mcq` now renders as a quiz and counts toward completion, which fixes about 529 skipped Physics C checks.
- **Check loop:** a first miss crosses out the pick and offers "Reread this section" plus a second try. The answer shows after a correct pick or a second miss. Teacher reports get the first-try result.
- **A12:** hints show progressively, and Format D per-question hints now show.
- **Worked examples:** try-first `<details>` blocks; `solutionParts` gives one toggle per part (not yet used by any lesson).
- **Navigator and warm-up:** module navigator, resume at the first unfinished section (localStorage), and a 2-question warm-up from the previous part.
- **Phone layout and dark mode:** padding is `p-4 sm:p-10`, table cells are tighter and scroll, and quiz cards support dark mode.
- **Naming:** the duplicate opener is stripped, and "Exit Quiz" blocks are now titled "Part check".
- **KaTeX:** the CDN KaTeX 0.16.9 script is removed. `window.katex` users now use the npm module, and InlineLatex re-renders once it loads.
- **Text-to-speech** reads formulas via `latexToPlain`, and reads question text and options too.

**Checks:** new and existing renderer tests pass (31 new), and there are no type errors in W1 files. **Not checked in a browser.**

**Judgement calls to review:**
1. Typed answers and dropdowns still reveal after 4 misses; only multiple-choice uses the strict two-try loop.
2. The teacher-report "correct" count now means first try.
3. Section resume is local to the device. Server progress stays per part.
4. The navigator locks sections past the first unfinished check.
5. Warm-up questions skip stems that mention a figure, graph or passage, are not recorded, and get one try.
6. A `<details>` block becomes try-first only if it has **Question:** before **Solution:**.

### W11: virality (E1 challenge links, E2 share cards, E6 seasons, E7 notifications, E9 diagnostic cards)
**What it built:**
- **Playable challenge links:**
  - `src/lib/guest-challenge/*`, `/api/guest-challenge/*`, and `/api/competitive/async-challenge/[id]/arrive`.
  - `ChallengeAFriend` was rewritten: the challenger plays 10 questions first, then shares.
  - A signed-out friend plays as a guest and sees "You beat Maya 8–6". Signing up claims the result, which is unrated.
  - Old `?s=` links still work.
- **Share cards:** `src/lib/share/*`, `/api/share/result` and `/share/[token]`, which has OG and Twitter images. `ShareResult` and `MatchShare` (rank-up card) are wired into the exit-quiz pass, match results and AP v2 diagnostic. `ShareScoreCard` now uses it too.
- **Diagnostic challenge cards** added to the two diagnostics missing them (Precalc and ASVAB). They now have a share sheet.
- **Notifications:** `src/lib/social-notify/*` and the cron `/api/cron/friend-nudges` (Fridays 22:00 UTC), plus bell items. At most 3 social emails a day.
- **Seasons:** `src/lib/seasons/*`, `/api/seasons/current`, a daily `/api/cron/seasons`, and `SeasonBanner` (placed on the dashboard by the orchestrator). Reward-only cosmetics can't be bought.

**Migration:** `20261214600000_w11_virality`, adding GuestChallengePlay, SocialNotification, SeasonReward and SeasonRun.

**Checks:** 40 new tests pass. tsc and ESLint are clean on W11 files.

**Judgement calls to review:**
- **Guest key:** a random 30-day httpOnly cookie, stored only as a SHA-256 hash. The orchestrator added a sentence to the privacy policy's Essential Cookies bullet.
- **Guest limits:** 30 starts per IP per hour (schools share IPs), 200 per link. Unclaimed plays are deleted after 45 days.
- **Guests receive the answer key in the payload,** the same as signed-in recipients already do. This doesn't affect ratings, since guest and claimed results are unrated, but it is a cheat vector for the displayed score.
- **Share cards** show only the sharer's first name or alias, and no name for under-13s.
- **A "friend"** is a finished-challenge partner from the last 120 days, or a squad mate.
- **Season windows:**
  - AP May: Mar 1–May 20
  - SAT March: Jan 10–Mar 15
  - ACT Spring: Feb 15–Apr 15
  - Fall Kickoff: Sep 1–Oct 31
  - Winter Review: Nov 15–Jan 9

  The soft reset is off until `SEASON_SOFT_RESET=1`, and `overallMMR` must be recomputed after a reset.
- **No push notifications:** none exist on the site.
- **The v2 AP diagnostic** has a share button but no challenge card.

**Production steps:**
1. Apply the migration.
2. `RESEND_API_KEY` must be set, or no emails are sent.
3. The two new crons are in `vercel.json`.

### W12: class battles between teachers (E11, invite-only)
**What it built:**
- `src/lib/battles/*`.
- APIs: `/api/battles/**`, `/api/teacher-directory/**` and `/api/teacher-messages/**`.
- Pages:
  - `/battles/[id]`, which has an OG card;
  - `/teacher/{battles,directory,messages,messages/[threadId]}`;
  - `/admin/teacher-battles` (invite codes and reports).
- Components in `src/components/battles/*`.
- Links placed by the orchestrator:
  - Class battles and Messages in the teacher tools;
  - an admin link;
  - `ClassBattlesCard` on the student dashboard.

**Migration:** `20261214700000_w12_class_battles`, adding:
- TeacherBattleInvite
- TeacherDirectoryListing
- TeacherThread
- TeacherMessage
- TeacherBlock
- TeacherReport
- ClassBattle
- ClassBattleSide
- ClassBattleAttempt
- 3 enums

**Safety:**
- The directory and messaging are open only to teachers who redeemed an invite (and to admins). Students get a 403, which is tested.
- The other class appears only as "Label · Student N". Teachers see their own students' names (`own-class-names.ts` is allowlisted in the name-select guard).
- Answers are checked on the server one at a time, so the client never gets the key.
- Message emails never include the message text.

**Checks:** 44/44 tests pass. Not done: a Playwright run with two teachers.

**Judgement calls to review:**
1. At most 2 attempts per student.
2. LIVE is a 30-minute shared window, not the class-pool live infrastructure.
3. Teachers see the question set only after the battle closes.
4. Battles inside your own school need no invite.
5. The under-13 rule uses self-reported birth year. Any change to the terms resets the other teacher's agreement.
6. The result freezes the first time it's viewed after closing.
7. Co-teachers can't field a class.
8. No gradebook flow and no Seasons tie-in yet.

**Production steps:**
1. Apply the migration before the deploy.
2. Issue invite codes at `/admin/teacher-battles`.
3. Teachers redeem them at `/teacher/directory`.

### W16: AP format check against the May 2027 exam (every course, AP Central exam pages fetched 2026-12-14)
**Already correct:** every practice config's section counts, timings and weights matched 2027, and every AP practice multiple-choice item already has 4 choices.

**Fixed:**
- Calc AB and BC unit weights, in the configs, forms and `standards.ts`.
- Chemistry unit names.
- US Gov: 13 required documents. Wealth of Nations and the Gettysburg Address are confirmed only by third-party sources, because the College Board PDF is encrypted.
- `subject-configs.ts` SEO copy (old 45/40-question counts, old FRQ names and so on).
- Calculator wording:
  - Biology: no graphing calculator.
  - Chemistry: calculator on both sections.
- Physics C "Practice Test" cards.
- Unit-test unit counts on course pages.
- "2024+ CED"-style labels are now "May 2027 format".

**Structural problems handed to follow-up W16b:**
1. Statistics competitive bank: items on removed topics (#303 and #562 on combining random variables; goodness-of-fit, chi-square slope and geometric in about 13 more).
2. The Statistics v1 diagnostic and `standards.ts` still use the old 9-unit domains.
3. Calc BC forms 1–3 are under the new range for Unit 5 (4 items each; needs 5+) and for some of Units 1–3.
4. `check-ap-practice-form.ts` and the BC v2 blueprint still use the old Calc weights.
5. `AP_EXAM_TOOLS` gives no calculator for APES, Macro or Micro. In 2027 APES allows a four-function or scientific calculator, and Macro and Micro a four-function one.

**Checks:** vitest 196/196 pass.

**Also flagged:** Calc AB forms 2 and 3 each have one free-response item that nearly duplicates an FRQ-bank item.

### W10: ghost matches, then the learning AI Rival (E10)
**What it built:**
- `src/lib/ghosts/*` (recording, matching, advancing, scripted settling, rewards).
- `src/lib/rival/*` (model and controller, simulation, refit, self-check).
- Routes: `/api/competitive/ghost`, `/api/competitive/rival`, `/api/competitive/rival/self-check` (admin only) and the cron `/api/cron/rival-refit` (nightly 06:15 UTC; self-check on Mondays).
- UI: `RivalButton`, plus edits to the queue panel (20 s fallback countdown), `MatchSetup`, the match page and the SAT and MCAT pages.
- `settle-server.ts`:
  - adds `settleVsGhost`, which rates the student against the runner's rating at the time of the run and leaves the runner unaffected;
  - adds a check that sends scripted matches to their own settling code.

**Migration:** `20261214800000_w10_ghosts_rival`, adding GhostRun, GhostFaced, ItemDifficulty, RivalModel and RivalState.

**Checks:**
- 24 tests pass, and the full tsc shows 0 errors.
- Simulation: 1,500 matches in each of two groups. One group was weaker and slower than the Rival's starting estimates; the other was stronger and faster, with ratings 150 too low. Every band from 700 to 1500 lands at 50–60% student wins over matches 11–25.
- Refitting recovers the true parameters and falls back to the starting estimates when data is thin.
- Ghost selection excludes the student's own runs, runs they have already faced, and under-13 runners.
- Ghost labels use `studentPublicName` (first name or approved alias, never a last name).
- Rival matches never touch ratings, leagues or leaderboards.

**Judgement calls to review:**
- A loss to the Rival doesn't reset the win streak. Ghost and Rival matches count for quests, the daily streak and practice assignments.
- The Rival's accuracy caps at 0.99, so near-perfect students can beat it more than 60% of the time until the refit catches up.
- A ghost Speed Race longer than the recorded run continues by reusing that run's own answer gaps.
- The refit learns only from recorded runs (per-question competitive answers aren't logged yet).

**Not done:**
- A backfill script to turn past matches into ghost runs. Ghosts appear only as new matches are played.
- No browser check.

**Production steps:**
1. Apply the migration before the deploy.
2. The bot accounts `ghost-replay@studyai.com` and `ai-rival@studyai.com` are created automatically (as bots, hidden from rankings).
3. To roll back the Rival, switch `RivalModel.active` back to the previous version.

### W8: math rendering and flashcard sweep (Plan D)
**Lessons and quizzes (mechanical edits):**
- Units in italic math changed to `\text{}`: 2,938 edits.
- Raw `^`/`_` fixed: 680. Unicode operators in math fixed: 91.
- Long `\text{}` prose in display math made into prose: 47.
- Mixed math/plain options made consistent: 240, plus 9 key edits.
- "Exit Quiz" part titles renamed "Part Check": 945. Five entrance quizzes renamed to match.
- Style scan before → after:
  - units: 2,467 → 7
  - caret: 634 → 93
  - unicode operators: 91 → 0
  - long text: 61 → 16

**Cards:**
- 354 fronts rewritten (317 colon fronts, 37 cloze leaks).
- 4 Physics 1 fact fixes; 2 multi-fact cards split.
- Em dashes removed from 1,291 fields.
- 23 MCAT parent/subtopic duplicates removed.
- `cards-sat-advanced.json` emptied (528 exact duplicates; the file is kept because a script reads it).
- 500 card-check keys re-keyed in 112 files, and `generated/` regenerated. Check coverage is unchanged at 7,684 of 9,302 cards.

**Tools:**
- The `format-flashcard-content.ts` formatter handles mixed content (9 of 19,349 outputs change; 25 tests).
- `audit-rendering.ts` and `audit-changed-content.ts` gained a stdout mode, UNIT/CARET/MIXED-OPTION/UNICODE-OP/LONGTEXT rules and card scanning. New `content:audit:check` script and gate test.

**Checks:**
- tsc 0 errors. 41 suites (1,987 tests) pass.
- All 1,306 changed modules import.
- 0 KaTeX errors across 1,249 changed files.
- The production card script was tested locally (seed → apply → re-run makes no changes).

**Judgement calls to review:**
- About 7,900 cases that could be a unit or a variable were left alone.
- About 300 quiz items' question keys change, so students will see "revised since you took it".
- Duplicates are removed only on an identical front and back.

**Card notes (handed to follow-up W8b):**
- The total internal reflection card says "equals or exceeds"; it should be "exceeds".
- The testosterone/uterine card has a non-unique answer.
- 24 changed fronts and the 2 split cards have no check.
- SAT/ACT card backs are not yet cut to 25 words.

**Production steps:**
1. `PROD=1 npx tsx scripts/overhaul/apply-card-fixes.ts` (dry run).
2. Then `PROD=1 APPLY=1 …`, which backs up first.
3. Run it BEFORE any `restore-flashcards.ts`.
4. Confirm no production ContentItem rows shadow the edited lesson and quiz files.

### W19: squad challenges
**How it works:**
- A member picks a course and topic (reusing the `ChallengeAFriend` picker). The server builds 10 questions with the async pipeline.
- The poster has 2 hours to play first. The challenge then opens to the squad for 7 days, with one timed play per member.
- The board ranks by score, then time. Results are unrated, but they count toward the squad goal (QuestionActivity with no questionKey, so the Rival never trains on them).

**Files:**
- `src/lib/squad-challenges/*`, `/api/squads/[id]/challenges/**`, `SquadChallengesPanel` and `/squads/[id]/challenges/[cid]`.
- Small edits:
  - the squad page;
  - `SquadSummaryCard` (a line when a challenge is open);
  - the `/api/squads` GET (`openChallenges`);
  - `ChallengeAFriend` props;
  - two social-notify kinds, shown in the bell.

**Migration:** `20261214900000_squad_challenges`, adding SquadChallenge and SquadChallengePlay (one play per member).

**Checks:** 89 tests pass, and there are no tsc errors in W19 files.

**Judgement calls to review:**
- It uses its own model rather than AsyncChallenge, because those are openly playable and rated.
- Names come from `studentPublicName`. A viewer's own row says "You", and under-13 players show as "Student" to others.
- Limits: 1 live challenge per poster per squad, 3 per squad, 5 posts per day.
- The question set, answers included, goes to the client at start (as in existing async play). Scoring is on the server.

### W17: SAT Reading & Writing exit quizzes in SAT format
**What was served:** the review's example (`sat-transitions-organization`) is NOT served on any live topic. On the 16 live topics, 33 off-format items were served:

| Topic | Off-format items | What they were |
|---|---|---|
| central-ideas | 13 | old lesson checks; 5 passages reused 2–3 times each |
| evidence-textual | 12 | phrase-picking items |
| inferences | 1 | |
| cross-text-agreement | 1 | item rc-q16, with a debatable key |
| boundaries-clauses | 3 | one-sentence texts |
| agreement | 1 | one-sentence text |
| verbs-modifiers-parallelism | 2 | one-sentence texts |
| the other 9 topics | 0 | |

**Fix:**
- The 33 ids were removed from the live topics in `sat-split-pools.json` (old pools unchanged).
- 33 original replacements were written in `src/data/exit-quizzes/sat-rw-authored/` and wired in `sat-split-rw.ts`.
- Pool sizes and the difficulty mix are unchanged.
- Quotations are pre-1931 and checked word for word against Project Gutenberg (Grahame, Cather, Rossetti, Jewett, Alcott, Dunbar, Austen).
- Answer length: the key is the longest option 21% of the time and the shortest 24%.

**Checks:**
- Honest blind solve: 33/33.
- The shape-only pass proved unreliable for reading items (solvers used meaning anyway). The tells it surfaced were still fixed.
- 262 SAT tests pass.

**⚠ Owner/Fable decision:** the Core Skills twins (the easy foundations track) serve 100% off-format items in 5 twins: central-ideas-details, command-evidence, punctuation, sentence-structure and transitions-organization (40 of 40 each). Possible fixes:
- write new easy SAT-format pools; or
- point the twins at the new topics' easy tiers.

A guard test pins the old pool sizes, so this needs a decision. The 700–800 tier is all official format.

**Production:** none beyond the deploy. Exit pools load from files, with no ContentItem shadow.

### W10b: ghost run backfill
- **Result:** no past match has per-answer timing. The server `at` timestamp per answer is new with W10, and `player1Time`/`player2Time` were never set. So the backfill makes **0 replayable ghosts**.
- **Option:** `INCLUDE_UNTIMED=1` writes up to ~116 untimed runs that are never replayed. They give the Rival's nightly refit right/wrong data only. It's the owner's choice whether to include them.
- **Files:**
  - `scripts/overhaul/backfill-ghost-runs.ts` (dry run by default; refuses to touch production without PROD=1);
  - `scripts/overhaul/lib/ghost-backfill.ts`;
  - `tests/lib/ghost-backfill.test.ts`;
  - `record-server.ts` now exports `ghostRunRowsFor()`, so both paths share one format.
- **Checks:** 26/26 tests pass.
- **Production steps, in order:**
  1. Apply the W2 and W10 migrations.
  2. Run `backfill-ladders.ts`.
  3. Run `PROD=1 npx tsx scripts/overhaul/backfill-ghost-runs.ts` (dry run).
  4. Run it again with `APPLY=1`, adding `INCLUDE_UNTIMED=1` if the owner chooses.
- **Expect:** ghosts appear only as new matches are played. Until then, empty queues go to the Rival.

### W15c: AP Physics 2 waves follow-up (exit pools, entrance quizzes, topic rows)
**What changed:**
- Exit pools: wave-properties 9 → 20, sound-waves 7 → 19, standing-waves 9 → 22. The new items are mostly medium and hard.
- New entrance quizzes of 14 items each (`src/data/entrance-quizzes/{wave-properties,sound-waves,standing-waves}.ts`), registered in both quiz indexes.
- `add-ap-physics2-missing-topics.ts` now also creates the 3 waves topics, in Optics after `lenses` and before `interference-diffraction`. It was applied locally, and re-runs are no-ops.

**Checks:**
- Blind solve: 78/78. 11 items were then edited (a "key is the middle value" tell) and re-solved 11/11.
- The key is the longest or shortest option only 5–6% of the time.

**Not decided:** no decibel or numeric Doppler-formula items were written, since it's unclear whether either is on the 2027 exam.

**Lesson fix by the orchestrator:**
- `physics2-wave-properties-part6.ts` claimed both pieces at a junction are smaller than the incoming pulse. That's false from heavy to light, where the transmitted pulse can be taller.
- The text now says the reflected pulse is always shorter, and the transmitted pulse can be taller going heavy to light (but carries less energy).

**Still open:** `ap-physics-2-diagnostic.ts` maps the waves slugs to `wave-optics`. Update it when the canonical map flips.

**Production steps, for all six new Physics 2 topics:**
1. `PROD=1 npx tsx prisma/add-ap-physics2-missing-topics.ts` (dry run), then with `APPLY=1`.
2. Remove the six entries from `ap-topic-canonical.ts`, add the slugs to `tests/fixtures/ap-lesson-topic-slugs.json`, and update the diagnostic slug map.
3. Deploy.

### Lesson chunking: AP Gov (98 parts)
**Before → after:**

| Measure | Before | After |
|---|---|---|
| Average longest section (words) | 1,038 | 349 |
| Average longest stretch before a check (words) | 1,198 | 411 |
| Parts with a stretch over 600 words | 91 | 1 |
| Check sections | 392 | 643 |

**How:** sections were split at headings without rewriting the prose. The end-of-part checks were moved next to what they test; the question objects are byte-identical. 34 new checks were written, and the blind solve scored 34/34.

**Checks:** 138 tests pass, tsc 0 errors, and the rendering audit is clean.

**Content problems it found (queued for a Gov content-quality pass):**
- Long "Key idea" blocks are keyword salad and lean on recent partisan news.
- Factual errors:
  - "soft money (independent expenditures)" is wrong;
  - the 2024 electors met Tue Dec 17, not Mon Dec 16;
  - a state is listed under two primary types;
  - SCAR is spelled four different ways.
- About 10 checks test things the part never teaches.
- Wealth of Nations, the Gettysburg Address and Federalist 39 are thinly covered.

**Fixed now by the orchestrator:**
- Removed the name of an alleged (never confirmed) 2019 whistleblower from `gov-media-technology-part4.ts`.
- Replaced "disastrous [Biden] debate" wording in 4 files with "widely judged a weak performance".

### Lesson chunking: MCAT chemistry, physics and biochemistry (160 parts)
**Longest stretch without a check, average before → after:**

| Course | Before (words) | After (words) |
|---|---|---|
| Biochemistry | 668 | 418 |
| General chemistry | 472 | 337 |
| Organic chemistry | 798 | 424 |
| Physics | 555 | 325 |

Parts over 500 words went from 99 to 18, and the 18 left are all 502–536 words.

**How:**
- 139 files were changed and 303 sections added. Every original id is kept.
- About 800 questions were moved, byte-identical (verified against backups). 9 placements were hand-corrected where the teaching came later.
- 13 new checks were written, and the blind solve scored 13/13.
- Low-yield markers were respected.

**Checks:** 138 tests pass, the rendering audit is clean, and tsc is clean.

**Judgement calls to review:**
- `lesson-yield-tagged-lessons` requires at least 2 visible questions per check in lesson-built topics, so checks there have 2 or more.
- Five unsplittable list or table sections remain, up to 453 words.
- New check titles read "Quick check: <section heading>".

### Lesson chunking: APUSH (84 parts, 71 changed)
**Before → after:**

| Measure | Before | After |
|---|---|---|
| Text sections over 350 words | 107 | 0 |
| Longest run without a check: average (words) | 677 | 416 |
| Longest run without a check: max (words) | 1,484 | 552 |
| Parts with a run over 500 words | 65 | 15 (all 503–552) |

**How:**
- The prose is untouched (verified by rejoining).
- 107 checks were moved, byte-identical. Question blocks that carry a quoted source stay whole.
- The review-file tables were split by rows, with the header row repeated.
- 23 new checks were written. Key longest 26%, shortest 22%.

**Blind solve:**
- The agent's own solvers couldn't start (the 20-agent cap).
- The orchestrator ran it instead: packet A 23/23 and packet B 23/23, with two fresh solvers and different shuffles. One solver called item 21 (packet B) "somewhat subjective" but still chose the key.

**Checks:** 664 tests pass and tsc is 0.

### W16b: AP 2027 structural fixes
**1. Statistics competitive bank:** 40 items rewritten. Ids, difficulty and slugs are kept, and each still has 4 options.
- 12 combining-random-variables items now test one random variable, binomial, expected value or x̄.
- 14 calculus-density items (682–708) were never in AP Statistics; they now test density-curve area, geometry and z-scores.
- Goodness-of-fit and slope distractors were replaced in 11 items, geometric was removed from 2, and 1 explanation was fixed.
- Blind solve: 40/40.
- ⚠ The whole Statistics bank is still **43% "key is the longest option"**. It was outside W13's humanities scope; queued.

**2. Statistics diagnostic and standards:**
- The diagnostic now uses the five 2027 units (9/7/8/6/5 of 35 questions). Stored results keep their own domain names, and an old-to-new map was added.
- The Statistics entry in `standards.ts` now has 5 units, with `COURSE_ALIASES` mapping the old category names.

**3. Calc BC forms:** every form now has the counts 3/3/3/3/5/7/3/3/5/7, the only split of 42 that fits every 2027 range.
- 7 new items, each in its original calculator or no-calculator part. Blind solve: 7/7.
- The checker and the BC v2 blueprint now use the 2027 weights. The pinned quotas in `ap-diagnostic-v2.test.ts` are [3,3,3,3,5,6,3,3,5,6].
- Calc AB form 2 FRQ 5(b) and form 3 FRQ 1(a) were reworded only, and match their rubrics.
- All 9 Calc forms pass the checker.

**4. Calculators:** `AP_EXAM_TOOLS.calculatorKind` is now scientific for APES and four-function for Macro and Micro, and `DesmosCalculatorLink` accepts a `kind`.
- ⚠ AP Central's policy page returned a 404, so these rules come from search summaries.
- The summaries also say Macro and Micro get Bluebook's built-in Desmos graphing calculator. The owner should confirm.

**Also found:** the Physics 1 forms fail the checker's answer-length balance (shortest 16.7%), probably from the W14a rewrites. A fixer has been launched. All other checked forms pass: Chemistry, Biology, Calc AB, Calc BC and Precalc.

**Production:** `npx tsx prisma/import-practice.ts` after the deploy refreshes ap-calcbc exam, exam-2 and exam-3, and ap-calcab exam-2 and exam-3.

### W13b: answer-length rebalance of the APUSH, APES, Gov and Psychology competitive banks
**Results** (options and explanations only; every key stays at its original index; stems, keys and ids checked against HEAD by script):

| Bank | Items changed | Key longest | Key shortest | Length ratio |
|---|---|---|---|---|
| APUSH | 545/600 | 85% → 24% | 3% → 22% | 1.68 → 1.03 |
| APES | 564/720 | 73% → 24% | 3% → 22% | 1.61 → 1.02 |
| Gov | 484/560 | 71% → 24% | 7% → 22% | 1.57 → 1.01 |
| Psychology | 615/822 | 62% → 23% | 8% → 22% | 1.46 → 1.01 |

**One stem changed:** history id 385 now paraphrases MLK's 1963 wording, for copyright.

**Blind solve:**
- Honest pass: 97–100%. The history misses were a solver writing answers against the wrong ids; checked by hand. After the fix pass, all 490 changed items were correct.
- Shape-only pass: Psychology first scored 39.8% because of absolute-word distractors. 490 items were fixed, and scripted shape-only solvers then scored 20.7–29.2% on every bank.

**Content fixes:**
- Items with two correct answers repaired: APES 429 and 498, history 195 and 572, Psychology 134 and 515.
- Psychology 183's key changed from "Social anxiety disorder" to "Panic disorder".

**Checks:** 143 tests pass.

**⚠ Factual errors in frozen stems (queued for a stem-fix pass):**
- **History:**
  - 247/248: Clayton Act dated 1913; it passed in 1914.
  - 184: "imperial presidency" in 1966; the term was coined in 1973.
  - 283: the Negro Act is called a 1739 law; it is from 1740.
  - 332: Polk is credited with annexing Texas; the resolution passed under Tyler.
  - 288: asks "which colony" but the key names two.
- **Gov:**
  - 38: Baker v. Carr is credited with "one person, one vote".
  - 239 and 484: refer to a table or results that aren't shown.
  - 212: has a second defensible option.
  - 18, 28 and 59: all test Engel v. Vitale.
- **Psychology:**
  - 393/450: Milgram's proximity condition given as 30%; it was about 40%.
  - 600: low-frequency sounds placed at the base of the cochlea; it's the apex.
  - 80: the typo "an pessimistic".
  - 418 and 510: garbled.
- **APES:**
  - 332: serotinous cones linked to ground fires; they go with crown fires.
  - 72: the Ogallala aquifer is called confined.

### Physics practice forms: answer-length fix (after W14a)
- **What changed:** option wording only, no stems, keys or numbers. One fresh blind solver got 12/12 edited items right. `ap-practice*` tests: 55/55.
- **Results** (key is the longest option / the shortest option):

| Form | Items edited | Before | After |
|---|---|---|---|
| Physics 1 form 1 | 2 | 23.8 / 16.7 | 23.8 / 21.4 |
| Physics 1 form 2 | 2 | 16.7 / 16.7 | 19.0 / 19.0 (at the edge) |
| Physics 1 form 3 | 2 | 16.7 / 21.4 | 21.4 / 21.4 |
| Physics C E&M | 5 | 19.0 / 11.9 | 21.4 / 21.4 |
| Physics C Mechanics | 1 | 26.2 / 14.3 | 23.8 / 16.7 |
| Physics 2 | none | 19.0 / 21.4 | already passing |

- ⚠ **Physics C Mechanics** is still one item short of the 18% "shortest" floor. The remaining candidates are numeric or symbolic ties, so fixing it means changing values.
- ⚠ **`check-ap-practice-form.ts`** has no Physics C or Physics 2 settings. Run with the Physics 1 settings, it shows:
  - a low stimulus share in all three forms;
  - mentions of off-exam material (electric field, thermodynamics).

  Neither is fixed. Adding real profiles to the checker is a follow-up.

### Lesson chunking: MCAT biology, psychology and sociology (248 parts, 162 changed)
**Before → after:**

| Measure | Before | After |
|---|---|---|
| Text sections over 350 words | 269 | 29 (largest 373) |
| Parts with a run over 500 words | 140 | 37 |
| Longest run (words) | 2,574 | 617 (a worked example) |
| Average worst run per part (words) | 673 | 433 |

**How:**
- 771 questions were moved, byte-identical. Fresh agents decided where each one is taught.
- Every check keeps at least 2 non-low-yield questions.
- 31 new checks were written:
  - 30/30 in the blind solve.
  - The 31st, in transcription part 4, was blind-solved by the orchestrator: it matches the key (D).

**Checks:** 767 tests pass, and the rendering audit is clean.

**⚠ Content conflicts:**
- Two lessons give different answers to the same Milgram question, "Which factor caused the LARGEST drop in obedience?":
  - `sociology-groups-interaction` part 2: peers defying the experimenter;
  - `sociology` part 3: orders given by phone.

  In Milgram's variations, peer rebellion gave about 10% obedience versus about 20.5% for phone orders, so "peers defying" is correct. **Fixed by the orchestrator:** the sociology part 3 stem now reads "Which of these changes to Milgram's procedure LOWERED the proportion…". Among its options only phone orders lowered obedience, so the two items no longer conflict.
- Some existing items test content their part never teaches (puromycin, the IgG ChIP control, L-DOPA psychosis, Rotter). The full list is in `scratchpad/chunk-mcat-bio/verify/result-batch*.json`.

### Lesson chunking: AP English Literature and Language (266 parts, 202 changed)
**Before → after:**

| Measure | Lang before | Lang after | Lit before | Lit after |
|---|---|---|---|---|
| Average longest run between checks (words) | 576 | 437 | 614 | 403 |
| Parts with a run over 500 words | 78 | 33 | 107 | 21 |
| Text sections over 350 words | 164 | 26 | 133 | 23 |

**How:**
- 270 sections were split, 90 questions moved byte-identical, and 190 new close-reading checks written.
- Answer length: the key is the longest option 23% of the time and the shortest 20%.
- A passage is never split, and a check never sits between a passage and its discussion. That rule accounts for the remaining long runs, for example the synthesis source sets at 1,185 and 945 words.

**Checks:**
- Blind solve: 187/187.
- 3 replacement items were written after id collisions. The orchestrator blind-solved them: 3/3 match the key.
- 687 tests pass.

**Quotations after 1930 (flagged by the agent):**
- FDR's 1933 and 1941 addresses
- JFK's 1961 Inaugural
- Eisenhower's 1961 Farewell
- LBJ's 1965 address
- Reagan's 1986 Challenger address
- The 1966 National Historic Preservation Act

All are **US federal government works, so public domain under 17 USC 105**. The owner's rule (memory `public-domain-documents-only`) explicitly allows them, so no change is needed.

### W8b: flashcard follow-ups
**What changed:**
- **Card fixes:**
  - Total internal reflection: the angle must exceed the critical angle, and at exactly the critical angle the ray grazes the surface.
  - The testosterone/uterus card front now has a unique answer (Müllerian ducts).
  - The AP Chem Ksp card's broken notation is fixed.
- **SAT/ACT card backs:** all 2,026 cut to a bold answer of 25 words or fewer plus one line of why. The average back went from 37.4 to 23.7 words. Fronts are unchanged, so no check keys move.
- **Card checks:** 145 new questions for 26 cards. Blind solve: 145/145.
  - The 2 Physics 1 fluids sets are registered as normal.
  - The other 24 (AP Chem, Calc and Precalc cards in 10 topics that had no checks) are now registered too, but those 10 topics are listed in `src/data/flashcard-checks/optional-topics.ts`. Their cards never make the daily check required: they ride along in any check the student takes, and a student who reviewed only those cards is offered an optional check. Teacher grid and dashboard alert ignore them. Remove a topic from the list at its full rollout (a test fails once a listed topic is fully covered). Re-blind-solved 136/136 against today's card text on 2026-12-14.
- **Exam-yield artifact** re-fingerprinted after W8's edits: 1,196 entries updated, 23 removed, 2 added.

**Checks:**
- 255 flashcard and rendering tests pass, and `content:audit:check` exits 0.
- A local dry run of `apply-card-fixes.ts` shows 1,863 updates and 0 gate failures.

**Production:** the combined W8 + W8b manifest has 3,398 operations. Run the dry run, then `APPLY=1`, BEFORE any `restore-flashcards.ts`.

### W18: SAT Practice Test 6 (form v5, form-only items)
**What it built:**
- `src/data/sat-practice/form-v5/*`: 147 new items that appear nowhere else on the site (checked by a guard test across `src/data` and `prisma`).
- `test-generator.ts` gets a test-6 branch. Tests 1–5 are untouched, and the v1–v4 fingerprint tests pass.
- Blueprint per module: R&W 27 (8/7/7/5); Math 22 (8/8/3/3), including 6 grid-ins.
- Harder and easier Module 2 variants.
- Public-domain excerpts (Cather, Montgomery, Dunbar, Austin) are checked against Project Gutenberg.

**Checks:**
- Honest blind solve: 147/147, and 81/81 on the R&W items re-solved after edits.
- 277 SAT tests pass. The new guard test confirms a perfect run scores 1600 and the easier route caps R&W at ≤630.
- Scripted length metrics are fine: the key is the longest option 22–26% of the time and the shortest 15–22%, with a length ratio of about 1.0.

**⚠ Judgement calls to review:**
- **Shape-only LLM pass scored 68%,** against a target of ≤30%. As W17 also found, LLM shape-only solvers read meaning anyway (single-word and punctuation items scored 50–70% with no form cue), so this is a weak signal.
- **Remaining tell:** reading-item keys can still be picked as the "measured gist" option.
- **Scores may run slightly high:** Test 6's harder Module 2 is about a third medium items, while the pool forms' harder modules are nearly all hard. The curve is unchanged.
- **Unrouted Module 2:** if no route is chosen, Test 6 serves the harder module.

**Production:** none (static TypeScript).

### Diagrams: AP Physics 1, Physics C Mechanics and Physics C E&M
**What it added:** 145 new SVG drawings placed in 149 sections across 132 part files.

| Course | New drawings |
|---|---|
| Physics 1 | 93 |
| Physics C Mechanics | 17 (25 placements, some reusing Physics 1 drawings) |
| Physics C E&M | 35 |

**Files:**
- `src/data/lesson-figures/physics-draw.ts`: a shared kit (vectors, FBDs, inclines, pulleys, plots, bar charts, circuit symbols, field lines). It uses theme classes only, so drawings work in dark mode.
- `physics1-figures.ts`, `physicsc-mech-figures.ts` and `physicsc-em-figures.ts`.
- Each placement is one `figure:` line plus an import. No prose, questions or ids changed.

**Verification:**
- Geometry is computed from the lessons' own numbers.
- Essentially every drawing was rendered to PNG and inspected.
- Physics errors caught and fixed during the build:
  - banked-curve slope direction;
  - sled force scale;
  - the path after a string breaks;
  - contact forces between blocks;
  - the circulation direction of a charge in a B field.

**Checks:**
- 167 tests pass, including a new test for figure rules: alt text of 40+ characters, theme-only colours, no em dashes, and every figure attached to a section.
- The rendering audit shows 0 findings, and tsc is 0.

**Judgement calls to review:**
- Where a lesson never states the direction of B, it's drawn into the page and the caption says so.
- Several drawings are marked "not to scale".

**Also noted:** Physics C E&M has two parallel topic sets, `physicsc-em-*` and `physicsc-*-em`. This duplication was already listed in Plan C (low priority).

### AP Statistics practice form 2 (May 2027)
**Files:**
- `src/data/ap-stats-practice/form-2/`: config, 42 multiple-choice items, 4 free-response items with rubrics and sample responses, and 4 original SVG figures.
- `ap-practice-exams.ts` gets `moreForms`.
- The checker gets an `ap-stats` profile: 2027 unit weights, an overlap corpus, and patterns that flag removed topics.

**Mix:**
- Multiple-choice units: 11/9/9/7/6, with two 3-question sets.
- Free response:
  - Q1: experiment and investigative question.
  - Q2: regression with a residual plot.
  - Q3: chi-square test for homogeneity.
  - Q4: normal model, sampling distribution, t-interval and sampling bias.
- No removed topics.

**Checks:**
- Checker: 0 failures and 0 warnings. The key is the longest option 19% of the time and the shortest 23.8%.
- Blind solve: multiple choice 42/42; free response 39/40 (the lost point was a student-style omission, not a defect).
- 111 tests pass.

**⚠ To review:**
- Three small stem clarifications (one-sample z-test, α = 0.05, "average") were not re-solved.
- Form 1 fails the new profile's overlap check on boilerplate free-response wording.
- Check that the 2027 framework keeps chi-square homogeneity (only goodness-of-fit was removed, per W16).

**Production:** `npx tsx prisma/import-practice.ts` after the deploy. The new form imports as `exam-2`.

### AP Physics 2 practice form 2 (May 2027)
**Files:**
- `src/data/ap-physics2-practice/form-2/`: 42 multiple-choice and 4 free-response items, with 5 SVG figures. Every setup is also stated in words.
- The checker gets an `ap-physics2` profile.

**Mix:**
- Units 9–15: 7/7/7/5/5/6/5.
- 60% of items have a stimulus, and about 10% are one-step.
- Free response:
  - Q1: RC circuit
  - Q2: standing waves with a linearized graph
  - Q3: gas thermometer
  - Q4: de Broglie wavelength
- The new-lesson topics (RC, kinetic theory, standing waves, sound) are covered.

**Checks:**
- Checker: 0 failures and 0 warnings. The key is the longest option 21% of the time and the shortest 21%. No overlap.
- Blind solve: multiple choice 42/42; free response full marks.
- 168 tests pass.

**⚠ To review:**
- AP Central prints no FRQ point values. 10/12/10/8 was used and marked UNCONFIRMED.
- Form 1 has only a 2% stimulus share (checker WARN) and no sample responses.

**Reference sheets fixed by the orchestrator (`src/data/ap-reference-sheets.ts`):** both physics sheets followed the old pre-2024 course split.
- Physics 1 now has Fluid Mechanics, and its Waves and Electrostatics & Circuits sections are removed.
- Physics 2 lost Fluids and gained Waves & Sound (adding string harmonics and d sin θ = mλ) and τ = RC.
- These are the site's own study sheets, not the official College Board equation sheet. Check them against the official 2027 sheets.

**Production:** `npx tsx prisma/import-practice.ts` after the deploy. The new form imports as `exam-2`.

### Diagrams: AP Chemistry, Biology and Statistics
**What it added:** about 176 original SVG figures placed across 164 lessons: Chemistry 61, Biology 52, Statistics 63 (66 placements).
- Shared kit: `src/data/lesson-figures/sci-draw.ts`.
- Course modules: `chem-figures.ts`, `bio-figures.ts` and `stats-figures.ts`.
- Each lesson file gained only an import line and a `figure:` line. There is one prose edit, in the Chemistry buffer particle-counts lesson.
- Statistics curves are computed from the real formulas (normal, t, χ², binomial). Nothing is drawn for topics removed in 2027.

**Checks:**
- All figures were rendered and inspected, about 16 in dark mode too.
- 28 tests pass. The rendering audit shows 0 findings, and tsc is clean.

**Judgement calls to review:**
- Many data sets are illustrative, not real (Statistics examples; Biology enzyme and hare/lynx curves; Chemistry Maxwell–Boltzmann and Beer's law).
- Chi-square independence and homogeneity figures were kept; the agent confirmed both are still in the 2027 course. This also answers the Statistics form 2 Q3 question.

**⚠ Content flag:** a Chemistry percent-ionization lesson uses an approximation that gives 13.4% where the exact value is 12.5%. The 5% rule fails there, so the lesson should say so or use the exact solution. Its figure was skipped. **Fixed by the orchestrator:** `chemistry-weak-acids-bases-ka-kb-part5.ts` now shows the exact value, 1.25 × 10⁻⁴ (12.5%), and explains why the shortcut fails at 0.0010 M.

### AP Gov content quality (all 98 parts)
**Rewrites:**
- About 135 keyword-salad "Key idea" and "Key takeaway" blocks became plain prose of ≤150 words.
- About 75 explanations and 40 hints were cut to ≤120 words.
- Salad dropdown options became short, parallel labels.

**Factual fixes:**
- Soft money is defined correctly and independent expenditures are taught separately. The description of BCRA is corrected.
- The 2024 electors met on Tue Dec 17.
- Primary-type examples no longer overlap (from NCSL, "as of 2026").
- SCAR now has one meaning everywhere (the site's FRQ mnemonic).
- The required cases are the 14 on the current list. **Verified by the orchestrator:** College Board removed Roe from the list starting with the 2023 exam ([EdWeek](https://www.edweek.org/teaching-learning/roe-v-wade-wont-be-on-next-years-ap-government-test/2022/08); [AP Central 2023-24 updates](https://apcentral.collegeboard.org/courses/ap-united-states-government-and-politics/2023-24-updates)).
- About 30 other errors fixed, for example:
  - NE-2's 2020 elector went to Biden;
  - Montana has 2 House seats;
  - Roberts concurred in Dobbs;
  - the 2010 House gain was 63 seats.

**Coverage:**
- All 14 checks that tested untaught content now have teaching before them.
- All 13 foundational documents are taught where the CED places them, each with a check. Quotes were checked against Avalon, the National Archives, Lincoln Online and Project Gutenberg.

**Blind solve:** 59/59, plus 6/6 on the re-solves.

**Checks:** 138 tests pass, and tsc and the rendering audit are clean.

**Judgement calls to review:**
- King's *Letter from Birmingham Jail* is not public domain, so all quotations of it became own-words summaries.
- 8 stems lost loaded wording ("manosphere", "MAGA", "ProPublica Thomas exposé"). Their answer-log keys change.
- Civil-rights era 5 is renamed from "Backlash" to "Shifting Precedents".

**2025 facts the agent wrote from memory, checked by the orchestrator:**
- the 43-day shutdown, which ended Nov 12, 2025 ([PBS](https://www.pbs.org/newshour/politics/trump-signs-government-funding-bill-ending-record-43-day-shutdown));
- MSNBC's rename to MS NOW on Nov 15, 2025 ([CBS](https://www.cbsnews.com/amp/news/msnbc-name-change-ms-now-nbc-universal-versant-spinoff-peacock));
- Spanberger's win for Virginia governor on Nov 4, 2025 ([NPR](https://www.npr.org/2025/11/04/nx-s1-5589144/election-results-virginia-governor-spanberger)).

These are all confirmed. The approximate 2024 exit-poll figures and the tax-cut extension wording are not verified.

### AP Statistics competitive bank: answer-length rebalance
**Results:**

| Measure | Before | After |
|---|---|---|
| Key strictly longest | 42.9% | 22.3% |
| Key strictly shortest | 3.6% | 18.6% |
| Length ratio | 1.37 | 1.01 |
| Format tells | 416 | 0 |
| Em dashes | 44 | 0 |

**What changed:** 736 items, options and explanations only. Stems, ids, keys, difficulty and slugs are unchanged against the pre-run snapshot.

**Checks:**
- Honest blind solve: 736/736. The solvers finished unusually fast, so the orchestrator ran an independent 80-item random spot-check (seed 20261214, options reshuffled, no key, fresh solver). Result: 80/80 match the bank key, with no flags. The solver showed its arithmetic on the computed items.
- Scripted shape-only solvers scored 24.7% and 27.5%.
- 142 tests pass.

**Leftovers and fixes:**
- 15 numeric items can't meet the length target.
- 4 broken-math explanations were fixed.

**Frozen-stem problems (queued for the stem-fix pass):**
- 431: "understated" should be "overstated".
- 744: multiple regression is beyond AP Statistics.
- 621: unclear which axis is "before".
- 214 and 772: refer to missing context.
- 1211: says "winning" where it means "losing".
- 1556: "always wider" is too strong.
- 1605: the stem gives away the answer.
- 896 and 1598: em dashes.

### W13a: answer-length rebalance of the African American Studies, World History, English Lit and English Lang banks
**What changed:** options and explanations only, `correctAnswer` never moved. One stem was rewritten: World History 165, which had been pure ratio arithmetic and now asks which post-1960 development most lowered shipping costs from East Asia (key: standardized containers). The original banks are saved as `<bank>/orig.ts` under `scratchpad/rebalance/w13a/`.

| Bank | Items | Changed | Key longest | Key shortest | Ratio | Honest solve | Shape-only |
|---|---|---|---|---|---|---|---|
| African American Studies | 380 | 360 | 89% → 24% | 1% → 21% | 1.92 → 1.00 | 100% | 31.8% → 20.5% |
| World History | 680 | 634 | 88% → 24% | 2% → 21% | 1.88 → 1.01 | 100% | 29.7% → 23.5% |
| English Lit | 569 | 567 | 89% → 24% | 3% → 21% | 1.89 → 1.01 | 99.8% (one solver slip; key Apostrophe is correct) | 26.5% |
| English Lang | 420 | 411 | 85% → 24% | 4% → 21% | 1.81 → 1.02 | 100% | 26.9% |

**Key fixes to check:**
- AAS 149: the Negro Act of 1740 banned teaching enslaved people to write, not to read.
- Lit 350: the old key "dramatic irony" was wrong; it is now irony that undercuts the general's claim.
- World History 467: Janissary/Qizilbash similarity rewritten.
- Ambiguous distractors fixed (Lit 446, 603; Lang 283); stem grammar fit fixed (Lit 63, 329; Lang 50).

**Other notes:**
- Absolute-word distractors ("only", "never") were the biggest leak after length; they were rewritten as content errors.
- Em dashes were removed from options and explanations; 107 frozen stems still have them (some are quoted verse).
- 34 remaining "tells" are stems that name the tested term.
- `competitive-rich-text` tests pass 5/5; tsc is clean.

**Frozen-stem problems (sent to the stem-fix pass):** AAS 8, 153, 364; World History 7, 74/260, 81, 129, 206, 277, 343, 376, 383, 504, 539, 659; Lit 48, 261, 263, 278, 296, 439, 489, 496, 603; Lang 102, 208, 216, 245, 343, 383, 430; near-duplicates AAS 63/78, 64/79 and Lang 285/317, 289/345, 292/337.

### Stem-fix pass 1: US History, Gov, Psychology, APES and Statistics banks
The W13b report numbered Psychology, APES and most US History items by array position, not by `id`. The fixer located every item by content; the ids below are real (the W13b number in brackets).
- **US History:**
  - 248 [247/248]: Clayton Act cartoon dated 1914. The labor clause was softened to "labor is not a commodity; limits antitrust use against unions". Item 247 (the Federal Reserve Act, 1913) was already correct.
  - 185 [184]: "imperial presidency" removed.
  - 284 [283]: Negro Act dated 1740.
  - 333 [332]: Texas annexation approved under Tyler in March 1845.
  - 288: the stem now says "pair of colonies".
- **Gov:**
  - 38: Baker v. Carr now tests justiciability. "One person, one vote" is credited to Gray and Reynolds.
  - 239: now self-contained.
  - 484: self-contained, with a "strictly closed" primary.
  - 212: a second correct distractor was replaced.
  - Engel duplicates: 18 now tests McDonald v. Chicago and 28 tests Wisconsin v. Yoder; 59 keeps Engel. Item 509 is also an Engel item and was left as is, so Engel is still tested twice.
- **Psychology:**
  - 450: Milgram figures are now proximity ~40% and touch-proximity ~30%.
  - 687: low frequencies placed toward the apex.
  - 89: typo fixed.
  - 475: the Cialdini petrified-wood item rewritten clearly.
  - 591: the conditioning item rewritten.
- **APES:**
  - 336: serotinous cones now go with crown fires.
  - 76: the Ogallala is now "largely unconfined" and placed in the Great Plains.
- **Statistics:**
  - 431: "understated" changed to "overstated" (checked against the finite-population correction).
  - 744: now two simple regressions.
  - 621: the axes are now explicit.
  - 214 and 772: now self-contained.
  - 1211: winning/losing corrected.
  - 1556: wording tightened so only one option is correct.
  - 1605: the answer giveaway removed.
  - 896 and 1598: em dashes removed.
- **Checks:**
  - A fresh blind solve got 28/28 changed items right.
  - Three minor wording flags were applied afterwards and not re-solved.
  - The competitive tests passed 184/184 on two reruns. The first run showed 1 failure, probably from concurrent edits; it is re-checked in the integration full suite.
  - tsc is clean for these files.
  - Backups are in `scratchpad/stemfix/backup/`.

### Integration: cross-stream test fixes
- The full suite after integration had 23 failures in 12 files. All were stale tests or stale data matching intended changes; none was a code bug.
  - Nav rewrite (navbar).
  - Single-screen sign-up (signup-teacher-mode).
  - `/tools` move (start-study-plan-button).
  - Class page split (topic-review-assignment, lobby-free-for-all).
  - Ladder ratings, which needed new Prisma mocks (bot-pacing-routes, class-pool-routes).
  - Em dashes removed from copy (student-study-report).
  - Onboarding now sourced from course metadata (precalc structure).
  - Re-keyed diagnostic exceptions after rendering fixes changed stems: Physics 2 `0f83681b→0f08be83`; Physics C Mech `1eab6b4d→6803d23a` and `8ddd055e→6f6c1663`.
  - MCAT diagnostic tags rebuilt: 5 reworded stems tagged by hand; 3,175 tagged, 0 missing.
- The SAT split loader built "**Part N of M — Title**" with an em dash. It now uses a colon. The lesson engine strips this opener before display anyway (`stripPartOpener` accepts either). The test accepts both, because authored R&W files still carry the legacy dash.
- Migration fix: the W10 index name `GhostRun_…_ladderRatingAtRun_idx` was over Postgres's 63-character limit. It is renamed to Prisma's truncated name `…_ladderRatingAtR_idx`, so production won't drift.
- Every table, enum, column, index and foreign key in the schema diff (HEAD vs working tree) appears in the eight new migration files (142/142 objects checked).

### Stem-fix pass 2: African American Studies, World History, English Lit and English Lang banks
38 items changed. A fresh blind solve got 38/38. The 5 items reworded after its flags were re-solved by a second fresh solver: 5/5. Tests pass and tsc is clean. Pre-edit copies are in `scratchpad/stemfix2/`.
- **AAS:**
  - 8: now a full question.
  - 153: The Liberator dated 1831.
  - 364: the em dash and the key echo removed.
  - Near-duplicate ids were off by 5. The real pairs were 68/83 and 69/84; 83 was rewritten as the 1932–36 realignment and 84 as Marian Anderson's 1939 concert. 78 and 79 also duplicated 345 and 67, so they were rewritten as Oscar De Priest's 1928 election and "Don't Buy Where You Can't Work".
- **World History:**
  - 81: now self-contained (Cambodia, 1975–79).
  - 7: the Black Death origin is no longer overstated.
  - 129: Italy given as 1861, with Rome as capital from 1871.
  - 343: sakoku dated 1633–39.
  - 376: "Heian-era" daimyo changed to "from the 1300s".
  - 74: now "one of the first" (Herero and Nama came earlier). 260 was already accurate.
  - 206: "graph" changed to "table".
  - 277 and 659: the arithmetic is now exact, and each distractor's error is explained.
  - 383, 504 and 539: the answer giveaways removed.
- **English Lit:**
  - 263: the Windhover is now a kestrel, with exact 1918 lines.
  - 261 and 296: now described as lines from a play.
  - 489: now uses Sonnet 18's opening lines (clearly end-stopped).
  - 496: the exact Raven lines are restored.
  - 48: exact Tell-Tale Heart text (checked against Gutenberg).
  - 278, 439 and 603: the answer giveaways removed. 439 is now a "long narrative poem".
- **English Lang:**
  - 383: "he" changed to "my opponent".
  - 102: the Douglass date is explained as the Fourth falling on a Sunday.
  - 343: the false slogan history removed.
  - 245: "underlined" removed.
  - 208: "national" changed to "local newspaper".
  - 216: the µg/m³ math fixed.
  - 430: "fragment" changed to "elliptical sentence".
  - Near-duplicates 285, 289 and 292 were rewritten. 317, 345 and 337 are kept.
- **Left for review (small):**
  - Gov 509 is a second Engel v. Vitale item.
  - AAS 64 and 386 overlap on the grandfather clause.
  - WH 129 has weak distractors.
  - In Lang 216 the key's lead says "last month", which the source doesn't.

### Rendering audit: full-tree cleanup (integration)
- `content:audit:check`, outside the protected video shot lists: **1,088 → 13 findings**, plus the 70 Physics 1 diagnostic findings, which were held back while the diagnostic exception keys were in flux and are now sent to their own pass.
- **Fixes:**
  - CARET: 639 edits in 60 files (FRQ sources, deck-figure captions, exit quizzes, MCAT card checks, unit-test supplements).
  - UNIT: 233 edits.
  - MIXED-OPTION: 78 option arrays now typeset consistently; keys and option order unchanged.
  - DANGLE: about 110 currency `$` signs escaped.
  - LONGTEXT: 16 lessons where long text was moved out of display math.
  - The card-check JSON and the MCAT diagnostic tags were regenerated (one new manual tag for a reworded kinetics stem).
- **Real bug fixed:** `src/lib/latex-to-plain.ts` dropped the `$` from an escaped `\$`, so dropdown options read "\6.20".
- **Audit rule changes (false positives, each with a unit test):**
  - SVG and alt fields are skipped.
  - Short plain typed answers skip the style rules.
  - Genotype blanks (`A_bb`) are not CARET.
  - Thousands-comma grouping is enforced.
  - Five ambiguous unit patterns are no longer flagged: mL with an exponent, mg/A, bare $mm$, bare $eV$, and single letters over T².
- **Left on purpose (13):**
  - **4 unescaped `$` in frozen SAT/PSAT form content.** Escaping changes the frozen form hashes. The four strings: `sat-passages[58]`, `psat` pool 24 and 140, and `sat-finding-textual-evidence` ft-q14.
  - **9 findings on 7 cards in `prisma/flashcard-exports`.** These files mirror production, and the yield labels fingerprint card text, so the fix must go through a DB script that also updates the mirror and `prisma/flashcard-yield` (as `fix-cloze-in-math.ts` does). The cards: ap-biology cell-structure [16]; calcab applications [38] and differentiation [61]; chemistry thermodynamics [7] and [16]; mcat chem-phys [1689] and [1696].
- `sat-craft-structure-lessons` was updated for the colon opener.

### Integration: browser check (local dev server, port 3100, Playwright; throwaway local accounts only)
- **Physics C lesson** (`physics-c-position-velocity-acceleration`), desktop and phone:
  - No "Unknown section type".
  - The module navigator, section progress and per-part time estimate render.
  - Next stays disabled until the check is answered.
  - Check loop: the first miss shows "Not quite. You have one more try" plus "Reread this section". The second miss reveals the correct answer with the worked explanation. The section completes on "Finish".
  - Math renders on the phone with no horizontal overflow.
- The authored opener ("# 1D Kinematics — … / Part 1 of 7") appears only in `InteractiveLessonSEO`, which is visually hidden (`sr-only`, for crawlers and screen readers). The engine strips it for students. No change was made.
- **Other pages:**
  - Leaderboard signed in: the This week / Course ladders / All-time tabs render, and the name shows as first name only ("Quinn").
  - `/act-practice` redirects to `/act-practice/full-length`. It throws a dev-mode hydration-attribute warning; check whether it predates this work.
  - `/tools`, `/progress`, `/squads` and `/profile` load.
  - A new account lands on the two-screen onboarding.
  - `/competitive` on a phone: profile card, season banner, Play options, grouped course list, Challenge a friend and the cosmetics shop. No overflow.
- **Fixed during the check:** an em dash in the cosmetics note (`PowerUps.tsx`).
- **Expected, not a bug:** a new account shows "26 of 26 courses unlocked". This is the existing `COMPETITIVE_UNLOCKED_FOR_ALL = true` flag in `src/lib/admin-unlock.ts`, not an overhaul change.
- **Homepage:** still says "Free, with no ads." This predates the overhaul; the owner's decision only removed the ads claim from /for-teachers.

- **Physics 1 diagnostic rendering pass:** 70 → 0 findings (v1 pool and v2 item files; one v2 stem, unit-7 `v_max`). No exception keys needed re-keying (AP Physics 1 has no exception table). 423 related tests pass; `check-ap-diagnostic-v2 ap-physics-1` reports 0 errors and 0 warnings; tsc is clean.

## Integration result (2026-12-14)
- Final checks: tsc 0 errors; vitest 6,376/6,376 in 342 files; rendering audit 0 real findings outside the protected video shot lists, plus 13 left on purpose (listed above).
- Local commits, not pushed:
  - 427cb585: flashcards and card checks.
  - 6da30b33: question banks, practice forms, quizzes and diagnostics.
  - 7aa18962: lesson content, diagrams and new AP Physics 2 topics.
  - 981b0ecc: platform.
  - This document.
- **Nothing has been written to production.**

### Production rollout (owner go required; Saturday cadence; after this review)
1. Apply the 8 migrations to Neon manually, in order and before the deploy. They are idempotent SQL: `20261214100000`, `…200000`, `…300000`, `…400000`, `…600000`, `…700000`, `…800000`, `…900000`. Never run `prisma migrate deploy` against Neon.
2. Push, then let the deploy finish.
3. Run the data scripts, each with a dry run first:
   - `scripts/overhaul/hide-owner-accounts.ts`
   - `reset-bot-profiles.ts`
   - `backfill-ladders.ts`
   - `flag-bad-names.ts`
   - `retire-study-groups.ts`
4. Create the AP Physics 2 topics with `PROD=1 APPLY=1 npx tsx prisma/add-ap-physics2-missing-topics.ts` (6 topics). Then drop the 6 entries in `ap-topic-canonical.ts` and update the fixture and the diagnostic slug map.
5. Run `prisma/import-practice.ts`; production ContentItem rows otherwise shadow the edited practice files.
6. Run `scripts/overhaul/apply-card-fixes.ts` as a dry run, then APPLY, before any `restore-flashcards.ts`. The 7 mirror-only cards in the rendering section need a DB script that updates the mirror and `prisma/flashcard-yield` together.
7. Run the ghost backfill, `scripts/overhaul/backfill-ghost-runs.ts`, with **timed matches only** (owner decision 2026-12-14: do NOT set `INCLUDE_UNTIMED`).
8. Check `RESEND_API_KEY` (friend nudges and teacher messages). Set `SEASON_SOFT_RESET` when the owner chooses. Issue the battle invite codes from `/admin/teacher-battles`.

## Owner decisions (2026-12-14, after integration)
1. **Teacher full names:** yes, a student's own teacher may see their full name. Everyone else sees a first name or moderated alias.
2. **Ghost backfill:** timed matches only.
3. **AP Macro and Micro calculator:** follow the official AP rule, a four-function calculator (no stored memory) on both sections. The site already does this (`AP_EXAM_TOOLS`: four-function, linked to the Desmos four-function calculator).
4. **AP Physics 2 FRQ points:** follow the official exam. Both forms already use 10/12/10/8 (College Board 2025 scoring statistics).
5. **24 pending card-check sets:** an agent is working out where they go and placing them (results below when done).
6. **MCAT hard tier (only 11 items): FOR FABLE TO DO LATER.** Write more genuinely hard, passage-style MCAT exit-pool items so the hard tier has real depth.
7. **SAT Core Skills R&W twins:** must be SAT format. An agent is writing 200 easy SAT-format items for the 5 twins (results below when done).
8. **Homepage:** "Free, with no ads." removed. The About page ("There are no ads.") and the privacy policy ("No advertising") still say it; the owner asked only about the homepage.

### Follow-up: SAT Core Skills R&W twins now SAT format (owner decision 7)
- **What changed:** 200 new easy Digital SAT-format items, 40 for each twin (30 easy, 10 medium). The twins are central-ideas-details, command-evidence, punctuation, sentence-structure and transitions-organization. Files: `src/data/exit-quizzes/sat-rw-authored/*-core-skills.json`, wired through the new `sat-core-skills-rw.ts`, `exit-quizzes/index.ts`, and `sat-practice/core-skills-modules.ts` (Core modules draw R&W through the twin slugs).
- **Format mix:** main idea and detail; tables, "finding, if true" and quotation evidence; boundary punctuation; fragment, run-on and clause structure; blank transitions from four different families per item. The regular topic has no "notes" items, so none were written.
- **Sources:** public-domain quotations only (Baum, Cather, Montgomery, Burnett, London, Frost 1916, Sewell, Stevenson, Whitman, Longfellow), all 15 checked against Gutenberg. Source lists are in `scratchpad/sat-core/items/provenance-*.json`.
- **Blind solve:** 200/200 on the first pass. The 10 items revised afterwards (key-length tells and two evidence items) re-solved 10/10.
- **Answer length:** key strictly longest 20.5%, strictly shortest 24.5%.
- **Unchanged:** the old pools, `sat-split-pools.json`, the 700–800 tier and the frozen form exclusions. Tests pin the new pools, the absence of old items, and the other three twins being unchanged.
- **Before deploy:**
  - Question ids for these twins now start with the twin slug, so a quiz open during the deploy may fall back to the answers the browser reports.
  - Core module scores may come out slightly lower, now that the items are real SAT format. The 950 graduation score was not recalibrated; **for Fable to consider.**

### Follow-up: 24 pending card-check sets placed (owner decision 5)
- The sets are registered in the normal folders, and `pending/` is removed.
- The 10 partly covered topics (6 AP Chemistry, 3 Calculus, 1 Precalculus) are in `src/data/flashcard-checks/optional-topics.ts`. For those topics the daily check is offered, not required, and the teacher grid doesn't count it.
- Rule: `checkDemand` in `flashcard-check-core.ts`. A day is required if any reviewed card is in a non-listed topic, so MCAT, SAT, ACT and Physics are unchanged.
- All 24 checks match today's edited card fronts. Blind solve 136/136; two explanations' math formatting was fixed.
- Tests pin the rule and fail once a listed topic is fully covered (time to remove it from the list).
- In production the checks appear only after `apply-card-fixes.ts` runs, which is harmless before then.

## Production rollout DONE (2026-12-14, owner: "push everything and run everything through production that needs to be now")
The owner moved the rollout ahead of this review and the Saturday cadence, so **Fable is now reviewing live work**. Fixes go out as normal follow-up commits.

**Pushes**
- 4a0f1d1e (26 commits): the overhaul, ACT go-live code with the switch off, and the Physics 2 topic pages. Deploy succeeded. CI lint failed on 9 new errors (fixed in b2536c14).
- 568f7f01: name-filter fix (f84e690f), lint fixes (b2536c14) and **ACT_REBUILD_LIVE = true**. Deploy and all CI checks passed.

**Production writes, in order**
1. The 8 overhaul migrations, applied manually. The drift check leaves only a harmless `GhostRun.questionKeys DROP DEFAULT`.
2. ACT topics: 46 topics, 84 twins and 8 track categories. AP Physics 2: 6 topics.
3. Owner accounts hidden from rankings: 8. Family student accounts are not hidden.
4. Names flagged by `flag-bad-names`: 14. The first dry run flagged real names containing "shit" (Rishit, Akshitha, Ashitey), so the filter was fixed (f84e690f) before applying.
5. Bots reset to "Practice bot · Alex/Sam/Riley": 3.
6. Study groups retired: 0 existed.
7. Ghost backfill, timed only: 0 usable runs, because no past match stored per-answer timing. Ghosts build up from new matches.
8. Ladder backfill: 37 ladder ratings, 92 ledger rows and 19 profiles.
9. `apply-card-fixes`: 2,569 updates, 23 deletes and 2 inserts; 8 card-check attempts re-pointed.
   - 785 misses were left alone: 736 ACT cards not yet inserted, plus 49 whose live text already differed from the export.
   - The backup is in `scripts/overhaul/_card-fixes-backup-prod-*.json` (untracked; not gitignored).
10. ACT: 736 cards inserted and 168 slide decks stored (0 thin, 0 failed).
11. Practice exams: 2 created, 37 updated; the `act/exam` row was archived.
12. FRQs: 111 created, 201 updated. All 312 published rows are fresh; the other 118 were already archived.
13. SAT vocabulary trim: 180 progress rows removed across 7 students.
14. SAT track split: 8 domain categories per track. The 2 old categories were removed, and their URLs redirect.
15. Unit tests: 35 updated, after the ACT switch deploy.

**Still open**
- The 7 mirror-only cards: a DB script must update the mirror and `prisma/flashcard-yield` together.
- `/act-practice` redirects through a streamed meta refresh, because the folder has `loading.tsx`. A `next.config` redirect would give a true 308.
- Items that need the owner:
  - check `RESEND_API_KEY` in Vercel;
  - decide on `SEASON_SOFT_RESET`;
  - issue the battle invite codes from `/admin/teacher-battles`;
  - check the vercel.json Singapore `mitigate` rule and that the crons still run.
- The About page ("There are no ads.") and the privacy policy ("No advertising") still say it.
