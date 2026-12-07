/**
 * Owner, 2026-12-07: a poll comes AFTER the slides that teach its problem
 * type, in sets of two, every 6 to 10 slides. A lesson's own practice
 * questions are anchored to the text section they follow.
 */
import { describe, it, expect } from 'vitest'
import { POLL_GAP_MAX, placeAnchoredPolls, type AnchoredGroup, type AnchoredPoll } from '@/lib/slide-deck'

const group = (section: number, part: number, n: number, extra: Partial<AnchoredGroup<string>> = {}): AnchoredGroup<string> => ({
  section, part, slides: Array.from({ length: n }, (_, i) => `s${section}.${i}`), ...extra,
})
const poll = (name: string, section: number, order: number, extra: Partial<AnchoredPoll<string>> = {}): AnchoredPoll<string> => ({ poll: name, section, order, ...extra })
const isPoll = (x: string) => x.startsWith('Q')

describe('placeAnchoredPolls', () => {
  it('never shows a question before the last slide of the section it follows', () => {
    const groups = [group(0, 1, 6), group(1, 1, 5), group(2, 2, 7), group(3, 2, 6)]
    const polls = [0, 1, 2, 3].flatMap((s) => [poll(`Q${s}a`, s, s * 3), poll(`Q${s}b`, s, s * 3 + 1), poll(`Q${s}c`, s, s * 3 + 2)])
    const out = placeAnchoredPolls(groups, polls)
    for (const p of polls) {
      const at = out.indexOf(p.poll)
      if (at < 0) continue
      const lastSlideOfSection = out.lastIndexOf(`s${p.section}.${groups[p.section].slides.length - 1}`)
      expect(at).toBeGreaterThan(lastSlideOfSection)
    }
  })

  it('shows sets of two, about every 6 to 10 content slides', () => {
    const groups = [group(0, 1, 6), group(1, 1, 5), group(2, 2, 7), group(3, 2, 6)]
    const polls = [0, 1, 2, 3].flatMap((s) => [poll(`Q${s}a`, s, s * 3), poll(`Q${s}b`, s, s * 3 + 1)])
    const out = placeAnchoredPolls(groups, polls)
    const runs: number[] = []
    let run = 0
    for (const x of out) {
      if (isPoll(x)) { if (run > 0) runs.push(run); run = 0 } else run++
    }
    expect(Math.max(...runs)).toBeLessThanOrEqual(POLL_GAP_MAX)
    // Polls arrive in pairs.
    const sets = out.map(isPoll).join(',').split('false').filter((s) => s.includes('true')).map((s) => s.split('true').length - 1)
    expect(sets.every((n) => n === 2)).toBe(true)
  })

  it('holds a short section and asks after the next one, with a question from each', () => {
    const out = placeAnchoredPolls([group(0, 1, 3), group(1, 1, 5)], [poll('Q0a', 0, 0), poll('Q0b', 0, 1), poll('Q1a', 1, 2), poll('Q1b', 1, 3)])
    expect(out.filter(isPoll)).toEqual(['Q0b', 'Q1b'])
    expect(out.indexOf('Q0b')).toBeGreaterThan(out.indexOf('s1.4'))
  })

  it('asks before a recap, and never carries a question into the next part', () => {
    const out = placeAnchoredPolls(
      [group(0, 1, 4), group(1, 1, 1, { recap: true }), group(2, 2, 2)],
      [poll('Q0a', 0, 0), poll('Q0b', 0, 1)],
    )
    expect(out.indexOf('Q0a')).toBeLessThan(out.indexOf('s1.0'))
    expect(out.slice(out.indexOf('s1.0')).some(isPoll)).toBe(false)
  })

  it('moves questions stacked at the end of a long part back to the section they are about', () => {
    const groups = [
      group(0, 1, 7, { terms: new Set(['tangent', 'discriminant']) }),
      group(1, 1, 7, { terms: new Set(['revenue', 'vertex']) }),
      group(2, 1, 7, { terms: new Set(['roots', 'product']) }),
    ]
    const polls = [
      poll('Qtangent', 2, 0, { terms: new Set(['tangent']) }),
      poll('Qtangent2', 2, 1, { terms: new Set(['discriminant']) }),
      poll('Qroots', 2, 2, { terms: new Set(['roots']) }),
    ]
    const out = placeAnchoredPolls(groups, polls)
    expect(out.indexOf('Qtangent')).toBeLessThan(out.indexOf('s1.0'))
    expect(out.indexOf('Qroots')).toBeGreaterThan(out.indexOf('s2.6'))
  })
})
