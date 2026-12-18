/**
 * Competitive "passage mode" (owner, 2026-12-18): both players get the SAME
 * MCAT passage and its questions, a fixed clock at the real exam's pace, and
 * only accuracy decides the match.
 *
 * A passage match is an ordinary Accuracy Challenge on its own topic slug
 * (`mcat-passage-<section>`), so queue pairing, the server clock, ratings,
 * recorded-run opponents and the practice bot all work unchanged. What makes
 * it a passage match is the slug and the `passageId` on every question.
 *
 * This file holds NO passage content, so browser code may import it. The
 * passages (with their answer keys) are reached only through
 * mcat-passage-match.ts, which is server-only by use.
 */
import { MCAT_SECTION_META, type MCATSection } from '@/data/mcat/types'

export const MCAT_PASSAGE_SLUG_PREFIX = 'mcat-passage-'
export const PASSAGE_SECTIONS: MCATSection[] = ['chem-phys', 'cars', 'bio-biochem', 'psych-soc']

export const passageSlug = (section: MCATSection) => `${MCAT_PASSAGE_SLUG_PREFIX}${section}`

/** The section a passage-mode slug names, or null for any other slug. */
export function passageSectionOf(slug: string | null | undefined): MCATSection | null {
  if (!slug || !slug.startsWith(MCAT_PASSAGE_SLUG_PREFIX)) return null
  const section = slug.slice(MCAT_PASSAGE_SLUG_PREFIX.length) as MCATSection
  return PASSAGE_SECTIONS.includes(section) ? section : null
}

export const isMcatPassageSlug = (slug: string | null | undefined): boolean => passageSectionOf(slug) !== null

/** "MCAT passage · Chem/Phys" for chips, history rows and share cards. */
export function passageSlugLabel(slug: string | null | undefined): string | null {
  const section = passageSectionOf(slug)
  return section ? `MCAT passage · ${MCAT_SECTION_META[section].short}` : null
}

/** A passage match is always an Accuracy Challenge, whatever the client sent. */
export function passageGameMode<T extends string>(slug: string | null | undefined, requested: T): T | 'ACCURACY_CHALLENGE' {
  return isMcatPassageSlug(slug) ? 'ACCURACY_CHALLENGE' : requested
}

/** The passage a stored question set belongs to, or null for a discrete match. */
export function passageIdOf(questions: readonly object[] | null | undefined): string | null {
  const id = (questions?.[0] as { passageId?: unknown } | undefined)?.passageId
  return typeof id === 'string' && id ? id : null
}

/**
 * The fixed clock, at the real exam's pace: a section's minutes divided by its
 * questions (95 min / 59 for the sciences, 90 / 53 for CARS, reading included),
 * times the passage's questions, rounded to the nearest half minute.
 */
export function passageTimeLimitSeconds(section: MCATSection, questionCount: number): number {
  const s = MCAT_SECTION_META[section]
  const exact = (s.minutes * 60 * questionCount) / s.questions
  return Math.max(300, Math.round(exact / 30) * 30)
}

/** What the browser may see before the match is over: no keys, no explanations. */
export interface PublicCompetitivePassage {
  id: string
  section: MCATSection
  sectionShort: string
  title: string
  passageText: string
  figure: string | null
}

