/**
 * Gate for one rebuilt ACT topic (lesson-yield-pipeline/act-rebuild/ACT-AUTHOR-BRIEF.md).
 *
 *   npx tsx scripts/act-rebuild/check-topic.ts <section> [n ...]      # check (all topics if no n)
 *   npx tsx scripts/act-rebuild/check-topic.ts <section> --export n   # also write keyless questions + key
 *
 * <section> = math | english | reading | science (reads <section>-topics.json).
 * Loads the three lesson parts, the entrance quiz and the exit pool straight
 * from their files (they are not registered yet) and reports rule breaks.
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs'
import path from 'path'
import { optionPositionHits } from './option-position'

const ROOT = path.resolve(__dirname, '../..')
const PIPE = path.join(ROOT, 'lesson-yield-pipeline/act-rebuild')
type Spec = { n: number; name: string; title: string; camel: string; pre: string }
type Q = { id: string; kind: 'practice' | 'entrance' | 'pool'; question: string; options: string[]; answer: number; explanation?: string; difficulty?: string; part?: number }

const bare$ = (s: string) => /(^|[^\\$])\$(?=\d)/.test(s.replace(/\$[^$\n]+\$/g, ''))

async function check(section: string, spec: Spec, doExport: boolean): Promise<number> {
  const slug = `act-${spec.name}-act`
  const problems: string[] = []
  const warn: string[] = []
  const qs: Q[] = []
  let teachChars = 0
  for (let p = 1; p <= 3; p++) {
    const f = path.join(ROOT, `src/data/interactive-lessons/act-${slug}-part${p}.ts`)
    if (!existsSync(f)) { problems.push(`missing lesson part ${p}`); continue }
    const mod = (await import(f)) as Record<string, { topicSlug: string; sections: Record<string, unknown>[] }>
    const data = mod[`${spec.camel}Part${p}Data`]
    if (!data) { problems.push(`part ${p}: export ${spec.camel}Part${p}Data not found (has ${Object.keys(mod).join(', ')})`); continue }
    if (data.topicSlug !== slug) problems.push(`part ${p}: topicSlug '${data.topicSlug}' should be '${slug}'`)
    const secs = data.sections
    const ids = new Set<string>()
    let teach = 0
    for (let i = 0; i < secs.length; i++) {
      const s = secs[i] as { id: string; type: string; content?: string; question?: string; options?: string[]; correctAnswer?: number; explanation?: string }
      if (ids.has(s.id)) problems.push(`part ${p}: duplicate id ${s.id}`)
      ids.add(s.id)
      if (!s.id.startsWith(`${spec.pre}${p}-`)) warn.push(`part ${p}: id ${s.id} lacks prefix ${spec.pre}${p}-`)
      if (s.type === 'text') {
        const c = s.content ?? ''
        if (i === 0 && !c.includes(`**Part ${p} of 3`)) problems.push(`part ${p}: first section lacks the "Part ${p} of 3" line`)
        if (bare$(c)) problems.push(`part ${p} ${s.id}: bare dollar sign`)
        const following = [secs[i + 1], secs[i + 2], secs[i + 3]].map((x) => (x as { type?: string } | undefined)?.type)
        const nq = following[0] === 'quiz' ? (following[1] === 'quiz' ? (following[2] === 'quiz' ? 3 : 2) : 1) : 0
        if (c.length >= 500) {
          teach++
          teachChars += c.length
          if (c.length < 1200 || c.length > 2400) warn.push(`part ${p} ${s.id}: teaching section is ${c.length} chars (want 1,300-2,200)`)
          if (nq !== 2) problems.push(`part ${p} ${s.id}: teaching section followed by ${nq} quiz sections (want 2)`)
        } else if (nq !== 0) problems.push(`part ${p} ${s.id}: short text section followed by quiz sections`)
      } else if (s.type === 'quiz') {
        if (!Array.isArray(s.options) || s.options.length !== 4) problems.push(`part ${p} ${s.id}: needs 4 options`)
        else if (new Set(s.options).size !== 4) problems.push(`part ${p} ${s.id}: duplicate options`)
        if (typeof s.correctAnswer !== 'number' || s.correctAnswer < 0 || s.correctAnswer > 3) problems.push(`part ${p} ${s.id}: bad correctAnswer`)
        if (!s.explanation || s.explanation.length < 60) problems.push(`part ${p} ${s.id}: explanation too short`)
        if (bare$(`${s.question} ${(s.options ?? []).join(' ')} ${s.explanation}`)) problems.push(`part ${p} ${s.id}: bare dollar sign`)
        qs.push({ id: s.id, kind: 'practice', question: s.question ?? '', options: s.options ?? [], answer: s.correctAnswer ?? -1, explanation: s.explanation, part: p })
      } else problems.push(`part ${p} ${s.id}: unexpected section type ${s.type}`)
    }
    if (teach !== 2) problems.push(`part ${p}: ${teach} teaching sections (want 2)`)
  }
  if (teachChars && (teachChars < 8500 || teachChars > 10500)) problems.push(`teaching text is ${teachChars} chars (want 9,000-10,000, max 10,500)`)

  const ef = path.join(ROOT, `src/data/entrance-quizzes/${slug}.ts`)
  if (!existsSync(ef)) problems.push('missing entrance quiz')
  else {
    const src = readFileSync(ef, 'utf8')
    const mod = (await import(ef)) as Record<string, unknown>
    const fn = (mod.generateEntranceQuiz ?? Object.entries(mod).find(([k, v]) => typeof v === 'function' && /generate/i.test(k))?.[1]) as (() => unknown) | undefined
    const m = src.match(/const questions[^=]*=\s*\[/)
    if (!m) problems.push('entrance: no `const questions` array')
    // Evaluate through the module's generator: every exported generator returns the questions.
    let list: { id: string; question: string; options: string[]; correctIndex: number; explanation?: string; partNumber: number }[] = []
    try {
      const out = fn ? (fn() as unknown) : null
      list = (Array.isArray(out) ? out : ((out as { questions?: unknown[] } | null)?.questions ?? [])) as typeof list
    } catch (e) { problems.push(`entrance: generator threw ${(e as Error).message}`) }
    if (list.length !== 6) problems.push(`entrance: ${list.length} questions (want 6)`)
    for (const p of [1, 2, 3]) if (list.filter((q) => q.partNumber === p).length !== 2) problems.push(`entrance: part ${p} needs 2 questions`)
    // The generator shuffles options, so read the answer TEXT from it.
    for (const q of list) qs.push({ id: q.id, kind: 'entrance', question: q.question, options: q.options, answer: q.correctIndex, explanation: q.explanation, part: q.partNumber })
  }

  const pf = path.join(ROOT, `src/data/exit-quizzes/lesson-built/${slug}.ts`)
  if (!existsSync(pf)) problems.push('missing exit pool')
  else {
    const mod = (await import(pf)) as { EXIT_POOL: { question: string; options: string[]; correctAnswer: number; explanation: string; difficulty: string; yield: string; part: number }[] }
    const pool = mod.EXIT_POOL
    const by = (d: string) => pool.filter((x) => x.difficulty === d).length
    if (pool.length < 32) problems.push(`pool: ${pool.length} items (want 32+)`)
    if (by('easy') < 10) problems.push(`pool: ${by('easy')} easy (want 10+)`)
    if (by('hard') < 10) problems.push(`pool: ${by('hard')} hard (want 10+)`)
    for (const p of [1, 2, 3]) if (pool.filter((x) => x.part === p).length < 8) problems.push(`pool: part ${p} has ${pool.filter((x) => x.part === p).length} items (want 8+)`)
    pool.forEach((x, i) => {
      const id = `${spec.pre}-pool-${i + 1}`
      if (x.options.length !== 4 || new Set(x.options).size !== 4) problems.push(`${id}: needs 4 distinct options`)
      if (x.correctAnswer < 0 || x.correctAnswer > 3) problems.push(`${id}: bad correctAnswer`)
      if (![1, 2, 3].includes(x.part)) problems.push(`${id}: part ${x.part}`)
      if (x.yield === 'LOW') problems.push(`${id}: LOW yield`)
      if (bare$(`${x.question} ${x.options.join(' ')} ${x.explanation}`)) problems.push(`${id}: bare dollar sign`)
      qs.push({ id, kind: 'pool', question: x.question, options: x.options, answer: x.correctAnswer, explanation: x.explanation, difficulty: x.difficulty, part: x.part })
    })
    console.log(`  pool ${pool.length}: easy ${by('easy')}, medium ${by('medium')}, hard ${by('hard')}`)
  }

  // Cross-checks: no duplicate stems across practice / entrance / pool; answer-position and length tells.
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
  const seen = new Map<string, string>()
  for (const q of qs) {
    const k = norm(q.question)
    if (seen.has(k)) problems.push(`${q.id} repeats the stem of ${seen.get(k)}`)
    seen.set(k, q.id)
  }
  for (const q of qs) for (const h of [q.question, q.explanation].flatMap(optionPositionHits)) problems.push(`${q.id}: names an option by its position (options are shuffled; quote it): ${h}`)
  const practice = qs.filter((q) => q.kind !== 'entrance')
  const pos = [0, 1, 2, 3].map((i) => practice.filter((q) => q.answer === i).length)
  if (practice.length && Math.max(...pos) > practice.length * 0.4) warn.push(`answer positions uneven: ${pos.join('/')}`)
  const longest = practice.filter((q) => q.options.length === 4 && q.options[q.answer] && q.options.every((o, i) => i === q.answer || o.length < q.options[q.answer].length * 0.8)).length
  if (practice.length && longest > practice.length * 0.2) warn.push(`${longest} of ${practice.length} questions have a clearly longest correct answer`)

  console.log(`${problems.length ? 'FAIL' : 'ok  '} ${section} ${spec.n} ${slug}: text ${teachChars} chars, ${qs.filter((q) => q.kind === 'practice').length} practice, ${qs.filter((q) => q.kind === 'entrance').length} entrance, ${qs.filter((q) => q.kind === 'pool').length} pool`)
  for (const p of problems) console.log(`   ✗ ${p}`)
  for (const w of warn) console.log(`   · ${w}`)

  if (doExport) {
    const dir = path.join(PIPE, 'solve')
    mkdirSync(dir, { recursive: true })
    writeFileSync(path.join(dir, `${section}-${spec.n}-questions.json`), JSON.stringify(qs.map(({ id, question, options }) => ({ id, question, options })), null, 1))
    writeFileSync(path.join(dir, `${section}-${spec.n}-key.json`), JSON.stringify(Object.fromEntries(qs.map((q) => [q.id, { answer: q.answer, text: q.options[q.answer] }])), null, 1))
  }
  return problems.length
}

async function main() {
  const args = process.argv.slice(2)
  const section = args[0]
  const doExport = args.includes('--export')
  const want = args.slice(1).filter((a) => /^\d+$/.test(a)).map(Number)
  const specs = (JSON.parse(readFileSync(path.join(PIPE, `${section}-topics.json`), 'utf8')) as Spec[]).filter((s) => want.length === 0 || want.includes(s.n))
  let bad = 0
  for (const s of specs) bad += await check(section, s, doExport)
  process.exit(bad ? 1 : 0)
}
main()
