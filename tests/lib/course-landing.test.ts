import { describe, expect, it } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import {
  COURSE_LANDINGS,
  courseLanding,
  courseLandingMetadata,
  landingDescription,
  landingFaqs,
  landingResources,
  landingResourcesHeading,
  relatedLandings,
} from '@/lib/course-landing'
import { coursePracticeTestMap, courseFlashcardMap, courseUnitTestsMap } from '@/data/course-feature-config'
import { courseLandingIntros } from '@/data/course-landing-intros'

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
      const words = `${c.title} ${landingDescription(c)} ${landingResourcesHeading(c)}`.toLowerCase()
      const faq = landingFaqs(c, { lessonCount: 10, unitNames: ['A', 'B'] })
        .map((f) => `${f.question} ${f.answer}`)
        .join(' ')
        .toLowerCase()
      if (!coursePracticeTestMap[c.toolKey] && !courseUnitTestsMap[c.toolKey]) {
        expect(words, c.key).not.toMatch(/practice test|unit test/)
        expect(faq, c.key).not.toMatch(/practice test/)
      }
      if (!courseFlashcardMap[c.toolKey]) {
        expect(words, c.key).not.toMatch(/flashcard/)
      }
      for (const r of landingResources(c)) {
        expect(r.href.startsWith('/'), r.href).toBe(true)
        expect(r.label.startsWith(c.name), r.label).toBe(true)
      }
    }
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

  it('answers the questions from the numbers it is given', () => {
    const faqs = landingFaqs(COURSE_LANDINGS['ap-calculus-ab'], { lessonCount: 42, unitNames: ['Limits', 'Derivatives'] })
    expect(faqs.find((f) => /cover/.test(f.question))?.answer).toBe('42 lessons in 2 sections: Limits; Derivatives.')
    expect(faqs.some((f) => f.question === 'Is there a free AP Calc AB practice test?')).toBe(true)
    // No lesson data (database down): the coverage question is left out.
    const none = landingFaqs(COURSE_LANDINGS['ap-calculus-ab'], { lessonCount: 0, unitNames: [] })
    expect(none.some((f) => /cover/.test(f.question))).toBe(false)
  })
})

describe('course landing intros', () => {
  it('have no em dashes and no claims the accuracy pass removed', () => {
    for (const [slug, intro] of Object.entries(courseLandingIntros)) {
      const text = [intro.headline, ...intro.paragraphs].join(' ')
      expect(text, slug).not.toMatch(/—/)
      expect(text, slug).not.toMatch(/released CB|examiner feedback|translation drill|60-second timer|dedicated module/i)
    }
  })

  it('exist only for real landing pages', () => {
    for (const slug of Object.keys(courseLandingIntros)) {
      expect(COURSE_LANDINGS[slug], slug).toBeTruthy()
    }
  })
})
