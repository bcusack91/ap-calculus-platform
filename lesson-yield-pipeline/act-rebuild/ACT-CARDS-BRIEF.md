# Brief: flashcards + card-check questions for one rebuilt ACT topic

Repo: "/Users/brendancusack/Projects/AP Calculus Website - Ad Revenue Based". Do NOT commit or push. The only database you may write is the LOCAL one, and only through `scripts/act-rebuild/apply-cards.ts` for your own topic. Create ONLY the files named below. Do NOT run `scripts/flashcard-checks/register.ts` or `build-json.ts`, and do not edit any index, registry or generated file (many authors work at once; registration is done centrally). Do NOT run a full `npx tsc`.

Your topic: slug `act-<name>-act`, where `<name>` is in your task. Its lesson is `src/data/interactive-lessons/act-act-<name>-act-part1.ts` to `part3.ts`; its exit pool is `src/data/exit-quizzes/lesson-built/act-<name>-act.ts`; its entrance quiz is `src/data/entrance-quizzes/act-<name>-act.ts`. Read all of them first.

## Step 1: the cards
File: `prisma/card-seeds/cards-act-<name>.json`, a JSON array of `{ "topicSlug": "act-<name>-act", "front": "...", "back": "..." }` (front 8-400 chars, back 3-700 chars). Model the style on `prisma/card-seeds/cards-sat-geometry.json` (math) or `prisma/card-seeds/cards-sat-rw-central-ideas.json` (English, Reading, Science).
- **12 to 16 cards.** Cover the WHOLE lesson: every teaching section is represented by at least one card, usually two, in lesson order. Use the lesson's own names for methods and traps.
- Each card holds ONE thing worth remembering for the ACT: a rule, a formula, a test to apply, a trap and how to spot it, a signal word, a step of a method. Front = a specific question or a short example to judge. Back = the answer in at most 3 short sentences, with the reason. No vague "what is the strategy for…" cards.
- Strategy topics (pacing/strategy): cards are the concrete moves the lesson teaches, each tied to a recognisable situation ("A Math question asks for 'which of the following could be' a value and the choices are numbers. Fastest move?").
- Math in `$...$` KaTeX (in JSON, backslashes doubled: `"$\\frac{1}{2}$"`). Money as words or `\\$40`; never a bare `$`. No emoji, no exclamation marks, no em dashes, they/them.
- Then load them locally: `npx tsx scripts/act-rebuild/apply-cards.ts <name>` (fix any error it prints and rerun).

## Step 2: context
`npx tsx scripts/flashcard-checks/dump-context.ts act-<name>-act "<SP>"` where `<SP>` is `lesson-yield-pipeline/act-rebuild/cards-context`. It writes the cards and the exit-pool questions. Then add the lesson practice and entrance questions: `npx tsx scripts/act-rebuild/add-lesson-context.ts act-<name>-act lesson-yield-pipeline/act-rebuild/cards-context`. Your check questions must be CLEARLY different from all of those.

## Step 3: card-check questions
Read and obey `scripts/flashcard-checks/AUTHOR-BRIEF.md` and `scripts/flashcard-checks/VARIANT-BRIEF.md`. They were written for MCAT: wherever they say MCAT, read ACT, and write at ACT level in the ACT's style (four options; Math may use a calculator, but keep numbers clean; English items are a sentence with a [bracketed] portion and NO CHANGE first where the ACT would offer it; Reading items carry a short original passage of 40-90 words; Science items carry a small table or a fully described graph). Never copy or near-copy an exit-pool item, a lesson practice question or an entrance question.
- Validator rules that bite (learned in the pilot): each card's questions must all have DIFFERENT correct answers; the four options must be of similar length (the correct one not more than ~15% longer or ~20% shorter than the others); the first-check file's correct positions should be spread about evenly over 0-3 even when the file has fewer than 20 questions (check by hand).
- The similarity check compares words only (it ignores LaTeX and numbers), so it cannot see a math question that keeps an existing item's form and changes only the numbers: avoid those yourself, and vary stems so short ones do not collide. AUTHOR-BRIEF's "no calculator" line does not apply (ACT Math allows one), but keep numbers clean. Ignore the briefs' instruction to run register.ts or build-json.ts: that is done centrally.
- English checks: prefer "Which version of the sentence is correct?" items whose four options are full short sentences or 2-4 word phrases. Use the bracket + NO CHANGE format at most once per card (NO CHANGE is only 9 characters, so its siblings must be short too).
- `src/data/flashcard-checks/topics/act-<name>-act.ts`: ONE question per card (the first check), keyed by the card's exact front.
- `src/data/flashcard-checks/variants/act-<name>-act.p1.ts`: the further questions per VARIANT-BRIEF: `calc` cards 6 more, `concept` cards 2 more. Math formula and procedure cards are calc; most English, Reading, Science and strategy cards are concept (a Science "how to compute X from a table" card is calc).
- Validate both, and fix every ERROR:
  `npx tsx scripts/flashcard-checks/validate.ts act-<name>-act lesson-yield-pipeline/act-rebuild/cards-context`
  `npx tsx scripts/flashcard-checks/validate-variants.ts act-<name>-act.p1 lesson-yield-pipeline/act-rebuild/cards-context`
  Before writing the variants (after the first-check file exists and passes), make the part's context file: `npx tsx scripts/flashcard-checks/split-parts.ts act-<name>-act lesson-yield-pipeline/act-rebuild/cards-context 40` (one part, p1, holding every card with its first question).

## Report
Write `lesson-yield-pipeline/act-rebuild/reports/cards-<name>.md`: the card fronts (one line each, marked calc or concept), the number of check questions, the validators' final lines, and any card or question you are unsure of. Final message: at most 4 lines (validator results, counts, anything you are unsure of).
