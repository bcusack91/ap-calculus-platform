/**
 * Every dropdown key must still equal one of its options, and every string MCQ
 * key must still be one of the options, after the W8 text sweeps.
 *
 *   npx tsx scripts/overhaul/check-answer-keys.ts <files...>
 *   npx tsx scripts/overhaul/check-answer-keys.ts --list <json array file>
 */
import fs from 'fs'
import path from 'path'

type Obj = Record<string, unknown>
const problems: string[] = []

function walk(v: unknown, file: string, at: string, seen: WeakSet<object>) {
  if (!v || typeof v !== 'object') return
  if (seen.has(v as object)) return
  seen.add(v as object)
  if (Array.isArray(v)) { v.forEach((x, i) => walk(x, file, `${at}[${i}]`, seen)); return }
  const o = v as Obj
  if (Array.isArray(o.dropdowns) && Array.isArray(o.correctAnswers)) {
    ;(o.dropdowns as Obj[]).forEach((d, i) => {
      const opts = d?.options
      const key = (o.correctAnswers as unknown[])[i]
      if (Array.isArray(opts) && typeof key === 'string' && !opts.includes(key)) problems.push(`${file} ${at}.correctAnswers[${i}] ${JSON.stringify(key)} not in ${JSON.stringify(opts)}`)
    })
  }
  if (Array.isArray(o.options) && typeof o.correctAnswer === 'string' && o.options.every((x) => typeof x === 'string')) {
    if (!(o.options as string[]).includes(o.correctAnswer)) problems.push(`${file} ${at}.correctAnswer ${JSON.stringify(o.correctAnswer)} not in options`)
  }
  for (const [k, x] of Object.entries(o)) walk(x, file, `${at}.${k}`, seen)
}

async function main() {
  const args = process.argv.slice(2)
  const files = args[0] === '--list' ? (JSON.parse(fs.readFileSync(args[1], 'utf8')) as string[]).filter((f) => f.endsWith('.ts')) : args
  let loaded = 0
  for (const f of files) {
    try {
      const mod = (await import(path.resolve(f))) as Obj
      loaded++
      walk(mod, f, 'module', new WeakSet())
    } catch (e) {
      problems.push(`${f} IMPORT FAILED ${(e as Error).message.slice(0, 120)}`)
    }
  }
  console.log(`${loaded}/${files.length} modules loaded; ${problems.length} problem(s)`)
  for (const p of problems) console.log('  ' + p)
  process.exit(problems.length ? 1 : 0)
}

main()
