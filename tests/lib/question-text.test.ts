import { describe, expect, it } from 'vitest'
import { splitPassage, visibleLength } from '@/lib/question-text'

describe('visibleLength', () => {
  it('counts what the reader sees, not the LaTeX source', () => {
    expect(visibleLength('$\\dfrac{1}{2}$')).toBe(2)
    expect(visibleLength('plain words')).toBe(11)
    expect(visibleLength('$\\displaystyle\\lim_{x \\to 3} f(x)$')).toBeLessThan(16)
  })
})

describe('splitPassage', () => {
  it('splits the passage from the question at the last blank line', () => {
    expect(splitPassage('A passage.\n\nMore of it.\n\nThe question?')).toEqual({ passage: 'A passage.\n\nMore of it.', stem: 'The question?' })
    expect(splitPassage('Just a question?')).toEqual({ passage: null, stem: 'Just a question?' })
  })
  it('never cuts a program in half at a blank line inside it', () => {
    const code = '```java\nint a = 1;\n\nint b = 2;\n```'
    expect(splitPassage(`What prints?\n\n${code}`)).toEqual({ passage: null, stem: `What prints?\n\n${code}` })
    expect(splitPassage(`Consider:\n\n${code}\n\nWhat prints?`)).toEqual({ passage: `Consider:\n\n${code}`, stem: 'What prints?' })
  })
  it('keeps a table that ends the stem with its question', () => {
    const t = 'Use the table.\n\n| a | b |\n|---|---|\n| 1 | 2 |'
    expect(splitPassage(t)).toEqual({ passage: null, stem: t })
  })
})
