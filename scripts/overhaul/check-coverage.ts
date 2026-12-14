/**
 * Count flashcards (exports + card seeds) that have a card check, keyed by
 * checkKey(front). `--head` reads the cards as of git HEAD; default reads the
 * working tree. Checks always come from the working tree (compose.ts).
 *   npx tsx scripts/overhaul/check-coverage.ts [--head]
 * Used to prove the W8 rekey kept coverage equal: run --head before the rekey
 * and the default after it.
 */
import { execSync } from 'child_process'
import { composeCardChecks } from '../../src/data/flashcard-checks/compose'
import { checkKey } from '../../src/lib/flashcard-check-core'
import { loadCardFiles, type Card } from './lib/cards'

const head = process.argv.includes('--head')
const checks = composeCardChecks()
const keys = new Map(Object.entries(checks).map(([t, list]) => [t, new Set(list.map(([k]) => k))]))
let cards = 0
let covered = 0
for (const cf of loadCardFiles()) {
  let list: Card[] = cf.cards
  if (head) {
    try {
      const d = JSON.parse(execSync(`git show HEAD:"${cf.file}"`, { encoding: 'utf8', maxBuffer: 1e9 }))
      list = Array.isArray(d) ? d : d.cards
    } catch { continue }
  }
  for (const c of list) {
    cards++
    if (keys.get(c.topicSlug)?.has(checkKey(c.front))) covered++
  }
}
console.log(`${head ? 'HEAD' : 'working tree'}: ${covered} of ${cards} cards have a check`)
