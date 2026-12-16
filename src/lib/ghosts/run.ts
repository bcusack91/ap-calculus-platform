/**
 * Ghost runs (plan E10): a real student's recorded answers in a finished
 * match, replayed later against another student on the same course ladder.
 * PURE: building a run from a match's stored answers, choosing which run a
 * student faces, the replay script and the visible label.
 *
 * Who can be a ghost: real students only. Bots, demo-class students and
 * anyone under 13 (at the time of the run, or now) never are. Hidden
 * (opted-out / owner) accounts may be, but never by name or avatar:
 * "A student's run".
 * Who a student never faces: their own runs, any run they have already faced
 * (GhostFaced), a run from a match they were in, and a run on questions they
 * have just answered, so a ghost can't be farmed.
 */
import { expectedScore } from '@/lib/rating/core'
import {
  clampGap,
  SCRIPTED_FEEDBACK_MS,
  type ScriptedAnswer,
  type StoredAnswer,
} from '@/lib/ghosts/scripted'

/** Wait in the live queue before the fallback (plan: "wait about 20 s"). */
export const GHOST_FALLBACK_AFTER_MS = 20_000
/** Ghost rating ≈ student − 35 → expected student win ≈ 55%. */
export const GHOST_RATING_GAP = 35
/** Rating windows around the target, widened in turn when nothing fits. */
export const GHOST_WINDOWS = [75, 150, 250] as const
/** Speed Race scripts are this long at most (extended past the recorded run). */
export const MAX_SPEED_RACE_SCRIPT = 80
/**
 * A run needs this many recorded answers to be replayed. A Speed Race script
 * repeats the recording, so one lucky answer would become a ghost that never misses.
 */
export const MIN_GHOST_ANSWERS = 5
/** How far back a student's own answers count as "just seen". */
export const SEEN_QUESTIONS_DAYS = 14
/**
 * A run is skipped when this share of its questions are ones the student has
 * just answered. A few repeats happen in any match from the same bank; the
 * same question set reached through another student's run is far above this.
 */
export const MAX_SEEN_SHARE = 0.25

/** Share (0..1) of `keys` the student has recently answered. */
export function seenShare(keys: readonly string[], seen: ReadonlySet<string>): number {
  const distinct = [...new Set(keys.filter(Boolean))]
  if (distinct.length === 0) return 0
  return distinct.filter((k) => seen.has(k)).length / distinct.length
}

/** Modes that can be replayed (never CHAOS or team battles). */
export const GHOST_MODES = ['SPEED_RACE', 'ACCURACY_CHALLENGE'] as const

export function isGhostMode(mode: string | null | undefined): boolean {
  return mode === 'SPEED_RACE' || mode === 'ACCURACY_CHALLENGE'
}

/** One answer of a recorded run, as stored in GhostRun.answers. */
export interface RunAnswer {
  /** Question index in the source match. */
  q: number
  /** Correct? */
  c: boolean
  /** Ms since the runner's previous answer (or match start); null when unknown (older matches). */
  ms: number | null
  /** Item difficulty label. */
  t: 'easy' | 'medium' | 'hard'
  /** Expected solve seconds stamped on the question (bot-pacing). */
  e: number | null
}

interface QuestionLike {
  difficulty?: unknown
  expectedSeconds?: unknown
}

function tierOf(q: QuestionLike | undefined): RunAnswer['t'] {
  return q?.difficulty === 'easy' || q?.difficulty === 'hard' ? q.difficulty : 'medium'
}

/**
 * A player's stored answers → run answers. `ms` comes from the server-side
 * `at` stamps (match/[id]/answer); a run is replayable only when every answer
 * has one.
 */
export function buildRunAnswers(
  answers: StoredAnswer[],
  questions: QuestionLike[],
  startedAtMs: number,
): { answers: RunAnswer[]; replayable: boolean } {
  let prev = startedAtMs
  let replayable = answers.length > 0
  const out: RunAnswer[] = answers.map((a) => {
    const q = questions[a.questionIndex]
    let ms: number | null = null
    if (typeof a.at === 'number' && Number.isFinite(a.at)) {
      ms = Math.max(0, Math.round(a.at - prev))
      prev = a.at
    } else {
      replayable = false
    }
    const e = typeof q?.expectedSeconds === 'number' && Number.isFinite(q.expectedSeconds) ? q.expectedSeconds : null
    return { q: a.questionIndex, c: !!a.correct, ms, t: tierOf(q), e }
  })
  return { answers: out, replayable }
}

/**
 * The replay script for a ghost. The recorded answers play back exactly; a
 * Speed Race run that stopped short (its original opponent won first) keeps
 * going in the same rhythm by cycling the runner's own recorded answers, so
 * the ghost never just stops. An Accuracy Challenge run plays only what was
 * recorded.
 */
export function ghostScript(run: RunAnswer[], gameMode: string): ScriptedAnswer[] {
  const recorded = run.filter((a) => typeof a.ms === 'number').map((a) => ({ c: a.c, ms: clampGap(a.ms as number) }))
  if (recorded.length < MIN_GHOST_ANSWERS) return []
  if (gameMode === 'ACCURACY_CHALLENGE') return recorded
  const out = [...recorded]
  // The first gap includes page load; cycle the later gaps (feedback included).
  const loop = recorded.length > 1 ? recorded.slice(1) : recorded
  let i = 0
  while (out.length < MAX_SPEED_RACE_SCRIPT) {
    out.push(loop[i % loop.length])
    i++
  }
  return out
}

/** The fields a candidate run needs for selection. */
export interface GhostCandidate {
  id: string
  userId: string
  ladder: string
  gameMode: string
  topicSlug: string
  ladderRatingAtRun: number
  under13: boolean
  replayable: boolean
  createdAt: Date
}

export interface PickGhostInput {
  studentId: string
  studentRating: number
  ladder: string
  gameMode: string
  /** Runs this student has already faced. */
  faced: ReadonlySet<string>
  /** Topic the student queued: runs on it are preferred. */
  topicSlug?: string | null
  /** Other topics the student may see (completed lessons). Null = any topic on the ladder. */
  allowedTopics?: ReadonlySet<string> | null
  rng?: () => number
}

/** True when a candidate may be replayed for this student at all. */
export function ghostEligible(c: GhostCandidate, input: PickGhostInput): boolean {
  if (c.userId === input.studentId) return false
  if (c.under13) return false
  if (!c.replayable) return false
  if (input.faced.has(c.id)) return false
  if (c.ladder !== input.ladder) return false
  if (c.gameMode !== input.gameMode) return false
  if (input.allowedTopics && c.topicSlug !== input.topicSlug && !input.allowedTopics.has(c.topicSlug)) return false
  return true
}

/**
 * Pick the run whose rating puts the student's expected win near 55% (about
 * 35 below their ladder rating), widening ±75 → ±150 → ±250. Within the first
 * window that has any run: same topic first, then closest rating, with a
 * random pick among the few closest so repeat queues meet different runners.
 */
export function pickGhost(candidates: GhostCandidate[], input: PickGhostInput): GhostCandidate | null {
  const rng = input.rng ?? Math.random
  const target = input.studentRating - GHOST_RATING_GAP
  const eligible = candidates.filter((c) => ghostEligible(c, input))
  for (const w of GHOST_WINDOWS) {
    const inWindow = eligible.filter((c) => Math.abs(c.ladderRatingAtRun - target) <= w)
    if (inWindow.length === 0) continue
    const sameTopic = input.topicSlug ? inWindow.filter((c) => c.topicSlug === input.topicSlug) : []
    const pool = (sameTopic.length > 0 ? sameTopic : inWindow).sort(
      (a, b) => Math.abs(a.ladderRatingAtRun - target) - Math.abs(b.ladderRatingAtRun - target) || b.createdAt.getTime() - a.createdAt.getTime(),
    )
    const top = pool.slice(0, 3)
    return top[Math.min(top.length - 1, Math.floor(rng() * top.length))]
  }
  return null
}

/** The student's expected win chance against a run (Elo, same as ratings use). */
export function expectedWinVsGhost(studentRating: number, ghostRating: number): number {
  return expectedScore(studentRating, ghostRating)
}

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

/**
 * "Maya's run · Tuesday". `publicName` must already be the peer-safe name
 * (studentPublicName: approved alias, else first name; never a last name).
 */
export function ghostLabel(publicName: string, recordedAt: Date): string {
  const name = publicName.trim()
  const owner = !name || name === 'Student' ? "A student's" : `${name}${/s$/i.test(name) ? "'" : "'s"}`
  return `${owner} run · ${WEEKDAYS[recordedAt.getUTCDay()]}`
}

/** Think time (seconds) from a recorded gap: the page's feedback pause is not thinking. */
export function thinkSecondsFromGap(ms: number): number {
  return Math.max(0.5, (ms - SCRIPTED_FEEDBACK_MS) / 1000)
}
