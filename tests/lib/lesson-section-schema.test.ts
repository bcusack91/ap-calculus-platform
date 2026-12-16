/**
 * Every section of every interactive lesson file validates against ONE schema
 * (src/lib/lesson-section-schema.ts), and the renderer has a branch for every
 * section type in use. This is the test that would have caught site review
 * A1 (AP Physics C's `type: 'mcq'` rendered "Unknown section type") and A12
 * (hint2/hint3 and Format D's per-question `hint` never shown).
 */
import { describe, it, expect } from 'vitest'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import path from 'node:path'
import {
  LESSON_SECTION_TYPES,
  MCQ_SECTION_TYPES,
  inputRevealAfter,
  isCheckSectionType,
  normalizeDropdownExercise,
  normalizeInputExercise,
  normalizeMcqSection,
  progressiveHints,
  sectionProblems,
} from '@/lib/lesson-section-schema'

const ROOT = path.resolve(__dirname, '../../src/data/interactive-lessons')
const NOT_LESSONS = /(^|\/)(registry[^/]*|server-loader|beyond-exam|seo-content-loader)\.ts$/

function lessonFiles(dir: string): string[] {
  const out: string[] = []
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name)
    if (statSync(full).isDirectory()) out.push(...lessonFiles(full))
    else if (name.endsWith('.ts') && !name.endsWith('.d.ts') && !NOT_LESSONS.test(path.relative(ROOT, full))) out.push(full)
  }
  return out.sort()
}

/** Lesson data objects ({ sections: [...] }) exported by a module, at any shallow depth. */
function lessonsIn(mod: Record<string, unknown>): { sections: unknown[] }[] {
  const found = new Set<{ sections: unknown[] }>()
  const walk = (v: unknown, depth: number) => {
    if (!v || typeof v !== 'object' || depth > 3) return
    if (Array.isArray((v as { sections?: unknown }).sections)) {
      found.add(v as { sections: unknown[] })
      return
    }
    if (Array.isArray(v)) v.forEach((x) => walk(x, depth + 1))
    else if (depth < 2) Object.values(v).forEach((x) => walk(x, depth + 1))
  }
  Object.values(mod).forEach((v) => walk(v, 0))
  return [...found]
}

describe('every interactive lesson section matches the schema', () => {
  it(
    'validates all sections of all lesson files, and every type has a renderer',
    async () => {
      const files = lessonFiles(ROOT)
      expect(files.length).toBeGreaterThan(5000)
      const problems: string[] = []
      const noLesson: string[] = []
      const typesSeen = new Set<string>()
      let sectionCount = 0
      // Imported in batches (5,000+ files; one at a time takes minutes).
      const modules = new Map<string, Record<string, unknown>>()
      for (let i = 0; i < files.length; i += 64) {
        const batch = files.slice(i, i + 64)
        const loaded = await Promise.all(batch.map((f) => import(f) as Promise<Record<string, unknown>>))
        batch.forEach((f, j) => modules.set(f, loaded[j]))
      }
      for (const file of files) {
        const lessons = lessonsIn(modules.get(file)!)
        // Helper modules (shared figures, constants) carry no sections; a file
        // that mentions `sections` but exports none is a broken lesson.
        if (lessons.length === 0 && /\bsections\s*:/.test(readFileSync(file, 'utf8'))) noLesson.push(path.relative(ROOT, file))
        for (const lesson of lessons) {
          const ids = lesson.sections.map((s) => (s as { id?: string })?.id).filter(Boolean)
          // Saved progress is keyed by section id: a repeat marks both done.
          if (new Set(ids).size !== ids.length) problems.push(`${path.relative(ROOT, file)}: two sections share an id`)
          for (const section of lesson.sections) {
            sectionCount++
            typesSeen.add(String((section as { type?: unknown })?.type))
            for (const p of sectionProblems(section)) {
              problems.push(`${path.relative(ROOT, file)}#${(section as { id?: string })?.id ?? '?'}: ${p}`)
            }
          }
        }
      }
      expect(noLesson, 'files with no { sections } export').toEqual([])
      expect(sectionCount).toBeGreaterThan(40_000)
      expect(problems.slice(0, 50), `${problems.length} malformed sections`).toEqual([])
      for (const t of typesSeen) expect(LESSON_SECTION_TYPES as readonly string[], `type '${t}' has no schema/renderer`).toContain(t)
      // The Physics C shape is in the data and must count as a check.
      expect(typesSeen.has('mcq')).toBe(true)
      expect(isCheckSectionType('mcq')).toBe(true)
    },
    600_000,
  )

  it('the renderer has a branch for every section type (no "Unknown section type")', () => {
    const src = readFileSync(path.resolve(__dirname, '../../src/components/InteractiveLessonRenderer.tsx'), 'utf8')
    const start = src.indexOf('function SectionRenderer(')
    const end = src.indexOf('Unknown section type', start)
    expect(start).toBeGreaterThan(0)
    expect(end).toBeGreaterThan(start)
    const body = src.slice(start, end)
    // The three MCQ shapes share one normalized branch.
    expect(body).toContain('isMcqSectionType(section.type)')
    for (const t of LESSON_SECTION_TYPES) {
      if ((MCQ_SECTION_TYPES as readonly string[]).includes(t)) continue
      expect(body, `SectionRenderer has no branch for '${t}'`).toContain(`section.type === '${t}'`)
    }
    // Completion gating and celebrations read the shared check list.
    expect(src).toContain('isCheckSectionType(currentSection.type)')
  })
})

describe('normalizers', () => {
  it('turns the three MCQ shapes into one', () => {
    const q = { question: 'Q?', options: ['a', 'b', 'c'], correctAnswer: 2, explanation: 'because' }
    const fromMcq = normalizeMcqSection({ id: 'x', type: 'mcq', ...q })
    const fromQuiz = normalizeMcqSection({ id: 'y', type: 'quiz', ...q })
    const fromMc = normalizeMcqSection({ id: 'z', type: 'multiple-choice', content: 'Lead-in', exercise: { questions: [q] } })
    const expected = { question: 'Q?', options: ['a', 'b', 'c'], correctIndex: 2, explanation: 'because' }
    expect(fromMcq).toEqual({ content: '', questions: [expected] })
    expect(fromQuiz).toEqual({ content: '', questions: [expected] })
    expect(fromMc).toEqual({ content: 'Lead-in', questions: [expected] })
    expect(normalizeMcqSection({ id: 't', type: 'text', content: 'hi' })).toBeNull()
    // Early lessons wrote the stem as `text`.
    expect(normalizeMcqSection({ type: 'multiple-choice', content: '', exercise: { questions: [{ text: 'T?', options: ['a', 'b'], correctAnswer: 0, explanation: '' }] } })?.questions[0].question).toBe('T?')
  })

  it('shows every hint of a one-box exercise progressively (A12)', () => {
    const ex = normalizeInputExercise({ boxes: 1, correctAnswers: ['5'], hint1: 'h1', hint2: 'h2', hint3: 'h3' })!
    expect(ex.hintMode).toBe('progressive')
    expect(progressiveHints(ex.hints, 1)).toEqual(['h1'])
    expect(progressiveHints(ex.hints, 2)).toEqual(['h1', 'h2'])
    expect(progressiveHints(ex.hints, 9)).toEqual(['h1', 'h2', 'h3'])
    expect(inputRevealAfter(ex)).toBe(4)
  })

  it('keeps one-hint-per-box on multi-box exercises, and goes progressive when the counts differ', () => {
    expect(normalizeInputExercise({ boxes: 3, correctAnswers: ['1', '2', '3'], hint1: 'a', hint2: 'b', hint3: 'c' })!.hintMode).toBe('per-box')
    expect(normalizeInputExercise({ boxes: 2, correctAnswers: ['1', '2'], hint1: 'a', hint2: 'b', hint3: 'c' })!.hintMode).toBe('progressive')
    const four = normalizeInputExercise({ boxes: 1, correctAnswers: ['1'], hint1: 'a', hint2: 'b', hint3: 'c', hint4: 'd' })!
    expect(inputRevealAfter(four)).toBe(5)
  })

  it("carries Format D's per-question hint, prompt alias and alternates", () => {
    const ex = normalizeInputExercise({
      questions: [
        { prompt: 'Who wrote it?', answer: 'Madison', acceptableAnswers: ['James Madison'], hint: 'Father of the Constitution' },
        { question: 'Year?', correctAnswer: '1787' },
      ],
    })!
    expect(ex.format).toBe('D')
    expect(ex.boxes[0]).toMatchObject({ label: 'Who wrote it?', answer: 'Madison', accepted: ['Madison', 'James Madison'], hint: 'Father of the Constitution' })
    expect(ex.boxes[1]).toMatchObject({ label: 'Year?', answer: '1787' })
  })

  it('reads Format C hints from a hints array', () => {
    const ex = normalizeInputExercise({ question: 'Name it', correctAnswer: 'x', acceptableAnswers: ['y'], hints: ['first', 'second'], explanation: 'e' })!
    expect(ex.format).toBe('C')
    expect(ex.boxes).toHaveLength(1)
    expect(ex.boxes[0].accepted).toEqual(['x', 'y'])
    expect(ex.hints).toEqual(['first', 'second'])
  })

  it('resolves every dropdown answer shape, including a numeric per-dropdown correctAnswer', () => {
    const norm = normalizeDropdownExercise({
      dropdowns: [
        { label: 'A', options: ['p', 'q'], correctAnswer: 1 },
        { label: 'B', options: ['r', 's'], correctIndex: 0 },
        { label: 'C', options: ['t', 'u'], correctAnswers: ['u'] },
        'Pick one → [v|w]',
      ],
    })!
    expect(norm.dropdowns.map((d) => d.answer)).toEqual(['q', 'r', 'u', ''])
    expect(norm.dropdowns[3]).toMatchObject({ label: 'Pick one', options: ['v', 'w'] })
    const top = normalizeDropdownExercise({ dropdowns: ['X → [v|w]'], correctAnswers: ['w'] })!
    expect(top.dropdowns[0].answer).toBe('w')
  })

  it('reports malformed sections', () => {
    expect(sectionProblems({ id: 'a', type: 'mcqq', question: 'q', options: ['a', 'b'], correctAnswer: 0, explanation: '' })).not.toEqual([])
    expect(sectionProblems({ id: 'a', type: 'mcq', question: 'q', options: ['a', 'b'], correctAnswer: 5, explanation: '' })[0]).toMatch(/outside the 2 options/)
    expect(sectionProblems({ id: 'a', type: 'dropdown-select', content: '', exercise: { dropdowns: [{ label: 'x', options: ['a', 'b'] }], correctAnswers: ['c'] } })[0]).toMatch(/not one of its options/)
    expect(sectionProblems({ id: 'a', type: 'input-boxes', content: '', exercise: { boxes: 1, correctAnswers: ['1'], hint5: 'x' } })[0]).toMatch(/hint5/)
    expect(sectionProblems({ id: 'a', type: 'text', content: 'ok', solutionParts: [{ label: '(a)', content: 'x = 2' }] })).toEqual([])
  })
})
