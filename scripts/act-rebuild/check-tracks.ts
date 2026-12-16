/**
 * Gate for the Foundations and 30+ twin lessons of rebuilt ACT topics
 * (lesson-yield-pipeline/act-rebuild/ACT-TRACKS-BRIEF.md).
 *
 *   npx tsx scripts/act-rebuild/check-tracks.ts <section> [n ...] [--export]
 *
 * --export writes the twins' practice questions (keyless) and their key to
 * lesson-yield-pipeline/act-rebuild/solve/tracks-<section>-<n>-{questions,key}.json.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs'
import path from 'path'
import { pathToFileURL } from 'url'
import { optionPositionHits } from './option-position'

const ROOT = path.resolve(__dirname, '../..')
const PIPE = path.join(ROOT, 'lesson-yield-pipeline/act-rebuild')
type Spec = { n: number; name: string; title: string; pre: string }
type Section = { id: string; type: string; content?: string; question?: string; options?: string[]; correctAnswer?: number; explanation?: string }
type Q = { id: string; question: string; options: string[]; answer: number }

const bare$ = (s: string) => /(^|[^\\$])\$(?=\d)/.test(s.replace(/\$[^$\n]+\$/g, ''))
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()

async function loadPart(file: string): Promise<{ topicSlug: string; sections: Section[] } | null> {
  if (!existsSync(file)) return null
  const mod = (await import(pathToFileURL(file).href)) as { lessonData?: { topicSlug: string; sections: Section[] } }
  return mod.lessonData ?? null
}

async function checkTwin(kind: 'foundations' | 'thirty-plus', spec: Spec, problems: string[], qs: Q[], known: Set<string>) {
  const slug = `act-${spec.name}-${kind}-act`
  const parts = kind === 'foundations' ? 2 : 3
  let total = 0
  for (let p = 1; p <= parts; p++) {
    const data = await loadPart(path.join(ROOT, `src/data/interactive-lessons/act-${slug}-part${p}.ts`))
    const tag = `${kind} part ${p}`
    if (!data) { problems.push(`${tag}: missing file or no \`lessonData\` export`); continue }
    if (data.topicSlug !== slug) problems.push(`${tag}: topicSlug '${data.topicSlug}' should be '${slug}'`)
    const s = data.sections
    const texts = s.filter((x) => x.type === 'text')
    const quizzes = s.filter((x) => x.type === 'quiz')
    if (!texts[0]?.content?.includes(`**Part ${p} of ${parts}`)) problems.push(`${tag}: first text lacks "Part ${p} of ${parts}"`)
    if (kind === 'foundations') {
      if (texts.length !== 1) problems.push(`${tag}: ${texts.length} text sections (want 1)`)
      // Four, plus up to four more where the easy pool has item types the first four do not practise.
      if (quizzes.length < 4 || quizzes.length > 8) problems.push(`${tag}: ${quizzes.length} quiz sections (want 4 to 8)`)
      const len = texts[0]?.content?.length ?? 0
      if (len < 2000 || len > 3500) problems.push(`${tag}: teaching text ${len} chars (want 2,200-3,200)`)
    } else {
      const teach = texts.filter((t) => (t.content?.length ?? 0) >= 500)
      if (teach.length !== 2) problems.push(`${tag}: ${teach.length} teaching sections (want 2)`)
      s.forEach((x, i) => {
        if (x.type === 'text' && (x.content?.length ?? 0) >= 500 && !(s[i + 1]?.type === 'quiz' && s[i + 2]?.type === 'quiz' && s[i + 3]?.type !== 'quiz')) {
          problems.push(`${tag} ${x.id}: teaching section not followed by exactly two quiz sections`)
        }
      })
      total += teach.reduce((n, t) => n + (t.content?.length ?? 0), 0)
    }
    const ids = new Set<string>()
    for (const x of s) {
      if (ids.has(x.id)) problems.push(`${tag}: duplicate id ${x.id}`)
      ids.add(x.id)
      if (x.type === 'text' && x.content && bare$(x.content)) problems.push(`${tag} ${x.id}: bare dollar sign`)
      if (x.type !== 'quiz') continue
      if (!x.options || x.options.length !== 4 || new Set(x.options).size !== 4) problems.push(`${tag} ${x.id}: needs 4 distinct options`)
      if (typeof x.correctAnswer !== 'number' || x.correctAnswer < 0 || x.correctAnswer > 3) problems.push(`${tag} ${x.id}: bad correctAnswer`)
      if (!x.explanation || x.explanation.length < 60) problems.push(`${tag} ${x.id}: explanation too short`)
      if (bare$(`${x.question} ${(x.options ?? []).join(' ')} ${x.explanation}`)) problems.push(`${tag} ${x.id}: bare dollar sign`)
      for (const h of [x.question, x.explanation].flatMap(optionPositionHits)) problems.push(`${tag} ${x.id}: names an option by its position (options are shuffled; quote it): ${h}`)
      if (known.has(norm(x.question ?? ''))) problems.push(`${tag} ${x.id}: repeats a regular-lesson or pool question`)
      qs.push({ id: `${kind === 'foundations' ? 'F' : 'T'}-${x.id}`, question: x.question ?? '', options: x.options ?? [], answer: x.correctAnswer ?? -1 })
    }
  }
  if (kind === 'thirty-plus' && total && (total < 8000 || total > 11000)) problems.push(`thirty-plus: teaching text ${total} chars (want 8,500-10,500)`)
}

async function main() {
  const args = process.argv.slice(2)
  const section = args[0]
  const doExport = args.includes('--export')
  const want = args.slice(1).filter((a) => /^\d+$/.test(a)).map(Number)
  const specs = (JSON.parse(readFileSync(path.join(PIPE, `${section}-topics.json`), 'utf8')) as Spec[]).filter((s) => want.length === 0 || want.includes(s.n))
  let bad = 0
  for (const spec of specs) {
    const problems: string[] = []
    const qs: Q[] = []
    // Questions the student already meets on the regular topic: twins must not repeat them.
    const known = new Set<string>()
    const pool = (await import(pathToFileURL(path.join(ROOT, `src/data/exit-quizzes/lesson-built/act-${spec.name}-act.ts`)).href)) as { EXIT_POOL: { question: string }[] }
    for (const it of pool.EXIT_POOL) known.add(norm(it.question))
    for (let p = 1; p <= 3; p++) {
      const mod = (await import(pathToFileURL(path.join(ROOT, `src/data/interactive-lessons/act-act-${spec.name}-act-part${p}.ts`)).href)) as Record<string, { sections?: Section[] }>
      for (const v of Object.values(mod)) for (const x of v?.sections ?? []) if (x.type === 'quiz' && x.question) known.add(norm(x.question))
    }
    await checkTwin('foundations', spec, problems, qs, known)
    await checkTwin('thirty-plus', spec, problems, qs, known)
    const seen = new Map<string, string>()
    for (const q of qs) {
      const k = norm(q.question)
      if (seen.has(k)) problems.push(`${q.id} repeats ${seen.get(k)}`)
      seen.set(k, q.id)
    }
    console.log(`${problems.length ? 'FAIL' : 'ok  '} ${section} ${spec.n} ${spec.name}: ${qs.length} practice questions`)
    for (const p of problems) console.log(`   ✗ ${p}`)
    bad += problems.length
    if (doExport && qs.length) {
      const dir = path.join(PIPE, 'solve')
      mkdirSync(dir, { recursive: true })
      writeFileSync(path.join(dir, `tracks-${section}-${spec.n}-questions.json`), JSON.stringify(qs.map(({ id, question, options }) => ({ id, question, options })), null, 1))
      writeFileSync(path.join(dir, `tracks-${section}-${spec.n}-key.json`), JSON.stringify(Object.fromEntries(qs.map((q) => [q.id, { answer: q.answer, text: q.options[q.answer] }])), null, 1))
    }
  }
  process.exit(bad ? 1 : 0)
}
main()
