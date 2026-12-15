/**
 * The dashboard's ONE alert strip (Plan F): everything time-sensitive that is
 * not the next step, as compact one-line rows under the next-step card.
 * It replaced four stacked banners (live class, card check, announcements,
 * email verification) that each pushed "Your next step" further down.
 *
 * Pure: the strip component fetches, this file orders and filters.
 */

export type DashboardAlertKind = 'live' | 'session' | 'card-check' | 'announcement' | 'verify-email'

export interface DashboardAlert {
  kind: DashboardAlertKind
  /** Stable id within its kind (live session id, classroom id, ...). */
  id: string
  text: string
  /** Secondary line, kept short. */
  detail?: string
  href?: string
  cta?: string
}

/** Order of urgency: a class that is live right now outranks everything. */
const KIND_ORDER: Record<DashboardAlertKind, number> = {
  live: 0,
  session: 1,
  'card-check': 2,
  announcement: 3,
  'verify-email': 4,
}

/** Local calendar day, YYYY-MM-DD (dismissals of daily alerts last one day). */
export function localDay(now: Date = new Date()): string {
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/**
 * The key a dismissal is stored under. Daily nudges (card check, verify email)
 * come back the next day; a live session or an announcement group stays
 * dismissed for good (announcements are also marked seen on the server).
 */
export function dismissKey(alert: Pick<DashboardAlert, 'kind' | 'id'>, day: string): string {
  switch (alert.kind) {
    case 'card-check':
    case 'verify-email':
      return `${alert.kind}:${alert.id}:${day}`
    default:
      return `${alert.kind}:${alert.id}`
  }
}

/** The alerts not dismissed, most urgent first. */
export function visibleAlerts(
  alerts: DashboardAlert[],
  dismissed: ReadonlySet<string>,
  day: string,
): DashboardAlert[] {
  return alerts
    .filter((a) => !dismissed.has(dismissKey(a, day)))
    .slice()
    .sort((a, b) => KIND_ORDER[a.kind] - KIND_ORDER[b.kind])
}

/** Keep the stored dismissals small: drop daily keys from earlier days. */
export function pruneDismissed(keys: string[], day: string): string[] {
  return keys.filter((k) => {
    const m = k.match(/:(\d{4}-\d{2}-\d{2})$/)
    return !m || m[1] === day
  })
}
