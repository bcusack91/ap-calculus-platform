import { describe, expect, it } from 'vitest'
import { frqLines, ticksByPart } from '@/lib/part-frq'
import { choosePartPassage } from '@/lib/part-passage'
import type { PartFrq } from '@/data/ap-physics-2-frq/part-frqs'

const part = (label: string, n: number) => ({ label, prompt: 'p', rubric: Array.from({ length: n }, () => ({ description: 'For x' })), sampleAnswer: 's' })
const mk = (id: string, slot: 1 | 2): PartFrq => ({ id, lessonKey: 'ap2-es1', slot, type: 'qqt', title: id, blocks: [{ text: 't' }], parts: [part('(a)', 2), part('(b)', 3)], minutes: 20 })
const A = mk('pf-a', 1), B = mk('pf-b', 2)
const d = (n: number) => new Date(2026, 11, n)

describe('end-of-lesson free-response questions', () => {
  it('logs one line per rubric point, in order through the parts', () => {
    expect(frqLines(A)).toEqual([{ part: 0, line: 0 }, { part: 0, line: 1 }, { part: 1, line: 0 }, { part: 1, line: 1 }, { part: 1, line: 2 }])
  })
  it('rebuilds per-part ticks from the stored flags, missing rows as not earned', () => {
    expect(ticksByPart(A, [true, false, true, true])).toEqual([[true, false], [true, true, false]])
  })
  it('follows the same first-time / repeat rule as the passages', () => {
    expect(choosePartPassage([A, B], [], [])).toMatchObject({ state: 'locked' })
    expect(choosePartPassage([A, B], [d(1)], [])).toMatchObject({ state: 'ready', passage: A })
    const sat = { passageId: A.id, attemptId: `${A.id}@1`, at: d(2) }
    expect(choosePartPassage([A, B], [d(1)], [sat])).toMatchObject({ state: 'done', passage: A })
    expect(choosePartPassage([A, B], [d(1), d(4)], [sat])).toMatchObject({ state: 'ready', passage: B, repeat: true })
  })
})
