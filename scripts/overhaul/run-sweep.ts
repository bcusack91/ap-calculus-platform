/**
 * W8 mechanical content sweeps over lesson / exit-quiz / entrance-quiz / flashcard
 * source files. Dry run by default; --apply writes.
 *
 *   npx tsx scripts/overhaul/run-sweep.ts <unit|caret|uniop|partcheck> [--apply] [--report out.json] [--files a.ts b.ts]
 *
 * Every transform edits COOKED text through scripts/overhaul/lib/literal-edit.ts,
 * so each file keeps its escaping convention byte for byte outside the edits.
 */
import fs from 'fs'
import { execSync } from 'child_process'
import { listFiles, transformTsSource, regexEdits, type Edit, type LiteralCtx, serializeJsonLike, jsonRoundTrips } from './lib/literal-edit'
import { removeEmDashes } from './lib/em-dash'
import { findMathSpans, unitHit, fixUnitInner, caretHits, unicodeOpHits, unicodeOpReplacement } from '../lib/content-style-rules'

const ROOTS_TS = ['src/data/interactive-lessons', 'src/data/exit-quizzes', 'src/data/entrance-quizzes', 'src/data/flashcards']
const ROOTS_JSON = ['prisma/card-seeds', 'prisma/flashcard-exports']
/** Not W8's files (other workstreams own them). */
const EXCLUDE = [
  /src\/data\/exit-quizzes\/ap-chemistry\.ts$/,
  /src\/data\/exit-quizzes\/ap-biology\.ts$/,
  /reflection-refraction-part1-intro\.ts$/,
]
/** Files touched after this instant belong to agents writing new lessons today. */
const CUTOFF = new Date('2026-12-14T12:00:00').getTime()
/** Files this workstream already edited (their mtime is ours, not another agent's). */
const MINE_FILE = process.env.W8_MINE ?? ''
function loadMine(): Set<string> {
  if (!MINE_FILE || !fs.existsSync(MINE_FILE)) return new Set()
  return new Set(JSON.parse(fs.readFileSync(MINE_FILE, 'utf8')) as string[])
}
function untracked(): Set<string> {
  const out = execSync('git ls-files --others --exclude-standard -- src/data prisma', { encoding: 'utf8' })
  return new Set(out.split('\n').filter(Boolean))
}
const CS_FILE = /computer-science|(?:^|[-/])cs[ap]?-|apcs|csa-|csp-|cs-principles/i

type Rule = (s: string, ctx: LiteralCtx, notes: Note[]) => Edit[]
interface Note { file: string; line: number; prop: string | null; kind: string; text: string }

// ── UNIT ────────────────────────────────────────────────────────────────

const UNIT_CONTEXT = /(?:\bunits?\s+(?:of|is|are|for)|\bmeasured\s+in|\bexpressed\s+in|\(in|[,;]\s*in|\bin\s+units\s+of|\bper|\bunit:|\bunits:)\s*$/i
/** a number, or a math span ending in a number / power of ten / \pi, right before the span */
const NUM_BEFORE = /(?:\d|(?:\d|\}|\\pi)\$)\s*$/

const unitRule: Rule = (s, ctx, notes) => {
  if (!s.includes('$')) return []
  const edits: Edit[] = []
  for (const sp of findMathSpans(s)) {
    const inner = s.slice(sp.innerStart, sp.innerEnd)
    const hit = unitHit(inner)
    if (!hit) continue
    let ok = !hit.ambiguous
    // s^{-1}, s^{-2}: per-second units (rate constants, angular quantities)
    if (!ok && hit.kind === 'pure' && /^\s*s\s*\^\{?\s*[-−]\d\}?\s*$/.test(hit.unit)) ok = true
    if (!ok && hit.kind === 'pure') {
      const pre = s.slice(Math.max(0, sp.start - 40), sp.start)
      // "20 $m^{2}$", "$g = 10$ $m/s^{2}$", "(in $N$)", "units of $J$"
      if (NUM_BEFORE.test(pre) || UNIT_CONTEXT.test(pre)) {
        // a lone "mg"/"h"/"g"/"A"/"L"/"M"/"F" after a number is still a product ("2 $g$")
        const single = hit.unit.trim()
        ok = !/^(?:g|h|A|L|M|F|H|K|mg)$/.test(single) || UNIT_CONTEXT.test(pre)
      }
    }
    if (!ok) {
      if (hit.kind !== 'pure' || /[\^/·]|\\cdot/.test(hit.unit)) notes.push({ file: ctx.file, line: ctx.line, prop: ctx.prop, kind: 'unit-ambiguous', text: s.slice(Math.max(0, sp.start - 30), sp.end + 10) })
      continue
    }
    const fixed = fixUnitInner(inner, hit)
    if (fixed !== inner) edits.push({ start: sp.innerStart, end: sp.innerEnd, text: fixed })
  }
  return edits
}

// ── CARET ───────────────────────────────────────────────────────────────

/** Props that render through a math-aware renderer. Titles and labels may be plain text. */
const MATH_PROPS = new Set(['content', 'question', 'explanation', 'options', 'hint', 'hint1', 'hint2', 'hint3', 'front', 'back', 'prompt', 'stem', 'solution', 'feedback', 'label', 'text', 'body', 'passage', 'choices', 'workedSolution', 'steps', 'rationale', 'whyWrong', 'distractorExplanations', 'note', 'tip'])

function toTexCaret(t: string, name: string, before: string): string | null {
  const minus = (x: string) => x.replace(/−/g, '-').replace(/\s+/g, '')
  if (name === 'sci') {
    const m = t.match(/^(-?\d+(?:\.\d+)?)\s*[x×]\s*10\s*\^\s*\(?\s*([-−+]?\d+)\s*\)?$/)
    if (!m) return null
    return `$${m[1]} \\times 10^{${minus(m[2])}}$`
  }
  if (name === 'pow10') {
    const m = t.match(/^10\s*\^\s*\(?\s*([-−+]?\d+)\s*\)?$/)
    if (!m) return null
    return `$10^{${minus(m[1])}}$`
  }
  if (name === 'power') {
    const m = t.match(/^([A-Za-z0-9])\^(?:\(([^()\n]{1,12})\)|([-−+]?[A-Za-z0-9]{1,3}))$/)
    if (!m) return null
    const exp = (m[2] ?? m[3]).replace(/−/g, '-')
    // "100 s^-1", "5 m^2": a unit after a number is upright
    if (/^[sm]$/.test(m[1]) && /\d\s$/.test(before)) return `$\\text{${m[1]}}^{${exp.replace(/\s+/g, '')}}$`
    return `$${m[1]}^{${exp}}$`
  }
  if (name === 'subscript') {
    const m = t.match(/^([A-Z]{2,4}|p?[A-Za-z])_\{?([A-Za-z0-9]{1,4}|[a-z]{5,9})\}?$/)
    if (!m) return null
    const sub = m[2]
    // genotype shorthand (A_bb, C_bb) is not a subscript
    if (/^([a-z])\1$/.test(sub)) return null
    const base = m[1].length >= 2 && /^[A-Z]+$/.test(m[1]) ? `\\text{${m[1]}}` : m[1]
    // multi-letter labels (sp, eq, net, max) are upright text; digits stay math
    const subTex = /^[A-Za-z]{2,}$/.test(sub) ? `{\\text{${sub}}}` : sub.length > 1 ? `{${sub}}` : sub
    return `$${base}_${subTex}$`
  }
  return null
}

const ANSWER_PROPS = new Set(['correctAnswer', 'correctAnswers', 'answer'])
/** Option strings seen in the current file's pre-pass / allowed answer strings for the real pass. */
let optionSeen = new Set<string>()
let optionAlign = new Set<string>()

const caretRule: Rule = (s, ctx, notes) => {
  if (CS_FILE.test(ctx.file) || /math-strategy|calculator/.test(ctx.file)) return []
  if (!s.includes('^') && !s.includes('_')) return []
  if (ctx.inCode) {
    for (const h of caretHits(s)) notes.push({ file: ctx.file, line: ctx.line, prop: ctx.prop, kind: 'caret-in-code', text: h.text })
    return []
  }
  // A dropdown/MCQ key must stay identical to its option: convert an answer
  // string only when the same string was converted as an option in this file.
  if (ctx.prop && ANSWER_PROPS.has(ctx.prop)) {
    if (!optionAlign.has(s)) { for (const h of caretHits(s)) notes.push({ file: ctx.file, line: ctx.line, prop: ctx.prop, kind: 'caret-answer-kept', text: h.text }); return [] }
  } else if (ctx.prop === 'options' || ctx.prop === 'choices') {
    optionSeen.add(s)
  }
  if (ctx.prop && ANSWER_PROPS.has(ctx.prop)) { /* aligned with a converted option: fall through */ }
  else if (!ctx.prop || !MATH_PROPS.has(ctx.prop)) {
    for (const h of caretHits(s)) notes.push({ file: ctx.file, line: ctx.line, prop: ctx.prop, kind: 'caret-nonmath-prop', text: h.text })
    return []
  }
  const edits: Edit[] = []
  for (const h of caretHits(s)) {
    // never inside a word-ish token like file_name.py or snake_case prose
    const before = s.slice(Math.max(0, h.start - 1), h.start)
    const after = s.slice(h.end, h.end + 1)
    if (/[_\w.]/.test(after) && after !== '.' || /[_\w]/.test(before)) { notes.push({ file: ctx.file, line: ctx.line, prop: ctx.prop, kind: 'caret-skip', text: s.slice(Math.max(0, h.start - 20), h.end + 20) }); continue }
    const rep = toTexCaret(h.text, h.name, s.slice(Math.max(0, h.start - 3), h.start))
    if (!rep) { notes.push({ file: ctx.file, line: ctx.line, prop: ctx.prop, kind: 'caret-unparsed', text: h.text }); continue }
    edits.push({ start: h.start, end: h.end, text: rep })
  }
  return edits
}

// ── UNICODE-OP ──────────────────────────────────────────────────────────

const uniopRule: Rule = (s) => {
  const edits: Edit[] = []
  for (const h of unicodeOpHits(s)) {
    let rep = unicodeOpReplacement(s, h.pos)
    // keep a separating space before a following letter so \times x never fuses
    if (/^\\[a-z]+$/.test(rep) && /[A-Za-z]/.test(s[h.pos + 1] ?? '')) rep += ' '
    edits.push({ start: h.pos, end: h.pos + 1, text: rep })
  }
  return edits
}

// ── PART CHECK (in-part "Exit Quiz" headings) ───────────────────────────

/**
 * Lesson parts end with a short self-check that was titled "Exit Quiz", which
 * students confuse with the real topic Exit Quiz. Headings only: lines that
 * point to the real quiz ("Ready for the Exit Quiz", "→ Exit Quiz") stay.
 */
const partCheckRule: Rule = (s, ctx) => {
  if (!s.includes('Exit Quiz')) return []
  if (!/interactive-lessons\//.test(ctx.file)) return []
  const edits: Edit[] = []
  // Part titles and part-title headings: "Mixed Mastery & Exit Quiz",
  // "Mixed Practice & Mastery Check (Exit Quiz)", "Part 3 Exit Quiz".
  const retitle = (t: string) => t
    .replace(/\b(?:Final )?Exit Quiz\s*[—–-]\s*/g, 'Part Check: ')
    .replace(/\(with Exit Quiz\)/g, '(with Part Check)')
    .replace(/\(Exit Quiz\)/g, '(Part Check)')
    .replace(/& Exit Quiz\b/g, '& Part Check')
    .replace(/\bPart (\d+) Exit Quiz\b/g, 'Part $1 Check')
    .replace(/^(?:Final |Workshop )?Exit Quiz$/g, 'Part Check')
  if (ctx.prop === 'title') {
    const t = retitle(s)
    if (t !== s) edits.push({ start: 0, end: s.length, text: t })
    return edits
  }
  // Heading lines only: bold headings at line start, markdown headings, and
  // "Part N of M — … & Exit Quiz**" part banners. Prose that points to the
  // real topic quiz ("Ready for the Exit Quiz", "→ Exit Quiz") is left alone.
  edits.push(...regexEdits(s, /^([ \t]*)(\*\*|#{1,4} )([^\n]*?Exit Quiz[^\n]*)$/m, (m) => {
    const line = m[3]
    if (/Ready for|Before the|Take the|take the|→/.test(line)) return null
    let out = line
      .replace(/^Exit Quiz\s*[—–-]\s*Part (\d+)\b/, 'Part $1 Check')
      .replace(/^(?:Final |Workshop |Quick )?Exit Quiz\s*[—–-]\s*/, (x) => (x.startsWith('Workshop') ? 'Workshop Part Check: ' : 'Part Check: '))
      .replace(/^Workshop Exit Quiz\b/, 'Workshop Part Check')
      .replace(/^(?:Final |Quick )?Exit Quiz\b/, 'Part Check')
      .replace(/^Part (\d+) Exit Quiz\b/, 'Part $1 Check')
    out = retitle(out)
    if (out === line) return null
    return m[1] + m[2] + out
  }))
  // "The Exit Quiz below …" is the in-part check
  edits.push(...regexEdits(s, /\b(the|The)( three-question| \d+-question)? Exit Quiz below\b/, (m) => `${m[1]}${m[2] ?? ''} Part Check below`))
  return edits
}

// ── LONG-TEXT: sentences typeset as display math (cannot wrap on a phone) ──

/** Split a TeX string into top-level \text{…}/\textbf{…} groups and math chunks. */
function splitText(inner: string): { text: boolean; v: string }[] | null {
  const out: { text: boolean; v: string }[] = []
  let i = 0
  let math = ''
  while (i < inner.length) {
    const m = inner.slice(i).match(/^\\(text|textbf)\s*\{/)
    if (m) {
      let depth = 1
      let j = i + m[0].length
      while (j < inner.length && depth > 0) {
        if (inner[j] === '\\') { j += 2; continue }
        if (inner[j] === '{') depth++
        else if (inner[j] === '}') depth--
        j++
      }
      if (depth !== 0) return null
      if (math) { out.push({ text: false, v: math }); math = '' }
      const body = inner.slice(i + m[0].length, j - 1)
      if (/\\[a-zA-Z]/.test(body.replace(/\\[%$&#_]/g, ''))) return null
      out.push({ text: true, v: body.replace(/\\([%&#_])/g, '$1') })
      i = j
      continue
    }
    if (inner[i] === '\\') { math += inner.slice(i, i + 2); i += 2; continue }
    math += inner[i]
    i++
  }
  if (math) out.push({ text: false, v: math })
  return out
}

function proseFromDisplay(inner: string): string | null {
  let body = inner.trim()
  let boxed = false
  const bx = body.match(/^\\boxed\s*\{([\s\S]*)\}$/)
  if (bx) {
    // the outer braces must match each other
    let depth = 0
    let ok = true
    for (let k = 0; k < bx[1].length; k++) {
      const c = bx[1][k]
      if (c === '\\') { k++; continue }
      if (c === '{') depth++
      else if (c === '}') { depth--; if (depth < 0) { ok = false; break } }
    }
    if (ok && depth === 0) { body = bx[1].trim(); boxed = true }
  }
  const parts = splitText(body)
  if (!parts) return null
  // formula-shaped spans (word fractions, cases, arrays) stay display math
  if (parts.some((p) => !p.text && /\\(?:d?frac|begin|end|\\)/.test(p.v))) return null
  let out = ''
  for (const p of parts) {
    if (p.text) { out += p.v; continue }
    let mth = p.v
    if (/^(?:\s|\\q?quad|\\,|\\;|~)*$/.test(mth)) { out += ' '; continue }
    const SP = /^(?:\s|\\q?quad|\\[,;])+/
    const SPEND = /(?:\s|\\q?quad|\\[,;])+$/
    const lead = SP.test(mth) ? ' ' : ''
    mth = mth.replace(SP, '')
    let trail = SPEND.test(mth) ? ' ' : ''
    mth = mth.replace(SPEND, '')
    let tail = ''
    const pm = mth.match(/^([\s\S]*?)([.,;:!?]+)$/)
    if (pm) { mth = pm[1].replace(SPEND, ''); tail = pm[2]; if (tail !== '.' || trail) trail = ' ' }
    if (!mth) { out += lead + tail + trail; continue }
    // a lone operator between two phrases reads better as plain text
    const OPS: Record<string, string> = { '=': '=', '+': '+', '\\to': '→', '\\rightarrow': '→', '\\implies': '⟹', '\\Rightarrow': '⇒', '\\iff': '⟺' }
    if (OPS[mth] !== undefined) { out += `${lead || ' '}${OPS[mth]}${tail}${trail || ' '}`; continue }
    out += `${lead}$${mth}$${tail}${trail}`
  }
  out = out.replace(/[ \t]{2,}/g, ' ').trim()
  if (!out) return null
  return boxed ? `**${out}**` : out
}

const longTextRule: Rule = (s, ctx, notes) => {
  if (!s.includes('$$') || !/\\text/.test(s)) return []
  const edits: Edit[] = []
  for (const sp of findMathSpans(s)) {
    if (!sp.display) continue
    const inner = s.slice(sp.innerStart, sp.innerEnd)
    const m = inner.match(/\\text(?:bf)?\{([^{}]{40,})\}/)
    if (!m || !/\s\S+\s\S+\s/.test(m[1])) continue
    // only a span that is its own paragraph can become a prose paragraph
    const before = s.slice(0, sp.start)
    const after = s.slice(sp.end)
    if (!(/(?:^|\n[ \t]*\n)[ \t]*$/.test(before) && /^[ \t]*(?:\n[ \t]*\n|\s*$)/.test(after))) {
      notes.push({ file: ctx.file, line: ctx.line, prop: ctx.prop, kind: 'longtext-inline', text: s.slice(sp.start, sp.end) })
      continue
    }
    const prose = proseFromDisplay(inner)
    if (!prose) { notes.push({ file: ctx.file, line: ctx.line, prop: ctx.prop, kind: 'longtext-kept', text: s.slice(sp.start, sp.end) }); continue }
    edits.push({ start: sp.start, end: sp.end, text: prose })
  }
  return edits
}

// ── CARD EM DASHES (TS seed cards in src/data/flashcards) ──
const cardEmDashRule: Rule = (s, ctx) => {
  if (!/src\/data\/flashcards\//.test(ctx.file) || !s.includes('—')) return []
  if (!ctx.prop || !['front', 'back', 'hint'].includes(ctx.prop) || /\bdash(es)?\b/i.test(s)) return []
  const out = removeEmDashes(s)
  return out === s ? [] : [{ start: 0, end: s.length, text: out }]
}

const RULES: Record<string, Rule> = { cardemdash: cardEmDashRule, longtext: longTextRule, unit: unitRule, caret: caretRule, uniop: uniopRule, partcheck: partCheckRule }

// ── runner ──────────────────────────────────────────────────────────────

function main() {
  const args = process.argv.slice(2)
  const ruleName = args[0]
  const rule = RULES[ruleName]
  if (!rule) { console.error('rule?', Object.keys(RULES)); process.exit(1) }
  const apply = args.includes('--apply')
  const reportFile = args.includes('--report') ? args[args.indexOf('--report') + 1] : null
  const explicit = args.includes('--files') ? args.slice(args.indexOf('--files') + 1) : null
  const notes: Note[] = []
  const samples: { file: string; line: number; prop: string | null; before: string; after: string }[] = []
  let filesChanged = 0, literalsChanged = 0, editsTotal = 0
  const skipped: string[] = []
  const perRoot: Record<string, number> = {}
  const changedFiles: string[] = []

  const mine = loadMine()
  const fresh = untracked()
  const othersFile = (f: string) => fresh.has(f) || (fs.statSync(f).mtimeMs > CUTOFF && !mine.has(f))
  const tsFiles = explicit ? explicit.filter((f) => f.endsWith('.ts')) : ROOTS_TS.flatMap((r) => listFiles(r, ['.ts']))
  for (const f of tsFiles) {
    if (EXCLUDE.some((re) => re.test(f))) continue
    if (othersFile(f)) { skipped.push(f); continue }
    const src = fs.readFileSync(f, 'utf8')
    let count = 0
    if (ruleName === 'caret') {
      // pre-pass: which option strings does this rule change?
      optionSeen = new Set(); optionAlign = new Set()
      const scratch: Note[] = []
      transformTsSource(src, f, (cooked, ctx) => { const e = rule(cooked, ctx, scratch); if (e.length && (ctx.prop === 'options' || ctx.prop === 'choices')) optionAlign.add(cooked); return [] })
    }
    const res = transformTsSource(src, f, (cooked, ctx) => { const e = rule(cooked, ctx, notes); count += e.length; return e })
    if (!res.changed) continue
    filesChanged++; literalsChanged += res.edits.length; editsTotal += count
    const root = f.split('/').slice(0, 3).join('/')
    perRoot[root] = (perRoot[root] ?? 0) + count
    changedFiles.push(f)
    for (const e of res.edits) samples.push({ file: f, line: e.line, prop: e.prop, before: e.before, after: e.after })
    if (apply) fs.writeFileSync(f, res.after)
  }
  if (!explicit || explicit.some((f) => f.endsWith('.json'))) {
    const jsonFiles = explicit ? explicit.filter((f) => f.endsWith('.json')) : ROOTS_JSON.flatMap((r) => listFiles(r, ['.json']))
    for (const f of jsonFiles) {
      if (ruleName === 'partcheck') continue
      if (othersFile(f)) { skipped.push(f); continue }
      const src = fs.readFileSync(f, 'utf8')
      if (!jsonRoundTrips(src)) { skipped.push(f + ' (json round-trip)'); continue }
      const data = JSON.parse(src)
      const cards: Record<string, unknown>[] = Array.isArray(data) ? data : data.cards
      if (!Array.isArray(cards)) continue
      let count = 0
      cards.forEach((c, i) => {
        for (const k of ['front', 'back', 'hint']) {
          const v = c[k]
          if (typeof v !== 'string') continue
          const edits = rule(v, { file: f, prop: k, quote: '"', line: i }, notes).sort((a, b) => b.start - a.start)
          if (!edits.length) continue
          let nv = v
          for (const e of edits) nv = nv.slice(0, e.start) + e.text + nv.slice(e.end)
          samples.push({ file: f, line: i, prop: k, before: v, after: nv })
          c[k] = nv
          count += edits.length
          literalsChanged++
        }
      })
      if (!count) continue
      filesChanged++; editsTotal += count
      const root = f.split('/').slice(0, 2).join('/')
      perRoot[root] = (perRoot[root] ?? 0) + count
      changedFiles.push(f)
      if (apply) fs.writeFileSync(f, serializeJsonLike(src, data))
    }
  }
  if (apply && MINE_FILE) fs.writeFileSync(MINE_FILE, JSON.stringify([...new Set([...mine, ...changedFiles])].sort(), null, 1))
  const noteKinds: Record<string, number> = {}
  for (const n of notes) noteKinds[n.kind] = (noteKinds[n.kind] ?? 0) + 1
  console.log(`${ruleName}: ${apply ? 'APPLIED' : 'dry run'} — ${editsTotal} edits in ${literalsChanged} strings across ${filesChanged} files`)
  console.log('per root', JSON.stringify(perRoot))
  console.log('notes', JSON.stringify(noteKinds), 'skipped (new today / json)', skipped.length)
  if (reportFile) {
    const rnd = [...samples].sort(() => Math.random() - 0.5).slice(0, 60)
    fs.writeFileSync(reportFile, JSON.stringify({ rule: ruleName, apply, editsTotal, literalsChanged, filesChanged, perRoot, noteKinds, skipped, changedFiles, samples: rnd, notes }, null, 1))
    console.log('report →', reportFile)
  }
}

main()
