# Brief: authoring a one-hour ACT lesson, its entrance quiz and its exit-quiz pool

Repo: "/Users/brendancusack/Projects/AP Calculus Website - Ad Revenue Based". Do NOT commit, push, or touch any database. Create ONLY the files your task names; do not edit any existing file (registries are wired centrally afterwards). Do NOT run a full `npx tsc` (many authors work at once and it exhausts memory). Verify your files load with a short `npx tsx -e` import and, for math, run `npx tsx scripts/check-lesson-math.ts <file-prefix>`.

## What the lesson is for
The owner teaches each topic in ONE 60-minute session from a slide deck generated from the lesson file (src/lib/slide-deck.ts). The same file is the student's self-paced lesson. Afterwards the student takes a 10-question exit quiz drawn from the pool you write and must score 80%. The deck must teach, with a worked example, EVERY question type the pool can ask, and nothing the ACT does not test.

Test facts (Enhanced ACT, 2025 on): English 50 questions in 35 minutes; Math 45 in 50 (FOUR answer choices, calculator allowed); Reading 36 in 40; Science optional, 40 in 40. Composite = English + Math + Reading. Never describe the older format (five math choices, 60 math questions, 75 English questions).

## Deck rules the owner set
- About 40 slides (30-45): 9,000-10,000 characters of teaching text in total across the lesson's parts. Do not exceed 10,500.
- THREE parts. Each part has 2 teaching `text` sections of 1,300-2,200 characters (so 6 teaching sections), and EVERY teaching section is followed by EXACTLY TWO `quiz` sections: real ACT-style practice questions of the type just taught (12 practice questions in all). A short opening or closing text section (under 500 characters, no worked example) gets none.
- Practice questions are never exit-pool items or near-copies (different numbers AND different context), never strategy trivia ("According to this lesson…").
- No overlap with other topics: teach only what your task's scope lists. If a skill is listed under "belongs to another topic", do not teach it; you may use it silently inside a solution.

## Lesson file format
One file per part: src/data/interactive-lessons/act-act-<name>-act-part<N>.ts, where the topic slug is act-<name>-act. Model on src/data/interactive-lessons/sat-rw-central-ideas-part1.ts (read it) and, for math notation, src/data/interactive-lessons/act-act-trigonometry-act-part1.ts.
`export const <camelName>Part<N>Data = { topicSlug: '<slug>', sections: [ ... ] }` (export name given in your task).
- Text: `{ id, type: 'text' as const, content: \`markdown\` }`. Each part's first text section starts `# <Topic title>` then `**Part N of 3 — <part title>**`. Use `###` headings inside sections (each starts a new slide; a heading plus 400-700 characters is one comfortable slide). Bold key terms, short bullet lists, small markdown tables. No emoji.
- Practice: `{ id, type: 'quiz' as const, question, options: [4 strings], correctAnswer: <0-based>, explanation }`.
- Ids: a short unique prefix per part (given in your task), e.g. `nfp1-intro`, `nfp1-q1`.
- Math: inline `$...$` KaTeX; inside template literals and normal strings write backslashes doubled (`\\frac`). Money: write "40 dollars" or `\\$40`, never a bare `$`. Use the degree sign ° directly. Describe any figure fully in words (no images); keep geometry setups simple enough to picture.

## Content rules
1. Each teaching section: the rule or method in plain words, then at least one complete worked example in ACT style with the reasoning step by step, then the common trap. Write for a student who finds the test hard. Teach the fastest reliable method (including calculator use or backsolving where sensible).
2. Reuse the best explanations from the existing lesson parts named in your task (you may adapt their text), but write FRESH worked examples and practice questions.
3. Every question: exactly one defensible answer; three wrong options that each come from a specific, named mistake; options similar in length and form (the right one must not be the longest); correct positions spread across 0-3 over your file set; never name an option by letter or position ("choice B", "the last choice"): options are shuffled, so quote the option (the gate checks this); numeric options in ascending or descending order unless that gives the answer away. Explanation: 2-4 sentences: the working, and which mistake produces at least two of the wrong options.
4. Wording: plain and direct; they/them for people of unstated gender; no filler, no hype, no exclamation marks, no em dashes in running text (the `**Part N of 3 — title**` line is the one exception). Never mention another test-prep company or app. Never say "free trial" or similar.
5. Do not read or reuse anything in src/data/act-practice/full-length/ (the full-length tests must stay unseen).

## Entrance quiz
File src/data/entrance-quizzes/<slug>.ts, modelled exactly on src/data/entrance-quizzes/act-algebra-equations-act.ts (read it: same imports, types, and exports, with your own id prefix). SIX questions, 2 per part (`partNumber`, `partTitle` matching your part titles), easy to medium, testing whether a student already knows the part. Different from every practice and pool question.

## Exit pool
File src/data/exit-quizzes/lesson-built/<slug>.ts, modelled on src/data/exit-quizzes/lesson-built/act-trigonometry-act.ts (read its header and first items): `EXIT_POOL: LessonExitItem[]` and `export const generateExitQuiz = makeLessonExitQuiz(EXIT_POOL, '<slug>')`.
- At least 32 items: at least 10 `easy`, at least 10 `hard`, the rest `medium`. `part` = your lesson part (1-3) that teaches it; at least 8 items per part. `yield`: 'ULTRA_HIGH' or 'HIGH' (how often the ACT tests it); never 'LOW'.
- Honest difficulty: easy = one step, a student at an ACT section score near 16 gets it; medium = two or three steps; hard = the hardest third of a real ACT section (multi-step, a twist, or an unfamiliar setting), what separates a 30+ scorer. Hard must not mean "longer arithmetic".
- Start from the existing pool items your task points to (file and part numbers): COPY those that fit your scope (keep their wording; set `part` to your part; re-judge `difficulty` by the scale above), leave out any that belong to another topic or that the ACT would not ask, then write new items to reach the counts. Do not edit the old pool files.
- Every pool item type must have a worked example in your lesson.

## Report back
Write a full report to the report path in your task: files written; each part's title; teaching sections with character counts and the total; and for EVERY question (practice, entrance, pool) one line with its id or index, difficulty and correct option text; pool counts by difficulty and part, and how many items were copied versus new; what you verified by running code. Your final message: a summary of at most 12 lines (counts, checks run, anything you were unsure about).
