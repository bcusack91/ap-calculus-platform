# End-of-lesson AP Physics 2 free-response questions: author brief

One free-response question (FRQ) closes each AP Physics 2 VIDEO LESSON: the
student has watched every module and passed the exit quiz. Each lesson gets
two questions: slot 1 (`-a`) for the first time through, slot 2 (`-b`) for a
repeat. They must be of different question types and use different contexts.

Format: `src/data/ap-physics-2-frq/part-frqs/types.ts` (read it first; figures
use the same `PartPassageFigure` / block layout as
`src/data/mcat/part-passages/types.ts`). Checks: `tests/lib/part-frqs.test.ts`.
Look at one finished MCAT passage in `src/data/mcat/part-passages/` for how
blocks, svg figures and KaTeX strings are written.

## The exam this imitates (AP Physics 2, current format)

Four question types. Every scoring-guideline line is worth exactly one point.

- **Mathematical Routines (`mr`, 10 points, 20 min).** A scenario, then:
  derive a symbolic expression starting from a fundamental principle or an
  equation-sheet relation; calculate a value; sketch or complete a
  representation; then justify or predict with reference to the derived
  expression (functional dependence).
- **Translation Between Representations (`tbr`, 12 points, 25 min).** Draw
  or complete a diagram (free-body, field, circuit, energy bar chart); derive
  an equation for the scenario; sketch a graph; then a part that asks the
  student to show the representations are consistent with each other.
- **Experimental Design and Analysis (`lab`, 10 points, 30 min).** Design a
  procedure to find a quantity with listed equipment (what is measured, how,
  how uncertainty is reduced); say what to graph to get a straight line and
  how the quantity comes from it; then given a data table, choose the
  quantities to plot, plot or describe the best-fit line, and compute the
  quantity from the slope.
- **Qualitative/Quantitative Translation (`qqt`, 8 points, 20 min).** Make a
  claim about a change with qualitative reasoning (no equations); derive an
  expression for the same situation; then explain whether the expression is
  consistent with the qualitative claim.

Use real exam task verbs with their exam meaning: **Derive** (start from a
fundamental principle or an equation-sheet equation, show the steps),
**Calculate**, **Determine**, **Justify**, **Indicate**, **Sketch**,
**Draw**, **Describe**, **Explain**, **Predict**, **Compare**. Checkbox-style
prompts ("Indicate whether … increases, decreases, or stays the same. Justify
your answer.") are common and welcome.

## Content source: what the lesson taught

The AP lessons reuse the MCAT video clips. Which videos each AP lesson uses,
and which sections are left out as MCAT-only, is in
`scripts/video-lessons/ap-physics2-circuits.ts`,
`scripts/video-lessons/ap-physics2-electrostatics.ts` and the `PICKS` lists
they import. The narration scripts for those videos are in
`~/StudyMondo-Video/_manim/scripts/<series>/<part>/mcat_<code>_c0N_narration.md`.
The lesson's exit quiz is in `src/data/exit-quizzes/ap-physics-2.ts` under its
topic slug.

Read the scripts for every video the lesson uses before writing. Test only
what the lesson taught (earlier lessons may be assumed), stay inside the AP
Physics 2 Course and Exam Description (algebra-based: no calculus; nothing
MCAT-only such as membranes, gels, biology), and spread each question over
the lesson's modules, not one module. Do not reuse a worked example,
checkpoint or exit-quiz item or its numbers (grep scenario AND numbers).

## Writing the question

- `blocks`: the scenario in 60 to 160 words, exam register, with a figure
  where the exam would have one (circuit, charge arrangement, apparatus,
  graph). Quantities as symbols where the parts derive, numbers where they
  calculate. Diagrams as `svg` (rules in the header of
  `src/lib/lesson-figure.ts`, helpers in
  `src/data/deck-figures/mcat-cp-electrostatics.ts` and
  `mcat-cp-circuits.ts`); data as `table`; a given graph as `chart`.
- `parts`: 3 to 5 lettered parts, sub-parts as "(b)(i)", in exam order from
  the type description above. Each part states exactly what to produce. For
  a part that asks for a sketch or diagram, put the blank axes or outline in
  that part's `figure` when the exam would print one, and say "on the axes
  shown" or "on a copy of the diagram".
- `rubric`: one line per point, each starting "For " and naming one
  checkable thing, in scoring-guideline style: "For using conservation of
  energy with both the electric potential energy and kinetic energy terms",
  "For a correct substitution of …", "For an answer consistent with part
  (a)", "For a curve that is concave down and approaches a horizontal
  asymptote". A student must be able to judge each line yes or no against
  their own paper. Point totals per type are fixed (10 / 12 / 10 / 8).
- `sampleAnswer`: a full-credit response to that part, with the working
  shown the way a strong student writes it. Where the answer is a drawing,
  describe it exactly and give the finished drawing as `sampleFigure`.
- Calculator allowed, so numbers need not be round, but keep them clean.
  Use the equation-sheet constants ($k = 9.0 \times 10^{9}$ N·m²/C²,
  $e = 1.6 \times 10^{-19}$ C) and state any other needed value.
- Parts may build on earlier parts, as on the exam; the rubric then awards
  consistency ("consistent with part (b)") so one early slip does not cost
  every later point.
- Math in `$…$` (KaTeX). In a TypeScript string write backslashes doubled, or
  use String.raw. No em dashes. American spelling. Original work only: never
  copy or closely paraphrase a released College Board question.
- ids: `pf-<lessonKey>-a` / `-b`; `lessonKey` is `ap2-es1`, `ap2-es2`,
  `ap2-circ1`, `ap2-circ2`, `ap2-circ3`. `minutes`: 20 / 25 / 30 / 20 by type.

## Before you finish

1. `npx vitest run tests/lib/part-frqs.test.ts` passes.
2. `NODE_OPTIONS=--max-old-space-size=12288 npx tsc --noEmit -p .` shows no
   error in your file.
3. Render every svg to PNG and LOOK at it (theme colours filled in); fix
   overlaps and unclear labels.
4. Work every part from scratch on your own and check it earns every rubric
   point from the sample answer alone, with correct physics and arithmetic.
5. Report, per question: type, title, context, the answer to each part in
   one line, and which lesson module each part draws on.
