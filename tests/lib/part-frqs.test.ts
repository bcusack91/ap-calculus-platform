import { describe, expect, it } from 'vitest'
import { PART_FRQS, partFrqPoints } from '@/data/ap-physics-2-frq/part-frqs'
import { svgProblems } from '@/lib/safe-svg'
import type { PartPassageFigure } from '@/data/mcat/part-passages'

const POINTS = { mr: 10, tbr: 12, lab: 10, qqt: 8 } as const
const words = (s: string) => s.trim().split(/\s+/).length

function checkFigure(f: PartPassageFigure) {
  expect([f.svg, f.chart, f.table].filter(Boolean).length, `${f.label}: exactly one of svg/chart/table`).toBe(1)
  if (f.svg) {
    expect(svgProblems(f.svg), f.label).toEqual([])
    expect((f.alt ?? '').length, `${f.label} needs alt text`).toBeGreaterThan(30)
  }
  if (f.chart) expect(f.chart.yValues.length).toBe(f.chart.xValues.length)
}

describe('end-of-lesson free-response questions (AP Physics 2)', () => {
  it('has unique ids, one question per lesson slot, and different types for the two slots of a lesson', () => {
    expect(new Set(PART_FRQS.map((q) => q.id)).size).toBe(PART_FRQS.length)
    expect(new Set(PART_FRQS.map((q) => `${q.lessonKey}:${q.slot}`)).size).toBe(PART_FRQS.length)
    for (const q of PART_FRQS.filter((x) => x.slot === 2)) {
      const twin = PART_FRQS.find((x) => x.lessonKey === q.lessonKey && x.slot === 1)
      if (twin) expect(q.type, `${q.id} repeats its twin's type`).not.toBe(twin.type)
    }
  })

  for (const q of PART_FRQS) {
    describe(q.id, () => {
      it('carries the exam point total for its type, one point per guideline line', () => {
        expect(partFrqPoints(q)).toBe(POINTS[q.type])
        expect(q.parts.length).toBeGreaterThanOrEqual(3)
        for (const p of q.parts) {
          expect(p.rubric.length, `${p.label} has no scoring line`).toBeGreaterThanOrEqual(1)
          for (const r of p.rubric) expect(r.description, `${p.label}: guideline lines start with "For "`).toMatch(/^For /)
          expect(words(p.sampleAnswer), `${p.label} sample answer`).toBeGreaterThanOrEqual(8)
        }
      })
      it('has safe, described figures', () => {
        const figs = [
          ...q.blocks.flatMap((b) => ('figure' in b ? [b.figure] : [])),
          ...q.parts.flatMap((p) => [p.figure, p.sampleFigure].filter((f): f is PartPassageFigure => !!f)),
        ]
        for (const f of figs) checkFigure(f)
      })
      it('uses no em dashes in student-facing text', () => {
        const all = [q.title, ...q.blocks.flatMap((b) => ('text' in b ? [b.text] : [b.figure.caption])), ...q.parts.flatMap((p) => [p.prompt, p.sampleAnswer, ...p.rubric.map((r) => r.description)])].join(' ')
        expect(all).not.toMatch(/—/)
      })
    })
  }
})
