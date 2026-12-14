/**
 * Season date logic and the soft rating reset (plan E6). Pure, client-safe,
 * tested in core.test.ts. Server jobs live in server.ts.
 */
import { SEASONS, SEASON_REWARD_MIN_MATCHES, SOFT_RESET_BASE, SOFT_RESET_KEEP, type SeasonDef } from './config'

export interface SeasonInstance {
  /** `${key}-${startYear}` */
  id: string
  key: string
  def: SeasonDef
  /** Inclusive, 00:00 UTC on the first day. */
  start: Date
  /** EXCLUSIVE: 00:00 UTC on the day after the last day. */
  end: Date
}

/** Whether a season's window crosses New Year. */
export function crossesYear(def: SeasonDef): boolean {
  return def.end.m < def.start.m || (def.end.m === def.start.m && def.end.d < def.start.d)
}

/** The instance of a season that STARTS in `startYear`. */
export function seasonInstance(def: SeasonDef, startYear: number): SeasonInstance {
  const start = new Date(Date.UTC(startYear, def.start.m - 1, def.start.d))
  const endYear = crossesYear(def) ? startYear + 1 : startYear
  const end = new Date(Date.UTC(endYear, def.end.m - 1, def.end.d + 1))
  return { id: `${def.key}-${startYear}`, key: def.key, def, start, end }
}

/** Instances that could be live around `now` (this year's and last year's). */
function candidates(now: Date, defs: SeasonDef[]): SeasonInstance[] {
  const y = now.getUTCFullYear()
  return defs.flatMap((def) => [seasonInstance(def, y - 1), seasonInstance(def, y), seasonInstance(def, y + 1)])
}

export function isActive(inst: SeasonInstance, now: Date): boolean {
  return inst.start.getTime() <= now.getTime() && now.getTime() < inst.end.getTime()
}

/** Every season live at `now`, soonest-ending first. */
export function activeSeasons(now: Date = new Date(), defs: SeasonDef[] = SEASONS): SeasonInstance[] {
  return candidates(now, defs)
    .filter((i) => isActive(i, now))
    .sort((a, b) => a.end.getTime() - b.end.getTime())
}

/** The next season to start after `now`. */
export function nextSeason(now: Date = new Date(), defs: SeasonDef[] = SEASONS): SeasonInstance | null {
  const upcoming = candidates(now, defs)
    .filter((i) => i.start.getTime() > now.getTime())
    .sort((a, b) => a.start.getTime() - b.start.getTime())
  return upcoming[0] ?? null
}

/** Seasons whose end fell in (from, to]: the reward job's work list. */
export function seasonsEndedBetween(from: Date, to: Date, defs: SeasonDef[] = SEASONS): SeasonInstance[] {
  return candidates(to, defs).filter((i) => i.end.getTime() > from.getTime() && i.end.getTime() <= to.getTime())
}

/** Seasons whose start fell in (from, to]: the soft-reset job's work list. */
export function seasonsStartedBetween(from: Date, to: Date, defs: SeasonDef[] = SEASONS): SeasonInstance[] {
  return candidates(to, defs).filter((i) => i.start.getTime() > from.getTime() && i.start.getTime() <= to.getTime())
}

/** Whole days left (rounded up), 0 once it has ended. */
export function daysLeft(inst: SeasonInstance, now: Date = new Date()): number {
  return Math.max(0, Math.ceil((inst.end.getTime() - now.getTime()) / 86400000))
}

export function seasonCoversLadder(def: SeasonDef, ladder: string): boolean {
  return def.ladders === 'all' || def.ladders.includes(ladder)
}

/** The live season for a ladder (soonest-ending if several), or null. */
export function seasonForLadder(ladder: string, now: Date = new Date(), defs: SeasonDef[] = SEASONS): SeasonInstance | null {
  return activeSeasons(now, defs).find((i) => seasonCoversLadder(i.def, ladder)) ?? null
}

export function qualifiesForReward(matches: number): boolean {
  return matches >= SEASON_REWARD_MIN_MATCHES
}

/**
 * Soft rating reset (the hook W2's ladder ratings can call at a season's
 * start): a rating keeps `keep` of its distance from `base`, so 1800 → 1400
 * and 600 → 800 with the defaults. Integer, never below 0.
 */
export function softResetRating(rating: number, keep: number = SOFT_RESET_KEEP, base: number = SOFT_RESET_BASE): number {
  if (!Number.isFinite(rating)) return base
  const k = Math.min(1, Math.max(0, keep))
  return Math.max(0, Math.round(base + (rating - base) * k))
}

/** Find a season instance by id ('ap-may-2027'). */
export function seasonById(id: string, defs: SeasonDef[] = SEASONS): SeasonInstance | null {
  const m = /^(.*)-(\d{4})$/.exec(id)
  if (!m) return null
  const def = defs.find((d) => d.key === m[1])
  return def ? seasonInstance(def, Number(m[2])) : null
}
