import { describe, expect, it } from 'vitest'
import {
  defaultFiles,
  hitKey,
  loadBaseline,
  newHits,
  scanFiles,
  scanSource,
} from '../../scripts/lint/letter-reference-lint'

const item = (fields: string) => `export const qs = [{ ${fields} }]\n`

describe('letter-reference lint: detector', () => {
  it('flags letter composites and "of the above" options', () => {
    const hits = scanSource(
      'src/data/exit-quizzes/x.ts',
      item(`question: 'Impulse equals:', options: ['Force × time', 'Change in momentum', 'Both A and B', 'None of the above'], correctAnswer: 2, explanation: 'J = Δp.'`),
    )
    expect(hits.map((h) => h.text)).toEqual(['Both A and B', 'None of the above'])
    expect(hits.every((h) => h.kind === 'composite-option')).toBe(true)
  })

  it('flags explanations that name an option by letter or position', () => {
    const src = [
      item(`question: 'q1', options: ['1', '2', '3', '4'], correctAnswer: 1, explanation: 'Choice A forgets the square.'`),
      item(`question: 'q2', options: ['1', '2', '3', '4'], correctAnswer: 1, explanation: 'So the key is 2. (C) drops a sign.'`),
      item(`question: 'q3', options: ['1', '2', '3', '4'], correctAnswer: 1, explanation: 'The first option inverts the ratio.'`),
    ].join('')
    expect(scanSource('src/data/competitive-questions/x.ts', src).map((h) => h.text)).toEqual([
      'Choice A',
      '. (C)',
      'first option',
    ])
  })

  it('ignores letters that are content, not positions', () => {
    const src = [
      // base abbreviations, probability notation, math spans
      item(`question: 'Purines?', options: ['a', 'b', 'c', 'd'], correctAnswer: 0, explanation: 'Adenine (A) and guanine (G) are purines; $P(A)$ is unrelated.'`),
      // the stem labels its own A and B
      item(`question: 'Event A and event B are independent. Which holds?', options: ['P(A and B) = P(A)P(B)', 'A and B', 'x', 'y'], correctAnswer: 0, explanation: 'For independent events A and B, multiply.'`),
      // printed strings in code
      item(`question: 'What prints?\\nSystem.out.print("A");\\nSystem.out.print("B");', options: ['A only', 'B only', 'A and B', 'Neither'], correctAnswer: 2, explanation: 'Both lines run.'`),
      // "a second choice" means another one
      item(`question: 'Guessing', options: ['25%', '33%', '50%', '67%'], correctAnswer: 1, explanation: 'Ruling out a second choice would raise it to 50%.'`),
    ].join('')
    expect(scanSource('src/data/exit-quizzes/x.ts', src)).toEqual([])
  })

  it('allowlists surfaces that keep authored order', () => {
    const src = item(`question: 'q', options: ['a', 'b', 'Both A and B', 'c'], correctAnswer: 2, explanation: 'Choice A is wrong.'`)
    // MCAT passages / full-lengths / part passages render in authored order.
    expect(scanSource('src/data/mcat/passages/x.ts', src)).toEqual([])
    // Figure-panel items (ASVAB Assembling Objects) never shuffle.
    const fig = item(`question: 'Which figure?', options: ['Figure 1', 'Figure 2', 'Figure 3', 'Figure 4'], correctAnswer: 2, explanation: 'Choice C fits.'`)
    expect(scanSource('src/data/asvab-practice/x.ts', fig)).toEqual([])
  })

  it('catches options passed positionally to a helper', () => {
    const src = `const qs = [q('Which is a vector?', ['speed', 'mass', 'velocity', 'All of the above'], 2, 'Velocity has direction.')]\n`
    expect(scanSource('src/data/exit-quizzes/x.ts', src).map((h) => h.text)).toEqual(['All of the above'])
  })
})

describe('letter-reference lint: repo', () => {
  it(
    'finds no letter references beyond the known baseline in shuffled banks, pools and forms',
    () => {
      const files = defaultFiles()
      expect(files.length).toBeGreaterThan(500)
      const fresh = newHits(scanFiles(files), loadBaseline())
      const report = fresh.map((h) => `${h.file}:${h.line} [${h.kind}] ${h.text}`)
      // Name options by their content: options shuffle on every surface these files feed.
      expect(report).toEqual([])
    },
    120_000,
  )

  it('baseline keys are well formed', () => {
    for (const k of Object.keys(loadBaseline())) expect(k).toMatch(/^src\/data\/.+::(composite-option|explanation-letter)::.+/)
    expect(hitKey({ file: 'src/data/a.ts', line: 1, kind: 'composite-option', text: 'Both A and B' })).toBe(
      'src/data/a.ts::composite-option::Both A and B',
    )
  })
})
