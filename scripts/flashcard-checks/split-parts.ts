/**
 * Cut a topic set's cards into parts for the authors of FURTHER questions
 * (VARIANT-BRIEF.md): writes <outDir>/<set>.p<N>-cards.json, each card with its
 * `firstQuestion` from src/data/flashcard-checks/topics/<set>.ts.
 *
 *   npx tsx scripts/flashcard-checks/split-parts.ts <set> <outDir> [cardsPerPart=20]
 */
import { readFileSync, writeFileSync } from 'fs'
import { loadChecks } from './sets'
import { checkKey } from '../../src/lib/flashcard-check-core'

async function main() {
  const [set, out, per = '20'] = process.argv.slice(2)
  const cards = JSON.parse(readFileSync(`${out}/${set}-cards.json`, 'utf8')) as { front: string; back: string }[]
  const checks = new Map(Object.entries(await loadChecks(set)).map(([f, c]) => [checkKey(f), c]))
  const parts = Math.ceil(cards.length / Number(per))
  const size = Math.ceil(cards.length / parts)
  for (let p = 0; p < parts; p++) {
    const slice = cards.slice(p * size, (p + 1) * size).map((c) => {
      const q = checks.get(checkKey(c.front))
      if (!q) throw new Error(`no first question for: ${c.front}`)
      return { front: c.front, back: c.back, firstQuestion: { question: q.question, options: q.options, correct: q.options[q.correctAnswer] } }
    })
    writeFileSync(`${out}/${set}.p${p + 1}-cards.json`, JSON.stringify(slice, null, 1))
    console.log(`${set}.p${p + 1}: ${slice.length} cards`)
  }
}
main().catch((e) => { console.error(e); process.exit(1) })
