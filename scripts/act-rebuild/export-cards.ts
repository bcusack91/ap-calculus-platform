/**
 * Export a rebuilt ACT topic's card-check questions (first checks and
 * variants) keyless for a blind solve, plus the key, as
 * lesson-yield-pipeline/act-rebuild/solve/cards-<section>-<n>-{questions,key}.json
 * (compare with scripts/act-rebuild/accept.ts cards-<section> <n>).
 *
 *   npx tsx scripts/act-rebuild/export-cards.ts <section> <n> [<n> ...]
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs'
import path from 'path'
import { pathToFileURL } from 'url'

type Check = { question: string; options: readonly string[]; correctAnswer: number }
const ROOT = path.resolve(__dirname, '../..')
const PIPE = path.join(ROOT, 'lesson-yield-pipeline/act-rebuild')

async function main() {
  const [section, ...ns] = process.argv.slice(2)
  const specs = JSON.parse(readFileSync(path.join(PIPE, `${section}-topics.json`), 'utf8')) as { n: number; name: string }[]
  for (const n of ns.map(Number)) {
    const spec = specs.find((s) => s.n === n)
    if (!spec) throw new Error(`no ${section} topic ${n}`)
    const slug = `act-${spec.name}-act`
    const tFile = path.join(ROOT, `src/data/flashcard-checks/topics/${slug}.ts`)
    const vFile = path.join(ROOT, `src/data/flashcard-checks/variants/${slug}.p1.ts`)
    if (!existsSync(tFile) || !existsSync(vFile)) { console.log(`${section} ${n}: check files missing`); continue }
    const { checks } = (await import(pathToFileURL(tFile).href)) as { checks: Record<string, Check> }
    const { variants } = (await import(pathToFileURL(vFile).href)) as { variants: Record<string, { more: Check[] }> }
    const qs: { id: string; card: string; question: string; options: readonly string[]; answer: number }[] = []
    Object.entries(checks).forEach(([front, c], i) => {
      qs.push({ id: `c${i + 1}`, card: front, question: c.question, options: c.options, answer: c.correctAnswer })
      ;(variants[front]?.more ?? []).forEach((v, j) => qs.push({ id: `c${i + 1}v${j + 1}`, card: front, question: v.question, options: v.options, answer: v.correctAnswer }))
    })
    const dir = path.join(PIPE, 'solve')
    mkdirSync(dir, { recursive: true })
    writeFileSync(path.join(dir, `cards-${section}-${n}-questions.json`), JSON.stringify(qs.map(({ id, question, options }) => ({ id, question, options })), null, 1))
    writeFileSync(path.join(dir, `cards-${section}-${n}-key.json`), JSON.stringify(Object.fromEntries(qs.map((q) => [q.id, { answer: q.answer, text: q.options[q.answer] }])), null, 1))
    console.log(`${section} ${n} ${slug}: ${qs.length} check questions exported`)
  }
}
main()
