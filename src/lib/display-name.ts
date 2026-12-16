/**
 * Public display names.
 *
 * Owner rule (2026-12-14): no student's last name (or last initial) may appear
 * anywhere another student, a guest or the public can see it. Peer-visible
 * surfaces show the student's approved alias, else their FIRST NAME only.
 * Exception: a student's own teacher may see the full name inside private
 * class views (roster, gradebook, reports).
 *
 * The same rule covers TEACHER and ADMIN accounts in peer play (2026-12-16):
 * anyone can turn on teacher features, so a role is not proof of an adult.
 * Where a class's own students see THEIR teacher, use teacherDisplayName().
 *
 * Server code should select PUBLIC_NAME_SELECT on the user and render
 * studentPublicName(user) before the name leaves the API. Client code that
 * only has a raw name string uses publicDisplayName(name).
 */
import { checkName, isInappropriate } from './name-moderation'

export type AliasStatusValue = 'NONE' | 'APPROVED' | 'FLAGGED'

/** The user fields studentPublicName / nameChangeRequired read. */
export interface PublicNameFields {
  name?: string | null
  alias?: string | null
  aliasStatus?: AliasStatusValue | string | null
  nameFlagged?: boolean | null
  birthYear?: number | null
  /** UserRole. Never loosens the public name; only teacherDisplayName shows a staff name whole. */
  role?: string | null
  /** Practice-bot accounts keep their stored name (W2 labels them). */
  isBot?: boolean | null
  /** Optional: only used to recognise bots (@studyai.com) before isBot is backfilled. Never rendered. */
  email?: string | null
}

const BOT_EMAIL_DOMAIN = '@studyai.com'

function isBotAccount(u: PublicNameFields): boolean {
  return !!u.isBot || (!!u.email && u.email.toLowerCase().endsWith(BOT_EMAIL_DOMAIN))
}

/** Staff roles. Self-serve (api/teacher/activate), so this is never an age or identity check. */
export function isStaffRole(role: string | null | undefined): boolean {
  return role === 'TEACHER' || role === 'ADMIN'
}

/** Prisma `select` fragment for anything that renders a peer-visible name. */
export const PUBLIC_NAME_SELECT = {
  name: true,
  alias: true,
  aliasStatus: true,
  nameFlagged: true,
  birthYear: true,
  role: true,
  isBot: true,
} as const

/** "Ms. Rivera", "Dr Lee": the next word is a LAST name unless another follows it. */
const HONORIFIC_RE = /^(mr|mrs|ms|miss|mx|dr|prof|professor|coach|sir|madam|teacher)\.?$/i

/**
 * The first name in a stored name, or null when there is nothing usable.
 * "John Smith", "Smith, John", "John.Smith" and "Dr. John Smith" all give
 * "John"; "Ms. Rivera" gives null, because only a last name is known.
 */
export function firstNameOf(name: string | null | undefined): string | null {
  if (!name) return null
  const trimmed = name.trim()
  if (!trimmed) return null
  // Treat email addresses defensively: never show the local part as a "name".
  if (trimmed.includes('@')) return null
  // "Last, First": the part after the comma holds the first name.
  const comma = trimmed.indexOf(',')
  const ordered = comma > 0 && trimmed.slice(comma + 1).trim() ? trimmed.slice(comma + 1).trim() : trimmed.replace(/,+$/, '')
  const words = ordered.split(/\s+/).filter(Boolean)
  if (words.length > 1 && HONORIFIC_RE.test(words[0])) {
    words.shift()
    if (words.length < 2) return null
  }
  // "John.Smith" typed as one word (initials such as "J.R." stay whole).
  const dotted = /^(\p{L}[\p{L}\p{M}'’-]+)\.\p{L}{2,}/u.exec(words[0] ?? '')
  return (dotted ? dotted[1] : words[0]) || null
}

/**
 * First name only, e.g. "John Smith" -> "John". Email-like values and first
 * names that fail the name filter fall back, so a bad name is never rendered.
 */
export function publicDisplayName(name: string | null | undefined, fallback = 'Anonymous'): string {
  const first = firstNameOf(name)
  if (!first) return fallback
  if (!checkName(first, { kind: 'firstName' }).ok) return fallback
  return first
}

/** True when the self-reported birth year makes the user under 13 this year. */
export function isUnder13(birthYear: number | null | undefined, now: Date = new Date()): boolean {
  if (birthYear == null || !Number.isFinite(birthYear)) return false
  return now.getFullYear() - birthYear < 13
}

/**
 * The name other students, guests and the public see for a user:
 *  - a practice bot -> its stored name (W2 adds the "Practice bot" label);
 *  - under-13 (self-reported birth year) -> the fallback ("Student");
 *  - an APPROVED alias that still passes the filter -> the alias;
 *  - a flagged name -> the fallback;
 *  - otherwise the first name (publicDisplayName).
 * TEACHER / ADMIN accounts follow exactly the same rules: a class's own
 * students see their teacher through teacherDisplayName instead.
 */
export function studentPublicName(u: PublicNameFields | null | undefined, fallback = 'Student'): string {
  if (!u) return fallback
  if (isBotAccount(u)) return u.name?.trim() || fallback
  if (isUnder13(u.birthYear)) return fallback
  const alias = u.alias?.trim()
  if (u.aliasStatus === 'APPROVED' && alias && checkName(alias).ok) return alias
  if (u.nameFlagged) return fallback
  return publicDisplayName(u.name, fallback)
}

/**
 * A teacher's name as entered ("Ms. Rivera"), for people who already know
 * them: the students of their own class, their own sessions and invites, and
 * teacher-to-teacher or admin screens. NEVER for match opponents, lobbies,
 * leaderboards, squads, ghosts or anything a stranger can open. A name that
 * fails the word filter, and any non-staff account, gets the public name.
 */
export function teacherDisplayName(u: PublicNameFields | null | undefined, fallback = 'Teacher'): string {
  if (!u) return fallback
  const full = u.name?.trim()
  if (!isStaffRole(u.role) || isUnder13(u.birthYear)) return studentPublicName(u, fallback)
  if (!full || full.includes('@') || u.nameFlagged || isInappropriate(full, 'lastName')) return fallback
  return full
}

export type NameChangeStatus = { required: false } | { required: true; reason: string }

/**
 * Whether the user must choose a new public name before playing competitive
 * modes. Pure: used by the server gate (name-gate-server.ts), the profile API
 * and scripts/overhaul/flag-bad-names.ts.
 */
export function nameChangeRequired(u: PublicNameFields | null | undefined): NameChangeStatus {
  if (!u) return { required: false }
  if (isBotAccount(u)) return { required: false }
  if (u.aliasStatus === 'FLAGGED') {
    return { required: true, reason: 'Your display name was flagged. Please choose a new one.' }
  }
  const alias = u.alias?.trim()
  const hasGoodAlias = u.aliasStatus === 'APPROVED' && !!alias && checkName(alias).ok
  if (hasGoodAlias) return { required: false }
  if (u.aliasStatus === 'APPROVED' && alias) {
    // An approved alias that the (updated) filter now refuses.
    const check = checkName(alias)
    if (!check.ok) return { required: true, reason: check.reason }
  }
  if (u.nameFlagged) {
    return { required: true, reason: 'Your name was flagged. Please choose a display name.' }
  }
  const first = firstNameOf(u.name)
  if (!first) return { required: false } // shown as the fallback; nothing inappropriate to show
  const check = checkName(first, { kind: 'firstName' })
  if (!check.ok) return { required: true, reason: check.reason }
  return { required: false }
}

/**
 * Prisma select for a user object sent to OTHER students (lobbies, challenges,
 * notifications). Pair with toPublicUser() before it leaves the API.
 */
export const PUBLIC_USER_SELECT = { id: true, ...PUBLIC_NAME_SELECT, avatarData: true } as const

/**
 * The peer-safe shape of a user: public name only, no profile photo (a
 * Google account photo identifies a minor as much as a last name), no birth
 * year, role or alias fields.
 */
export function toPublicUser<T extends PublicNameFields & { id: string; avatarData?: unknown }>(
  u: T | null | undefined,
  fallback = 'Student',
): { id: string; name: string; image: null; avatarData: unknown } | null {
  if (!u) return null
  return { id: u.id, name: studentPublicName(u, fallback), image: null, avatarData: u.avatarData ?? null }
}
