# Label review: is each diagnostic discrete filed under the right lesson?

Each item in `src/data/mcat-practice/diagnostic-discretes/<file>.json` has a `topic`: the ONE lesson a student
is sent to study when they miss it. Your job is to verify every label against what the lessons actually teach.

## Where the lessons are
- Lesson text for topic slug `<slug>` is in `src/data/interactive-lessons/mcat-<slug>-part*.ts`
  (e.g. slug `mcat-biochemistry-enzymes-kinetics-mcat` → `mcat-mcat-biochemistry-enzymes-kinetics-mcat-part1.ts`, part2 …).
- The list of valid slugs is `scripts/mcat-diagnostic-tags/topics.json`. Only those may be proposed.
  Broad parent slugs (e.g. `mcat-general-chemistry-mcat`, `mcat-sociology-mcat`, `mcat-psychology-behavior-mcat`,
  `mcat-biochemistry-foundations-mcat`) are real lessons too: check their files before proposing them.

## Method, for every item
1. Identify the ONE idea the student must know to answer (not the setting: a blood-flow question that needs
   Poiseuille's law tests viscosity, not cardiovascular physiology).
2. Grep the labelled lesson's part files for that idea (key terms, the formula, the named concept). Read the
   surrounding text to confirm the lesson really TEACHES it (explains it), not merely mentions it.
3. If the labelled lesson teaches it: verdict `ok`.
4. If not, or another lesson teaches it far more directly: grep all MCAT lesson files
   (`src/data/interactive-lessons/mcat-mcat-*`) to find the lesson that does; verdict `move` with `proposed`.
   When two lessons both teach it, prefer the more specific lesson, and prefer keeping the current label if it is
   one of the two.
5. If no MCAT lesson teaches the idea at all: verdict `untaught` (leave `proposed` as the closest lesson).
Be efficient: one or two greps per item is usually enough; do not read whole lessons.

## Output
Write the JSON file named in your assignment: an array with one entry per item, in order:
```json
{ "id": "dd-xx-01", "current": "<slug>", "verdict": "ok" | "move" | "untaught", "proposed": "<slug>",
  "idea": "the tested idea in a few words", "evidence": "file + a short quoted phrase that shows the lesson teaches it" }
```
`proposed` equals `current` when the verdict is `ok`. Do not edit any repo file. Do not run git.
Final message: counts by verdict, and each `move`/`untaught` in one line (id, from → to, why).
