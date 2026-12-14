/**
 * Squad challenges (plan E5, W19): pure rules, unit-tested in core.test.ts.
 *
 * A squad member posts a challenge: they pick a course and topic, play 10
 * questions first, and then every squad member can play the SAME set once
 * within 7 days. The squad page shows a ranked board with the poster's score
 * as the bar to beat.
 *
 *  - UNRATED: nothing here touches src/lib/rating (practice for ratings).
 *  - Members only. No guests, no public link.
 *  - Names: studentPublicName via squadMemberName (alias or first name;
 *    under-13 shows "Student" to everyone else). The viewer's own row is
 *    marked isYou and labelled "You".
 *  - Scoring and time clamping reuse the async-challenge rules
 *    (src/lib/guest-challenge/core.ts).
 */
import type { QuestionRow } from '@/lib/study-tracking'
import type { EmailCopy } from '@/lib/social-notify/core'
import { recipientOutcome, type ScoredAnswer } from '@/lib/guest-challenge/core'
import type { PublicNameFields } from '@/lib/display-name'
import { squadMemberName } from '@/lib/squads/names'

export const SQUAD_CHALLENGE_QUESTIONS = 10
/** How long the challenge stays open after the poster finishes. */
export const SQUAD_CHALLENGE_OPEN_DAYS = 7
/** The poster's window to play their own round before the post lapses. */
export const SQUAD_CHALLENGE_POSTER_WINDOW_MS = 2 * 60 * 60 * 1000
/** Network slack after a player's clock runs out. */
export const SQUAD_CHALLENGE_SUBMIT_GRACE_MS = 60 * 1000
/** Live (waiting or open) challenges one squad can have at once. */
export const SQUAD_CHALLENGE_MAX_LIVE_PER_SQUAD = 3
/** Challenges one student can post per rolling 24 hours (all squads). */
export const SQUAD_CHALLENGE_POSTS_PER_DAY = 5
/** Closed challenges stay listed on the squad page this long. */
export const SQUAD_CHALLENGE_LIST_DAYS = 14

const DAY_MS = 86_400_000

export type RuleResult = { ok: true } | { ok: false; code: string; reason: string }
const ok: RuleResult = { ok: true }
const no = (code: string, reason: string): RuleResult => ({ ok: false, code, reason })

// ── Phase ───────────────────────────────────────────────────────────────────

export interface ChallengeTiming {
  posterId: string
  openedAt: Date | null
  expiresAt: Date
}

/**
 * pending: the poster has not finished their round yet (only they can play);
 * open: the squad can play; closed: expired (or the poster never finished).
 */
export type ChallengePhase = 'pending' | 'open' | 'closed'

export function challengePhase(c: Pick<ChallengeTiming, 'openedAt' | 'expiresAt'>, now: Date): ChallengePhase {
  if (now.getTime() >= c.expiresAt.getTime()) return 'closed'
  return c.openedAt ? 'open' : 'pending'
}

/** When a newly posted challenge lapses if the poster never plays. */
export function pendingExpiry(createdAt: Date): Date {
  return new Date(createdAt.getTime() + SQUAD_CHALLENGE_POSTER_WINDOW_MS)
}

/** When an opened challenge closes. */
export function openExpiry(openedAt: Date): Date {
  return new Date(openedAt.getTime() + SQUAD_CHALLENGE_OPEN_DAYS * DAY_MS)
}

// ── Plays ───────────────────────────────────────────────────────────────────

export interface PlayTiming {
  startedAt: Date
  finishedAt: Date | null
}

export type PlayStatus = 'finished' | 'playing' | 'timed-out'

/** The last moment a started play may still be submitted. */
export function playDeadline(play: Pick<PlayTiming, 'startedAt'>, timeLimitSec: number): Date {
  return new Date(play.startedAt.getTime() + Math.max(0, timeLimitSec) * 1000 + SQUAD_CHALLENGE_SUBMIT_GRACE_MS)
}

export function playStatus(play: PlayTiming, timeLimitSec: number, now: Date): PlayStatus {
  if (play.finishedAt) return 'finished'
  return now.getTime() > playDeadline(play, timeLimitSec).getTime() ? 'timed-out' : 'playing'
}

/** Seconds left on a started play's clock (never negative). */
export function remainingSeconds(play: Pick<PlayTiming, 'startedAt'>, timeLimitSec: number, now: Date): number {
  const elapsed = Math.max(0, now.getTime() - play.startedAt.getTime()) / 1000
  return Math.max(0, Math.floor(timeLimitSec - elapsed))
}

// ── Permissions ─────────────────────────────────────────────────────────────

export function canPostChallenge(input: {
  isMember: boolean
  liveInSquad: number
  posterLiveInSquad: number
  postsLastDay: number
}): RuleResult {
  if (!input.isMember) return no('NOT_FOUND', 'Squad not found.')
  if (input.posterLiveInSquad > 0) {
    return no('ALREADY_POSTED', 'You already have a challenge running in this squad. Let it finish first.')
  }
  if (input.liveInSquad >= SQUAD_CHALLENGE_MAX_LIVE_PER_SQUAD) {
    return no('SQUAD_BUSY', `This squad already has ${SQUAD_CHALLENGE_MAX_LIVE_PER_SQUAD} challenges running. Play those first.`)
  }
  if (input.postsLastDay >= SQUAD_CHALLENGE_POSTS_PER_DAY) {
    return no('POST_LIMIT', "That's a lot of challenges for one day. Try again tomorrow.")
  }
  return ok
}

export type StartDecision =
  | { ok: true; resume: boolean }
  | { ok: false; code: string; reason: string }

/** Whether `userId` may start (or resume) their one play of a challenge. */
export function canStartPlay(input: {
  isMember: boolean
  userId: string
  challenge: ChallengeTiming
  timeLimitSec: number
  existing: PlayTiming | null
  now: Date
}): StartDecision {
  const { challenge, existing, now } = input
  if (!input.isMember) return { ok: false, code: 'NOT_FOUND', reason: 'Challenge not found.' }
  if (existing) {
    const status = playStatus(existing, input.timeLimitSec, now)
    if (status === 'finished') return { ok: false, code: 'ALREADY_PLAYED', reason: "You've already played this challenge." }
    if (status === 'timed-out') return { ok: false, code: 'TIMED_OUT', reason: 'Your time on this challenge ran out.' }
    // A started play can be resumed (same clock) even if the challenge closed meanwhile.
    return { ok: true, resume: true }
  }
  const phase = challengePhase(challenge, now)
  if (phase === 'closed') return { ok: false, code: 'EXPIRED', reason: 'This challenge has closed.' }
  if (phase === 'pending' && input.userId !== challenge.posterId) {
    return { ok: false, code: 'NOT_OPEN', reason: 'The challenge opens once the poster finishes their round.' }
  }
  return { ok: true, resume: false }
}

/** Whether a started play may be submitted now. */
export function canSubmitPlay(input: {
  isMember: boolean
  play: PlayTiming | null
  timeLimitSec: number
  now: Date
}): RuleResult {
  if (!input.isMember) return no('NOT_FOUND', 'Challenge not found.')
  if (!input.play) return no('NOT_STARTED', 'Start the challenge first.')
  const status = playStatus(input.play, input.timeLimitSec, input.now)
  if (status === 'finished') return no('ALREADY_PLAYED', "You've already played this challenge.")
  if (status === 'timed-out') return no('TIMED_OUT', 'Your time on this challenge ran out.')
  return ok
}

// ── Board ───────────────────────────────────────────────────────────────────

export interface BoardPlayInput {
  userId: string
  user: PublicNameFields | null
  startedAt: Date
  finishedAt: Date | null
  score: number | null
  timeMs: number | null
}

export interface BoardRow {
  /** 1-based; ties (same score and time) share a rank. null = not finished. */
  rank: number | null
  /** "You" for the viewer; otherwise studentPublicName (never a last name). */
  name: string
  isYou: boolean
  isPoster: boolean
  status: PlayStatus
  score: number | null
  timeMs: number | null
  /** Finished and beat the poster's bar (higher score, or same score and faster). */
  beatBar: boolean
}

export interface ChallengeBar {
  name: string
  score: number
  timeMs: number | null
}

/** The poster's finished result, or null before they finish. */
export function challengeBar(
  posterId: string,
  plays: readonly BoardPlayInput[],
  viewerId: string,
): ChallengeBar | null {
  const p = plays.find((x) => x.userId === posterId)
  if (!p || !p.finishedAt || p.score == null) return null
  return { name: posterId === viewerId ? 'You' : squadMemberName(p.user), score: p.score, timeMs: p.timeMs }
}

function compareFinished(a: BoardPlayInput, b: BoardPlayInput): number {
  const sa = a.score ?? 0
  const sb = b.score ?? 0
  if (sa !== sb) return sb - sa
  const ta = a.timeMs ?? Number.POSITIVE_INFINITY
  const tb = b.timeMs ?? Number.POSITIVE_INFINITY
  if (ta !== tb) return ta < tb ? -1 : 1
  const fa = a.finishedAt?.getTime() ?? 0
  const fb = b.finishedAt?.getTime() ?? 0
  if (fa !== fb) return fa - fb
  return a.userId.localeCompare(b.userId)
}

/**
 * The challenge board: finished plays ranked by score (high first), then time
 * (fast first); then plays in progress; then plays that ran out of time.
 * Only CURRENT members appear (someone who left or was removed drops off).
 */
export function buildBoard(input: {
  plays: readonly BoardPlayInput[]
  posterId: string
  viewerId: string
  memberIds: ReadonlySet<string>
  timeLimitSec: number
  now: Date
}): BoardRow[] {
  const { posterId, viewerId, now, timeLimitSec } = input
  const bar = challengeBar(posterId, input.plays, viewerId)
  const visible = input.plays.filter((p) => input.memberIds.has(p.userId))
  const withStatus = visible.map((p) => ({ p, status: playStatus(p, timeLimitSec, now) }))
  const finished = withStatus.filter((x) => x.status === 'finished').sort((a, b) => compareFinished(a.p, b.p))
  const playing = withStatus.filter((x) => x.status === 'playing').sort((a, b) => a.p.startedAt.getTime() - b.p.startedAt.getTime())
  const timedOut = withStatus.filter((x) => x.status === 'timed-out').sort((a, b) => a.p.startedAt.getTime() - b.p.startedAt.getTime())

  const row = (p: BoardPlayInput, status: PlayStatus, rank: number | null): BoardRow => {
    const finishedRow = status === 'finished' && p.score != null
    return {
      rank,
      name: p.userId === viewerId ? 'You' : squadMemberName(p.user),
      isYou: p.userId === viewerId,
      isPoster: p.userId === posterId,
      status,
      score: finishedRow ? p.score : null,
      timeMs: finishedRow ? p.timeMs : null,
      beatBar:
        finishedRow &&
        p.userId !== posterId &&
        !!bar &&
        recipientOutcome({ score: p.score!, timeMs: p.timeMs }, { score: bar.score, timeMs: bar.timeMs }) === 'win',
    }
  }

  const out: BoardRow[] = []
  finished.forEach(({ p }, i) => {
    const prev = i > 0 ? finished[i - 1].p : null
    const tied = prev && (prev.score ?? 0) === (p.score ?? 0) && (prev.timeMs ?? null) === (p.timeMs ?? null)
    const rank = tied ? out[i - 1].rank : i + 1
    out.push(row(p, 'finished', rank))
  })
  for (const { p } of playing) out.push(row(p, 'playing', null))
  for (const { p } of timedOut) out.push(row(p, 'timed-out', null))
  return out
}

// ── Study tracking ──────────────────────────────────────────────────────────

interface StoredQuestionLite {
  topicSlug?: unknown
}

/**
 * QuestionActivity rows for a finished play, so the answers count toward the
 * squad's weekly QUESTIONS goal exactly like any other practice (W4 reads
 * QuestionActivity). Source COMPETITIVE; no questionKey, so these rows never
 * feed the AI Rival's fit.
 */
export function activityRows(
  questions: readonly StoredQuestionLite[],
  scored: readonly ScoredAnswer[],
  topicSlug: string,
  courseSlug: string,
): QuestionRow[] {
  const multi = topicSlug.startsWith('multi:')
  return scored.map((a) => {
    const q = questions[a.questionIndex]
    const own = typeof q?.topicSlug === 'string' && q.topicSlug ? q.topicSlug : null
    return {
      source: 'COMPETITIVE' as const,
      topicSlug: own ?? (multi ? '' : topicSlug),
      ...(courseSlug ? { courseSlug } : {}),
      answered: 1,
      correct: a.correct ? 1 : 0,
      durationMs: typeof a.timeMs === 'number' ? a.timeMs : null,
    }
  })
}

// ── Notification copy (no em dashes; public names only) ─────────────────────

export function squadChallengePath(squadId: string, challengeId: string): string {
  return `/squads/${squadId}/challenges/${challengeId}`
}

export function squadChallengePostedCopy(input: {
  fromName: string
  squadName: string
  subject: string
  squadId: string
  challengeId: string
  score: number
  total: number
}): EmailCopy {
  return {
    subject: `${input.fromName} challenged your squad on Study Mondo`,
    heading: `New challenge in ${input.squadName}`,
    body: `${input.fromName} scored ${input.score} out of ${input.total} on ${input.subject}. Answer the same ${input.total} questions and try to beat it. The challenge stays open for ${SQUAD_CHALLENGE_OPEN_DAYS} days, and it does not change your rating.`,
    cta: 'Play the challenge',
    path: squadChallengePath(input.squadId, input.challengeId),
  }
}
