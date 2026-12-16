/**
 * Topic slug for a class's vocabulary match: `class-vocab:<classroomId>:<deck>`,
 * where deck is 'sat', 'asvab' or 'all'. Its questions come from the words the
 * class has been given (src/lib/class-vocab-match.ts), so it only means
 * something inside a class match pool. Pure and client-safe.
 */
export type ClassVocabDeck = 'sat' | 'asvab' | 'all'

const PREFIX = 'class-vocab:'
/** Fewer released words than this would be the same handful of questions over and over. */
export const MIN_CLASS_VOCAB_WORDS = 8

export function classVocabSlug(classroomId: string, deck: ClassVocabDeck): string {
  return `${PREFIX}${classroomId}:${deck}`
}

export function isClassVocabSlug(slug: string | null | undefined): boolean {
  return !!slug && slug.startsWith(PREFIX)
}

export function parseClassVocabSlug(slug: string | null | undefined): { classroomId: string; deck: ClassVocabDeck } | null {
  const m = /^class-vocab:([A-Za-z0-9_-]+):(sat|asvab|all)$/.exec(slug ?? '')
  return m ? { classroomId: m[1], deck: m[2] as ClassVocabDeck } : null
}

/** "SAT vocabulary"; also the label wherever a match's topic is shown. */
export function classVocabTitle(deck: ClassVocabDeck | undefined): string {
  return deck === 'sat' ? 'SAT vocabulary' : deck === 'asvab' ? 'ASVAB vocabulary' : 'Class vocabulary'
}

export function classVocabSlugTitle(slug: string): string {
  return classVocabTitle(parseClassVocabSlug(slug)?.deck)
}
