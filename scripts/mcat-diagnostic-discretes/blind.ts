/**
 * Blind-solve harness for the authored MCAT diagnostic discretes.
 *   npx tsx scripts/mcat-diagnostic-discretes/blind.ts make <dir> [name …]     # keyless copies, options reshuffled
 *   npx tsx scripts/mcat-diagnostic-discretes/blind.ts compare <dir>           # solver answers vs keys
 * A solver reads <dir>/<name>.blind.json and writes <dir>/<name>.answers.json:
 *   [{ "id": "dd-gc-01", "answer": 2, "confidence": "high|medium|low", "note": "only if something is wrong with the item" }]
 * `answer` is the index into the blind file's (reshuffled) options.
 */
import { createHash } from 'crypto'
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'fs'
import path from 'path'

const SRC = path.join(process.cwd(), 'src/data/mcat-practice/diagnostic-discretes')
type Item = { id: string; question: string; options: string[]; correctAnswer: number; topic: string; difficulty: string }

/** Deterministic option order per item, unrelated to the authored order. */
function order(id: string): number[] {
  return [0, 1, 2, 3]
    .map((i) => ({ i, k: createHash('sha1').update(`${id}:${i}:blind`).digest('hex') }))
    .sort((a, b) => a.k.localeCompare(b.k))
    .map((x) => x.i)
}
const names = () => readdirSync(SRC).filter((f) => f.endsWith('.json')).map((f) => f.replace(/\.json$/, ''))
const load = (name: string) => JSON.parse(readFileSync(path.join(SRC, `${name}.json`), 'utf8')) as Item[]

const [mode, dir, ...only] = process.argv.slice(2)
if (!dir || !['make', 'compare'].includes(mode)) { console.log('usage: blind.ts make|compare <dir> [name …]'); process.exit(1) }
mkdirSync(dir, { recursive: true })

if (mode === 'make') {
  for (const name of only.length ? only : names()) {
    const blind = load(name).map((q) => ({ id: q.id, question: q.question, options: order(q.id).map((i) => q.options[i]) }))
    writeFileSync(path.join(dir, `${name}.blind.json`), JSON.stringify(blind, null, 2))
    console.log(`${name}: ${blind.length} items`)
  }
} else {
  let total = 0, agree = 0
  for (const name of names()) {
    const file = path.join(dir, `${name}.answers.json`)
    if (!existsSync(file)) { console.log(`${name}: no answers file`); continue }
    const answers = new Map((JSON.parse(readFileSync(file, 'utf8')) as { id: string; answer: number; confidence?: string; note?: string }[]).map((a) => [a.id, a]))
    for (const q of load(name)) {
      const a = answers.get(q.id)
      total++
      if (!a) { console.log(`MISSING  ${q.id}`); continue }
      const picked = order(q.id)[a.answer]
      if (picked === q.correctAnswer) agree++
      else console.log(`DISAGREE ${q.id}: key "${q.options[q.correctAnswer]}" vs solver "${q.options[picked]}"${a.note ? ` | ${a.note}` : ''}`)
      if (picked === q.correctAnswer && a.note) console.log(`NOTE     ${q.id}: ${a.note}`)
      if (picked === q.correctAnswer && a.confidence === 'low') console.log(`LOWCONF  ${q.id}`)
    }
  }
  console.log(`${agree}/${total} agree`)
}
