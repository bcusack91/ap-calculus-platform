/**
 * Weekly leagues (plan E3). PURE rules; the DB side is leagues-server.ts.
 *
 * - One league per ladder per week, split into groups of about 30 in five
 *   divisions (Bronze → Diamond). Weeks run Monday 00:00 UTC to Monday.
 * - Points come only from RATED results on that ladder (practice play, repeat
 *   opponents at 0%, win-trading and the daily cap earn nothing).
 * - The Monday cron closes last week's groups of five or more: the top 20%
 *   who won a match move up a division, the bottom 20% move down (never below
 *   Bronze or above Diamond). Smaller groups stay where they are.
 * - New players place in their first week from their ladder rating.
 * - Bots, hidden, demo and under-13 accounts are never placed (the caller
 *   checks isPubliclyRankable).
 */
import { TIER_CEILINGS, type LadderTier } from '@/lib/ladders'

export const LEAGUE_GROUP_SIZE = 30
export const PROMOTE_SHARE = 0.2
export const RELEGATE_SHARE = 0.2
/**
 * Smaller groups change nobody's division: alone in a group, one loss was
 * enough to be promoted every week (owner decision, 2026-12-16).
 */
export const MIN_GROUP_FOR_MOVES = 5

export const DIVISIONS = ['BRONZE', 'SILVER', 'GOLD', 'PLATINUM', 'DIAMOND'] as const
export type Division = (typeof DIVISIONS)[number]
export type Outcome = 'PROMOTED' | 'STAYED' | 'RELEGATED'

export const DIVISION_LABELS: Record<Division, string> = {
  BRONZE: 'Bronze',
  SILVER: 'Silver',
  GOLD: 'Gold',
  PLATINUM: 'Platinum',
  DIAMOND: 'Diamond',
}

export const WIN_POINTS = 10
export const TIE_POINTS = 5
export const LOSS_POINTS = 2

/** Monday 00:00 UTC of the week containing `d`. */
export function weekStartUTC(d: Date): Date {
  const day = d.getUTCDay() // 0 = Sunday
  const back = (day + 6) % 7
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - back))
}

export function previousWeekStart(d: Date): Date {
  const ws = weekStartUTC(d)
  return new Date(ws.getTime() - 7 * 24 * 60 * 60 * 1000)
}

/** League points for one result. Unrated results earn nothing. */
export function leaguePoints(won: boolean | null, rated: boolean, weight: number): number {
  if (!rated || weight <= 0) return 0
  const base = won === null ? TIE_POINTS : won ? WIN_POINTS : LOSS_POINTS
  return Math.max(0, Math.round(base * Math.min(1, weight)))
}

/** First-week placement from the ladder rating, relative to the tier ceiling. Diamond is earned, never placed. */
export function placementDivision(rating: number, tier: LadderTier): Division {
  const ceiling = TIER_CEILINGS[tier]
  if (rating < 1000) return 'BRONZE'
  const f = (rating - 1000) / Math.max(1, ceiling - 1000)
  if (f < 0.25) return 'SILVER'
  if (f < 0.6) return 'GOLD'
  return 'PLATINUM'
}

export function shiftDivision(d: Division, outcome: Outcome | null | undefined): Division {
  const i = DIVISIONS.indexOf(d)
  if (outcome === 'PROMOTED') return DIVISIONS[Math.min(DIVISIONS.length - 1, i + 1)]
  if (outcome === 'RELEGATED') return DIVISIONS[Math.max(0, i - 1)]
  return d
}

/**
 * Division for a player's next week on a ladder: last week's division moved by
 * its outcome; with no previous week on this ladder, placement by rating.
 */
export function nextWeekDivision(
  last: { division: Division; outcome: Outcome | null } | null,
  rating: number,
  tier: LadderTier,
): Division {
  if (last) return shiftDivision(last.division, last.outcome)
  return placementDivision(rating, tier)
}

export interface GroupSlot {
  groupNumber: number
  members: number
}

/** Join the lowest-numbered group with room, else open the next group. */
export function chooseGroup(groups: GroupSlot[]): number {
  const sorted = [...groups].sort((a, b) => a.groupNumber - b.groupNumber)
  const open = sorted.find((g) => g.members < LEAGUE_GROUP_SIZE)
  if (open) return open.groupNumber
  return sorted.length === 0 ? 1 : sorted[sorted.length - 1].groupNumber + 1
}

export interface StandingRow {
  userId: string
  points: number
  wins: number
  joinedAt: Date
}

/** Order a group's standings: points, then wins, then who joined first. */
export function sortStandings<T extends StandingRow>(rows: T[]): T[] {
  return [...rows].sort(
    (a, b) => b.points - a.points || b.wins - a.wins || a.joinedAt.getTime() - b.joinedAt.getTime(),
  )
}

/** Final ranks and outcomes for a closed group. */
export function closeGroup<T extends StandingRow>(rows: T[], division: Division): Array<T & { finalRank: number; outcome: Outcome }> {
  const sorted = sortStandings(rows)
  const n = sorted.length
  const canPromote = division !== 'DIAMOND' && n >= MIN_GROUP_FOR_MOVES
  const canRelegate = division !== 'BRONZE' && n >= MIN_GROUP_FOR_MOVES
  const promoteN = canPromote ? Math.floor(n * PROMOTE_SHARE) : 0
  const relegateN = canRelegate ? Math.floor(n * RELEGATE_SHARE) : 0
  return sorted.map((r, i) => {
    let outcome: Outcome = 'STAYED'
    // Only players who won a match can move up.
    if (i < promoteN && r.wins > 0) outcome = 'PROMOTED'
    else if (i >= n - relegateN) outcome = 'RELEGATED'
    return { ...r, finalRank: i + 1, outcome }
  })
}
