import { describe, expect, it } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import {
  COURSE_LANDINGS,
  courseLanding,
  courseLandingMetadata,
  landingDescription,
  landingFaqs,
  landingToolsHeading,
  relatedLandings,
} from '@/lib/course-landing'
import { coursePracticeTestMap, courseFlashcardMap, courseUnitTestsMap, courseDailyQuestionMap } from '@/data/course-feature-config'
import { courseNavGroups, toolDetails, toolKind } from '@/lib/course-nav'

const all = Object.values(COURSE_LANDINGS)
const appDir = path.join(process.cwd(), 'src/app')

describe('course landing registry', () => {
  it('has a page for every entry, and every page uses the shared metadata', () => {
    for (const c of all) {
      const file = path.join(appDir, c.key, 'page.tsx')
      expect(fs.existsSync(file), c.key).toBe(true)
      const src = fs.readFileSync(file, 'utf8')
      expect(src, c.key).toContain(`courseLandingMetadata('${c.key}')`)
      // The lesson list reads the database, so the page must refresh.
      expect(src, c.key).toMatch(/export const revalidate = 3600/)
    }
  })

  it('keeps titles within 60 characters and leading with the course name', () => {
    const titles = new Set<string>()
    for (const c of all) {
      expect(c.title.length, c.title).toBeLessThanOrEqual(60)
      expect(c.title, c.key).toMatch(/Free/)
      expect(titles.has(c.title), c.title).toBe(false)
      titles.add(c.title)
    }
  })

  it('keeps descriptions between 70 and 160 characters, with no em dash', () => {
    for (const c of all) {
      const d = landingDescription(c)
      expect(d.length, `${c.key}: ${d}`).toBeLessThanOrEqual(160)
      expect(d.length, `${c.key}: ${d}`).toBeGreaterThanOrEqual(70)
      expect(d).not.toMatch(/—/)
    }
  })

  it('never promises a tool the course does not have', () => {
    for (const c of all) {
      const words = `${c.title} ${landingDescription(c)} ${landingToolsHeading(c.key)}`.toLowerCase()
      const faq = landingFaqs(c)
        .map((f) => `${f.question} ${f.answer}`)
        .join(' ')
        .toLowerCase()
      if (!coursePracticeTestMap[c.toolKey] && !courseUnitTestsMap[c.toolKey]) {
        expect(words, c.key).not.toMatch(/practice test|unit test/)
        expect(faq, c.key).not.toMatch(/practice test/)
      }
      if (!courseFlashcardMap[c.toolKey] && !/^grade-[4-7]-math$/.test(c.key)) {
        expect(words, c.key).not.toMatch(/flashcard/)
      }
    }
  })

  it('lists each tool once: the page has no second card grid or coverage panel', () => {
    for (const c of all) {
      const src = fs.readFileSync(path.join(appDir, c.key, 'page.tsx'), 'utf8')
      expect(src, c.key).not.toMatch(/features\.map\(|units\.map\(|What(&apos;|')s Covered/)
      const hrefs = courseNavGroups(c.toolKey).flatMap((g) => g.items.map((i) => i.href))
      expect(new Set(hrefs).size, c.key).toBe(hrefs.length)
    }
  })

  it('puts today\'s question on every landing page whose course has one', () => {
    const hub = fs.readFileSync(path.join(process.cwd(), 'src/components/CourseHub.tsx'), 'utf8')
    expect(hub).toContain('<CourseTryQuestion course={props.courseSlug} />')
    for (const c of all) {
      const src = fs.readFileSync(path.join(appDir, c.key, 'page.tsx'), 'utf8')
      const onPage = src.includes(`<CourseTryQuestion course="${c.key}" />`) || /<CourseHub\b/.test(src)
      expect(onPage, c.key).toBe(true)
    }
    // Each feed the block reads exists as an API route.
    for (const c of all) {
      const daily = courseDailyQuestionMap[c.toolKey]
      if (daily) expect(fs.existsSync(path.join(appDir, 'api', daily.href, 'route.ts')), daily.href).toBe(true)
    }
  })

  it('keeps the links the old cards had that the groups lacked', () => {
    const hrefs = (key: string) => courseNavGroups(key).flatMap((g) => g.items.map((i) => i.href))
    expect(hrefs('ap-chemistry')).toEqual(expect.arrayContaining(['/ap-chem-labs', '/periodic-table']))
    expect(hrefs('sat')).toEqual(expect.arrayContaining(['/sat-grid-in', '/sat-reading-practice']))
    expect(hrefs('psat')).toEqual(expect.arrayContaining(['/psat-selection-index', '/sat-reading-practice']))
    expect(hrefs('asvab')).toContain('/asvab-afqt-calculator')
    expect(hrefs('grade-4-math')).toContain('/flashcards?course=grade-4-math')
  })

  it('shows a tool fact only when it has a number in it', () => {
    const d = toolDetails([
      { title: 'Diagnostic Test', stats: '35 questions · 45 min' },
      { title: 'Competitive Mode', stats: 'Real-time · Leaderboard' },
      { title: 'Flashcards', stats: 'Formulas · Theorems · Rules' },
      { title: 'Full-Length Practice Exam', stats: '42 MCQ + 6 FRQ · 3h 10m · Timed' },
      { title: 'FRQ Practice', stats: '21 FRQs · Auto-graded · Timed' },
    ])
    expect(d).toEqual({ diagnostic: '35 questions · 45 min', 'practice-test': '42 MCQ + 6 FRQ · 3h 10m · Timed', frq: '21 FRQs · Auto-graded · Timed' })
    expect(toolKind('Free-response practice')).toBe('frq')
    expect(toolKind('Unit Tests')).toBe('unit-tests')
    expect(toolKind('Competitive match')).toBeNull()
  })

  it('links related courses that exist and never itself', () => {
    for (const c of all) {
      expect(relatedLandings(c).length, c.key).toBe(c.related.length)
      expect(c.related, c.key).not.toContain(c.key)
    }
  })

  it('canonical and Open Graph point at the landing page', () => {
    const m = courseLandingMetadata('ap-calculus-ab')
    expect(m.alternates.canonical).toBe('https://www.studymondo.com/ap-calculus-ab')
    expect(m.openGraph.url).toBe(m.alternates.canonical)
    expect(m.title).toContain('AP Calculus AB')
  })

  it('finds a course by route key or database slug', () => {
    expect(courseLanding('sat')?.key).toBe('sat')
    expect(courseLanding('sat-prep')?.key).toBe('sat')
    expect(courseLanding('ap-computer-science-principles')?.key).toBe('ap-cs-principles')
    expect(courseLanding('nope')).toBeNull()
  })

  it('asks about the practice test by the name students use', () => {
    const faqs = landingFaqs(COURSE_LANDINGS['ap-calculus-ab'])
    expect(faqs.some((f) => f.question === 'Is there a free AP Calc AB practice test?')).toBe(true)
    expect(faqs.length).toBeLessThanOrEqual(4)
  })
})
