import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { checkKey, type CardCheck } from '@/lib/flashcard-check-core'
import { OPTIONAL_CHECK_TOPICS } from './optional-topics'

export { OPTIONAL_CHECK_TOPICS }

/**
 * Card-check questions at run time, read from `generated/` (one JSON file per
 * topic plus `index.json`), so the 7+ MB of question text is never compiled
 * into the server bundle. The authored source is the TS in this folder,
 * composed by `compose.ts`; after any change there run
 *   npx tsx scripts/flashcard-checks/build-json.ts
 * (tests/lib/flashcard-checks-json.test.ts fails while the JSON is stale).
 * next.config.ts `outputFileTracingIncludes` ships `generated/` with the two
 * routes that use it (the daily check and the teacher Engagement tab).
 */
export const GENERATED_DIR = join(process.cwd(), 'src', 'data', 'flashcard-checks', 'generated')

type TopicIndex = { topics: string[] }

function readJson<T>(file: string): T {
  return JSON.parse(readFileSync(join(GENERATED_DIR, file), 'utf8')) as T
}

/** Topics with at least one card-check question. */
export const CARD_CHECK_TOPICS: string[] = readJson<TopicIndex>('index.json').topics

/** Topics whose checks make the daily check required (every topic not in OPTIONAL_CHECK_TOPICS). */
export const REQUIRED_CHECK_TOPICS: string[] = CARD_CHECK_TOPICS.filter((t) => !OPTIONAL_CHECK_TOPICS.has(t))

const KNOWN = new Set(CARD_CHECK_TOPICS)
const CACHE = new Map<string, Map<string, CardCheck[]>>()

function topicIndex(topicSlug: string): Map<string, CardCheck[]> | undefined {
  if (!KNOWN.has(topicSlug)) return undefined
  let m = CACHE.get(topicSlug)
  if (!m) {
    m = new Map(readJson<[string, CardCheck[]][]>(`${topicSlug}.json`))
    CACHE.set(topicSlug, m)
  }
  return m
}

/** Every check question written for a card (the first, then its further ones); empty when none has been written. */
export function cardChecksFor(topicSlug: string, front: string): CardCheck[] {
  return topicIndex(topicSlug)?.get(checkKey(front)) ?? []
}

/** One of a card's check questions (the first unless `variant` says otherwise), or null when it doesn't exist. */
export function cardCheckFor(topicSlug: string, front: string, variant: number = 0): CardCheck | null {
  return cardChecksFor(topicSlug, front)[variant] ?? null
}
