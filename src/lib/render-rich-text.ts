import { visibleLength } from '@/lib/question-text'
import { renderKatexSync } from '@/lib/katex-lazy'
import { protectTableMathPipes } from '@/lib/table-math-pipes'
import { escapeAllCurrencyParagraphs } from '@/lib/escape-currency-math'

/** An emphasis tag this renderer injected in step 1. */
const EMPHASIS_TAG = /<\/?(?:strong|em)>/

/**
 * Markup steps 2–3 injected (a table or a line break). A `$…$` span that
 * contains one of these is a bare currency `$` pairing with a real math `$`
 * further down the text ("revenue (in $1000s) … | Interval $h$ |"): feeding it
 * to KaTeX escapes the `<table>` opening tags into visible text and the table
 * never renders. Inline math never crosses a line or a cell boundary, so leave
 * such a span literal; display math may hold line breaks but never table tags.
 */
const INLINE_MARKUP = /<br>|<\/?(?:table|thead|tbody|tr|th|td)\b/
const TABLE_MARKUP = /<\/?(?:table|thead|tbody|tr|th|td)\b/

/** A markdown table's `| --- | --- |` separator line. */
const TABLE_SEPARATOR = /^\s*\|?\s*[-:]+[-:|  ]+\s*$/m

/**
 * Convert markdown pipe-table syntax to HTML <table>.
 * Handles tables embedded in longer text (table can be preceded/followed by text).
 */
function renderMarkdownTables(text: string): string {
  // Split by newlines, find table blocks, convert them
  const lines = text.split('\n')
  const result: string[] = []
  let i = 0

  while (i < lines.length) {
    // Check if this line starts a table (contains | and the next line is a separator)
    if (
      lines[i].includes('|') &&
      i + 1 < lines.length &&
      /^\s*\|?\s*[-:]+[-:|  ]+\s*$/.test(lines[i + 1])
    ) {
      // Found a table - collect all table rows
      const tableLines: string[] = []
      const headerLine = lines[i]
      tableLines.push(headerLine)
      i++ // skip header
      i++ // skip separator line

      while (i < lines.length && lines[i].includes('|') && lines[i].trim() !== '') {
        tableLines.push(lines[i])
        i++
      }

      // Convert to HTML table
      const headerCells = parsePipeCells(tableLines[0])
      // The wrapper scrolls a wide table sideways instead of clipping it on
      // a phone (a span, since stems can render inside headings and buttons).
      let html = '<span class="inline-table-wrap"><table class="inline-table"><thead><tr>'
      for (const cell of headerCells) {
        html += `<th>${cell}</th>`
      }
      html += '</tr></thead><tbody>'

      for (let r = 1; r < tableLines.length; r++) {
        const cells = parsePipeCells(tableLines[r])
        html += '<tr>'
        for (const cell of cells) {
          html += `<td>${cell}</td>`
        }
        html += '</tr>'
      }
      html += '</tbody></table></span>'
      result.push(html)
    } else {
      result.push(lines[i])
      i++
    }
  }

  return result.join('\n')
}

function parsePipeCells(line: string): string[] {
  // Remove leading/trailing pipes and split
  let trimmed = line.trim()
  if (trimmed.startsWith('|')) trimmed = trimmed.slice(1)
  if (trimmed.endsWith('|')) trimmed = trimmed.slice(0, -1)
  return trimmed.split('|').map(c => c.trim())
}

/**
 * Render text with both markdown tables and LaTeX math.
 * Converts markdown tables to HTML, then processes $...$ and $$...$$ as KaTeX.
 */
/**
 * Reduce inline LaTeX/markdown to readable plain text for short previews and
 * excerpts (card snippets, list summaries) where rendering full KaTeX would be
 * heavy or awkward. NOT a substitute for renderRichText in the main UI.
 */
export function plainTextPreview(text: string): string {
  return text
    .replace(/\$\$([\s\S]+?)\$\$/g, '$1')
    // Inline math: only unwrap when the span actually looks like LaTeX/math.
    // A naive $...$ strip mangles currency pairs ("$5 to $10" -> "5 to 10"), so
    // require a math indicator (a LaTeX command, sub/superscript, brace, or '=')
    // or a short symbol token with no spaces; otherwise leave the literal text.
    .replace(/\$([^$\n]+?)\$/g, (m, inner) =>
      /[\\^_{}=]/.test(inner) || (!/\s/.test(inner) && inner.length <= 8) ? inner : m,
    )
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\\mathrm\{([^}]*)\}/g, '$1')
    .replace(/\\times/g, '×')
    .replace(/\\cdot/g, '·')
    .replace(/\\(?:rightarrow|to|longrightarrow)\b/g, '→')
    .replace(/\\(?:rightleftharpoons|leftrightarrow)\b/g, '⇌')
    .replace(/\\pm\b/g, '±')
    .replace(/\\leq\b/g, '≤')
    .replace(/\\geq\b/g, '≥')
    .replace(/\\Delta\b/g, 'Δ')
    .replace(/\\alpha\b/g, 'α')
    .replace(/\\beta\b/g, 'β')
    .replace(/\\mu\b/g, 'μ')
    .replace(/\\pi\b/g, 'π')
    .replace(/\^\{([^}]*)\}/g, '^$1') // superscripts keep a caret marker
    .replace(/_\{([^}]*)\}/g, '$1') // subscripts inline (CH_{3} -> CH3)
    .replace(/([A-Za-z])_(\d)/g, '$1$2') // numeric subscripts (CH_3 -> CH3); leave snake_case/prose underscores
    .replace(/\\[,;: ]/g, ' ') // LaTeX spacing commands
    .replace(/\\[a-zA-Z]+\b/g, '') // drop any remaining commands
    .replace(/[{}]/g, '')
    .replace(/[#*]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Heuristic: does a `$…$` span look like a currency/prose run rather than math?
 * Word problems write amounts like "$2 and a notebook costs $5", whose bare
 * dollar signs the inline-math regex wrongly pairs — rendering the prose between
 * them as italic math and eating the $ signs. Treat a span as currency (leave it
 * literal) when it starts with a number, contains no LaTeX command, and has a
 * word after the number (a space, then a word of two or more letters). Real math
 * (`$3x+2=11$`, `$5x$`, `$3 \text{m}$`) fails this test and still renders.
 */
function looksLikeCurrencyProse(span: string): boolean {
  // Starts with a number and has no math structure (no LaTeX command, no = ^ _ { } < >).
  if (!/^[\d.,]/.test(span) || /[\\=^_{}<>]/.test(span)) return false
  // Currency/prose when EITHER:
  //  (a) there's a word after the number — "$5 to $10", "$2 and a notebook" — or
  //  (b) it's a bare numeric run ENDING with a comma — the "$3, $7, and $12"
  //      list case, whose captured span sits between one amount and the next
  //      `$`, so it always terminates at a comma (e.g. "3, ").
  // A complete numeric LIST ending in a digit — "$6, 17, 25, 6, 6, 9$" from
  // mode/median data-set questions — is genuine math and must render (that
  // shape can't come from currency pairing, whose spans stop at the comma
  // before the next amount). Real math like $3x+2=11$, $5x$, $100$ renders too.
  //
  // "A word" means two or more letters (hyphenated words count whole). A lone
  // letter after a space is a VARIABLE — `$4x - y$`, `$38 - x$`, `$5 + i$`,
  // `$11, b, 18, d, 34$` — and treating it as prose printed those spans with
  // their raw dollar signs (found by the SAT audit, 2026-09-25: ~270 math
  // spans site-wide). Capitalised words count too ("$55. The price…").
  const hasWord = (span.match(/\s[a-z]+(?:-[a-z]+)*/gi) ?? []).some((w) => w.trim().length >= 2)
  return hasWord || (/^[\d.,\s]+$/.test(span) && /,\s*$/.test(span))
}

/**
 * Markdown emphasis → HTML, for the inline subset authored content actually
 * uses: `**bold**` and `*italic*`. Without this every `**Explanation:**` and
 * `**Figure 1.**` printed its asterisks literally — 462 of the 1,386 strings
 * each MCAT full-length form hands this renderer.
 *
 * Runs FIRST, on the raw markdown — before any tag exists — and before KaTeX,
 * so `**Answer: $x$**` bolds the whole span and no rule ever touches KaTeX's
 * own HTML. The content classes are what keep it safe:
 *
 *  - neither may contain a newline, so a span can never cross a line break and
 *    interleave with the `<br>` markup the later steps generate. When the text
 *    holds a pipe table, `|` is excluded too, so a span cannot straddle a cell
 *    boundary; elsewhere `|` is allowed, since absolute-value bold
 *    (`**$\ln|x| + C$**`) is far more common in this content than stray pipes.
 *  - bold allows `$` and `<`, so `**$2 < t < 4$**` bolds and still renders as
 *    math.
 *  - italic excludes `$`, so a lone `*` inside a math span (`z^*`, `t^*` — 171
 *    authored strings) can never pair with another asterisk across the math
 *    delimiters and swallow the text between them.
 *  - italic delimiters follow CommonMark flanking: the opener may not sit
 *    after a word character nor before whitespace, the closer may not sit
 *    after whitespace nor before a word character. That leaves multiplication
 *    (`x = x * 2`), compound assignment (`x *= 2`), critical values (`z*`) and
 *    `* ` bullet lines literal, which is what they should be.
 */
function renderEmphasis(text: string, inTable: boolean): string {
  if (!text.includes('*')) return text
  const bold = inTable ? /\*\*([^*\n|]+?)\*\*/g : /\*\*([^*\n]+?)\*\*/g
  const italic = inTable
    ? /(?<![\w*])\*(?!\s)([^*$\n|]+?)(?<!\s)\*(?![\w*])/g
    : /(?<![\w*])\*(?!\s)([^*$\n]+?)(?<!\s)\*(?![\w*])/g
  // Italic FIRST: authored citations nest it inside bold — `**Du Bois, *The
  // Souls of Black Folk* (1903)**` — and bold's content class excludes `*`, so
  // bold-first left the outer pair literal around a rendered <em>. Converting
  // the inner italic to a tag (no asterisks) lets the outer bold match. The
  // italic pattern cannot consume `**bold**` itself: its opener may not be
  // followed by `*` and its content may not contain one.
  // Runs of three asterisks are bold+italic in CommonMark, and citations put
  // the italic at either edge of a bold span — `***Tarikh al-Sudan***`,
  // `**2013 *Shelby County v. Holder***`, `***Souls* of Black Folk**`. The
  // flanking rule above cannot pair an italic closer that is immediately
  // followed by `*`, so resolve these three shapes first, innermost tag out.
  const cell = inTable ? '[^*\\n|]' : '[^*\\n]'
  const triple = new RegExp(`\\*\\*\\*(${cell}+?)\\*\\*\\*`, 'g')
  const boldEndingItalic = new RegExp(`\\*\\*(${cell}+?)\\*(${cell}+?)\\*\\*\\*`, 'g')
  const boldStartingItalic = new RegExp(`\\*\\*\\*(${cell}+?)\\*(${cell}+?)\\*\\*`, 'g')
  return text
    .replace(triple, '<strong><em>$1</em></strong>')
    .replace(boldEndingItalic, '<strong>$1<em>$2</em></strong>')
    .replace(boldStartingItalic, '<strong><em>$1</em>$2</strong>')
    .replace(italic, '<em>$1</em>')
    .replace(bold, '<strong>$1</strong>')
}

/**
 * Did the emphasis survive KaTeX intact? Every tag opened must still be closed,
 * and none may have been swallowed into a math span — KaTeX escapes what it
 * cannot parse, so a `&lt;strong&gt;` in the output means the tag became
 * visible text.
 */
function emphasisIntact(html: string): boolean {
  return (
    (html.match(/<strong>/g) || []).length === (html.match(/<\/strong>/g) || []).length &&
    (html.match(/<em>/g) || []).length === (html.match(/<\/em>/g) || []).length &&
    !/&lt;\/?(?:strong|em)&gt;/.test(html)
  )
}

/** Inline math this short (as shown, not as typed) never wraps. */
const SHORT_MATH = 14

const INLINE_MATH = /(?<!\\)\$((?:[^$\\]|\\.)+)\$/g

/**
 * Step 4b: inline `$…$` spans. A span that is really currency/prose, or that
 * swallowed an emphasis tag or table/line-break markup, is NOT math and stays
 * literal — but only its OPENING `$` is skipped; scanning resumes right after
 * it, so the closing `$` can still open the real math span that follows.
 * (A regex `replace` that returned the match consumed both dollars, so
 * "(in $1000s) … | $h$ | $0.05$ |" left every later span paired wrong.)
 */
function renderInlineMath(text: string, stash: (html: string) => string): string {
  let out = ''
  let i = 0
  while (i < text.length) {
    INLINE_MATH.lastIndex = i
    const m = INLINE_MATH.exec(text)
    if (!m) {
      out += text.slice(i)
      break
    }
    const latex = m[1]
    // Leave currency/prose ("$2 and a notebook costs $5") literal — not math.
    // A span that swallowed an emphasis tag is a bare currency `$` pairing with
    // a real one ("**\$10 million**" … "so $\$1$M"), not math: feeding it to
    // KaTeX would escape the tag into visible `&lt;strong&gt;` text.
    if (looksLikeCurrencyProse(latex) || EMPHASIS_TAG.test(latex) || INLINE_MARKUP.test(latex)) {
      out += text.slice(i, m.index + 1)
      i = m.index + 1
      continue
    }
    let rendered: string
    try {
      const html = renderKatexSync(latex.trim(), { displayMode: false })
      // KaTeX may break a line after `=`; a short "x = 1" should stay in one piece.
      rendered = stash(visibleLength(latex) <= SHORT_MATH ? `<span class="whitespace-nowrap">${html}</span>` : html)
    }
    catch { rendered = latex }
    out += text.slice(i, m.index) + rendered
    i = m.index + m[0].length
  }
  return out
}

/**
 * Code: a fenced block (```java … ```) becomes a <pre> that keeps its
 * indentation, and `inline code` becomes <code>. Before this every AP CSA and
 * CSP stem ran its program together in the sentence font with the indentation
 * gone. Lifted out first, so nothing inside code is read as a table, emphasis
 * or math, and put back last. Spans, not <div>s: stems render in headings and
 * options in buttons.
 */
const CODE_FENCE = /\n*```[A-Za-z]*[ \t]*\n([\s\S]*?)\n?[ \t]*```[ \t]*\n*/g
const INLINE_CODE = /`([^`\n]+)`/g
const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export function renderRichText(text: string): string {
  if (!text.includes('`')) return renderWithoutCode(text)
  const code: string[] = []
  const park = (html: string) => `\uE002${code.push(html) - 1}\uE003`
  const parked = text
    .replace(CODE_FENCE, (_, body: string) => park(`<span class="rich-code-block"><code>${escapeHtml(body)}</code></span>`))
    .replace(INLINE_CODE, (_, body: string) => park(`<code class="rich-code">${escapeHtml(body)}</code>`))
  return renderWithoutCode(parked).replace(/\uE002(\d+)\uE003/g, (_, i: string) => code[Number(i)])
}

function renderWithoutCode(text: string): string {
  const html = renderPipeline(text, true)
  // Safety net: in a handful of authored strings a bare currency `$` pairs with
  // a real math `$`, and the span between them swallows an emphasis tag into
  // the KaTeX input ("→ **\$14,450**" after "$1000 at 8%"). Rather than emit
  // half a tag, fall back to the pre-emphasis rendering for that string — it
  // shows literal asterisks, exactly as it did before bold support existed.
  return emphasisIntact(html) ? html : renderPipeline(text, false)
}

function renderPipeline(text: string, emphasis: boolean): string {
  // Step 0: a bare `|` inside table-cell math ($|x|$, $\ln|x| + C$) would be
  // taken as a cell boundary in step 2; rewrite it to `\vert` first.
  text = protectTableMathPipes(text)

  // Step 0a: a paragraph whose every `$` is followed by a digit is all money
  // (see escapeAllCurrencyParagraphs); escape it so no amount pairs as math.
  // Step 5 turns the escapes back into plain dollar signs.
  text = escapeAllCurrencyParagraphs(text)

  // Step 0b: multi-line display math. Step 3 turns every newline into `<br>`,
  // and the `$$…$$` step runs after it, so a block written over several lines
  // (`$$\begin{array}…\\` newline `…\end{array}$$`) reached KaTeX with `<br>`
  // inside and printed "< br >" down the left of every row. A newline inside
  // TeX is plain whitespace (rows break on `\\`), so fold it to a space here.
  text = text.replace(/(?<!\\)\$\$((?:[^$\\]|\\.)+)\$\$/g, (match, latex: string) =>
    latex.includes('\n') ? `$$${latex.replace(/[ \t]*\n[ \t]*/g, ' ')}$$` : match,
  )

  // Step 1: Markdown emphasis (bold/italic) — on raw text, before any markup
  let result = emphasis ? renderEmphasis(text, TABLE_SEPARATOR.test(text)) : text

  // Step 2: Convert markdown tables to HTML
  result = renderMarkdownTables(result)

  // Step 3: Convert newlines to <br> for non-table content
  result = result.replace(/\n/g, '<br>')

  // Step 4: Render LaTeX
  // Each rendered span is parked behind a placeholder until the end. KaTeX
  // output holds literal `$` characters (the glyph for `\$`, and the source
  // TeX in its MathML annotation), so `$$\frac{\$4.50}{6}$$` left dollars in
  // the HTML that the inline step then paired and typeset as math, printing
  // a wall of escaped markup on the grade 6 unit-price cards. Parked, the
  // later steps never see KaTeX's HTML at all.
  const rendered: string[] = []
  const stash = (html: string) => `\uE000${rendered.push(html) - 1}\uE001`
  // An escaped `\$` is currency, never an opening delimiter: without the
  // lookbehind, "fee of \$25 plus \$15 a month" opened a math span at the first
  // `\$` and typeset the whole sentence as KaTeX.
  result = result.replace(/(?<!\\)\$\$((?:[^$\\]|\\.)+)\$\$/g, (match, latex) => {
    if (EMPHASIS_TAG.test(latex) || TABLE_MARKUP.test(latex)) return match
    try { return stash(renderKatexSync(latex.trim(), { displayMode: true })) }
    catch { return latex }
  })
  result = renderInlineMath(result, stash)

  // Step 5: honor the CommonMark `\$` escape, the way remark does on the
  // ReactMarkdown surfaces. Authors escape prose currency (`\$40,000`) because
  // the content gate requires it — bare pairs are treated as math delimiters
  // elsewhere — and without this step the backslash printed on screen
  // ("between \$40,000 and \$80,000"). Runs AFTER the math steps, so every
  // remaining `\$` is outside a math span by construction.
  result = result.replace(/\\\$/g, '$')

  // Step 6: the result is set as innerHTML, so prose that merely looks like a
  // tag became one and vanished: Java generics (`ArrayList<Integer> list`
  // showed as "ArrayList list" in AP CSA, making two answer choices
  // identical) and comparisons glued to letters ("Q<K"). Escape any `<` whose
  // tag name is not real markup. Math is still parked, so every remaining `<`
  // is either a tag (ours or authored HTML) or prose.
  result = escapeNonMarkupTags(result)

  // Step 7: put the rendered math back.
  return result.replace(/\uE000(\d+)\uE001/g, (_, i: string) => rendered[Number(i)])
}

/**
 * Element names that may legitimately appear in rendered rich text: the tags
 * this renderer and KaTeX emit (HTML, MathML, SVG) plus the HTML authors write
 * by hand. Matched case-sensitively and lowercase-first, so a capitalised name
 * (`<Integer>`, `<String>`, `<Object>`) is always prose even when it spells a
 * real element.
 */
const MARKUP_TAG =
  /^(?:a|abbr|annotation|b|big|blockquote|br|caption|center|circle|cite|code|col|colgroup|dd|defs|del|details|div|dl|dt|ellipse|em|figcaption|figure|font|g|h[1-6]|hr|i|iframe|img|ins|kbd|li|line|linearGradient|maction|marker|mask|mark|math|menclose|merror|mglyph|mlabeledtr|mmultiscripts|mprescripts|none|mfrac|mi|mn|mo|mover|mpadded|mphantom|mroot|mrow|ms|msqrt|mspace|mstyle|msub|msubsup|msup|mtable|mtd|mtext|mtr|munder|munderover|ol|p|path|pattern|polygon|polyline|pre|q|radialGradient|rect|s|samp|semantics|small|span|stop|strike|strong|sub|summary|sup|svg|symbol|table|tbody|td|text|tfoot|th|thead|title|tr|tspan|tt|u|ul|use|var|clipPath|foreignObject)$/

function escapeNonMarkupTags(html: string): string {
  if (!html.includes('<')) return html
  return html.replace(/<(\/?)([A-Za-z][\w-]*)/g, (match, slash: string, name: string) =>
    MARKUP_TAG.test(name) ? match : `&lt;${slash}${name}`,
  )
}
