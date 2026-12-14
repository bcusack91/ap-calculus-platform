/**
 * Byte-preserving string-literal editor for content sweeps.
 *
 * Transforms see the COOKED text of each string literal (what the app renders:
 * `\\frac` in source is `\frac` here) and return edits against it. Only the
 * edited ranges are re-encoded, with the literal's own escaping convention, so
 * the rest of every file stays byte for byte.
 *
 * Template substitutions (`${expr}`) are replaced by one private-use character
 * per substitution (U+E000 + index) in the cooked view and restored verbatim.
 *
 * JSON files are parsed, edited value by value and re-serialized; a no-op
 * round trip must reproduce the file exactly or the file is refused.
 */
import fs from 'fs'
import path from 'path'
import ts from 'typescript'

export interface Edit { start: number; end: number; text: string }

export interface LiteralCtx {
  file: string
  /** Nearest property name above the literal (e.g. "question", "options", "content"). */
  prop: string | null
  /** Property path from the nearest object roots, e.g. "options[2]". Best effort. */
  quote: "'" | '"' | '`'
  line: number
  /** The literal is an argument to a call or sits inside a template substitution: a code building block. */
  inCode?: boolean
  /** File offset of the array literal this string is a direct element of (options arrays). */
  arrayKey?: number
  /** File offset of the nearest enclosing object that holds an answer key (correctAnswer/correctAnswers/answer). */
  scopeKey?: number
}

export type Transform = (cooked: string, ctx: LiteralCtx) => Edit[]

export const PLACEHOLDER_BASE = 0xe000
export const isPlaceholder = (ch: string) => {
  const c = ch.charCodeAt(0)
  return c >= PLACEHOLDER_BASE && c < PLACEHOLDER_BASE + 0x800
}

interface Decoded { cooked: string; map: number[] /* cooked idx -> raw start; length cooked.length + 1 */ }

/** Decode a raw literal body. `map[i]` = raw offset where cooked char i starts. */
function decodeRaw(raw: string): Decoded {
  let cooked = ''
  const map: number[] = []
  let i = 0
  const push = (s: string, at: number) => {
    for (const ch of s) { map.push(at); cooked += ch }
  }
  while (i < raw.length) {
    const c = raw[i]
    if (c !== '\\') {
      // keep surrogate pairs together
      const cp = raw.codePointAt(i)!
      const ch = String.fromCodePoint(cp)
      for (let k = 0; k < ch.length; k++) { map.push(i); cooked += ch[k] }
      i += ch.length
      continue
    }
    const n = raw[i + 1]
    const at = i
    switch (n) {
      case 'n': push('\n', at); i += 2; break
      case 't': push('\t', at); i += 2; break
      case 'r': push('\r', at); i += 2; break
      case 'b': push('\b', at); i += 2; break
      case 'f': push('\f', at); i += 2; break
      case 'v': push('\v', at); i += 2; break
      case '0': push('\0', at); i += 2; break
      case 'x': push(String.fromCharCode(parseInt(raw.slice(i + 2, i + 4), 16)), at); i += 4; break
      case 'u': {
        if (raw[i + 2] === '{') {
          const close = raw.indexOf('}', i + 3)
          const s = String.fromCodePoint(parseInt(raw.slice(i + 3, close), 16))
          for (let k = 0; k < s.length; k++) { map.push(at); cooked += s[k] }
          i = close + 1
        } else {
          push(String.fromCharCode(parseInt(raw.slice(i + 2, i + 6), 16)), at); i += 6
        }
        break
      }
      case '\r':
        i += raw[i + 2] === '\n' ? 3 : 2; break // line continuation: no cooked char
      case '\n':
        i += 2; break
      default:
        push(n, at); i += 2
    }
  }
  map.push(raw.length)
  return { cooked, map }
}

function encode(text: string, quote: "'" | '"' | '`'): string {
  let out = ''
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (isPlaceholder(ch)) throw new Error('edit text may not contain substitution placeholders')
    if (ch === '\\') out += '\\\\'
    else if (ch === quote) out += '\\' + ch
    else if (ch === '\n' && quote !== '`') out += '\\n'
    else if (quote === '`' && ch === '$' && text[i + 1] === '{') out += '\\$'
    else out += ch
  }
  return out
}

interface LiteralSite {
  /** raw body start/end in file (exclusive of quotes) */
  bodyStart: number
  bodyEnd: number
  quote: "'" | '"' | '`'
  /** raw body with substitutions replaced by placeholder chars */
  raw: string
  /** for each placeholder index, the original raw substitution text `${...}` */
  subs: string[]
  prop: string | null
  line: number
  inCode: boolean
  arrayKey?: number
  scopeKey?: number
}

const SKIP_PROPS = new Set(['keywords', 'acceptableAnswers', 'id', 'slug', 'topicSlug', 'courseSlug', 'href', 'src', 'imageUrl', 'videoId', 'type', 'kind', 'icon', 'color', 'lessonSlug', 'key'])

function propNameOf(node: ts.Node): string | null {
  let cur: ts.Node | undefined = node.parent
  while (cur) {
    if (ts.isPropertyAssignment(cur)) {
      const n = cur.name
      if (ts.isIdentifier(n) || ts.isStringLiteral(n)) return n.text
      return null
    }
    if (ts.isImportDeclaration(cur) || ts.isExportDeclaration(cur)) return '__import__'
    if (ts.isCallExpression(cur)) {
      // literals passed to a call that is not a content-building helper: keep
      // walking, the call result is usually still assigned to a content prop
    }
    if (ts.isElementAccessExpression(cur) || ts.isBinaryExpression(cur) && [ts.SyntaxKind.EqualsEqualsEqualsToken, ts.SyntaxKind.ExclamationEqualsEqualsToken, ts.SyntaxKind.EqualsEqualsToken].includes(cur.operatorToken.kind)) return '__compare__'
    if (ts.isSourceFile(cur)) return null
    cur = cur.parent
  }
  return null
}

const ANSWER_KEYS = new Set(['correctAnswer', 'correctAnswers', 'answer'])
function scopeOf(node: ts.Node, sf: ts.SourceFile): number | undefined {
  let cur: ts.Node | undefined = node.parent
  while (cur && !ts.isSourceFile(cur)) {
    if (ts.isObjectLiteralExpression(cur) && cur.properties.some((p) => ts.isPropertyAssignment(p) && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) && ANSWER_KEYS.has(p.name.text))) return cur.getStart(sf)
    cur = cur.parent
  }
  return undefined
}

function inCodeOf(node: ts.Node): boolean {
  let child: ts.Node = node
  let cur: ts.Node | undefined = node.parent
  while (cur && !ts.isSourceFile(cur)) {
    if (ts.isPropertyAssignment(cur)) return false
    if (ts.isCallExpression(cur) && cur.arguments.some((a) => a === child)) return true
    if (ts.isTemplateSpan(cur) && cur.expression === child) return true
    if (ts.isVariableDeclaration(cur) || ts.isReturnStatement(cur)) return true
    child = cur
    cur = cur.parent
  }
  return false
}

function collectSites(src: string, file: string): LiteralSite[] {
  const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS)
  const sites: LiteralSite[] = []
  const visit = (node: ts.Node) => {
    if (ts.isTaggedTemplateExpression(node)) return // String.raw etc: untouched
    if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
      const start = node.getStart(sf)
      const end = node.getEnd()
      const q = src[start] as "'" | '"' | '`'
      sites.push({
        bodyStart: start + 1, bodyEnd: end - 1, quote: q, raw: src.slice(start + 1, end - 1), subs: [],
        prop: propNameOf(node), line: sf.getLineAndCharacterOfPosition(start).line + 1, inCode: inCodeOf(node), arrayKey: ts.isArrayLiteralExpression(node.parent) ? node.parent.getStart(sf) : undefined, scopeKey: scopeOf(node, sf),
      })
      return
    }
    if (ts.isTemplateExpression(node)) {
      const start = node.getStart(sf)
      const end = node.getEnd()
      let raw = ''
      const subs: string[] = []
      // head: `...${
      const headText = src.slice(start + 1, node.head.getEnd() - 2)
      raw += headText
      node.templateSpans.forEach((span, i) => {
        const exprStart = node.head.getEnd() // placeholder recomputed below
        void exprStart
        const subStart = (i === 0 ? node.head.getEnd() : node.templateSpans[i - 1].literal.getEnd()) - 2
        const litStart = span.literal.getStart(sf)
        subs.push(src.slice(subStart, litStart + 1)) // `${expr}`
        raw += String.fromCharCode(PLACEHOLDER_BASE + i)
        const litEnd = span.literal.getEnd()
        const isTail = ts.isTemplateTail(span.literal)
        raw += src.slice(litStart + 1, isTail ? litEnd - 1 : litEnd - 2)
      })
      sites.push({
        bodyStart: start + 1, bodyEnd: end - 1, quote: '`', raw, subs,
        prop: propNameOf(node), line: sf.getLineAndCharacterOfPosition(start).line + 1, inCode: inCodeOf(node), arrayKey: ts.isArrayLiteralExpression(node.parent) ? node.parent.getStart(sf) : undefined, scopeKey: scopeOf(node, sf),
      })
      // still visit substitution expressions (nested literals)
      node.templateSpans.forEach((s) => visit(s.expression))
      return
    }
    ts.forEachChild(node, visit)
  }
  visit(sf)
  return sites
}

export interface FileResult { file: string; changed: boolean; before: string; after: string; edits: { line: number; prop: string | null; before: string; after: string }[] }

/** Apply a transform to every content literal of a .ts file. Returns new source (not written). */
export function transformTsSource(src: string, file: string, fn: Transform, opts: { skipProps?: Set<string> } = {}): FileResult {
  const skip = opts.skipProps ?? SKIP_PROPS
  const sites = collectSites(src, file)
  const fileEdits: { start: number; end: number; text: string }[] = []
  const report: FileResult['edits'] = []
  for (const s of sites) {
    if (s.prop === '__import__' || s.prop === '__compare__') continue
    if (s.prop && skip.has(s.prop)) continue
    const { cooked, map } = decodeRaw(s.raw)
    const edits = fn(cooked, { file, prop: s.prop, quote: s.quote, line: s.line, inCode: s.inCode, arrayKey: s.arrayKey, scopeKey: s.scopeKey })
    if (!edits.length) continue
    edits.sort((a, b) => a.start - b.start)
    for (let k = 1; k < edits.length; k++) if (edits[k].start < edits[k - 1].end) throw new Error(`overlapping edits in ${file}:${s.line}`)
    // raw edits (placeholder-indexed raw string -> real offsets)
    let newCooked = ''
    let last = 0
    for (const e of edits) {
      for (let k = e.start; k < e.end; k++) if (isPlaceholder(cooked[k])) throw new Error(`edit removes a substitution in ${file}:${s.line}`)
      newCooked += cooked.slice(last, e.start) + e.text
      last = e.end
      const rawStart = map[e.start]
      const rawEnd = map[e.end]
      fileEdits.push({ start: rawToFile(s, rawStart), end: rawToFile(s, rawEnd), text: encode(e.text, s.quote) })
    }
    newCooked += cooked.slice(last)
    report.push({ line: s.line, prop: s.prop, before: cooked, after: newCooked })
  }
  if (!fileEdits.length) return { file, changed: false, before: src, after: src, edits: [] }
  fileEdits.sort((a, b) => b.start - a.start)
  let out = src
  for (const e of fileEdits) out = out.slice(0, e.start) + e.text + out.slice(e.end)
  return { file, changed: out !== src, before: src, after: out, edits: report }
}

/** Map an offset in the placeholder raw body back to a file offset. */
function rawToFile(s: LiteralSite, rawOff: number): number {
  // walk raw, expanding placeholders to their substitution text length
  let fileOff = s.bodyStart
  for (let i = 0; i < rawOff; i++) {
    const ch = s.raw[i]
    if (isPlaceholder(ch)) fileOff += s.subs[ch.charCodeAt(0) - PLACEHOLDER_BASE].length
    else fileOff += 1
  }
  return fileOff
}

// ── JSON ──────────────────────────────────────────────────────────────────

export function detectIndent(src: string): number | string {
  const m = src.match(/^[[{]\r?\n([ \t]+)/)
  if (!m) return 0
  return m[1].startsWith('\t') ? '\t' : m[1].length
}

export function jsonRoundTrips(src: string): boolean {
  const data = JSON.parse(src)
  const ind = detectIndent(src)
  const out = JSON.stringify(data, null, ind)
  return out === src || out + '\n' === src
}

export function serializeJsonLike(src: string, data: unknown): string {
  const ind = detectIndent(src)
  const out = JSON.stringify(data, null, ind)
  return src.endsWith('\n') ? out + '\n' : out
}

// ── File discovery ────────────────────────────────────────────────────────

export function listFiles(root: string, exts: string[]): string[] {
  const out: string[] = []
  const walk = (p: string) => {
    const st = fs.statSync(p)
    if (st.isDirectory()) { for (const e of fs.readdirSync(p)) walk(path.join(p, e)); return }
    if (/ \d+\.[a-z]+$/.test(p)) return // iCloud duplicate
    if (exts.some((x) => p.endsWith(x)) && !p.endsWith('.d.ts')) out.push(p)
  }
  walk(root)
  return out.sort()
}

/** Apply a cooked-string transform as an edit list via a global regex. */
export function regexEdits(s: string, re: RegExp, fn: (m: RegExpExecArray) => string | null): Edit[] {
  const edits: Edit[] = []
  const g = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g')
  let m: RegExpExecArray | null
  while ((m = g.exec(s))) {
    if (m[0] === '') { g.lastIndex++; continue }
    const t = fn(m)
    if (t !== null && t !== m[0]) edits.push({ start: m.index, end: m.index + m[0].length, text: t })
  }
  return edits
}
