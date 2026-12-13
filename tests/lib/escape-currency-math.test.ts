import { describe, it, expect } from 'vitest'
import { escapeCurrencyMath } from '@/lib/escape-currency-math'

describe('escapeCurrencyMath', () => {
  it('returns input unchanged when there is no dollar sign', () => {
    const s = 'No money here, just text and **bold**.'
    expect(escapeCurrencyMath(s)).toBe(s)
  })

  it('escapes two currency amounts that would collide as inline math', () => {
    const input = 'You pay $5 to play and win $10 if you guess right.'
    const out = escapeCurrencyMath(input)
    expect(out).toBe('You pay \\$5 to play and win \\$10 if you guess right.')
  })

  it('escapes currency amounts in a sentence with prose words between', () => {
    const input = 'The shirt costs $20 but the discounted price is $14 today.'
    const out = escapeCurrencyMath(input)
    expect(out).toBe(
      'The shirt costs \\$20 but the discounted price is \\$14 today.',
    )
  })

  it('leaves real inline math untouched (variables / equations)', () => {
    for (const s of [
      'The slope-intercept form is $y = mx + b$ here.',
      'Distance is $d = rt$ where r is rate.',
      'We expand $a^2 + 2ab + b^2 = (a + b)^2$.',
      'The triangle $ABC$ is isosceles.',
    ]) {
      expect(escapeCurrencyMath(s)).toBe(s)
    }
  })

  it('leaves math that starts with a digit untouched', () => {
    for (const s of [
      'Compute $2 \\times 3 = 6$ first.',
      'Note $5 \\cdot 4 = 20$ exactly.',
      'The factor pair $36 = 2^2 \\times 3^2$ is prime factorization.',
    ]) {
      expect(escapeCurrencyMath(s)).toBe(s)
    }
  })

  it('leaves unit spans like $3 cm$ untouched (no money word)', () => {
    const s = 'The length is $3 cm$ and the mass is $5 kg$.'
    expect(escapeCurrencyMath(s)).toBe(s)
  })

  it('leaves display math ($$...$$) untouched', () => {
    const s = 'Here: $$\\int_0^1 x\\,dx = \\frac{1}{2}$$ done.'
    expect(escapeCurrencyMath(s)).toBe(s)
  })

  it('does not touch dollar signs inside inline code', () => {
    const s = 'Run `echo $5` and then `cat $10`.'
    expect(escapeCurrencyMath(s)).toBe(s)
  })

  it('does not touch dollar signs inside fenced code blocks', () => {
    const s = 'Text\n```\nprice = $5 and total $10\n```\nmore text'
    expect(escapeCurrencyMath(s)).toBe(s)
  })

  it('does not double-escape an already escaped currency sign', () => {
    const s = 'You pay \\$5 to play and win \\$10.'
    expect(escapeCurrencyMath(s)).toBe(s)
  })

  it('handles currency inside a markdown table cell', () => {
    const input = '| Item | Price |\n|---|---|\n| Pen and ink | $2 worth and $3 |'
    const out = escapeCurrencyMath(input)
    expect(out).toContain('\\$2 worth and \\$3')
  })

  it('does not alter a lone unpaired currency amount', () => {
    // A single $ has no partner to collide with; remark-math leaves it literal.
    const s = 'The total was $20 yesterday.'
    expect(escapeCurrencyMath(s)).toBe(s)
  })

  it('preserves mixed real math and currency on the same line', () => {
    const input =
      'Since $2 \\times 3 = 6$, the bundle of $5 per box and $7 per case applies.'
    const out = escapeCurrencyMath(input)
    // Real math preserved, both currency amounts escaped.
    expect(out).toBe(
      'Since $2 \\times 3 = 6$, the bundle of \\$5 per box and \\$7 per case applies.',
    )
  })
})

describe('normalizeDisplayMathFences (via escapeCurrencyMath)', () => {
  // remark-math drops whatever follows an opening `$$` on its line (it is the
  // fence's meta string) and only closes on a bare `$$` line.
  it('moves content off an opening and a closing fence', () => {
    const input = '**Solution:**\n\n$$\\begin{array}{r}\n25 \\\\\n5\\overline{)127}\n\\end{array}$$\n\n**Answer:** 25'
    expect(escapeCurrencyMath(input)).toBe(
      '**Solution:**\n\n$$\n\\begin{array}{r}\n25 \\\\\n5\\overline{)127}\n\\end{array}\n$$\n\n**Answer:** 25',
    )
  })

  it('keeps list indentation on both split lines', () => {
    expect(escapeCurrencyMath('- step\n   $$x = 1\n   + 2$$')).toBe('- step\n   $$\n   x = 1\n   + 2\n   $$')
  })

  it('leaves single-line display math and bare fences alone', () => {
    for (const s of [
      '$$\\frac{1}{2}$$',
      'Text\n\n$$x^2 + 1$$\n\nMore',
      '$$\n\\frac{a}{b}\n$$',
      'Area $$A = \\pi r^2$$ and more text',
    ]) {
      expect(escapeCurrencyMath(s)).toBe(s)
    }
  })

  it('does not touch fenced code blocks', () => {
    const s = '```\n$$\\begin{align}\nx\n\\end{align}$$\n```'
    expect(escapeCurrencyMath(s)).toBe(s)
  })

  it('renders the Grade 4 long-division card without a KaTeX error', async () => {
    const React = (await import('react')).default
    const { renderToStaticMarkup } = await import('react-dom/server')
    const ReactMarkdown = (await import('react-markdown')).default
    const remarkMath = (await import('remark-math')).default
    const rehypeKatex = (await import('rehype-katex')).default
    const card = '**Solution:**\n\n$$\\begin{array}{r}\n25\\text{ R }2 \\\\\n5\\overline{)127} \\\\\n\\underline{-10}\\phantom{0} \\\\\n27 \\\\\n\\underline{-25} \\\\\n2\n\\end{array}$$\n\n**Answer:** 25 R 2'
    const html = renderToStaticMarkup(
      React.createElement(ReactMarkdown, { remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }, escapeCurrencyMath(card)),
    )
    expect(html).not.toContain('katex-error')
    expect(html).toContain('katex-display')
    expect(html).toContain('<strong>Answer:</strong>')
  })
})

describe('escaped dollar inside inline math', () => {
  // remark-math closes a span at `\$`; KaTeX would have accepted it.
  it('respells \\$ inside a math span and leaves prose \\$ alone', () => {
    expect(escapeCurrencyMath('Price: $P = \\$40$ per unit, fee \\$5.')).toBe(
      'Price: $P = \\text{\\textdollar}40$ per unit, fee \\$5.',
    )
    expect(escapeCurrencyMath('$\\boxed{\\$500}$')).toBe('$\\boxed{\\text{\\textdollar}500}$')
  })

  it('leaves escaped currency between two math spans alone', () => {
    const s = 'If $x = 2$ it costs \\$4, and $y = 3$.'
    expect(escapeCurrencyMath(s)).toBe(s)
  })
})

describe('currency pairing across a line break', () => {
  it('escapes a lone amount that would pair with the next line', () => {
    expect(escapeCurrencyMath('Week 1: $8\nWeek 2: $13 (increased by $5)')).toBe(
      'Week 1: \\$8\nWeek 2: \\$13 (increased by \\$5)',
    )
  })

  it('escapes an amount whose span would close on an escaped dollar', () => {
    expect(escapeCurrencyMath('Total $40 \\$ more')).toBe('Total \\$40 \\$ more')
  })

  it('keeps the real math that follows', () => {
    expect(escapeCurrencyMath('It cost $5\nthen $x$ more')).toBe('It cost \\$5\nthen $x$ more')
  })

  it('keeps inline math that wraps a line', () => {
    const s = 'Solve $2x +\n3 = 7$ now.'
    expect(escapeCurrencyMath(s)).toBe(s)
  })

  it('never pairs across a blank line or into display math', () => {
    for (const s of ['Price $5\n\nLater $6', 'Cost $5\n$$x = 1$$']) {
      expect(escapeCurrencyMath(s)).toBe(s)
    }
  })
})

describe('all-currency paragraphs', () => {
  it('escapes every dollar when each one is followed by a digit', () => {
    expect(escapeCurrencyMath('To calculate tax on $50: $50 × 0.08 = $4.00 tax')).toBe(
      'To calculate tax on \\$50: \\$50 × 0.08 = \\$4.00 tax',
    )
  })

  it('leaves a paragraph with real math alone', () => {
    for (const s of ['Area is $5x$ square units, about $5', 'Compute $2 + 3$ now', 'Pay $5.\n\n$$x$$']) {
      expect(escapeCurrencyMath(s)).toBe(s)
    }
  })
})
