// @vitest-environment jsdom
/**
 * The MCAT Learn page (owner, 2026-12-04: "too much going on"): five section
 * cards and nothing else; a section's page lists its subjects and lessons.
 */
import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, cleanup, within } from '@testing-library/react'
import type { ReactNode } from 'react'

vi.mock('next/link', () => ({
  default: ({ href, children, ...rest }: { href: string; children: ReactNode }) => <a href={href} {...rest}>{children}</a>,
}))

import { McatLessonsHome, McatSectionLessons } from '@/components/mcat/McatLessonSections'
import { MCAT_SECTION_LABELS, summarizeMcatSection } from '@/lib/mcat-sections'
import { mcatGroupForPath, mcatStripMode } from '@/lib/mcat-nav'

afterEach(cleanup)

const SECTIONS = [
  { slug: 'mcat-chem-phys-foundations', name: 'Chemical & Physical Foundations' },
  { slug: 'mcat-cars', name: 'Critical Analysis & Reasoning Skills (CARS)' },
  { slug: 'mcat-bio-biochem-foundations', name: 'Biological & Biochemical Foundations' },
  { slug: 'mcat-psych-soc-foundations', name: 'Psychological, Social & Biological Foundations' },
  { slug: 'mcat-strategy', name: 'MCAT Strategy & Test Day' },
]

describe('MCAT Learn page', () => {
  it('counts a subject with no lessons of its own as one lesson', () => {
    expect(summarizeMcatSection({ slug: 'mcat-strategy', name: 'Strategy', icon: null, topics: [{ subtopicCount: 4 }, { subtopicCount: 0 }, { subtopicCount: 0 }] })).toMatchObject({ subjects: 3, lessons: 6 })
  })

  it('is one card per section, each to its section page, and no lesson links', () => {
    render(<McatLessonsHome sections={SECTIONS.map((s, i) => ({ ...s, icon: null, subjects: i + 1, lessons: 10 + i }))} />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('MCAT lessons')
    const links = screen.getAllByRole('link')
    expect(links.map((l) => l.getAttribute('href'))).toEqual(SECTIONS.map((s) => `/categories/${s.slug}`))
    expect(links[0]).toHaveTextContent('1 subject · 10 lessons')
    expect(Object.keys(MCAT_SECTION_LABELS)).toEqual(SECTIONS.map((s) => s.slug))
  })
})

describe('an MCAT section page', () => {
  const view = () =>
    render(
      <McatSectionLessons
        current="mcat-chem-phys-foundations"
        name="Chemical & Physical Foundations"
        description="General chemistry, organic chemistry, physics, and biochemistry for the MCAT"
        sections={SECTIONS}
        subjects={[
          { slug: 'mcat-general-chemistry-mcat', title: 'General Chemistry', lessons: [{ slug: 'mcat-gc-a', title: 'Atomic Structure' }, { slug: 'mcat-gc-b', title: 'Thermodynamics' }] },
          { slug: 'mcat-lab-methods-mcat', title: 'Lab Methods', lessons: [] },
        ]}
      />,
    )

  it('lists each subject with its lessons one click away', () => {
    view()
    const subject = within(screen.getByRole('region', { name: /General Chemistry/ }))
    expect(subject.getAllByRole('link').map((l) => l.getAttribute('href'))).toEqual(['/topics/mcat-gc-a', '/topics/mcat-gc-b'])
    expect(subject.getByText('2 lessons')).toBeInTheDocument()
    // A subject with no lessons of its own is the lesson.
    expect(screen.getByRole('link', { name: 'Lab Methods' })).toHaveAttribute('href', '/topics/mcat-lab-methods-mcat')
  })

  it('switches between the five sections and leads back to the Learn page', () => {
    view()
    const tabs = within(screen.getByRole('navigation', { name: 'MCAT sections' })).getAllByRole('link')
    expect(tabs.map((t) => t.textContent)).toEqual(['Chem/Phys', 'CARS', 'Bio/Biochem', 'Psych/Soc', 'Strategy'])
    expect(tabs[0]).toHaveAttribute('aria-current', 'page')
    expect(tabs[1]).toHaveAttribute('href', '/categories/mcat-cars')
    expect(screen.getByRole('link', { name: /All MCAT sections/ })).toHaveAttribute('href', '/courses/mcat-prep')
  })

  it('carries the MCAT strip, under Learn; other courses\' category pages do not', () => {
    expect(mcatStripMode('/categories/mcat-cars')).toBe('always')
    expect(mcatGroupForPath('/categories/mcat-cars')).toBe('learn')
    expect(mcatStripMode('/categories/limits')).toBe('never')
  })
})
