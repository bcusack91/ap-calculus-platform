/**
 * The server's clock for a signed-in player's turn at an async challenge.
 *
 * AsyncChallenge has no start-time column, so the time is kept in the answers
 * column of the side that is still playing (it is overwritten by the real
 * answers on submit, and no reader looks at it before then):
 *   challengerAnswers = { startedAt }            while CHALLENGER_PLAYING
 *   recipientAnswers  = { starts: { [userId] } } until someone completes it
 * An open link can be started by several people, hence one time per user.
 * Times are ms since epoch. Pure; the route does the locking.
 */

/** Most starters remembered on one open link (the oldest are dropped). */
export const MAX_STARTS = 200

const num = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) ? v : null)

export function challengerStart(stored: unknown): number | null {
  return stored && typeof stored === 'object' && !Array.isArray(stored) ? num((stored as { startedAt?: unknown }).startedAt) : null
}

function startsOf(stored: unknown): Record<string, number> {
  const raw = stored && typeof stored === 'object' && !Array.isArray(stored) ? (stored as { starts?: unknown }).starts : null
  if (!raw || typeof raw !== 'object') return {}
  return Object.fromEntries(Object.entries(raw).filter((e): e is [string, number] => num(e[1]) !== null))
}

export function recipientStart(stored: unknown, userId: string): number | null {
  const starts = startsOf(stored)
  return Object.hasOwn(starts, userId) ? starts[userId] : null
}

export function withRecipientStart(stored: unknown, userId: string, nowMs: number): { starts: Record<string, number> } {
  const kept = Object.entries(startsOf(stored))
    .filter(([id]) => id !== userId)
    .sort((a, b) => b[1] - a[1])
    .slice(0, MAX_STARTS - 1)
  return { starts: Object.fromEntries([...kept, [userId, nowMs]]) }
}

/**
 * Seconds left for a turn that started at `startedAtMs`. A turn whose time ran
 * out while the page was closed gets a full countdown again so the student can
 * still play, but it is credited with the whole limit (creditedTime), so it
 * never wins a tie on speed.
 */
export function secondsLeft(startedAtMs: number, nowMs: number, timeLimitSec: number): number {
  const left = timeLimitSec - Math.floor(Math.max(0, nowMs - startedAtMs) / 1000)
  return left > 0 ? left : timeLimitSec
}
