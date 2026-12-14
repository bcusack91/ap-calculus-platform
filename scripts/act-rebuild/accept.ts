/**
 * Compare blind solves with their keys; mark a topic verified when every
 * answer agrees and the solver flagged no issue. Prints what needs a human.
 *
 *   npx tsx scripts/act-rebuild/accept.ts <section> <n> [<n> ...]
 *     <section>: math | english | reading | science | tracks-math | tracks-english | ...
 */
import { readFileSync, writeFileSync, existsSync } from 'fs'
import path from 'path'
const PIPE = path.resolve(__dirname, '../../lesson-yield-pipeline/act-rebuild')
const [section, ...ns] = process.argv.slice(2)
const vfile = path.join(PIPE, 'verified.json')
const verified = JSON.parse(readFileSync(vfile, 'utf8')) as Record<string, number[]>
for (const n of ns.map(Number)) {
  const dir = path.join(PIPE, 'solve')
  const af = path.join(dir, `${section}-${n}-answers.json`)
  if (!existsSync(af)) { console.log(`${section} ${n}: no answers yet`); continue }
  const key = JSON.parse(readFileSync(path.join(dir, `${section}-${n}-key.json`), 'utf8')) as Record<string, { answer: number; text: string }>
  const qs = JSON.parse(readFileSync(path.join(dir, `${section}-${n}-questions.json`), 'utf8')) as { id: string; options: string[] }[]
  const ans = new Map((JSON.parse(readFileSync(af, 'utf8')) as { id: string; answer: number; issue?: string }[]).map((a) => [a.id, a]))
  const notes: string[] = []
  let agree = 0
  for (const q of qs) {
    const a = ans.get(q.id)
    if (!a) { notes.push(`${q.id}: not answered`); continue }
    if (a.answer === key[q.id].answer) agree++
    else notes.push(`${q.id}: key "${key[q.id].text}" vs solver "${q.options[a.answer]}"`)
    if (a.issue) notes.push(`${q.id}: ISSUE ${a.issue}`)
  }
  const ok = agree === qs.length && notes.length === 0
  console.log(`${section} ${n}: ${agree}/${qs.length} agree${ok ? ' -> verified' : ''}`)
  for (const x of notes) console.log(`  ${x}`)
  if (ok) {
    verified[section] = [...new Set([...(verified[section] ?? []), n])].sort((a, b) => a - b)
  }
}
writeFileSync(vfile, JSON.stringify(verified, null, 1))
