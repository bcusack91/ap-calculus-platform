import { describe, expect, it } from 'vitest'
import fs from 'fs'
import path from 'path'
import { optionPositionHits } from '../../scripts/act-rebuild/option-position'
import { ACT_REBUILD_TOPICS } from '@/lib/act-rebuild-topics'
import { actTwinSlug } from '@/lib/act-topic-split'

/**
 * Options are shuffled on screen, so a question or explanation may not name an
 * option by its position ("the last choice") or letter ("option B"): the
 * student sees a different option there. Covers every live ACT question.
 */
type Q = { where: string; question?: string; explanation?: string }
const ROOT = path.resolve(__dirname, '../..')

/** Every object in `value` that looks like a question (has options and an explanation). */
function questionsIn(value: unknown, where: string, out: Q[]) {
  if (Array.isArray(value)) value.forEach((v, i) => questionsIn(v, `${where}[${i}]`, out))
  else if (value && typeof value === 'object') {
    const o = value as Record<string, unknown>
    const label = typeof o.id === 'string' ? `${where}#${o.id}` : where
    if (typeof o.explanation === 'string') out.push({ where: label, question: typeof o.question === 'string' ? o.question : undefined, explanation: o.explanation })
    for (const v of Object.values(o)) if (v && typeof v === 'object') questionsIn(v, label, out)
  }
}

async function load(rel: string): Promise<Q[]> {
  const file = path.join(ROOT, rel)
  if (!fs.existsSync(file)) return []
  const out: Q[] = []
  const mod = (await import(/* @vite-ignore */ file)) as Record<string, unknown>
  for (const v of Object.values(mod)) if (typeof v !== 'function') questionsIn(v, path.basename(rel), out)
  return out
}

/** The letter-of-the-day question is ABOUT answer letters on the paper test. */
const isLetterOfTheDay = (q: Q) => !!q.question && /letter of the day/i.test(q.question)

const offenders = (qs: Q[]) =>
  qs.filter((q) => !isLetterOfTheDay(q)).flatMap((q) => [q.question, q.explanation].flatMap(optionPositionHits).map((h) => `${q.where}: ${h}`))

describe('optionPositionHits', () => {
  it('finds positions and letters', () => {
    for (const bad of ['The last choice swaps them.', 'so the first two options are out', 'The first and last choices reverse it', 'Option B is a splice.', 'The third option is too strong.', 'choices A and C fail']) {
      expect(optionPositionHits(bad), bad).not.toHaveLength(0)
    }
  })
  it('leaves ordinary uses alone', () => {
    for (const ok of ['The first two terms cancel.', 'Stop at the first choice that works.', 'This answers a different question.', 'It puts a sign on the first answer.', 'The other two choices are too broad.']) {
      expect(optionPositionHits(ok), ok).toEqual([])
    }
  })
})

describe('ACT questions never name an option by its position', () => {
  const slugs = [...ACT_REBUILD_TOPICS.map((t) => t.slug), 'act-test-day-strategy-act']

  it('lessons, on every track', async () => {
    const qs: Q[] = []
    for (const slug of slugs) {
      for (const s of [slug, actTwinSlug(slug, 'foundations'), actTwinSlug(slug, 'thirty-plus')]) {
        for (let p = 1; p <= 7; p++) qs.push(...(await load(`src/data/interactive-lessons/act-${s}-part${p}.ts`)))
      }
    }
    expect(qs.length).toBeGreaterThan(1300)
    expect(offenders(qs)).toEqual([])
  })

  it('exit pools', async () => {
    const qs: Q[] = []
    for (const slug of ACT_REBUILD_TOPICS.map((t) => t.slug)) qs.push(...(await load(`src/data/exit-quizzes/lesson-built/${slug}.ts`)))
    expect(qs.length).toBeGreaterThan(1800)
    expect(offenders(qs)).toEqual([])
  })

  it('entrance quizzes', () => {
    // The questions are private to each module, so read the explanation strings from the source.
    const found: string[] = []
    for (const slug of slugs) {
      const file = path.join(ROOT, `src/data/entrance-quizzes/${slug}.ts`)
      if (!fs.existsSync(file)) continue
      for (const h of optionPositionHits(fs.readFileSync(file, 'utf8').replace(/^\s*(\/\/|\*|\/\*).*$/gm, ''))) found.push(`${slug}: ${h}`)
    }
    expect(found).toEqual([])
  })

  it('card checks', () => {
    const qs: Q[] = []
    for (const slug of ACT_REBUILD_TOPICS.map((t) => t.slug)) {
      const file = path.join(ROOT, `src/data/flashcard-checks/generated/${slug}.json`)
      questionsIn(JSON.parse(fs.readFileSync(file, 'utf8')), slug, qs)
    }
    expect(qs.length).toBeGreaterThan(3000)
    expect(offenders(qs)).toEqual([])
  })
})

describe('30+ exit quizzes', () => {
  it('every rebuilt pool keeps at least 10 hard and 10 easy items', async () => {
    for (const { slug } of ACT_REBUILD_TOPICS) {
      const mod = (await import(/* @vite-ignore */ path.join(ROOT, `src/data/exit-quizzes/lesson-built/${slug}.ts`))) as { EXIT_POOL: { difficulty: string }[] }
      expect(mod.EXIT_POOL.filter((q) => q.difficulty === 'hard').length, slug).toBeGreaterThanOrEqual(10)
      expect(mod.EXIT_POOL.filter((q) => q.difficulty === 'easy').length, slug).toBeGreaterThanOrEqual(10)
    }
  })
})
