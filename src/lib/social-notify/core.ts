/**
 * Social notifications (plan E7): someone challenged you, someone finished
 * your challenge, a guest played your link, a friend passed your weekly score.
 *
 * Rules (pure, tested in core.test.ts):
 *  - In-app always (the bell), email only when allowed:
 *      never under-13 (self-reported birthYear), never demo or bot accounts,
 *      never an address on the master opt-out (EmailSubscriber.unsubscribed),
 *      and never without an email address.
 *  - Email rate limit: at most MAX_SOCIAL_EMAILS_PER_DAY per user per rolling
 *    24 h, and one email per (kind, ref) ever (the SocialNotification unique key).
 *  - Names in every message are public names (alias or first name), never a
 *    last name; a guest is "Guest".
 */
import { isUnder13 } from '@/lib/display-name'

export const MAX_SOCIAL_EMAILS_PER_DAY = 3
export const FRIEND_WINDOW_DAYS = 120

export type SocialKind =
  | 'challenge-received'
  | 'challenge-completed'
  | 'guest-played'
  | 'friend-passed'
  | 'season-reward'
  // W19 squad challenges (src/lib/squad-challenges): a squadmate posted one; someone played yours.
  | 'squad-challenge'
  | 'squad-challenge-result'

export interface EmailEligibilityInput {
  email: string | null | undefined
  birthYear: number | null | undefined
  isDemo?: boolean | null
  isBot?: boolean | null
  unsubscribed: boolean
}

export type EmailBlock = 'no-email' | 'under-13' | 'demo-or-bot' | 'unsubscribed' | 'rate-limited' | null

/** Why an email may not be sent (null = it may). */
export function emailBlockReason(u: EmailEligibilityInput, sentInLastDay: number, now: Date = new Date()): EmailBlock {
  if (!u.email || !u.email.includes('@')) return 'no-email'
  if (isUnder13(u.birthYear, now)) return 'under-13'
  if (u.isDemo || u.isBot) return 'demo-or-bot'
  if (u.unsubscribed) return 'unsubscribed'
  if (sentInLastDay >= MAX_SOCIAL_EMAILS_PER_DAY) return 'rate-limited'
  return null
}

/** ISO week key 'YYYY-Www' (UTC) used as the refId for weekly nudges. */
export function isoWeekKey(d: Date): string {
  const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()))
  const day = t.getUTCDay() || 7
  t.setUTCDate(t.getUTCDate() + 4 - day)
  const yearStart = new Date(Date.UTC(t.getUTCFullYear(), 0, 1))
  const week = Math.ceil(((t.getTime() - yearStart.getTime()) / 86400000 + 1) / 7)
  return `${t.getUTCFullYear()}-W${String(week).padStart(2, '0')}`
}

export interface WeeklyScore {
  userId: string
  points: number
}

/**
 * Who should be told "a friend passed your weekly score": for each user with
 * at least one point this week, the friend with the highest score ABOVE
 * theirs (ties do not count as passing). One nudge per user.
 */
export function friendPassedNudges(
  scores: Map<string, number>,
  friends: Map<string, Set<string>>,
): Array<{ userId: string; friendId: string; mine: number; theirs: number }> {
  const out: Array<{ userId: string; friendId: string; mine: number; theirs: number }> = []
  for (const [userId, mine] of scores) {
    if (mine <= 0) continue
    let best: { friendId: string; theirs: number } | null = null
    for (const friendId of friends.get(userId) ?? []) {
      if (friendId === userId) continue
      const theirs = scores.get(friendId) ?? 0
      if (theirs > mine && (!best || theirs > best.theirs)) best = { friendId, theirs }
    }
    if (best) out.push({ userId, mine, ...best })
  }
  return out
}

/** Add an undirected friendship to the map. */
export function addFriendPair(friends: Map<string, Set<string>>, a: string, b: string) {
  if (!a || !b || a === b) return
  if (!friends.has(a)) friends.set(a, new Set())
  if (!friends.has(b)) friends.set(b, new Set())
  friends.get(a)!.add(b)
  friends.get(b)!.add(a)
}

// ── Message copy (no em dashes; public names only) ─────────────────────────

export interface EmailCopy {
  subject: string
  heading: string
  body: string
  cta: string
  path: string
}

export function challengeReceivedCopy(fromName: string, subject: string, challengeId: string): EmailCopy {
  return {
    subject: `${fromName} challenged you on Study Mondo`,
    heading: `${fromName} sent you a challenge`,
    body: `${fromName} answered 10 ${subject} questions. Answer the same 10 and see who scores higher. The challenge stays open for 7 days.`,
    cta: 'Play the challenge',
    path: `/competitive/async/${challengeId}`,
  }
}

export function challengeCompletedCopy(
  opponentName: string,
  subject: string,
  challengeId: string,
  outcome: 'win' | 'loss' | 'tie',
  mine: number,
  theirs: number,
): EmailCopy {
  const line =
    outcome === 'win'
      ? `You won ${mine}–${theirs}.`
      : outcome === 'loss'
        ? `${opponentName} won ${theirs}–${mine}. Want a rematch?`
        : `It's a tie at ${mine}–${theirs}.`
  return {
    subject: `${opponentName} finished your ${subject} challenge`,
    heading: `${opponentName} played your challenge`,
    body: line,
    cta: 'See the results',
    path: `/competitive/async/${challengeId}`,
  }
}

export function friendPassedCopy(friendName: string, mine: number, theirs: number): EmailCopy {
  return {
    subject: `${friendName} passed your score this week`,
    heading: `${friendName} is ahead of you this week`,
    body: `${friendName} has ${theirs} league points this week and you have ${mine}. The week ends Sunday night, so there is still time to win it back.`,
    cta: 'Play a match',
    path: '/competitive',
  }
}
