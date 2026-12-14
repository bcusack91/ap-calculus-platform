/** Compare a blind solver's answers with the key: npx tsx scripts/act-rebuild/compare-solve.ts <section> <n> */
import { readFileSync } from 'fs'
import path from 'path'
const dir = path.resolve(__dirname, '../../lesson-yield-pipeline/act-rebuild/solve')
const [section, n] = process.argv.slice(2)
const key = JSON.parse(readFileSync(path.join(dir, `${section}-${n}-key.json`), 'utf8')) as Record<string, { answer: number; text: string }>
const qs = JSON.parse(readFileSync(path.join(dir, `${section}-${n}-questions.json`), 'utf8')) as { id: string; options: string[] }[]
const ans = JSON.parse(readFileSync(path.join(dir, `${section}-${n}-answers.json`), 'utf8')) as { id: string; answer: number; confidence: string; issue: string }[]
const byId = new Map(ans.map((a) => [a.id, a]))
let agree = 0
const out: string[] = []
for (const q of qs) {
  const a = byId.get(q.id)
  if (!a) { out.push(`${q.id}: NOT ANSWERED`); continue }
  if (a.answer === key[q.id].answer) agree++
  else out.push(`${q.id}: key "${key[q.id].text}" vs solver "${q.options[a.answer]}" (${a.confidence})`)
  if (a.issue) out.push(`${q.id}: ISSUE ${a.issue}`)
}
console.log(`${section} ${n}: ${agree}/${qs.length} agree`)
for (const o of out) console.log('  ' + o)
