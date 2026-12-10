/**
 * Builds src/data/mcat-practice/diagnostic-topic-tags.json: the ONE curriculum
 * topic each MCAT diagnostic science question tests, for the "On topics
 * you've studied" split (src/lib/mcat-studied-split.ts).
 *
 *   npx tsx scripts/mcat-diagnostic-tags/build.ts          # write the file
 *   npx tsx scripts/mcat-diagnostic-tags/build.ts --check  # exit 1 if stale or incomplete
 *
 * Sources, in order:
 *  1. Multiple-choice questions from the diagnostic's exit-quiz pools whose
 *     own tag (`category`) is exactly one current curriculum topic. Tags that
 *     are the kept half of a part split (mcat-topic-split.ts) are not trusted,
 *     since the question may belong to the new half.
 *  2. manual-tags.json for everything else: older or broader tags, untagged
 *     questions, split halves and every authored passage question. Tagged
 *     2026-12-09 by reading each question against the lesson list
 *     (topics.json, a snapshot of the live MCAT topics); "none" marks a
 *     passage question answerable from the passage alone.
 *
 *  3. Authored diagnostic discretes (src/data/mcat-practice/diagnostic-discretes):
 *     each item names its own lesson (`topic`), copied here as-is.
 *
 * New or reworded questions show up as "missing"; tag them in
 * manual-tags.json (key printed) and rebuild.
 */
import { readFileSync, writeFileSync } from 'fs'
import path from 'path'
import { generateExitQuiz } from '../../src/data/exit-quizzes'
import { SECTION_PASSAGES } from '../../src/data/mcat/passages'
import { MCAT_PART_SPLITS } from '../../src/lib/mcat-topic-split'
import { stemTagKey } from '../../src/lib/mcat-studied-split'
import { MCAT_DIAGNOSTIC_POOL_SLUGS } from '../../src/data/mcat-practice/diagnostic-generator'
import { MCAT_DIAGNOSTIC_DISCRETES } from '../../src/data/mcat-practice/diagnostic-discretes'

const HERE = path.join(process.cwd(), 'scripts/mcat-diagnostic-tags')
const OUT = path.join(process.cwd(), 'src/data/mcat-practice/diagnostic-topic-tags.json')

async function main() {
  const check = process.argv.includes('--check')
  const topics = new Set<string>(JSON.parse(readFileSync(path.join(HERE, 'topics.json'), 'utf8')))
  const manual: Record<string, string> = JSON.parse(readFileSync(path.join(HERE, 'manual-tags.json'), 'utf8'))
  const keeps = new Set(MCAT_PART_SPLITS.map((s) => s.keep))

  const out: Record<string, string> = {}
  const missing: string[] = []
  const invalid: string[] = []
  const take = (key: string, label: string) => {
    const tag = manual[key]
    if (!tag) missing.push(`${key}  ${label.slice(0, 90)}`)
    else if (tag !== 'none' && !topics.has(tag)) invalid.push(`${key} → ${tag}`)
    else out[key] = tag
  }

  // 1. Multiple-choice pools (the same slugs the diagnostic draws from).
  const seen = new Map<string, Set<string>>()
  const stems = new Map<string, string>()
  for (const slug of MCAT_DIAGNOSTIC_POOL_SLUGS) {
    for (const q of (await generateExitQuiz(slug, 100_000)) as { question: string; category?: string }[]) {
      const key = stemTagKey(q.question)
      const set = seen.get(key) ?? new Set<string>()
      set.add(q.category ?? slug)
      seen.set(key, set)
      stems.set(key, q.question)
    }
  }
  for (const [key, cats] of seen) {
    const current = [...cats].filter((c) => topics.has(c))
    if (manual[key]) take(key, stems.get(key)!)
    else if (current.length === 1 && !keeps.has(current[0])) out[key] = current[0]
    else take(key, stems.get(key)!)
  }

  // 1b. Authored diagnostic discretes carry their own lesson label.
  for (const d of MCAT_DIAGNOSTIC_DISCRETES) {
    const key = stemTagKey(d.question)
    if (!topics.has(d.topic)) invalid.push(`${d.id} → ${d.topic}`)
    else if (out[key] && out[key] !== d.topic) invalid.push(`${d.id}: stem already tagged ${out[key]}`)
    else out[key] = d.topic
  }

  // 2. Authored passage questions (CARS is never counted).
  for (const [section, passages] of Object.entries(SECTION_PASSAGES)) {
    for (const p of passages) p.questions.forEach((q, i) => take(`p:${p.id}#${i}`, `${section} ${q.question}`))
  }

  const sorted = Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)))
  const json = JSON.stringify(sorted, null, 0).replace(/,"/g, ',\n"') + '\n'
  console.log(`tagged ${Object.keys(sorted).length} (none: ${Object.values(sorted).filter((v) => v === 'none').length}), missing ${missing.length}, invalid ${invalid.length}`)
  for (const m of missing.slice(0, 30)) console.log('  missing', m)
  for (const m of invalid.slice(0, 30)) console.log('  invalid', m)

  if (check) {
    let current = ''
    try { current = readFileSync(OUT, 'utf8') } catch { /* absent */ }
    if (current !== json || missing.length || invalid.length) {
      console.error('diagnostic-topic-tags.json is stale or incomplete — run scripts/mcat-diagnostic-tags/build.ts')
      process.exit(1)
    }
    return
  }
  writeFileSync(OUT, json)
  console.log('wrote', path.relative(process.cwd(), OUT))
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
