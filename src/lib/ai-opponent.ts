/**
 * AI opponent identity helpers and the "real player" filters for rankings.
 *
 * The bot's BEHAVIOUR (how long it takes on a question, how often it is
 * right) lives in bot-pacing.ts — `botAnswerPlan` / `planBotMove` — and is
 * driven by the course's exam pacing, the item's difficulty and its length.
 */

/**
 * The practice bots' accounts (the 1v1 practice bot, the 2v2 teammate and the
 * second 2v2 opponent) all use this domain. They play practice matches, so
 * they build up rows, but they are not competitors: rankings leave them out.
 */
export const AI_BOT_EMAIL_DOMAIN = '@studyai.com'

/**
 * True if a user is one of the practice bots: the whole @studyai.com domain,
 * the legacy 'ai-bot' id, or any account flagged User.isBot.
 */
export function isAIOpponent(userId: string, email?: string | null, isBot?: boolean | null): boolean {
  if (isBot) return true
  if (userId === 'ai-bot') return true
  return typeof email === 'string' && email.toLowerCase().endsWith(AI_BOT_EMAIL_DOMAIN)
}

/**
 * Practice bots keep human first names but are always labelled (owner
 * decision 4): "Practice bot · Alex". Accepts a bare first name or an older
 * "Alex K." identity and returns the labelled form; already-labelled names
 * pass through unchanged.
 */
export const PRACTICE_BOT_PREFIX = 'Practice bot'
export function practiceBotLabel(name?: string | null): string {
  const raw = (name ?? '').trim()
  if (!raw) return PRACTICE_BOT_PREFIX
  if (raw.startsWith(PRACTICE_BOT_PREFIX)) return raw
  // Old stored names: "AI Practice Bot", "AI Teammate", "AI Opponent 1".
  if (/^AI\b/i.test(raw)) return PRACTICE_BOT_PREFIX
  const first = raw.split(/\s+/)[0]
  return `${PRACTICE_BOT_PREFIX} · ${first}`
}

/**
 * The fixed bot accounts. Names are labelled so the 2v2 screens (which show
 * the stored user name) never present a bot as a student.
 */
export const PRACTICE_BOT_ACCOUNTS = {
  opponent: { email: 'ai-opponent@studyai.com', name: 'Practice bot · Alex' },
  teammate: { email: 'ai-teammate@studyai.com', name: 'Practice bot · Sam' },
  opponent2: { email: 'ai-opponent-2@studyai.com', name: 'Practice bot · Riley' },
} as const

/**
 * Prisma `where` fragment for a User who is a real, rankable person: not a
 * bot, not hidden (owner/test accounts, or the student's own opt-out), and not
 * a W6 demo-class sample student. Use on every ranking, league and site-stat
 * query (see src/lib/__tests__/ranking-filters.test.ts).
 */
export const REAL_USER = {
  isBot: false,
  hideFromRankings: false,
  isDemo: false,
  NOT: { email: { endsWith: AI_BOT_EMAIL_DOMAIN } },
} as const

/** Prisma `where` fragment for a CompetitiveProfile that belongs to a real player. */
export const REAL_PLAYER_PROFILE = { user: REAL_USER } as const

/** Age in whole years from a self-reported birth year (the signup rule: currentYear − birthYear). */
export function ageFromBirthYear(birthYear: number | null | undefined, now: Date = new Date()): number | null {
  if (typeof birthYear !== 'number' || !Number.isFinite(birthYear)) return null
  return now.getUTCFullYear() - birthYear
}

/** Under-13 by the signup rule (currentYear − birthYear < 13). Unknown birth year → false. */
export function isUnder13(birthYear: number | null | undefined, now: Date = new Date()): boolean {
  const age = ageFromBirthYear(birthYear, now)
  return age !== null && age < 13
}

/**
 * A User `where` for PUBLIC rankings and leagues: REAL_USER plus no under-13
 * students (they get a private personal-progress view instead). Birth year
 * unknown is allowed. Built per call because it depends on the current year.
 */
export function publicRankedUserWhere(now: Date = new Date()) {
  const youngestAllowedBirthYear = now.getUTCFullYear() - 13
  return {
    ...REAL_USER,
    OR: [{ birthYear: null }, { birthYear: { lte: youngestAllowedBirthYear } }],
  }
}

/** CompetitiveProfile `where` for public rankings (see publicRankedUserWhere). */
export function publicRankedProfileWhere(now: Date = new Date()) {
  return { user: publicRankedUserWhere(now) }
}

/** The fields a caller needs to decide public-ranking eligibility in memory. */
export interface RankEligibilityFields {
  id: string
  email?: string | null
  isBot?: boolean | null
  hideFromRankings?: boolean | null
  isDemo?: boolean | null
  birthYear?: number | null
}

/** In-memory twin of publicRankedUserWhere (for leagues and the rating service). */
export function isPubliclyRankable(u: RankEligibilityFields, now: Date = new Date()): boolean {
  if (isAIOpponent(u.id, u.email, u.isBot)) return false
  if (u.hideFromRankings || u.isDemo) return false
  return !isUnder13(u.birthYear, now)
}
