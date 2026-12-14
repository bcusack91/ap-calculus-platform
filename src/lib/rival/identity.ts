/**
 * The AI Rival's character (plan E10). PURE and client-safe.
 *
 * The Rival is openly an AI: its name always reads "AI Rival · Volt", it has
 * a robot avatar (DiceBear "bottts", drawn on the server), a one-line
 * personality, and a head-to-head record with the student ("You vs Volt:
 * 7–5 this week"). One persistent Rival per student per course ladder
 * (RivalState). It is never presented as a student.
 */
import type { RivalResult } from '@/lib/rival/model'

export interface RivalCharacter {
  name: string
  personality: string
}

export const RIVAL_CHARACTERS: RivalCharacter[] = [
  { name: 'Volt', personality: 'Quick off the mark and a little impatient. Hates losing on the easy ones.' },
  { name: 'Pixel', personality: 'Careful and steady. Rarely rushes, rarely panics.' },
  { name: 'Cipher', personality: 'Loves the hard questions. Sometimes overthinks the easy ones.' },
  { name: 'Echo', personality: 'Learns your rhythm. Every match makes it a closer fight.' },
  { name: 'Nova', personality: 'Bold and competitive. Always wants a rematch.' },
  { name: 'Orbit', personality: 'Calm and patient. Plays the long game.' },
]

export const RIVAL_PREFIX = 'AI Rival'

/** "AI Rival · Volt" */
export function rivalLabel(name: string): string {
  return `${RIVAL_PREFIX} · ${name}`
}

function hash(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

/** The same student and ladder always meet the same character. */
export function rivalCharacterFor(userId: string, ladder: string): RivalCharacter & { avatarSeed: string } {
  const h = hash(`${userId}:${ladder}`)
  const c = RIVAL_CHARACTERS[h % RIVAL_CHARACTERS.length]
  return { ...c, avatarSeed: `rival-${(h >>> 4).toString(36)}` }
}

/** Monday 00:00 UTC of the week containing `now` (same week as the leagues). */
export function rivalWeekStart(now: Date): Date {
  const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()))
  const day = d.getUTCDay() // 0 = Sunday
  d.setUTCDate(d.getUTCDate() - ((day + 6) % 7))
  return d
}

export interface RivalRecordFields {
  matches: number
  wins: number
  losses: number
  ties: number
  recent: RivalResult[]
  weekStart: Date | null
  weekWins: number
  weekLosses: number
}

/** The week counters as of `now` (a new week starts at 0–0). */
export function weekRecord(s: Pick<RivalRecordFields, 'weekStart' | 'weekWins' | 'weekLosses'>, now: Date): { wins: number; losses: number } {
  const current = rivalWeekStart(now).getTime()
  if (!s.weekStart || s.weekStart.getTime() !== current) return { wins: 0, losses: 0 }
  return { wins: s.weekWins, losses: s.weekLosses }
}

/** Counters after one result (student's side). */
export function recordAfter(s: RivalRecordFields, result: RivalResult, now: Date): RivalRecordFields {
  const week = weekRecord(s, now)
  return {
    matches: s.matches + 1,
    wins: s.wins + (result === 'W' ? 1 : 0),
    losses: s.losses + (result === 'L' ? 1 : 0),
    ties: s.ties + (result === 'T' ? 1 : 0),
    recent: [...s.recent, result].slice(-10),
    weekStart: rivalWeekStart(now),
    weekWins: week.wins + (result === 'W' ? 1 : 0),
    weekLosses: week.losses + (result === 'L' ? 1 : 0),
  }
}

/** "You vs Volt: 7–5 this week" */
export function rivalRecordLine(name: string, week: { wins: number; losses: number }): string {
  return `You vs ${name}: ${week.wins}–${week.losses} this week`
}

/** Parse RivalState.recent (Json). */
export function parseRecent(raw: unknown): RivalResult[] {
  if (!Array.isArray(raw)) return []
  return raw.filter((r): r is RivalResult => r === 'W' || r === 'L' || r === 'T').slice(-10)
}
