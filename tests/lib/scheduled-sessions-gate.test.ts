import { beforeEach, describe, expect, it, vi } from 'vitest'
import { NextRequest, NextResponse } from 'next/server'

const mocks = vi.hoisted(() => ({ sendEmail: vi.fn(), prisma: new Proxy({}, { get: () => { throw new Error('database touched before the admin check') } }) }))
vi.mock('@/lib/prisma', () => ({ prisma: mocks.prisma }))
vi.mock('@/lib/email-provider', () => ({ sendEmail: mocks.sendEmail }))
vi.mock('@/lib/auth-guard', () => ({ requireAdmin: async () => ({ error: NextResponse.json({ error: 'Forbidden' }, { status: 403 }) }) }))

import * as list from '@/app/api/teacher/sessions/route'
import * as test from '@/app/api/teacher/sessions/test/route'
import * as one from '@/app/api/teacher/sessions/[id]/route'
import * as owed from '@/app/api/teacher/sessions/cancellations/route'
import * as people from '@/app/api/teacher/sessions/[id]/people/route'

const req = (method: string) => new NextRequest('http://localhost/x', { method, ...(method === 'GET' || method === 'DELETE' ? {} : { body: '{}' }) })
const ctx = { params: Promise.resolve({ id: 'x' }) }

// Scheduling emails students, so it is limited to the admin account.
describe('scheduled sessions are admin only', () => {
  beforeEach(() => mocks.sendEmail.mockClear())
  it.each([
    ['GET list', () => list.GET()],
    ['POST create', () => list.POST(req('POST'))],
    ['POST test', () => test.POST(req('POST'))],
    ['PATCH edit', () => one.PATCH(req('PATCH'), ctx)],
    ['DELETE cancel', () => one.DELETE(req('DELETE'), ctx)],
    ['POST owed cancellations', () => owed.POST()],
    ['POST people', () => people.POST(req('POST'), ctx)],
  ])('%s refuses before touching anything', async (_name, call) => {
    expect((await call())?.status).toBe(403)
    expect(mocks.sendEmail).not.toHaveBeenCalled()
  })
})
