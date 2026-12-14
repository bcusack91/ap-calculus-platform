/**
 * MIXED-OPTION sweep: inside one options array, some choices are typeset math
 * and others are plain numbers/expressions, so one choice stands out.
 *
 *  - plain mathy options are wrapped as math (`25000 − 0.12t` → `$25000 - 0.12t$`);
 *  - when the only typeset options are bare numbers and the rest are plain
 *    numbers, the typeset ones are unwrapped instead (`$15$` → `15`);
 *  - a dropdown key / MCQ answer string identical to a changed option is
 *    changed the same way, so keys keep matching their option.
 * Prose options never count as mixed.
 *
 *   W8_MINE=<mine.json> npx tsx scripts/overhaul/fix-mixed-options.ts [--apply] [--report out.json]
 */
import fs from 'fs'
import { execSync } from 'child_process'
import katex from 'katex'
import { listFiles, transformTsSource, type Edit } from './lib/literal-edit'
import { isMathOption, isPlainMathy } from '../lib/content-style-rules'

const ROOTS = ['src/data/interactive-lessons', 'src/data/exit-quizzes', 'src/data/entrance-quizzes']
const EXCLUDE = [/exit-quizzes\/ap-chemistry\.ts$/, /exit-quizzes\/ap-biology\.ts$/, /reflection-refraction-part1-intro\.ts$/]
const CUTOFF = new Date('2026-12-14T12:00:00').getTime()
const OPTION_PROPS = new Set(['options', 'choices'])
const ANSWER_PROPS = new Set(['correctAnswer', 'correctAnswers', 'answer'])

const NUM_MATH = /^\s*\$\s*-?\d[\d,]*(?:\.\d+)?\s*\$\s*$/
const PLAIN_NUM = /^\s*[-−]?\d[\d,]*(?:\.\d+)?\s*$/

function toTex(o: string): string | null {
  const lead = o.match(/^\s*/)![0]
  const trail = o.match(/\s*$/)![0]
  let t = o.trim()
  t = t
    .replace(/−/g, '-')
    .replace(/×/g, ' \\times ')
    .replace(/÷/g, ' \\div ')
    .replace(/·/g, ' \\cdot ')
    .replace(/≤/g, ' \\le ')
    .replace(/≥/g, ' \\ge ')
    .replace(/≠/g, ' \\neq ')
    .replace(/π/g, '\\pi ')
    .replace(/°/g, '^\\circ')
    .replace(/(?<!\\)%/g, '\\%')
    .replace(/√\(([^()]+)\)/g, '\\sqrt{$1}')
    .replace(/√(\d+|[a-z])/g, '\\sqrt{$1}')
    .replace(/\^\(([^()]+)\)/g, '^{$1}')
    .replace(/\^(-?\d{2,}|-\d|[a-z]{2,})/g, '^{$1}')
    .replace(/_([A-Za-z0-9]{2,})/g, '_{$1}')
    .replace(/ {2,}/g, ' ')
    .trim()
  if (/[^\x20-\x7E]/.test(t)) return null // leftover unicode: hand-check
  try { katex.renderToString(t, { throwOnError: true, strict: 'error' }) } catch { return null }
  return `${lead}$${t}$${trail}`
}

function unwrapNum(o: string): string {
  return o.replace(/^\s*\$\s*/, '').replace(/\s*\$\s*$/, '')
}

interface Note { file: string; line: number; options: string[]; why: string }

function main() {
  const args = process.argv.slice(2)
  const apply = args.includes('--apply')
  const reportFile = args.includes('--report') ? args[args.indexOf('--report') + 1] : null
  const mineFile = process.env.W8_MINE ?? ''
  const mine = new Set<string>(mineFile && fs.existsSync(mineFile) ? JSON.parse(fs.readFileSync(mineFile, 'utf8')) : [])
  const fresh = new Set(execSync('git ls-files --others --exclude-standard -- src/data', { encoding: 'utf8' }).split('\n').filter(Boolean))
  const notes: Note[] = []
  const samples: { file: string; line: number; before: string[]; after: string[] }[] = []
  let arrays = 0, edits = 0, answerEdits = 0
  const answerLog: { file: string; line: number; from: string; to: string }[] = []
  const changed: string[] = []
  for (const f of ROOTS.flatMap((r) => listFiles(r, ['.ts']))) {
    if (EXCLUDE.some((re) => re.test(f))) continue
    if (fresh.has(f) || (fs.statSync(f).mtimeMs > CUTOFF && !mine.has(f))) continue
    const src = fs.readFileSync(f, 'utf8')
    if (!src.includes('$')) continue
    // pass 1: group option literals by their array
    const groups = new Map<number, { line: number; vals: string[]; scope?: number }>()
    transformTsSource(src, f, (cooked, ctx) => {
      if (ctx.arrayKey !== undefined && ctx.prop && OPTION_PROPS.has(ctx.prop) && !ctx.inCode) {
        const g = groups.get(ctx.arrayKey) ?? { line: ctx.line, vals: [], scope: ctx.scopeKey }
        g.vals.push(cooked)
        groups.set(ctx.arrayKey, g)
      }
      return []
    })
    const plan = new Map<number, Map<string, string>>() // arrayKey -> before -> after
    const answerMap = new Map<string, string>() // key: scope + "\u0000" + before
    for (const [key, g] of groups) {
      const opts = g.vals
      if (opts.length < 2) continue
      const math = opts.filter(isMathOption)
      const plain = opts.filter(isPlainMathy)
      if (!math.length || !plain.length) continue
      arrays++
      const m = new Map<string, string>()
      if (math.every((o) => NUM_MATH.test(o)) && plain.every((o) => PLAIN_NUM.test(o)) && math.length <= plain.length) {
        for (const o of math) m.set(o, unwrapNum(o))
      } else {
        let ok = true
        for (const o of plain) {
          const t = toTex(o)
          if (!t) { ok = false; notes.push({ file: f, line: g.line, options: opts, why: `cannot typeset "${o}"` }); break }
          m.set(o, t)
        }
        if (!ok) continue
      }
      plan.set(key, m)
      if (g.scope !== undefined) for (const [b, a] of m) answerMap.set(g.scope + "\u0000" + b, a)
      samples.push({ file: f, line: g.line, before: opts, after: opts.map((o) => m.get(o) ?? o) })
    }
    if (!plan.size) continue
    let n = 0
    const res = transformTsSource(src, f, (cooked, ctx): Edit[] => {
      if (ctx.arrayKey !== undefined && plan.has(ctx.arrayKey)) {
        const to = plan.get(ctx.arrayKey)!.get(cooked)
        if (to !== undefined) { n++; return [{ start: 0, end: cooked.length, text: to }] }
        return []
      }
      const ak = ctx.scopeKey + '\u0000' + cooked
      if (ctx.prop && ANSWER_PROPS.has(ctx.prop) && ctx.scopeKey !== undefined && answerMap.has(ak)) {
        answerEdits++
        answerLog.push({ file: f, line: ctx.line, from: cooked, to: answerMap.get(ak)! })
        return [{ start: 0, end: cooked.length, text: answerMap.get(ak)! }]
      }
      return []
    })
    edits += n
    if (res.changed) {
      changed.push(f)
      if (apply) fs.writeFileSync(f, res.after)
    }
  }
  if (apply && mineFile) fs.writeFileSync(mineFile, JSON.stringify([...new Set([...mine, ...changed])].sort(), null, 1))
  console.log(`mixed-options: ${apply ? 'APPLIED' : 'dry run'} — ${arrays} mixed arrays, ${edits} option edits, ${answerEdits} answer-key edits, ${changed.length} files; ${notes.length} left for hand review`)
  if (reportFile) fs.writeFileSync(reportFile, JSON.stringify({ samples, notes, changed, answerLog }, null, 1))
}

main()
