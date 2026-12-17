/**
 * Every course's unit tests: versions share no question, each topic keeps some
 * back for "Fix what you missed", and every topic has a recap to show.
 */
import { describe, it, expect } from 'vitest'
import fs from 'fs'
import path from 'path'
import { coursesWithUnitTests } from '@/lib/unit-tests/course-units'
import { loadRecaps } from '@/lib/unit-tests/recaps-server'
import { generateShownUnitTest, generateUnitTest, reviewTopic, splitUnitPool, unitPool, type CourseUnitTestConfig } from '@/lib/unit-tests/engine'
import { ACT_REBUILD_TOPICS } from '@/lib/act-rebuild-topics'
import { unitTestVersion, type UnitTestRecord } from '@/lib/unit-tests/repeats'
import { missedByTopic, nextVersion, pickPractice, planReview, seenQuestions, stemKey, versionStatuses, type TakenVersion } from '@/lib/unit-tests/review'

const DIR = path.resolve(__dirname, '../../src/data/unit-tests')
const CONFIGS: [string, CourseUnitTestConfig][] = []
for (const f of fs.readdirSync(DIR).filter((f) => f.endsWith('.ts') && !f.includes('supplement'))) {
  const m = (await import(`../../src/data/unit-tests/${f.replace('.ts', '')}.ts`)) as Record<string, unknown>
  const c = Object.values(m).find((v): v is CourseUnitTestConfig => !!v && typeof v === 'object' && 'units' in v && 'pool' in v)
  if (c) CONFIGS.push([c.courseSlug, c])
}
/** Courses whose questions had five-word explanations until src/data/unit-tests/explanations. */
const THIN = { 'algebra-1': 1, 'algebra-2': 1, geometry: 1, 'grade-8-math': 1, 'organic-chemistry-1': 1, 'organic-chemistry-2': 1, 'pre-algebra': 1, psat: 1 }
const HG = new Map(CONFIGS).get('ap-human-geography')!
const UNIT = HG.units[2].id

describe('versions', () => {
  it('covers every course with unit tests', () => {
    expect(CONFIGS.map(([s]) => s).sort()).toEqual(coursesWithUnitTests().sort())
  })

  it.each(CONFIGS)('%s: four versions that share nothing', (slug, c) => {
    for (const u of c.units) {
      const { versions, reserve } = splitUnitPool(c, u.id)
      const stems = [...versions.flat(), ...reserve].map((q) => stemKey(q.question))
      expect(new Set(stems).size, u.id).toBe(stems.length)
      expect(stems.length).toBe(unitPool(c, u.id).length)
      // ASVAB subtests are 10 to 15 questions on the real test; everything else is 12.
      for (const v of versions) expect(v.length, `${slug} ${u.id}`).toBeGreaterThanOrEqual(slug === 'asvab' ? 9 : 12)
      expect(new Set(versions.map((v) => v.length)).size).toBe(1)
    }
  })

  it.each(CONFIGS)('%s: every topic has new questions for the review, and a recap', async (slug, c) => {
    const recaps = await loadRecaps(slug)
    if (slug in THIN) for (const q of c.pool) expect(q.explanation.split(/\s+/).length, q.question).toBeGreaterThanOrEqual(8)
    for (const topic of new Set(c.units.flatMap((u) => unitPool(c, u.id).map((q) => reviewTopic(c, q.topicSlug))))) {
      const held = c.units.flatMap((u) => splitUnitPool(c, u.id).reserve).filter((q) => reviewTopic(c, q.topicSlug) === topic)
      // Two small mixed-review topics at the end of BC borrow from later versions.
      if (!/^(bc-exam-strategies|review-connections)-/.test(topic)) expect(held.length, topic).toBeGreaterThanOrEqual(2)
      expect(recaps[topic]?.points?.length, `recap for ${topic}`).toBeGreaterThanOrEqual(3)
    }
  })

  it('layout 1 never draws the questions added since, so old attempts rebuild unchanged', () => {
    for (const [, c] of CONFIGS) {
      const added = new Set(c.pool.filter((q) => q.addedIn).map((q) => q.question))
      const before = { ...c, pool: c.pool.filter((q) => !q.addedIn) }
      for (const u of c.units) {
        if (!unitPool(before, u.id).length) continue // replaced outright: ACT English and Reading
        const old = generateShownUnitTest(c, u.id, 3, 1)
        expect(old.questions.some((q) => added.has(q.question))).toBe(false)
        expect(old).toEqual(generateShownUnitTest(before, u.id, 3, 1))
      }
    }
  })
})

const took = (variant: number, over: Partial<TakenVersion> = {}): TakenVersion => ({ unitId: UNIT, variant, layout: 2, percentage: 50, completedAt: `2026-12-0${variant}T00:00:00Z`, ...over })

describe('layout 1, frozen', () => {
  it('still deals exactly what it dealt before December 2026', () => {
    const pool = Array.from({ length: 50 }, (_, i) => ({ question: `Q${i}`, options: ['a', 'b', 'c', 'd'], correctAnswer: 0, explanation: '', domain: 'u', topicSlug: 't' }))
    const c = { ...HG, pool, units: [{ ...HG.units[0], id: 'u' }] }
    expect([1, 2, 3, 4].map((v) => generateUnitTest(c, 'u', v, 1).questions.map((q) => q.question.slice(1)).join(' '))).toMatchInlineSnapshot(`
      [
        "36 33 30 21 43 31 14 42 38 27 6 34",
        "33 20 17 37 18 44 32 11 5 46 4 40",
        "15 14 12 18 7 2 45 6 40 39 44 37",
        "0 19 16 29 46 22 1 7 11 26 25 30",
      ]
    `)
  })
})

describe('ACT English and Reading', () => {
  const act = new Map(CONFIGS).get('act-prep')!
  it.each(['english', 'reading'])('%s: the nine rebuilt topics, 14 questions each, in every version a spread of topics', (id) => {
    const pool = unitPool(act, id)
    const topics = ACT_REBUILD_TOPICS.filter((t) => t.section === id).map((t) => t.slug)
    expect([...new Set(pool.map((q) => q.topicSlug))].sort()).toEqual([...topics].sort())
    for (const t of topics) expect(pool.filter((q) => q.topicSlug === t), t).toHaveLength(14)
    const { versions } = splitUnitPool(act, id)
    for (const v of versions) expect(new Set(v.map((q) => q.topicSlug)).size).toBeGreaterThanOrEqual(6)
    // Equally hard, so scores on two versions can be compared.
    for (const level of [0, 1, 2]) {
      const counts = versions.map((v) => v.filter((q) => q.level === level).length)
      expect(Math.max(...counts) - Math.min(...counts), `level ${level}: ${counts}`).toBeLessThanOrEqual(1)
    }
  })
  it('an attempt on the old questions marks nothing as seen', () => {
    expect(seenQuestions(act, [took(1, { unitId: 'english', layout: 1 })]).size).toBe(0)
  })
})

describe('the teacher report', () => {
  const rec = (id: string, day: number, over: Partial<UnitTestRecord> = {}): UnitTestRecord => ({ id, courseSlug: 'ap-human-geography', unitId: UNIT, variant: 1, layout: 2, stems: ['a', 'b', 'c'], completedAt: new Date(2026, 11, day), ...over })
  it('says how many questions were seen before, whatever the version is called', () => {
    const h = [rec('1', 1), rec('2', 2, { variant: 2, stems: ['c', 'd', 'e'] }), rec('3', 3)]
    expect(h.map((r) => unitTestVersion(r, h).repeats)).toEqual([0, 1, 'all'])
  })
  it('matches older attempts by version only', () => {
    const h = [rec('1', 1, { layout: 1, stems: [] }), rec('2', 2, { layout: 1, stems: [] }), rec('3', 3)]
    expect(h.map((r) => unitTestVersion(r, h).repeats)).toEqual([0, 'all', 0])
  })
  it('never calls a plan test a repeat: each one is a fresh draw', () => {
    const h = [rec('1', 1, { unitId: 'ap-human-geo-cycle-x', stems: [] }), rec('2', 2, { unitId: 'ap-human-geo-cycle-x', stems: [] })]
    expect(unitTestVersion(h[1], h)).toEqual({ version: null, repeats: 0 })
  })
})

describe('new versions and repeats', () => {
  it('trusts the questions an attempt kept over its version number', () => {
    const stems = generateUnitTest(HG, UNIT, 2).questions.map((q) => stemKey(q.question))
    const t = [took(1, { stems })] // the pool was edited since, and this is version 2 now
    const s = versionStatuses(HG, UNIT, t, seenQuestions(HG, t))
    expect(s.map((x) => x.repeats)).toEqual([0, 12, 0, 0])
    expect(s.map((x) => x.lastScore)).toEqual([null, 50, null, null])
  })

  it('offers an untaken version first, then the one taken longest ago', () => {
    const statuses = (t: TakenVersion[]) => versionStatuses(HG, UNIT, t, seenQuestions(HG, t))
    expect(nextVersion(statuses([]))).toMatchObject({ variant: 1, repeats: 0, lastScore: null })
    expect(nextVersion(statuses([took(1), took(2)]))).toMatchObject({ variant: 3, repeats: 0 })
    const all = statuses([took(1), took(2), took(3), took(4)])
    expect(all.every((s) => s.repeats === s.total)).toBe(true)
    expect(nextVersion(all)).toMatchObject({ variant: 1, lastScore: 50 })
  })

  it('counts questions met on an old-layout test as repeats', () => {
    const t = [took(1, { layout: 1 })]
    const total = versionStatuses(HG, UNIT, t, seenQuestions(HG, t)).reduce((n, s) => n + s.repeats, 0)
    expect(total).toBeGreaterThan(0)
    expect(total).toBeLessThanOrEqual(12)
    expect(versionStatuses(HG, UNIT, t, seenQuestions(HG, t)).every((s) => s.lastScore === null)).toBe(true)
  })

  it('ignores a unit that no longer exists', () => {
    expect(seenQuestions(HG, [took(1, { unitId: 'gone' })]).size).toBe(0)
  })
})

describe('the review', () => {
  const test = generateShownUnitTest(HG, UNIT, 1)
  const blank = test.questions.map(() => null)
  const seen = seenQuestions(HG, [took(1)])

  it('reviews the topics missed most, three at a time, with skipped questions counted', () => {
    const first = planReview(HG, test, blank, seen)
    expect(first.topics.length).toBeLessThanOrEqual(3)
    const sizes = first.topics.map((t) => t.missed.length)
    expect(sizes).toEqual([...sizes].sort((a, b) => b - a))
    expect(first.topics.reduce((n, t) => n + t.missed.length, 0) + missedByTopic(HG, test, blank).slice(3).reduce((n, t) => n + t.missed.length, 0)).toBe(test.questions.length)
    const after = planReview(HG, test, blank, seen, new Set(first.topics.map((t) => t.topic)))
    expect(after.topics.map((t) => t.topic)).not.toContain(first.topics[0].topic)
  })

  it('a perfect score has nothing to review', () => {
    expect(planReview(HG, test, test.questions.map((q) => q.correctAnswer), seen).topics).toEqual([])
  })

  it('practice is new, on the same topic, and leaves the next version untouched', () => {
    const plan = planReview(HG, test, blank, seen)
    const v2 = new Set(generateUnitTest(HG, UNIT, 2).questions.map((q) => q.question))
    for (const t of plan.topics) {
      expect(t.practice.length).toBeGreaterThanOrEqual(2)
      for (const q of t.practice) {
        expect(q.isNew).toBe(true)
        expect(reviewTopic(HG, q.topicSlug)).toBe(t.topic)
        expect(v2.has(q.question)).toBe(false)
        const source = HG.pool.find((p) => p.question === q.question)!
        expect(q.options[q.correctAnswer]).toBe(source.options[source.correctAnswer])
      }
    }
  })

  it('says so when it has to reuse a question', () => {
    const topic = reviewTopic(HG, test.questions[0].topicSlug)
    const everything = new Set(HG.pool.map((q) => stemKey(q.question)))
    expect(pickPractice(HG, UNIT, topic, 2, everything).map((q) => q.isNew)).toEqual([false, false])
  })
})
