/**
 * Writes the card-check questions the site reads at run time:
 *   src/data/flashcard-checks/generated/index.json   { topics: [...] }
 *   src/data/flashcard-checks/generated/<topic>.json  [[checkKey(front), [question, ...]], ...]
 * from the authored TS (src/data/flashcard-checks/compose.ts). Run after ANY
 * change to a check or variant file, register.ts, or the video-deck tables:
 *
 *   npx tsx scripts/flashcard-checks/build-json.ts          write
 *   npx tsx scripts/flashcard-checks/build-json.ts --check  exit 1 if stale (writes nothing)
 *
 * One entry per line, so a git diff shows which cards changed.
 */
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { composeCardChecks, type TopicCheckList } from '../../src/data/flashcard-checks/compose'

const DIR = join(__dirname, '../../src/data/flashcard-checks/generated')

export function renderTopic(list: TopicCheckList): string {
  return '[\n' + list.map((e) => JSON.stringify(e)).join(',\n') + '\n]\n'
}

export function renderIndex(topics: string[]): string {
  return JSON.stringify({ topics }, null, 1) + '\n'
}

/** Every file generated/ should hold, name → contents. */
export function expectedFiles(): Map<string, string> {
  const byTopic = composeCardChecks()
  const topics = Object.keys(byTopic)
  const files = new Map<string, string>([['index.json', renderIndex(topics)]])
  for (const t of topics) {
    if (!/^[a-z0-9-]+$/.test(t)) throw new Error(`topic slug not safe as a file name: ${t}`)
    files.set(`${t}.json`, renderTopic(byTopic[t]))
  }
  return files
}

function main() {
  const check = process.argv.includes('--check')
  const want = expectedFiles()
  const have = existsSync(DIR) ? readdirSync(DIR).filter((f) => f.endsWith('.json')) : []
  const stale = [...want].filter(([f, s]) => !have.includes(f) || readFileSync(join(DIR, f), 'utf8') !== s).map(([f]) => f)
  const extra = have.filter((f) => !want.has(f))
  if (check) {
    if (stale.length || extra.length) {
      console.error(`card-check JSON is stale: ${[...stale, ...extra.map((f) => `${f} (extra)`)].join(', ')}\nrun: npx tsx scripts/flashcard-checks/build-json.ts`)
      process.exit(1)
    }
    console.log(`card-check JSON up to date (${want.size - 1} topics)`)
    return
  }
  mkdirSync(DIR, { recursive: true })
  for (const f of stale) writeFileSync(join(DIR, f), want.get(f)!)
  for (const f of extra) rmSync(join(DIR, f))
  const bytes = [...want.values()].reduce((a, s) => a + Buffer.byteLength(s), 0)
  console.log(`wrote ${stale.length}, removed ${extra.length}; ${want.size - 1} topics, ${(bytes / 1e6).toFixed(1)} MB in generated/`)
}

if (require.main === module) main()
