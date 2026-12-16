/**
 * Human labels for teacher screens (Plan G4): no raw enum values such as
 * `ACTIVE` or `SPEED_RACE`, and no topic slugs, anywhere a teacher reads.
 * Pure, so the mapping is unit-tested (src/lib/__tests__/teacher-labels.test.ts).
 */

import { classVocabSlugTitle, isClassVocabSlug } from '@/lib/class-vocab-slug'

export type Tone = 'green' | 'amber' | 'gray' | 'red' | 'accent'

/** A scheduled class game (ScheduledCompetition.status). */
export function competitionStatusLabel(status: string): { label: string; tone: Tone } {
  switch (status) {
    case 'SCHEDULED':
      return { label: 'Scheduled', tone: 'amber' }
    case 'ACTIVE':
      return { label: 'Live now', tone: 'green' }
    case 'COMPLETED':
      return { label: 'Finished', tone: 'gray' }
    case 'CANCELLED':
      return { label: 'Cancelled', tone: 'red' }
    default:
      return { label: sentenceCase(status), tone: 'gray' }
  }
}

/** A live class game (TeacherLobby.status). */
export function lobbyStatusLabel(status: string): { label: string; tone: Tone } {
  switch (status) {
    case 'OPEN':
      return { label: 'Waiting for players', tone: 'green' }
    case 'IN_PROGRESS':
      return { label: 'Playing', tone: 'amber' }
    case 'CLOSED':
      return { label: 'Ended', tone: 'gray' }
    default:
      return { label: sentenceCase(status), tone: 'gray' }
  }
}

const GAME_MODE_LABELS: Record<string, string> = {
  SPEED_RACE: 'Speed race',
  ACCURACY_CHALLENGE: 'Accuracy challenge',
  SURVIVAL: 'Survival',
  MIXED: 'Mixed',
  TEAM_BATTLE: 'Team battle',
  CHAOS: 'Chaos',
}

export function gameModeLabel(mode: string | null | undefined): string {
  if (!mode) return ''
  return GAME_MODE_LABELS[mode] ?? sentenceCase(mode)
}

/** Tailwind classes for a status chip, with dark variants. */
export const TONE_CHIP: Record<Tone, string> = {
  green: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
  amber: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300',
  gray: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
  red: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
  accent: 'bg-accent-subtle text-accent-dark dark:bg-accent-light/20 dark:text-accent-muted',
}

/** "SPEED_RACE" → "Speed race". */
export function sentenceCase(raw: string): string {
  const words = raw.replace(/[_-]+/g, ' ').trim().toLowerCase()
  return words ? words.charAt(0).toUpperCase() + words.slice(1) : ''
}

// Slug fragments that are vocabulary, not words a teacher would read.
const SLUG_SUFFIXES = /-(calcab|calcbc|act|advanced)$/
const SLUG_PREFIXES = /^(sat-topic-|sat-skill-|mcat-)/
const SMALL_WORDS = new Set(['a', 'an', 'and', 'as', 'at', 'by', 'for', 'in', 'of', 'on', 'or', 'the', 'to', 'vs'])

/**
 * Last-resort readable title for a topic slug when its real title is not
 * known (a competitive-bank slug with no Topic row, or a retired topic).
 * "chain-rule-calcab" → "Chain Rule".
 */
export function humanizeSlug(slug: string): string {
  if (isClassVocabSlug(slug)) return classVocabSlugTitle(slug)
  const core = slug.replace(SLUG_PREFIXES, '').replace(SLUG_SUFFIXES, '')
  return core
    .split('-')
    .filter(Boolean)
    .map((w, i) => (i > 0 && SMALL_WORDS.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(' ')
}

/** A topic's title from a lookup, else a humanized slug. Never the raw slug. */
export function topicLabel(
  slug: string | null | undefined,
  titles?: Map<string, string> | Record<string, string> | null,
): string {
  if (!slug) return ''
  const t = titles instanceof Map ? titles.get(slug) : titles?.[slug]
  return t || humanizeSlug(slug)
}

/**
 * The four ways to play games with a class, with one-line descriptions. One
 * vocabulary for the Class games hub (/teacher/games), the class page's
 * Class games view and the assignment dialog.
 */
export const CLASS_GAME_KINDS = {
  live: {
    label: 'Live class game',
    description: 'Start a game now. Students join with a code on any device and play as teams or a free-for-all.',
  },
  scheduled: {
    label: 'Scheduled class game',
    description: 'Put a game on the calendar. Students see it on their assignments page, and you launch it at game time.',
  },
  ranked: {
    label: 'Ranked class matches',
    description: 'During a live lesson, classmates are paired by skill for head-to-head matches that count toward their rating.',
  },
  homework: {
    label: 'Game practice (homework)',
    description: 'Timed, game-style questions each student plays on their own by a due date. Assigned like any other work.',
  },
} as const

export type ClassGameKind = keyof typeof CLASS_GAME_KINDS
