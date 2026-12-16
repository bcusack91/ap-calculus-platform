/**
 * One schema for every section shape the interactive text lessons use
 * (src/data/interactive-lessons/**), plus the normalizers the renderer reads
 * them through (src/components/InteractiveLessonRenderer.tsx).
 *
 * Why it exists (site review Dec 2026, Plan A1/A12/B3): AP Physics C used a
 * section type (`mcq`) the renderer had no branch for, so ~529 checks showed
 * "Unknown section type"; and typed-answer hints authored as `hint2`/`hint3`
 * or as a per-question `hint` were silently dropped. tests/lib/lesson-section-
 * schema.test.ts validates EVERY section of EVERY lesson file against this
 * schema and asserts the renderer has a branch for every type, so a new shape
 * has to be added here (and rendered) before it can ship.
 *
 * Shapes, by `type`:
 *  - text            { content }                    markdown + $math$
 *  - figure          { figure, content? }            a stand-alone SVG step
 *  - multiple-choice { content, exercise.questions[] } one or more MCQs
 *  - quiz | mcq      { question, options, correctAnswer, explanation }
 *                    a single MCQ on the section itself (SAT uses `quiz`,
 *                    AP Physics C uses `mcq`; identical shape)
 *  - input-boxes | input-box   typed answers, Formats A to D (see below)
 *  - dropdown-select { exercise.dropdowns[] | exercise.questions[] }
 *  - factoring-practice, mini-boss, reference-angle-quiz  (Algebra/Precalc widgets)
 *
 * Any section may also carry `title`, `figure` (src/lib/lesson-figure.ts),
 * `yield` (src/lib/lesson-yield.ts) and `solutionParts` (per-part worked-example
 * solutions, each behind its own "Show solution for (b)" toggle).
 */
import { z } from 'zod'

// ── Section types ───────────────────────────────────────────────────────────

/** Every section `type` the renderer draws. Keep in step with SectionRenderer. */
export const LESSON_SECTION_TYPES = [
  'text',
  'figure',
  'multiple-choice',
  'quiz',
  'mcq',
  'input-boxes',
  'input-box',
  'dropdown-select',
  'factoring-practice',
  'mini-boss',
  'reference-angle-quiz',
] as const
export type LessonSectionType = (typeof LESSON_SECTION_TYPES)[number]

/** The MCQ shapes: one internal shape (NormalizedMcq) after normalizeMcqSection. */
export const MCQ_SECTION_TYPES = ['multiple-choice', 'quiz', 'mcq'] as const

/**
 * Section types the student must finish (answer right, or see the answer
 * revealed) before Next unlocks. Text and figure steps never block.
 */
export const CHECK_SECTION_TYPES: readonly string[] = [
  'multiple-choice',
  'quiz',
  'mcq',
  'input-boxes',
  'input-box',
  'dropdown-select',
  'reference-angle-quiz',
  'factoring-practice',
]

export function isMcqSectionType(type: unknown): type is (typeof MCQ_SECTION_TYPES)[number] {
  return type === 'multiple-choice' || type === 'quiz' || type === 'mcq'
}

export function isCheckSectionType(type: unknown): boolean {
  return typeof type === 'string' && CHECK_SECTION_TYPES.includes(type)
}

// ── Shared pieces ───────────────────────────────────────────────────────────

const yieldSchema = z.enum(['ULTRA_HIGH', 'HIGH', 'MEDIUM', 'LOW'])

const figureSpecSchema = z.object({
  svg: z.string().min(1),
  alt: z.string().min(1),
  caption: z.string().optional(),
  size: z.enum(['sm', 'md', 'lg']).optional(),
})

/** One part of a worked example's solution, revealed on its own toggle. */
export const solutionPartSchema = z.strictObject({
  /** The part's label as printed in the problem: '(a)', '(b)', 'Part 2'. */
  label: z.string().min(1),
  /** The solution for that part: markdown + $math$. */
  content: z.string().min(1),
})
export type SolutionPart = z.infer<typeof solutionPartSchema>

const baseFields = {
  id: z.string().min(1),
  title: z.string().optional(),
  figure: z.union([figureSpecSchema, z.array(figureSpecSchema)]).optional(),
  yield: yieldSchema.optional(),
  solutionParts: z.array(solutionPartSchema).min(1).optional(),
}

const hintFields = {
  hint1: z.string().optional(),
  hint2: z.string().optional(),
  hint3: z.string().optional(),
  hint4: z.string().optional(),
  hints: z.array(z.string()).optional(),
}

const options = z.array(z.string()).min(2)

function indexInRange(ctx: z.RefinementCtx, index: number, length: number, path: (string | number)[]) {
  if (!Number.isInteger(index) || index < 0 || index >= length) {
    ctx.addIssue({ code: 'custom', message: `correct answer index ${index} is outside the ${length} options`, path })
  }
}

// ── Multiple choice (3 shapes) ──────────────────────────────────────────────

const mcqItemSchema = z
  .strictObject({
    question: z.string().optional(),
    /** A few early lessons wrote the stem as `text`. */
    text: z.string().optional(),
    options,
    correctAnswer: z.number().int(),
    explanation: z.string(),
    yield: yieldSchema.optional(),
  })
  .superRefine((q, ctx) => {
    if (!(q.question ?? q.text)?.trim()) ctx.addIssue({ code: 'custom', message: 'question text is missing', path: ['question'] })
    indexInRange(ctx, q.correctAnswer, q.options.length, ['correctAnswer'])
  })

const multipleChoiceSectionSchema = z.strictObject({
  ...baseFields,
  type: z.literal('multiple-choice'),
  content: z.string(),
  exercise: z.strictObject({ questions: z.array(mcqItemSchema).min(1) }),
})

const singleMcqFields = {
  ...baseFields,
  content: z.string().optional(),
  question: z.string().min(1),
  options,
  correctAnswer: z.number().int(),
  explanation: z.string(),
}
const refineSingleMcq = (s: { correctAnswer: number; options: string[] }, ctx: z.RefinementCtx) =>
  indexInRange(ctx, s.correctAnswer, s.options.length, ['correctAnswer'])

const quizSectionSchema = z.strictObject({ ...singleMcqFields, type: z.literal('quiz') }).superRefine(refineSingleMcq)
const mcqSectionSchema = z.strictObject({ ...singleMcqFields, type: z.literal('mcq') }).superRefine(refineSingleMcq)

/** The one internal MCQ shape every renderer surface uses. */
export interface NormalizedMcq {
  question: string
  options: string[]
  correctIndex: number
  explanation: string
  yield?: string
}

type RawMcq = { question?: unknown; text?: unknown; options?: unknown; correctAnswer?: unknown; correctIndex?: unknown; explanation?: unknown; yield?: unknown }

function normalizeMcqItem(q: RawMcq | null | undefined): NormalizedMcq | null {
  if (!q || typeof q !== 'object') return null
  const opts = Array.isArray(q.options) ? q.options.filter((o): o is string => typeof o === 'string') : []
  const correct = typeof q.correctIndex === 'number' ? q.correctIndex : typeof q.correctAnswer === 'number' ? q.correctAnswer : 0
  const stem = typeof q.question === 'string' ? q.question : typeof q.text === 'string' ? q.text : ''
  if (opts.length === 0) return null
  return {
    question: stem,
    options: opts,
    correctIndex: correct >= 0 && correct < opts.length ? correct : 0,
    explanation: typeof q.explanation === 'string' ? q.explanation : '',
    ...(typeof q.yield === 'string' ? { yield: q.yield } : {}),
  }
}

/**
 * The three MCQ section shapes as one: `multiple-choice` (questions under
 * `exercise.questions`, the section's `content` is the lead-in) and the
 * single-question `quiz` / `mcq` (the section IS the question). Returns null
 * for any other section type.
 */
export function normalizeMcqSection(section: unknown): { content: string; questions: NormalizedMcq[] } | null {
  if (!section || typeof section !== 'object') return null
  const s = section as { type?: unknown; content?: unknown; exercise?: { questions?: unknown } } & RawMcq
  if (!isMcqSectionType(s.type)) return null
  const content = typeof s.content === 'string' ? s.content : ''
  if (s.type === 'multiple-choice') {
    const raw = Array.isArray(s.exercise?.questions) ? (s.exercise!.questions as RawMcq[]) : []
    return { content, questions: raw.map(normalizeMcqItem).filter((q): q is NormalizedMcq => q !== null) }
  }
  const one = normalizeMcqItem(s)
  return { content, questions: one ? [one] : [] }
}

// ── Typed answers: Formats A to D ───────────────────────────────────────────
//  A: { boxes, correctAnswers[], acceptableAnswers?[][] , hint1..4, explanation }
//     the content numbers the prompts 1), 2), ...
//  B: { inputs: [{ label, correctAnswer | answer, acceptableAnswers?, explanation? }] }
//  C: { question, correctAnswer, acceptableAnswers?, hints?[] | hint1.., explanation }
//     one free-response question
//  D: { questions: [{ question | prompt, answer | correctAnswer, acceptableAnswers?, hint?, explanation?, placeholder? }] }

const inputRowSchema = z
  .strictObject({
    label: z.string(),
    correctAnswer: z.string().optional(),
    answer: z.string().optional(),
    acceptableAnswers: z.array(z.string()).optional(),
    explanation: z.string().optional(),
  })
  .superRefine((r, ctx) => {
    if (!(r.correctAnswer ?? r.answer)?.trim()) ctx.addIssue({ code: 'custom', message: 'input has no answer', path: ['correctAnswer'] })
  })

const formatDQuestionSchema = z
  .strictObject({
    question: z.string().optional(),
    prompt: z.string().optional(),
    answer: z.string().optional(),
    correctAnswer: z.string().optional(),
    acceptableAnswers: z.array(z.string()).optional(),
    hint: z.string().optional(),
    explanation: z.string().optional(),
    placeholder: z.string().optional(),
  })
  .superRefine((q, ctx) => {
    if (!(q.question ?? q.prompt)?.trim()) ctx.addIssue({ code: 'custom', message: 'question has no prompt', path: ['question'] })
    if (!(q.answer ?? q.correctAnswer)?.trim()) ctx.addIssue({ code: 'custom', message: 'question has no answer', path: ['answer'] })
  })

const inputExerciseSchema = z
  .strictObject({
    ...hintFields,
    explanation: z.string().optional(),
    // Format A
    boxes: z.number().int().min(1).optional(),
    correctAnswers: z.array(z.string()).optional(),
    acceptableAnswers: z.array(z.union([z.string(), z.array(z.string())])).optional(),
    // Format B
    inputs: z.array(inputRowSchema).min(1).optional(),
    // Format C
    question: z.string().optional(),
    correctAnswer: z.string().optional(),
    // Format D
    questions: z.array(formatDQuestionSchema).min(1).optional(),
  })
  .superRefine((ex, ctx) => {
    const format = inputExerciseFormat(ex)
    if (!format) {
      ctx.addIssue({ code: 'custom', message: 'typed-answer exercise matches none of Formats A to D' })
      return
    }
    if (format === 'A') {
      const boxes = ex.boxes ?? 1
      if ((ex.correctAnswers ?? []).length < boxes) {
        ctx.addIssue({ code: 'custom', message: `Format A: ${boxes} boxes but ${(ex.correctAnswers ?? []).length} answers`, path: ['correctAnswers'] })
      }
      if ((ex.correctAnswers ?? []).slice(0, boxes).some((a) => !a.trim())) {
        ctx.addIssue({ code: 'custom', message: 'Format A: an answer is blank', path: ['correctAnswers'] })
      }
    }
    if (format === 'C' && !ex.correctAnswer?.trim()) {
      ctx.addIssue({ code: 'custom', message: 'Format C: correctAnswer is missing', path: ['correctAnswer'] })
    }
  })

export type InputExerciseFormat = 'A' | 'B' | 'C' | 'D'

/** Which typed-answer format an exercise uses, in the renderer's priority order. */
export function inputExerciseFormat(ex: unknown): InputExerciseFormat | null {
  if (!ex || typeof ex !== 'object') return null
  const e = ex as { inputs?: unknown; questions?: unknown; correctAnswers?: unknown; correctAnswer?: unknown; question?: unknown }
  if (Array.isArray(e.inputs) && e.inputs.length > 0) return 'B'
  if (Array.isArray(e.questions) && e.questions.length > 0) return 'D'
  if (!e.correctAnswers && (typeof e.correctAnswer === 'string' || typeof e.question === 'string')) return 'C'
  if (Array.isArray(e.correctAnswers)) return 'A'
  return null
}

/** One answer box after normalization. */
export interface NormalizedInputBox {
  /** The prompt shown beside the box (Formats B to D); '' for Format A boxes. */
  label: string
  /** The keyed answer, as shown when it is revealed. */
  answer: string
  /** The keyed answer plus every authored alternative. */
  accepted: string[]
  explanation?: string
  /** A hint for THIS box (Format D `hint`). */
  hint?: string
  placeholder?: string
}

export interface NormalizedInputExercise {
  format: InputExerciseFormat
  /** True for Format A (a numbered grid of boxes); B to D render labelled rows. */
  grid: boolean
  boxes: NormalizedInputBox[]
  /** Exercise-level hints in authored order (hint1..hint4, else hints[]). */
  hints: string[]
  /**
   * How the exercise-level hints are shown: 'per-box' when there is exactly
   * one per box on a multi-box exercise (hint1 goes with box 1, and so on:
   * shown beside the boxes still wrong); otherwise 'progressive' (hint 1 after
   * the first miss, hint 2 after the second, ...). Before Dec 2026 every hint
   * was treated as per-box, so a one-box exercise only ever showed hint1.
   */
  hintMode: 'per-box' | 'progressive'
  explanation?: string
}

const str = (v: unknown): string | undefined => (typeof v === 'string' ? v : undefined)
const strList = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string' && x.length > 0) : [])

export function normalizeInputExercise(ex: unknown): NormalizedInputExercise | null {
  const format = inputExerciseFormat(ex)
  if (!format) return null
  const e = ex as Record<string, unknown>
  let boxes: NormalizedInputBox[]
  if (format === 'B') {
    boxes = (e.inputs as Record<string, unknown>[]).map((row) => {
      const answer = str(row?.correctAnswer) ?? str(row?.answer) ?? ''
      return { label: str(row?.label) ?? '', answer, accepted: [answer, ...strList(row?.acceptableAnswers)].filter(Boolean), explanation: str(row?.explanation) }
    })
  } else if (format === 'D') {
    boxes = (e.questions as Record<string, unknown>[]).map((q) => {
      const answer = str(q?.answer) ?? str(q?.correctAnswer) ?? ''
      return {
        label: str(q?.question) ?? str(q?.prompt) ?? '',
        answer,
        accepted: [answer, ...strList(q?.acceptableAnswers)].filter(Boolean),
        explanation: str(q?.explanation),
        hint: str(q?.hint),
        placeholder: str(q?.placeholder),
      }
    })
  } else if (format === 'C') {
    const answer = str(e.correctAnswer) ?? ''
    boxes = [{ label: str(e.question) ?? '', answer, accepted: [answer, ...strList(e.acceptableAnswers)].filter(Boolean), explanation: str(e.explanation) }]
  } else {
    const n = typeof e.boxes === 'number' && e.boxes > 0 ? e.boxes : 1
    const keys = strList(e.correctAnswers).length > 0 ? (e.correctAnswers as unknown[]) : []
    const alts = Array.isArray(e.acceptableAnswers) ? (e.acceptableAnswers as unknown[]) : []
    boxes = Array.from({ length: n }, (_, i) => {
      const answer = typeof keys[i] === 'string' ? (keys[i] as string) : ''
      return { label: '', answer, accepted: [answer, ...strList(alts[i])].filter(Boolean) }
    })
  }
  const numbered = [e.hint1, e.hint2, e.hint3, e.hint4].map(str).filter((h): h is string => !!h && h.trim().length > 0)
  const hints = numbered.length > 0 ? numbered : strList(e.hints)
  const hintMode = boxes.length > 1 && hints.length === boxes.length ? 'per-box' : 'progressive'
  return { format, grid: format === 'A', boxes, hints, hintMode, explanation: str(e.explanation) }
}

/**
 * Misses allowed before a typed-answer exercise reveals its answers: four,
 * or one more than the progressive hints so every authored hint is seen.
 */
export function inputRevealAfter(ex: Pick<NormalizedInputExercise, 'hints' | 'hintMode'>): number {
  return ex.hintMode === 'progressive' ? Math.max(4, ex.hints.length + 1) : 4
}

/** The progressive hints to show after `misses` wrong submissions (cumulative). */
export function progressiveHints(hints: readonly string[], misses: number): string[] {
  return hints.slice(0, Math.max(0, Math.min(misses, hints.length)))
}

// ── Dropdowns ───────────────────────────────────────────────────────────────

const dropdownObjectSchema = z.strictObject({
  id: z.string().optional(),
  label: z.string().optional(),
  text: z.string().optional(),
  options: z.array(z.string()).min(1),
  correctIndex: z.number().int().optional(),
  /** A string answer, or (in some older lessons) an index into options. */
  correctAnswer: z.union([z.string(), z.number().int()]).optional(),
  correctAnswers: z.array(z.string()).optional(),
  hints: z.array(z.string()).optional(),
  explanation: z.string().optional(),
})

const dropdownExerciseSchema = z
  .strictObject({
    ...hintFields,
    explanation: z.string().optional(),
    correctAnswers: z.array(z.string()).optional(),
    /** Either objects or 'Prompt → [opt1|opt2|opt3]' strings. */
    dropdowns: z.array(z.union([z.string(), dropdownObjectSchema])).optional(),
    questions: z.array(z.strictObject({ question: z.string(), options: z.array(z.string()).min(1), correctAnswer: z.string() })).optional(),
  })
  .superRefine((ex, ctx) => {
    const norm = normalizeDropdownExercise(ex)
    if (!norm || norm.dropdowns.length === 0) {
      ctx.addIssue({ code: 'custom', message: 'dropdown exercise has no dropdowns' })
      return
    }
    norm.dropdowns.forEach((dd, i) => {
      if (dd.options.length < 2) ctx.addIssue({ code: 'custom', message: `dropdown ${i + 1} has fewer than 2 options`, path: ['dropdowns', i] })
      if (!dd.answer) ctx.addIssue({ code: 'custom', message: `dropdown ${i + 1} has no answer`, path: ['dropdowns', i] })
      else {
        const right = [...new Set(dd.options)].filter((o) => dropdownMatch(o, dd.answer, dd.options))
        if (right.length === 0) ctx.addIssue({ code: 'custom', message: `dropdown ${i + 1}: answer "${dd.answer}" is not one of its options`, path: ['dropdowns', i] })
        if (right.length > 1) ctx.addIssue({ code: 'custom', message: `dropdown ${i + 1}: ${right.length} different options count as right`, path: ['dropdowns', i] })
      }
    })
  })

export interface NormalizedDropdown {
  label: string
  options: string[]
  /** The keyed answer (an option string). '' when the data gives none. */
  answer: string
  explanation?: string
}

/**
 * Dropdown answers come four ways: a top-level `correctAnswers[i]`, or per
 * dropdown `correctAnswers[0]`, `correctAnswer` (a string, or an index into
 * the options) or `correctIndex`. Before Dec 2026 a numeric per-dropdown
 * `correctAnswer` with no top-level list was never markable.
 */
export function normalizeDropdownExercise(ex: unknown): { dropdowns: NormalizedDropdown[]; hints: string[]; explanation?: string } | null {
  if (!ex || typeof ex !== 'object') return null
  const e = ex as { dropdowns?: unknown[]; questions?: unknown[]; correctAnswers?: unknown; explanation?: unknown; hint1?: unknown; hint2?: unknown; hint3?: unknown; hint4?: unknown; hints?: unknown }
  const top = Array.isArray(e.correctAnswers) ? (e.correctAnswers as unknown[]) : null
  type RawDd = { label?: unknown; text?: unknown; options?: unknown; correctIndex?: unknown; correctAnswer?: unknown; correctAnswers?: unknown; explanation?: unknown }
  let raw: RawDd[] = []
  if (Array.isArray(e.dropdowns) && e.dropdowns.length > 0) {
    raw = e.dropdowns.map((dd) => {
      if (typeof dd === 'string') {
        const m = dd.match(/\[([^[\]]*\|[^[\]]*)\]/)
        if (m) {
          const opts = m[1].split('|').map((o) => o.trim()).filter(Boolean)
          return { label: dd.replace(m[0], '').replace(/[\s:>→-]+$/, '').trim(), options: opts }
        }
        return { label: dd, options: [] }
      }
      return (dd ?? {}) as RawDd
    })
  } else if (Array.isArray(e.questions)) {
    raw = (e.questions as RawDd[])
      .filter((q) => q && Array.isArray(q.options))
      .map((q) => ({ label: (q as { question?: unknown }).question, options: q.options, correctAnswer: q.correctAnswer }))
  }
  const dropdowns = raw.map((dd, i): NormalizedDropdown => {
    const opts = strList(dd.options)
    let answer = ''
    if (top && typeof top[i] === 'string') answer = top[i] as string
    else if (Array.isArray(dd.correctAnswers) && typeof dd.correctAnswers[0] === 'string') answer = dd.correctAnswers[0]
    else if (typeof dd.correctAnswer === 'string') answer = dd.correctAnswer
    else if (typeof dd.correctAnswer === 'number') answer = opts[dd.correctAnswer] ?? ''
    else if (typeof dd.correctIndex === 'number') answer = opts[dd.correctIndex] ?? ''
    return { label: str(dd.label) ?? str(dd.text) ?? '', options: opts, answer, explanation: str(dd.explanation) }
  })
  const numbered = [e.hint1, e.hint2, e.hint3, e.hint4].map(str).filter((h): h is string => !!h && h.trim().length > 0)
  return { dropdowns, hints: numbered.length > 0 ? numbered : strList(e.hints), explanation: str(e.explanation) }
}

/**
 * A selected dropdown option against the key: equal after dropping `$` and
 * collapsing whitespace (some keys are written `$-5 < x < 5$` against an option
 * `-5 < x < 5`). Upper and lower case are ignored only when no option matches
 * the key's own case: "Dd" and "DD", or $f$ and $F$, are different answers.
 */
export function dropdownMatch(selected: string, correct: string, options: readonly string[]): boolean {
  if (selected === correct) return true
  if (typeof selected !== 'string' || typeof correct !== 'string') return false
  const norm = (s: string) => s.replace(/\$/g, '').replace(/\s+/g, ' ').trim()
  if (norm(selected) === norm(correct)) return true
  if (options.some((o) => norm(o) === norm(correct))) return false
  return norm(selected).toLowerCase() === norm(correct).toLowerCase()
}

// ── The other section shapes ────────────────────────────────────────────────

const textSectionSchema = z.strictObject({ ...baseFields, type: z.literal('text'), content: z.string() })
const figureSectionSchema = z.strictObject({
  ...baseFields,
  type: z.literal('figure'),
  content: z.string().optional(),
  figure: z.union([figureSpecSchema, z.array(figureSpecSchema).min(1)]),
})
const inputBoxesSectionSchema = z.strictObject({ ...baseFields, type: z.literal('input-boxes'), content: z.string(), exercise: inputExerciseSchema })
const inputBoxSectionSchema = z.strictObject({ ...baseFields, type: z.literal('input-box'), content: z.string(), exercise: inputExerciseSchema })
const dropdownSectionSchema = z.strictObject({ ...baseFields, type: z.literal('dropdown-select'), content: z.string(), exercise: dropdownExerciseSchema })
const factoringSectionSchema = z.strictObject({
  ...baseFields,
  type: z.literal('factoring-practice'),
  content: z.string(),
  problemType: z.enum(['gcf', 'gcf-identify', 'difference-of-squares', 'simple-trinomials', 'complex-trinomials', 'mixed']),
})
const miniBossSectionSchema = z.strictObject({
  ...baseFields,
  type: z.literal('mini-boss'),
  content: z.string(),
  miniBossConfig: z.object({
    bossName: z.string(),
    questionSequence: z.array(z.string()).min(1),
    questionBankModule: z.string(),
    aiAccuracy: z.number(),
    aiResponseTime: z.number(),
  }),
})
const referenceAngleSectionSchema = z.strictObject({ ...baseFields, type: z.literal('reference-angle-quiz'), content: z.string() })

/** Every lesson section. Discriminated on `type`. */
export const lessonSectionSchema = z.discriminatedUnion('type', [
  textSectionSchema,
  figureSectionSchema,
  multipleChoiceSectionSchema,
  quizSectionSchema,
  mcqSectionSchema,
  inputBoxesSectionSchema,
  inputBoxSectionSchema,
  dropdownSectionSchema,
  factoringSectionSchema,
  miniBossSectionSchema,
  referenceAngleSectionSchema,
])
export type LessonSection = z.infer<typeof lessonSectionSchema>

/** A lesson part file's data: `{ topicSlug, sections }`. */
export const lessonPartSchema = z.object({
  topicSlug: z.string().min(1),
  sections: z.array(lessonSectionSchema).min(1),
})

/** Problems with one section ([] = valid), as `path: message` strings. */
export function sectionProblems(section: unknown): string[] {
  const r = lessonSectionSchema.safeParse(section)
  if (r.success) return []
  return r.error.issues.map((i) => `${i.path.join('.') || '(section)'}: ${i.message}`)
}
