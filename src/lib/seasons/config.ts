/**
 * Competitive seasons tied to the exam calendar (plan E6), run from the
 * server: this config replaces the hard-coded SeasonalEvents list.
 *
 * Each season RECURS every year on the same month/day window (UTC). A
 * window whose end month is before its start month crosses New Year
 * (Winter Review: Nov 15 → Jan 9). Seasons on different ladders may overlap.
 *
 * Rewards are nameplate cosmetics from the cosmetics catalog
 * (SEASON_REWARD_COSMETICS in src/lib/cosmetics-catalog.ts), granted after
 * the season ends to players with at least SEASON_REWARD_MIN_MATCHES
 * head-to-head results on the season's ladders. Client-safe.
 */

export interface MonthDay {
  /** 1-12 */
  m: number
  /** 1-31 */
  d: number
}

export interface SeasonDef {
  /** Stable key; a year's instance id is `${key}-${startYear}`. Never rename. */
  key: string
  name: string
  tagline: string
  icon: string
  /** First day (inclusive, 00:00 UTC). */
  start: MonthDay
  /** Last day (inclusive, through 23:59:59 UTC). */
  end: MonthDay
  /** Ladder ids (src/lib/ladders.ts) the season covers, or 'all'. */
  ladders: string[] | 'all'
  /** Cosmetic id granted to qualifying players. */
  rewardCosmeticId: string
}

/** Every AP ladder id (kept in step with src/lib/ladders.ts by a test). */
export const AP_LADDERS = [
  'ap-calculus-ab',
  'ap-calculus-bc',
  'ap-precalculus',
  'ap-physics-1',
  'ap-physics-2',
  'ap-physics-c',
  'ap-chemistry',
  'ap-biology',
  'ap-statistics',
  'ap-psychology',
  'ap-macroeconomics',
  'ap-microeconomics',
  'ap-us-history',
  'ap-world-history',
  'ap-us-government',
  'ap-human-geography',
  'ap-african-american-studies',
  'ap-english-language',
  'ap-english-literature',
  'ap-environmental-science',
  'ap-computer-science-a',
  'ap-computer-science-principles',
]

export const SEASONS: SeasonDef[] = [
  {
    key: 'winter-review',
    name: 'Winter Review Season',
    tagline: 'Lock in first-semester topics before finals.',
    icon: '❄️',
    start: { m: 11, d: 15 },
    end: { m: 1, d: 9 },
    ladders: 'all',
    rewardCosmeticId: 'season-winter-review',
  },
  {
    key: 'sat-march',
    name: 'SAT® March Season',
    tagline: 'Head-to-head SAT practice before the March test.',
    icon: '⭐',
    start: { m: 1, d: 10 },
    end: { m: 3, d: 15 },
    ladders: ['sat', 'psat'],
    rewardCosmeticId: 'season-sat-march',
  },
  {
    key: 'act-spring',
    name: 'ACT® Spring Season',
    tagline: 'Sharpen up for the April ACT.',
    icon: '⚡',
    start: { m: 2, d: 15 },
    end: { m: 4, d: 15 },
    ladders: ['act'],
    rewardCosmeticId: 'season-act-spring',
  },
  {
    key: 'ap-may',
    name: 'AP® May Season',
    tagline: 'Every AP ladder, all the way to exam day.',
    icon: '🌸',
    start: { m: 3, d: 1 },
    end: { m: 5, d: 20 },
    ladders: AP_LADDERS,
    rewardCosmeticId: 'season-ap-may',
  },
  {
    key: 'fall-kickoff',
    name: 'Fall Kickoff Season',
    tagline: 'Start the school year strong on any ladder.',
    icon: '🍂',
    start: { m: 9, d: 1 },
    end: { m: 10, d: 31 },
    ladders: 'all',
    rewardCosmeticId: 'season-fall-kickoff',
  },
]

/** Head-to-head results on the season's ladders needed for the reward. */
export const SEASON_REWARD_MIN_MATCHES = 5

/** Soft reset: ratings keep this share of their distance from the start rating. */
export const SOFT_RESET_KEEP = 0.5
export const SOFT_RESET_BASE = 1000
