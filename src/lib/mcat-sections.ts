/**
 * The MCAT lessons, by exam section (owner, 2026-12-04: the Learn page listed
 * every category, an overview, tools and every topic at once). The Learn page
 * (/courses/mcat-prep) is five section cards; each opens that section's page
 * (/categories/<slug>), which lists its subjects with their lessons.
 *
 * Keyed by the DB Category slug. A category not listed here still shows, with
 * its own name as the short label.
 */
export const MCAT_COURSE_SLUG = 'mcat-prep'

export const MCAT_SECTION_LABELS: Record<string, { short: string; blurb: string }> = {
  'mcat-chem-phys-foundations': { short: 'Chem/Phys', blurb: 'General chemistry, organic chemistry, physics and biochemistry.' },
  'mcat-cars': { short: 'CARS', blurb: 'Reading passages from the humanities and social sciences, and the reasoning they test.' },
  'mcat-bio-biochem-foundations': { short: 'Bio/Biochem', blurb: 'Cells, molecular biology, genetics, organ systems and microbiology.' },
  'mcat-psych-soc-foundations': { short: 'Psych/Soc', blurb: 'Psychology, sociology and the biology behind behavior.' },
  'mcat-strategy': { short: 'Strategy', blurb: 'How to work a science passage, plan your study and handle test day.' },
}

export function mcatSectionHref(categorySlug: string): string {
  return `/categories/${categorySlug}`
}

export interface McatSectionSummary {
  slug: string
  name: string
  icon: string | null
  /** Subjects in the section (General Chemistry, Organic Chemistry, …). */
  subjects: number
  /** Lessons: a subject's subtopics, or the subject itself when it has none. */
  lessons: number
}

/** Counts for a section card from its subjects' subtopic counts. */
export function summarizeMcatSection(cat: { slug: string; name: string; icon: string | null; topics: { subtopicCount: number }[] }): McatSectionSummary {
  return {
    slug: cat.slug,
    name: cat.name,
    icon: cat.icon,
    subjects: cat.topics.length,
    lessons: cat.topics.reduce((n, t) => n + Math.max(1, t.subtopicCount), 0),
  }
}
