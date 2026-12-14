/**
 * AP Statistics practice exam, form 2 (May 2027 format). Guards the blueprint that
 * scripts/check-ap-practice-form.ts checks in full: registration, section shape, the revised
 * five-unit weights, 10-point FRQs, removed topics and student-facing text rules.
 */
import { describe, expect, it } from 'vitest'
import type { MCQItem, SAQItem } from '@/components/FullLengthPracticeExam'
import { apPracticeForm, apPracticeFormList } from '@/lib/ap-practice-exams'
import { config as form1 } from '@/data/ap-stats-practice/config'
import { config as form2 } from '@/data/ap-stats-practice/form-2/config'

const mcqs = form2.sections[0].items as MCQItem[]
const frqs = form2.sections[1].items as SAQItem[]
const allText = JSON.stringify(form2.sections) // aboutInfo names the removed topics on purpose

describe('AP Statistics form 2', () => {
  it('is registered as form 2 of ap-stats', async () => {
    expect(apPracticeFormList('ap-stats')).toEqual([{ form: 1, label: 'Form 1' }, { form: 2, label: 'Form 2' }])
    const f = apPracticeForm('ap-stats', 2)
    expect(f?.contentKey).toBe('exam-2')
    expect(await f!.load()).toBe(form2)
  })

  it('matches the May 2027 exam shape', () => {
    expect(form2.sections.map((s) => [s.id, s.items.length, s.timeLimitMinutes, s.weight])).toEqual([
      ['mcq', 42, 90, 50],
      ['frq', 4, 90, 50],
    ])
    expect(form2.totalTimeMinutes).toBe(180)
    for (const q of mcqs) {
      expect(q.type).toBe('mcq')
      expect(q.options).toHaveLength(4)
      expect(q.correctAnswer).toBeGreaterThanOrEqual(0)
      expect(q.correctAnswer).toBeLessThan(4)
      expect(q.optionExplanations).toHaveLength(4)
    }
  })

  it('keeps every unit inside its exact CED share', () => {
    const ranges: Record<string, [number, number]> = {
      'unit-1-one-variable-data-collecting-data': [0.2, 0.3],
      'unit-2-probability-distributions': [0.15, 0.25],
      'unit-3-inference-proportions': [0.15, 0.25],
      'unit-4-inference-means': [0.1, 0.2],
      'unit-5-regression-analysis': [0.1, 0.2],
    }
    const counts = new Map<string, number>()
    for (const q of mcqs) counts.set(q.topic, (counts.get(q.topic) ?? 0) + 1)
    expect([...counts.keys()].sort()).toEqual(Object.keys(ranges).sort())
    for (const [unit, [lo, hi]] of Object.entries(ranges)) {
      const share = (counts.get(unit) ?? 0) / mcqs.length
      expect(share, unit).toBeGreaterThanOrEqual(lo)
      expect(share, unit).toBeLessThanOrEqual(hi)
    }
  })

  it('has two consecutive 3-question sets (probability and regression)', () => {
    const runs: { topic: string; n: number }[] = []
    mcqs.forEach((q, i) => {
      if (q.stimulus && i > 0 && mcqs[i - 1].stimulus === q.stimulus) runs[runs.length - 1].n++
      else runs.push({ topic: q.topic, n: 1 })
    })
    expect(runs.filter((r) => r.n > 1).map((r) => [r.topic, r.n])).toEqual([
      ['unit-2-probability-distributions', 3],
      ['unit-5-regression-analysis', 3],
    ])
  })

  it('scores every FRQ out of 10 with one point per rubric line', () => {
    expect(frqs.map((f) => f.parts.reduce((n, p) => n + (Array.isArray(p.rubric) ? p.rubric.length : 0), 0))).toEqual([10, 10, 10, 10])
    expect(frqs.map((f) => f.topic)).toEqual(['frq-1-practices-1-2', 'frq-2-practices-3-4', 'frq-3-inference', 'frq-4-practices-2-3-4'])
    for (const f of frqs) expect(f.sampleResponse?.trim()).toBeTruthy()
  })

  it('leaves out the topics removed in 2026–27 and follows the text rules', () => {
    expect(allText).not.toMatch(/geometric (distribution|random variable)|goodness[- ]of[- ]fit|inference for (the )?slope|influential|leverage/i)
    expect(allText).not.toContain('—')
  })

  it('shares no stem with form 1', () => {
    const f1 = new Set(form1.sections.flatMap((s) => s.items.map((i) => (i.type === 'mcq' ? i.question : ''))))
    for (const q of mcqs) expect(f1.has(q.question), q.question).toBe(false)
  })
})
