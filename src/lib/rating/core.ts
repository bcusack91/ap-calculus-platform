/**
 * Ladder rating rules (plan E12). PURE: no Prisma, no clock reads except the
 * `now` passed in. The DB service (settle-server.ts) and the history replay
 * (scripts/overhaul/backfill-ladders.ts) both call computeRatedOutcome, so
 * live play and the backfill follow exactly the same rules.
 *
 * Layers, in order:
 *  1. Practice play: if either player's highest ESTABLISHED tier (a ladder
 *     with 5+ rated matches) is 2+ tiers above this ladder, the match is
 *     unrated for BOTH (shown up front at match creation).
 *  2. Win-trading: 7+ decided results between the same pair in 7 days with
 *     near-perfect alternation of winners → unrated for both going forward.
 *  3. Repeat opponent: the Nth rated result against the same opponent within
 *     24 h counts 100% → 50% → 25% → 0%.
 *  4. Daily cap: at most 25 rated results per player per ladder per UTC day.
 *  5. Elo on the LADDER rating, with gains shrunk at the tier ceiling:
 *     below the ceiling ×1, from the ceiling to ceiling+100 ×0.25, beyond
 *     that 0. Losses are never shrunk, so an over-ceiling rating drifts down.
 */
import { TIER_CEILINGS, TIER_WEIGHTS, type LadderDef, type LadderTier } from '@/lib/ladders'

export const ESTABLISHED_MATCHES = 5
export const DAILY_RATED_CAP = 25
export const REPEAT_WINDOW_MS = 24 * 60 * 60 * 1000
export const REPEAT_WEIGHTS = [1, 0.5, 0.25, 0] as const
export const WIN_TRADE_WINDOW_MS = 7 * 24 * 60 * 60 * 1000
/** "More than 6" results in the window. */
export const WIN_TRADE_MIN_RESULTS = 7
/** Share of consecutive results where the winner switched. Random even pairs rarely reach this. */
export const WIN_TRADE_ALTERNATION = 0.85
export const PRACTICE_PLAY_TIER_GAP = 2
/** Above the ceiling, gains are multiplied by this… */
export const ABOVE_CEILING_FACTOR = 0.25
/** …until the rating is this far above the ceiling, where gains stop. */
export const CEILING_BAND = 100
/** Open-queue age guard (years, from birthYear). */
export const MAX_OPEN_QUEUE_AGE_GAP = 3
export const START_RATING = 1000

export type UnratedReason = 'practice-play' | 'win-trading' | 'repeat-opponent' | 'daily-cap' | 'ceiling' | 'unranked-mode' | 'open-link' | 'no-answers'

export interface LadderStanding {
  ladder: string
  tier: LadderTier
  rating: number
  matches: number
}

export interface PlayerRatingState {
  userId: string
  /** Ladder rating before this match. */
  rating: number
  /** Rated matches already played on this ladder. */
  ladderMatches: number
  /** Rated results already counted today (same UTC day) on this ladder. */
  ratedToday: number
  /** Highest tier among the player's ESTABLISHED ladders (0 = none). */
  highestEstablishedTier: number
}

/** A past result between the same two players (any ladder), for the guards. */
export interface PairResult {
  at: Date
  /** null = tie */
  winnerId: string | null
  /** The result moved ratings (weight > 0). */
  rated: boolean
}

export interface PlayerOutcome {
  userId: string
  before: number
  after: number
  delta: number
  /** Counted as a rated result (daily cap, repeat discount, ledger). */
  rated: boolean
  weight: number
  reason: UnratedReason | null
  won: boolean | null
}

export interface RatedOutcome {
  a: PlayerOutcome
  b: PlayerOutcome
  /** A reason that applied to the whole match (both players). */
  matchReason: UnratedReason | null
}

// ── Elo ────────────────────────────────────────────────────────────────────

/** K-factor from LADDER experience (same bands the old overall Elo used). */
export function kFactor(rating: number, ladderMatches: number): number {
  if (ladderMatches < 10) return 40
  if (ladderMatches < 30) return 32
  if (rating >= 2000) return 16
  return 24
}

export function expectedScore(rating: number, opponentRating: number): number {
  return 1 / (1 + Math.pow(10, (opponentRating - rating) / 400))
}

/** Multiplier on a POSITIVE change at this rating for this tier. */
export function ceilingMultiplier(rating: number, tier: LadderTier): number {
  const ceiling = TIER_CEILINGS[tier]
  if (rating < ceiling) return 1
  if (rating < ceiling + CEILING_BAND) return ABOVE_CEILING_FACTOR
  return 0
}

/** A fresh ladder starts at the player's rating, never above the tier ceiling. */
export function startingLadderRating(seedRating: number | null | undefined, tier: LadderTier): number {
  const seed = typeof seedRating === 'number' && Number.isFinite(seedRating) ? Math.round(seedRating) : START_RATING
  return Math.min(seed, TIER_CEILINGS[tier])
}

// ── Guards ─────────────────────────────────────────────────────────────────

export function highestEstablishedTier(standings: Array<Pick<LadderStanding, 'tier' | 'matches'>>): number {
  let best = 0
  for (const s of standings) if (s.matches >= ESTABLISHED_MATCHES && s.tier > best) best = s.tier
  return best
}

/** True when this ladder is "practice play" for a player with that established tier. */
export function isPracticePlayFor(highestTier: number, ladderTier: LadderTier): boolean {
  return highestTier > 0 && highestTier >= ladderTier + PRACTICE_PLAY_TIER_GAP
}

/** Repeat-opponent weight from the pair's results so far (rated ones within 24 h count). */
export function repeatOpponentWeight(history: PairResult[], now: Date): number {
  const since = now.getTime() - REPEAT_WINDOW_MS
  const n = history.filter((r) => r.rated && r.at.getTime() > since && r.at.getTime() <= now.getTime()).length
  return REPEAT_WEIGHTS[Math.min(n, REPEAT_WEIGHTS.length - 1)]
}

/**
 * Win-trading: in the last 7 days, 7+ decided results between the pair whose
 * winners alternate almost every time. Counts unrated results too, so a pair
 * already flagged stays flagged while they keep trading.
 */
export function detectWinTrading(history: PairResult[], now: Date): boolean {
  const since = now.getTime() - WIN_TRADE_WINDOW_MS
  const decided = history
    .filter((r) => r.winnerId && r.at.getTime() > since && r.at.getTime() <= now.getTime())
    .sort((x, y) => x.at.getTime() - y.at.getTime())
  if (decided.length < WIN_TRADE_MIN_RESULTS) return false
  let switches = 0
  for (let i = 1; i < decided.length; i++) if (decided[i].winnerId !== decided[i - 1].winnerId) switches++
  return switches / (decided.length - 1) >= WIN_TRADE_ALTERNATION
}

/** UTC calendar day key used by LadderRating.ratedDay. */
export function utcDayKey(d: Date): string {
  return d.toISOString().slice(0, 10)
}

/** Rated-today count for a stored (ratedToday, ratedDay) pair as of `now`. */
export function ratedTodayAsOf(ratedToday: number, ratedDay: string | null | undefined, now: Date): number {
  return ratedDay === utcDayKey(now) ? ratedToday : 0
}

/** Open-queue age guard: both birth years known and more than 3 years apart → no pairing. */
export function agesCompatible(birthYearA: number | null | undefined, birthYearB: number | null | undefined): boolean {
  if (typeof birthYearA !== 'number' || typeof birthYearB !== 'number') return true
  return Math.abs(birthYearA - birthYearB) <= MAX_OPEN_QUEUE_AGE_GAP
}

// ── The outcome ────────────────────────────────────────────────────────────

function unrated(p: PlayerRatingState, won: boolean | null, reason: UnratedReason): PlayerOutcome {
  return { userId: p.userId, before: p.rating, after: p.rating, delta: 0, rated: false, weight: 0, reason, won }
}

export interface RatedOutcomeInput {
  ladder: Pick<LadderDef, 'tier'>
  a: PlayerRatingState
  b: PlayerRatingState
  /** null = tie. */
  winnerId: string | null
  /** Past results between a and b (the last 7 days is enough). */
  pairHistory: PairResult[]
  now: Date
  /** Forces an unrated result for both (e.g. a mode that is never ranked). */
  forceUnrated?: UnratedReason | null
}

export function computeRatedOutcome(input: RatedOutcomeInput): RatedOutcome {
  const { ladder, a, b, winnerId, pairHistory, now } = input
  const aWon = winnerId === null ? null : winnerId === a.userId
  const bWon = winnerId === null ? null : winnerId === b.userId

  const both = (reason: UnratedReason): RatedOutcome => ({
    a: unrated(a, aWon, reason),
    b: unrated(b, bWon, reason),
    matchReason: reason,
  })

  if (input.forceUnrated) return both(input.forceUnrated)
  if (
    isPracticePlayFor(a.highestEstablishedTier, ladder.tier) ||
    isPracticePlayFor(b.highestEstablishedTier, ladder.tier)
  ) {
    return both('practice-play')
  }
  if (detectWinTrading(pairHistory, now)) return both('win-trading')
  const weight = repeatOpponentWeight(pairHistory, now)
  if (weight <= 0) return both('repeat-opponent')

  const side = (p: PlayerRatingState, opp: PlayerRatingState, won: boolean | null): PlayerOutcome => {
    if (p.ratedToday >= DAILY_RATED_CAP) return unrated(p, won, 'daily-cap')
    if (won === null) {
      // Ties move nobody (as before), but still count as a rated result.
      return { userId: p.userId, before: p.rating, after: p.rating, delta: 0, rated: true, weight, reason: null, won }
    }
    const raw = kFactor(p.rating, p.ladderMatches) * ((won ? 1 : 0) - expectedScore(p.rating, opp.rating)) * weight
    let delta = Math.round(raw)
    let reason: UnratedReason | null = null
    if (delta > 0) {
      const m = ceilingMultiplier(p.rating, ladder.tier)
      if (m < 1) {
        delta = Math.round(raw * m)
        reason = 'ceiling'
      }
    }
    return { userId: p.userId, before: p.rating, after: p.rating + delta, delta, rated: true, weight, reason, won }
  }

  return { a: side(a, b, aWon), b: side(b, a, bWon), matchReason: null }
}

// ── Headline ───────────────────────────────────────────────────────────────

/**
 * The headline rating (CompetitiveProfile.overallMMR): the tier-weighted mean
 * of ESTABLISHED ladders (5+ matches). With none established yet, the current
 * headline stands (a new player calibrates first), so easy ladders can lift it
 * at most to their own capped ratings.
 */
export function computeHeadline(standings: LadderStanding[], fallback: number): number {
  const established = standings.filter((s) => s.matches >= ESTABLISHED_MATCHES)
  if (established.length === 0) return Math.round(fallback)
  let sum = 0
  let w = 0
  for (const s of established) {
    const weight = TIER_WEIGHTS[s.tier]
    sum += s.rating * weight
    w += weight
  }
  return Math.round(sum / w)
}

/** Running mean for CompetitiveProfile.averageAccuracy (a fraction 0..1). */
export function nextAverageAccuracy(prevAverage: number, prevCount: number, matchAccuracy: number): number {
  const acc = Math.max(0, Math.min(1, Number.isFinite(matchAccuracy) ? matchAccuracy : 0))
  const n = Math.max(0, prevCount)
  // Older rows may hold a percentage (0..100); normalise before averaging.
  const prev = prevAverage > 1 ? prevAverage / 100 : Math.max(0, prevAverage)
  return (prev * n + acc) / (n + 1)
}

/** Display an averageAccuracy value (fraction, or a legacy 0..100 value) as a whole percentage. */
export function accuracyPercent(value: number | null | undefined): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) return 0
  return Math.round(value > 1 ? value : value * 100)
}
