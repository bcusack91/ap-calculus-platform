import { describe, expect, it } from 'vitest'
import { formatSeries, formatWhen, isValidTimeZone, localParts, occurrences, zonedToUtc } from '@/lib/scheduled-sessions/time'
import { buildFullMessage, buildOccurrenceMessage, escapeText, foldLine, type IcsContext, type IcsRow } from '@/lib/scheduled-sessions/ics'
import { createSchema, planStarts } from '@/lib/scheduled-sessions/validate'
import { buildSessionEmail } from '@/lib/scheduled-sessions/email'

const NY = 'America/New_York'
const ctx = (over: Partial<IcsContext> = {}): IcsContext => ({
  uid: 'series@studymondo.com',
  seriesId: 'series',
  sequence: 0,
  timeZone: NY,
  organizer: { name: 'Teacher', email: 'teacher@example.com' },
  attendee: { name: 'Maya', email: 'maya@example.com' },
  urlFor: (id) => `https://www.studymondo.com/sessions/${id}`,
  now: new Date('2026-12-15T12:00:00Z'),
  ...over,
})
const rowsFor = (starts: Date[]): IcsRow[] =>
  starts.map((s, i) => ({ id: `s${i}`, startsAt: s, originalStartsAt: s, durationMin: 60, title: 'Fluids', note: null, active: true }))
const unfold = (ics: string) => ics.replace(/\r\n /g, '')
const weekly = (date: string, until: string, weekdays: number[]) => occurrences({ date, time: '19:00', timeZone: NY, repeat: { weekdays, until } })

describe('session times', () => {
  it('reads a wall-clock time in its zone, winter and summer', () => {
    expect(zonedToUtc('2026-12-17', '19:00', NY).toISOString()).toBe('2026-12-18T00:00:00.000Z')
    expect(zonedToUtc('2027-07-01', '19:00', NY).toISOString()).toBe('2027-07-01T23:00:00.000Z')
    expect(zonedToUtc('2027-03-14', '03:30', NY).toISOString()).toBe('2027-03-14T07:30:00.000Z')
  })

  it('keeps a weekly session at the same clock time across daylight saving', () => {
    const starts = weekly('2027-03-09', '2027-03-18', [2, 4])
    expect(starts.map((s) => localParts(s, NY))).toEqual([
      expect.objectContaining({ date: '2027-03-09', time: '19:00', weekday: 2 }),
      expect.objectContaining({ date: '2027-03-11', time: '19:00', weekday: 4 }),
      expect.objectContaining({ date: '2027-03-16', time: '19:00', weekday: 2 }),
      expect.objectContaining({ date: '2027-03-18', time: '19:00', weekday: 4 }),
    ])
    expect(starts[0].getUTCHours()).toBe(0)
    expect(starts[2].getUTCHours()).toBe(23)
  })

  it('describes times with the zone named', () => {
    expect(formatWhen(zonedToUtc('2026-12-17', '19:00', NY), NY)).toBe('Thu, Dec 17, 7:00 PM EST')
    expect(formatSeries(weekly('2026-12-15', '2026-12-31', [2, 4]), NY)).toBe('Tuesdays and Thursdays at 7:00 PM EST, Dec 15 to Dec 31 (6 sessions)')
  })

  it('rejects bad zones, past times, empty and oversized repeats', () => {
    expect(isValidTimeZone(NY)).toBe(true)
    expect(isValidTimeZone('Mars/Base')).toBe(false)
    expect(isValidTimeZone('America/New_York\r\nX:1')).toBe(false)
    const now = new Date('2026-12-15T12:00:00Z')
    const base = { date: '2026-12-17', time: '19:00', timeZone: NY }
    expect(planStarts(base, now)).toEqual({ starts: [expect.any(Date)] })
    expect(planStarts({ ...base, date: '2026-12-14' }, now)).toEqual({ error: expect.stringContaining('passed') })
    expect(planStarts({ ...base, repeat: { weekdays: [1], until: '2026-12-18' } }, now)).toEqual({ error: expect.any(String) })
    expect(planStarts({ ...base, repeat: { weekdays: [0, 1, 2, 3, 4, 5, 6], until: '2027-06-01' } }, now)).toEqual({ error: expect.stringContaining('60') })
  })

  it('only accepts https meeting links', () => {
    const body = { classroomId: 'c', userIds: ['u'], title: 'T', date: '2026-12-17', time: '19:00', durationMin: 60, timeZone: NY }
    expect(createSchema.safeParse({ ...body, meetingUrl: 'https://zoom.us/j/1' }).success).toBe(true)
    expect(createSchema.safeParse({ ...body, meetingUrl: '' }).data?.meetingUrl).toBeNull()
    for (const bad of ['javascript:alert(1)', 'http://zoom.us/j/1', 'zoom']) expect(createSchema.safeParse({ ...body, meetingUrl: bad }).success).toBe(false)
    expect(createSchema.safeParse({ ...body, date: '2026-02-30' }).success).toBe(false)
  })
})

describe('calendar messages', () => {
  it('invites exactly one attendee to a single event', () => {
    const m = buildFullMessage(rowsFor([zonedToUtc('2026-12-17', '19:00', NY)]), ctx())
    const ics = unfold(m.ics)
    expect(m.method).toBe('REQUEST')
    expect(ics).toContain('METHOD:REQUEST')
    expect(ics.match(/^ATTENDEE/gm)).toHaveLength(1)
    expect(ics).toContain('mailto:maya@example.com')
    expect(ics).toContain('DTSTART;TZID=America/New_York:20261217T190000')
    expect(ics).toContain('DTEND;TZID=America/New_York:20261217T200000')
    expect(ics).not.toContain('RRULE')
    expect(ics).toContain('sessions/s0')
  })

  it('sends a series as one recurring event with a link that follows it', () => {
    const ics = unfold(buildFullMessage(rowsFor(weekly('2026-12-15', '2026-12-31', [2, 4])), ctx()).ics)
    expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(1)
    expect(ics).toContain('RRULE:FREQ=WEEKLY;BYDAY=TU,TH;COUNT=6')
    expect(ics).toContain('URL:https://www.studymondo.com/sessions/series')
  })

  it('turns a cancelled one into an EXDATE, a moved one into an override, and a cancelled tail into a shorter count', () => {
    const rows = rowsFor(weekly('2026-12-15', '2026-12-31', [2, 4]))
    rows[1].active = false
    rows[2].startsAt = zonedToUtc('2026-12-23', '18:00', NY)
    rows[5].active = false
    const ics = unfold(buildFullMessage(rows, ctx({ sequence: 3 })).ics)
    expect(ics).toContain('COUNT=5')
    expect(ics).toContain('EXDATE;TZID=America/New_York:20261217T190000')
    expect(ics).toContain('RECURRENCE-ID;TZID=America/New_York:20261222T190000')
    expect(ics).toContain('DTSTART;TZID=America/New_York:20261223T180000')
    expect(ics.match(/SEQUENCE:3/g)).toHaveLength(2)
  })

  it('changes or cancels one occurrence without touching the rest', () => {
    const rows = rowsFor(weekly('2026-12-15', '2026-12-31', [2, 4]))
    rows[1].startsAt = zonedToUtc('2026-12-18', '19:00', NY)
    const moved = unfold(buildOccurrenceMessage(rows, 's1', ctx()).ics)
    expect(moved).toContain('METHOD:REQUEST')
    expect(moved).toContain('RECURRENCE-ID;TZID=America/New_York:20261217T190000')
    expect(moved).not.toContain('RRULE')
    rows[1].active = false
    const gone = buildOccurrenceMessage(rows, 's1', ctx())
    expect(gone.method).toBe('CANCEL')
    expect(unfold(gone.ics)).toContain('RECURRENCE-ID')
    expect(unfold(gone.ics)).toContain('STATUS:CANCELLED')
  })

  it('cancels the whole event when nothing is left', () => {
    const rows = rowsFor(weekly('2026-12-15', '2026-12-31', [2, 4])).map((r) => ({ ...r, active: false }))
    const m = buildFullMessage(rows, ctx())
    expect(m.method).toBe('CANCEL')
    expect(unfold(m.ics)).not.toContain('RECURRENCE-ID')
    expect(buildOccurrenceMessage(rows, 's5', ctx()).method).toBe('CANCEL')
  })

  it('escapes text, folds long lines and blocks injected properties', () => {
    expect(escapeText(['a;b,c', 'd'].join(String.fromCharCode(92)) + '\ne')).toBe(String.raw`a\;b\,c\\d\ne`)
    const folded = foldLine(`SUMMARY:${'é'.repeat(100)}`)
    for (const line of folded.split('\r\n')) expect(Buffer.byteLength(line)).toBeLessThanOrEqual(75)
    expect(folded.replace(/\r\n /g, '')).toBe(`SUMMARY:${'é'.repeat(100)}`)
    const rows = rowsFor([zonedToUtc('2026-12-17', '19:00', NY)])
    rows[0].title = 'x\r\nATTENDEE:mailto:other@example.com'
    const ics = unfold(buildFullMessage(rows, ctx({ attendee: { name: 'M"\r\nATTENDEE:x', email: 'maya@example.com' } })).ics)
    expect(ics.match(/^ATTENDEE/gm)).toHaveLength(1)
  })
})

describe('session email', () => {
  const base = {
    audience: 'student' as const, greetingName: 'Maya', teacherName: 'Ms. Rivera', className: 'MCAT', title: 'Fluids <b>', when: 'Thu, Dec 17, 7:00 PM EST',
    durationMin: 90, note: null, url: 'https://x.test/sessions/1', appUrl: 'https://x.test', unsubscribeUrl: null,
  }
  it('says what changed, escapes the topic and has no em dashes', () => {
    for (const kind of ['invite', 'update', 'cancel'] as const) {
      const m = buildSessionEmail({ ...base, kind })
      expect(m.html).not.toContain('<b>')
      expect(m.text + m.html + m.subject).not.toContain('—')
      expect(m.text).toContain('1 hour 30 minutes')
    }
    expect(buildSessionEmail({ ...base, kind: 'cancel' }).subject).toMatch(/^Cancelled: /)
    expect(buildSessionEmail({ ...base, kind: 'cancel' }).text).not.toContain('sessions/1')
    expect(buildSessionEmail({ ...base, kind: 'invite', title: 'a\r\nBcc: x' }).subject).not.toMatch(/[\r\n]/)
  })
})
