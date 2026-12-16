/**
 * SAT Practice Test 6 (form v5, src/data/sat-practice/form-v5/): a fixed
 * adaptive form whose items appear nowhere else on the site, so a practice
 * score is not partly recall of lesson and quiz items.
 *
 *  - composition: the College Board blueprint per module, both Module 2 routes;
 *  - wiring: served as test 6 on every form version, routed and graded like
 *    the pool forms, without touching tests 1-5 (their fingerprint tests);
 *  - uniqueness: no stem fingerprint shared with any SAT/PSAT exit pool
 *    (executed, so generated items count, matched with digits masked), the
 *    passage and conventions banks, or any authored file under src/data or
 *    prisma (lessons, entrance quizzes, banks, diagnostics, cards);
 *  - item hygiene: keys spread over positions, no em dashes, grid-ins grade.
 */
import { describe, it, expect } from 'vitest'
import fs from 'fs'
import path from 'path'
import {
  buildSatForm,
  CURRENT_SAT_FORM_VERSION,
  PRACTICE_TESTS,
  routedModule2,
  SAT_FORM_VERSIONS,
  type SATTestQuestion,
} from '@/data/sat-practice/test-generator'
import {
  SAT_FORM_V5_ITEMS,
  SAT_FORM_V5_MODULES,
  SAT_FORM_V5_TEST_NUMBER,
  satFormV5Items,
  type SatFormV5Item,
  type SatFormV5ModuleKey,
} from '@/data/sat-practice/form-v5'
import { generateExitQuiz, listExitQuizSlugs } from '@/data/exit-quizzes'
import { SAT_PASSAGES } from '@/data/sat-passages'
import { SAT_V3_CONVENTIONS } from '@/data/sat-practice/v3-bank/conventions'
import { gradeGridIn } from '@/data/sat-grid-in'
import { gradeSatPractice, satSubmissionFormVersion, type SatResponse } from '@/lib/sat-practice-grading'

const ROOT = path.resolve(__dirname, '../..')
const RW_ORDER = ['craft-structure', 'information-ideas', 'conventions', 'expression'] as const
const RW_QUOTA = { 'craft-structure': 8, 'information-ideas': 7, conventions: 7, expression: 5 }
const MATH_QUOTA = { algebra: 8, advanced: 8, 'problem-solving': 3, geometry: 3 }
const GRID_QUOTA = { algebra: 2, advanced: 2, 'problem-solving': 1, geometry: 1 }

const count = <T extends string>(xs: T[]) => xs.reduce<Record<string, number>>((m, x) => ((m[x] = (m[x] ?? 0) + 1), m), {})
const isGrid = (i: SatFormV5Item) => 'gridIn' in i

/** Lowercase words only: drops LaTeX, markdown, punctuation and escapes, so source text and served text compare. */
function norm(s: string): string {
  return s
    .replace(/\\n/g, ' ')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}
/** Digits masked, so a generated pool item and an authored one with other numbers still match. */
const shape = (s: string) => norm(s).replace(/[0-9]+/g, '#')

const isMath = (item: SatFormV5Item) =>
  item.domain === 'algebra' || item.domain === 'advanced' || item.domain === 'problem-solving' || item.domain === 'geometry'

/**
 * The item's own text: for R&W, the text before the closing stem line, without
 * the notes lead-in or a "The following text is from..." source line (other
 * items may quote a different excerpt of the same public-domain book).
 */
function body(item: SatFormV5Item): string {
  if (isMath(item)) return item.question
  const cut = item.question.lastIndexOf('\n\n')
  const text = cut > 0 ? item.question.slice(0, cut) : item.question
  return text
    .replace('While researching a topic, a student has taken the following notes:', '')
    .replace(/^The following text is from[^\n]*\n\n/, '')
}

/**
 * Distinctive text of an item. R&W: the first and last 12 words of its text
 * (all of it when shorter). Math: the whole stem, since short math stems share
 * generic 12-word phrases ("for what value of k does the system have no
 * solution") with unrelated items; same-template pool items are caught by the
 * digit-masked shape check instead.
 */
function fingerprints(item: SatFormV5Item): string[] {
  if (isMath(item)) return [norm(body(item))]
  const words = norm(body(item)).split(' ')
  if (words.length <= 12) return [words.join(' ')]
  return [words.slice(0, 12).join(' '), words.slice(-12).join(' ')]
}

function walk(dir: string, out: string[] = []): string[] {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) {
      if (e.name === 'node_modules' || e.name === 'migrations' || p.includes(`${path.sep}form-v5`)) continue
      walk(p, out)
    } else if (/\.(ts|tsx|json|md)$/.test(e.name) && !/ 2\.\w+$/.test(e.name)) out.push(p)
  }
  return out
}

describe('SAT form v5: composition', () => {
  const modules = Object.entries(SAT_FORM_V5_MODULES) as [SatFormV5ModuleKey, readonly SatFormV5Item[]][]

  it('has six modules to the blueprint, R&W in exam domain order', () => {
    for (const [key, items] of modules) {
      const math = key.startsWith('math')
      expect(items, key).toHaveLength(math ? 22 : 27)
      expect(count(items.map((i) => i.domain)), key).toEqual(math ? MATH_QUOTA : RW_QUOTA)
      if (math) {
        expect(count(items.filter(isGrid).map((i) => i.domain)), key).toEqual(GRID_QUOTA)
      } else {
        const order = items.map((i) => RW_ORDER.indexOf(i.domain as (typeof RW_ORDER)[number]))
        expect(order, key).toEqual([...order].sort((a, b) => a - b))
        expect(items.some(isGrid), key).toBe(false)
      }
    }
  })

  it('matches the adaptive difficulty design: mixed Module 1, harder and easier Module 2s', () => {
    for (const [key, items] of modules) {
      const d = count(items.map((i) => i.difficulty))
      const share = (t: string) => (d[t] ?? 0) / items.length
      if (key.endsWith('1')) {
        for (const t of ['easy', 'medium', 'hard']) expect(share(t), `${key} ${t}`).toBeGreaterThanOrEqual(0.25)
      } else if (key.endsWith('Harder')) {
        expect(d.easy ?? 0, key).toBe(0)
        expect(share('hard'), key).toBeGreaterThanOrEqual(0.6)
      } else {
        expect(share('easy'), key).toBeGreaterThanOrEqual(0.5)
        expect(share('hard'), key).toBeLessThanOrEqual(0.1)
      }
    }
  })

  it('has unique stable ids and unique stems', () => {
    const ids = SAT_FORM_V5_ITEMS.map((i) => i.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const [key, items] of modules) for (const i of items) expect(i.id.startsWith(`sat-v5-`), `${key} ${i.id}`).toBe(true)
    const stems = SAT_FORM_V5_ITEMS.map((i) => norm(i.question))
    expect(new Set(stems).size).toBe(stems.length)
  })

  it('spreads answer keys over the four positions in every module', () => {
    for (const [key, items] of modules) {
      const mcq = items.filter((i) => !isGrid(i))
      const byPos = count(mcq.map((i) => String(i.correctIndex)))
      for (const p of ['0', '1', '2', '3']) {
        expect(byPos[p] ?? 0, `${key} position ${p}`).toBeGreaterThanOrEqual(Math.floor(mcq.length / 4) - 1)
        expect(byPos[p] ?? 0, `${key} position ${p}`).toBeLessThanOrEqual(Math.ceil(mcq.length / 4) + 1)
      }
    }
  })

  it('keeps every item well formed (distinct options, explanations per option, no em dashes, no letter references)', () => {
    const LETTER = /\(\s*[A-D]\s*\)|\b(?:option|choice|answer)\s+[A-D]\b/
    for (const i of SAT_FORM_V5_ITEMS) {
      const text = [i.question, i.explanation, ...i.options, ...('optionExplanations' in i ? i.optionExplanations : [])]
      for (const s of text) {
        expect(s.includes('—'), `${i.id}: em dash`).toBe(false)
        expect(s.trim().length, i.id).toBeGreaterThan(0)
      }
      if ('gridIn' in i) {
        expect(i.options, i.id).toEqual([])
        expect(i.correctIndex, i.id).toBe(-1)
        expect(gradeGridIn(i.gridIn, String(i.gridIn.correctAnswer)), i.id).toBe(true)
      } else {
        expect(new Set(i.options).size, i.id).toBe(4)
        expect(i.optionExplanations, i.id).toHaveLength(4)
        expect(i.optionExplanations[i.correctIndex].startsWith('Correct.'), i.id).toBe(true)
        i.optionExplanations.forEach((e, k) => {
          if (k !== i.correctIndex) expect(e.startsWith('Correct.'), `${i.id} note ${k}`).toBe(false)
        })
        for (const s of [i.explanation, ...i.optionExplanations]) expect(LETTER.test(s), `${i.id}: ${s}`).toBe(false)
      }
    }
  })

  it('grades fraction and decimal grid-in entries alike', () => {
    const tanB = SAT_FORM_V5_ITEMS.find((i) => i.id === 'sat-v5-m1-22')!
    const half = SAT_FORM_V5_ITEMS.find((i) => i.id === 'sat-v5-m2h-08')!
    if (!('gridIn' in tanB) || !('gridIn' in half)) throw new Error('expected grid-ins')
    for (const v of ['12/5', '2.4']) expect(gradeGridIn(tanB.gridIn, v), v).toBe(true)
    for (const v of ['1/2', '0.5', '.5']) expect(gradeGridIn(half.gridIn, v), v).toBe(true)
    expect(gradeGridIn(half.gridIn, '5/2')).toBe(false)
  })
})

describe('SAT form v5: served as Practice Test 6', { timeout: 120_000 }, () => {
  const ids = (qs: SATTestQuestion[]) => qs.map((q) => q.id)
  const moduleIds = (key: SatFormV5ModuleKey) => SAT_FORM_V5_MODULES[key].map((i) => i.id)

  it('is listed as test 6 after the five pool forms', () => {
    expect(SAT_FORM_V5_TEST_NUMBER).toBe(6)
    expect(PRACTICE_TESTS.map((t) => t.id)).toEqual([1, 2, 3, 4, 5, 6])
  })

  it('builds the same items on every form version, full and mini', async () => {
    for (const v of SAT_FORM_VERSIONS) {
      // Version 6 changes only the harder Math Module 2 (sat-form-v6.test.ts).
      const full = await buildSatForm(6, 'full', null, null, v)
      expect(full.testNumber).toBe(6)
      expect(full.totalQuestions).toBe(98)
      expect(full.formVersion).toBe(v === 1 ? undefined : v)
      expect(full.sections.map((s) => s.id)).toEqual(['rw-1', 'rw-2', 'math-1', 'math-2'])
      expect(ids(full.sections[0].questions)).toEqual(moduleIds('rw1'))
      expect(ids(full.sections[2].questions)).toEqual(moduleIds('math1'))
      const mini = await buildSatForm(6, 'mini', null, null, v)
      expect(mini.totalQuestions).toBe(49)
      expect(mini.sections.map((s) => ids(s.questions))).toEqual([moduleIds('rw1'), moduleIds('math1')])
    }
  })

  it('routes Module 2 to the authored harder and easier modules', async () => {
    const base = await buildSatForm(6, 'full')
    expect(ids((await routedModule2(base, 1, 'harder')).questions)).toEqual(moduleIds('rw2Harder'))
    expect(ids((await routedModule2(base, 1, 'easier')).questions)).toEqual(moduleIds('rw2Easier'))
    expect(ids((await routedModule2(base, 3, 'harder')).questions)).toEqual(satFormV5Items('math2Harder', CURRENT_SAT_FORM_VERSION).map((i) => i.id))
    expect(ids((await routedModule2(base, 3, 'easier')).questions)).toEqual(moduleIds('math2Easier'))
    expect((await routedModule2(base, 3, 'easier')).tier).toBe('easy')
    const routed = await buildSatForm(6, 'full', 'easier', 'harder')
    expect(ids(routed.sections[1].questions)).toEqual(moduleIds('rw2Easier'))
    expect(ids(routed.sections[3].questions)).toEqual(satFormV5Items('math2Harder', CURRENT_SAT_FORM_VERSION).map((i) => i.id))
    const v4 = await buildSatForm(6, 'full', 'easier', 'harder', 4)
    expect(ids(v4.sections[3].questions)).toEqual(moduleIds('math2Harder'))
  })

  it('serves options in authored order with per-option notes and grid-in keys', async () => {
    const form = await buildSatForm(6, 'full', 'harder', 'harder')
    const byId = new Map(SAT_FORM_V5_ITEMS.map((i) => [i.id, i]))
    for (const q of form.sections.flatMap((s) => s.questions)) {
      const item = byId.get(q.id)!
      expect(q.options).toEqual(item.options)
      expect(q.correctIndex).toBe(item.correctIndex)
      expect(q.sourceSlug).toBe(item.topicSlug)
      if ('gridIn' in item) expect(q.gridIn).toEqual(item.gridIn)
      else expect(q.optionExplanations).toEqual(item.optionExplanations)
    }
  })

  it('grades a perfect harder-route run at 1600 and keeps the current version', async () => {
    const form = await buildSatForm(6, 'full', 'harder', 'harder')
    const responses: SatResponse[] = form.sections.flatMap((s, moduleIndex) =>
      s.questions.map((q) => ({
        moduleIndex,
        questionId: q.id,
        selectedIndex: q.gridIn ? null : q.correctIndex,
        textValue: q.gridIn ? String(q.gridIn.correctAnswer) : null,
        flagged: false,
        seconds: 30,
      })),
    )
    expect(await satSubmissionFormVersion({ testNumber: 6, format: 'full', responses })).toBe(CURRENT_SAT_FORM_VERSION)
    const grade = await gradeSatPractice({ testNumber: 6, format: 'full', responses })
    expect(grade.rw.module2).toBe('routed')
    expect(grade.math.module2).toBe('routed')
    expect(grade.rw.tier).toBe('harder')
    expect(grade.totalScore).toBe(1600)
    expect(grade.items.every((i) => i.correct)).toBe(true)
  })

  it('routes a weak Module 1 to the easier modules and caps the score', async () => {
    const base = await buildSatForm(6, 'full')
    const easier = await buildSatForm(6, 'full', 'easier', 'easier')
    const responses: SatResponse[] = easier.sections.flatMap((s, moduleIndex) =>
      s.questions.map((q, k) => {
        const right = s.moduleNum === 2 || k < 10 // 10 of 27 / 10 of 22 on Module 1
        return {
          moduleIndex,
          questionId: q.id,
          selectedIndex: q.gridIn ? null : right ? q.correctIndex : (q.correctIndex + 1) % 4,
          textValue: q.gridIn ? (right ? String(q.gridIn.correctAnswer) : '-999') : null,
          flagged: false,
          seconds: 30,
        }
      }),
    )
    expect(base.sections[1].questions[0].id).not.toBe(easier.sections[1].questions[0].id)
    const grade = await gradeSatPractice({ testNumber: 6, format: 'full', responses })
    expect(grade.rw.tier).toBe('easier')
    expect(grade.math.tier).toBe('easier')
    expect(grade.rw.module2).toBe('routed')
    expect(grade.rwScore).toBeLessThanOrEqual(630)
  })
})

describe('SAT form v5: items appear nowhere else', { timeout: 600_000 }, () => {
  it('shares no stem with any executed SAT or PSAT exit pool (digits masked)', async () => {
    const slugs = [...new Set([...listExitQuizSlugs('sat'), ...listExitQuizSlugs('psat')])]
    expect(slugs.length).toBeGreaterThan(20)
    const poolShapes = new Set<string>()
    const poolText: string[] = []
    for (const slug of slugs) {
      for (const seed of [20260915, 7, 20261214]) {
        let items: { question: string; options: string[] }[] = []
        try {
          items = await generateExitQuiz(slug, 400, undefined, seed, { frozenForms: true })
        } catch {
          continue
        }
        for (const q of items) {
          poolShapes.add(shape(q.question))
          poolText.push(norm(q.question))
        }
      }
    }
    expect(poolShapes.size).toBeGreaterThan(1000)
    const corpus = poolText.join(' | ')
    const clashes: string[] = []
    for (const item of SAT_FORM_V5_ITEMS) {
      if (poolShapes.has(shape(item.question))) clashes.push(`${item.id}: same template as a pool item`)
      for (const fp of fingerprints(item)) if (corpus.includes(fp)) clashes.push(`${item.id}: "${fp}"`)
    }
    expect(clashes).toEqual([])
  })

  it('shares no text with the passage bank or the conventions bank', () => {
    const corpus = [
      ...SAT_PASSAGES.flatMap((p) => [p.text, ...p.questions.flatMap((q) => [q.question, ...q.options])]),
      ...SAT_V3_CONVENTIONS.map((b) => b.question),
    ]
      .map(norm)
      .join(' | ')
    const clashes = SAT_FORM_V5_ITEMS.flatMap((item) => fingerprints(item).filter((fp) => corpus.includes(fp)).map((fp) => `${item.id}: "${fp}"`))
    expect(clashes).toEqual([])
  })

  it('shares no text with any authored file under src/data or prisma (lessons, banks, quizzes, cards)', () => {
    const files = [...walk(path.join(ROOT, 'src/data')), ...walk(path.join(ROOT, 'prisma'))]
    expect(files.length).toBeGreaterThan(500)
    const clashes: string[] = []
    const needles = SAT_FORM_V5_ITEMS.map((item) => ({ id: item.id, fps: fingerprints(item) }))
    for (const file of files) {
      const text = norm(fs.readFileSync(file, 'utf8'))
      for (const { id, fps } of needles) {
        for (const fp of fps) if (text.includes(fp)) clashes.push(`${id} in ${path.relative(ROOT, file)}: "${fp}"`)
      }
    }
    expect(clashes).toEqual([])
  })
})
