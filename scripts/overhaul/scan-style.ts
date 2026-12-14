/**
 * Source-level count of the style rules over W8's content roots (no module
 * execution, so it is fast and sees template literals as written).
 *
 *   npx tsx scripts/overhaul/scan-style.ts [--samples N] [--rule UNIT] [--out file.json]
 */
import fs from 'fs'
import path from 'path'
import { listFiles, transformTsSource } from './lib/literal-edit'
import { findMathSpans, unitHit, caretHits, unicodeOpHits, longDisplayText, mixedOptionIssue } from '../lib/content-style-rules'

const ROOTS_TS = ['src/data/interactive-lessons', 'src/data/exit-quizzes', 'src/data/entrance-quizzes', 'src/data/flashcards']
const ROOTS_JSON = ['prisma/card-seeds', 'prisma/flashcard-exports']
const CS_FILE = /computer-science|-csa-|csa-|csp-|-csp|cs-principles|apcsa|apcsp/i

interface Hit { rule: string; file: string; line: number; prop: string | null; text: string; ambiguous?: boolean }

export function scanString(s: string, file: string, line: number, prop: string | null, hits: Hit[]) {
  if (s.includes('$')) {
    for (const sp of findMathSpans(s)) {
      const inner = s.slice(sp.innerStart, sp.innerEnd)
      const h = unitHit(inner)
      if (h) hits.push({ rule: 'UNIT', file, line, prop, text: s.slice(sp.start, sp.end), ambiguous: h.ambiguous })
    }
    for (const u of unicodeOpHits(s)) hits.push({ rule: 'UNICODE-OP', file, line, prop, text: s.slice(Math.max(0, u.pos - 20), u.pos + 20) })
    const lt = longDisplayText(s)
    if (lt) hits.push({ rule: 'LONG-TEXT', file, line, prop, text: lt })
  }
  if (!CS_FILE.test(file)) for (const c of caretHits(s)) hits.push({ rule: 'CARET', file, line, prop, text: `${c.name}: ${s.slice(Math.max(0, c.start - 25), c.end + 15)}` })
}

function main() {
  const args = process.argv.slice(2)
  const samples = Number(args[args.indexOf('--samples') + 1]) || 15
  const only = args.includes('--rule') ? args[args.indexOf('--rule') + 1] : null
  const outFile = args.includes('--out') ? args[args.indexOf('--out') + 1] : null
  const hits: Hit[] = []
  let mixed = 0
  const mixedHits: Hit[] = []
  for (const root of ROOTS_TS) {
    for (const f of listFiles(root, ['.ts'])) {
      const src = fs.readFileSync(f, 'utf8')
      transformTsSource(src, f, (cooked, ctx) => { scanString(cooked, f, ctx.line, ctx.prop, hits); return [] })
      // mixed options: crude source-level grouping by `options: [ ... ]` arrays is done by the audit;
      // here only count via regex over evaluated JSON-like arrays is not possible.
    }
  }
  for (const root of ROOTS_JSON) {
    for (const f of listFiles(root, ['.json'])) {
      const data = JSON.parse(fs.readFileSync(f, 'utf8'))
      const cards: Record<string, unknown>[] = Array.isArray(data) ? data : (data.cards ?? [])
      cards.forEach((c, i) => {
        for (const k of ['front', 'back', 'hint']) if (typeof c[k] === 'string') scanString(c[k] as string, f, i, k, hits)
        if (mixedOptionIssue(c.options)) { mixed++; mixedHits.push({ rule: 'MIXED-OPTION', file: f, line: i, prop: 'options', text: JSON.stringify(c.options) }) }
      })
    }
  }
  const byRule: Record<string, number> = {}
  const byRuleAmb: Record<string, number> = {}
  for (const h of hits) { byRule[h.rule] = (byRule[h.rule] ?? 0) + 1; if (h.ambiguous) byRuleAmb[h.rule] = (byRuleAmb[h.rule] ?? 0) + 1 }
  console.log('counts', JSON.stringify(byRule), 'ambiguous', JSON.stringify(byRuleAmb), 'mixed(json)', mixed)
  const byRoot: Record<string, number> = {}
  for (const h of hits) if (!only || h.rule === only) { const r = h.file.split('/').slice(0, 3).join('/'); byRoot[r] = (byRoot[r] ?? 0) + 1 }
  console.log('by root', JSON.stringify(byRoot))
  if (only) {
    const sel = hits.filter((h) => h.rule === only)
    const step = Math.max(1, Math.floor(sel.length / samples))
    for (let i = 0; i < sel.length; i += step) console.log(`${path.basename(sel[i].file)}:${sel[i].line} [${sel[i].prop}]${sel[i].ambiguous ? ' AMB' : ''} ${sel[i].text.replace(/\n/g, ' ').slice(0, 160)}`)
  }
  if (outFile) fs.writeFileSync(outFile, JSON.stringify(hits, null, 1))
}

main()
