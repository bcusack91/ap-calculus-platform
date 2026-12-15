/**
 * Assignment deadlines. A teacher picks a day and a time on their own clock;
 * the stored value is the exact instant. Pure; safe on the client.
 */

/** A deadline is the end of the chosen day unless the teacher picks another time. */
export const DEFAULT_DUE_TIME = '23:59'

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * The instant for a picked day ('YYYY-MM-DD') and time ('HH:MM') on THIS
 * device's clock, as ISO; null without a day. Must run in the teacher's
 * browser: the server runs in UTC, where the same text is a different moment.
 */
export function dueInstant(date: string, time: string): string | null {
  if (!date) return null
  const d = new Date(`${date}T${time || DEFAULT_DUE_TIME}`)
  return Number.isNaN(d.getTime()) ? null : d.toISOString()
}

/** A stored deadline as the day and time inputs show it on this device's clock. */
export function dueInputs(iso: string | null): { date: string; time: string } {
  const d = iso ? new Date(iso) : null
  if (!d || Number.isNaN(d.getTime())) return { date: '', time: DEFAULT_DUE_TIME }
  return {
    date: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`,
    time: `${pad(d.getHours())}:${pad(d.getMinutes())}`,
  }
}

/** Whole calendar days from `a` to `b` on this device's clock. */
function calendarDays(a: Date, b: Date): number {
  return Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 86_400_000)
}

/** "Due today at 11:59 PM", "Due tomorrow", "Overdue by 2 days"… counted in calendar days, not 24-hour blocks. */
export function formatDue(iso: string | null, now: Date = new Date()): string {
  if (!iso) return 'No due date'
  const d = new Date(iso)
  const days = calendarDays(now, d)
  if (d.getTime() < now.getTime()) {
    if (days === 0) return 'Overdue since earlier today'
    return `Overdue by ${-days} day${days === -1 ? '' : 's'}`
  }
  if (days === 0) return `Due today at ${d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`
  if (days === 1) return 'Due tomorrow'
  if (days <= 7) return `Due in ${days} days`
  return `Due ${d.toLocaleDateString()}`
}
