/**
 * Playable challenge links (plan E1, owner decision 6): a signed-out friend
 * plays the challenger's same 10 questions as a guest, sees "You beat Maya
 * 8–6", and signing up saves the result into their new account.
 *
 * Privacy: nothing personal is collected from a guest. The browser holds a
 * random key in an httpOnly cookie (GUEST_CHALLENGE_COOKIE); the server stores
 * only its SHA-256 hash next to the play's score and answers. The guest shows
 * as "Guest" to the challenger until they sign up with an approved name.
 *
 * Pure and client-safe (no imports). Key generation and hashing live in
 * keys.ts (node:crypto, server only).
 */

export const GUEST_CHALLENGE_COOKIE = 'sm_guest_challenge'
/** Cookie lifetime: long enough to play now and sign up later this month. */
export const GUEST_COOKIE_MAX_AGE = 60 * 60 * 24 * 30
/** A finished guest play can be claimed for this long after it ends. */
export const GUEST_CLAIM_WINDOW_MS = 30 * 24 * 60 * 60 * 1000
/** Guest plays one IP may START per hour (a school shares one IP: be generous). */
export const GUEST_PLAYS_PER_IP_PER_HOUR = 30
/** Guest plays one challenge link accepts in total (stops scripted spam). */
export const MAX_GUEST_PLAYS_PER_CHALLENGE = 200
/** The display name every guest has until they sign up. */
export const GUEST_NAME = 'Guest'

/** True for a value that looks like a key newGuestKey made. */
export function isWellFormedGuestKey(key: unknown): key is string {
  return typeof key === 'string' && /^[A-Za-z0-9_-]{40,64}$/.test(key)
}

/** localStorage key for the guest's result on one challenge (display only). */
export const guestResultStorageKey = (challengeId: string) => `sm-guest-challenge:${challengeId}`

export interface StoredQuestion {
  answerIndex?: number
  correctAnswer?: number
}

export interface SubmittedAnswer {
  questionIndex: number
  answerIndex: number
  timeMs?: number
}

export interface ScoredAnswer extends SubmittedAnswer {
  correct: boolean
}

/**
 * Score answers against the stored question set exactly as the async route
 * does: one answer per question index (the first one counts), indices out of
 * range are dropped.
 */
export function scoreAnswers(questions: StoredQuestion[], answers: unknown): { score: number; scored: ScoredAnswer[] } {
  if (!Array.isArray(answers)) return { score: 0, scored: [] }
  const seen = new Set<number>()
  const scored: ScoredAnswer[] = []
  let score = 0
  for (const raw of answers) {
    if (!raw || typeof raw !== 'object') continue
    const a = raw as Record<string, unknown>
    const qi = Number(a.questionIndex)
    const ai = Number(a.answerIndex)
    if (!Number.isInteger(qi) || qi < 0 || qi >= questions.length || seen.has(qi)) continue
    if (!Number.isInteger(ai)) continue
    seen.add(qi)
    const q = questions[qi]
    const correctIdx = q?.answerIndex ?? q?.correctAnswer ?? -1
    const correct = ai === correctIdx
    if (correct) score++
    const timeMs = Number(a.timeMs)
    scored.push({ questionIndex: qi, answerIndex: ai, ...(Number.isFinite(timeMs) && timeMs >= 0 ? { timeMs: Math.round(timeMs) } : {}), correct })
  }
  return { score, scored }
}

/** Network time on either side of a turn that a player is not charged for. */
export const TIME_SLACK_MS = 3000

/**
 * The time a player (guest or signed in) is credited with: the browser's
 * figure, held to within a few seconds of what really passed on the server
 * since the turn started, and never more than the clock. Equal scores are
 * decided on time, so a browser cannot claim to have finished in an instant.
 */
export function clampGuestTime(reportedMs: unknown, startedAt: Date, now: Date, timeLimitSec: number): number {
  const limit = Math.max(0, timeLimitSec) * 1000
  const passed = Math.max(0, now.getTime() - startedAt.getTime())
  const elapsed = passed + 2000
  const floor = Math.max(0, passed - TIME_SLACK_MS)
  const reported = Number(reportedMs)
  const base = Number.isFinite(reported) && reported > 0 ? reported : elapsed
  return Math.round(Math.min(Math.max(floor, Math.min(base, elapsed)), limit))
}

export type Outcome = 'win' | 'loss' | 'tie'

/**
 * The async challenge rule: higher score wins; on equal scores the faster
 * player wins; equal score and time is a tie. From the RECIPIENT's side.
 */
export function recipientOutcome(
  recipient: { score: number; timeMs: number | null },
  challenger: { score: number; timeMs: number | null },
): Outcome {
  if (recipient.score > challenger.score) return 'win'
  if (recipient.score < challenger.score) return 'loss'
  const rt = recipient.timeMs ?? Infinity
  const ct = challenger.timeMs ?? Infinity
  if (rt < ct) return 'win'
  if (ct < rt) return 'loss'
  return 'tie'
}

/** The winnerId the AsyncChallenge row stores for a recipient outcome. */
export function winnerIdFor(outcome: Outcome, recipientId: string, challengerId: string): string | null {
  return outcome === 'win' ? recipientId : outcome === 'loss' ? challengerId : null
}

/** The headline a guest sees: "You beat Maya 8–6". Score order is yours first. */
export function guestResultHeadline(outcome: Outcome, challengerName: string, mine: number, theirs: number): string {
  const score = `${mine}–${theirs}`
  if (outcome === 'win') return `You beat ${challengerName} ${score}`
  if (outcome === 'loss') return `${challengerName} beat you ${theirs}–${mine}`
  return `You tied ${challengerName} ${score}`
}

/**
 * Whether a finished guest play can still be claimed into an account.
 * Plays by the challenger themself are not claimable (they are discarded).
 */
export function isClaimable(
  play: { finishedAt: Date | null; claimedAt: Date | null; score: number | null },
  now: Date,
): boolean {
  if (!play.finishedAt || play.claimedAt || play.score == null) return false
  return now.getTime() - play.finishedAt.getTime() <= GUEST_CLAIM_WINDOW_MS
}

/** How the claim attaches the result. */
export type ClaimTarget = 'complete-original' | 'copy' | 'discard'

/**
 * Where a guest's result goes when they sign up:
 *  - their own challenge (they were the challenger) → discard;
 *  - still waiting, and open or reserved for them → complete the original;
 *  - otherwise (someone else answered the link first, or it was reserved for
 *    another player, or has since expired) → a completed copy that is theirs.
 */
export function claimTarget(
  challenge: { challengerId: string; recipientId: string | null; status: string },
  userId: string,
): ClaimTarget {
  if (challenge.challengerId === userId) return 'discard'
  const waiting = challenge.status === 'WAITING_FOR_OPPONENT'
  if (waiting && (challenge.recipientId === null || challenge.recipientId === userId)) return 'complete-original'
  return 'copy'
}
