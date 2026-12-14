/**
 * Add a rebuilt ACT topic's lesson practice questions and entrance questions
 * (regular lesson, and the Foundations / 30+ twins when they exist) to the
 * card-check context written by scripts/flashcard-checks/dump-context.ts, so
 * validate.ts and validate-variants.ts also reject copies of those.
 *
 *   npx tsx scripts/act-rebuild/add-lesson-context.ts act-<name>-act <outDir>
 */
import { existsSync, readFileSync, writeFileSync } from 'fs'
import path from 'path'
import { pathToFileURL } from 'url'

type Q = { src: string; question: string; options?: string[] }
const ROOT = path.resolve(__dirname, '../..')

async function sections(file: string): Promise<{ type: string; question?: string; options?: string[] }[]> {
  if (!existsSync(file)) return []
  const mod = (await import(pathToFileURL(file).href)) as Record<string, { sections?: { type: string; question?: string; options?: string[] }[] }>
  return Object.values(mod).flatMap((v) => v?.sections ?? [])
}

async function main() {
  const [slug, out] = process.argv.slice(2)
  if (!slug || !out) throw new Error('usage: add-lesson-context.ts act-<name>-act <outDir>')
  const file = path.join(out, `${slug}-existing-questions.json`)
  const existing = JSON.parse(readFileSync(file, 'utf8')) as Q[]
  const seen = new Set(existing.map((q) => q.question))
  const add = (q: Q) => { if (q.question && !seen.has(q.question)) { seen.add(q.question); existing.push(q) } }

  const lessons = [slug, slug.replace(/-act$/, '-foundations-act'), slug.replace(/-act$/, '-thirty-plus-act')]
  for (const l of lessons) {
    for (let p = 1; p <= 3; p++) {
      for (const s of await sections(path.join(ROOT, `src/data/interactive-lessons/act-${l}-part${p}.ts`))) {
        if (s.type === 'quiz' && s.question) add({ src: `lesson ${l} part ${p}`, question: s.question, options: s.options })
      }
    }
  }
  const ent = path.join(ROOT, `src/data/entrance-quizzes/${slug}.ts`)
  if (existsSync(ent)) {
    const mod = (await import(pathToFileURL(ent).href)) as { generateEntranceQuiz?: () => { question: string; options: string[] }[] }
    for (const q of mod.generateEntranceQuiz?.() ?? []) add({ src: 'entrance quiz', question: q.question, options: q.options })
  }
  writeFileSync(file, JSON.stringify(existing, null, 1))
  console.log(`${slug}: ${existing.length} existing questions in context`)
}
main()
