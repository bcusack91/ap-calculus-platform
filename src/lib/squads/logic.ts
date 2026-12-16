/**
 * Pure squad rules (no Prisma). Unit-tested in logic.test.ts.
 *
 * Days are "student-local day" Dates at UTC midnight (the same convention as
 * ActiveTimeDaily.day and studentLocalDay in study-tracking.ts); day keys are
 * "YYYY-MM-DD".
 */
import { checkName } from '@/lib/name-moderation'
import { isUnder13 } from '@/lib/display-name'
import {
  SQUAD_CODE_ALPHABET,
  SQUAD_CODE_LENGTH,
  SQUAD_GOAL_LIMITS,
  SQUAD_MAX_MEMBERS,
  SQUAD_MAX_PER_USER,
  SQUAD_REACTIONS_PER_DAY,
  SQUAD_REACTION_KINDS,
  SQUAD_REPORT_NOTE_MAX,
  SQUAD_REPORT_REASON_VALUES,
  SQUAD_STREAK_LOOKBACK_DAYS,
  type SquadGoalTypeValue,
  type SquadReactionKindValue,
  type SquadReportReasonValue,
  type SquadRoleValue,
} from './constants'

const DAY_MS = 86_400_000

export type RuleResult = { ok: true } | { ok: false; code: string; reason: string }

const ok: RuleResult = { ok: true }
const no = (code: string, reason: string): RuleResult => ({ ok: false, code, reason })

// ── Codes ───────────────────────────────────────────────────────────────────

/** A random invite code. `rand` returns [0, 1); injectable for tests. */
export function generateSquadCode(rand: () => number = Math.random): string {
  let out = ''
  for (let i = 0; i < SQUAD_CODE_LENGTH; i++) {
    const idx = Math.min(SQUAD_CODE_ALPHABET.length - 1, Math.floor(rand() * SQUAD_CODE_ALPHABET.length))
    out += SQUAD_CODE_ALPHABET[idx]
  }
  return out
}

const CODE_RE = new RegExp(`^[${SQUAD_CODE_ALPHABET}]{${SQUAD_CODE_LENGTH}}$`)

/** Uppercases and strips spaces/dashes; null when it can't be a squad code. */
export function normalizeSquadCode(raw: unknown): string | null {
  if (typeof raw !== 'string') return null
  const code = raw.toUpperCase().replace(/[\s-]/g, '')
  return CODE_RE.test(code) ? code : null
}

// ── Names ───────────────────────────────────────────────────────────────────

/** Squad names go through the same filter as public names and aliases. */
export function checkSquadName(raw: unknown): { ok: true; name: string } | { ok: false; reason: string } {
  if (typeof raw !== 'string') return { ok: false, reason: 'Give your squad a name.' }
  const name = raw.normalize('NFC').trim().replace(/\s+/g, ' ')
  if (!name) return { ok: false, reason: 'Give your squad a name.' }
  const check = checkName(name, { kind: 'alias' })
  if (!check.ok) return { ok: false, reason: check.reason.replace(/^Names\b/, 'Squad names').replace(/That name/, 'That squad name') }
  return { ok: true, name }
}

// ── Days ────────────────────────────────────────────────────────────────────

export function dayKeyOf(day: Date): string {
  return day.toISOString().slice(0, 10)
}

export function addDays(day: Date, n: number): Date {
  return new Date(day.getTime() + n * DAY_MS)
}

/** Monday of the week containing `today` (weeks run Monday to Sunday). */
export function squadWeekStart(today: Date): Date {
  const dow = today.getUTCDay() // 0 = Sunday
  const back = (dow + 6) % 7
  return new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() - back))
}

// ── Goal ────────────────────────────────────────────────────────────────────

export function isSquadGoalType(v: unknown): v is SquadGoalTypeValue {
  return v === 'QUESTIONS' || v === 'MINUTES'
}

export function validateSquadGoal(type: unknown, target: unknown): RuleResult {
  if (!isSquadGoalType(type)) return no('BAD_GOAL', 'Pick minutes or questions.')
  const n = typeof target === 'number' ? target : Number(target)
  const { min, max } = SQUAD_GOAL_LIMITS[type]
  if (!Number.isInteger(n) || n < min || n > max) {
    return no('BAD_GOAL', `The weekly goal must be a whole number from ${min} to ${max}.`)
  }
  return ok
}

export interface GoalProgress {
  type: SquadGoalTypeValue
  current: number
  target: number
  /** 0 to 100, capped. */
  percent: number
  done: boolean
}

/** `minutes` and `questions` are the squad's totals for the current week. */
export function squadGoalProgress(
  type: SquadGoalTypeValue,
  target: number,
  totals: { minutes: number; questions: number },
): GoalProgress {
  const current = Math.max(0, Math.floor(type === 'MINUTES' ? totals.minutes : totals.questions))
  const safeTarget = Math.max(1, target)
  return {
    type,
    current,
    target: safeTarget,
    percent: Math.min(100, Math.round((current / safeTarget) * 100)),
    done: current >= safeTarget,
  }
}

// ── Group streak ────────────────────────────────────────────────────────────

/**
 * Members who must study on a day for it to count: at least half the squad,
 * and at least 2 (a solo squad needs only its one member).
 */
export function squadStreakThreshold(memberCount: number): number {
  if (memberCount <= 1) return 1
  return Math.max(2, Math.ceil(memberCount / 2))
}

export interface GroupStreak {
  /** Consecutive qualifying days, ending today (or yesterday if today isn't done yet). */
  current: number
  threshold: number
  todayCount: number
  todayQualified: boolean
}

/**
 * `studiedCountByDay` maps day key -> number of members who studied that day
 * (>= SQUAD_STUDIED_DAY_MIN_SECONDS). Today not yet qualifying does NOT break
 * the streak: the count runs from yesterday until today qualifies.
 *
 * `memberCount` may be a function of the day: pass the squad's size ON that
 * day, so a friend who joins today does not raise the bar for last week.
 */
export function squadGroupStreak(
  studiedCountByDay: ReadonlyMap<string, number> | Record<string, number>,
  memberCount: number | ((day: string) => number),
  today: Date,
  lookbackDays = SQUAD_STREAK_LOOKBACK_DAYS,
): GroupStreak {
  const get = (k: string) =>
    studiedCountByDay instanceof Map ? (studiedCountByDay.get(k) ?? 0) : ((studiedCountByDay as Record<string, number>)[k] ?? 0)
  const thresholdOn = (k: string) => squadStreakThreshold(typeof memberCount === 'function' ? memberCount(k) : memberCount)
  const threshold = thresholdOn(dayKeyOf(today))
  const todayCount = get(dayKeyOf(today))
  const todayQualified = todayCount >= threshold
  let current = 0
  let day = todayQualified ? today : addDays(today, -1)
  for (let i = 0; i < lookbackDays; i++) {
    const key = dayKeyOf(day)
    if (get(key) < thresholdOn(key)) break
    current++
    day = addDays(day, -1)
  }
  return { current, threshold, todayCount, todayQualified }
}

// ── Leaderboard ─────────────────────────────────────────────────────────────

export interface LeaderboardInput {
  userId: string
  name: string
  minutes: number
  questions: number
}

export interface LeaderboardRow extends LeaderboardInput {
  rank: number
  value: number
}

/** This week's squad board, ranked by the squad's goal metric. Ties share a rank. */
export function squadWeeklyLeaderboard(rows: readonly LeaderboardInput[], by: SquadGoalTypeValue): LeaderboardRow[] {
  const metric = (r: LeaderboardInput) => (by === 'MINUTES' ? r.minutes : r.questions)
  const sorted = [...rows].sort(
    (a, b) => metric(b) - metric(a) || a.name.localeCompare(b.name) || a.userId.localeCompare(b.userId),
  )
  const out: LeaderboardRow[] = []
  sorted.forEach((r, i) => {
    const value = metric(r)
    const rank = i > 0 && out[i - 1].value === value ? out[i - 1].rank : i + 1
    out.push({ ...r, value, rank })
  })
  return out
}

// ── Permissions ─────────────────────────────────────────────────────────────

/** Under-13 students can join a squad from a code but cannot create one. */
export function canCreateSquad(input: { birthYear: number | null | undefined; activeSquads: number; now?: Date }): RuleResult {
  if (isUnder13(input.birthYear, input.now)) {
    return no('UNDER_13', 'Ask a friend to start a squad and share the code with you.')
  }
  if (input.activeSquads >= SQUAD_MAX_PER_USER) {
    return no('SQUAD_LIMIT', `You can be in up to ${SQUAD_MAX_PER_USER} squads. Leave one to start another.`)
  }
  return ok
}

export function canJoinSquad(input: {
  archived: boolean
  memberCount: number
  alreadyMember: boolean
  activeSquads: number
}): RuleResult {
  if (input.archived) return no('NOT_FOUND', 'That squad code did not work. Check it and try again.')
  if (input.alreadyMember) return no('ALREADY_MEMBER', "You're already in this squad.")
  if (input.memberCount >= SQUAD_MAX_MEMBERS) return no('SQUAD_FULL', `This squad is full (${SQUAD_MAX_MEMBERS} members).`)
  if (input.activeSquads >= SQUAD_MAX_PER_USER) {
    return no('SQUAD_LIMIT', `You can be in up to ${SQUAD_MAX_PER_USER} squads. Leave one to join another.`)
  }
  return ok
}

/** Only the owner removes, and never themselves (they leave instead). */
export function canRemoveMember(input: {
  actorRole: SquadRoleValue
  actorId: string
  targetId: string
  targetIsMember: boolean
}): RuleResult {
  if (input.actorRole !== 'OWNER') return no('FORBIDDEN', 'Only the squad owner can remove members.')
  if (input.actorId === input.targetId) return no('SELF', 'Use Leave squad to leave.')
  if (!input.targetIsMember) return no('NOT_MEMBER', 'That student is not in this squad.')
  return ok
}

export function canChangeGoal(actorRole: SquadRoleValue): RuleResult {
  return actorRole === 'OWNER' ? ok : no('FORBIDDEN', 'Only the squad owner can change the goal.')
}

export function isSquadReactionKind(v: unknown): v is SquadReactionKindValue {
  return typeof v === 'string' && (SQUAD_REACTION_KINDS as readonly string[]).includes(v)
}

/** Fixed reactions only. `toUserId` (optional) must be another member. */
export function canReact(input: {
  kind: unknown
  fromUserId: string
  toUserId: string | null
  toIsMember: boolean
  sentToday: number
}): RuleResult {
  if (!isSquadReactionKind(input.kind)) return no('BAD_KIND', 'Pick one of the reactions.')
  if (input.toUserId !== null) {
    if (input.toUserId === input.fromUserId) return no('SELF', 'Send reactions to your squadmates.')
    if (!input.toIsMember) return no('NOT_MEMBER', 'That student is not in this squad.')
  }
  if (input.sentToday >= SQUAD_REACTIONS_PER_DAY) {
    return no('REACTION_LIMIT', "That's a lot of cheering for one day. Try again tomorrow.")
  }
  return ok
}

export function isSquadReportReason(v: unknown): v is SquadReportReasonValue {
  return typeof v === 'string' && (SQUAD_REPORT_REASON_VALUES as readonly string[]).includes(v)
}

/** Trims and caps the private report note; empty becomes null. */
export function cleanReportNote(raw: unknown): string | null {
  if (typeof raw !== 'string') return null
  const note = raw.trim().slice(0, SQUAD_REPORT_NOTE_MAX)
  return note || null
}

/**
 * Who owns the squad after the owner leaves: the earliest-joined remaining
 * member, or null (archive the squad) when nobody is left.
 */
export function nextSquadOwner<T extends { userId: string; joinedAt: Date }>(remaining: readonly T[]): T | null {
  if (remaining.length === 0) return null
  return [...remaining].sort((a, b) => a.joinedAt.getTime() - b.joinedAt.getTime() || a.userId.localeCompare(b.userId))[0]
}
