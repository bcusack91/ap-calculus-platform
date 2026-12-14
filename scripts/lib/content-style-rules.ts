/**
 * Style rules for authored math, shared by the rendering audit
 * (scripts/audit-rendering.ts) and the overhaul sweeps (scripts/overhaul/*).
 *
 * All functions work on COOKED text: the string as the app renders it.
 *
 *  UNIT        a unit typeset as italic math: `$m/s^{2}$`, `$9.8 m/s^2$`,
 *              `$v = 5 m/s$`. Units are upright: `\text{m/s}^{2}`.
 *  CARET       raw `^` / `_` notation in prose, outside math: `10^-6`,
 *              `4.2 x 10^7`, `K_sp`. Shows literally.
 *  UNICODE-OP  `÷ × − ·` inside a math span: KaTeX sets them, but with the
 *              wrong spacing/class, and they defeat the answer-length checks.
 *              `·` inside `\text{}` (unit products) is fine.
 *  MIXED-OPTION (object rule, see mixedOptionIssue) some options of one
 *              question are typeset math and others are plain numbers or
 *              expressions, so one option stands out.
 */

export interface MathSpan { start: number; end: number; innerStart: number; innerEnd: number; display: boolean }

/** Find `$…$` / `$$…$$` spans, skipping `\$` and inline code. Same pairing as the audit. */
export function findMathSpans(s: string): MathSpan[] {
  const spans: MathSpan[] = []
  const singles: number[] = []
  let i = 0
  while (i < s.length) {
    const c = s[i]
    if (c === '\\') { i += 2; continue }
    if (c === '`') {
      const close = s.indexOf('`', i + 1)
      if (close !== -1 && !s.slice(i, close).includes('\n')) { i = close + 1; continue }
    }
    if (c === '$' && s[i + 1] === '$') {
      // closing $$ (skip escapes)
      let j = i + 2
      let close = -1
      while (j < s.length - 1) {
        if (s[j] === '\\') { j += 2; continue }
        if (s[j] === '$' && s[j + 1] === '$') { close = j; break }
        j++
      }
      if (close === -1) { i += 2; continue }
      spans.push({ start: i, end: close + 2, innerStart: i + 2, innerEnd: close, display: true })
      i = close + 2
      continue
    }
    if (c === '$') singles.push(i)
    i++
  }
  for (let k = 0; k + 1 < singles.length; k += 2) {
    spans.push({ start: singles[k], end: singles[k + 1] + 1, innerStart: singles[k] + 1, innerEnd: singles[k + 1], display: false })
  }
  return spans.sort((a, b) => a.start - b.start)
}

/** Text outside math with math replaced by spaces (offsets preserved). */
export function outsideMath(s: string): string {
  const arr = s.split('')
  for (const sp of findMathSpans(s)) for (let k = sp.start; k < sp.end; k++) arr[k] = ' '
  return arr.join('')
}

// ── UNIT ─────────────────────────────────────────────────────────────────

/** Unit atoms, longest first. Kept to symbols that are unambiguous as units when composite. */
const ATOMS = [
  'mmHg', 'kWh', 'kcal', 'mmol', 'mol', 'keV', 'MeV', 'GeV', 'atm', 'rad', 'rev', 'min', 'cal', 'day',
  'kJ', 'kW', 'MW', 'kPa', 'kHz', 'MHz', 'GHz', 'kg', 'mg', 'cm', 'mm', 'km', 'nm', 'pm', 'mL', 'dL',
  'eV', 'Pa', 'Hz', 'Wb', 'Bq', 'Gy', 'Sv', 'Ci', 'hr', 'ms', 'ns', 'mA', 'mV', 'kV', 'nF', 'pF', 'mF',
  'mT', 'kN', 'dB', 'lb', 'ft', 'yd', 'oz', 'in', 'yr', 'mi', 'mph', 'gal', 'Da', 'kDa',
  '\\mu m', '\\mu s', '\\mu F', '\\mu C', '\\mu A', '\\mu L', '\\mu g', '\\mu T',
  'μm', 'µm', 'μs', 'µs', 'μF', 'µF', 'μC', 'µC', 'μA', 'µA', 'μL', 'µL', 'μg', 'µg', 'μT', 'µT',
  'kΩ', 'MΩ', 'k\\Omega', 'M\\Omega', 'Ω', '\\Omega',
  'm', 's', 'g', 'N', 'J', 'W', 'C', 'V', 'A', 'T', 'K', 'L', 'F', 'H', 'M', 'h',
]
const esc = (x: string) => x.replace(/[\\^$.*+?()[\]{}|]/g, (c) => '\\' + c).replace(/ /g, '\\s*')
const ATOM_RE = ATOMS.map(esc).join('|')
const EXP_RE = String.raw`(?:\^\{\s*[-−]?\d\s*\}|\^[-−]?\d|[²³¹⁻]+)`
const SEP_RE = String.raw`(?:\s*(?:/|\\cdot|·|\\,|\\;|\\ )\s*|\s+)`
const FACTOR_RE = `(?:${ATOM_RE})(?:${EXP_RE})?(?![A-Za-z])`
export const UNIT_EXPR_RE = `${FACTOR_RE}(?:${SEP_RE}${FACTOR_RE})*`
// Thousands commas only in groups of three: the comma in a tuple `(10, m)` is not part of the number.
const NUM_RE = String.raw`(?:[-−]?(?:(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?|\.\d+|[-])(?:\s*(?:\\times|×)\s*10\^\{?[-−]?\d+\}?)?)`
const GAP_RE = String.raw`(?:\s*\\[,;: ]\s*|\s*\\quad\s*|\s*~\s*|\s*)`

const PURE_UNIT = new RegExp(`^\\s*(${UNIT_EXPR_RE})\\s*$`)
const NUM_UNIT = new RegExp(`^\\s*(${NUM_RE})(${GAP_RE})(${UNIT_EXPR_RE})\\s*$`)
/** A trailing "= 5 m/s" / ", 12 kg" inside a longer expression. */
const TAIL_UNIT = new RegExp(`((?:^|[=≈<>,(]|\\\\approx|\\\\le|\\\\ge)\\s*)(${NUM_RE})(${GAP_RE})(${UNIT_EXPR_RE})(\\s*[.,;)]?\\s*)$`)

const SINGLE_AMBIG = /^(?:m|s|g|N|J|W|C|V|A|T|K|L|F|H|M|h)$/

export interface UnitHit {
  kind: 'pure' | 'num' | 'tail'
  /** offsets inside the math inner text */
  unitStart: number
  unitEnd: number
  numEnd?: number
  gap?: string
  unit: string
  ambiguous: boolean
}

function unitAtoms(u: string): string[] {
  return u.split(new RegExp(SEP_RE)).map((f) => f.replace(new RegExp(`${EXP_RE}$`), ''))
}

const OHM_ONLY = /^(?:\\Omega|Ω)$/
const SAFE_SINGLE_COMPOSITE_ATOMS = /^(?:m|s|N|J|W|C|V|A|T|K|M)$/

/**
 * Is this parsed unit really a unit, or a product/ratio of variables? Returns
 * 'skip' (renders fine or is not a unit), 'ambiguous' (needs context), 'unit'.
 */
function judgeUnit(u: string, atoms: string[], whole: string, unitStart: number): 'skip' | 'ambiguous' | 'unit' {
  // A capital Greek letter is already upright: `6\;\Omega` renders correctly.
  if (atoms.every((a) => OHM_ONLY.test(a))) return 'skip'
  const hasExp = /[\^²³]/.test(u)
  // mL² is never a unit (it is m·L², mass times length squared), and mg
  // beside a lone capital other than L is m·g over a variable (mg/A is weight
  // over area), not milligrams per ampere.
  if (atoms.includes('mL') && hasExp) return 'ambiguous'
  if (atoms.includes('mg') && atoms.some((a) => /^[A-KM-Z]$/.test(a))) return 'ambiguous'
  if (atoms.length === 1) {
    const a = atoms[0]
    // a bare `$mm$` with no number is a genotype (Mm × mm), not millimetres
    if (a === 'mm' && whole.trim() === 'mm') return 'ambiguous'
    // a bare `$eV$` is charge times potential (KE = eV); electronvolts carry a number
    if (a === 'eV' && whole.trim() === 'eV') return 'ambiguous'
    // electron configurations: ns^2, np^6
    if (/^(?:ns|np)$/.test(a)) return 'skip'
    // "mg" is mass × g far more often than milligrams
    if (a === 'mg') return 'ambiguous'
    if (a.length === 1 && SINGLE_AMBIG.test(a)) return 'ambiguous'
    void hasExp
    return 'unit'
  }
  // all-single-letter composites: m/s, N\cdot m are units; L/g, h/g, C/V, T/M read as ratios of variables
  if (atoms.every((a) => /^[A-Za-z]$/.test(a))) {
    if (!atoms.every((a) => SAFE_SINGLE_COMPOSITE_ATOMS.test(a))) return 'ambiguous'
    // T squared is a period squared (m/T² from T = 2π√(m/k)), never tesla²
    if (/T\s*(?:\^|²)/.test(u)) return 'ambiguous'
    if (!atoms.some((a) => a === 'm' || a === 's')) return 'ambiguous'
    if (/^\s*[A-Za-z](?:\s+[A-Za-z])+\s*$/.test(u)) return 'ambiguous' // "m s" product
    // the same letter used as a variable elsewhere in the expression
    const rest = whole.slice(0, unitStart)
    if (atoms.some((a) => new RegExp(`(?<![A-Za-z\\\\])${a}(?![A-Za-z])`).test(rest))) return 'ambiguous'
    return 'unit'
  }
  return 'unit'
}

/** Classify one math span's inner text. Returns null when it is not a unit span. */
export function unitHit(inner: string): UnitHit | null {
  if (inner.includes('\\text') || inner.includes('\\mathrm') || inner.includes('\\operatorname')) return null
  let m = inner.match(PURE_UNIT)
  if (m) {
    const u = m[1]
    const atoms = unitAtoms(u)
    const off = inner.indexOf(u)
    const j = judgeUnit(u, atoms, inner, off)
    if (j === 'skip') return null
    return { kind: 'pure', unitStart: off, unitEnd: off + u.length, unit: u, ambiguous: j === 'ambiguous' }
  }
  m = inner.match(NUM_UNIT)
  if (m) {
    const lead = inner.length - inner.trimStart().length
    const numEnd = lead + m[1].length
    const unitStart = numEnd + m[2].length
    const u = m[3]
    const atoms = unitAtoms(u)
    let j = judgeUnit(u, atoms, inner, unitStart)
    if (j === 'skip') return null
    // After a number, a single symbol is a measurement ("10 N", "5 s") when
    // spaced; "2 g" (two g's), "3M" and "2h" stay products.
    if (j === 'ambiguous' && atoms.length === 1 && m[2] !== '' && /^(?:m|s|N|J|W|C|V|T|Pa)$/.test(atoms[0])) j = 'unit'
    // no space between number and symbol ("3m", "8mL^2") reads as a product
    if (m[2] === '') j = 'ambiguous'
    return { kind: 'num', unitStart, unitEnd: unitStart + u.length, numEnd, gap: m[2], unit: u, ambiguous: j === 'ambiguous' }
  }
  m = inner.match(TAIL_UNIT)
  if (m && m.index !== undefined) {
    const numStart = m.index + m[1].length
    const numEnd = numStart + m[2].length
    const unitStart = numEnd + m[3].length
    const u = m[4]
    const atoms = unitAtoms(u)
    let j = judgeUnit(u, atoms, inner, unitStart)
    if (j === 'skip') return null
    // a tail like "= 2 m" might be 2m (2 × mass): a single letter is only a unit
    // when spaced and not used as a variable earlier in the expression.
    if (atoms.length === 1 && atoms[0].length === 1) {
      const used = new RegExp(`(?<![A-Za-z\\\\])${atoms[0]}(?![A-Za-z])`).test(inner.slice(0, numStart))
      j = m[3] !== '' && !used && /^(?:m|s|N|J|W|C|V|T)$/.test(atoms[0]) ? 'unit' : 'ambiguous'
    }
    if (m[3] === '') j = 'ambiguous'
    return { kind: 'tail', unitStart, unitEnd: unitStart + u.length, numEnd, gap: m[3], unit: u, ambiguous: j === 'ambiguous' }
  }
  return null
}

/** `m/s^{2}` → `\text{m/s}^{2}`; `N\cdot m^2/C^2` → `\text{N·m}^{2}/\text{C}^{2}`; `kΩ` → `\text{k}\Omega`. */
export function unitToText(u: string): string {
  const tokens: { t: 'atom' | 'exp' | 'sep'; v: string }[] = []
  const re = new RegExp(`(${ATOM_RE})|(${EXP_RE})|(${SEP_RE})`, 'y')
  let i = 0
  while (i < u.length) {
    re.lastIndex = i
    const m = re.exec(u)
    if (!m) throw new Error(`unparseable unit "${u}" at ${i}`)
    if (m[1] !== undefined) tokens.push({ t: 'atom', v: m[1] })
    else if (m[2] !== undefined) tokens.push({ t: 'exp', v: m[2] })
    else tokens.push({ t: 'sep', v: m[3].trim() })
    i += m[0].length
  }
  let out = ''
  let run = ''
  const flush = () => { if (run) { out += `\\text{${run}}`; run = '' } }
  for (let k = 0; k < tokens.length; k++) {
    const tok = tokens[k]
    if (tok.t === 'atom') {
      let a = tok.v.replace(/\s+/g, '')
      // Greek prefixes/units go outside \text (KaTeX has no text-mode Greek glyphs)
      const greek = a.match(/^(\\mu|μ|µ)(.*)$/)
      if (greek) { flush(); out += '\\mu'; a = greek[2]; run += a; continue }
      const ohm = a.match(/^(k|M)?(\\Omega|Ω)$/)
      if (ohm) { if (ohm[1]) run += ohm[1]; flush(); out += '\\Omega'; continue }
      run += a
    } else if (tok.t === 'exp') {
      flush()
      let e = tok.v
      if (/^[²³¹⁻]+$/.test(e)) e = e.replace(/⁻/g, '-').replace(/²/g, '2').replace(/³/g, '3').replace(/¹/g, '1')
      else e = e.replace(/^\^\{?\s*/, '').replace(/\s*\}?$/, '').replace(/−/g, '-')
      out += `^{${e}}`
    } else {
      const sep = tok.v === '/' ? '/' : '·'
      // a separator directly after an exponent or Greek symbol lives outside \text
      if (run) run += sep
      else out += sep === '·' ? '\\cdot ' : '/'
    }
  }
  flush()
  return out
}

/** Rewrite a unit hit inside a math inner string. */
export function fixUnitInner(inner: string, hit: UnitHit): string {
  const text = unitToText(hit.unit)
  if (hit.kind === 'pure') return inner.slice(0, hit.unitStart) + text + inner.slice(hit.unitEnd)
  // keep an authored TeX space (`\,` `\;` `\ `); a bare space collapses in math mode
  const gap = hit.gap && /\\[,;: ]|\\quad|~/.test(hit.gap) ? hit.gap : '\\ '
  return inner.slice(0, hit.numEnd) + gap + text + inner.slice(hit.unitEnd)
}

// ── CARET ────────────────────────────────────────────────────────────────

/** Raw sci-notation / exponent / subscript patterns in prose (outside math). */
export const CARET_PATTERNS: { name: string; re: RegExp }[] = [
  { name: 'sci', re: /(?<![\w.])-?\d+(?:\.\d+)?\s*[x×]\s*10\s*\^\s*(?:\(\s*[-−+]?\d+\s*\)|[-−+]?\d+)/g },
  { name: 'pow10', re: /(?<![\w.^])10\s*\^\s*(?:\(\s*[-−+]?\d+\s*\)|[-−+]?\d+)/g },
  { name: 'power', re: /(?<![\w\\])[A-Za-z0-9]\^(?:\([^()\n]{1,12}\)|[-−+]?[A-Za-z0-9]{1,3})(?![\w(])/g },
  { name: 'subscript', re: /(?<![\w\\])(?:[A-Z]{2,4}|p?[A-Za-z])_\{?(?:[A-Za-z0-9]{1,4}|[a-z]{5,9})\}?(?![\w])/g },
]

const GENOTYPE_BLANK = /^[A-Z]_([a-z])\1$/

export function caretHits(s: string): { start: number; end: number; text: string; name: string }[] {
  if (!s.includes('^') && !s.includes('_')) return []
  const out = outsideMath(maskCode(s))
  const hits: { start: number; end: number; text: string; name: string }[] = []
  for (const p of CARET_PATTERNS) {
    p.re.lastIndex = 0
    let m: RegExpExecArray | null
    while ((m = p.re.exec(out))) {
      const start = m.index
      const end = start + m[0].length
      if (hits.some((h) => start < h.end && end > h.start)) continue
      // Genetics blank-allele notation (A_bb, C_rr: "A, any second allele,
      // then bb") is standard prose shorthand, not a subscript.
      if (p.name === 'subscript' && GENOTYPE_BLANK.test(m[0])) continue
      hits.push({ start, end, text: s.slice(start, end), name: p.name })
    }
  }
  return hits.sort((a, b) => a.start - b.start)
}

/** Blank out inline code, fenced code and URLs so they never count as prose. */
export function maskCode(s: string): string {
  return s
    .replace(/```[\s\S]*?```/g, (m) => ' '.repeat(m.length))
    .replace(/`[^`\n]*`/g, (m) => ' '.repeat(m.length))
    .replace(/https?:\/\/\S+/g, (m) => ' '.repeat(m.length))
}

// ── UNICODE-OP ───────────────────────────────────────────────────────────

const UNICODE_OPS: Record<string, string> = { '÷': '\\div ', '×': '\\times ', '−': '-', '·': '\\cdot ' }

/** Offsets (in the full string) of unicode operators inside math, excluding `·` inside \text{}. */
export function unicodeOpHits(s: string): { pos: number; ch: string }[] {
  if (!/[÷×−·]/.test(s)) return []
  const hits: { pos: number; ch: string }[] = []
  for (const sp of findMathSpans(s)) {
    const inner = s.slice(sp.innerStart, sp.innerEnd)
    const textMask = textRegions(inner)
    for (let k = 0; k < inner.length; k++) {
      const ch = inner[k]
      if (!(ch in UNICODE_OPS)) continue
      if (textMask[k]) continue // inside \text{…}: literal text glyphs, fine
      hits.push({ pos: sp.innerStart + k, ch })
    }
  }
  return hits
}

export function unicodeOpReplacement(s: string, pos: number): string {
  const ch = s[pos]
  let rep = UNICODE_OPS[ch]
  // `\times` followed directly by a letter would fuse into one command name
  if (rep.endsWith(' ') && !/[A-Za-z]/.test(s[pos + 1] ?? '')) rep = rep.trimEnd()
  return rep
}

/** Boolean mask of characters inside \text{…}/\mathrm{…} groups. */
export function textRegions(inner: string): boolean[] {
  const mask = new Array<boolean>(inner.length).fill(false)
  const re = /\\(?:text|textbf|textit|mathrm|operatorname)\s*\{/g
  let m: RegExpExecArray | null
  while ((m = re.exec(inner))) {
    let depth = 1
    let j = m.index + m[0].length
    while (j < inner.length && depth > 0) {
      if (inner[j] === '\\') { mask[j] = true; j += 2; continue }
      if (inner[j] === '{') depth++
      else if (inner[j] === '}') depth--
      if (depth > 0) mask[j] = true
      j++
    }
  }
  return mask
}

// ── MIXED-OPTION ─────────────────────────────────────────────────────────

/** Plain option that reads as a number or expression (would be math elsewhere). */
export function isPlainMathy(o: string): boolean {
  const t = o.trim()
  if (!t || t.includes('$')) return false
  if (/[A-Za-z]{3,}/.test(t.replace(/\b(?:sin|cos|tan|log|ln|sqrt|pi)\b/g, ''))) return false
  return /^[-−+]?[\d(]|^[a-zA-Z]\s*[=<>≤≥]|[\^_=]|^[-−]?[a-zA-Z]$/.test(t) && !/^\d{4}$/.test(t)
}

export function isMathOption(o: string): boolean {
  return /^\s*\$[^$]+\$\s*$/.test(o) || /^\s*\$\$[^$]+\$\$\s*$/.test(o)
}

/**
 * Some options fully typeset, others plain numbers/expressions. Prose options
 * do not count: a sentence beside a formula is a normal mix.
 */
export function mixedOptionIssue(options: unknown): { math: number; plain: number } | null {
  if (!Array.isArray(options) || options.length < 2 || !options.every((o) => typeof o === 'string')) return null
  const opts = options as string[]
  const math = opts.filter(isMathOption).length
  const plain = opts.filter(isPlainMathy).length
  if (math > 0 && plain > 0) return { math, plain }
  return null
}

// ── Long \text{} prose in display math ───────────────────────────────────

export function longDisplayText(s: string): string | null {
  for (const sp of findMathSpans(s)) {
    if (!sp.display) continue
    const inner = s.slice(sp.innerStart, sp.innerEnd)
    const m = inner.match(/\\text\{([^{}]{40,})\}/)
    if (m && /\s\S+\s\S+\s/.test(m[1])) return m[1]
  }
  return null
}
