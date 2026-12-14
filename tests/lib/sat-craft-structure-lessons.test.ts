/**
 * SAT Craft and Structure: Text Structure and Purpose and Cross-Text
 * Connections (lessons written Oct 2026, cut into four one-hour topics
 * 2026-12-07, src/lib/sat-topic-split.ts).
 *
 * Pins: each of the four topics is a three-part PICK of the old lesson,
 * relabelled for the new topic; its entrance quiz is the old quiz's two
 * questions for each picked part; its exit quiz is the old lesson-built pool's
 * items sorted by what the question asks (main purpose / structure and
 * function / the response / agreement and difference); the two old pools are
 * still well formed and still dealt as before under the old slugs, which the
 * practice tests and the diagnostic use; the diagnostic still recommends the
 * old slug for a missed question, the plan studies it as its lessons, and
 * 700-800 students are still routed to the advanced Reading Comprehension lesson.
 */
import { describe, it, expect } from 'vitest'
import { getInteractiveTopicConfig, getInteractiveLessonData } from '@/data/interactive-lessons/registry'
import { hasEntranceQuiz, loadEntranceQuiz } from '@/data/entrance-quizzes'
import { generateExitQuiz, hasExitQuiz } from '@/data/exit-quizzes'
import { hardTierFor } from '@/data/exit-quizzes/sat-hard-tier'
import { SAT_SPLIT_POOLS } from '@/data/exit-quizzes/sat-split'
import {
  analyzeDiagnosticResults,
  craftStructureTopicFor,
  domainIdForTopicSlug,
  type DiagnosticQuestion,
} from '@/data/sat-practice/diagnostic-generator'
import { isHiddenTopicSlug, LEGACY_TOPIC_REDIRECTS } from '@/lib/legacy-topic-redirects'
import { trackSlugFor } from '@/lib/sat-plan'
import { skillSlugsForCourseTopic } from '@/lib/sat-topic-map'
import { satCreditSlugs, satSplitBase, satSuccessors } from '@/lib/sat-topic-split'
import { EXIT_POOL as TSP_POOL } from '@/data/exit-quizzes/sat-text-structure-purpose'
import { EXIT_POOL as CTC_POOL } from '@/data/exit-quizzes/sat-cross-text-connections'

/** The old lessons: retired as pages, still pools and diagnostic taxonomy. */
const BASES = [
  { slug: 'sat-text-structure-purpose', pool: TSP_POOL, lessons: ['sat-text-purpose', 'sat-text-structure-function'] },
  { slug: 'sat-cross-text-connections', pool: CTC_POOL, lessons: ['sat-cross-text-positions', 'sat-cross-text-agreement'] },
] as const

/** The one-hour topics: the parts of the old lesson each one keeps, and what its exit questions ask. */
const TOPICS = [
  { slug: 'sat-text-purpose', base: 'sat-text-structure-purpose', oldParts: [1, 2, 5], asks: /main purpose of the text|purpose/i },
  { slug: 'sat-text-structure-function', base: 'sat-text-structure-purpose', oldParts: [3, 4, 6], asks: /overall structure of the text|function of the/ },
  { slug: 'sat-cross-text-positions', base: 'sat-cross-text-connections', oldParts: [1, 2, 3], asks: /most likely respond/ },
  { slug: 'sat-cross-text-agreement', base: 'sat-cross-text-connections', oldParts: [4, 5, 6], asks: /most likely agree|difference in how|would \w+ most likely challenge|most likely respond|relationship between the two texts/ },
] as const

describe.each(TOPICS)('$slug', ({ slug, base, oldParts, asks }) => {
  it('is a three-part pick of the old lesson, relabelled for this topic', async () => {
    const config = getInteractiveTopicConfig(slug)
    expect(config?.parts).toHaveLength(3)
    const old = getInteractiveTopicConfig(base)!
    for (let part = 1; part <= 3; part++) {
      const data = await getInteractiveLessonData(slug, part)
      expect(data?.topicSlug).toBe(slug)
      const ids = data!.sections.map((s) => s.id)
      expect(new Set(ids).size).toBe(ids.length)
      // The same sections as the old part, in the same order (nothing copied, nothing dropped).
      const source = await old.parts[oldParts[part - 1] - 1].loader()
      expect(ids).toEqual(source.sections.map((s) => s.id))
      const text = data!.sections.map((s) => (typeof s.content === 'string' ? s.content : '')).join('\n')
      // Generated openers use a colon; the lesson engine strips this line before display.
      expect(text).toContain(`**Part ${part} of 3: ${config!.parts[part - 1].title}**`)
      expect(text).not.toMatch(/Part \d+ of 7/)
      expect(text).not.toMatch(new RegExp(`^## Part (?!${part} )\\d+ Summary`, 'm'))
    }
  })

  it('has an entrance quiz with the two questions of each picked part', async () => {
    expect(hasEntranceQuiz(slug)).toBe(true)
    const quiz = await loadEntranceQuiz(slug)
    expect(quiz!.parts.map((p) => p.partNumber)).toEqual([1, 2, 3])
    const config = getInteractiveTopicConfig(slug)!
    quiz!.parts.forEach((p, i) => expect(p.partTitle).toBe(config.parts[i].title))
    const oldQuiz = (await loadEntranceQuiz(base))!
    for (const n of [1, 2, 3]) {
      const mine = quiz!.questions.filter((q) => q.partNumber === n)
      expect(mine).toHaveLength(2)
      const theirs = oldQuiz.questions.filter((q) => q.partNumber === oldParts[n - 1]).map((q) => q.id).sort()
      expect(mine.map((q) => q.id).sort()).toEqual(theirs)
    }
  })

  it('has an exit quiz of at least 20 items sorted by what the question asks', async () => {
    expect(hasExitQuiz(slug)).toBe(true)
    const all = await generateExitQuiz(slug, 1000, 'medium')
    expect(all.length).toBeGreaterThanOrEqual(20)
    for (const q of all) {
      expect(q.question, q.question.slice(-90)).toMatch(asks)
      expect(q.partNumber).toBeUndefined()
    }
    const a = await generateExitQuiz(slug, 10, undefined, 7)
    const b = await generateExitQuiz(slug, 10, undefined, 7)
    expect(a).toHaveLength(10)
    expect(a.map((q) => q.id)).toEqual(b.map((q) => q.id))
  })

  it('succeeds the old topic, which is hidden, and is covered by the same skill pool', () => {
    expect(satSuccessors(base)).toContain(slug)
    expect(satSplitBase(slug)).toBe(base)
    expect(satCreditSlugs(slug)).toEqual(expect.arrayContaining([base, 'sat-reading-comprehension']))
    expect(isHiddenTopicSlug(base)).toBe(true)
    expect(isHiddenTopicSlug(slug)).toBe(false)
    expect(LEGACY_TOPIC_REDIRECTS[base]).toBe(satSuccessors(base)[0])
    expect(skillSlugsForCourseTopic(slug)).toEqual([base.replace(/^sat-/, 'sat-skill-')])
  })
})

describe.each(BASES)('$slug (old pool, retired page)', ({ slug, pool, lessons }) => {
  it('still resolves to its seven-part lesson for anything that asks by the old slug', async () => {
    const config = getInteractiveTopicConfig(slug)
    expect(config?.parts).toHaveLength(7)
  })

  it('keeps a well-formed lesson-built pool covering every part and tier', () => {
    expect(hasExitQuiz(slug)).toBe(true)
    expect(pool.length).toBeGreaterThanOrEqual(36)
    expect(new Set(pool.map((q) => q.question)).size).toBe(pool.length)
    for (const q of pool) {
      expect(new Set(q.options).size, q.question).toBe(4)
      expect(q.correctAnswer).toBeGreaterThanOrEqual(0)
      expect(q.correctAnswer).toBeLessThan(4)
      expect(['easy', 'medium', 'hard']).toContain(q.difficulty)
      expect(q.question).not.toMatch(/[$`\\]/)
    }
    expect(new Set(pool.map((q) => q.part))).toEqual(new Set([1, 2, 3, 4, 5, 6, 7]))
    for (const tier of ['easy', 'medium', 'hard'] as const) {
      expect(pool.filter((q) => q.difficulty === tier).length).toBeGreaterThanOrEqual(8)
    }
  })

  it('is dealt as before under the old slug: across all seven parts, reproducible from a seed', async () => {
    const a = await generateExitQuiz(slug, 10, undefined, 7)
    const b = await generateExitQuiz(slug, 10, undefined, 7)
    expect(a.map((q) => q.id)).toEqual(b.map((q) => q.id))
    expect(new Set(a.map((q) => q.partNumber)).size).toBe(7)
    const stems = new Set(pool.map((q) => q.question))
    for (const q of a) expect(stems.has(q.question)).toBe(true)
  })

  it('honours a requested difficulty (Core Skills slugs are forced to easy)', async () => {
    for (const tier of ['easy', 'hard'] as const) {
      const quiz = await generateExitQuiz(slug, 8, tier, 3)
      expect(quiz.every((q) => q.difficulty === tier)).toBe(true)
    }
    const core = await generateExitQuiz(`${slug}-core-skills`, 8, 'hard', 3)
    expect(core.every((q) => q.difficulty === 'easy')).toBe(true)
  })

  it('gives every item of its pool to exactly one of its two lessons', () => {
    const ids = lessons.flatMap((l) => SAT_SPLIT_POOLS[l].templates[slug] ?? [])
    expect(new Set(ids).size).toBe(ids.length)
    expect([...ids].sort()).toEqual(pool.map((_, i) => `${slug}-${i}`).sort())
  })

  it('maps to its own competitive skill pool and the Craft & Structure diagnostic domain', () => {
    expect(skillSlugsForCourseTopic(slug)).toEqual([slug.replace(/^sat-/, 'sat-skill-')])
    expect(domainIdForTopicSlug(slug)).toBe('vocabulary')
  })
})

describe('the 700-800 structure, function and cross-text items', () => {
  it('go to the lesson that teaches each: function and structure to one, the response to the other', () => {
    const tier = hardTierFor('sat-reading-comprehension')
    const structure = hardTierFor('sat-text-structure-function')
    const response = hardTierFor('sat-cross-text-positions')
    expect(structure.length + response.length).toBe(tier.length)
    for (const q of structure) expect(q.question).toMatch(/overall structure of the text|function of the/)
    for (const q of response) expect(q.question).toMatch(/how would the author of Text [12] most likely respond/)
    expect(hardTierFor('sat-text-purpose')).toHaveLength(0)
    expect(hardTierFor('sat-cross-text-agreement')).toHaveLength(0)
  })
})

describe('craftStructureTopicFor', () => {
  it('reads the skill from College Board stems', () => {
    expect(craftStructureTopicFor('Text 1\nA.\n\nText 2\nB.\n\nBased on the texts, how would the author of Text 2 most likely respond?')).toBe('sat-cross-text-connections')
    expect(craftStructureTopicFor('Which choice best states the main purpose of the text?')).toBe('sat-text-structure-purpose')
    expect(craftStructureTopicFor('Which choice best describes the overall structure of the text?')).toBe('sat-text-structure-purpose')
    expect(craftStructureTopicFor('Which choice best describes the function of the second sentence in the text as a whole?')).toBe('sat-text-structure-purpose')
    expect(craftStructureTopicFor('As used in the text, what does the word "check" most nearly mean?')).toBeNull()
    expect(craftStructureTopicFor('Which choice best states the main idea of the text?')).toBeNull()
  })
})

describe('diagnostic recommendations', () => {
  const q = (over: Partial<DiagnosticQuestion>): DiagnosticQuestion => ({
    id: Math.random().toString(36),
    question: 'Q',
    options: ['a', 'b', 'c', 'd'],
    correctIndex: 0,
    explanation: '',
    category: 'x',
    domain: 'vocabulary',
    sourceSlug: 'sat-vocabulary-context',
    section: 'reading-writing',
    ...over,
  })

  it('sends a missed cross-text passage question to Cross-Text Connections', () => {
    const questions = [
      q({ question: 'Based on the texts, how would the author of Text 2 most likely respond to the claim in Text 1?', sourceSlug: 'passage-science' }),
      q({ question: 'As used in the text, what does the word "plastic" most nearly mean?' }),
    ]
    const res = analyzeDiagnosticResults(questions, [{ questionIndex: 0, selectedIndex: 2 }, { questionIndex: 1, selectedIndex: 0 }])
    expect(res.recommendedTopics[0].slug).toBe('sat-cross-text-connections')
  })

  it('sends a missed function question from the reading pool to Text Structure and Purpose', () => {
    const questions = [
      q({ question: 'Which choice best describes the function of the third sentence in the text as a whole?', sourceSlug: 'sat-reading-comprehension', domain: 'comprehension' }),
      q({ question: 'Which choice best states the main idea of the text?', sourceSlug: 'sat-central-ideas-details', domain: 'comprehension' }),
    ]
    const res = analyzeDiagnosticResults(questions, [{ questionIndex: 0, selectedIndex: 1 }, { questionIndex: 1, selectedIndex: 0 }])
    expect(res.recommendedTopics[0].slug).toBe('sat-text-structure-purpose')
  })

  it('still sends a missed words-in-context question to Vocabulary in Context', () => {
    const res = analyzeDiagnosticResults(
      [q({ question: 'As used in the text, what does the word "check" most nearly mean?' })],
      [{ questionIndex: 0, selectedIndex: 3 }],
    )
    expect(res.recommendedTopics[0].slug).toBe('sat-vocabulary-context')
  })
})

describe('track routing', () => {
  it('routes both topics to the 700-800 Reading Comprehension lesson and to their one-hour lessons otherwise', () => {
    // The diagnostic recommends the base slug; the plan routes it by lane.
    expect(trackSlugFor('sat-text-structure-purpose', 'advanced')).toBe('sat-reading-comprehension-advanced')
    expect(trackSlugFor('sat-cross-text-connections', 'advanced')).toBe('sat-reading-comprehension-advanced')
    // No Core Skills twin exists, so the plan falls back to the base topic,
    // which it then lists as its one-hour lessons (buildSatPlan, satSuccessors).
    expect(trackSlugFor('sat-text-structure-purpose', 'core-skills')).toBe('sat-text-structure-purpose-core-skills')
    expect(trackSlugFor('sat-cross-text-connections', 'regular')).toBe('sat-cross-text-connections')
    expect(satSuccessors('sat-text-structure-purpose')).toEqual(['sat-text-purpose', 'sat-text-structure-function'])
    expect(satSuccessors('sat-cross-text-connections')).toEqual(['sat-cross-text-positions', 'sat-cross-text-agreement'])
  })
})
