/**
 * Competitive questions show math as math (owner, 2026-12-17).
 *
 * The bank files were partly typed as keyboard math (`lim_{x->0} (e^2x - 1)/x`,
 * "f(x) = 2x + 1 for x < 1 and …", `CO2 + H2O -> …`), and the match screen shows
 * a string exactly as typed. Every question, choice and explanation is checked:
 *   1. no raw math outside `$…$` (limits, carets, braces, -> arrows, mu_0);
 *   2. every `$…$` is valid KaTeX, with Greek and function names as commands;
 *   3. piecewise functions use a brace, not "for x < 1 and … for x > 1";
 *   4. programs are fenced, so their line breaks and indentation show.
 * To fix a failure, write the item the way a textbook prints it: `\dfrac` for a
 * fraction, `\begin{cases}` for a piecewise function, `\displaystyle\lim_{x \to 3}`.
 */
import fs from 'fs'
import path from 'path'
import katex from 'katex'
import ts from 'typescript'
import { describe, expect, it } from 'vitest'

const DIR = path.join(process.cwd(), 'src/data/competitive-questions')
type Item = { file: string; question: string; options: string[]; explanation: string }

/** Every question object in a bank file, read from the source (the arrays are not exported). */
function itemsIn(file: string): Item[] {
  const sf = ts.createSourceFile(file, fs.readFileSync(path.join(DIR, file), 'utf8'), ts.ScriptTarget.Latest, true)
  const out: Item[] = []
  const text = (n?: ts.Expression) => (n && ts.isStringLiteralLike(n) ? n.text : '')
  const visit = (n: ts.Node) => {
    if (ts.isObjectLiteralExpression(n)) {
      const props = new Map(n.properties.filter(ts.isPropertyAssignment).map((p) => [p.name.getText().replace(/['"]/g, ''), p.initializer]))
      const options = props.get('options')
      if (props.has('question') && options && ts.isArrayLiteralExpression(options)) {
        out.push({ file, question: text(props.get('question')), options: options.elements.map(text), explanation: text(props.get('explanation')) })
        return
      }
    }
    ts.forEachChild(n, visit)
  }
  visit(sf)
  return out
}

const files = [
  ...fs.readdirSync(DIR).filter((f) => f.endsWith('.ts')),
  ...fs.readdirSync(path.join(DIR, 'asvab')).map((f) => `asvab/${f}`),
].filter((f) => f.endsWith('.ts'))
const items = files.flatMap(itemsIn)
const fields = (q: Item) => [q.question, ...q.options, q.explanation]
const isCode = (f: string) => /ap-cs[ap]-/.test(f)

const withoutCode = (t: string) => t.replace(/```[\s\S]*?```/g, ' ').replace(/`[^`\n]*`/g, ' ')
const prose = (t: string) => withoutCode(t).replace(/\\\$/g, '€').replace(/\$\$[\s\S]+?\$\$|\$[^$]+?\$/g, ' ¤ ')

const RAW_MATH: [string, RegExp][] = [
  ['a LaTeX command outside $…$', /\\[A-Za-z]+/],
  ['lim_ / sum_ / x_{ typed as text', /[A-Za-z}\])][_^]\{|\b(?:lim|sum|int)_/],
  ['a power typed with ^', /[A-Za-z0-9)\]]\s?\^\s?[-({A-Za-z0-9]/],
  ['a subscript typed with _', /\b[A-Za-z]{1,3}_[A-Za-z0-9]/],
  ['an arrow or comparison typed with keyboard symbols', /->|<-|<=|>=|!=|\+\/-/],
  ['sqrt( typed as text', /\bsqrt\b/],
]

describe('competitive question notation', () => {
  it('reads the banks', () => {
    expect(items.length).toBeGreaterThan(20_000)
  })

  it('has no raw keyboard math in any question, choice or explanation', () => {
    const bad = items.filter((q) => !isCode(q.file)).flatMap((q) =>
      fields(q).flatMap((t) => RAW_MATH.filter(([, re]) => re.test(prose(t))).map(([why]) => `${q.file}: ${why}: ${t.slice(0, 110)}`)))
    expect(bad).toEqual([])
  })

  it('every $…$ is paired and valid, with names like \\pi and \\sin as commands', () => {
    const bad: string[] = []
    for (const q of items) for (const raw of fields(q)) {
      const t = withoutCode(raw).replace(/\\\$/g, '')
      for (const m of t.matchAll(/\$\$([^$]+)\$\$|\$([^$\n]+)\$/g)) {
        const tex = m[1] ?? m[2]
        // "$5 for a book and $7" is money, which the renderer leaves alone
        if (/^\d[\d.,]*\s+[a-z]{2,}/i.test(tex)) continue
        try { katex.renderToString(tex, { throwOnError: true, strict: 'ignore' }) } catch { bad.push(`${q.file}: invalid: ${tex.slice(0, 90)}`); continue }
        if (/(?<![\\A-Za-z{])(?:pi|sqrt|theta|infinity|lim|sin|cos|tan|ln|log)(?![A-Za-z}])/.test(tex.replace(/\\(?:text|mathrm|operatorname)\{[^}]*\}/g, ''))) bad.push(`${q.file}: name without a backslash: ${tex.slice(0, 90)}`)
      }
    }
    expect(bad).toEqual([])
  })

  it('a piecewise function is written with a brace', () => {
    const PIECES = /=\s*[^.?]{1,40}\b(?:for|if|when)\s+[a-z]\s*(?:<|>|≤|≥|=|≠)[^.?]{1,60}\b(?:and|,|;)[^.?]{0,40}=?[^.?]{0,30}\b(?:for|if|when)\s+[a-z]\s*(?:<|>|≤|≥|=|≠)/
    const plain = (t: string) => t.replace(/\$/g, '').replace(/\\leq?(?![a-z])/g, '≤').replace(/\\geq?(?![a-z])/g, '≥').replace(/\\neq?(?![a-z])/g, '≠')
    // a described graph ("the line y = 2x for x < 1, ending at an open circle") and a function with its inverse are prose
    const bad = items.filter((q) => !isCode(q.file) && !/begin\{cases\}/.test(q.question) && /[fgh]\(x\)/.test(q.question) && !/graph|inverse|Selected values/.test(q.question) && PIECES.test(plain(q.question)))
    expect(bad.map((q) => `${q.file}: ${q.question.slice(0, 160)}`)).toEqual([])
  })

  it('programs in the computer science banks are fenced, and no line break is typed as \\n', () => {
    const bad = items.filter((q) => isCode(q.file)).flatMap((q) => fields(q).filter((t) =>
      (t.match(/```/g)?.length ?? 0) % 2 === 1 || /\\n/.test(withoutCode(t)) || /;\s*\n|\{\s*\n/.test(withoutCode(t))).map((t) => `${q.file}: ${t.slice(0, 120)}`))
    expect(bad).toEqual([])
  })

  it('no two choices of a question are the same', () => {
    const bad = items.filter((q) => new Set(q.options.map((o) => o.replace(/\s+/g, ' ').trim())).size !== q.options.length)
    expect(bad.map((q) => `${q.file}: ${q.question.slice(0, 100)}`)).toEqual([])
  })
})
