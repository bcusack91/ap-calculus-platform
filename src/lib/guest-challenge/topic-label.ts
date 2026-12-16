import { classVocabSlugTitle, isClassVocabSlug } from '@/lib/class-vocab-slug'

/**
 * Human labels for competitive topic slugs (client-safe table + humanizer).
 * Used by challenge pages, share cards and notification copy.
 */
export const CHALLENGE_TOPIC_LABELS: Record<string, string> = {
  'the-unit-circle': 'Unit Circle',
  derivatives: 'Derivatives',
  limits: 'Limits',
  integrals: 'Integrals',
  algebra: 'Algebra 1',
  'algebra-1': 'Algebra 1',
  algebra2: 'Algebra 2',
  geometry: 'Geometry',
  precalc: 'AP® Precalculus',
  'ap-precalculus': 'AP® Precalculus',
  'ap-calculus-ab': 'AP® Calculus AB',
  'ap-calculus-bc': 'AP® Calculus BC',
  'ap-chemistry': 'AP® Chemistry',
  'ap-biology': 'AP® Biology',
  'ap-psychology': 'AP® Psychology',
  'ap-statistics': 'AP® Statistics',
  'ap-physics1': 'AP® Physics 1',
  'ap-physics2': 'AP® Physics 2',
  'sat-math': 'SAT® Math',
  'sat-reading': 'SAT® Reading and Writing',
  'act-math': 'ACT® Math',
  'act-science': 'ACT® Science',
  ochem: 'Organic Chemistry',
  asvab: 'ASVAB',
  mcat: 'MCAT®',
}

/** A readable label for any slug: the table, else "some-topic-slug" → "Some Topic Slug". */
export function humanizeTopicSlug(slug: string): string {
  if (isClassVocabSlug(slug)) return classVocabSlugTitle(slug)
  if (CHALLENGE_TOPIC_LABELS[slug]) return CHALLENGE_TOPIC_LABELS[slug]
  return slug
    .replace(/^multi:/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .replace(/^Ap /, 'AP® ')
    .trim()
}
