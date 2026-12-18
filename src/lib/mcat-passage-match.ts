/**
 * Passage mode: choosing a passage and turning it into a match. Imports the
 * passage bank WITH its answer keys, so only server code may import this file
 * (routes and question generation). Browser code uses mcat-passage-slug.ts.
 */
import { COMPETITIVE_PASSAGES } from '@/data/mcat/competitive-passages/passages'
import { MCAT_SECTION_META, type MCATPassage, type MCATSection } from '@/data/mcat/types'
import { passageSlug, passageTimeLimitSeconds, PASSAGE_SECTIONS, type PublicCompetitivePassage } from '@/lib/mcat-passage-slug'
import type { MatchQuestion } from '@/lib/competitive-utils'

export * from '@/lib/mcat-passage-slug'

export function passagesForSection(section: MCATSection, all: readonly MCATPassage[] = COMPETITIVE_PASSAGES): MCATPassage[] {
  return all.filter((p) => p.section === section)
}

/**
 * One passage for a match: any the players have not seen; when they have seen
 * them all, the one seen longest ago (`avoid` is most recent first).
 */
export function pickPassage(
  section: MCATSection,
  avoid: readonly string[] = [],
  all: readonly MCATPassage[] = COMPETITIVE_PASSAGES,
  random: () => number = Math.random,
): MCATPassage | null {
  const pool = passagesForSection(section, all)
  if (pool.length === 0) return null
  const fresh = pool.filter((p) => !avoid.includes(p.id))
  if (fresh.length > 0) return fresh[Math.floor(random() * fresh.length)]
  // All seen: the one seen longest ago (highest index in the most-recent-first list).
  return [...pool].sort((a, b) => avoid.indexOf(b.id) - avoid.indexOf(a.id))[0]
}

/**
 * The passage's questions as match questions, in written order and with the
 * options as written (passage keys are position-balanced, so no shuffle).
 */
export function passageMatchQuestions(passage: MCATPassage): MatchQuestion[] {
  return passage.questions.map((q, i) => ({
    id: i,
    question: q.question,
    options: [...q.options],
    correctAnswer: q.correctAnswer,
    answerIndex: q.correctAnswer,
    explanation: q.explanation,
    difficulty: 'medium',
    type: 'multiple-choice',
    passageId: passage.id,
  }))
}

export function publicCompetitivePassage(id: string, all: readonly MCATPassage[] = COMPETITIVE_PASSAGES): PublicCompetitivePassage | null {
  const p = all.find((x) => x.id === id)
  if (!p) return null
  return { id: p.id, section: p.section, sectionShort: MCAT_SECTION_META[p.section].short, title: p.title, passageText: p.passageText, figure: p.figure ?? null }
}

/** What the picker shows for each section: how many passages, and the clock. */
export interface PassageSectionInfo {
  section: MCATSection
  slug: string
  short: string
  name: string
  passages: number
  /** Clock for a typical passage in this section, in seconds. */
  typicalSeconds: number
}

export function passageSectionInfo(all: readonly MCATPassage[] = COMPETITIVE_PASSAGES): PassageSectionInfo[] {
  return PASSAGE_SECTIONS.map((section) => {
    const pool = passagesForSection(section, all)
    const counts = pool.map((p) => p.questions.length).sort((a, b) => a - b)
    const typical = counts.length ? counts[counts.length >> 1] : section === 'cars' ? 6 : 5
    return {
      section,
      slug: passageSlug(section),
      short: MCAT_SECTION_META[section].short,
      name: MCAT_SECTION_META[section].name,
      passages: pool.length,
      typicalSeconds: passageTimeLimitSeconds(section, typical),
    }
  })
}
