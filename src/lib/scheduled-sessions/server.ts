/**
 * Scheduled sessions: reading, and sending calendar invites (server only).
 *
 * Every student gets their own email with their own single-attendee invite.
 * Nothing here sends unless a route handler asks, and the routes are limited
 * to the admin account.
 */
import { prisma } from '@/lib/prisma'
import { sendEmail } from '@/lib/email-provider'
import { getPublicAppUrl } from '@/lib/public-url'
import { makeUnsubscribeToken } from '@/lib/unsubscribe-token'
import { firstNameOf, teacherDisplayName, PUBLIC_NAME_SELECT } from '@/lib/display-name'
import { buildSessionEmail, type SessionMailKind } from './email'
import { buildFullMessage, buildOccurrenceMessage, type IcsContext, type IcsRow } from './ics'
import { formatSeries, formatWhen, localParts } from './time'

const FROM_ADDRESS = process.env.SMTP_FROM || 'Study Mondo <noreply@studymondo.com>'
/** "Study Mondo <a@b>" -> "a@b" */
const FROM_EMAIL = FROM_ADDRESS.match(/<([^>]+)>/)?.[1] ?? FROM_ADDRESS
/** Resend allows a couple of requests a second. */
const SEND_GAP_MS = process.env.VITEST ? 0 : 550
/** Stop starting new sends here; the route's own limit is 60 s. */
const SEND_BUDGET_MS = 45_000

export type SkipReason = 'no-email' | 'unsubscribed' | 'left-class'

export interface SendSummary {
  /** False when this server has no email key (local development). */
  emailOn: boolean
  sent: number
  failed: string[]
  skipped: { name: string; reason: SkipReason }[]
  /** Not reached in time: send again to finish. */
  pending: number
  hostCopy: boolean
}

const userSelect = { id: true, name: true, email: true, emailVerified: true, isDemo: true } as const
type MailUser = { id: string; name: string | null; email: string | null; isDemo: boolean }

async function loadSeries(seriesId: string) {
  return prisma.scheduledSession.findMany({
    where: { seriesId },
    orderBy: { originalStartsAt: 'asc' },
    include: {
      invites: { include: { user: { select: userSelect } } },
      classroom: { select: { name: true } },
      teacher: { select: { id: true, name: true, email: true } },
    },
  })
}
type SeriesRow = Awaited<ReturnType<typeof loadSeries>>[number]

const usableEmail = (email: string | null | undefined): email is string => !!email && email.includes('@') && !email.endsWith('.invalid')

/** The addresses that must not be emailed because they opted out. */
export async function unsubscribedEmails(emails: string[]): Promise<Set<string>> {
  const keys = [...new Set(emails.flatMap((e) => [e, e.toLowerCase()]))]
  if (keys.length === 0) return new Set()
  const rows = await prisma.emailSubscriber.findMany({ where: { email: { in: keys }, unsubscribed: true }, select: { email: true } })
  return new Set(rows.map((r) => r.email.toLowerCase()))
}

/** "Tue, Dec 16, 7:00 PM EST", the weekly pattern, or a count when it is irregular. */
export function describeWhen(rows: { startsAt: Date; originalStartsAt: Date }[], tz: string): string {
  const list = [...rows].sort((a, b) => a.startsAt.getTime() - b.startsAt.getTime())
  if (list.length === 1) return formatWhen(list[0].startsAt, tz)
  const regular = list.every((r) => {
    const now = localParts(r.startsAt, tz)
    return now.time === localParts(list[0].startsAt, tz).time && now.weekday === localParts(r.originalStartsAt, tz).weekday
  })
  if (regular) return formatSeries(list.map((r) => r.startsAt), tz)
  return `${list.length} sessions, the next on ${formatWhen(list[0].startsAt, tz)}`
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

async function sendWithRetry(message: Parameters<typeof sendEmail>[0]) {
  try {
    await sendEmail(message)
  } catch (err) {
    // Rate limited: wait once, then let a second failure count.
    if (!(err instanceof Error) || !err.message.includes('(429)')) throw err
    await sleep(SEND_GAP_MS * 3)
    await sendEmail(message)
  }
}

interface MailJob {
  kind: SessionMailKind
  audience: 'student' | 'host'
  test?: boolean
  to: { name: string | null; email: string }
  /** This attendee's own rows of the series, in their current state. */
  icsRows: IcsRow[]
  /** Set when only one occurrence changed. */
  occurrenceId?: string
  /** The rows the email talks about. */
  affected: { id: string; startsAt: Date; originalStartsAt: Date; durationMin: number; title: string; note: string | null }[]
  series: { seriesId: string; sequence: number; timeZone: string; className: string; teacher: { name: string | null; email: string | null } }
}

async function sendOne(job: MailJob, appUrl: string) {
  const { series, audience } = job
  const teacherName = series.teacher.name?.trim() || 'Your teacher'
  const first = firstNameOf(job.to.name)
  const urlFor = (id: string) => `${appUrl}/sessions/${id}`
  // The teacher can't accept an invite from themselves, so their copy comes
  // from the site's own address and is a separate calendar entry.
  const organizer = audience === 'host' || !series.teacher.email ? { name: 'Study Mondo', email: FROM_EMAIL } : { name: teacherName, email: series.teacher.email }
  const ctx: IcsContext = {
    uid: `${series.seriesId}${audience === 'host' ? '-host' : ''}@studymondo.com`,
    sequence: series.sequence,
    timeZone: series.timeZone,
    organizer,
    attendee: { name: first ?? 'Student', email: job.to.email },
    seriesId: series.seriesId,
    urlFor,
    now: new Date(),
  }
  const cal = job.occurrenceId ? buildOccurrenceMessage(job.icsRows, job.occurrenceId, ctx) : buildFullMessage(job.icsRows, ctx)
  const lead = job.affected[0]
  const token = audience === 'student' ? makeUnsubscribeToken(job.to.email) : null
  const mail = buildSessionEmail({
    kind: job.kind,
    // A test shows the teacher exactly what a student will read.
    audience: job.test ? 'student' : audience,
    test: job.test,
    greetingName: first,
    teacherName,
    className: series.className,
    title: lead.title,
    when: describeWhen(job.affected, series.timeZone),
    durationMin: lead.durationMin,
    note: lead.note,
    url: job.test ? `${appUrl}/teacher/sessions` : urlFor(job.affected.length === 1 ? lead.id : series.seriesId),
    appUrl,
    unsubscribeUrl: token ? `${appUrl}/api/unsubscribe?token=${encodeURIComponent(token)}` : null,
  })
  await sendWithRetry({
    from: FROM_ADDRESS,
    to: job.to.email,
    replyTo: audience === 'student' ? series.teacher.email ?? undefined : undefined,
    ...mail,
    attachments: [{ filename: 'invite.ics', content: cal.ics, contentType: `text/calendar; charset=utf-8; method=${cal.method}` }],
  })
}

const seriesOf = (row: SeriesRow) => ({
  seriesId: row.seriesId,
  sequence: row.sequence,
  timeZone: row.timeZone,
  className: row.classroom.name,
  teacher: row.teacher,
})

/**
 * One student's calendar rows: every session of the series from their first to
 * their last. A session between those that they were never invited to (it was
 * cancelled or moved before they joined) is there as inactive, because the
 * repeat rule counts weeks and needs to skip it by date.
 */
export function attendeeRows<R extends { status: string; invites: { userId: string; removedAt: Date | null }[] }>(rows: R[], userId: string): (R & { active: boolean })[] {
  const invites = rows.map((r) => r.invites.find((i) => i.userId === userId))
  const first = invites.findIndex(Boolean)
  const last = invites.length - 1 - [...invites].reverse().findIndex(Boolean)
  if (first < 0) return []
  return rows.slice(first, last + 1).map((row, k) => {
    const invite = invites[first + k]
    return { ...row, active: row.status === 'SCHEDULED' && !!invite && !invite.removedAt }
  })
}

/**
 * Email the current state of a series.
 *  - userIds: who to email (default: everyone on the affected sessions).
 *  - affectedIds: the sessions this message is about.
 *  - one: only that occurrence changed, so leave the rest of the series alone.
 */
export async function sendSeriesEmails(params: {
  seriesId: string
  kind: SessionMailKind
  affectedIds: string[]
  one?: boolean
  userIds?: string[]
  hostCopy: boolean
}): Promise<SendSummary> {
  const started = Date.now()
  const summary: SendSummary = { emailOn: !!process.env.RESEND_API_KEY, sent: 0, failed: [], skipped: [], pending: 0, hostCopy: false }
  const rows = await loadSeries(params.seriesId)
  if (rows.length === 0) return summary
  const head = rows[0]
  const affected = rows.filter((r) => params.affectedIds.includes(r.id))
  if (affected.length === 0) return summary

  const people = new Map<string, MailUser>()
  for (const r of affected) for (const i of r.invites) {
    const wanted = params.userIds ? params.userIds.includes(i.userId) : params.kind === 'cancel' || !i.removedAt
    if (wanted) people.set(i.userId, i.user)
  }
  const [members, optedOut] = await Promise.all([
    prisma.classroomMember.findMany({ where: { classroomId: head.classroomId, isActive: true, userId: { in: [...people.keys()] } }, select: { userId: true } }),
    unsubscribedEmails([...people.values()].map((u) => u.email).filter(usableEmail)),
  ])
  const inClass = new Set(members.map((m) => m.userId))
  const appUrl = getPublicAppUrl()

  // Owed until sent: a failed or unfinished send must not look delivered.
  await prisma.scheduledSessionInvite.updateMany({
    where: { userId: { in: [...people.keys()] }, sessionId: { in: affected.map((r) => r.id) } },
    data: { emailStatus: 'PENDING' },
  })

  for (const user of people.values()) {
    const mine = rows.flatMap((r) => r.invites.filter((i) => i.userId === user.id).map((invite) => ({ row: r, invite })))
    const about = mine.filter((m) => params.affectedIds.includes(m.row.id)).map((m) => m.row)
    const hadInvite = mine.some((m) => m.invite.emailedAt)
    const label = user.name?.trim() || 'A student'
    // Anything but a change to one occurrence carries the whole series.
    const full = !params.one || !hadInvite
    const mark = (emailStatus: 'SENT' | 'FAILED' | 'SKIPPED') =>
      prisma.scheduledSessionInvite.updateMany({
        where: {
          userId: user.id,
          sessionId: { in: (emailStatus === 'SENT' && full ? mine.map((m) => m.row).filter((r) => about.includes(r) || r.startsAt.getTime() > Date.now()) : about).map((r) => r.id) },
        },
        data: emailStatus === 'SENT' ? { emailStatus, emailedAt: new Date() } : { emailStatus },
      })

    // Someone who never got the invite doesn't need to hear it was cancelled.
    if (params.kind === 'cancel' && !hadInvite) continue
    const skip: SkipReason | null =
      !usableEmail(user.email) || user.isDemo ? 'no-email'
      : optedOut.has(user.email.toLowerCase()) ? 'unsubscribed'
      : params.kind !== 'cancel' && !inClass.has(user.id) ? 'left-class'
      : null
    if (skip) {
      summary.skipped.push({ name: label, reason: skip })
      await mark('SKIPPED')
      continue
    }
    if (!summary.emailOn || Date.now() - started > SEND_BUDGET_MS) {
      summary.pending++
      continue
    }
    // Their first email is always the full invite, whatever prompted it.
    const kind = params.kind === 'update' && !hadInvite ? 'invite' : params.kind
    const upcoming = mine.filter((m) => m.row.status === 'SCHEDULED' && !m.invite.removedAt && m.row.startsAt.getTime() > Date.now()).map((m) => m.row)
    try {
      await sendOne({
        kind,
        audience: 'student',
        to: { name: user.name, email: user.email! },
        icsRows: attendeeRows(rows, user.id),
        occurrenceId: full ? undefined : about[0].id,
        affected: kind === 'invite' && upcoming.length ? upcoming : about,
        series: seriesOf(head),
      }, appUrl)
      await mark('SENT')
      summary.sent++
    } catch (err) {
      console.error('[sessions] invite email failed:', err instanceof Error ? err.message : err)
      await mark('FAILED')
      summary.failed.push(label)
    }
    await sleep(SEND_GAP_MS)
  }

  if (params.hostCopy && summary.emailOn && usableEmail(head.teacher.email)) {
    try {
      await sendOne({
        kind: params.kind,
        audience: 'host',
        to: { name: head.teacher.name, email: head.teacher.email },
        icsRows: rows.map((r) => ({ ...r, active: r.status === 'SCHEDULED' })),
        occurrenceId: params.one ? affected[0].id : undefined,
        affected,
        series: seriesOf(head),
      }, appUrl)
      summary.hostCopy = true
    } catch (err) {
      console.error('[sessions] host copy failed:', err instanceof Error ? err.message : err)
    }
  }
  return summary
}

/** Send the invite for an unsaved session to the teacher only. */
export async function sendTestInvite(input: {
  teacher: { name: string | null; email: string }
  className: string
  title: string
  note: string | null
  starts: Date[]
  durationMin: number
  timeZone: string
}) {
  const seriesId = `test-${crypto.randomUUID()}`
  const rows = input.starts.map((s, i) => ({
    id: `${seriesId}-${i}`, startsAt: s, originalStartsAt: s, durationMin: input.durationMin, title: input.title, note: input.note, active: true,
  }))
  await sendOne({
    kind: 'invite',
    // The host copy's shape: the teacher can accept it like a student would.
    audience: 'host',
    test: true,
    to: input.teacher,
    icsRows: rows,
    affected: rows,
    series: { seriesId, sequence: 0, timeZone: input.timeZone, className: input.className, teacher: input.teacher },
  }, getPublicAppUrl())
}

/* ── reading ─────────────────────────────────────────────────────────── */

export const endOf = (s: { startsAt: Date; durationMin: number }) => new Date(s.startsAt.getTime() + s.durationMin * 60_000)

/** The class's live lesson, only around the session's own time. */
async function liveSessionFor(s: { classroomId: string; startsAt: Date; durationMin: number }, now = new Date()): Promise<string | null> {
  if (now.getTime() < s.startsAt.getTime() - 60 * 60_000 || now.getTime() > endOf(s).getTime() + 60 * 60_000) return null
  const live = await prisma.liveSession.findFirst({
    where: { classroomId: s.classroomId, status: 'LIVE' },
    orderBy: { startedAt: 'desc' },
    select: { id: true },
  })
  return live?.id ?? null
}

/** Sessions a student is on: invited, not taken off, and still in the class. */
export const studentSessionWhere = (userId: string) => ({
  invites: { some: { userId, removedAt: null } },
  classroom: { members: { some: { userId, isActive: true } } },
})

/**
 * One session for its teacher or an invited student, or null. `id` may be a
 * series id (the link in a repeating invite): that opens the next session.
 */
export async function getSessionForUser(id: string, userId: string) {
  const now = new Date()
  const mine = { OR: [{ teacherId: userId }, studentSessionWhere(userId)] }
  const include = {
    classroom: { select: { name: true } },
    teacher: { select: PUBLIC_NAME_SELECT },
    invites: { where: { userId }, select: { reply: true } },
  }
  let row = await prisma.scheduledSession.findFirst({ where: { id, ...mine }, include })
  if (!row) {
    const series = await prisma.scheduledSession.findMany({ where: { seriesId: id, ...mine }, orderBy: { startsAt: 'asc' }, include })
    const open = series.filter((s) => s.status === 'SCHEDULED')
    row = open.find((s) => endOf(s) > now) ?? open[open.length - 1] ?? series[series.length - 1] ?? null
  }
  if (!row) return null
  const others = await prisma.scheduledSession.findMany({
    where: { seriesId: row.seriesId, id: { not: row.id }, status: 'SCHEDULED', startsAt: { gt: now }, ...mine },
    orderBy: { startsAt: 'asc' },
    select: { id: true, startsAt: true },
  })
  const isHost = row.teacherId === userId
  return {
    id: row.id,
    title: row.title,
    note: row.note,
    startsAt: row.startsAt.toISOString(),
    endsAt: endOf(row).toISOString(),
    durationMin: row.durationMin,
    timeZone: row.timeZone,
    cancelled: row.status !== 'SCHEDULED',
    className: row.classroom.name,
    classroomId: isHost ? row.classroomId : null,
    teacherName: teacherDisplayName(row.teacher, 'Your teacher'),
    meetingUrl: row.status === 'SCHEDULED' ? row.meetingUrl : null,
    liveSessionId: row.status === 'SCHEDULED' && !row.meetingUrl ? await liveSessionFor(row, now) : null,
    isHost,
    reply: (row.invites[0]?.reply ?? null) as 'YES' | 'NO' | null,
    later: others.map((o) => ({ id: o.id, startsAt: o.startsAt.toISOString() })),
  }
}
export type SessionDetail = NonNullable<Awaited<ReturnType<typeof getSessionForUser>>>

/** The teacher's list: everything upcoming, and the last 30 days. */
export async function listHostSessions(teacherId: string, now = new Date()) {
  const rows = await prisma.scheduledSession.findMany({
    where: { teacherId, status: 'SCHEDULED', startsAt: { gte: new Date(now.getTime() - 30 * 86_400_000) } },
    orderBy: { startsAt: 'asc' },
    take: 500,
    include: {
      classroom: { select: { name: true } },
      invites: { where: { removedAt: null }, include: { user: { select: { id: true, name: true } } } },
    },
  })
  const perSeries = new Map<string, number>()
  for (const r of rows) if (endOf(r) > now) perSeries.set(r.seriesId, (perSeries.get(r.seriesId) ?? 0) + 1)
  return rows.map((r) => ({
    id: r.id,
    seriesId: r.seriesId,
    title: r.title,
    note: r.note,
    startsAt: r.startsAt.toISOString(),
    endsAt: endOf(r).toISOString(),
    durationMin: r.durationMin,
    timeZone: r.timeZone,
    meetingUrl: r.meetingUrl,
    classroomId: r.classroomId,
    className: r.classroom.name,
    upcomingInSeries: perSeries.get(r.seriesId) ?? 0,
    people: r.invites
      .map((i) => ({ userId: i.userId, name: i.user.name?.trim() || 'Unnamed student', reply: i.reply as 'YES' | 'NO' | null, emailStatus: i.emailStatus }))
      .sort((a, b) => a.name.localeCompare(b.name)),
  }))
}
export type HostSession = Awaited<ReturnType<typeof listHostSessions>>[number]

/**
 * Students who were invited to a coming session, are no longer on it (it was
 * cancelled, or they were taken off) and have not been told: the email failed
 * or ran out of time. The session has left the list, so this is the only way
 * back to it.
 */
export async function listOwedCancellations(teacherId: string, now = new Date()) {
  const rows = await prisma.scheduledSessionInvite.findMany({
    where: {
      emailStatus: { in: ['PENDING', 'FAILED'] },
      emailedAt: { not: null },
      session: { teacherId, startsAt: { gt: now } },
      OR: [{ removedAt: { not: null } }, { session: { status: 'CANCELLED' } }],
    },
    select: { userId: true, user: { select: { name: true } }, session: { select: { id: true, seriesId: true, title: true, startsAt: true } } },
    orderBy: { session: { startsAt: 'asc' } },
  })
  const out = new Map<string, { seriesId: string; userId: string; name: string; title: string; startsAt: string; sessionIds: string[] }>()
  for (const r of rows) {
    const key = `${r.session.seriesId}:${r.userId}`
    const had = out.get(key)
    if (had) had.sessionIds.push(r.session.id)
    else out.set(key, { seriesId: r.session.seriesId, userId: r.userId, name: r.user.name?.trim() || 'Unnamed student', title: r.session.title, startsAt: r.session.startsAt.toISOString(), sessionIds: [r.session.id] })
  }
  return [...out.values()]
}
export type OwedCancellation = Awaited<ReturnType<typeof listOwedCancellations>>[number]

/** Send every cancellation still owed. */
export async function sendOwedCancellations(teacherId: string): Promise<SendSummary> {
  const started = Date.now()
  const total: SendSummary = { emailOn: !!process.env.RESEND_API_KEY, sent: 0, failed: [], skipped: [], pending: 0, hostCopy: false }
  for (const o of await listOwedCancellations(teacherId)) {
    if (!total.emailOn || Date.now() - started > SEND_BUDGET_MS) {
      total.pending++
      continue
    }
    const s = await sendSeriesEmails({ seriesId: o.seriesId, kind: 'cancel', affectedIds: o.sessionIds, userIds: [o.userId], hostCopy: false })
    total.sent += s.sent
    total.pending += s.pending
    total.failed.push(...s.failed)
    total.skipped.push(...s.skipped)
  }
  return total
}

/** The teacher's own active classes and who can be invited from each. */
export async function listHostClasses(teacherId: string) {
  const classes = await prisma.classroom.findMany({
    where: { teacherId, isActive: true, isDemo: false },
    orderBy: { name: 'asc' },
    select: {
      id: true,
      name: true,
      members: { where: { isActive: true, user: { isDemo: false } }, select: { user: { select: userSelect } } },
    },
  })
  const optedOut = await unsubscribedEmails(classes.flatMap((c) => c.members.map((m) => m.user.email)).filter(usableEmail))
  return classes.map((c) => ({
    id: c.id,
    name: c.name,
    students: c.members
      .map(({ user: u }) => ({
        id: u.id,
        name: u.name?.trim() || 'Unnamed student',
        email: u.email,
        verified: !!u.emailVerified,
        canEmail: usableEmail(u.email) && !optedOut.has(u.email.toLowerCase()),
        optedOut: usableEmail(u.email) && optedOut.has(u.email.toLowerCase()),
      }))
      .sort((a, b) => a.name.localeCompare(b.name)),
  }))
}
export type HostClass = Awaited<ReturnType<typeof listHostClasses>>[number]
