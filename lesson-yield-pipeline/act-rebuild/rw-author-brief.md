# Brief: authoring a one-hour SAT Reading & Writing lesson

Repo: "/Users/brendancusack/Projects/AP Calculus Website - Ad Revenue Based". Do NOT commit, push, or touch any database. Create/edit ONLY the files your task names. Do NOT run a full `npx tsc` (many authors are working at once and it exhausts memory); instead verify your files load with a short `npx tsx -e` import and run `npx tsx scripts/check-lesson-math.ts <file-prefix>`.

## What the lesson is for
The owner teaches each topic in ONE 60-minute session to one student, from a slide deck generated from the lesson file (src/lib/slide-deck.ts). The same lesson is the student's self-paced interactive lesson. After it the student takes an exit quiz of real digital-SAT-format questions and must score 80%. The deck must therefore teach, with a worked example, EVERY question type the exit quiz can ask, and nothing that the digital SAT does not test.

Deck rules the owner set:
- About 40 slides (30-45). That is 9,000-11,000 characters of teaching text in total across the lesson's parts (text converts at about 2.7 slides per 1,000 characters, plus polls).
- Polls come in SETS OF TWO, shown right after the slides that teach that problem type, never before. In the file this means: every teaching `text` section is followed by EXACTLY TWO `quiz` sections, each one real practice question of the type just taught. A short opening or closing text section (under about 500 characters, no worked example) gets none.
- Teaching sections should each be 1,300-2,200 characters, so polls land every 6-10 slides. Aim for 5-6 teaching sections in the lesson, i.e. 10-12 practice questions.
- A poll is NEVER an exit-quiz item or a near-copy of one, and never a "strategy trivia" question ("According to this lesson, which trap…", "What should you read first?"). Every practice question is a real SAT-style item.

## File format
Model your files on src/data/interactive-lessons/sat-sat-quadratic-equations-sat-part1.ts (read it): one exported const per part,
`export const <camelName>Part<N>Data = { topicSlug: '<your topic slug>', sections: [ ... ] }`.
- Text section: `{ id, type: 'text' as const, content: \`markdown\` }`. Part 1's first text section starts with `# <Topic title>` then a line `**Part 1 of N — <part title>**`; each later part's first text section starts the same way with its own part number and title. Use `###` headings inside sections (each heading starts a new slide; a heading plus 400-700 characters is one comfortable slide). Use `>` blockquotes for passages, bold for key terms, short bullet lists and small markdown tables. No emoji.
- Practice question: `{ id, type: 'quiz' as const, question: '...', options: [4 strings], correctAnswer: <0-based index>, explanation: '...' }`. The question string holds the passage, a blank line, then the stem (use \n\n inside the string, or a template literal).
- Ids: short unique prefix per part (e.g. `ci1-intro`, `ci1-detail`, `ci1-q1`).
- Dollar signs: this site renders $...$ as math. Write money as words ("40 dollars") or `\\$40`; never a bare `$`.

## Content rules
1. Digital SAT format only: one short text (25-150 words) per question, four options, official stems (given in your task). Passages are ORIGINAL writing by you in the SAT's registers: science, social science, history, humanities, literary narrative. You may quote short public-domain literature (pre-1929) with author, title and year, as the SAT does. Invented researchers and studies are fine; do not attribute invented findings to real living people or real institutions.
2. Worked examples: each teaching section shows at least one complete item (passage, stem, four options), then the reasoning: what the question asks, the line(s) that decide it, why the right option is right, and what kind of wrong answer each other option is (too narrow, too broad, reversed, true but not asked, half right, not supported…). Teach a repeatable method, in plain words, for a student who finds the test hard.
3. Coverage: read the exit-quiz items your task lists and make sure each TYPE of item is taught by a worked example. Do NOT reuse any exit item's passage, topic, names, numbers or wording in the lesson or polls. Also do not reuse passages from the existing lesson files you are told to read; write fresh ones.
4. Every question: exactly one defensible answer; three wrong options that are each a specific, named kind of mistake; the four options similar in length and grammatical form (the right one must not be the longest or the most hedged); correct-answer positions spread across 0-3. No "choice B" letter references anywhere (options are shuffled). Explanation: 2-4 sentences: why the answer is right and what is wrong with at least two of the others.
5. Difficulty: mostly medium, with the last question after each section harder. 
6. Not on the digital SAT, so leave out: who/whom, the subjunctive, "squinting" modifiers, sentence-type terminology (simple/compound/complex names), old-SAT paired "which lines best support the previous answer" items, long multi-paragraph passages, vocabulary definitions out of context.
7. Wording: plain and direct; they/them for people of unstated gender; no filler, no hype, no exclamation marks. Never mention any other test-prep company or app.

## Also write (if your task says so)
- ENTRANCE questions: 2 per part, easy-to-medium, testing whether a student already knows the part. JSON file path given in your task; array of `{ "part": <n>, "question": "...", "options": [4], "correctAnswer": <index>, "explanation": "..." }`.
- EXIT items: only where your task says the supply is short. JSON array of `{ "id": "<slug>-new-<n>", "question": "...", "options": [4], "correctIndex": <index>, "explanation": "...", "difficulty": "easy" | "medium" | "hard" }`. These must be different from every practice question in your lesson.

## Report back
List the files written, each part's title, the teaching sections with character counts, total text characters, number of practice questions, and for every question (practice, entrance, exit) its id and correct option text in one line. Say what you verified by running code.
