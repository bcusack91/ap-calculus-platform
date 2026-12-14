import { existsSync } from 'fs'
import path from 'path'
import { describe, expect, it } from 'vitest'
import { courseHubPaths } from '@/data/course-metadata'
import { MCAT_NAV_GROUPS } from '@/lib/mcat-nav'
import { courseNavGroups, courseNavKey, isMcatCourse } from './course-nav'

const APP = path.resolve(__dirname, '../app')

/** Does a site path resolve to a page in src/app? (/courses/<slug> is dynamic.) */
function routeExists(href: string): boolean {
  const p = href.split(/[?#]/)[0]
  if (/^\/courses\/[^/]+$/.test(p)) return true
  return existsSync(path.join(APP, p, 'page.tsx'))
}

const SLUGS = Object.keys(courseHubPaths)

describe('course-nav', () => {
  it('resolves the -prep and CSP aliases to their config keys', () => {
    expect(courseNavKey('sat-prep')).toBe('sat')
    expect(courseNavKey('act-prep')).toBe('act')
    expect(courseNavKey('mcat-prep')).toBe('mcat')
    expect(courseNavKey('ap-cs-principles')).toBe('ap-computer-science-principles')
    expect(courseNavKey('ap-biology')).toBe('ap-biology')
  })

  it('MCAT keeps its own hand-written map', () => {
    expect(isMcatCourse('mcat-prep')).toBe(true)
    expect(courseNavGroups('mcat-prep')).toBe(MCAT_NAV_GROUPS)
    expect(courseNavGroups('mcat')).toBe(MCAT_NAV_GROUPS)
  })

  it.each(SLUGS)('%s: at least one group, no empty groups, groups in order', (slug) => {
    const groups = courseNavGroups(slug)
    expect(groups.length).toBeGreaterThan(0)
    for (const g of groups) expect(g.items.length).toBeGreaterThan(0)
    const order = ['learn', 'practice', 'test', 'track']
    const ids = groups.map((g) => g.id)
    expect([...ids].sort((a, b) => order.indexOf(a) - order.indexOf(b))).toEqual(ids)
  })

  it.each(SLUGS)('%s: no duplicate links, and every link is a real page', (slug) => {
    const hrefs = courseNavGroups(slug).flatMap((g) => g.items.map((i) => i.href))
    expect(new Set(hrefs).size).toBe(hrefs.length)
    for (const href of hrefs) expect(routeExists(href), href).toBe(true)
  })

  it('a course with a diagnostic lists it under Test', () => {
    const test = courseNavGroups('ap-biology').find((g) => g.id === 'test')
    expect(test?.items.some((i) => i.title === 'Diagnostic')).toBe(true)
  })

  it('SAT gets its practice-set builder and mistake log', () => {
    const hrefs = courseNavGroups('sat-prep').flatMap((g) => g.items.map((i) => i.href))
    expect(hrefs).toContain('/sat/qbank')
    expect(hrefs).toContain('/sat/mistakes')
    expect(hrefs).toContain('/courses/sat-prep')
  })

  it('student-facing text has no em dashes', () => {
    for (const slug of SLUGS) {
      for (const g of courseNavGroups(slug)) {
        expect(g.purpose).not.toContain('—')
        for (const i of g.items) {
          expect(i.title).not.toContain('—')
          expect(i.when).not.toContain('—')
        }
      }
    }
  })
})
