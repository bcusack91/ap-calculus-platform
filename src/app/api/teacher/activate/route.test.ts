import { beforeEach, describe, expect, it, vi } from 'vitest'

const h = vi.hoisted(() => ({ user: {} as Record<string, unknown>, update: vi.fn() }))
vi.mock('@/lib/auth', () => ({ auth: async () => ({ user: { id: 'u' } }) }))
vi.mock('@/lib/prisma', () => ({ prisma: { user: { findUnique: async () => h.user, update: h.update } } }))
import { POST } from './route'

const activate = (attest = true) => POST(new Request('http://x', { method: 'POST', body: JSON.stringify({ attest }) }) as never)
const year = new Date().getFullYear()
beforeEach(() => h.update.mockReset())

describe('teacher activation', () => {
  it.each([year - 10, year - 14, year - 17])('refuses a birth year of %i', async (birthYear) => {
    h.user = { role: 'FREE', birthYear }
    const res = await activate()
    expect(res.status).toBe(403)
    expect((await res.json()).code).toBe('UNDER_18')
    expect(h.update).not.toHaveBeenCalled()
  })
  it.each([null, year - 18, year - 40])('allows %s with the attestation', async (birthYear) => {
    h.user = { role: 'FREE', birthYear }
    expect((await activate()).status).toBe(200)
    expect(h.update).toHaveBeenCalledTimes(1)
    expect((await activate(false)).status).toBe(400)
  })
})
