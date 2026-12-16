/**
 * What happens to calendars after the first send: a student added to a series
 * with a cancelled or moved week, and cancellation emails that did not go out
 * (review, 2026-12-16).
 */
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { NextRequest } from 'next/server'

type Invite = { userId: string; user: ReturnType<typeof user>; removedAt: Date | null; emailedAt: Date | null; emailStatus: string }
type Row = { id: string; seriesId: string; startsAt: Date; originalStartsAt: Date; status: string; title: string; invites: Invite[] } & Record<string, unknown>
const db = vi.hoisted(() => ({ rows: [] as unknown[], sent: [] as { to: string; attachments: { content: string }[] }[], fail: false }))
const rowsOf = () => db.rows as Row[]
const user = (id: string) => ({ id, name: `${id} Last`, email: `${id}@x.com`, isDemo: false })

vi.mock('@/lib/email-provider', () => ({
  sendEmail: async (m: (typeof db.sent)[number]) => {
    if (db.fail) throw new Error('Resend email failed (500)')
    db.sent.push(m)
  },
}))
vi.mock('@/lib/unsubscribe-token', () => ({ makeUnsubscribeToken: () => 't' }))
vi.mock('@/lib/auth-guard', () => ({ requireAdmin: async () => ({ user: { id: 'T' } }) }))
/* eslint-disable @typescript-eslint/no-explicit-any */
vi.mock('@/lib/prisma', () => ({
  prisma: {
    $transaction: async (ops: Promise<unknown>[]) => Promise.all(ops),
    scheduledSession: {
      findMany: async ({ where }: any) =>
        rowsOf().filter((r) => r.seriesId === where.seriesId && (!where.status || r.status === where.status) && (!where.startsAt?.gte || r.startsAt >= where.startsAt.gte) && (!where.startsAt?.gt || r.startsAt > where.startsAt.gt)),
      findFirst: async ({ where }: any) => rowsOf().find((r) => r.id === where.id && (!where.status || r.status === where.status)) ?? null,
      updateMany: async ({ where, data }: any) => { for (const r of rowsOf()) if (where.id?.in?.includes(r.id) && data.status) r.status = data.status },
    },
    scheduledSessionInvite: {
      findMany: async ({ where }: any) => {
        if (!where.sessionId) {
          return rowsOf().flatMap((r) => r.invites
            .filter((i) => where.emailStatus.in.includes(i.emailStatus) && i.emailedAt && (i.removedAt || r.status === 'CANCELLED') && r.startsAt > where.session.startsAt.gt)
            .map((i) => ({ userId: i.userId, user: i.user, session: r })))
        }
        return [...new Set(rowsOf().filter((r) => where.sessionId.in.includes(r.id)).flatMap((r) => r.invites.filter((i) => !i.removedAt).map((i) => i.userId)))].map((userId) => ({ userId }))
      },
      updateMany: async ({ where, data }: any) => {
        if (where.removedAt) return
        for (const r of rowsOf()) if (where.sessionId.in.includes(r.id)) for (const i of r.invites) if (where.userId === i.userId || where.userId?.in?.includes(i.userId)) Object.assign(i, data)
      },
      createMany: async ({ data }: any) => { for (const d of data) rowsOf().find((r) => r.id === d.sessionId)!.invites.push({ userId: d.userId, user: user(d.userId), removedAt: null, emailedAt: null, emailStatus: 'PENDING' }) },
    },
    classroomMember: {
      findMany: async ({ where }: any) => where.userId.in.map((userId: string) => ({ userId })),
      count: async ({ where }: any) => where.userId.in.length,
    },
    emailSubscriber: { findMany: async () => [] },
  },
}))
/* eslint-enable @typescript-eslint/no-explicit-any */

import { occurrences, formatSeries } from '@/lib/scheduled-sessions/time'
import { POST as people } from '@/app/api/teacher/sessions/[id]/people/route'
import { POST as retry } from '@/app/api/teacher/sessions/cancellations/route'
import { DELETE } from '@/app/api/teacher/sessions/[id]/route'
import { listOwedCancellations } from '@/lib/scheduled-sessions/server'

const NY = 'America/New_York'
const ctx = (id: string) => ({ params: Promise.resolve({ id }) })
const add = (from: string, id: string) => people(new NextRequest('http://x', { method: 'POST', body: JSON.stringify({ action: 'add', userIds: [id] }) }), ctx(from))
const rules = () => db.sent[0].attachments[0].content.split('\r\n').filter((l) => /^(DTSTART;TZ|RRULE|EXDATE)/.test(l))

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-12-16T12:00:00Z') })
  process.env.RESEND_API_KEY = 'x'
  db.sent.length = 0
  db.fail = false
  // Tuesdays Jan 5, 12, 19, 26 and Feb 2
  db.rows = occurrences({ date: '2027-01-05', time: '19:00', timeZone: NY, repeat: { weekdays: [2], until: '2027-02-02' } }).map((s, i) => ({
    id: `r${i}`, seriesId: 'S', classroomId: 'C', teacherId: 'T', title: 'Fluids', note: null, startsAt: s, originalStartsAt: s, durationMin: 60, timeZone: NY,
    meetingUrl: null, status: 'SCHEDULED', sequence: 0, classroom: { name: 'MCAT' }, teacher: { id: 'T', name: 'Teach Er', email: 't@x.com' },
    invites: [{ userId: 'amy', user: user('amy'), removedAt: null, emailedAt: new Date(), emailStatus: 'SENT' }],
  }))
})

describe('adding a student to a changed series', () => {
  it('skips the cancelled week and still reaches the last one', async () => {
    rowsOf()[2].status = 'CANCELLED'
    expect((await add('r0', 'bob'))?.status).toBe(200)
    expect(rules()).toEqual([
      'DTSTART;TZID=America/New_York:20270105T190000',
      'RRULE:FREQ=WEEKLY;BYDAY=TU;COUNT=5',
      'EXDATE;TZID=America/New_York:20270119T190000',
    ])
  })
  it('skips a later week that was moved to before the one they join from', async () => {
    rowsOf()[3].startsAt = new Date('2027-01-06T00:30:00Z')
    expect((await add('r1', 'bob'))?.status).toBe(200)
    expect(rules()).toEqual([
      'DTSTART;TZID=America/New_York:20270112T190000',
      'RRULE:FREQ=WEEKLY;BYDAY=TU;COUNT=4',
      'EXDATE;TZID=America/New_York:20270126T190000',
    ])
  })
})

describe('a cancellation email that did not go out', () => {
  it('stays owed until it is sent, then is owed no more', async () => {
    db.fail = true
    await DELETE(new NextRequest('http://x/?scope=one', { method: 'DELETE' }), ctx('r1'))
    const owed = await listOwedCancellations('T')
    expect(owed.map((o) => [o.userId, o.sessionIds])).toEqual([['amy', ['r1']]])
    db.fail = false
    expect((await (await retry())!.json()).email).toMatchObject({ sent: 1, failed: [], pending: 0 })
    expect(db.sent[0].attachments[0].content).toContain('EXDATE;TZID=America/New_York:20270112T190000')
    expect(await listOwedCancellations('T')).toEqual([])
  })
  it('nobody is owed one after a cancellation that was sent', async () => {
    await DELETE(new NextRequest('http://x/?scope=one', { method: 'DELETE' }), ctx('r1'))
    expect(await listOwedCancellations('T')).toEqual([])
  })
})

it('a series across the March clock change does not name one offset', () => {
  const at = (d: string) => occurrences({ date: d, time: '19:00', timeZone: NY })[0]
  expect(formatSeries([at('2027-03-09'), at('2027-03-16')], NY)).toBe('Tuesdays at 7:00 PM ET, Mar 9 to Mar 16 (2 sessions)')
})
