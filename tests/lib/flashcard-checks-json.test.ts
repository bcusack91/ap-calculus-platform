import { describe, it, expect } from 'vitest'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { expectedFiles } from '../../scripts/flashcard-checks/build-json'
import { CARD_CHECK_TOPICS, GENERATED_DIR, OPTIONAL_CHECK_TOPICS, REQUIRED_CHECK_TOPICS, cardCheckFor, cardChecksFor } from '@/data/flashcard-checks'
import { TOPIC_CHECKS } from '@/data/flashcard-checks/topics'

/** How many cards of a topic have questions in the generated JSON. */
const cardsWithChecks = (topic: string): number =>
  (JSON.parse(readFileSync(join(GENERATED_DIR, `${topic}.json`), 'utf8')) as unknown[]).length

// The site reads card checks from generated JSON (so the build never compiles
// the question text); the TS in src/data/flashcard-checks is the source.
describe('card-check JSON (generated/) matches the authored TS', () => {
  const want = expectedFiles()

  it('has every file, each up to date, and nothing extra', () => {
    expect(existsSync(GENERATED_DIR)).toBe(true)
    const have = readdirSync(GENERATED_DIR).filter((f) => f.endsWith('.json')).sort()
    expect(have).toEqual([...want.keys()].sort())
    const stale = [...want].filter(([f, s]) => readFileSync(join(GENERATED_DIR, f), 'utf8') !== s).map(([f]) => f)
    // Fix: npx tsx scripts/flashcard-checks/build-json.ts
    expect(stale).toEqual([])
  })

  it('serves a card its questions through the run-time loader', () => {
    expect(CARD_CHECK_TOPICS.length).toBeGreaterThan(0)
    const topic = CARD_CHECK_TOPICS[0]
    const [key, questions] = (JSON.parse(want.get(`${topic}.json`)!) as [string, unknown[]][])[0]
    expect(cardChecksFor(topic, key)).toEqual(questions)
    expect(cardCheckFor(topic, key)).toEqual(questions[0])
    expect(cardCheckFor('not-a-topic', key)).toBeNull()
    expect(cardChecksFor(topic, 'no card has this front')).toEqual([])
  })
})

// Partly covered topics (owner, Dec 2026): their checks are live but only OFFER
// the daily check; see src/data/flashcard-checks/optional-topics.ts.
describe('optional card-check topics', () => {
  const exportCards = (): Map<string, string[]> => {
    const dir = join(process.cwd(), 'prisma', 'flashcard-exports')
    const by = new Map<string, string[]>()
    for (const course of readdirSync(dir)) {
      for (const f of readdirSync(join(dir, course)).filter((x) => x.endsWith('.json'))) {
        const cards = JSON.parse(readFileSync(join(dir, course, f), 'utf8')) as unknown
        if (!Array.isArray(cards)) continue
        for (const c of cards as { topicSlug?: string; front?: string }[]) {
          if (c.topicSlug && c.front) by.set(c.topicSlug, [...(by.get(c.topicSlug) ?? []), c.front])
        }
      }
    }
    return by
  }

  it('lists only registered topics, and the rest stay required', () => {
    for (const t of OPTIONAL_CHECK_TOPICS) expect(CARD_CHECK_TOPICS).toContain(t)
    expect(REQUIRED_CHECK_TOPICS).toEqual(CARD_CHECK_TOPICS.filter((t) => !OPTIONAL_CHECK_TOPICS.has(t)))
    expect(REQUIRED_CHECK_TOPICS.length + OPTIONAL_CHECK_TOPICS.size).toBe(CARD_CHECK_TOPICS.length)
  })

  it('never includes a full rollout (MCAT, SAT, ACT, or a topic with video-deck checks)', () => {
    for (const t of OPTIONAL_CHECK_TOPICS) {
      expect(t).not.toMatch(/^(mcat|sat|act)-/)
      // A video-deck topic holds more questions than its own topic file.
      expect(cardsWithChecks(t)).toBe(Object.keys(TOPIC_CHECKS[t] ?? {}).length)
    }
  })

  it('is cleared once a topic is fully covered (then it must be required)', () => {
    const byTopic = exportCards()
    for (const t of OPTIONAL_CHECK_TOPICS) {
      const fronts = byTopic.get(t) ?? []
      const covered = fronts.filter((f) => cardCheckFor(t, f)).length
      // Every listed card is in the card exports under its current text...
      expect(covered, `${t}: checks that match no exported card`).toBe(cardsWithChecks(t))
      // ...and the topic still has cards without checks; if not, remove it from OPTIONAL_CHECK_TOPICS.
      expect(covered, `${t} is fully covered: remove it from OPTIONAL_CHECK_TOPICS`).toBeLessThan(fronts.length)
    }
  })
})
