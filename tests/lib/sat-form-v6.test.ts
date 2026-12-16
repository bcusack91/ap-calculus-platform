/**
 * SAT form version 6 (current): the v4 build with
 *  - written grid-ins on Practice Tests 1-5 (form-v6/grid-ins.ts) in place of
 *    the template generator;
 *  - harder questions in positions 15-22 of Practice Test 6's harder Math
 *    Module 2 (form-v5/math-module-2-harder-v6.ts);
 *  - the generator's corrected notation on the PSAT forms;
 *  - without SAT_FORM_V6_ADDED (Reading and Writing items corrected on 2026-12-16).
 * There is no version 5 ("form v5" is the name of Practice Test 6).
 *
 * Freeze v6 (done when it was built; redo ONLY before any v6 attempt exists):
 *   SAT_V6_FINGERPRINT_WRITE=1 npx vitest run tests/lib/sat-form-v6.test.ts
 */
import { describe, it, expect } from 'vitest'
import { createHash } from 'crypto'
import { readFileSync, writeFileSync } from 'fs'
import path from 'path'
import katex from 'katex'
import {
  buildPsatForm,
  buildSatForm,
  CURRENT_SAT_FORM_VERSION,
  MATH_DOMAIN_SLUGS,
  PRACTICE_FORM_COUNT,
  PSAT_FORM_COUNT,
  routedModule2,
  satFormCandidateIds,
  satFormExclusions,
  type SATFullTest,
  type SatFormVersion,
  type SatRoute,
} from '@/data/sat-practice/test-generator'
import { SAT_FORM_V4_EXCLUDED } from '@/data/sat-practice/form-v4-exclusions'
import { SAT_FORM_V6_ADDED, SAT_FORM_V6_EXCLUDED } from '@/data/sat-practice/form-v6/exclusions'
import { SAT_FORM_V6_GRID_INS, type SatGridInModule } from '@/data/sat-practice/form-v6/grid-ins'
import { SAT_FORM_V5_ITEMS, satFormV5Items } from '@/data/sat-practice/form-v5'
import { SAT_FORM_ORIGINALS_STILL_ON_V4 } from '@/data/exit-quizzes/sat-rw-form-originals'
import { generateGridInProblems, gradeGridIn } from '@/data/sat-grid-in'
import { generateExitQuiz } from '@/data/exit-quizzes'

const fixture = (name: string) => path.resolve(__dirname, `../fixtures/${name}`)
const FIXTURE_V6 = fixture('sat-form-v6-fingerprints.json')
const ROUTES: (SatRoute | null)[] = [null, 'harder', 'easier']
const sha = (x: unknown) => createHash('sha256').update(JSON.stringify(x)).digest('hex')
const stem = (q: { question: string; passage?: { id: string } }) =>
  (q.passage ? `${q.passage.id}|` : '') + q.question.replace(/\s+/g, ' ').trim().toLowerCase()
const shape = (s: string) => s.replace(/\\[a-zA-Z]+/g, ' ').toLowerCase().replace(/[^a-z0-9]+/g, ' ').replace(/\d+/g, '#').trim()

const MATH_QUOTA = { algebra: 8, advanced: 8, 'problem-solving': 3, geometry: 3 }
const GRID_QUOTA = { algebra: 2, advanced: 2, 'problem-solving': 1, geometry: 1 }
const tally = (xs: (string | undefined)[]) => xs.reduce<Record<string, number>>((m, x) => ((m[x ?? '?'] = (m[x ?? '?'] ?? 0) + 1), m), {})

async function allForms(): Promise<[string, SATFullTest][]> {
  const out: [string, SATFullTest][] = []
  for (let n = 1; n <= PRACTICE_FORM_COUNT + 1; n++) {
    for (const rw of ROUTES) for (const m of ROUTES) out.push([`sat:full:${n}:${rw}:${m}`, await buildSatForm(n, 'full', rw, m, 6)])
    out.push([`sat:mini:${n}`, await buildSatForm(n, 'mini', null, null, 6)])
  }
  for (let n = 1; n <= PSAT_FORM_COUNT; n++) {
    for (const rw of ROUTES) for (const m of ROUTES) out.push([`psat:full:${n}:${rw}:${m}`, await buildPsatForm(n, rw, m, 6)])
  }
  return out
}

const written = Object.entries(SAT_FORM_V6_GRID_INS).flatMap(([test, mods]) =>
  (Object.entries(mods) as [SatGridInModule, (typeof mods)[SatGridInModule]][]).flatMap(([module, items]) => items.map((item) => ({ test: Number(test), module, item }))),
)

/** Ways a student could type the answer: the decimal, with and without a leading zero, and a fraction. */
function entries(answer: number): string[] {
  const out = [String(answer)]
  if (Math.abs(answer) < 1 && answer !== 0) out.push(String(answer).replace('0.', '.'))
  for (const d of [2, 4, 8]) if (Number.isInteger(answer * d)) out.push(`${answer * d}/${d}`)
  return out
}

describe('SAT form v6', { timeout: 300_000 }, () => {
  it('is the current version: every builder defaults to it', async () => {
    expect(CURRENT_SAT_FORM_VERSION).toBe(6)
    for (const f of [await buildSatForm(1, 'full'), await buildSatForm(1, 'mini'), await buildSatForm(6, 'full'), await buildPsatForm(1)]) {
      expect(f.formVersion).toBe(6)
    }
    expect(satFormExclusions(6)).toBe(SAT_FORM_V6_EXCLUDED)
  })

  it('excludes the v4 list plus the originals of the items corrected on 2026-12-16', async () => {
    for (const id of SAT_FORM_V4_EXCLUDED) expect(SAT_FORM_V6_EXCLUDED.has(id), id).toBe(true)
    const candidates = await satFormCandidateIds()
    for (const id of SAT_FORM_V6_ADDED) {
      expect(SAT_FORM_V4_EXCLUDED.has(id), id).toBe(false)
      expect(candidates.has(id), id).toBe(true)
    }
    // An original added to the registry later needs excluding here (before v6 ships) or in the next version.
    for (const [item, id] of Object.entries(SAT_FORM_ORIGINALS_STILL_ON_V4)) expect(SAT_FORM_V6_EXCLUDED.has(id), item).toBe(true)
  })

  it('fills every quota, repeats no question, serves no excluded item', async () => {
    for (const [key, f] of await allForms()) {
      for (const s of f.sections) {
        expect(s.questions, `${key} ${s.id}`).toHaveLength(s.questionCount)
        for (const q of s.questions) expect(SAT_FORM_V6_EXCLUDED.has(q.id), `${key}: ${q.id}`).toBe(false)
        if (s.section !== 'math') continue
        expect(tally(s.questions.map((q) => q.domain)), `${key} ${s.id}`).toEqual(MATH_QUOTA)
        const grid = s.questions.filter((q) => q.gridIn)
        expect(grid, `${key} ${s.id}`).toHaveLength(6)
      }
      const stems = f.sections.flatMap((s) => s.questions.map(stem))
      expect(new Set(stems).size, key).toBe(stems.length)
    }
  })

  it('Tests 1-5 serve their written grid-ins, by module and route, and never a template', async () => {
    for (let n = 1; n <= PRACTICE_FORM_COUNT; n++) {
      const gridIds = (qs: { id?: string; gridIn?: unknown }[]) => qs.filter((q) => q.gridIn).map((q) => q.id).sort()
      const want = (m: SatGridInModule) => SAT_FORM_V6_GRID_INS[n][m].map((i) => i.id).sort()
      const base = await buildSatForm(n, 'full')
      expect(gridIds(base.sections[2].questions)).toEqual(want('module1'))
      expect(gridIds(base.sections[3].questions)).toEqual(want('harder'))
      expect(gridIds((await routedModule2(base, 3, 'harder')).questions)).toEqual(want('harder'))
      expect(gridIds((await routedModule2(base, 3, 'easier')).questions)).toEqual(want('easier'))
      expect(gridIds((await buildSatForm(n, 'mini')).sections[1].questions)).toEqual(want('module1'))
    }
  })

  it('has 18 written grid-ins per test on the blueprint, easier in Module 1, all hard on the harder route', () => {
    expect(written).toHaveLength(90)
    expect(new Set(written.map((w) => w.item.id)).size).toBe(90)
    const slugs = MATH_DOMAIN_SLUGS
    for (const mods of Object.values(SAT_FORM_V6_GRID_INS)) {
      for (const items of Object.values(mods)) expect(tally(items.map((i) => i.domain))).toEqual(GRID_QUOTA)
      expect(mods.harder.every((i) => i.difficulty === 'hard')).toBe(true)
      expect(mods.easier.some((i) => i.difficulty === 'hard')).toBe(false)
      expect(tally(mods.module1.map((i) => i.difficulty))).toEqual({ easy: 2, medium: 3, hard: 1 })
    }
    for (const { item } of written) expect(slugs[item.domain], item.id).toContain(item.topicSlug)
  })

  it('written grid-ins fit the entry box and the real grader takes equivalent forms', () => {
    for (const { item } of written) {
      const key = { correctAnswer: item.answer, acceptableAnswers: [item.answer], tolerance: 0 }
      for (const typed of entries(item.answer)) expect(gradeGridIn(key, typed), `${item.id}: ${typed}`).toBe(true)
      for (const wrong of [String(item.answer + 1), String(item.answer - 7), '', 'x']) expect(gradeGridIn(key, wrong), `${item.id}: ${wrong}`).toBe(false)
      expect(String(Math.abs(item.answer)).length, item.id).toBeLessThanOrEqual(5)
    }
    for (const typed of ['-3/2', '-1.5']) expect(gradeGridIn({ correctAnswer: -1.5, acceptableAnswers: [], tolerance: 0 }, typed)).toBe(true)
    for (const typed of ['1/8', '.125', '0.125']) expect(gradeGridIn({ correctAnswer: 0.125, acceptableAnswers: [], tolerance: 0 }, typed)).toBe(true)
  })

  it('written grid-ins repeat no question of another test, of Test 6 or of a lesson quiz', async () => {
    const shapes = written.map((w) => shape(w.item.question))
    expect(new Set(written.map((w) => stem(w.item))).size).toBe(90)
    const other = new Set(SAT_FORM_V5_ITEMS.map((i) => stem(i)))
    const pools = new Set<string>()
    for (const slug of Object.values(MATH_DOMAIN_SLUGS).flat()) for (const q of await generateExitQuiz(slug, 400, undefined, 7)) pools.add(shape(q.question))
    // Long stems only: "if # x # what is the value of x" is everyone's.
    written.forEach((w, i) => {
      expect(other.has(stem(w.item)), w.item.id).toBe(false)
      if (shapes[i].length > 60) expect(pools.has(shapes[i]), `${w.item.id}: same template as a quiz item`).toBe(false)
    })
  })

  it('math compiles and text is clean', () => {
    const items = [...written.map((w) => [w.item.id, w.item.question, w.item.explanation]), ...satFormV5Items('math2Harder', 6).slice(14).map((i) => [i.id, i.question, i.explanation, ...i.options, ...('optionExplanations' in i ? i.optionExplanations : [])])]
    for (const [id, ...texts] of items) {
      for (const s of texts) {
        expect(s, id).not.toMatch(/—|undefined|NaN/)
        expect((s.match(/\$/g) ?? []).length % 2, `${id}: ${s}`).toBe(0)
        for (const m of s.match(/\$[^$]+\$/g) ?? []) expect(() => katex.renderToString(m.slice(1, -1), { throwOnError: true }), `${id}: ${m}`).not.toThrow()
      }
    }
  })

  it('Test 6 keeps its first 14 harder-route items and has eight new hard ones, same blueprint', () => {
    const old = satFormV5Items('math2Harder', 4)
    const now = satFormV5Items('math2Harder', 6)
    expect(now).toHaveLength(22)
    expect(now.slice(0, 14)).toEqual(old.slice(0, 14))
    const fresh = now.slice(14)
    for (const i of fresh) expect(old.some((o) => o.id === i.id), i.id).toBe(false)
    expect(fresh.every((i) => i.difficulty === 'hard')).toBe(true)
    expect(tally(now.map((i) => i.domain))).toEqual(MATH_QUOTA)
    expect(tally(now.filter((i) => 'gridIn' in i).map((i) => i.domain))).toEqual(GRID_QUOTA)
    const keys = tally(now.filter((i) => !('gridIn' in i)).map((i) => String(i.correctIndex)))
    for (const k of ['0', '1', '2', '3']) expect(keys[k] ?? 0, `position ${k}`).toBeGreaterThanOrEqual(3)
    for (const key of ['rw1', 'rw2Harder', 'rw2Easier', 'math1', 'math2Easier'] as const) expect(satFormV5Items(key, 6)).toBe(satFormV5Items(key, 4))
  })

  it('Test 6 on versions 1-4 is byte-identical to the form as it was live', async () => {
    const now: Record<string, string> = {}
    for (const v of [1, 2, 3, 4] as SatFormVersion[]) {
      for (const a of ROUTES) for (const b of ROUTES) now[`v${v}:full:${a}:${b}`] = sha(await buildSatForm(6, 'full', a, b, v))
      now[`v${v}:mini`] = sha(await buildSatForm(6, 'mini', null, null, v))
    }
    expect(now).toEqual(JSON.parse(readFileSync(fixture('sat-test6-v1-v4-fingerprints.json'), 'utf8')))
  })

  it('v6 forms are byte-identical to the frozen v6 build', async () => {
    const now = Object.fromEntries((await allForms()).map(([k, f]) => [k, sha(f)]))
    if (process.env.SAT_V6_FINGERPRINT_WRITE) writeFileSync(FIXTURE_V6, JSON.stringify(now, null, 2) + '\n')
    expect(now).toEqual(JSON.parse(readFileSync(FIXTURE_V6, 'utf8')))
  })
})

describe('grid-in template generator', () => {
  /** Both wordings of the same seeded draw. */
  function pairs(seed: number) {
    const real = Math.random
    const run = (frozenForms: boolean) => {
      let a = seed
      Math.random = () => {
        a = (a + 0x6d2b79f5) | 0
        let t = Math.imul(a ^ (a >>> 15), 1 | a)
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296
      }
      try {
        return generateGridInProblems(60, { frozenForms })
      } finally {
        Math.random = real
      }
    }
    const old = run(true)
    return run(false).map((p, i) => [old[i], p] as const)
  }

  it('writes no 0x, 1x, "+ -5" or "+ 0", keeps the numbers, and remembers the old wording', () => {
    const FAULT = /(?<![\d.])[01][xy]|\+ -|\+ 0\$/
    let faults = 0
    let reworded = 0
    for (let seed = 1; seed <= 300; seed++) {
      for (const [old, now] of pairs(seed)) {
        if (FAULT.test(old.question)) faults++
        expect(now.question).not.toMatch(FAULT)
        expect(old.legacyQuestion).toBeUndefined()
        if (now.legacyQuestion) {
          reworded++
          expect(now.legacyQuestion).toBe(old.question)
          expect(now.correctAnswer).toBe(old.correctAnswer)
        }
        expect(gradeGridIn(now, String(now.correctAnswer)), now.question).toBe(true)
      }
    }
    expect(faults).toBeGreaterThan(50)
    expect(reworded).toBeGreaterThan(50)
  })

  it('a system always has one solution, and only the larger root is the larger root', () => {
    for (let seed = 1; seed <= 300; seed++) {
      for (const [, p] of pairs(seed)) {
        const sys = /system of equations \$(\d*)x \+ (\d*)y = \d+\$ and \$(\d*)x \+ (\d*)y/.exec(p.question)
        if (sys) {
          const [a, b, c, d] = sys.slice(1).map((s) => Number(s || 1))
          expect(a * d - b * c, p.question).not.toBe(0)
        }
        if (/larger value of \$x\$/.test(p.question)) expect(p.acceptableAnswers).toEqual([p.correctAnswer])
      }
    }
  })
})
