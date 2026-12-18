import { describe, expect, it } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { parseStepHeading, parseTimedHeading, planSteps, stepId } from '@/components/cram/cram-mdx'

describe('cram plan headings', () => {
  it('reads a day heading with a time', () => {
    const s = parseStepHeading('Day 1: The Big 3 — Limits, Derivatives, and Their Rules (4 hrs)')!
    expect(s).toMatchObject({ kind: 'Day', number: '1', label: 'Day 1', time: '4 hrs' })
    expect(s.title).toBe('The Big 3 — Limits, Derivatives, and Their Rules')
    expect(stepId(s)).toBe('day-1')
  })

  it('reads a day heading that names the weekday', () => {
    const s = parseStepHeading('Day 6 (Saturday): Full mock exam (3.5 hrs, timed)')!
    expect(s).toMatchObject({ label: 'Day 6', title: 'Saturday: Full mock exam', time: '3.5 hrs, timed' })
  })

  it('reads week, bold and weekday headings', () => {
    expect(parseStepHeading('**Week 2: Derivatives**')).toMatchObject({ label: 'Week 2', title: 'Derivatives' })
    expect(parseStepHeading('Week 3')).toMatchObject({ label: 'Week 3', title: 'Week 3' })
    const w = parseStepHeading('Monday — Period 4')!
    expect(w).toMatchObject({ kind: '', number: 'Mon', label: 'Monday', title: 'Period 4' })
    expect(stepId(w)).toBe('monday')
  })

  it('leaves other headings alone', () => {
    expect(parseStepHeading('The night before')).toBeNull()
    expect(parseStepHeading('Daily structure template')).toBeNull()
    expect(parseStepHeading('What this 3-day plan deliberately skips')).toBeNull()
  })

  it('splits the time off a sub-heading only when there is one', () => {
    expect(parseTimedHeading('What to review (90 min)')).toEqual({ label: 'What to review', time: '90 min' })
    expect(parseTimedHeading('Scoring breakdown (typical)')).toEqual({ label: 'Scoring breakdown (typical)', time: null })
  })

  it('finds the steps of every 3-day plan, with unique ids', () => {
    const dir = path.join(process.cwd(), 'content/cram-plans')
    for (const course of fs.readdirSync(dir)) {
      const file = path.join(dir, course, '3-day.mdx')
      if (!fs.existsSync(file)) continue
      const steps = planSteps(fs.readFileSync(file, 'utf8'))
      expect(steps.length, course).toBeGreaterThanOrEqual(3)
      expect(new Set(steps.map((s) => s.id)).size, course).toBe(steps.length)
    }
  })
})
