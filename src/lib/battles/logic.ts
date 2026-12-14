/**
 * Class battles: pure rules (validation, windows, agreement). No Prisma.
 */
import crypto from 'crypto'
import { isInappropriate } from '@/lib/name-moderation'
import {
  BATTLE_DEFAULT_DAYS,
  BATTLE_DEFAULT_LIVE_MINUTES,
  BATTLE_DEFAULT_QUESTIONS,
  BATTLE_LABEL_MAX,
  BATTLE_MAX_DAYS,
  BATTLE_MAX_LEAD_DAYS,
  BATTLE_MAX_LIVE_MINUTES,
  BATTLE_MAX_QUESTIONS,
  BATTLE_MIN_DAYS,
  BATTLE_MIN_LIVE_MINUTES,
  BATTLE_MIN_QUESTIONS,
  BATTLE_TOPICS_MAX,
  CLASS_SIZE_BANDS,
  LISTING_COURSES_MAX,
  LISTING_DISPLAY_NAME_MAX,
  LISTING_LEVELS,
  LISTING_NOTE_MAX,
  LISTING_SCHOOL_MAX,
  MESSAGE_MAX_CHARS,
  REPORT_NOTE_MAX,
  TEACHER_REPORT_REASONS,
  US_STATES,
  type TeacherReportReason,
} from './constants'

export type Result<T> = { ok: true; value: T } | { ok: false; reason: string }

const DAY_MS = 24 * 60 * 60 * 1000

// ── Threads and invites ─────────────────────────────────────────────────────

/** The two teacher ids in canonical order (one thread per pair). */
export function orderedPair(a: string, b: string): [string, string] {
  return a < b ? [a, b] : [b, a]
}

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789' // no 0/O/1/I

/** A bearer invite code like "BTL-7K3Q-MX9P" (CSPRNG). */
export function generateInviteCode(): string {
  const part = () => Array.from({ length: 4 }, () => CODE_CHARS[crypto.randomInt(CODE_CHARS.length)]).join('')
  return `BTL-${part()}-${part()}`
}

export function normalizeInviteCode(raw: unknown): string {
  const s = typeof raw === 'string' ? raw.toUpperCase().replace(/[^A-Z0-9]/g, '') : ''
  const body = s.startsWith('BTL') ? s.slice(3) : s
  if (body.length !== 8) return ''
  return `BTL-${body.slice(0, 4)}-${body.slice(4)}`
}

// ── Text checks ─────────────────────────────────────────────────────────────

const CONTACT_RE = /@|https?:|www\.|\.(com|net|org|edu|io)\b|\d{3}[\s.-]?\d{3}[\s.-]?\d{4}/i

export function checkMessageBody(raw: unknown): Result<string> {
  const body = typeof raw === 'string' ? raw.replace(/\r\n/g, '\n').trim() : ''
  if (!body) return { ok: false, reason: 'Write a message first.' }
  if (body.length > MESSAGE_MAX_CHARS) {
    return { ok: false, reason: `Messages can be at most ${MESSAGE_MAX_CHARS.toLocaleString('en-US')} characters.` }
  }
  return { ok: true, value: body }
}

/**
 * The side label the other class sees ("Westfield HS · Period 3"). Short, no
 * contact details, nothing the name filter refuses.
 */
export function checkSideLabel(raw: unknown): Result<string> {
  const label = typeof raw === 'string' ? raw.replace(/\s+/g, ' ').trim() : ''
  if (label.length < 2) return { ok: false, reason: 'Give your class a label of at least 2 characters.' }
  if (label.length > BATTLE_LABEL_MAX) return { ok: false, reason: `Labels can be at most ${BATTLE_LABEL_MAX} characters.` }
  if (CONTACT_RE.test(label)) return { ok: false, reason: 'Labels cannot include emails, links or phone numbers.' }
  if (isInappropriate(label)) return { ok: false, reason: 'Please choose a different label.' }
  return { ok: true, value: label }
}

function cleanText(raw: unknown, max: number): string | null {
  if (typeof raw !== 'string') return null
  const s = raw.replace(/\s+/g, ' ').trim()
  return s ? s.slice(0, max) : null
}

// ── Directory listing ───────────────────────────────────────────────────────

export interface ListingInput {
  displayName: string
  courses: string[]
  level: string
  state: string
  timeZone: string
  classSizeBand: string
  schoolName: string | null
  note: string | null
  visible: boolean
}

export function isValidTimeZone(tz: string): boolean {
  if (!tz || tz.length > 64) return false
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: tz })
    return true
  } catch {
    return false
  }
}

/** Validates a listing body. `knownCourse` checks a course slug against the battle registry. */
export function parseListing(body: Record<string, unknown>, knownCourse: (slug: string) => boolean): Result<ListingInput> {
  const displayName = cleanText(body.displayName, LISTING_DISPLAY_NAME_MAX)
  if (!displayName || displayName.length < 2) return { ok: false, reason: 'Add the name students know you by, e.g. "Ms. Rivera".' }
  if (CONTACT_RE.test(displayName) || isInappropriate(displayName)) return { ok: false, reason: 'Please choose a different display name.' }
  const courses = Array.isArray(body.courses)
    ? [...new Set(body.courses.filter((c): c is string => typeof c === 'string' && knownCourse(c)))]
    : []
  if (courses.length === 0) return { ok: false, reason: 'Pick at least one course you teach.' }
  if (courses.length > LISTING_COURSES_MAX) return { ok: false, reason: `Pick at most ${LISTING_COURSES_MAX} courses.` }
  const level = typeof body.level === 'string' ? body.level : ''
  if (!LISTING_LEVELS.some((l) => l.value === level)) return { ok: false, reason: 'Pick a level.' }
  const state = typeof body.state === 'string' ? body.state.toUpperCase() : ''
  if (!(US_STATES as readonly string[]).includes(state)) return { ok: false, reason: 'Pick a state (or International).' }
  const timeZone = typeof body.timeZone === 'string' ? body.timeZone : ''
  if (!isValidTimeZone(timeZone)) return { ok: false, reason: 'Pick a time zone.' }
  const classSizeBand = typeof body.classSizeBand === 'string' ? body.classSizeBand : ''
  if (!CLASS_SIZE_BANDS.some((b) => b.value === classSizeBand)) return { ok: false, reason: 'Pick a class size.' }
  const schoolName = cleanText(body.schoolName, LISTING_SCHOOL_MAX)
  if (schoolName && (CONTACT_RE.test(schoolName) || isInappropriate(schoolName))) {
    return { ok: false, reason: 'Please check the school name.' }
  }
  const note = cleanText(body.note, LISTING_NOTE_MAX)
  if (note && isInappropriate(note)) return { ok: false, reason: 'Please rephrase your note.' }
  return {
    ok: true,
    value: { displayName, courses, level, state, timeZone, classSizeBand, schoolName, note, visible: body.visible !== false },
  }
}

// ── Reports ─────────────────────────────────────────────────────────────────

export function parseReport(body: Record<string, unknown>): Result<{ reason: TeacherReportReason; note: string | null }> {
  const reason = typeof body.reason === 'string' ? body.reason : ''
  const known = TEACHER_REPORT_REASONS.find((r) => r.value === reason)
  if (!known) return { ok: false, reason: 'Pick a reason.' }
  const note = typeof body.note === 'string' ? body.note.trim().slice(0, REPORT_NOTE_MAX) || null : null
  return { ok: true, value: { reason: known.value, note } }
}

// ── Battle terms ────────────────────────────────────────────────────────────

export type BattleFormatValue = 'ASYNC' | 'LIVE'

export interface BattleTerms {
  courseSlug: string
  topicSlugs: string[]
  questionCount: number
  format: BattleFormatValue
  windowDays: number
  /** LIVE: required start. ASYNC: optional later start (null = on acceptance). */
  startsAt: Date | null
  liveMinutes: number
}

function intIn(raw: unknown, min: number, max: number, fallback: number): number | null {
  if (raw === undefined || raw === null || raw === '') return fallback
  const n = Number(raw)
  if (!Number.isFinite(n) || !Number.isInteger(n)) return null
  if (n < min || n > max) return null
  return n
}

/**
 * Parse proposed battle terms. Course and topic slugs are checked against the
 * question registry by the caller (it needs the banks).
 */
export function parseBattleTerms(body: Record<string, unknown>, now: Date = new Date()): Result<BattleTerms> {
  const courseSlug = typeof body.courseSlug === 'string' ? body.courseSlug.trim() : ''
  if (!courseSlug) return { ok: false, reason: 'Pick a course.' }
  const topicSlugs = Array.isArray(body.topicSlugs)
    ? [...new Set(body.topicSlugs.filter((t): t is string => typeof t === 'string' && t.length > 0 && t.length < 120))]
    : []
  if (topicSlugs.length > BATTLE_TOPICS_MAX) return { ok: false, reason: `Pick at most ${BATTLE_TOPICS_MAX} topics.` }
  const questionCount = intIn(body.questionCount, BATTLE_MIN_QUESTIONS, BATTLE_MAX_QUESTIONS, BATTLE_DEFAULT_QUESTIONS)
  if (questionCount === null) {
    return { ok: false, reason: `Choose ${BATTLE_MIN_QUESTIONS} to ${BATTLE_MAX_QUESTIONS} questions.` }
  }
  const format: BattleFormatValue = body.format === 'LIVE' ? 'LIVE' : 'ASYNC'
  const windowDays = intIn(body.windowDays, BATTLE_MIN_DAYS, BATTLE_MAX_DAYS, BATTLE_DEFAULT_DAYS)
  if (windowDays === null) return { ok: false, reason: `Choose a window of ${BATTLE_MIN_DAYS} to ${BATTLE_MAX_DAYS} days.` }
  const liveMinutes = intIn(body.liveMinutes, BATTLE_MIN_LIVE_MINUTES, BATTLE_MAX_LIVE_MINUTES, BATTLE_DEFAULT_LIVE_MINUTES)
  if (liveMinutes === null) {
    return { ok: false, reason: `Choose ${BATTLE_MIN_LIVE_MINUTES} to ${BATTLE_MAX_LIVE_MINUTES} minutes.` }
  }
  let startsAt: Date | null = null
  if (body.startsAt !== undefined && body.startsAt !== null && body.startsAt !== '') {
    const d = new Date(String(body.startsAt))
    if (Number.isNaN(d.getTime())) return { ok: false, reason: 'Pick a valid start time.' }
    if (d.getTime() < now.getTime() - 5 * 60_000) return { ok: false, reason: 'The start time has already passed.' }
    if (d.getTime() > now.getTime() + BATTLE_MAX_LEAD_DAYS * DAY_MS) {
      return { ok: false, reason: `Schedule it within the next ${BATTLE_MAX_LEAD_DAYS} days.` }
    }
    startsAt = d
  }
  if (format === 'LIVE' && !startsAt) return { ok: false, reason: 'A live battle needs a start time.' }
  return { ok: true, value: { courseSlug, topicSlugs, questionCount, format, windowDays, startsAt, liveMinutes } }
}

/** True when two sets of terms differ (any change needs the other teacher's OK again). */
export function termsChanged(a: BattleTerms, b: BattleTerms): boolean {
  return (
    a.courseSlug !== b.courseSlug ||
    a.topicSlugs.slice().sort().join('|') !== b.topicSlugs.slice().sort().join('|') ||
    a.questionCount !== b.questionCount ||
    a.format !== b.format ||
    (a.format === 'ASYNC' && a.windowDays !== b.windowDays) ||
    (a.format === 'LIVE' && a.liveMinutes !== b.liveMinutes) ||
    (a.startsAt?.getTime() ?? null) !== (b.startsAt?.getTime() ?? null)
  )
}

/** When the play window opens and closes, fixed at acceptance. */
export function battleWindow(terms: Pick<BattleTerms, 'format' | 'windowDays' | 'startsAt' | 'liveMinutes'>, acceptedAt: Date): { opensAt: Date; closesAt: Date } {
  const opensAt = terms.startsAt && terms.startsAt > acceptedAt ? terms.startsAt : acceptedAt
  const closesAt =
    terms.format === 'LIVE'
      ? new Date(opensAt.getTime() + terms.liveMinutes * 60_000)
      : new Date(opensAt.getTime() + terms.windowDays * DAY_MS)
  return { opensAt, closesAt }
}

export type BattlePhase = 'proposed' | 'declined' | 'cancelled' | 'scheduled' | 'open' | 'closed'

export function battlePhase(
  b: { status: string; opensAt: Date | null; closesAt: Date | null },
  now: Date = new Date(),
): BattlePhase {
  if (b.status === 'DECLINED') return 'declined'
  if (b.status === 'CANCELLED') return 'cancelled'
  if (b.status !== 'ACCEPTED' || !b.opensAt || !b.closesAt) return 'proposed'
  if (now < b.opensAt) return 'scheduled'
  if (now >= b.closesAt) return 'closed'
  return 'open'
}

// ── Agreement ───────────────────────────────────────────────────────────────

export interface SideAgreement {
  position: number
  classroomId: string | null
  agreedAt: Date | null
  under13Consent: boolean
}

/**
 * Whether a proposal can become a battle: both sides picked a class and
 * agreed, and if any student in either class is under 13, BOTH teachers
 * ticked the consent box (Plan E11.7).
 */
export function agreementState(sides: SideAgreement[], under13Present: boolean): {
  ready: boolean
  waitingOn: number[]
  consentMissing: number[]
} {
  const waitingOn = sides.filter((s) => !s.classroomId || !s.agreedAt).map((s) => s.position)
  const consentMissing = under13Present ? sides.filter((s) => !s.under13Consent).map((s) => s.position) : []
  return { ready: sides.length === 2 && waitingOn.length === 0 && consentMissing.length === 0, waitingOn, consentMissing }
}

/** Attempt deadline: the per-question allowance, never past the battle's close. */
export function attemptDeadline(startedAt: Date, questionCount: number, closesAt: Date | null, secondsPerQuestion: number): Date {
  const own = new Date(startedAt.getTime() + questionCount * secondsPerQuestion * 1000)
  return closesAt && closesAt < own ? closesAt : own
}
