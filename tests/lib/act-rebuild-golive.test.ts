/**
 * The rebuilt ACT course's go-live logic (lesson-yield-pipeline/act-rebuild):
 * old topics map onto the one-hour topics, tracks route by section score,
 * twins draw one difficulty tier of their base pool, and nothing changes for
 * students until ACT_REBUILD_LIVE is on.
 */
import { describe, expect, it } from 'vitest'
import { ACT_REBUILD_LIVE, ACT_REBUILD_TOPICS, isActRebuildTopic } from '@/lib/act-rebuild-topics'
import { ACT_SPLIT_TOPICS, actCreditSlugs, actSuccessors, actTrackOf, actTwinDifficulty, actTwinSlug } from '@/lib/act-topic-split'
import { actLaneForScore, actLanes, expandActRecommendations } from '@/lib/act-plan-rebuild'
import { EXIT_POOL } from '@/data/exit-quizzes/lesson-built/act-functions-act'
import { lessonTierQuizModule } from '@/data/exit-quizzes/lesson-built'
import { isHiddenTopicSlug, LEGACY_TOPIC_REDIRECTS } from '@/lib/legacy-topic-redirects'

describe('old ACT topics map onto the rebuilt ones', () => {
  it('every successor is a rebuilt topic, and every rebuilt topic replaces something', () => {
    const covered = new Set<string>()
    for (const [old, succ] of Object.entries(ACT_SPLIT_TOPICS)) {
      expect(succ.length, old).toBeGreaterThan(0)
      for (const s of succ) {
        expect(isActRebuildTopic(s), `${old} -> ${s}`).toBe(true)
        covered.add(s)
      }
    }
    expect(ACT_REBUILD_TOPICS.filter((t) => !covered.has(t.slug)).map((t) => t.slug)).toEqual([])
  })

  it('keeps the essay and test-day topics', () => {
    for (const kept of ['act-essay-writing-strategy', 'act-timing-test-strategies', 'act-test-day-strategy-act']) {
      expect(actSuccessors(kept)).toEqual([])
    }
  })

  it('credits old passes only once the course is live', () => {
    const credit = actCreditSlugs('act-english-commas-act')
    if (ACT_REBUILD_LIVE) expect(credit).toEqual(expect.arrayContaining(['act-english-commas-act', 'act-usage-mechanics', 'act-english-punctuation-act']))
    else expect(credit).toEqual(['act-english-commas-act'])
  })

  it('hides the rebuilt topics and twins until live, and redirects old pages only once live', () => {
    expect(isHiddenTopicSlug('act-functions-act')).toBe(!ACT_REBUILD_LIVE)
    expect(isHiddenTopicSlug('act-functions-thirty-plus-act')).toBe(!ACT_REBUILD_LIVE)
    expect(LEGACY_TOPIC_REDIRECTS['act-usage-mechanics'] === 'act-english-sentence-structure-act').toBe(ACT_REBUILD_LIVE)
    expect(isHiddenTopicSlug('act-essay-writing-strategy')).toBe(false)
  })
})

describe('tracks', () => {
  it('parses twin slugs', () => {
    expect(actTrackOf('act-english-commas-foundations-act')).toEqual({ base: 'act-english-commas-act', track: 'foundations' })
    expect(actTrackOf('act-functions-thirty-plus-act')).toEqual({ base: 'act-functions-act', track: 'thirty-plus' })
    expect(actTrackOf('act-functions-act')).toBeNull()
    expect(actTwinSlug('act-functions-act', 'thirty-plus')).toBe('act-functions-thirty-plus-act')
    expect(actTwinSlug('act-functions-act', 'regular')).toBe('act-functions-act')
    expect(actTwinDifficulty('act-functions-foundations-act')).toBe('easy')
  })

  it('places each section by score, and a teacher override wins everywhere', () => {
    expect(actLaneForScore(17)).toBe('foundations')
    expect(actLaneForScore(18)).toBe('regular')
    expect(actLaneForScore(27)).toBe('regular')
    expect(actLaneForScore(28)).toBe('thirty-plus')
    expect(actLaneForScore(undefined)).toBe('regular')
    const results = { englishScore: 30, mathScore: 15, readingScore: 22, scienceScore: 29 }
    expect(actLanes(results, null)).toEqual({ english: 'thirty-plus', math: 'foundations', reading: 'regular', science: 'thirty-plus' })
    expect(actLanes(results, 'regular')).toEqual({ english: 'regular', math: 'regular', reading: 'regular', science: 'regular' })
  })

  it('lists an old recommendation as its successors, de-duplicated, keeping the higher priority', () => {
    const lanes = { english: 'regular', math: 'regular', reading: 'regular', science: 'regular' } as const
    const out = expandActRecommendations(
      [
        { slug: 'act-english-punctuation-act', name: 'Punctuation', priority: 'medium' },
        { slug: 'act-usage-mechanics', name: 'Usage', priority: 'high' },
      ],
      lanes,
    )
    expect(out.map((t) => t.slug)).toEqual([
      'act-english-commas-act',
      'act-english-punctuation-marks-act',
      'act-english-sentence-structure-act',
      'act-english-agreement-act',
      'act-english-verbs-modifiers-act',
    ])
    expect(out[0].priority).toBe('high')
  })
})

describe('twin exit quizzes', () => {
  it('draw only their tier, with no part numbers', () => {
    for (const tier of ['easy', 'hard'] as const) {
      const mod = lessonTierQuizModule(EXIT_POOL, tier, `act-functions-${tier === 'easy' ? 'foundations' : 'thirty-plus'}-act`)
      expect(mod.EXIT_POOL.length).toBeGreaterThanOrEqual(10)
      expect(mod.EXIT_POOL.every((q) => q.difficulty === tier)).toBe(true)
      const quiz = mod.generateExitQuiz(10)
      expect(quiz).toHaveLength(10)
      const allowed = new Set(EXIT_POOL.filter((q) => q.difficulty === tier).map((q) => q.question))
      expect(quiz.every((q) => allowed.has(q.question) && q.partNumber === undefined)).toBe(true)
    }
  })

  it('every rebuilt pool can fill a 10-question twin quiz in both tiers', async () => {
    for (const t of ACT_REBUILD_TOPICS) {
      const { EXIT_POOL: pool } = (await import(`@/data/exit-quizzes/lesson-built/${t.slug}`)) as { EXIT_POOL: { difficulty: string }[] }
      expect(pool.filter((q) => q.difficulty === 'easy').length, `${t.slug} easy`).toBeGreaterThanOrEqual(10)
      expect(pool.filter((q) => q.difficulty === 'hard').length, `${t.slug} hard`).toBeGreaterThanOrEqual(10)
    }
  })
})
