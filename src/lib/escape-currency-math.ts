/**
 * escape-currency-math
 *
 * remark-math (used by the interactive-lesson renderers via ReactMarkdown)
 * treats every unescaped `$` as an inline-math delimiter. When prose contains
 * two currency amounts on the same line — e.g. "You pay $5 to play and win $10" —
 * the two dollar signs pair up and remark-math swallows the text between them
 * ("5 to play and win ") as a math span, mangling the sentence.
 *
 * This helper finds ONLY those currency-prose collisions and escapes the
 * offending `$` delimiters to `\$` (a CommonMark character escape, which
 * renders as a literal dollar sign). It is deliberately conservative: a span
 * is treated as currency-prose only when it starts with a digit, contains
 * whitespace, and — after stripping LaTeX commands/`\text{}` — contains an
 * unambiguous English money/prose word. Real math (`$x^2$`, `$d = rt$`,
 * `$2 \times 3$`, unit spans like `$3 cm$`), display math (`$$...$$`), and
 * code spans are never touched.
 */

// Unambiguous prose words that signal a dollar amount is followed by sentence
// text rather than math. Deliberately excludes math-overlapping words such as
// "times", "plus", "minus", "total", "a", "in", "of", "on".
const STOP_WORDS = new Set([
  'to', 'per', 'and', 'for', 'the', 'with', 'from', 'last', 'year', 'years',
  'week', 'weeks', 'day', 'days', 'each', 'more', 'than', 'price', 'prices',
  'worth', 'spent', 'spend', 'spends', 'paid', 'pay', 'pays', 'buy', 'buys',
  'sells', 'sold', 'bought', 'rose', 'fell', 'hour', 'hours', 'month', 'months',
  'dollars', 'about', 'over', 'costs', 'saves', 'earned', 'earns', 'earn',
  'money', 'profit', 'revenue', 'wage', 'wages', 'salary', 'rent', 'tax',
  'taxes', 'income', 'budget', 'discount', 'sale', 'charged', 'charge',
  'interest', 'deposit', 'play', 'win', 'wins', 'claims', 'ticket', 'tickets',
  // Added after an adversarial false-negative sweep found ~33 real garbling lines
  // whose between-amount word was missing. All unambiguous money/prose words that
  // cannot stand as a variable/unit inside inline math (and `\text{cost}` etc. are
  // stripped before tokenizing, so common words like 'cost'/'total' stay safe).
  'fee', 'fees', 'total', 'cost', 'setup', 'subtotal', 'membership', 'spending',
  'increase', 'increased', 'bill', 'bills', 'item', 'items', 'withdraw', 'refund',
  'rebate', 'coupon', 'subscription', 'apiece', 'cheaper', 'extra', 'remaining', 'saved',
])

function stripLatex(s: string): string {
  return s
    .replace(/\\+text\s*\{[^}]*\}/g, ' ') // \text{ ... }
    .replace(/\\+[a-zA-Z]+/g, ' ') // \command (one or more backslashes)
    // Strip sub/superscript labels so a subscripted variable like `x_{day}` or
    // `E_{each}` never leaks "day"/"each" in as a prose word (would wrongly flag
    // genuine math as currency). Adversarially verified: fixes the subscript-label
    // false-positive class with zero currency regressions.
    .replace(/[_^]\s*\{[^}]*\}/g, ' ') // _{...} / ^{...} groups
    .replace(/[_^]\s*[A-Za-z0-9]+/g, ' ') // _x / ^2 / _day single-token sub/superscripts
    .replace(/[{}]/g, ' ') // stray braces
}

function isCurrencyProse(inner: string): boolean {
  if (!/^\s*\d/.test(inner)) return false // must start with a dollar amount
  if (!/\s/.test(inner)) return false // prose has whitespace; "$2x$" does not
  const tokens = stripLatex(inner).toLowerCase().match(/[a-z]{2,}/g) || []
  return tokens.some((t) => STOP_WORDS.has(t))
}

interface Dollar {
  pos: number
  escaped: boolean
}

function escapeLine(line: string): string {
  if (line.indexOf('$') === -1) return line

  // Mask inline-code regions so `$` inside backticks is ignored.
  const masked = new Array<boolean>(line.length).fill(false)
  const codeRe = /`[^`]*`/g
  let cm: RegExpExecArray | null
  while ((cm = codeRe.exec(line)) !== null) {
    for (let i = cm.index; i < cm.index + cm[0].length; i++) masked[i] = true
  }

  // Collect single-`$` delimiters outside code. Runs of `$$` (display math)
  // are skipped entirely.
  const dollars: Dollar[] = []
  let i = 0
  while (i < line.length) {
    if (line[i] === '$' && !masked[i]) {
      let j = i
      while (j < line.length && line[j] === '$') j++
      if (j - i === 1) {
        dollars.push({ pos: i, escaped: i > 0 && line[i - 1] === '\\' })
      }
      i = j
    } else {
      i++
    }
  }

  // Pair consecutive unescaped delimiters the way remark-math would, and mark
  // the delimiters of any currency-prose span for escaping.
  const open = dollars.filter((d) => !d.escaped)
  const toEscape = new Set<number>()
  // `\$` INSIDE a math span (`$P = \$40$`) is valid KaTeX, but remark-math
  // does not honor the escape: the escaped dollar closes the span, KaTeX gets
  // "P = \" and the line prints as a red error plus raw source (136 strings in
  // the economics, SAT/ACT and pre-algebra content). Spell it without a `$`.
  const dollarInMath = new Set<number>()
  for (let k = 0; k + 1 < open.length; k += 2) {
    const a = open[k]
    const b = open[k + 1]
    if (isCurrencyProse(line.slice(a.pos + 1, b.pos))) {
      toEscape.add(a.pos)
      toEscape.add(b.pos)
    } else {
      for (const d of dollars) if (d.escaped && d.pos > a.pos && d.pos < b.pos) dollarInMath.add(d.pos - 1)
    }
  }

  if (toEscape.size === 0 && dollarInMath.size === 0) return line

  let out = ''
  for (let p = 0; p < line.length; p++) {
    if (dollarInMath.has(p)) {
      out += '\\text{\\textdollar}'
      p++ // skip the `$` of the `\$` pair
      continue
    }
    if (toEscape.has(p)) out += '\\'
    out += line[p]
  }
  return out
}

/** A line that ends in an unescaped `$$` (a display-math closer). */
const ENDS_WITH_FENCE = /(?<!\\)\$\$[ \t]*$/

/**
 * Put multi-line display math's `$$` fences on lines of their own.
 *
 * remark-math parses a `$$` that starts a line like a code fence: everything
 * after it on that line is the fence's META string and is thrown away, and the
 * block only closes on a line holding nothing but `$$`. So the very common
 * authoring shape
 *
 *     $$\begin{align}
 *     ...
 *     \end{align}$$
 *
 * lost `\begin{align}`, never closed, and swallowed the rest of the string:
 * every long-division and column-multiplication solution in Grades 4-6 showed
 * up as red KaTeX source. Splitting the fences off fixes that shape without
 * touching anything else: a single-line `$$x$$` (text math to remark) and a
 * `$$` that already sits on its own line are left exactly as they were.
 */
export function normalizeDisplayMathFences(md: string): string {
  if (md.indexOf('$$') === -1) return md
  const lines = md.split('\n')
  const out: string[] = []
  let inBlock = false
  for (const line of lines) {
    const indent = line.match(/^[ \t]*/)![0]
    const body = line.slice(indent.length)
    if (!inBlock) {
      if (!body.startsWith('$$')) { out.push(line); continue }
      const rest = body.slice(2)
      if (rest.trim() === '') { inBlock = true; out.push(line); continue }
      // `$$...$$` on one line (possibly with more text after): not a fence.
      if (/(?<!\\)\$\$/.test(rest)) { out.push(line); continue }
      // Opening fence with content after it: move the content to its own line.
      out.push(indent + '$$', indent + rest)
      inBlock = true
      continue
    }
    // Inside a display block.
    if (body.trim() === '$$') { inBlock = false; out.push(line); continue }
    if (ENDS_WITH_FENCE.test(body)) {
      out.push(indent + body.replace(ENDS_WITH_FENCE, '').replace(/[ \t]+$/, ''))
      out.push(indent + '$$')
      inBlock = false
      continue
    }
    out.push(line)
  }
  return out.join('\n')
}

/**
 * Currency that pairs ACROSS a line break. remark-math lets inline math run
 * over a single newline inside a paragraph, and it closes an open span at the
 * next `$` even when that dollar is escaped (`\$`). So in
 *
 *     Week 1: $8
 *     Week 2: \$13 (increased by \$5)
 *
 * the lone `$8` opened a span that swallowed "8⏎Week 2: \" and died as a red
 * KaTeX error. escapeLine works one line at a time and cannot see this; this
 * pass replays remark's pairing over each paragraph and makes the opener
 * literal when the span is plainly money, i.e. it starts with an amount and
 * either ends on an escaped dollar or crosses the line break into prose.
 * Inline math that wraps a line (`$2x +⏎3$`) has no prose word and is kept.
 */
function escapeCrossLineCurrency(seg: string): string {
  if (seg.indexOf('$') === -1) return seg
  return seg
    .split(/(\n[ \t]*\n)/) // paragraphs: remark never pairs across a blank line
    .map((para, i) => (i % 2 === 1 ? para : escapeParagraphCurrency(para)))
    .join('')
}

/**
 * A paragraph in which EVERY bare single `$` is immediately followed by a
 * digit holds no math at all: a math span's closing `$` is followed by a
 * space, punctuation or the end of the text, never by a digit. Prose money
 * like "To calculate tax on $50: $50 × 0.08 = $4.00" (dozens of Pre-Algebra
 * and Grade 5-7 notes) has no prose word between the amounts for the
 * per-line rule to catch, so it paired into italic math with its dollar signs
 * gone. Escape every dollar in such a paragraph. Paragraphs with `$$` or
 * inline code are left to the finer rules.
 */
export function escapeAllCurrencyParagraphs(text: string): string {
  if (text.indexOf('$') === -1) return text
  return text
    .split(/(\n[ \t]*\n)/)
    .map((para, i) => {
      if (i % 2 === 1 || para.indexOf('$') === -1 || para.includes('$$') || para.includes('`')) return para
      const bare = [...para.matchAll(/(?<!\\)\$/g)]
      if (bare.length < 2) return para
      if (!bare.every((m) => /[0-9]/.test(para[m.index! + 1] ?? ''))) return para
      return para.replace(/(?<!\\)\$/g, '\\$')
    })
    .join('')
}

function escapeParagraphCurrency(para: string): string {
  let s = para
  for (let guard = 0; guard < 50; guard++) {
    const fix = findCurrencyOpener(s)
    if (fix === -1) return s
    s = s.slice(0, fix) + '\\' + s.slice(fix)
  }
  return s
}

/** Index of the first `$` remark would open as math that is really money, or -1. */
function findCurrencyOpener(s: string): number {
  let i = 0
  let open = -1
  while (i < s.length) {
    const c = s[i]
    if (c === '`' && open === -1) {
      const close = s.indexOf('`', i + 1)
      if (close === -1) return -1
      i = close + 1
      continue
    }
    if (c === '\\' && open === -1) { i += 2; continue } // escape outside math
    if (c !== '$') { i++; continue }
    let j = i
    while (j < s.length && s[j] === '$') j++
    const run = j - i
    if (run !== 1) {
      // `$$` runs: display math / double-dollar text math. Skip the whole
      // `$$…$$` span so its contents never pair with a single dollar.
      if (open === -1) {
        const close = s.indexOf('$$', j)
        i = close === -1 ? s.length : close + 2
      } else {
        i = j
      }
      continue
    }
    if (open === -1) { open = i; i++; continue }
    const inner = s.slice(open + 1, i)
    const escapedCloser = s[i - 1] === '\\'
    const crossesLine = inner.includes('\n')
    if (/^\s*\d/.test(inner) && (escapedCloser || (crossesLine && /[A-Za-z]{3,}/.test(stripLatex(inner))))) {
      return open
    }
    open = -1
    i++
  }
  return -1
}

/**
 * Escapes currency dollar signs that would otherwise collide as remark-math
 * inline-math delimiters, and puts multi-line display math's `$$` fences on
 * their own lines (see normalizeDisplayMathFences). Returns the input
 * unchanged when there is nothing to fix. Safe to call on any markdown string;
 * every ReactMarkdown + remark-math surface runs its text through here.
 */
export function escapeCurrencyMath(md: string): string {
  if (!md || md.indexOf('$') === -1) return md
  return md
    .split(/(```[\s\S]*?```)/) // leave fenced code blocks untouched
    .map((seg) =>
      seg.startsWith('```')
        ? seg
        : normalizeDisplayMathFences(
            escapeCrossLineCurrency(escapeAllCurrencyParagraphs(seg).split('\n').map(escapeLine).join('\n')),
          ),
    )
    .join('')
}
