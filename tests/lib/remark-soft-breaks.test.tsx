import { describe, it, expect } from 'vitest'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import ReactMarkdown from 'react-markdown'
import remarkMath from 'remark-math'
import remarkGfm from 'remark-gfm'
import rehypeKatex from 'rehype-katex'
import { remarkSoftBreaks } from '@/lib/remark-soft-breaks'

const render = (text: string) =>
  renderToStaticMarkup(
    <ReactMarkdown remarkPlugins={[remarkMath, remarkGfm, remarkSoftBreaks]} rehypePlugins={[rehypeKatex]}>
      {text}
    </ReactMarkdown>,
  )

describe('remarkSoftBreaks', () => {
  it('keeps one-statement-per-line solutions on separate lines', () => {
    const html = render('Step 2: Count decimal places\n0.4 has 1 decimal place\n3 has 0 decimal places')
    expect(html.match(/<br\/?>/g)).toHaveLength(2)
    expect(html).toContain('0.4 has 1 decimal place')
  })

  it('breaks inside list items and around bold or math, without touching the math', () => {
    const html = render('- **Rule:** add the tops\n  then keep $x = 2$\n  as written')
    expect(html.match(/<br\/?>/g)).toHaveLength(2)
    expect(html).toContain('class="katex"')
  })

  it('leaves code blocks, tables and paragraph breaks alone', () => {
    const html = render('```\n  3.4\n+ 2.5\n```\n\n| a | b |\n|---|---|\n| 1 | 2 |\n\nOne.\n\nTwo.')
    expect(html).not.toMatch(/<br\/?>/)
    expect(html).toContain('<table>')
    expect(html).toContain('  3.4\n+ 2.5')
  })
})
