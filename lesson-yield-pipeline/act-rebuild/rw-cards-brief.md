# Brief: flashcards + card-check questions for a one-hour SAT Reading & Writing topic

Repo: "/Users/brendancusack/Projects/AP Calculus Website - Ad Revenue Based". Do NOT commit, push, or touch any database (do not run apply scripts). Create ONLY the files named in your task. Do NOT run `scripts/flashcard-checks/register.ts` or edit any shared index/registry/generated file (many authors are working at once; registration is done centrally afterwards). Do NOT run a full `npx tsc`.

## What you are making, per topic
1. A flashcard set: 11-14 cards, in `prisma/card-seeds/cards-sat-rw-<short>.json` = a JSON array of `{ "topicSlug": "<slug>", "front": "...", "back": "..." }` (front 8-400 chars, back 3-700 chars). Look at prisma/card-seeds/cards-sat-geometry.json for the house style.
2. Card-check questions for EVERY card, following the site's existing pipeline exactly. Read these first and obey them: scripts/flashcard-checks/AUTHOR-BRIEF.md and scripts/flashcard-checks/VARIANT-BRIEF.md; look at one finished topic as a model: src/data/flashcard-checks/topics/sat-trigonometry.ts and src/data/flashcard-checks/variants/sat-trigonometry.p1.ts. Your files: src/data/flashcard-checks/topics/<slug>.ts and src/data/flashcard-checks/variants/<slug>.p1.ts (and .p2.ts if the briefs call for it). Reading & Writing cards are CONCEPT cards under the owner's rule: 3 check questions per card in total (the first question plus variants as the briefs define). If a brief gives a different count for concept cards, follow the brief and say so.

## The cards
- The student earns these cards by passing the topic's exit quiz, then reviews them on a spaced schedule for months. Each card holds ONE thing worth remembering for the SAT: a rule, a test to apply, a trap and how to spot it, a signal word and what it signals, a step of the method. Front = a specific question or a short example to judge ("Semicolon or comma? 'The trial ended early__ the drug had already worked.'"). Back = the answer in at most 3 short sentences, with the reason. No card may be a vague "what is the strategy for…".
- Cover the WHOLE lesson: read the topic's lesson files (named in your task) and make sure every teaching section is represented by at least one card and usually two. Use the lesson's own terms for methods and traps so cards and lesson agree.
- Never copy an exit-quiz item or a lesson practice question into a card or check (no shared passages, names or numbers). Exit sources are named in your task; read them.
- Digital SAT only: nothing about who/whom, the subjunctive, sentence-type names, or old-SAT formats.
- Plain wording, they/them, no emoji, no exclamation marks, no letter references to options. Dollar signs: write money as words (the site reads $...$ as math).

## The check questions
- Each is a 4-option multiple-choice question that a student can answer only if they actually know the card: an APPLICATION of the card to a fresh short example in SAT style, not a restatement of the card's front. One defensible answer; wrong options are specific likely mistakes; options similar in length and form; correct position varied.
- For R&W, most checks should be mini SAT items (one or two sentences with a blank or an underlined word, or a 2-3 sentence text plus an official stem), kept short enough to read in 20 seconds.
- Every question in a card's set must be genuinely different (different sentence and different trap), not a reworded twin.
- Run whatever per-topic validation the briefs give (e.g. `npx tsx scripts/flashcard-checks/validate.ts <slug>` and `validate-variants.ts`); if those need the cards to exist in the local DB and they do not, say so and instead verify with a short `npx tsx -e` import that every card front in your seed file has a check entry with the right number of questions, 4 distinct options each and a valid answer index.

## Report back
Per topic: files written, number of cards, number of check questions, the card fronts (one line each), and what you ran. List anything the briefs required that you could not do.
