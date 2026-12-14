/**
 * SAT Core Skills modules serve only easy / light-medium items and don't
 * repeat questions across the twelve modules.
 */
import { describe, it, expect } from 'vitest'
import { generateCoreModule, CORE_MODULE_COUNT } from '@/data/sat-practice/core-skills-modules'
import { generateExitQuiz } from '@/data/exit-quizzes'
import { SAT_CORE_RW_POOLS } from '@/data/exit-quizzes/sat-core-skills-rw'

const stem = (s: string) => s.replace(/\s+/g, ' ').trim().toLowerCase()

describe('SAT Core Skills modules', { timeout: 120_000 }, () => {
  it('never serves a hard item, and modules do not share questions', async () => {
    const seen = new Map<string, number>()
    let repeats = 0
    for (let n = 1; n <= CORE_MODULE_COUNT; n++) {
      const mod = await generateCoreModule(n)
      expect(mod.questions.length).toBe(20)
      for (const q of mod.questions) {
        expect(q.difficulty, `module ${n}: ${q.question.slice(0, 60)}`).not.toBe('hard')
        const key = stem(q.question)
        if (seen.has(key)) repeats++
        seen.set(key, n)
      }
    }
    // Only topics with fewer than 12 eligible items can wrap.
    expect(repeats).toBeLessThanOrEqual(6)
  })

  it('draws Reading and Writing through the twins, so the five off-format old pools never appear', async () => {
    const twins = Object.keys(SAT_CORE_RW_POOLS).map((s) => s.replace(/-core-skills$/, ''))
    const old = new Set<string>()
    for (const base of twins) for (const q of await generateExitQuiz(base, 1000, 'medium')) old.add(stem(q.question))
    const fresh = new Set(Object.values(SAT_CORE_RW_POOLS).flat().map((q) => stem(q.question)))
    let fromTwins = 0
    for (let n = 1; n <= CORE_MODULE_COUNT; n++) {
      for (const q of (await generateCoreModule(n)).questions) {
        expect(old.has(stem(q.question)), q.question.slice(0, 60)).toBe(false)
        if (fresh.has(stem(q.question))) {
          fromTwins++
          expect(twins).toContain(q.sourceSlug)
        }
      }
    }
    // Five of the eight Reading and Writing topics, ten items a module.
    expect(fromTwins).toBeGreaterThanOrEqual(CORE_MODULE_COUNT * 5)
  })

  it('is deterministic per module number', async () => {
    const a = await generateCoreModule(3)
    const b = await generateCoreModule(3)
    expect(a.questions.map((q) => q.question)).toEqual(b.questions.map((q) => q.question))
  })
})
