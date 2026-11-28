import { describe, it, expect } from 'vitest'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { expectedFiles } from '../../scripts/flashcard-checks/build-json'
import { CARD_CHECK_TOPICS, GENERATED_DIR, cardCheckFor, cardChecksFor } from '@/data/flashcard-checks'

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
