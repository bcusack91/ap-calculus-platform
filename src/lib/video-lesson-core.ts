import { z } from 'zod'
import { shuffleOptions } from '@/lib/shuffle-options'
import { isClipWatched, mergeRanges, type WatchRange } from '@/lib/video-watch'
import { gradeNumeric } from '@/lib/numeric-answer'

/**
 * Video lessons: shapes, validation and the rules shared by the student
 * player, the progress/answer routes and the authoring tools. Client-safe.
 *
 * A lesson is an ordered list of steps; each step is one clip plus 0–3
 * checkpoint questions. A clip is either a whole short video or ONE SECTION of
 * a longer one (the website cut of a YouTube video): then its tags carry
 * `video-N` (which video it came from), `section-<id>` and a role,
 * `role-teach` | `role-problem` | `role-solution`. A problem clip ends on
 * "pause and try it" and carries a NUMERIC question whose parts the student
 * types answers to; the solution clip(s) that follow ARE the explanation, so a
 * student is excused from the solution of every part answered right (see
 * solutionExcused).
 *
 * Questions come in two kinds: multiple choice (the lesson-exercise shape;
 * `kind` omitted or 'choice') and numeric entry (`kind: 'numeric'`, 1–4 parts).
 * LOW-yield steps and questions are hidden unless the student opted in
 * (User.lessonIncludeLowYield), exactly like the text lessons.
 */

/** Clips per lesson. 160 since 2026-11-28: AP Physics 2 Electric Fields & Potential reuses 16 MCAT videos (~135 sections). */
export const MAX_STEPS = 160
export const MAX_QUESTIONS_PER_STEP = 3

/**
 * An optional picture above the question (a circuit, a graph): the lesson
 * figure shape (src/lib/lesson-figure.ts), drawn with the same renderer, so
 * the SVG is injected only after isSafeSvg and follows light/dark mode.
 */
export const questionFigureSchema = z.object({
  svg: z.string().trim().min(1).max(60_000),
  alt: z.string().trim().min(10).max(1000),
  caption: z.string().trim().max(500).optional(),
  size: z.enum(['sm', 'md', 'lg']).optional(),
})
export type QuestionFigure = z.infer<typeof questionFigureSchema>

export const choiceQuestionSchema = z.object({
  kind: z.literal('choice').optional(),
  figure: questionFigureSchema.optional(),
  question: z.string().trim().min(1).max(2000),
  options: z.array(z.string().trim().min(1).max(500)).length(4),
  correctAnswer: z.number().int().min(0).max(3),
  explanation: z.string().trim().min(1).max(3000),
  yield: z.literal('LOW').optional(),
})
export type ChoiceQuestion = z.infer<typeof choiceQuestionSchema>

export const numericPartSchema = z.object({
  /** "a", "b" … as the problem labels them. */
  label: z.string().trim().min(1).max(8),
  prompt: z.string().trim().min(1).max(500),
  answer: z.number().finite(),
  /** Relative tolerance (default 5%). */
  tolerance: z.number().min(0).max(0.5).optional(),
  unit: z.string().trim().max(40).optional(),
  /** How the key is shown after a miss, e.g. "1.6 × 10⁻² C". */
  expected: z.string().trim().min(1).max(80),
})
export type NumericPart = z.infer<typeof numericPartSchema>

export const numericQuestionSchema = z.object({
  kind: z.literal('numeric'),
  figure: questionFigureSchema.optional(),
  /** The problem as asked (shown above the entry boxes). */
  question: z.string().trim().min(1).max(2000),
  parts: z.array(numericPartSchema).min(1).max(4),
  explanation: z.string().trim().min(1).max(3000),
  yield: z.literal('LOW').optional(),
})
export type NumericQuestion = z.infer<typeof numericQuestionSchema>

export const checkpointQuestionSchema = z.union([choiceQuestionSchema, numericQuestionSchema])
export type CheckpointQuestion = z.infer<typeof checkpointQuestionSchema>

export function isNumericQuestion(q: CheckpointQuestion): q is NumericQuestion {
  return (q as NumericQuestion).kind === 'numeric'
}

export const stepDraftSchema = z.object({
  clipId: z.string().min(1).max(64),
  yield: z.literal('LOW').nullable().optional(),
  questions: z.array(checkpointQuestionSchema).max(MAX_QUESTIONS_PER_STEP),
})
export type StepDraft = z.infer<typeof stepDraftSchema>

export const lessonDraftSchema = z.object({
  title: z.string().trim().min(1).max(200),
  steps: z.array(stepDraftSchema).min(1).max(MAX_STEPS),
})
export type LessonDraft = z.infer<typeof lessonDraftSchema>

// ── Clip roles (from VideoClip.tags) ──────────────────────────────────────

export type StepRole = 'teach' | 'problem' | 'solution'
export type StepMeta = { role: StepRole; video: number | null; section: string | null; lesson: string | null }

/** What a clip's tags say about it: `role-<r>`, `video-<n>`, `section-<id>`, `lesson-<key>`. */
export function stepMeta(tags: readonly string[] | undefined): StepMeta {
  let role: StepRole = 'teach'
  let video: number | null = null
  let section: string | null = null
  let lesson: string | null = null
  for (const t of tags ?? []) {
    if (t === 'role-problem' || t === 'role-solution' || t === 'role-teach') role = t.slice(5) as StepRole
    else if (/^video-\d+$/.test(t)) video = Number(t.slice(6))
    else if (t.startsWith('section-')) section = t.slice(8)
    else if (t.startsWith('lesson-')) lesson = t.slice(7)
  }
  return { role, video, section, lesson }
}

// ── Review flashcards (before a video's "Remember" section) ───────────────

/**
 * Every source video ends on a recap section ("Remember", "Remember: the
 * method", …; section id `NN-recap`). Before it, the student is offered an
 * run through that video's flashcards (its equations and key facts), so the
 * recap questions, which span several sections, come after a chance to
 * memorize. The run is REQUIRED before the recap can be watched (owner,
 * 2026-11-13): finishing it sets `cardsDone` on the recap clip's progress, and
 * the progress route banks no watch time for the recap until then. A recap
 * already started before this rule existed is left alone, so nobody is sent
 * back. The cards are lesson data, not SRS cards. They live in src/data/video-lesson-flashcards/<key>.ts,
 * one deck per source video, and every lesson spec must supply them
 * (scripts/video-lessons/sync-lesson.ts refuses a video without a deck).
 */
export type ReviewCard = { front: string; back: string }

/** A video's review-card deck as stored on Flashcard.videoDeck: "<lesson key>:<video>". */
export function videoDeckKey(lessonKey: string, video: number): string {
  return `${lessonKey}:${video}`
}

export function isRecapSection(section: string | null | undefined): boolean {
  return !!section && /(^|-)recap$/.test(section)
}

/** Looks up one source video's deck: (lesson key, video number) → cards. */
export type ReviewCardLookup = (lessonKey: string, video: number) => readonly ReviewCard[] | undefined

// ── Modules (pages of a section lesson) ───────────────────────────────────

/**
 * What students see these pages called. The topics are already named
 * "Circuits Part 1…4", so the pages inside one are MODULES (owner, Nov 2026:
 * "Part 2 of Part 1" was confusing). Code and the ?part=N address keep "part".
 */
export const PART_NOUN = 'Module'

/**
 * A lesson cut from YouTube videos is shown a PART at a time, one page per
 * pair of source videos: a concept video and its worked-examples video (the
 * YouTube format), so videos 1–2 are part 1, 3–4 part 2, and so on. A lesson
 * of whole clips (no `video-N` tags) is a single part. Parts are display
 * only: progress, completion and credit stay per lesson.
 */
export const VIDEOS_PER_PART = 2

export type LessonPart = {
  /** Steps [start, end) of the full visible list. */
  start: number
  end: number
  /** Source video numbers in this part, in order. */
  videos: number[]
}

export function partOfVideo(video: number | null): number {
  return video === null ? 0 : Math.ceil(video / VIDEOS_PER_PART)
}

/** Consecutive runs of steps in the same part (steps are already in order). */
export function lessonParts(videos: readonly (number | null)[]): LessonPart[] {
  const out: (LessonPart & { key: number })[] = []
  videos.forEach((v, i) => {
    const key = partOfVideo(v)
    let cur = out[out.length - 1]
    if (!cur || cur.key !== key) {
      cur = { key, start: i, end: i, videos: [] }
      out.push(cur)
    }
    cur.end = i + 1
    if (v !== null && !cur.videos.includes(v)) cur.videos.push(v)
  })
  return out.map(({ start, end, videos: vs }) => ({ start, end, videos: vs }))
}

/** A part's short name from its concept video's title: "Current: Charge on the Move" → "Current". */
export function partTitle(firstVideoTitle: string | null | undefined, position: number): string {
  const t = (firstVideoTitle ?? '').split(':')[0].trim()
  return t || `Part ${position}`
}

/** Which part (0-based) holds step i of the full list. */
export function partIndexOf(parts: readonly LessonPart[], i: number): number {
  const k = parts.findIndex((p) => i >= p.start && i < p.end)
  return k === -1 ? 0 : k
}

/** A step as stored (VideoLessonStep) joined with its clip. */
export type StoredStep = {
  order: number
  clipId: string
  yield: string | null
  questions: unknown
  clip: { title: string; provider: string; providerId: string; durationSec: number; tags?: string[] }
}

/** Per-clip progress (VideoLessonProgress.steps[clipId]). */
/**
 * `exempt`: the question was added to a section this student had already
 * finished, and the owner waived it (scripts/video-lessons/exempt-recap-questions.ts).
 * It counts as settled and is left out of the checkpoint score.
 */
/**
 * `parts` (numeric): each part right or not on the LATEST attempt;
 * `firstParts`: the same on the first attempt, written once a second attempt
 * replaces `parts` (it decides which solution sections the student is excused from).
 */
export type AnsweredRecord = { correct: boolean; at: string; attempts?: number; parts?: boolean[]; firstParts?: boolean[]; exempt?: boolean }
export type ClipProgress = {
  /** When the clip's review flashcards were finished (recap sections with a deck). */
  cardsDone?: string
  ranges?: WatchRange[]
  answered?: Record<string, AnsweredRecord>
}
export type ProgressSteps = Record<string, ClipProgress>

export function parseQuestions(raw: unknown): CheckpointQuestion[] {
  const parsed = z.array(checkpointQuestionSchema).safeParse(raw)
  return parsed.success ? parsed.data : []
}

export function parseProgressSteps(raw: unknown): ProgressSteps {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {}
  return raw as ProgressSteps
}

/** Deterministic option order for a choice question (same on page and in grading). */
export function shuffledQuestion(q: ChoiceQuestion): { options: string[]; correctIndex: number } {
  return shuffleOptions(q.options, q.correctAnswer, q.question)
}

/** Grade every part of a numeric question against what the student typed. */
export function gradeNumericQuestion(q: NumericQuestion, values: readonly string[]): { correct: boolean; parts: boolean[] } {
  const parts = q.parts.map((p, i) => gradeNumeric(values[i] ?? '', p.answer, p.tolerance).correct)
  return { correct: parts.every(Boolean), parts }
}

/**
 * A question is settled once it needs no further attempt: answered right, or
 * (choice) missed twice, when the key and explanation were shown, or
 * (numeric) answered at all, since the solution clip follows a miss.
 */
export function questionSettled(q: CheckpointQuestion, a: AnsweredRecord | undefined): boolean {
  if (!a) return false
  if (a.correct || a.exempt) return true
  return isNumericQuestion(q) || (a.attempts ?? 1) >= 2
}

/** A visible step for one student: hidden LOW steps dropped, hidden LOW questions dropped (index kept). */
export type VisibleStep = StoredStep & { meta: StepMeta; visibleQuestions: { index: number; q: CheckpointQuestion }[] }

export function visibleSteps(steps: readonly StoredStep[], includeLowYield: boolean): VisibleStep[] {
  return [...steps]
    .sort((a, b) => a.order - b.order)
    .filter((s) => includeLowYield || s.yield !== 'LOW')
    .map((s) => ({
      ...s,
      meta: stepMeta(s.clip.tags),
      visibleQuestions: parseQuestions(s.questions)
        .map((q, index) => ({ index, q }))
        .filter(({ q }) => includeLowYield || q.yield !== 'LOW'),
    }))
}

// ── Worked-example solutions: which sections a student is excused from ────

/**
 * A worked example's solution is either ONE section (the whole solution) or
 * one section per lettered part (`03-ex1-solution-a`, `-b`, …; owner,
 * 2026-11-21). The part a section explains comes from its id: "b", or null
 * for a whole solution.
 */
export function solutionPartOf(section: string | null | undefined): string | null {
  const m = /-solution-([a-z])$/.exec(section ?? '')
  return m ? m[1] : null
}

/** Which parts of a numeric checkpoint were right on the FIRST try; null = not answered yet. */
export function firstTryParts(a: AnsweredRecord | undefined, partCount: number): boolean[] | null {
  if (!a) return null
  if (a.firstParts?.length === partCount) return a.firstParts
  const once = (a.attempts ?? 1) === 1
  if (once && a.parts?.length === partCount) return a.parts
  // No per-part record of the first try: all right only when the whole question was.
  return Array(partCount).fill(once && !!a.correct)
}

/**
 * The parts a multiple-choice question on a problem section asks about, from
 * its lead: "Example 2, parts (c) and (d). …" → ['c', 'd'];
 * "Example 2, the direction in (b), and part (d). …" → ['b', 'd']. None
 * ("Example 1, directions. …"): the question bears on every part.
 */
export function choicePartLetters(question: string): string[] {
  const lead = question.split('. ')[0]
  if (!/^Example \d/.test(lead)) return []
  return [...lead.matchAll(/\(([a-z])\)/g)].map((m) => m[1])
}

/** One checkpoint of a problem section: the parts it covers ('*' = all) and which were right on the first try (null = not answered yet). */
export type ProblemResult = { numeric: boolean; labels: readonly string[]; right: readonly boolean[] | null }

/** A problem-section checkpoint's result for solutionExcused; `firstTry` is per part (numeric) or one flag (choice). */
export function problemResult(
  q: { kind: 'numeric'; parts: readonly { label: string }[] } | { kind?: 'choice'; question: string },
  firstTry: readonly boolean[] | boolean | null,
): ProblemResult {
  if (q.kind === 'numeric') return { numeric: true, labels: q.parts.map((p) => p.label), right: Array.isArray(firstTry) ? firstTry : null }
  const letters = choicePartLetters(q.question)
  const labels = letters.length > 0 ? letters : ['*']
  return { numeric: false, labels, right: firstTry === null ? null : labels.map(() => firstTry === true) }
}

/**
 * A solution section is EXCUSED (counts as done without being watched) when
 * every part it explains was answered right on the first try: a whole
 * solution needs every checkpoint right, a part's section only the
 * checkpoints on that part (owner, 2026-11-28: miss only part (b) and you
 * watch only part (b)'s solution). A multiple-choice question naming no part
 * counts for every part; a part letter nothing asks about is treated as the
 * whole solution. A problem with no typed (numeric) answers excuses nothing.
 */
export function solutionExcused(part: string | null, results: readonly ProblemResult[]): boolean {
  if (!results.some((r) => r.numeric)) return false
  const all = results.flatMap((r) => r.labels.map((label, k) => ({ label, right: !!r.right?.[k] })))
  const asked = part !== null && all.some((p) => p.label === part)
  return (asked ? all.filter((p) => p.label === part || p.label === '*') : all).every((p) => p.right)
}

/** The problem step a solution step belongs to (back over the example's other part sections), or -1. */
export function problemStepOf(roles: readonly StepRole[], i: number): number {
  if (roles[i] !== 'solution') return -1
  let j = i - 1
  while (j >= 0 && roles[j] === 'solution') j--
  return j >= 0 && roles[j] === 'problem' ? j : -1
}

/** Steps [i, end) of the solution that starts at step i (its part sections, in order). */
export function solutionRunFrom(roles: readonly StepRole[], i: number): number {
  let j = i
  while (j < roles.length && roles[j] === 'solution') j++
  return j
}

/** Step i is a solution section the student is excused from (see solutionExcused). */
export function solutionSkippable(steps: readonly VisibleStep[], i: number, progress: ProgressSteps): boolean {
  const k = problemStepOf(steps.map((s) => s.meta.role), i)
  if (k === -1) return false
  const prob = steps[k]
  const answered = progress[prob.clipId]?.answered ?? {}
  const results = prob.visibleQuestions.map(({ index, q }) => {
    const a = answered[String(index)]
    return isNumericQuestion(q)
      ? problemResult(q, firstTryParts(a, q.parts.length))
      : problemResult(q, a ? !!a.correct && (a.attempts ?? 1) === 1 : null)
  })
  return solutionExcused(solutionPartOf(steps[i].meta.section), results)
}

export function stepDone(steps: readonly VisibleStep[], i: number, progress: ProgressSteps): { watched: boolean; answered: boolean } {
  const step = steps[i]
  const p = progress[step.clipId] ?? {}
  const watched = isClipWatched(p.ranges ?? [], step.clip.durationSec) || solutionSkippable(steps, i, progress)
  const answered = step.visibleQuestions.every(({ index, q }) => questionSettled(q, p.answered?.[String(index)]))
  return { watched, answered }
}

/** Every visible step watched (or skippable) and every visible checkpoint settled. */
export function isLessonComplete(steps: readonly VisibleStep[], progress: ProgressSteps): boolean {
  return steps.length > 0 && steps.every((_, i) => {
    const d = stepDone(steps, i, progress)
    return d.watched && d.answered
  })
}

/** The first step not yet finished (or the last one when all are done). */
export function resumeIndex(steps: readonly VisibleStep[], progress: ProgressSteps): number {
  const i = steps.findIndex((_, k) => {
    const d = stepDone(steps, k, progress)
    return !(d.watched && d.answered)
  })
  return i === -1 ? Math.max(steps.length - 1, 0) : i
}

/** Checkpoint score over visible questions: answered correctly on the FIRST attempt. */
export function checkpointScore(steps: readonly VisibleStep[], progress: ProgressSteps): { correct: number; total: number } {
  let correct = 0
  let total = 0
  for (const s of steps) {
    for (const { index } of s.visibleQuestions) {
      const a = progress[s.clipId]?.answered?.[String(index)]
      if (a?.exempt && !a.correct) continue
      total++
      if (a?.correct && (a.attempts ?? 1) === 1) correct++
    }
  }
  return { correct, total }
}

/** Merge one clip's saved ranges (used by the progress route). */
export function mergeClipRanges(prev: ClipProgress | undefined, add: readonly unknown[], durationSec: number): WatchRange[] {
  return mergeRanges([...(prev?.ranges ?? []), ...add], durationSec)
}

/** What a student's page receives for one question: no answer keys. */
export type StudentQuestion =
  | { index: number; kind: 'choice'; question: string; figure?: QuestionFigure; options: string[]; lowYield: boolean }
  | { index: number; kind: 'numeric'; question: string; figure?: QuestionFigure; parts: { label: string; prompt: string; unit: string | null }[]; lowYield: boolean }

/** What a student's page receives for one step: no answer keys. */
export type StudentStep = {
  clipId: string
  title: string
  provider: string
  providerId: string
  durationSec: number
  lowYield: boolean
  role: StepRole
  /** On a solution section cut per part: the part it explains ("b"); absent for a whole solution. */
  solutionPart?: string
  /** Which source video this section came from (1-based), with its title. */
  video: number | null
  videoTitle: string | null
  questions: StudentQuestion[]
  /** On a recap section: the video's flashcards, offered before it. */
  reviewCards?: ReviewCard[]
}

export function studentSteps(
  steps: readonly VisibleStep[],
  videoTitles: Readonly<Record<number, string>> = {},
  reviewCards?: ReviewCardLookup,
): StudentStep[] {
  return steps.map((s) => ({
    clipId: s.clipId,
    title: s.clip.title,
    provider: s.clip.provider,
    providerId: s.clip.providerId,
    durationSec: s.clip.durationSec,
    lowYield: s.yield === 'LOW',
    role: s.meta.role,
    ...(s.meta.role === 'solution' && solutionPartOf(s.meta.section) ? { solutionPart: solutionPartOf(s.meta.section)! } : {}),
    video: s.meta.video,
    videoTitle: s.meta.video !== null ? videoTitles[s.meta.video] ?? null : null,
    ...recapCards(s.meta, reviewCards),
    questions: s.visibleQuestions.map(({ index, q }) =>
      isNumericQuestion(q)
        ? { index, kind: 'numeric' as const, question: q.question, ...(q.figure ? { figure: q.figure } : {}), parts: q.parts.map((p) => ({ label: p.label, prompt: p.prompt, unit: p.unit ?? null })), lowYield: q.yield === 'LOW' }
        : { index, kind: 'choice' as const, question: q.question, ...(q.figure ? { figure: q.figure } : {}), options: shuffledQuestion(q).options, lowYield: q.yield === 'LOW' },
    ),
  }))
}

/** Every review card of a lesson, in video order, each front once: the deck offered before the exit quiz. */
export function lessonReviewCards(steps: readonly VisibleStep[], lookup: ReviewCardLookup): ReviewCard[] {
  const seenVideos = new Set<string>()
  const seenFronts = new Set<string>()
  const out: ReviewCard[] = []
  for (const s of steps) {
    if (s.meta.lesson === null || s.meta.video === null) continue
    const key = `${s.meta.lesson}:${s.meta.video}`
    if (seenVideos.has(key)) continue
    seenVideos.add(key)
    for (const c of lookup(s.meta.lesson, s.meta.video) ?? []) {
      if (seenFronts.has(c.front)) continue
      seenFronts.add(c.front)
      out.push({ front: c.front, back: c.back })
    }
  }
  return out
}

function recapCards(meta: StepMeta, lookup: ReviewCardLookup | undefined): { reviewCards?: ReviewCard[] } {
  if (!lookup || meta.lesson === null || meta.video === null || !isRecapSection(meta.section)) return {}
  const cards = lookup(meta.lesson, meta.video)
  return cards && cards.length > 0 ? { reviewCards: cards.map((c) => ({ front: c.front, back: c.back })) } : {}
}

// ── The same "done" rule on what the page holds (no answer keys) ──────────

/**
 * stepDone for a StudentStep: watched (or an excused solution section) and
 * every checkpoint settled. The guest player (one free module without an
 * account, src/lib/video-lesson-guest.ts) keeps its progress in the browser,
 * so it works out the resume point and "module finished" from this.
 */
export function studentStepDone(steps: readonly StudentStep[], i: number, progress: ProgressSteps): boolean {
  const step = steps[i]
  if (!step) return false
  const record = (s: StudentStep, q: StudentQuestion) => progress[s.clipId]?.answered?.[String(q.index)]
  const answered = step.questions.every((q) => {
    const a = record(step, q)
    return !!a && (a.correct || !!a.exempt || q.kind === 'numeric' || (a.attempts ?? 1) >= 2)
  })
  if (!answered) return false
  if (isClipWatched(progress[step.clipId]?.ranges ?? [], step.durationSec)) return true
  const k = problemStepOf(steps.map((s) => s.role), i)
  if (k === -1) return false
  const prob = steps[k]
  const results = prob.questions.map((q) => {
    const a = record(prob, q)
    return q.kind === 'numeric'
      ? problemResult(q, firstTryParts(a, q.parts.length))
      : problemResult(q, a ? !!a.correct && (a.attempts ?? 1) === 1 : null)
  })
  return solutionExcused(step.solutionPart ?? null, results)
}

/** Every step done (a module's page is finished). */
export function studentStepsComplete(steps: readonly StudentStep[], progress: ProgressSteps): boolean {
  return steps.length > 0 && steps.every((_, i) => studentStepDone(steps, i, progress))
}

/** The first step not yet done (the last one when all are). */
export function studentResumeIndex(steps: readonly StudentStep[], progress: ProgressSteps): number {
  const i = steps.findIndex((_, k) => !studentStepDone(steps, k, progress))
  return i === -1 ? Math.max(steps.length - 1, 0) : i
}

