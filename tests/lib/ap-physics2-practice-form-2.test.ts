/**
 * AP Physics 2 practice exam, form 2 (May 2027 format). Guards what scripts/check-ap-practice-form.ts
 * checks in full: registration, section shape, CED unit bands, 10/12/10/8 FRQ rubrics, figures,
 * answer-length balance and student-facing text rules.
 */
import { describe, expect, it } from 'vitest'
import type { MCQItem, SAQItem } from '@/components/FullLengthPracticeExam'
import { apPracticeForm, apPracticeFormList } from '@/lib/ap-practice-exams'
import { config as form1 } from '@/data/ap-physics2-practice/config'
import { config as form2 } from '@/data/ap-physics2-practice/form-2/config'

const mcqs = form2.sections[0].items as MCQItem[]
const frqs = form2.sections[1].items as SAQItem[]

describe('AP Physics 2 form 2', () => {
  it('is registered as form 2 of ap-physics2', async () => {
    expect(apPracticeFormList('ap-physics2')).toEqual([{ form: 1, label: 'Form 1' }, { form: 2, label: 'Form 2' }])
    const f = apPracticeForm('ap-physics2', 2)
    expect(f?.contentKey).toBe('exam-2')
    expect(await f!.load()).toBe(form2)
  })

  it('matches the May 2027 exam shape', () => {
    expect(form2.sections.map((s) => [s.id, s.items.length, s.timeLimitMinutes, s.weight])).toEqual([
      ['mcq', 42, 85, 50],
      ['frq', 4, 95, 50],
    ])
    expect(form2.totalTimeMinutes).toBe(180)
    for (const q of mcqs) {
      expect(q.options).toHaveLength(4)
      expect(q.correctAnswer).toBeGreaterThanOrEqual(0)
      expect(q.correctAnswer).toBeLessThan(4)
      expect(q.optionExplanations).toHaveLength(4)
    }
  })

  it('keeps every CED unit inside its band (units 9-11: 6-8 items, 12-15: 5-7)', () => {
    const bands: Record<string, [number, number]> = {
      'unit-2-thermodynamics': [6, 8],
      'unit-3-electric-forces-fields-potential': [6, 8],
      'unit-4-dc-circuits': [6, 8],
      'unit-5-magnetism-induction': [5, 7],
      'unit-6-optics-waves': [5, 7],
      'unit-1-waves-sound': [5, 7],
      'unit-7-modern-physics': [5, 7],
    }
    const counts = new Map<string, number>()
    for (const q of mcqs) counts.set(q.topic, (counts.get(q.topic) ?? 0) + 1)
    expect([...counts.keys()].sort()).toEqual(Object.keys(bands).sort())
    for (const [unit, [lo, hi]] of Object.entries(bands)) {
      expect(counts.get(unit), unit).toBeGreaterThanOrEqual(lo)
      expect(counts.get(unit), unit).toBeLessThanOrEqual(hi)
    }
  })

  it('is at least 40% stimulus-based, with figures attached as inline SVG', () => {
    expect(mcqs.filter((q) => q.stimulus).length / mcqs.length).toBeGreaterThanOrEqual(0.4)
    const withFigure = mcqs.filter((q) => q.figureHtml)
    expect(withFigure.length).toBeGreaterThan(0)
    for (const q of withFigure) expect(q.figureHtml).toMatch(/^<svg [^>]*role="img" aria-label="/)
  })

  it('keeps the key from standing out by length', () => {
    let longest = 0
    let shortest = 0
    for (const q of mcqs) {
      const k = q.options[q.correctAnswer].length
      const others = q.options.filter((_, i) => i !== q.correctAnswer).map((o) => o.length)
      if (others.every((l) => k > l)) longest++
      if (others.every((l) => k < l)) shortest++
    }
    for (const n of [longest, shortest]) {
      expect(n / mcqs.length).toBeGreaterThanOrEqual(0.18)
      expect(n / mcqs.length).toBeLessThanOrEqual(0.32)
    }
  })

  it('has one FRQ of each type at 10/12/10/8 points, with sample responses', () => {
    expect(frqs.map((f) => f.parts.reduce((n, p) => n + (p.rubric as unknown[]).length, 0))).toEqual([10, 12, 10, 8])
    expect(frqs.map((f) => (f.prompt ?? '').match(/FRQ \d: ([^(]+)\(/)?.[1].trim())).toEqual([
      'Mathematical Routines',
      'Translation Between Representations',
      'Experimental Design and Analysis',
      'Qualitative/Quantitative Translation',
    ])
    for (const f of frqs) expect(f.sampleResponse?.length).toBeGreaterThan(200)
  })

  it('shares no stem with form 1 and has no em dashes', () => {
    const stems1 = new Set((form1.sections[0].items as MCQItem[]).map((q) => q.question))
    for (const q of mcqs) expect(stems1.has(q.question)).toBe(false)
    expect(JSON.stringify(form2.sections)).not.toContain('—')
  })
})
