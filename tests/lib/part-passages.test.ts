import { describe, expect, it } from 'vitest'
import { PART_PASSAGES } from '@/data/mcat/part-passages'
import { svgProblems } from '@/lib/safe-svg'

const words = (s: string) => s.trim().split(/\s+/).length

describe('end-of-part practice passages', () => {
  it('has unique ids and one passage per lesson slot', () => {
    const ids = PART_PASSAGES.map((p) => p.id)
    expect(new Set(ids).size).toBe(ids.length)
    const slots = PART_PASSAGES.map((p) => `${p.lessonKey}:${p.slot}`)
    expect(new Set(slots).size).toBe(slots.length)
  })

  for (const p of PART_PASSAGES) {
    describe(p.id, () => {
      const figures = p.blocks.flatMap((b) => ('figure' in b ? [b.figure] : []))
      const prose = p.blocks.flatMap((b) => ('text' in b ? [b.text] : [])).join(' ')

      it('is passage length, with at least one figure, every label cited in the prose', () => {
        expect(words(prose)).toBeGreaterThanOrEqual(220)
        expect(words(prose)).toBeLessThanOrEqual(480)
        expect(figures.length).toBeGreaterThanOrEqual(1)
        for (const f of figures) {
          expect([f.svg, f.chart, f.table].filter(Boolean).length, `${f.label}: exactly one of svg/chart/table`).toBe(1)
          expect(prose, `${f.label} is never mentioned in the prose`).toContain(f.label)
          if (f.svg) {
            expect(svgProblems(f.svg), f.label).toEqual([])
            expect(f.svg.length).toBeLessThanOrEqual(60_000)
            expect((f.alt ?? '').length, `${f.label} needs alt text`).toBeGreaterThan(30)
          }
          if (f.chart) {
            expect(f.chart.yValues.length).toBe(f.chart.xValues.length)
            for (const s of f.chart.comparisonSeries ?? []) expect(s.yValues.length).toBe(f.chart.xValues.length)
          }
        }
      })

      it('has 5-6 well-formed questions mixing both kinds and all four modules', () => {
        expect(p.questions.length).toBeGreaterThanOrEqual(5)
        expect(p.questions.length).toBeLessThanOrEqual(6)
        const kinds = p.questions.map((q) => q.kind)
        expect(kinds.filter((k) => k === 'passage').length).toBeGreaterThanOrEqual(3)
        expect(kinds.filter((k) => k === 'pseudo-discrete').length).toBeGreaterThanOrEqual(1)
        expect(new Set(p.questions.map((q) => q.module)).size).toBe(4)
        for (const q of p.questions) {
          expect(q.options.length).toBe(4)
          expect(new Set(q.options).size).toBe(4)
          expect(q.correctAnswer).toBeGreaterThanOrEqual(0)
          expect(q.correctAnswer).toBeLessThanOrEqual(3)
          expect(q.optionExplanations.length).toBe(4)
          for (const e of q.optionExplanations) expect(words(e)).toBeGreaterThanOrEqual(8)
          expect(q.explanation.length).toBeGreaterThan(40)
          // No answer-length tell: the key is never much longer than every other option.
          const lens = q.options.map((o) => o.length)
          const others = lens.filter((_, i) => i !== q.correctAnswer)
          expect(lens[q.correctAnswer], `"${q.question.slice(0, 50)}": key is much longer than every other option`).toBeLessThanOrEqual(Math.max(...others) * 1.35 + 6)
        }
        // The key is not parked on one letter.
        const counts = [0, 1, 2, 3].map((i) => p.questions.filter((q) => q.correctAnswer === i).length)
        expect(Math.max(...counts), 'key letters are unbalanced').toBeLessThanOrEqual(2)
      })

      it('uses no em dashes in student-facing text', () => {
        const all = [p.title, prose, ...figures.map((f) => f.caption + (f.table ?? '')), ...p.questions.flatMap((q) => [q.question, ...q.options, q.explanation, ...q.optionExplanations])].join(' ')
        expect(all).not.toMatch(/—/)
      })
    })
  }
})
