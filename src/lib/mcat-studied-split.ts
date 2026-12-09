/**
 * "On topics you've studied" split for MCAT diagnostics (Dec 2026).
 *
 * A diagnostic samples the whole MCAT, so a student who has cleared 15 of
 * ~100 topics sees only a handful of questions on them and the total barely
 * moves. This splits the science questions into those on topics the student
 * had cleared (exit quiz passed) BEFORE the diagnostic and those not yet
 * studied, so progress on studied material is visible.
 *
 * Each question resolves to ONE curriculum topic through the generated tag
 * file (scripts/mcat-diagnostic-tags/build.ts): multiple-choice questions are
 * keyed by their stem, passage questions by passage id + position. CARS,
 * figure-reading and feedback-loop items are reasoning skills, not lesson
 * content, so they are not counted. Pure (no database access); the loader is
 * src/lib/mcat-studied-split-server.ts.
 */
import { createHash } from 'crypto'
import tags from '@/data/mcat-practice/diagnostic-topic-tags.json'
import { TOPIC_CLEAR_PERCENT } from '@/lib/mastery'
import { MCAT_PART_SPLITS, MCAT_SPLIT_TOPICS, partSplitAdds } from '@/lib/mcat-topic-split'

const TAGS = tags as Record<string, string>

export type Tally = { correct: number; total: number }

export type StudiedSplit = {
  /** Science questions on topics cleared before the diagnostic. */
  studied: Tally
  /** Science questions on topics not yet cleared. */
  notStudied: Tally
  /** CARS, data-reading and untagged questions (not in either group). */
  notCounted: number
  /** Topics cleared before the diagnostic. */
  topicsCleared: number
}

export type SplitQuestion = {
  id?: string
  question?: string
  domain?: string
  family?: string
  correctAnswer?: number
}

/** Families that test reading a figure or a feedback diagram, not a lesson topic. */
const SKILL_FAMILIES = new Set(['figure-analysis', 'feedback-loop-reasoning', 'cars-passage-reasoning'])

const norm = (s: string) => s.replace(/\s+/g, ' ').trim().toLowerCase()

/** Tag-file key for a multiple-choice question (its normalized stem). */
export function stemTagKey(question: string): string {
  return 's:' + createHash('sha1').update(norm(question)).digest('hex').slice(0, 16)
}

/** Tag-file key for an authored passage question, from its diagnostic id. */
export function passageTagKey(id: string): string | null {
  const m = /-authored-(.+)-q(\d+)$/.exec(id)
  return m ? `p:${m[1]}#${m[2]}` : null
}

/** CARS, figure-reading and feedback-loop items: reasoning skills, not one lesson topic. */
export function isSkillQuestion(q: SplitQuestion): boolean {
  return q.domain === 'cars' || (!!q.family && SKILL_FAMILIES.has(q.family))
}

/** The curriculum topic a diagnostic question tests, or null when it is not counted. */
export function diagnosticQuestionTopic(q: SplitQuestion): string | null {
  if (isSkillQuestion(q)) return null
  const pKey = q.id ? passageTagKey(q.id) : null
  const tag = pKey ? TAGS[pKey] : q.question ? TAGS[stemTagKey(q.question)] : undefined
  return tag && tag !== 'none' ? tag : null
}

export type ClearAttempt = { topicSlug: string; score: number; totalQuestions: number; completedAt: Date }

function isClearing(a: { score: number; totalQuestions: number }): boolean {
  return a.totalQuestions > 0 && (a.score / a.totalQuestions) * 100 >= TOPIC_CLEAR_PERCENT
}

/**
 * Topics the student had cleared before `at`. A pass on a retired pre-split
 * slug credits every successor (owner ruling, mcat-topic-split.ts). A part
 * split's new topic counts when the student cleared the original topic in
 * time and the split script carried their MASTERED progress over
 * (`masteredSlugs`); without that copy, the new half was never studied.
 */
export function studiedTopicsAt(attempts: ClearAttempt[], at: Date, masteredSlugs: Iterable<string> = []): Set<string> {
  const out = new Set<string>()
  for (const a of attempts) {
    if (a.completedAt.getTime() >= at.getTime() || !isClearing(a)) continue
    out.add(a.topicSlug)
    for (const s of MCAT_SPLIT_TOPICS[a.topicSlug] ?? []) out.add(s)
  }
  const mastered = new Set(masteredSlugs)
  for (const split of MCAT_PART_SPLITS) {
    if (!out.has(split.keep)) continue
    for (const add of partSplitAdds(split)) if (mastered.has(add)) out.add(add)
  }
  return out
}

/** Grade each counted question and sort it by whether its topic was studied. */
export function computeStudiedSplit(
  questions: SplitQuestion[],
  answers: (number | null | undefined)[],
  studied: Set<string>,
): StudiedSplit {
  const split: StudiedSplit = { studied: { correct: 0, total: 0 }, notStudied: { correct: 0, total: 0 }, notCounted: 0, topicsCleared: studied.size }
  questions.forEach((q, i) => {
    const topic = diagnosticQuestionTopic(q)
    if (!topic) {
      split.notCounted++
      return
    }
    const bucket = studied.has(topic) ? split.studied : split.notStudied
    bucket.total++
    const a = answers[i]
    if (typeof a === 'number' && a === q.correctAnswer) bucket.correct++
  })
  return split
}

/** Per question: true = topic studied, false = not yet studied, null = not counted (CARS, figure items, untagged). */
export function studiedFlags(questions: SplitQuestion[], studied: Set<string>): (boolean | null)[] {
  return questions.map((q) => {
    const topic = diagnosticQuestionTopic(q)
    return topic ? studied.has(topic) : null
  })
}

/** The stored review (questions + answers) of an MCAT diagnostic's results JSON, if any. */
export function reviewOf(results: unknown): { questions: SplitQuestion[]; answers: (number | null)[] } | null {
  const r = results && typeof results === 'object' ? (results as { review?: unknown }).review : null
  if (!r || typeof r !== 'object') return null
  const { questions, answers } = r as { questions?: unknown; answers?: unknown }
  if (!Array.isArray(questions) || !Array.isArray(answers)) return null
  return { questions: questions as SplitQuestion[], answers: answers as (number | null)[] }
}

/** True for the categories MCAT diagnostics are saved under. */
export function isMcatDiagnosticCategory(category: string): boolean {
  return category.startsWith('mcat-full-diagnostic')
}
