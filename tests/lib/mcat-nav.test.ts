import { describe, it, expect } from 'vitest'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { MCAT_NAV_GROUPS, mcatGroupForPath, mcatGroupHref, mcatStripMode } from '@/lib/mcat-nav'
import { mcatPlanNext } from '@/lib/mcat-plan-next'

const topic = (slug: string, isSatisfied: boolean) => ({ slug, name: `Topic ${slug}`, isSatisfied, topicPath: `/topics/${slug}`, hasLesson: true, lessonPath: `/topics/${slug}/interactive` })

describe('the MCAT map (four groups)', () => {
  it('is four groups in study order, every tool with a "when to use it"', () => {
    expect(MCAT_NAV_GROUPS.map((g) => g.id)).toEqual(['learn', 'practice', 'test', 'track'])
    for (const g of MCAT_NAV_GROUPS) {
      expect(g.purpose.length).toBeGreaterThan(20)
      for (const item of g.items) expect(item.when.length, item.title).toBeGreaterThan(15)
    }
    expect(mcatGroupHref('practice')).toBe('/mcat#practice')
  })

  it('links only to pages that exist', () => {
    const hrefs = MCAT_NAV_GROUPS.flatMap((g) => g.items.flatMap((i) => [i.href, ...(i.chips?.map((c) => c.href) ?? [])]))
    for (const href of hrefs) {
      const path = href.split(/[?#]/)[0]
      const dir = path === '/courses/mcat-prep' ? 'src/app/courses/[slug]' : `src/app${path}`
      expect(existsSync(join(process.cwd(), dir, 'page.tsx')), href).toBe(true)
    }
  })

  it('uses one name per thing', () => {
    const titles = MCAT_NAV_GROUPS.flatMap((g) => g.items.map((i) => i.title))
    expect(new Set(titles).size).toBe(titles.length)
    expect(titles).toContain('Unit test')
    expect(titles).toContain('Subject tests')
    expect(titles).toContain('Study schedules')
    expect(titles.join(' ')).not.toMatch(/cycle test|study path|unit tests/i)
  })
})

describe('where the MCAT strip shows', () => {
  it('shows on MCAT pages, lessons included', () => {
    for (const p of ['/mcat', '/mcat/qbank', '/mcat/mistakes', '/mcat-cars', '/mcat-practice', '/mcat-unit-tests', '/mcat-reference', '/courses/mcat-prep', '/topics/mcat-physics-electricity-electrostatics-mcat', '/topics/mcat-physics-electricity-electrostatics-mcat/video/brendan-cusack', '/competitive/mcat']) {
      expect(mcatStripMode(p), p).toBe('always')
    }
  })

  it('stays off timed sittings and the rest of the site', () => {
    for (const p of ['/mcat-diagnostic', '/mcat-unit-test', '/mcat-full-length', '/mcat-full-length/3', '/', '/dashboard', '/sat', '/topics/limits', '/courses/ap-biology', null]) {
      expect(mcatStripMode(p), String(p)).toBe('never')
    }
  })

  it('shows on flashcards only for a student with an MCAT study plan', () => {
    expect(mcatStripMode('/flashcards/review')).toBe('mcat-student')
    expect(mcatStripMode('/flashcards')).toBe('mcat-student')
  })

  it('marks the group the page belongs to', () => {
    expect(mcatGroupForPath('/mcat')).toBeNull()
    expect(mcatGroupForPath('/topics/mcat-cars-reasoning-mcat/interactive')).toBe('learn')
    expect(mcatGroupForPath('/flashcards/review')).toBe('learn')
    expect(mcatGroupForPath('/mcat-cars')).toBe('practice')
    expect(mcatGroupForPath('/mcat-bio-biochem')).toBe('practice')
    // "/mcat-unit-tests" (subject tests) is practice; "/mcat-unit-test" is the plan's unit test.
    expect(mcatGroupForPath('/mcat-unit-tests')).toBe('practice')
    expect(mcatGroupForPath('/mcat-unit-test')).toBe('test')
    expect(mcatGroupForPath('/mcat-score-predictor')).toBe('test')
    expect(mcatGroupForPath('/mcat/mistakes')).toBe('track')
    expect(mcatGroupForPath('/mcat-study-plans')).toBe('track')
  })
})

describe('"Next in your plan"', () => {
  const unitTest = { available: true, passed: false, path: '/mcat-unit-test', locksDiagnostic: true }

  it('no diagnostic yet: take it', () => {
    expect(mcatPlanNext(null).kind).toBe('take-diagnostic')
    expect(mcatPlanNext({ hasDiagnostic: false, recommendedTopics: [] })).toMatchObject({ kind: 'take-diagnostic', href: '/mcat-diagnostic' })
  })

  it('the first topic still to clear', () => {
    const next = mcatPlanNext({ hasDiagnostic: true, canRetakeDiagnostic: false, recommendedTopics: [topic('a', true), topic('b', false), topic('c', false)], unitTest })
    expect(next).toEqual({ kind: 'topic', label: 'Topic b', href: '/topics/b/interactive' })
  })

  it('a student who prefers video goes to the video lesson', () => {
    const next = mcatPlanNext({ hasDiagnostic: true, recommendedTopics: [{ ...topic('b', false), hasVideoLesson: true, videoPreferred: true }], unitTest })
    expect(next.href).toBe('/topics/b/video')
  })

  it('every topic cleared: the unit test, then the next diagnostic', () => {
    const topics = [topic('a', true), topic('b', true)]
    expect(mcatPlanNext({ hasDiagnostic: true, canRetakeDiagnostic: false, recommendedTopics: topics, unitTest })).toEqual({ kind: 'unit-test', label: 'Unit test', href: '/mcat-unit-test' })
    expect(mcatPlanNext({ hasDiagnostic: true, canRetakeDiagnostic: true, recommendedTopics: topics, unitTest: { ...unitTest, passed: true } })).toMatchObject({ kind: 'next-diagnostic', href: '/mcat-diagnostic' })
    // A teacher waived the gate: the diagnostic is open without the unit test.
    expect(mcatPlanNext({ hasDiagnostic: true, canRetakeDiagnostic: true, recommendedTopics: topics, unitTest }).kind).toBe('next-diagnostic')
  })
})
