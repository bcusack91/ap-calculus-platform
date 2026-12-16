import { describe, expect, it } from 'vitest'
import { contentSlidesFrom, pollsInsideUnits, questionEnd, type Slide } from '@/lib/slide-deck'

const PROSE = { maxChars: 520, maxBlocks: 4, maxSlides: 50, maxPolls: 8 }
const bodies = (md: string) => contentSlidesFrom(md, 'T', PROSE).map((s) => s.blocks)

describe('lesson sections on slides', () => {
  it('shows a worked question whole, and its solution on the next slide', () => {
    const slides = bodies(`### Worked example

> Before the first snowfall of the [year the park's rangers] close the upper road.

Which choice is correct?

- NO CHANGE
- year, the park's rangers
- year, the park's rangers,
- year the park's rangers,

**Step 1.** Find the main clause.

**Step 2.** The answer is **year, the park's rangers**.`)
    expect(slides).toHaveLength(2)
    expect(slides[0]).toHaveLength(6)
    expect(slides[0].at(-1)).toBe("- year the park's rangers,")
    expect(slides[1][0]).toMatch(/^\*\*Step 1/)
  })

  it('prints quoted text without its ">" marks, one block per quoted paragraph', () => {
    const [first] = bodies('### The method\n\n> One line\n> and its wrap.\n>\n> NO CHANGE / let / will let / has let\n\nAfter.')
    expect(first).toEqual(['One line and its wrap.', 'NO CHANGE / let / will let / has let', 'After.'])
  })

  it('gives every numbered step its own line', () => {
    const [first] = bodies('### Evaluate\n\n1. Swap the letters.\n2. Solve\nfor $y$.\n3. Check.')
    expect(first).toEqual(['1. Swap the letters.', '2. Solve for $y$.', '3. Check.'])
  })

  it('keeps a line ending in a colon with its list, and a last short line with its section', () => {
    const slides = bodies(`### Commas

First sentence.

Second sentence.

Third sentence.

Extra information comes in two forms:

- a clause
- a phrase

One comma is enough at the end.`)
    for (const s of slides) expect(s.at(-1)).not.toMatch(/:$/)
    expect(slides.at(-1)!.length).toBeGreaterThan(1)
  })

  it('leaves a section without such faults where the block budget cuts it', () => {
    const p = (n: number) => `Paragraph ${n} ${'word '.repeat(28).trim()}.`
    expect(bodies(`### Plain\n\n${[1, 2, 3, 4, 5, 6].map(p).join('\n\n')}`).map((b) => b.length)).toEqual([3, 3])
  })

  it('does not take an ordinary list for answer choices', () => {
    expect(questionEnd('Pronouns', ['Four kinds:', '- a', '- b', '- c', '- d'], new Set())).toBe(-1)
  })
})

describe('pollsInsideUnits', () => {
  const c = (title: string): Slide => ({ kind: 'content', title, blocks: ['x'] })
  const poll: Slide = { kind: 'poll', question: 'q', options: ['a', 'b'], correctIndex: 0, explanation: '' }
  it('allows a poll between two sections that share a heading, not inside one', () => {
    expect(pollsInsideUnits([c('Acids (cont.)'), poll, c('Acids')])).toEqual([])
    expect(pollsInsideUnits([c('Acids'), poll, c('Acids (cont.)')])).toEqual([1])
  })
})
