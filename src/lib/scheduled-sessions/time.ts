/**
 * Dates and time zones for scheduled sessions. Pure (Intl only).
 *
 * A session is chosen as a wall-clock time ("Tuesdays at 7 PM in New York")
 * and stored as an instant, so every occurrence is converted on its own: a
 * weekly session stays at 7 PM across a daylight-saving change.
 */

export const MAX_OCCURRENCES = 60
export const MAX_SERIES_DAYS = 366

const pad = (n: number, len = 2) => String(n).padStart(len, '0')

export function isValidTimeZone(tz: string): boolean {
  if (!tz || /\s/.test(tz)) return false
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: tz })
    return true
  } catch {
    return false
  }
}

const formatters = new Map<string, Intl.DateTimeFormat>()
function formatterFor(tz: string): Intl.DateTimeFormat {
  let f = formatters.get(tz)
  if (!f) {
    f = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      hourCycle: 'h23',
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit',
    })
    formatters.set(tz, f)
  }
  return f
}

export interface LocalParts {
  /** YYYY-MM-DD */
  date: string
  /** HH:mm */
  time: string
  second: number
  /** 0 = Sunday */
  weekday: number
}

/** The wall-clock date and time of an instant in a time zone. */
export function localParts(at: Date, tz: string): LocalParts {
  const p: Record<string, string> = {}
  for (const part of formatterFor(tz).formatToParts(at)) p[part.type] = part.value
  const date = `${p.year}-${p.month}-${p.day}`
  return {
    date,
    time: `${p.hour}:${p.minute}`,
    second: Number(p.second),
    weekday: new Date(`${date}T00:00:00Z`).getUTCDay(),
  }
}

/** Minutes the zone is ahead of UTC at an instant (New York in winter: -300). */
export function offsetMinutes(at: Date, tz: string): number {
  const l = localParts(at, tz)
  const asUtc = Date.parse(`${l.date}T${l.time}:${pad(l.second)}Z`)
  return Math.round((asUtc - Math.floor(at.getTime() / 1000) * 1000) / 60_000)
}

/** The instant at which a zone's clocks read `date` `time`. */
export function zonedToUtc(date: string, time: string, tz: string): Date {
  const wall = Date.parse(`${date}T${time}:00Z`)
  // Two passes: the offset at the first guess can be the wrong side of a
  // daylight-saving change; the second uses the offset at the real instant.
  let at = wall - offsetMinutes(new Date(wall), tz) * 60_000
  at = wall - offsetMinutes(new Date(at), tz) * 60_000
  return new Date(at)
}

export function addDays(date: string, n: number): string {
  return new Date(Date.parse(`${date}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10)
}

export interface WeeklyRepeat {
  /** 0 = Sunday … 6 = Saturday */
  weekdays: number[]
  /** Last possible day, YYYY-MM-DD, included. */
  until: string
}

/**
 * Every start time for a session. Without a repeat that is the one date; with
 * one, each chosen weekday from `date` through `until`.
 */
export function occurrences(input: { date: string; time: string; timeZone: string; repeat?: WeeklyRepeat | null }): Date[] {
  const { date, time, timeZone, repeat } = input
  if (!repeat) return [zonedToUtc(date, time, timeZone)]
  const days = new Set(repeat.weekdays)
  const out: Date[] = []
  for (let i = 0, d = date; i <= MAX_SERIES_DAYS && d <= repeat.until; i++, d = addDays(d, 1)) {
    if (days.has(new Date(`${d}T00:00:00Z`).getUTCDay())) out.push(zonedToUtc(d, time, timeZone))
  }
  return out
}

/** "Tue, Dec 16, 7:00 PM EST" (the zone is always named: students travel). */
export function formatWhen(at: Date, tz: string): string {
  return at
    .toLocaleString('en-US', {
      timeZone: tz, weekday: 'short', month: 'short', day: 'numeric',
      hour: 'numeric', minute: '2-digit', timeZoneName: 'short',
    })
    .replace(/\u202f/g, ' ')
}

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

const zoneName = (at: Date, tz: string) => new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'short' }).formatToParts(at).find((p) => p.type === 'timeZoneName')?.value ?? ''

/** "Tuesdays and Thursdays at 7:00 PM EST, Dec 16 to Jan 29 (14 sessions)" */
export function formatSeries(starts: Date[], tz: string): string {
  const days = [...new Set(starts.map((s) => localParts(s, tz).weekday))].sort((a, b) => a - b).map((d) => `${DAY_NAMES[d]}s`)
  const dayText = days.length <= 2 ? days.join(' and ') : `${days.slice(0, -1).join(', ')} and ${days[days.length - 1]}`
  // Across a clock change "EST" is wrong for half the series: say "ET" instead.
  const offsets = new Set([starts[0], starts[starts.length - 1]].map((s) => zoneName(s, tz)))
  const time = starts[0].toLocaleTimeString('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit', timeZoneName: offsets.size > 1 ? 'shortGeneric' : 'short' }).replace(/\u202f/g, ' ')
  const day = (d: Date) => d.toLocaleDateString('en-US', { timeZone: tz, month: 'short', day: 'numeric' })
  return `${dayText} at ${time}, ${day(starts[0])} to ${day(starts[starts.length - 1])} (${starts.length} sessions)`
}

export function formatDuration(min: number): string {
  const h = Math.floor(min / 60)
  const m = min % 60
  return [h ? `${h} hour${h === 1 ? '' : 's'}` : '', m ? `${m} minutes` : ''].filter(Boolean).join(' ')
}
