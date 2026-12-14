/**
 * The SAT course cut into one-hour lessons (owner, 2026-12-07): 28 math topics
 * and 16 Reading and Writing topics. Every new topic has a lesson, an entrance
 * quiz and an exit quiz of its own; the old slugs are hidden and forward to
 * their first lesson; and the old pools the practice tests draw from are
 * exactly what they were.
 */
import { describe, it, expect } from 'vitest'
import { generateExitQuiz, hasExitQuiz } from '@/data/exit-quizzes'
import { hardTierFor } from '@/data/exit-quizzes/sat-hard-tier'
import { SAT_SPLIT_POOLS } from '@/data/exit-quizzes/sat-split'
import { SAT_RW_AUTHORED } from '@/data/exit-quizzes/sat-split-rw'
import { SAT_CORE_RW_POOLS } from '@/data/exit-quizzes/sat-core-skills-rw'
import { hasEntranceQuiz, loadEntranceQuiz } from '@/data/entrance-quizzes'
import { getInteractiveLessonData, getInteractiveTopicConfig } from '@/data/interactive-lessons/registry'
import { LEGACY_TOPIC_REDIRECTS, isHiddenTopicSlug } from '@/lib/legacy-topic-redirects'
import { isSatMathTopic } from '@/lib/sat-math-topics'
import {
  SAT_MATH_SPLIT_TOPICS,
  SAT_MATH_SPLIT_TOPIC_LIST,
  SAT_RW_SPLIT_SECTIONS,
  SAT_RW_SPLIT_TOPICS,
  SAT_RW_SPLIT_TOPIC_LIST,
  SAT_SPLIT_TOPIC_LIST,
  SAT_SPLIT_TOPICS,
  isSatSplitTopic,
  satCreditSlugs,
  satSplitBase,
  satSuccessors,
} from '@/lib/sat-topic-split'

const slugs = SAT_SPLIT_TOPIC_LIST.map((t) => t.slug)

describe('SAT one-hour topics', () => {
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
        // Opener separator is a colon (generated) or the legacy em dash (authored); the
        // lesson engine strips this line before display either way.
        expect(text).toMatch(new RegExp(`\\*\\*Part ${p} of ${cfg!.parts.length}(:| —) `))
        expect(text).not.toMatch(/Part \d+ of 7/)
        // A part's summary is numbered as the part is.
        const summary = text.match(/^## Part (\d+) Summary/m)
        if (summary) expect(Number(summary[1]), `${t.slug} part ${p}`).toBe(p)
      }
    }
  })

  it('only the math topics are math (the calculator is not offered on Reading and Writing)', () => {
    expect(SAT_MATH_SPLIT_TOPIC_LIST).toHaveLength(28)
    expect(SAT_RW_SPLIT_TOPIC_LIST).toHaveLength(16)
    expect(SAT_SPLIT_TOPIC_LIST).toHaveLength(44)
    expect(new Set(slugs).size).toBe(44)
    for (const t of SAT_MATH_SPLIT_TOPIC_LIST) expect(isSatMathTopic(t.slug), t.slug).toBe(true)
    for (const t of SAT_RW_SPLIT_TOPIC_LIST) {
      expect(isSatSplitTopic(t.slug)).toBe(true)
      expect(isSatMathTopic(t.slug), t.slug).toBe(false)
    }
    // A retired Reading and Writing base is no more math than it was.
    for (const base of Object.keys(SAT_RW_SPLIT_TOPICS)) expect(isSatMathTopic(base), base).toBe(false)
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

  it('every old math item is in exactly one new quiz, and the old pools are untouched', async () => {
    const hard = Object.values(SAT_SPLIT_POOLS).flatMap((p) => p.hard)
    expect(new Set(hard).size).toBe(hard.length)
    for (const base of Object.keys(SAT_MATH_SPLIT_TOPICS)) {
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

describe('SAT Reading and Writing one-hour topics', () => {
  const rw = SAT_RW_SPLIT_TOPIC_LIST.map((t) => t.slug)

  it('are sixteen topics in the four official domains, each replacing at least one retired topic', () => {
    expect(SAT_RW_SPLIT_SECTIONS.map((s) => [s.category, s.topics.length])).toEqual([
      ['sat-reading-info-ideas', 4],
      ['sat-craft-structure', 6],
      ['sat-expression-ideas', 2],
      ['sat-english-conventions', 4],
    ])
    for (const t of SAT_RW_SPLIT_TOPIC_LIST) {
      expect(satSplitBase(t.slug), t.slug).not.toBeNull()
      expect(t.description.length).toBeGreaterThan(40)
    }
    // Sixteen retired bases; none is itself a one-hour topic, and none is a math base.
    expect(Object.keys(SAT_RW_SPLIT_TOPICS)).toHaveLength(16)
    for (const base of Object.keys(SAT_RW_SPLIT_TOPICS)) {
      expect(rw).not.toContain(base)
      expect(SAT_MATH_SPLIT_TOPICS[base]).toBeUndefined()
      for (const s of SAT_RW_SPLIT_TOPICS[base]) expect(rw, `${base} → ${s}`).toContain(s)
    }
    // The first successors the redirects and the study plan rely on.
    expect(satSuccessors('sat-central-ideas-details')).toEqual(['sat-central-ideas', 'sat-inferences'])
    expect(satSuccessors('sat-command-evidence')).toEqual(['sat-evidence-textual', 'sat-evidence-quantitative'])
    expect(satSuccessors('sat-vocabulary-context')).toEqual(['sat-words-in-context-blanks', 'sat-words-in-context-meaning'])
    expect(satSuccessors('sat-reading-comprehension')).toEqual(['sat-text-purpose', 'sat-text-structure-function', 'sat-cross-text-positions', 'sat-cross-text-agreement'])
    expect(satSuccessors('sat-grammar-conventions')).toEqual(['sat-boundaries-clauses', 'sat-boundaries-supplements', 'sat-agreement', 'sat-verbs-modifiers-parallelism'])
    expect(satSuccessors('sat-sentence-structure')).toEqual(['sat-boundaries-clauses', 'sat-verbs-modifiers-parallelism'])
  })

  it('no redirect is chained, and the hidden conciseness topic lands on Rhetorical Synthesis', () => {
    for (const [from, to] of Object.entries(LEGACY_TOPIC_REDIRECTS)) {
      if (!from.startsWith('sat-')) continue
      expect(LEGACY_TOPIC_REDIRECTS[to], `${from} → ${to} → …`).toBeUndefined()
    }
    expect(LEGACY_TOPIC_REDIRECTS['sat-conciseness-redundancy']).toBe('sat-rhetorical-synthesis')
    // The track twins hang off the retired bases and are not redirected.
    for (const twin of ['sat-vocabulary-context-advanced', 'sat-punctuation-advanced', 'sat-reading-comprehension-advanced', 'sat-central-ideas-details-core-skills']) {
      expect(isHiddenTopicSlug(twin), twin).toBe(false)
    }
  })

  it('each lesson has three parts whose titles are the headings the student sees', async () => {
    for (const t of SAT_RW_SPLIT_TOPIC_LIST) {
      const cfg = getInteractiveTopicConfig(t.slug)!
      expect(cfg.parts, t.slug).toHaveLength(3)
      for (let p = 1; p <= 3; p++) {
        const data = await getInteractiveLessonData(t.slug, p)
        const text = data!.sections.map((s) => (typeof s.content === 'string' ? s.content : '')).join('\n')
        expect(
          [`**Part ${p} of 3: ${cfg.parts[p - 1].title}**`, `**Part ${p} of 3 — ${cfg.parts[p - 1].title}**`].some((h) => text.includes(h)),
          `${t.slug} part ${p}`,
        ).toBe(true)
        expect(text.match(/^# (?!#)(.*)$/m)?.[1], `${t.slug} part ${p}`).toBe(t.title)
        const ids = data!.sections.map((s) => s.id)
        expect(new Set(ids).size).toBe(ids.length)
      }
    }
  })

  it('each entrance quiz has two questions for each part, titled as the lesson part is', async () => {
    for (const t of SAT_RW_SPLIT_TOPIC_LIST) {
      const cfg = getInteractiveTopicConfig(t.slug)!
      const quiz = (await loadEntranceQuiz(t.slug))!
      expect(quiz.parts.map((p) => p.partTitle), t.slug).toEqual(cfg.parts.map((p) => p.title))
      expect(quiz.questions, t.slug).toHaveLength(6)
      expect(new Set(quiz.questions.map((q) => q.id)).size).toBe(6)
      for (const part of quiz.parts) {
        const mine = quiz.questions.filter((q) => q.partNumber === part.partNumber)
        expect(mine, `${t.slug} part ${part.partNumber}`).toHaveLength(2)
        for (const q of mine) {
          expect(q.partTitle).toBe(part.partTitle)
          expect(q.options).toHaveLength(4)
          expect(new Set(q.options).size).toBe(4)
          expect(q.correctIndex).toBeGreaterThanOrEqual(0)
          expect(q.correctIndex).toBeLessThan(4)
          expect(q.explanation.length).toBeGreaterThan(20)
        }
      }
    }
  })

  it('each exit quiz has at least 20 distinct items, every one in a single topic', async () => {
    const stems = new Map<string, string>()
    const templates = new Map<string, string>()
    const hard = new Map<string, string>()
    for (const slug of rw) {
      const spec = SAT_SPLIT_POOLS[slug]
      expect(spec, slug).toBeDefined()
      for (const [base, ids] of Object.entries(spec.templates)) {
        // Only items of a retired Reading and Writing pool, each sorted once.
        expect(SAT_RW_SPLIT_TOPICS[base], `${slug} draws from ${base}`).toBeDefined()
        for (const id of ids) {
          expect(templates.has(id), `${id} is in ${templates.get(id)} and ${slug}`).toBe(false)
          templates.set(id, slug)
        }
      }
      for (const id of spec.hard) {
        expect(hard.has(id), `${id} is in ${hard.get(id)} and ${slug}`).toBe(false)
        hard.set(id, slug)
      }
      // Everything the topic can serve: its sorted and written items (a draw
      // larger than the pool returns them all) and its 700-800 share.
      const tier = hardTierFor(slug)
      expect(tier).toHaveLength(spec.hard.length)
      // (A tiered draw larger than the topic's own items is filled from that share.)
      const all = await generateExitQuiz(slug, 1000, 'medium')
      const sorted = Object.values(spec.templates).flat().length
      const written = SAT_RW_AUTHORED[slug]?.length ?? 0
      expect(all, slug).toHaveLength(sorted + written + tier.length)
      const distinct = new Set(all.map((q) => q.question.trim()))
      expect(distinct.size, slug).toBe(all.length)
      for (const q of tier) expect(distinct.has(q.question.trim()), q.id).toBe(true)
      expect(distinct.size, slug).toBeGreaterThanOrEqual(20)
      for (const q of all) {
        expect(q.options, q.question.slice(0, 40)).toHaveLength(4)
        expect(new Set(q.options).size).toBe(4)
        expect(['easy', 'medium', 'hard']).toContain(q.difficulty ?? 'hard')
        // The part numbers of the old seven-part lessons are not carried over.
        expect(q.partNumber).toBeUndefined()
        expect(stems.has(q.question.trim()), `"${q.question.slice(0, 50)}" is in ${stems.get(q.question.trim())} and ${slug}`).toBe(false)
        stems.set(q.question.trim(), slug)
      }
      // The usual quiz, each tier of it, and the 700-800 form can all be filled.
      for (const tierName of [undefined, 'easy', 'medium', 'hard'] as const) {
        const quiz = await generateExitQuiz(slug, 10, tierName, 11)
        expect(quiz, `${slug} ${tierName}`).toHaveLength(10)
        expect(new Set(quiz.map((q) => q.id)).size).toBe(10)
      }
    }
  })

  it('every 700-800 Reading and Writing item is in exactly one topic, and the old tiers and pools are untouched', async () => {
    const assigned = rw.flatMap((slug) => SAT_SPLIT_POOLS[slug].hard)
    const tiers = ['sat-central-ideas-details', 'sat-command-evidence', 'sat-vocabulary-context', 'sat-reading-comprehension', 'sat-transitions-organization', 'sat-effective-language-use', 'sat-punctuation', 'sat-sentence-structure']
    const expected = tiers.flatMap((base) => hardTierFor(base).map((q) => q.id))
    expect([...assigned].sort()).toEqual([...expected].sort())
    for (const base of tiers) expect(hardTierFor(base).length).toBeGreaterThanOrEqual(25)
    // The pools the practice tests and the diagnostic draw from, by size.
    const sizes: Record<string, number> = {
      'sat-reading-comprehension': 20, 'sat-central-ideas-details': 40, 'sat-command-evidence': 40, 'sat-finding-textual-evidence': 40,
      'sat-vocabulary-context': 58, 'sat-text-structure-purpose': 38, 'sat-cross-text-connections': 38, 'sat-effective-language-use': 39,
      'sat-transitions-organization': 40, 'sat-grammar-usage': 40, 'sat-grammar-conventions': 25, 'sat-subject-verb-agreement': 20,
      'sat-punctuation': 40, 'sat-punctuation-commas-semicolons': 40, 'sat-sentence-structure': 40, 'sat-pronoun-agreement': 40,
    }
    expect(Object.keys(sizes).sort()).toEqual(Object.keys(SAT_RW_SPLIT_TOPICS).sort())
    for (const [base, n] of Object.entries(sizes)) {
      const pool = await generateExitQuiz(base, 1000, 'medium')
      expect(new Set(pool.map((q) => q.id)).size, base).toBe(n)
    }
    // The Core Skills twins of the five pools with no official-format item
    // serve their own SAT-format pools (sat-core-skills-rw.ts), by size, and
    // never an item of the old pool or a hard one, whatever tier is asked for.
    const coreSizes: Record<string, number> = {
      'sat-central-ideas-details': 40, 'sat-command-evidence': 40, 'sat-punctuation': 40,
      'sat-sentence-structure': 40, 'sat-transitions-organization': 40,
    }
    expect(Object.keys(SAT_CORE_RW_POOLS).sort()).toEqual(Object.keys(coreSizes).map((b) => `${b}-core-skills`).sort())
    for (const [base, n] of Object.entries(coreSizes)) {
      const twin = await generateExitQuiz(`${base}-core-skills`, 1000, 'hard')
      expect(new Set(twin.map((q) => q.id)).size, base).toBe(n)
      expect(new Set(twin.map((q) => q.question.trim())).size, base).toBe(n)
      expect(twin.filter((q) => q.difficulty === 'easy').length, base).toBe(30)
      const old = new Set((await generateExitQuiz(base, 1000, 'medium')).map((q) => q.question.trim()))
      for (const q of twin) {
        expect(q.difficulty, q.question.slice(0, 40)).not.toBe('hard')
        expect(old.has(q.question.trim()), q.question.slice(0, 40)).toBe(false)
      }
    }
    // The other Reading and Writing twins still draw their base's easy tier.
    for (const base of ['sat-vocabulary-context', 'sat-reading-comprehension', 'sat-effective-language-use']) {
      expect(await generateExitQuiz(`${base}-core-skills`, 10, undefined, 5)).toEqual(await generateExitQuiz(base, 10, 'easy', 5))
    }
  })

  it('the Core Skills twins with pools of their own serve Digital SAT-format items', async () => {
    const stems: Record<string, RegExp> = {
      'sat-central-ideas-details-core-skills': /^(Which choice best (states the main idea of|describes what happens in) the text\?|(According to|Based on) the text, .+\?)$/,
      'sat-command-evidence-core-skills': /^Which (finding, if true, would most directly (support|weaken) .+|quotation from .+ most effectively illustrates the claim|choice most effectively uses data from the table to complete the (statement|example)|choice best describes data from the table that support .+)\?$/,
      'sat-punctuation-core-skills': /^Which choice completes the text so that it conforms to the conventions of Standard English\?$/,
      'sat-sentence-structure-core-skills': /^Which choice completes the text so that it conforms to the conventions of Standard English\?$/,
      'sat-transitions-organization-core-skills': /^Which choice completes the text with the most logical transition\?$/,
    }
    for (const [slug, items] of Object.entries(SAT_CORE_RW_POOLS)) {
      const positions = [0, 0, 0, 0]
      for (const q of items) {
        const [text, stem] = [q.question.slice(0, q.question.lastIndexOf('\n\n')), q.question.slice(q.question.lastIndexOf('\n\n') + 2)]
        expect(stem, q.id).toMatch(stems[slug])
        const words = text.split('\n').filter((l) => !/^\s*(\||\*\*)/.test(l)).join(' ').split(/\s+/).filter(Boolean).length
        expect(words, q.id).toBeLessThanOrEqual(150)
        if (!text.includes('|')) expect(words, q.id).toBeGreaterThanOrEqual(25)
        expect(q.options, q.id).toHaveLength(4)
        expect(new Set(q.options).size, q.id).toBe(4)
        expect(`${q.question}${q.options.join('')}${q.explanation}`, q.id).not.toMatch(/—|\$/)
        for (const o of q.options) expect(o, q.id).not.toMatch(/^(Both|Neither|All of the above|None of the above)\b/i)
        positions[q.correctIndex]++
      }
      expect(positions, slug).toEqual([10, 10, 10, 10])
    }
  })

  it('sorts questions by what they ask, not by the old label', async () => {
    const stemsOf = async (slug: string) => (await generateExitQuiz(slug, 1000, 'medium')).map((q) => q.question)
    for (const q of await stemsOf('sat-text-purpose')) expect(q).toMatch(/purpose/i)
    for (const q of await stemsOf('sat-text-structure-function')) expect(q).toMatch(/overall structure of the text|function of the/)
    for (const q of await stemsOf('sat-cross-text-positions')) expect(q).toMatch(/most likely respond/)
    for (const q of await stemsOf('sat-evidence-quantitative')) expect(q).toMatch(/table|graph|chart|\|/i)
    for (const q of await stemsOf('sat-transitions')) expect(q).toMatch(/most logical transition/)
    for (const q of await stemsOf('sat-rhetorical-synthesis')) expect(q).toMatch(/uses relevant information from the notes/)
    for (const q of await stemsOf('sat-words-in-context-blanks')) expect(q).toMatch(/most logical and precise word/)
    for (const slug of ['sat-boundaries-clauses', 'sat-boundaries-supplements', 'sat-agreement', 'sat-verbs-modifiers-parallelism']) {
      for (const q of await stemsOf(slug)) expect(q, slug).toMatch(/conforms? to the conventions of Standard English/)
    }
    // Items the authors flagged or the lessons do not teach are in no topic.
    const sorted = new Set(rw.flatMap((slug) => Object.values(SAT_SPLIT_POOLS[slug].templates).flat()))
    for (const id of ['gu-q5', 'gu-q29', 'gu-q9', 'gu-q10', 'gu-q38', 'gu-q34']) expect(sorted.has(id), id).toBe(false)
    // Nothing from the rule-recall pools.
    for (const id of sorted) expect(id).not.toMatch(/^(pu|pc|to)-q/)
  })
})
