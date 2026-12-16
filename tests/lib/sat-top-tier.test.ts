/**
 * The 700-800 math tier by real level (sat-tier-levels.ts), the items written
 * to the level of the last questions of Module 2 (sat-top-tier.ts), and the
 * draws that use them: advanced topics' exit quizzes and the hard modules.
 * The forms, the diagnostic, the one-hour topics and the question bank must
 * not see the new items.
 */
import { describe, it, expect } from 'vitest'
import fs from 'fs'
import path from 'path'
import katex from 'katex'
import { generateExitQuiz } from '@/data/exit-quizzes'
import { hardTierFor, hardTierForForms } from '@/data/exit-quizzes/sat-hard-tier'
import { SAT_TOP_TIER } from '@/data/exit-quizzes/sat-top-tier'
import { JUDGED_TIER_SLUGS, satTierLevel } from '@/data/exit-quizzes/sat-tier-levels'
import { advancedTierByLevel, hardModuleTier } from '@/data/exit-quizzes/sat-advanced'
import { generateHardModule, HARD_MODULE_COUNT } from '@/data/sat-practice/hard-modules'
import { MATH_DOMAIN_SLUGS } from '@/data/sat-practice/test-generator'
import { SAT_FORM_V5_ITEMS } from '@/data/sat-practice/form-v5'
import { SAT_FORM_V6_GRID_INS } from '@/data/sat-practice/form-v6/grid-ins'

const ROOT = path.resolve(__dirname, '../..')
const MATH = Object.values(MATH_DOMAIN_SLUGS).flat()
const items = Object.values(SAT_TOP_TIER).flat()
const norm = (s: string) => s.replace(/\\n/g, ' ').replace(/\\[a-zA-Z]+/g, ' ').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
const levelOf = (question: string, base: string) => {
  const levels = advancedTierByLevel(base)!
  return (['top', 'hard', 'medium'] as const).find((l) => levels[l].some((q) => q.question === question))
}

describe('SAT top-tier math items', () => {
  it('cover every math topic, several each, with stable unique ids', () => {
    expect(Object.keys(SAT_TOP_TIER).sort()).toEqual([...MATH].sort())
    expect(items).toHaveLength(83)
    expect(new Set(items.map((i) => i.id)).size).toBe(83)
    for (const [slug, list] of Object.entries(SAT_TOP_TIER)) {
      expect(list.length, slug).toBeGreaterThanOrEqual(3)
      list.forEach((q, i) => expect(q.id).toBe(`${slug}-top-${i + 1}`))
      expect(advancedTierByLevel(slug)!.top.length, slug).toBeGreaterThanOrEqual(5)
    }
  })

  it('are well formed: four distinct options, compiling math, no letter or position references', () => {
    for (const q of items) {
      expect(q.options, q.id).toHaveLength(4)
      expect(new Set(q.options).size, q.id).toBe(4)
      expect(q.correctIndex, q.id).toBeGreaterThanOrEqual(0)
      expect(q.correctIndex, q.id).toBeLessThan(4)
      for (const s of [q.question, q.explanation, ...q.options]) {
        expect(s, q.id).not.toMatch(/—|undefined|\b(?:[Oo]ption|[Cc]hoice) [A-D]\b|\b(?:first|second|third|fourth|last) (?:option|choice)\b/)
        expect((s.match(/\$/g) ?? []).length % 2, `${q.id}: ${s}`).toBe(0)
        for (const m of s.match(/\$[^$]+\$/g) ?? []) expect(() => katex.renderToString(m.slice(1, -1), { throwOnError: true }), `${q.id}: ${m}`).not.toThrow()
      }
      expect(q.explanation.length, q.id).toBeGreaterThan(150)
    }
  })

  it('repeat no other item, practice-test question, lesson, deck or card check', () => {
    const stems = new Set(items.map((q) => norm(q.question)))
    expect(stems.size).toBe(83)
    for (const slug of MATH) for (const q of hardTierFor(slug)) expect(stems.has(norm(q.question)), q.id).toBe(false)
    for (const q of SAT_FORM_V5_ITEMS) expect(stems.has(norm(q.question)), q.id).toBe(false)
    for (const t of Object.values(SAT_FORM_V6_GRID_INS)) for (const q of Object.values(t).flat()) expect(stems.has(norm(q.question)), q.id).toBe(false)
    const files: string[] = []
    const walk = (dir: string) => {
      for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, e.name)
        if (e.isDirectory()) walk(p)
        else if (/sat-/.test(e.name) && /\.(ts|json)$/.test(e.name) && e.name !== 'sat-top-tier.ts') files.push(p)
      }
    }
    for (const d of ['src/data', 'prisma/card-seeds']) walk(path.join(ROOT, d))
    expect(files.length).toBeGreaterThan(200)
    const clashes: string[] = []
    for (const f of files) {
      const text = norm(fs.readFileSync(f, 'utf8'))
      for (const q of items) if (text.includes(norm(q.question))) clashes.push(`${q.id} in ${path.relative(ROOT, f)}`)
    }
    expect(clashes).toEqual([])
  }, 60_000)
})

describe('judged levels of the original 500', () => {
  it('every math item has a level; about half are medium', () => {
    expect([...JUDGED_TIER_SLUGS].sort()).toEqual([...MATH].sort())
    const tally = { top: 0, hard: 0, medium: 0 }
    for (const slug of MATH) for (const q of hardTierFor(slug)) tally[satTierLevel(q.id)!]++
    expect(tally).toEqual({ top: 19, hard: 233, medium: 248 })
    expect(satTierLevel('sat-punctuation-hard-1')).toBeNull()
  })

  it('the forms and the diagnostic still read the stored items, and quizzes label a medium one honestly', async () => {
    const topStems = new Set(items.map((q) => q.question))
    for (const slug of MATH) {
      for (const q of [...hardTierForForms(slug), ...hardTierFor(slug)]) {
        expect(q.difficulty, q.id).toBe('hard')
        expect(topStems.has(q.question), q.id).toBe(false)
      }
    }
    const pool = await generateExitQuiz('sat-data-statistics', 400, undefined, 7)
    const frozen = await generateExitQuiz('sat-data-statistics', 400, undefined, 7, { frozenForms: true })
    // Same items, same ids, same order: only the label differs.
    expect(pool.map((q) => q.id)).toEqual(frozen.map((q) => q.id))
    const two = hardTierFor('sat-data-statistics')[1]
    expect(pool.find((q) => q.question === two.question)!.difficulty).toBe('medium')
    expect(frozen.find((q) => q.question === two.question)!.difficulty).toBe('hard')
    expect(pool.some((q) => topStems.has(q.question))).toBe(false)
  })
})

describe('advanced exit quizzes', () => {
  it('are about half last-question items, the rest hard; medium only where a topic is thin', async () => {
    for (const base of MATH) {
      for (let seed = 1; seed <= 20; seed++) {
        const quiz = await generateExitQuiz(`${base}-advanced`, 10, undefined, seed)
        expect(quiz, base).toHaveLength(10)
        expect(new Set(quiz.map((q) => q.question)).size, base).toBe(10)
        const levels = quiz.map((q) => levelOf(q.question, base))
        expect(levels.filter((l) => l === 'top').length, base).toBeGreaterThanOrEqual(4)
        expect(levels.filter((l) => l === 'medium').length, base).toBeLessThanOrEqual(base === 'sat-data-statistics' ? 2 : base === 'sat-probability-two-way-tables' ? 1 : 0)
      }
      expect(await generateExitQuiz(`${base}-advanced`, 10, undefined, 5)).toEqual(await generateExitQuiz(`${base}-advanced`, 10, undefined, 5))
    }
  })

  it('a retake brings new questions, and a whole-pool draw still returns every item', async () => {
    for (const base of MATH) {
      let shared = 0
      for (let seed = 1; seed <= 40; seed += 2) {
        const a = new Set((await generateExitQuiz(`${base}-advanced`, 10, undefined, seed)).map((q) => q.question))
        shared += (await generateExitQuiz(`${base}-advanced`, 10, undefined, seed + 1)).filter((q) => a.has(q.question)).length
      }
      expect(shared / 20, `${base}: questions repeated on a retake`).toBeLessThan(7.6)
      // The answer key and the deck poll filter ask for everything.
      const all = await generateExitQuiz(`${base}-advanced`, 100_000)
      expect(all).toHaveLength(hardTierFor(base).length + SAT_TOP_TIER[base].length)
    }
  })

  it('leaves the Reading and Writing advanced quizzes on their whole tier', async () => {
    const all = await generateExitQuiz('sat-punctuation-advanced', 1000)
    expect(all).toHaveLength(hardTierFor('sat-punctuation').length)
    expect(advancedTierByLevel('sat-punctuation')).toBeNull()
  })
})

describe('hard modules', () => {
  it('mix last-question items into every module, use few medium math items, and repeat nothing', async () => {
    const seen = new Set<string>()
    for (let n = 1; n <= HARD_MODULE_COUNT; n++) {
      const m = await generateHardModule(n)
      expect(m.questions).toHaveLength(20)
      expect((await generateHardModule(n)).questions).toEqual(m.questions)
      const math = m.questions.filter((q) => q.section === 'math')
      const levels = math.map((q) => levelOf(q.question, q.sourceSlug))
      expect(levels.filter((l) => l === 'top').length, `module ${n}`).toBeGreaterThanOrEqual(3)
      expect(levels.filter((l) => l === 'medium').length, `module ${n}`).toBeLessThanOrEqual(2)
      for (const q of math) {
        expect(seen.has(q.question), q.question).toBe(false)
        seen.add(q.question)
      }
    }
  })

  it('the module order keeps every item of a topic', () => {
    MATH.forEach((slug, i) => {
      const order = hardModuleTier(slug, HARD_MODULE_COUNT, i)
      expect(new Set(order.map((q) => q.id)).size).toBe(order.length)
      expect(order).toHaveLength(hardTierFor(slug).length + SAT_TOP_TIER[slug].length)
    })
  })
})
