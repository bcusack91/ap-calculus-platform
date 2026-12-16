// @vitest-environment jsdom
/** Pure helpers of the text-lesson engine v2 (src/lib/lesson-engine.ts) and the read-aloud text. */
import { describe, it, expect, beforeEach } from 'vitest'
import {
  MCQ_OPEN,
  answerMcq,
  clearSectionProgress,
  loadSectionProgress,
  mcqSettled,
  navStates,
  pickWarmupQuestions,
  prepareSectionForDisplay,
  renamePartCheckTitles,
  rereadTarget,
  resumeIndex,
  saveSectionProgress,
  sectionLabel,
  sectionMinutes,
  sectionProgressKey,
  stripPartOpener,
  tryFirstWorkedExamples,
} from '@/lib/lesson-engine'
import { speechTextFrom } from '@/lib/speech-text'

describe('display transforms', () => {
  it('drops the "# Topic" + "**Part N of M — subtitle**" opener and keeps the subtitle', () => {
    const r = stripPartOpener('# 👑 African Kingdoms\n\n**Part 2 of 7 — Geography, Gold and Salt**\n\nThe Sahel...')
    expect(r).toEqual({ content: 'The Sahel...', part: 2, of: 7, subtitle: 'Geography, Gold and Salt' })
    expect(stripPartOpener('## Intro\n**Part 1 of 7**\nBody')).toMatchObject({ content: 'Body', part: 1, of: 7, subtitle: undefined })
    expect(stripPartOpener('# A — B\n**Part 1 of 4 — X — Y**\nBody').subtitle).toBe('X: Y')
    // Anything else is left alone.
    expect(stripPartOpener('# Just a heading\n\nBody').content).toBe('# Just a heading\n\nBody')
    expect(stripPartOpener('Body first\n**Part 1 of 2**').part).toBeUndefined()
  })

  it('renames in-part "Exit Quiz" blocks to "Part check"', () => {
    expect(renamePartCheckTitles('**Exit Quiz** ✅\n\nAnswer these.')).toBe('**Part check** ✅\n\nAnswer these.')
    expect(renamePartCheckTitles('**Exit Quiz — Part 6** ✅')).toBe('**Part check: Part 6** ✅')
    expect(renamePartCheckTitles('**Final Exit Quiz — Titrations** ✅')).toBe('**Final part check: Titrations** ✅')
    expect(renamePartCheckTitles('### Exit Quiz')).toBe('### Part check')
    expect(renamePartCheckTitles('Exit Quiz — Sigma and Pi Bonds')).toBe('Part check: Sigma and Pi Bonds')
    // Mid-sentence mentions (the real exit quiz) are untouched.
    expect(renamePartCheckTitles('Pass the Exit Quiz at 80%.')).toBe('Pass the Exit Quiz at 80%.')
  })

  it('turns a <details> worked example try-first: question shown, solution collapsed', () => {
    const src = '<details>\n<summary><b>Example 1: Mean</b></summary>\n\n**Question:** What is it?\n\n**Solution:**\n1. Do it.\n</details>'
    const out = tryFirstWorkedExamples(src)
    expect(out).toContain('**Example 1: Mean**')
    expect(out.indexOf('**Question:** What is it?')).toBeLessThan(out.indexOf('<details class="lesson-solution">'))
    expect(out).toContain('<summary>Show solution</summary>')
    expect(out.indexOf('**Solution:**')).toBeGreaterThan(out.indexOf('<details class="lesson-solution">'))
    // No question/solution split: left as authored.
    const plain = '<details>\n<summary>More</summary>\n\nExtra notes\n</details>'
    expect(tryFirstWorkedExamples(plain)).toBe(plain)
  })

  it('prepareSectionForDisplay applies every transform and reports the opener', () => {
    const { section, opener } = prepareSectionForDisplay({ id: 's', type: 'text', content: '# T\n**Part 3 of 5 — Sub**\n**Exit Quiz** ✅' })
    expect(opener).toEqual({ part: 3, of: 5, subtitle: 'Sub' })
    expect(section.content).toBe('**Part check** ✅')
    const untouched = { id: 'u', type: 'text', content: 'Plain' }
    expect(prepareSectionForDisplay(untouched).section).toBe(untouched)
  })
})

describe('navigator', () => {
  const sections = [
    { id: 'a', type: 'text', content: '## Velocity\n\nWords here.' },
    { id: 'b', type: 'mcq', question: 'What is $v$?', options: ['x', 'y'], correctAnswer: 0, explanation: '' },
    { id: 'c', type: 'text', content: 'More words' },
    { id: 'd', type: 'multiple-choice', content: '**Exit Quiz** ✅', exercise: { questions: [{ question: 'q', options: ['a', 'b'], correctAnswer: 0, explanation: '' }] } },
  ]

  it('labels sections from titles, headings, bold lead-ins or the question', () => {
    expect(sectionLabel(sections[0], 0)).toBe('Velocity')
    expect(sectionLabel(sections[1], 1)).toBe('Check: What is v?')
    expect(sectionLabel(sections[2], 2)).toBe('More words')
    expect(sectionLabel(sections[3], 3)).toBe('Part check')
  })

  it('estimates minutes at 200 words a minute plus time per question', () => {
    const long = { id: 'l', type: 'text', content: Array(400).fill('word').join(' ') }
    expect(sectionMinutes(long)).toBeCloseTo(2, 5)
    expect(sectionMinutes(sections[1])).toBeGreaterThan(0.5)
  })

  it('locks sections past the first unfinished check and marks skipped reading', () => {
    expect(navStates(sections, new Set(), 0)).toEqual(['current', 'todo', 'locked', 'locked'])
    expect(navStates(sections, new Set([0, 1]), 2)).toEqual(['done', 'done', 'current', 'todo'])
    expect(navStates(sections, new Set([1]), 2)).toEqual(['skipped', 'done', 'current', 'todo'])
  })

  it('finds the reading to go back to', () => {
    expect(rereadTarget(sections, 1)).toBe(0)
    expect(rereadTarget(sections, 3)).toBe(2)
    expect(rereadTarget(sections, 0)).toBeNull()
  })
})

describe('check loop', () => {
  it('first miss: retry, no reveal; second miss: revealed', () => {
    const a = answerMcq(MCQ_OPEN, 1, 0)
    expect(a.status).toBe('retry')
    expect(mcqSettled(a)).toBe(false)
    expect(answerMcq(a, 1, 0)).toBe(a) // the crossed-out pick cannot be picked again
    const b = answerMcq(a, 2, 0)
    expect(b).toMatchObject({ status: 'revealed', firstTry: false, wrong: [1, 2] })
    expect(mcqSettled(b)).toBe(true)
  })

  it('right first time counts as first-try; right on the retry does not', () => {
    expect(answerMcq(MCQ_OPEN, 0, 0)).toMatchObject({ status: 'correct', firstTry: true })
    expect(answerMcq(answerMcq(MCQ_OPEN, 1, 0), 0, 0)).toMatchObject({ status: 'correct', firstTry: false })
  })
})

describe('warm-up', () => {
  const prev = [
    { id: '1', type: 'mcq', question: 'Q1?', options: ['a', 'b'], correctAnswer: 0, explanation: '' },
    { id: '2', type: 'quiz', question: 'Q2?', options: ['a', 'b'], correctAnswer: 1, explanation: '' },
    { id: '3', type: 'multiple-choice', content: '', exercise: { questions: [{ question: 'Q3?', options: ['a', 'b'], correctAnswer: 0, explanation: '' }, { question: 'Use the graph shown above.', options: ['a', 'b'], correctAnswer: 0, explanation: '' }] } },
    { id: '4', type: 'text', content: 'reading' },
  ]
  it('draws two of the previous part\'s own questions, stable per seed', () => {
    const a = pickWarmupQuestions(prev, 'topic:2:1')
    expect(a).toHaveLength(2)
    expect(pickWarmupQuestions(prev, 'topic:2:1')).toEqual(a)
    for (const q of a) expect(['Q1?', 'Q2?', 'Q3?']).toContain(q.question)
    expect(pickWarmupQuestions([prev[3]], 'x')).toEqual([])
  })
})

describe('section-level resume', () => {
  beforeEach(() => window.localStorage.clear())
  it('merges finished sections per topic, part and variant, and can be cleared', () => {
    const key = sectionProgressKey('topic', 2, 1, 'u1')
    saveSectionProgress(key, ['a'])
    saveSectionProgress(key, ['b'])
    expect(loadSectionProgress(key).sort()).toEqual(['a', 'b'])
    expect(loadSectionProgress(sectionProgressKey('topic', 1, 1, 'u1'))).toEqual([])
    // Another student on the same computer, and the same one signed out, start fresh.
    expect(loadSectionProgress(sectionProgressKey('topic', 2, 1, 'u2'))).toEqual([])
    expect(loadSectionProgress(sectionProgressKey('topic', 2, 1, null))).toEqual([])
    clearSectionProgress('topic', 'u2')
    expect(loadSectionProgress(key)).toHaveLength(2)
    clearSectionProgress('topic', 'u1')
    expect(loadSectionProgress(key)).toEqual([])
  })
  it('resumes at the first unfinished section', () => {
    expect(resumeIndex(5, new Set([0, 1, 3]))).toBe(2)
    expect(resumeIndex(3, new Set([0, 1, 2]))).toBe(0)
    expect(resumeIndex(3, new Set())).toBe(0)
  })
})

describe('read aloud', () => {
  it('reads formulas through latexToPlain instead of "math expression"', () => {
    const t = speechTextFrom('## Speed\n\nThe velocity is $v = \\frac{dx}{dt}$ and **energy** is $E = mc^2$.')
    expect(t).not.toMatch(/math expression/)
    expect(t).toContain('v = dx/dt')
    expect(t).toContain('E = mc²')
    expect(t).not.toMatch(/[#*$]/)
  })
})
