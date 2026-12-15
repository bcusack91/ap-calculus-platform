import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { DEFAULT_DUE_TIME, dueInputs, dueInstant, formatDue } from '@/lib/due-date'

describe('assignment deadlines', () => {
  const tz = process.env.TZ
  beforeAll(() => { process.env.TZ = 'America/New_York' })
  afterAll(() => { process.env.TZ = tz })

  it('defaults to 11:59 PM on the teacher’s own clock, not UTC', () => {
    expect(DEFAULT_DUE_TIME).toBe('23:59')
    expect(dueInstant('2026-12-16', DEFAULT_DUE_TIME)).toBe('2026-12-17T04:59:00.000Z')
    expect(dueInstant('2026-07-01', '')).toBe('2026-07-02T03:59:00.000Z')
    expect(dueInstant('', '23:59')).toBeNull()
  })

  it('shows a saved deadline as it was picked, so editing never moves it', () => {
    const saved = dueInstant('2026-12-16', '23:59')
    const shown = dueInputs(saved)
    expect(shown).toEqual({ date: '2026-12-16', time: '23:59' })
    expect(dueInstant(shown.date, shown.time)).toBe(saved)
    expect(dueInputs(null)).toEqual({ date: '', time: '23:59' })
  })

  it('counts calendar days, so work due tonight is not "tomorrow"', () => {
    const due = dueInstant('2026-12-16', '23:59')
    const at = (s: string) => new Date(dueInstant(...(s.split(' ') as [string, string]))!)
    expect(formatDue(due, at('2026-12-16 08:00'))).toBe('Due today at 11:59 PM')
    expect(formatDue(due, at('2026-12-15 08:00'))).toBe('Due tomorrow')
    expect(formatDue(due, at('2026-12-13 23:00'))).toBe('Due in 3 days')
    expect(formatDue(due, at('2026-12-17 00:30'))).toBe('Overdue by 1 day')
    expect(formatDue(dueInstant('2026-12-16', '09:00'), at('2026-12-16 10:00'))).toBe('Overdue since earlier today')
    expect(formatDue(null)).toBe('No due date')
  })
})
