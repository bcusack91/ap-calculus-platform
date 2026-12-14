/**
 * Result share cards (plan E2): after a match, a diagnostic, an exit-quiz
 * pass or a rank-up, the student can share a link whose preview is a
 * personal card ("Maya won 8–6 in AP® Calculus AB").
 *
 * Name rules (owner rule 2026-12-14, tested in core.test.ts):
 *  - the card shows the SHARER's public name only: an approved alias, else
 *    their first name. Never a last name, never an opponent's name;
 *  - an under-13 sharer's card shows no name at all ("A Study Mondo student");
 *  - the share TEXT is first person ("I won 8–6 ...") and carries no name.
 *
 * Client-safe and pure (no imports with side effects).
 */
import { checkName } from '@/lib/name-moderation'
import { firstNameOf, isStaffRole, isUnder13, type PublicNameFields } from '@/lib/display-name'

export type ShareKind = 'match' | 'diagnostic' | 'exit-quiz' | 'rank-up'
export type ShareOutcome = 'win' | 'loss' | 'tie'

/** The signed payload behind /share/<token>. Short keys keep the URL short. */
export interface SharePayload {
  /** kind */
  k: ShareKind
  /** sharer's public name, null = show no name */
  n: string | null
  /** subject: course, topic or diagnostic label */
  t: string
  /** score (match: mine; diagnostic / exit quiz: correct) */
  s?: number
  /** match: opponent's score; diagnostic / exit quiz: total */
  o?: number
  /** match outcome */
  r?: ShareOutcome
  /** extra label: rank name, "Estimated AP® score 4", ... */
  x?: string
  /** course slug for the card colours */
  c?: string
  /** site path the card's "try it" button opens */
  p?: string
  /** issued at (epoch seconds) */
  i?: number
}

export const NO_NAME_LABEL = 'A Study Mondo student'
const MAX_LABEL = 80

/** Trim, collapse whitespace, drop control characters, cap the length. */
export function cleanLabel(v: unknown, max = MAX_LABEL): string {
  if (typeof v !== 'string') return ''
  return v.replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim().slice(0, max)
}

/** Only same-site paths ("/ap-bio-diagnostic"), never a URL to elsewhere. */
export function cleanPath(v: unknown): string | undefined {
  if (typeof v !== 'string') return undefined
  return /^\/[A-Za-z0-9/_-]{0,120}$/.test(v) && !v.startsWith('//') ? v : undefined
}

const int = (v: unknown, max = 100000): number | undefined => {
  const n = Number(v)
  return Number.isFinite(n) ? Math.max(0, Math.min(max, Math.round(n))) : undefined
}

/**
 * The name a share card may show for this user, or null for none:
 * under-13, bots and demo accounts → null; an approved alias that passes the
 * filter → the alias; otherwise the first name if it passes the filter
 * (staff included: a share card is public, so first word only for everyone).
 */
export function shareDisplayName(u: (PublicNameFields & { isDemo?: boolean | null }) | null | undefined, now: Date = new Date()): string | null {
  if (!u || u.isBot || u.isDemo) return null
  if (isUnder13(u.birthYear, now)) return null
  const alias = u.alias?.trim()
  if (!isStaffRole(u.role) && u.aliasStatus === 'APPROVED' && alias && checkName(alias).ok) return alias.slice(0, 30)
  if (u.nameFlagged) return null
  const first = firstNameOf(u.name)
  if (!first || !checkName(first, { kind: 'firstName' }).ok) return null
  return first.slice(0, 30)
}

/** Build a payload from untrusted client fields plus the server-decided name. */
export function buildPayload(input: Record<string, unknown>, name: string | null, now: Date = new Date()): SharePayload | null {
  const k = input.kind
  if (k !== 'match' && k !== 'diagnostic' && k !== 'exit-quiz' && k !== 'rank-up') return null
  const t = cleanLabel(input.subject)
  if (!t) return null
  const p: SharePayload = { k, n: name ? cleanLabel(name, 30).split(' ')[0] || null : null, t, i: Math.floor(now.getTime() / 1000) }
  const s = int(input.score)
  const o = int(input.other)
  if (s !== undefined) p.s = s
  if (o !== undefined) p.o = o
  if (input.outcome === 'win' || input.outcome === 'loss' || input.outcome === 'tie') p.r = input.outcome
  const x = cleanLabel(input.extra, 40)
  if (x) p.x = x
  const c = cleanLabel(input.courseSlug, 60)
  if (c && /^[a-z0-9-]+$/.test(c)) p.c = c
  const path = cleanPath(input.path)
  if (path) p.p = path
  if ((k === 'diagnostic' || k === 'exit-quiz') && (p.s === undefined || !p.o || p.s > p.o)) return null
  if (k === 'match' && (p.s === undefined || p.o === undefined || !p.r)) return null
  if (k === 'rank-up' && !p.x) return null
  return p
}

const pct = (s: number, t: number) => (t > 0 ? Math.round((s / t) * 100) : 0)

/** "AP® Biology" → "AP® Biology diagnostic"; "SAT® practice exam" stays as is. */
export function diagnosticNoun(t: string): string {
  return /\b(exam|test|diagnostic)$/i.test(t) ? t : `${t} diagnostic`
}

/** First-person share text. Never contains any name. */
export function shareText(p: SharePayload): string {
  switch (p.k) {
    case 'match':
      if (p.r === 'win') return `I won ${p.s}–${p.o} in ${p.t} on Study Mondo. Think you can beat me?`
      if (p.r === 'tie') return `I tied ${p.s}–${p.o} in ${p.t} on Study Mondo. Can you break the tie?`
      return `I played a ${p.t} match on Study Mondo (${p.s}–${p.o}). Think you can do better?`
    case 'diagnostic':
      return `I scored ${pct(p.s ?? 0, p.o ?? 0)}% on the ${diagnosticNoun(p.t)} on Study Mondo${p.x ? ` (${p.x})` : ''}. How would you do?`
    case 'exit-quiz':
      return `I passed the ${p.t} quiz on Study Mondo with ${p.s}/${p.o}. Your turn.`
    case 'rank-up':
      return `I just reached ${p.x} in ${p.t} on Study Mondo.`
  }
}

export interface ShareCardCopy {
  eyebrow: string
  title: string
  tagline: string
  chips: string[]
  stat?: { value: string; label: string }
  icon: string
}

/** What the OG image shows. The only name is the sharer's (or none). */
export function shareCardCopy(p: SharePayload): ShareCardCopy {
  const who = p.n ?? NO_NAME_LABEL
  switch (p.k) {
    case 'match': {
      const verb = p.r === 'win' ? 'won' : p.r === 'tie' ? 'tied' : 'played'
      return {
        eyebrow: '⚔️ Head-to-head',
        title: `${who} ${verb} ${p.s}–${p.o}`,
        tagline: `${p.t} match`,
        chips: ['Same questions', 'Tap to play'],
        icon: p.r === 'win' ? '🏆' : '⚔️',
      }
    }
    case 'diagnostic':
      return {
        eyebrow: '📋 Diagnostic',
        title: `${who} scored ${pct(p.s ?? 0, p.o ?? 0)}%`,
        tagline: diagnosticNoun(p.t),
        chips: [p.x, `${p.s}/${p.o} correct`, 'Take it too'].filter((c): c is string => !!c).slice(0, 3),
        stat: { value: `${pct(p.s ?? 0, p.o ?? 0)}%`, label: 'score' },
        icon: '📋',
      }
    case 'exit-quiz':
      return {
        eyebrow: '✅ Quiz passed',
        title: `${who} cleared ${p.t}`,
        tagline: `${p.s}/${p.o} on the exit quiz`,
        chips: ['Lessons', 'Quizzes', 'Flashcards'],
        stat: { value: `${p.s}/${p.o}`, label: 'correct' },
        icon: '✅',
      }
    case 'rank-up':
      return {
        eyebrow: '🏅 Rank up',
        title: `${who} reached ${p.x}`,
        tagline: `${p.t} ladder`,
        chips: ['Competitive', 'Tap to play'],
        icon: '🏅',
      }
  }
}

/** Page title / description for /share/<token> metadata. */
export function shareMeta(p: SharePayload): { title: string; description: string } {
  const copy = shareCardCopy(p)
  return { title: `${copy.title} · Study Mondo`, description: `${copy.tagline}. Study Mondo: lessons, practice and head-to-head quizzes.` }
}
