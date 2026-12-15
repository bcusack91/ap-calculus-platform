/**
 * iCalendar (RFC 5545 / iTIP RFC 5546) messages for scheduled sessions. Pure.
 *
 * One message has exactly one attendee, so no student ever receives another
 * student's name or address. A weekly series is one recurring event whose rule
 * is derived from the stored occurrences: cancelled ones become EXDATEs, moved
 * ones RECURRENCE-ID overrides, and a cancelled tail shortens the COUNT.
 */
import { localParts, offsetMinutes } from './time'

export interface IcsRow {
  id: string
  startsAt: Date
  originalStartsAt: Date
  durationMin: number
  title: string
  note: string | null
  /** False when cancelled, or when this attendee was taken off it. */
  active: boolean
}

export interface IcsContext {
  uid: string
  sequence: number
  timeZone: string
  organizer: { name: string; email: string }
  attendee: { name: string; email: string }
  /** Link id of the whole series: its page opens whichever session is next. */
  seriesId: string
  /** The session page for a session or series id: the event's location and link. */
  urlFor: (id: string) => string
  now: Date
}

export interface IcsMessage {
  method: 'REQUEST' | 'CANCEL'
  ics: string
}

const pad = (n: number) => String(n).padStart(2, '0')

export function escapeText(s: string): string {
  return s.replace(/\\/g, '\\\\').replace(/\r\n|\r|\n/g, '\\n').replace(/([,;])/g, '\\$1')
}

/** Parameter values can't hold quotes, control characters or line breaks. */
function param(s: string): string {
  return `"${s.replace(/[\u0000-\u001f\u007f"]/g, ' ').trim()}"`
}

/** Lines are at most 75 octets; never split inside a UTF-8 character. */
export function foldLine(line: string): string {
  const out: string[] = []
  let current = ''
  let bytes = 0
  for (const ch of line) {
    const size = Buffer.byteLength(ch, 'utf8')
    if (bytes + size > (out.length ? 74 : 75)) {
      out.push(current)
      current = ''
      bytes = 0
    }
    current += ch
    bytes += size
  }
  out.push(current)
  return out.join('\r\n ')
}

const utcStamp = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
const localStamp = (d: Date, tz: string) => {
  const l = localParts(d, tz)
  return `${l.date.replace(/-/g, '')}T${l.time.replace(':', '')}${pad(l.second)}`
}
const offsetText = (min: number) => `${min < 0 ? '-' : '+'}${pad(Math.floor(Math.abs(min) / 60))}${pad(Math.abs(min) % 60)}`

/** The zone's clock changes over the range, listed one by one. */
export function vtimezone(tz: string, from: Date, to: Date): string[] {
  const HOUR = 3_600_000
  const DAY = 24 * HOUR
  // Start a year early so the rule in force on the first session is included.
  const start = from.getTime() - 366 * DAY
  const end = to.getTime() + 2 * DAY
  const lines = ['BEGIN:VTIMEZONE', `TZID:${tz}`]
  const january = offsetMinutes(new Date(Date.UTC(from.getUTCFullYear(), 0, 1)), tz)
  const july = offsetMinutes(new Date(Date.UTC(from.getUTCFullYear(), 6, 1)), tz)
  const standard = Math.min(january, july)
  const push = (onsetLocal: string, before: number, after: number) => {
    const kind = after > standard ? 'DAYLIGHT' : 'STANDARD'
    lines.push(`BEGIN:${kind}`, `DTSTART:${onsetLocal}`, `TZOFFSETFROM:${offsetText(before)}`, `TZOFFSETTO:${offsetText(after)}`, `END:${kind}`)
  }
  let prev = offsetMinutes(new Date(start), tz)
  push('19700101T000000', prev, prev)
  for (let t = start; t < end; t += DAY) {
    const next = offsetMinutes(new Date(t + DAY), tz)
    if (next === prev) continue
    let lo = t
    let hi = t + DAY
    while (hi - lo > 60_000) {
      const mid = lo + Math.floor((hi - lo) / 120_000) * 60_000
      if (offsetMinutes(new Date(mid), tz) === prev) lo = mid
      else hi = mid
    }
    // The onset is written in the clock time in force just before the change.
    push(utcStamp(new Date(hi + prev * 60_000)).replace('Z', ''), prev, next)
    prev = next
  }
  lines.push('END:VTIMEZONE')
  return lines
}

const BYDAY = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA']
const sorted = (rows: IcsRow[]) => [...rows].sort((a, b) => a.originalStartsAt.getTime() - b.originalStartsAt.getTime())

function vevent(row: IcsRow, startsAt: Date, ctx: IcsContext, opts: { cancelled?: boolean; extra?: string[] } = {}): string[] {
  const tz = ctx.timeZone
  const url = ctx.urlFor(row.id)
  const end = new Date(startsAt.getTime() + row.durationMin * 60_000)
  const description = [row.note?.trim(), `Join and reply here: ${url}`].filter(Boolean).join('\n\n')
  return [
    'BEGIN:VEVENT',
    `UID:${ctx.uid}`,
    `SEQUENCE:${ctx.sequence}`,
    `DTSTAMP:${utcStamp(ctx.now)}`,
    `DTSTART;TZID=${tz}:${localStamp(startsAt, tz)}`,
    `DTEND;TZID=${tz}:${localStamp(end, tz)}`,
    ...(opts.extra ?? []),
    `SUMMARY:${escapeText(row.title)}`,
    `DESCRIPTION:${escapeText(description)}`,
    `LOCATION:${escapeText(url)}`,
    `URL:${url}`,
    `ORGANIZER;CN=${param(ctx.organizer.name)}:mailto:${ctx.organizer.email}`,
    `ATTENDEE;CUTYPE=INDIVIDUAL;ROLE=REQ-PARTICIPANT;PARTSTAT=NEEDS-ACTION;RSVP=TRUE;CN=${param(ctx.attendee.name)}:mailto:${ctx.attendee.email}`,
    `STATUS:${opts.cancelled ? 'CANCELLED' : 'CONFIRMED'}`,
    'TRANSP:OPAQUE',
    'END:VEVENT',
  ]
}

function wrap(method: IcsMessage['method'], rows: IcsRow[], events: string[][], ctx: IcsContext): IcsMessage {
  const times = rows.flatMap((r) => [r.startsAt.getTime(), r.originalStartsAt.getTime()])
  const lines = [
    'BEGIN:VCALENDAR',
    'PRODID:-//Study Mondo//Sessions//EN',
    'VERSION:2.0',
    'CALSCALE:GREGORIAN',
    `METHOD:${method}`,
    ...vtimezone(ctx.timeZone, new Date(Math.min(...times)), new Date(Math.max(...times))),
    ...events.flat(),
    'END:VCALENDAR',
  ]
  return { method, ics: lines.map(foldLine).join('\r\n') + '\r\n' }
}

const recurrenceId = (row: IcsRow, tz: string) => `RECURRENCE-ID;TZID=${tz}:${localStamp(row.originalStartsAt, tz)}`

/**
 * The whole current state for one attendee: a single event, or the series with
 * its exceptions. When nothing is left it is a cancellation.
 */
export function buildFullMessage(allRows: IcsRow[], ctx: IcsContext): IcsMessage {
  const rows = sorted(allRows)
  const active = rows.filter((r) => r.active)
  if (active.length === 0) return wrap('CANCEL', rows, [vevent(rows[0], rows[0].startsAt, ctx, { cancelled: true })], ctx)
  if (rows.length === 1) return wrap('REQUEST', rows, [vevent(rows[0], rows[0].startsAt, ctx)], ctx)

  const tz = ctx.timeZone
  const kept = rows.slice(0, rows.lastIndexOf(active[active.length - 1]) + 1)
  // Details come from the next session still to come, so a series whose link
  // or topic changed reads right; anything that differs gets an override.
  const base = active.find((r) => r.startsAt.getTime() > ctx.now.getTime()) ?? active[active.length - 1]
  const weekdays = [...new Set(kept.map((r) => localParts(r.originalStartsAt, tz).weekday))].sort((a, b) => a - b)
  const exdates = kept.filter((r) => !r.active).map((r) => localStamp(r.originalStartsAt, tz))
  const master = vevent({ ...base, id: ctx.seriesId }, rows[0].originalStartsAt, ctx, {
    extra: [
      `RRULE:FREQ=WEEKLY;BYDAY=${weekdays.map((d) => BYDAY[d]).join(',')};COUNT=${kept.length}`,
      ...(exdates.length ? [`EXDATE;TZID=${tz}:${exdates.join(',')}`] : []),
    ],
  })
  const overrides = kept
    .filter((r) => r.active && (
      r.startsAt.getTime() !== r.originalStartsAt.getTime() ||
      r.durationMin !== base.durationMin || r.title !== base.title || (r.note ?? '') !== (base.note ?? '')
    ))
    .map((r) => vevent(r, r.startsAt, ctx, { extra: [recurrenceId(r, tz)] }))
  return wrap('REQUEST', rows, [master, ...overrides], ctx)
}

/** A change to, or cancellation of, one occurrence of a series. */
export function buildOccurrenceMessage(allRows: IcsRow[], rowId: string, ctx: IcsContext): IcsMessage {
  const row = allRows.find((r) => r.id === rowId)
  if (!row) throw new Error('occurrence not in series')
  if (allRows.length === 1 || allRows.every((r) => !r.active)) return buildFullMessage(allRows, ctx)
  return wrap(
    row.active ? 'REQUEST' : 'CANCEL',
    [row],
    [vevent(row, row.startsAt, ctx, { cancelled: !row.active, extra: [recurrenceId(row, ctx.timeZone)] })],
    ctx,
  )
}
