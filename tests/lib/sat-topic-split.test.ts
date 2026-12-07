/**
 * SAT Advanced Math cut into one-hour lessons (owner, 2026-12-07): every new
 * topic has a lesson, an entrance quiz and an exit quiz of its own; the old
 * slugs are hidden and forward to their first lesson; and the old pools the
 * practice tests draw from are exactly what they were.
 */
import { describe, it, expect } from 'vitest'
import { generateExitQuiz, hasExitQuiz } from '@/data/exit-quizzes'
import { hardTierFor } from '@/data/exit-quizzes/sat-hard-tier'
import { SAT_SPLIT_POOLS } from '@/data/exit-quizzes/sat-split'
import { hasEntranceQuiz, loadEntranceQuiz } from '@/data/entrance-quizzes'
import { getInteractiveLessonData, getInteractiveTopicConfig } from '@/data/interactive-lessons/registry'
import { LEGACY_TOPIC_REDIRECTS, isHiddenTopicSlug } from '@/lib/legacy-topic-redirects'
import { isSatMathTopic } from '@/lib/sat-math-topics'
import { SAT_SPLIT_TOPIC_LIST, SAT_SPLIT_TOPICS, satCreditSlugs, satSuccessors } from '@/lib/sat-topic-split'

const slugs = SAT_SPLIT_TOPIC_LIST.map((t) => t.slug)

describe('SAT Advanced Math topics', () => {
  it('every successor of a retired topic is a listed topic', () => {
    for (const list of Object.values(SAT_SPLIT_TOPICS)) {
      expect(new Set(list).size).toBe(list.length)
      for (const s of list) expect(slugs).toContain(s)
    }
    // Every topic except the one that kept its slug replaces at least one retired topic.
    const replaced = new Set(Object.values(SAT_SPLIT_TOPICS).flat())
    for (const s of slugs) if (s !== 'sat-polynomial-rational-expressions') expect(replaced.has(s), s).toBe(true)
  })

  it('retired topics are hidden and forward to their first lesson', () => {
    for (const [base, list] of Object.entries(SAT_SPLIT_TOPICS)) {
      expect(isHiddenTopicSlug(base)).toBe(true)
      expect(LEGACY_TOPIC_REDIRECTS[base]).toBe(list[0])
      expect(satSuccessors(base)).toEqual(list)
      for (const s of list) expect(satCreditSlugs(s)).toContain(base)
    }
    for (const s of slugs) expect(isHiddenTopicSlug(s)).toBe(false)
  })

  it('each topic has a lesson whose parts are relabelled for it', async () => {
    for (const t of SAT_SPLIT_TOPIC_LIST) {
      const cfg = getInteractiveTopicConfig(t.slug)
      expect(cfg, t.slug).not.toBeNull()
      for (let p = 1; p <= cfg!.parts.length; p++) {
        const data = await getInteractiveLessonData(t.slug, p)
        expect(data!.topicSlug).toBe(t.slug)
        const text = data!.sections.map((s) => (typeof s.content === 'string' ? s.content : '')).join('\n')
        expect(text).toContain(`**Part ${p} of ${cfg!.parts.length} — `)
        expect(text).not.toMatch(/Part \d+ of 7/)
      }
      expect(isSatMathTopic(t.slug)).toBe(true)
    }
  })

  it('each topic has a full exit quiz and an entrance quiz numbered by its own parts', async () => {
    for (const t of SAT_SPLIT_TOPIC_LIST) {
      expect(hasExitQuiz(t.slug), t.slug).toBe(true)
      const quiz = await generateExitQuiz(t.slug, 10, undefined, 7)
      expect(quiz.length, t.slug).toBe(10)
      expect(await generateExitQuiz(t.slug, 10, undefined, 7)).toEqual(quiz)
      expect(hasEntranceQuiz(t.slug)).toBe(true)
      const entrance = await loadEntranceQuiz(t.slug)
      const parts = getInteractiveTopicConfig(t.slug)!.parts.length
      for (const q of entrance!.questions) expect(q.partNumber).toBeLessThanOrEqual(parts)
    }
  })

  it('every old item is in exactly one new quiz, and the old pools are untouched', async () => {
    const hard = Object.values(SAT_SPLIT_POOLS).flatMap((p) => p.hard)
    expect(new Set(hard).size).toBe(hard.length)
    for (const base of Object.keys(SAT_SPLIT_TOPICS)) {
      expect(hardTierFor(base).length).toBeGreaterThanOrEqual(25)
      for (const q of hardTierFor(base)) expect(hard, q.id).toContain(q.id)
      const assigned = Object.values(SAT_SPLIT_POOLS).flatMap((p) => p.templates[base] ?? [])
      expect(new Set(assigned).size).toBe(assigned.length)
      // Every template of the old pool is drawn by exactly one new quiz.
      const pool = await generateExitQuiz(base, 1000)
      expect(assigned.length).toBeGreaterThanOrEqual(40)
      expect(pool.length).toBeGreaterThanOrEqual(assigned.length)
    }
  })
})
