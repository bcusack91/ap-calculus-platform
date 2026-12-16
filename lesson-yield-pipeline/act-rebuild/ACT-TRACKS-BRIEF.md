# Brief: the Foundations and 30+ twin lessons of one ACT topic

Repo: "/Users/brendancusack/Projects/AP Calculus Website - Ad Revenue Based". Do NOT commit, push, or touch any database. Create ONLY the files named below; do not edit any existing file. Do NOT run a full `npx tsc`.

The ACT course has three difficulty tracks, mirroring the SAT's Core Skills / regular / 700-800 tracks. Every ACT topic `act-<name>-act` already has a regular lesson (3 parts), an entrance quiz and an exit pool tagged easy / medium / hard. You write its two twins:

- **Foundations** (`act-<name>-foundations-act`): for a student scoring below about 18 who is lost in the regular lesson. Its exit quiz is the regular pool's EASY items only, so it must teach every easy item type in the pool, slowly, from zero.
- **30+** (`act-<name>-thirty-plus-act`): for a student already scoring about 28+ who needs the hardest third of the section. Its exit quiz is the regular pool's HARD items only, so it must teach every hard item type in the pool, fast, assuming the regular lesson is known.

Read first: the regular lesson `src/data/interactive-lessons/act-act-<name>-act-part1.ts` to `part3.ts`, and the pool `src/data/exit-quizzes/lesson-built/act-<name>-act.ts` (list every easy item and every hard item and the skill each tests). Read `lesson-yield-pipeline/act-rebuild/ACT-AUTHOR-BRIEF.md` (writing rules, notation, dollar signs, figures in words, no full-length test material) and, for English, Reading or Science, `ACT-SECTION-NOTES.md`. Model the Foundations files on `src/data/interactive-lessons/sat-core-functions-part1.ts` (read it).

## Foundations: 2 parts
Files `src/data/interactive-lessons/act-act-<name>-foundations-act-part1.ts` and `-part2.ts`, each `export const lessonData = { topicSlug: 'act-<name>-foundations-act', sections: [...] }`.
- Each part: ONE teaching `text` section of 2,200-3,200 characters (first line `# <Topic title>: Foundations`, then `**Part N of 2 — <part title>**`; `###` headings), then FOUR to EIGHT `quiz` sections (every easy item type in the pool gets a practice question). Part 1 = the most basic half of the easy item types, part 2 = the rest.
- Teach from zero: define every term, one idea per heading, short sentences, small numbers, at least two complete worked examples per part with every step shown, and the one trap a beginner falls into.
- The 8 practice questions are EASY, the same types as the pool's easy items, with fresh numbers, contexts and wording (never a near-copy of a pool item or of a regular-lesson practice question).
- Section ids: `<pre>f1-...`, `<pre>f2-...` where `<pre>` is the topic's id prefix from the topic spec.

## 30+: 3 parts
Files `src/data/interactive-lessons/act-act-<name>-thirty-plus-act-part1.ts` to `part3.ts`, each `export const lessonData = { topicSlug: 'act-<name>-thirty-plus-act', sections: [...] }`.
- Each part: TWO teaching `text` sections of 1,300-2,000 characters, each followed by EXACTLY TWO `quiz` sections (12 practice questions in all; total teaching text 8,500-10,500 characters). First line of each part `# <Topic title>: 30+`, then `**Part N of 3 — <part title>**`.
- Skip the basics: one-line reminders at most. Teach the twists the hard items use: the multi-step chains, the unusual setups, the traps that catch strong students, the fastest reliable shortcuts. Each teaching section has at least one complete worked hard example with reasoning and the trap.
- The 12 practice questions are HARD, the same types as the pool's hard items, with fresh numbers, contexts and wording (never a near-copy of any pool item or regular-lesson practice question).
- Section ids: `<pre>t1-...`, `<pre>t2-...`, `<pre>t3-...`.

## Both
Every question: four options, one defensible answer, wrong options from named mistakes, similar lengths (the right one not the longest), correct positions spread over 0-3, explanation 2-4 sentences naming the mistakes behind at least two wrong options. No em dashes except the `**Part N of …**` line, no exclamation marks, they/them.

## Check
Run `npx tsx scripts/act-rebuild/check-tracks.ts <section> <n>` from the repo root (section and n from your task) and fix every ✗.

## Report
Write `lesson-yield-pipeline/act-rebuild/reports/tracks-<name>.md`: part titles, character counts, and every practice question id with its difficulty and correct option text; which pool easy/hard item types each part covers. Final message: at most 4 lines (gate result, counts, anything you are unsure of).
