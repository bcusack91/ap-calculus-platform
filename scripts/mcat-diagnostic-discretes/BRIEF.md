# MCAT diagnostic discretes: author brief

You are writing standalone ("discrete") multiple-choice questions for the StudyMondo MCAT diagnostic.
They replace a bank of one-line recall questions ("Beta sheets can be:", "Which sugar distinguishes RNA
from DNA?") that were NOT exam level. Every item you write must read like a discrete on a real AAMC exam.

## What an MCAT-tier discrete is
- It asks the student to APPLY content: a short scenario, experiment, patient, data value or calculation,
  then a question needing one or two reasoning steps. Typical stem: 150-450 characters.
- Never a bare definition or a "which term means X" recall item. A term may be the ANSWER only when the stem
  describes a concrete situation the student must recognise (as AAMC Psych/Soc discretes do).
- Calculations use friendly numbers solvable without a calculator (the MCAT allows none); give constants
  that are not standard knowledge. Options for numeric items are distinct values from identifiable errors.
- Content must be on the AAMC content outline and taught at the level of an intro college course.
  Nothing beyond the exam (no graduate detail, no clinical trivia a pre-med would not know).
- All four options are plausible, parallel in grammar, and similar in length. The correct option must
  NOT be the longest or the most detailed. No "all/none of the above", no "both A and B", no joke options.
- Exactly one option is defensible. Facts and numbers must be correct: check every calculation twice.
- Original work only. Do not reproduce AAMC or any commercial question. Do not reuse a scenario already
  in this repo: grep `src/data/mcat/` (passages, full-length forms) and `src/data/exit-quizzes/` for your
  key nouns/numbers before keeping an item, and do not paraphrase what you find.

## Topic labels (this is the point of the project)
- Each item carries `topic`: the ONE lesson a student should study if they miss it. Use only the slugs
  listed for your assignment, exactly as written. Pick the lesson that teaches the idea being tested,
  not merely the setting. Prefer the specific lessons; use a broad parent slug only if nothing else fits.
- Spread items across your topics roughly evenly (every listed topic gets at least 3 items unless told otherwise).

## Difficulty
- Label honestly: `easy` (one step, most prepared students get it), `medium` (two steps or a common trap),
  `hard` (multi-step, or needs integrating two ideas). Aim for about 20% easy, 50% medium, 30% hard.

## Output
Write ONE JSON file (path given in your assignment): an array of objects, exactly these keys:

```json
{
  "id": "dd-<code>-01",
  "topic": "mcat-...-mcat",
  "difficulty": "medium",
  "question": "…",
  "options": ["…", "…", "…", "…"],
  "correctAnswer": 2,
  "explanation": "…"
}
```
- `id`: your code prefix + two-digit number, in order. `correctAnswer`: index 0-3; spread the key evenly
  over the four positions (about a quarter each).
- `explanation`: 2-5 sentences. Why the key is right AND what mistake leads to each wrong option.
  Refer to options by their CONTENT, never by letter or position (options are shuffled for students).
- Math: KaTeX inside `$...$` (e.g. `$K_a = 1.8 \\times 10^{-5}$`). This is JSON, so every backslash is
  doubled. Plain Unicode is fine for simple things (°C, ×, →, subscripts like H₂O). No markdown tables,
  no images, no figures: the item must stand on text alone.
- No em dashes in student-facing text; use commas, colons or parentheses.

## Before you finish
Run `npx tsx scripts/mcat-diagnostic-discretes/check.ts <your-file.json>` from the repo root and fix
everything it reports. Then re-read every item once as a student with the key hidden and confirm you
would pick the keyed option and no other. Do not edit any file except your own JSON file. Do not run git.
Final message: the count written, the per-topic counts, and any item you are unsure about.
