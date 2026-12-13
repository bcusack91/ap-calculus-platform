import { describe, it, expect, beforeAll } from 'vitest'
import { renderRichText } from '@/lib/render-rich-text'
import { preloadKatex } from '@/lib/katex-lazy'

/**
 * Guards for markdown emphasis in renderRichText.
 *
 * The renderer had no bold step, so every `**Explanation:**` / `**Figure 1.**`
 * printed its asterisks literally (954 of 1,034 strings on the MCAT
 * full-length/CARS exam). Emphasis now runs after tables/newlines and before
 * KaTeX; these tests pin the three ways that can go wrong — corrupting a math
 * span, emitting tags across a table cell or line boundary, and italicizing
 * arithmetic.
 */
describe('renderRichText emphasis', () => {
  beforeAll(async () => {
    // renderKatexSync is a no-op until KaTeX has been loaded.
    await preloadKatex()
  })

  it('renders **bold** as <strong> and leaves no asterisks', () => {
    const html = renderRichText('**Explanation:** the answer is B.')
    expect(html).toContain('<strong>Explanation:</strong>')
    expect(html).not.toContain('*')
  })

  it('renders *italic* as <em>', () => {
    expect(renderRichText('detects *Helicobacter pylori* in the stomach')).toContain(
      '<em>Helicobacter pylori</em>',
    )
  })

  it('bolds a span that wraps inline math, and the math still renders', () => {
    const html = renderRichText('**Answer: $x^2$**')
    expect(html).toContain('<strong>')
    expect(html).toContain('katex')
    expect(html).not.toContain('**')
  })

  it('never emits emphasis tags inside a math span', () => {
    const html = renderRichText('$a \\times b$ and $c \\times d$')
    expect(html).not.toContain('<strong>')
    expect(html).not.toContain('<em>')
    expect(html).toContain('katex')
  })

  it('leaves a lone asterisk inside math alone (critical values z*, t*)', () => {
    const html = renderRichText(
      'Use $z^* = 1.96$ for 95% confidence and $t^* = 2.05$ for a small sample.',
    )
    expect(html).not.toContain('<em>')
    // both spans compiled as math
    expect(html.match(/class="katex"/g)?.length).toBe(2)
  })

  it('does not italicize multiplication or compound assignment', () => {
    const arithmetic = renderRichText('x *= 2 makes x = 16, the same as x = x * 2')
    expect(arithmetic).not.toContain('<em>')
    expect(renderRichText('* first item\n* second item')).not.toContain('<em>')
  })

  it('bolds table cells without breaking the table markup', () => {
    const html = renderRichText(
      'Results:\n| Stage | **ATP** |\n| --- | --- |\n| **Glycolysis** | 2 |\n',
    )
    expect(html).toContain('<table')
    expect(html).toContain('<th><strong>ATP</strong></th>')
    expect(html).toContain('<td><strong>Glycolysis</strong></td>')
    // balanced tags: one <strong> per </strong>
    expect(html.match(/<strong>/g)?.length).toBe(html.match(/<\/strong>/g)?.length)
  })

  it('never lets a bold span cross a cell or line boundary', () => {
    // Unpaired `**` on either side of a cell/line break must stay literal
    // rather than emit a <strong> that swallows the markup between them.
    const cells = renderRichText('| **a | b** |\n| --- | --- |\n| 1 | 2 |\n')
    expect(cells).not.toContain('<strong>')
    const lines = renderRichText('**opening on this line\nand closing on the next**')
    expect(lines).not.toContain('<strong>')
  })

  it('still renders display math and markdown tables next to bold text', () => {
    const html = renderRichText('**Setup**\n$$E = mc^2$$\n| a | b |\n| --- | --- |\n| 1 | 2 |\n')
    expect(html).toContain('<strong>Setup</strong>')
    expect(html).toContain('katex-display')
    expect(html).toContain('<table')
  })

  it('bolds a span containing an inequality and math ("**$2 < t < 4$**")', () => {
    const html = renderRichText('**$2 < t < 4$**\n\nthe particle moves left there.')
    expect(html).toContain('<strong>')
    expect(html).not.toContain('**')
    expect(html).toContain('katex')
  })

  it('bolds absolute-value math when there is no table to protect', () => {
    const html = renderRichText('**$3\\ln|x| + C$**\n\nThe absolute value is needed for $x < 0$.')
    expect(html).toContain('<strong>')
    expect(html).not.toContain('**')
  })

  it('unescapes a CommonMark-escaped currency dollar in prose', () => {
    // Authored as `\\$40,000` in source; the content gate requires the escape,
    // and the renderer used to print the backslash on screen.
    const html = renderRichText('most earn between \\$40,000 and \\$80,000 a year')
    expect(html).not.toContain('\\$')
    expect(html).toContain('$40,000')
    expect(html).toContain('$80,000')
  })

  it('still renders an escaped dollar INSIDE math as KaTeX', () => {
    const html = renderRichText('If $5$ items cost $\\$12$, how much do $9$ items cost?')
    expect(html.match(/class="katex"/g)?.length).toBe(3)
    // The hidden MathML annotation keeps the TeX source (`\$12`); the visible
    // text must not show the backslash.
    expect(html.replace(/<annotation[^>]*>[\s\S]*?<\/annotation>/g, '')).not.toContain('\\$')
  })

  it('keeps currency prose literal (existing guard) alongside bold', () => {
    const html = renderRichText('**Cost:** the ticket is $5 and the program is $10.')
    expect(html).toContain('<strong>Cost:</strong>')
    expect(html).toContain('$5')
    expect(html).toContain('$10')
  })
})

describe('nested emphasis', () => {
  it('renders italic nested inside bold, as authored citations do', () => {
    const out = renderRichText('**Du Bois, *The Souls of Black Folk* (1903), excerpt:**')
    expect(out).toBe('<strong>Du Bois, <em>The Souls of Black Folk</em> (1903), excerpt:</strong>')
  })

  it('still renders plain bold and plain italic side by side', () => {
    expect(renderRichText('**bold** and *italic*')).toBe('<strong>bold</strong> and <em>italic</em>')
  })

  it('renders a triple-asterisk run as bold italic', () => {
    expect(renderRichText('***Tarikh al-Sudan***')).toBe('<strong><em>Tarikh al-Sudan</em></strong>')
  })

  it('renders bold that ends with an italic title', () => {
    expect(renderRichText('**2013 *Shelby County v. Holder***')).toBe('<strong>2013 <em>Shelby County v. Holder</em></strong>')
  })

  it('renders bold that starts with an italic title', () => {
    expect(renderRichText('***Souls* of Black Folk (1903)**')).toBe('<strong><em>Souls</em> of Black Folk (1903)</strong>')
  })

  it('keeps a stray asterisk pair literal when nothing pairs cleanly', () => {
    expect(renderRichText('rate ** unknown and 2 * 3 * 4')).toBe('rate ** unknown and 2 * 3 * 4')
  })

  it('bolds a title inside a table cell', () => {
    const out = renderRichText('| Event | Note |\n|---|---|\n| **2019 *1619 Project* (Hannah-Jones)** | Reframes founding. |')
    expect(out).toContain('<td><strong>2019 <em>1619 Project</em> (Hannah-Jones)</strong></td>')
  })
})

describe('escaped dollars', () => {
  const text = (html: string) => html.replace(/<annotation[^>]*>.*?<\/annotation>/g, '').replace(/<[^>]+>/g, '')

  it('never opens a math span at an escaped \\$ in prose', () => {
    // Found by the SAT audit (2026-09-25): the inline regex could START at the
    // `$` of `\$`, so the whole sentence between two prices was typeset.
    const html = renderRichText('A gym charges a fee of \\$25 plus \\$15 for each month.')
    expect(html).not.toContain('katex')
    expect(text(html)).toBe('A gym charges a fee of $25 plus $15 for each month.')
  })

  it('still renders an escaped dollar inside a real math span', () => {
    const html = renderRichText('Tickets cost $\\$20$ each, or $3x + 2$ in total.')
    expect(text(html)).not.toContain('\\')
    expect(text(html)).toContain('each, or')
  })
})

describe('currency prose vs math starting with a number', () => {
  const text = (html: string) => html.replace(/<annotation[^>]*>.*?<\/annotation>/g, '').replace(/<[^>]+>/g, '')

  it('renders a math span whose only letters are variables', () => {
    for (const src of ['What is $4x - y$?', 'Solve for $38 - x$.', 'Simplify $7 + i$.', 'Data: $11, b, 18, d, 34$.']) {
      expect(text(renderRichText(src))).not.toContain('$')
    }
  })

  it('still leaves real currency prose literal', () => {
    expect(text(renderRichText('Prices were $5 to $10 each.'))).toBe('Prices were $5 to $10 each.')
    expect(text(renderRichText('It cost $55. The next one cost $70.'))).toBe('It cost $55. The next one cost $70.')
  })
})

describe('renderRichText multi-line display math', () => {
  beforeAll(async () => {
    await preloadKatex()
  })

  // Newlines become <br> before the $$ step; a multi-line block used to reach
  // KaTeX with "<br>" inside and print "< br >" beside every row.
  it('does not leak <br> into a multi-line $$ block', () => {
    const html = renderRichText('**Solution:**\n\n$$\\begin{array}{r}\n25 \\\\\n5\\overline{)127}\n\\end{array}$$\n\n**Answer:** 25')
    expect(html).not.toContain('katex-error')
    expect(html).not.toMatch(/&lt;br|<mi>b<\/mi><mi>r<\/mi>/)
    expect(html).toContain('katex-display')
    expect(html).toContain('<strong>Answer:</strong>')
  })
})

describe('renderRichText all-currency paragraphs', () => {
  beforeAll(async () => {
    await preloadKatex()
  })

  it('shows prose money literally', () => {
    const html = renderRichText('To calculate tax on $50: $50 × 0.08 = $4.00 tax')
    expect(html).toBe('To calculate tax on $50: $50 × 0.08 = $4.00 tax')
  })
})

describe('renderRichText prose that looks like a tag', () => {
  beforeAll(async () => {
    await preloadKatex()
  })

  // The output is set as innerHTML: an unescaped "<Integer>" became an empty
  // element and the type vanished, so two AP CSA answer choices read the same.
  it('keeps Java generics visible', () => {
    expect(renderRichText('ArrayList<Integer> list = new ArrayList<>();')).toBe(
      'ArrayList&lt;Integer> list = new ArrayList<>();',
    )
    expect(renderRichText('ArrayList<int> nums')).toBe('ArrayList&lt;int> nums')
    expect(renderRichText('List<Object> xs')).toBe('List&lt;Object> xs')
  })

  it('keeps a comparison glued to a letter visible', () => {
    expect(renderRichText('Memory: Q<K need more products')).toBe('Memory: Q&lt;K need more products')
  })

  it('leaves real markup and math alone', () => {
    expect(renderRichText('H<sub>2</sub>O and <details><summary><b>Show</b></summary>x</details>')).toBe(
      'H<sub>2</sub>O and <details><summary><b>Show</b></summary>x</details>',
    )
    expect(renderRichText('**bold** and *it*')).toBe('<strong>bold</strong> and <em>it</em>')
    const math = renderRichText('when $x<y$ holds')
    expect(math).toContain('class="katex"')
    expect(math).not.toContain('&lt;span')
  })
})

describe('renderRichText escaped dollar inside display math', () => {
  beforeAll(async () => {
    await preloadKatex()
  })

  // KaTeX output holds literal `$` (the glyph and the annotation source); the
  // inline step used to pair those and typeset the HTML itself as math.
  it('renders a unit-price card cleanly', () => {
    const html = renderRichText(
      '**Store A:**\n$$\\frac{\\$4.50}{6} = \\$0.75 \\text{ per apple}$$\n\nCompare: $\\$0.70 < \\$0.75$',
    )
    expect(html).not.toContain('katex-error')
    expect(html).not.toContain('&lt;span')
    expect(html).not.toContain('mathnormal">mi<')
    expect(html.match(/class="katex"/g)?.length).toBe(2)
  })
})
