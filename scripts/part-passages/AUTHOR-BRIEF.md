# End-of-part MCAT practice passages: author brief

One passage per PART of a physics video series. A part has four modules (a
concept video plus its worked-examples video each). The passage is the last
step of the part: the student has watched all four modules and passed the exit
quiz. It must test those four modules together, at real-exam difficulty, in
the Chemical and Physical Foundations style.

Format: `src/data/mcat/part-passages/types.ts` (read it first). Checks:
`tests/lib/part-passages.test.ts`.

## What the part taught (your only content source)

- Narration scripts: `~/StudyMondo-Video/_manim/scripts/<series>/<part>/mcat_<code>_c01..c08_narration.md`
  (c01+c02 = module 1, c03+c04 = module 2, c05+c06 = module 3, c07+c08 = module 4).
- Website lesson spec where one exists: `scripts/video-lessons/<series><n>-lesson.ts`.

Read all eight scripts for a part before writing its passage. Every question
must be answerable from what those modules taught plus the passage. Do not
require a formula or fact the part never taught unless the passage states it.
Do not reuse a worked example, checkpoint question, exit-quiz item or their
numbers: grep the scripts and the lesson spec for your scenario and values.

## The passage

- 280 to 420 words of prose, in 3 to 5 paragraphs, written like a short
  research or device description: a study, an instrument, a clinical or
  biological system, an experiment with a stated method and results. Neutral
  journal register. No "you", no teaching voice, no hints about what matters.
- A new context the lessons did not use. Real physics and realistic
  magnitudes (check orders of magnitude against the real system).
- 1 or 2 figures or tables, each placed as its own block where the prose first
  cites it ("Figure 1", "Table 1"). At least one must carry information the
  questions need (data to read, a geometry, a circuit).
  - Data graph: use `chart` (MCATFigureSpec in `src/data/mcat/types.ts`), with
    evenly spaced x values and values that follow the law you intend exactly.
  - Apparatus, circuit, field or geometry diagram: use `svg`. Follow the
    figure rules in the header of `src/lib/lesson-figure.ts` and
    `src/lib/safe-svg.ts`; reuse the helpers and the visual style of
    `src/data/deck-figures/mcat-cp-electrostatics.ts` (import them). Clean,
    labelled, uncluttered, textbook quality: nothing overlapping, labels next
    to what they name, every quantity the questions use shown. viewBox about
    640 wide. Give `alt` text.
  - Table: `table` as a markdown pipe table with units in the headers.
- The passage may introduce one relation or term the lessons did not cover and
  define it, the way exam passages do; a question may then ask for reasoning
  with it.
- Do not give away answers in the prose, and do not include facts only there
  to be looked up.
- Original work only. Never copy or closely paraphrase a released AAMC
  passage or any published question.

## The questions (5, or 6 if the part needs it)

- At least 3 `kind: 'passage'` (need the passage: its data, set-up or stated
  relation) and 1 or 2 `kind: 'pseudo-discrete'` (hang off the passage topic,
  answerable from content knowledge alone).
- Every module (1 to 4) is the main target of at least one question; tag
  `module`.
- Spread the reasoning skills (tag `sirs`): 1 knowledge of concepts, 2
  scientific reasoning and problem solving, 3 research design, 4 data and
  statistical reasoning. At least one question each of skills 2 and 4, and
  one skill 3 where the passage has an experiment.
- Typical exam stems: what happens to X if Y is changed; which change would
  most increase; which conclusion is supported by Figure 1; what is the
  approximate value of; which additional experiment or control; why did the
  researchers; which graph or statement best describes. One clear question
  per stem. No "all of the above", no "none of the above", no negatively
  worded stems unless NOT or EXCEPT is essential (then capitalise it). Roman
  numeral items (I only, I and II only, …) are allowed at most once.
- No calculator: numbers that work out by estimation, powers of ten and
  simple ratios. Give constants in the passage or stem when needed.
- Four options, parallel in grammar and form, similar in length (the key must
  never stand out by length or detail), in a natural order (numeric options
  ascending). Each wrong option is a specific, named mistake a real student
  makes: inverted proportionality, forgot to square, sign or direction
  error, unit or prefix slip, used the wrong figure series, confused two
  related quantities, right trend with wrong reason, misread axis. Options of
  the "answer plus reason" two-by-two form are welcome.
- Exactly one defensible answer. Solve every question yourself from scratch
  after writing it and confirm no other option can be argued.
- Spread the key across A to D within a passage (no letter more than twice).
- `explanation`: the full solution in 2 to 5 sentences. `optionExplanations`:
  one per option, saying why that option is right or exactly which mistake
  produces it. `skill`: a short content tag, e.g. "Coulomb's law (scaling)".
- Questions are independent: none depends on the answer to another, and no
  stem gives away another's answer.

## Writing rules

- Math in `$…$` (KaTeX), units in text or `\text{}`. In a TypeScript string,
  write backslashes doubled (`'$\\frac{1}{2}$'`), or use String.raw.
- No em dashes anywhere. No "trial" wording. Plain, exact prose.
- ids: `pp-<lessonKey>-a` (slot 1). `lessonKey` is `mcat-circ1`, `mcat-es2`,
  `mcat-fl3`, `mcat-mg1`, ….

## Before you finish

1. `npx vitest run tests/lib/part-passages.test.ts` passes for your passages.
2. `NODE_OPTIONS=--max-old-space-size=12288 npx tsc --noEmit -p .` shows no
   error in your file (other files' errors are not yours).
3. Render every svg to a PNG and LOOK at it (for example write the svg to a
   file with `currentColor` replaced by `#222` and open it with the Read tool
   after converting with `qlmanage -t -s 1200 -o <dir> file.svg` or
   `rsvg-convert`). Fix overlaps, clipped labels and anything unclear.
4. Report, per passage: title, context, word count, the key letters, and for
   each question one line on what it tests and the trap in each wrong option.
   Do not put the key letters anywhere except the data file and that report.
