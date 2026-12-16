/**
 * The public stats and the admin retention report count real students and real
 * work: no demo-class sample students, no unlocked-but-never-reviewed cards.
 */
import { beforeEach, expect, it, vi } from 'vitest'
import { REAL_USER } from '@/lib/ai-opponent'

const calls = vi.hoisted(() => ({ log: [] as { model: string; method: string; args: { where?: Record<string, unknown> } | undefined }[] }))
vi.mock('next/cache', () => ({ unstable_cache: (fn: unknown) => fn }))
vi.mock('@/lib/redis', () => ({ cached: (_k: string, _t: number, fn: () => unknown) => fn() }))
vi.mock('@/lib/auth-guard', () => ({ requireAdmin: async () => ({ user: { id: 'admin' } }) }))
vi.mock('@/lib/prisma', () => ({
  prisma: new Proxy({}, {
    get: (_t, model: string) => new Proxy({}, {
      get: (_m, method: string) => async (args: never) => {
        calls.log.push({ model, method, args })
        if (method === 'count') return model === 'flashcardReviewLog' ? 7 : 100
        return model === 'user' ? [{ id: 'u', createdAt: new Date() }] : []
      },
    }),
  }),
}))
const call = (model: string) => calls.log.find((c) => c.model === model)
beforeEach(() => { calls.log = [] })

it('public stats: reviews are ratings given, by real students', async () => {
  const { GET } = await import('@/app/api/stats/route')
  expect((await (await GET()).json()).flashcardsReviewed).toBe(7)
  expect(call('flashcardProgress')).toBeUndefined()
  expect(call('flashcardReviewLog')?.args?.where).toEqual({ user: REAL_USER })
  expect(call('topicProgress')?.args?.where).toEqual({ user: REAL_USER })
})

it('retention: no demo students, unseen cards, or assignments completed from earlier work', async () => {
  const { GET } = await import('@/app/api/admin/retention/route')
  expect((await GET())?.status).toBe(200)
  expect(call('user')?.args?.where).toMatchObject({ isDemo: false })
  expect(call('flashcardProgress')?.args?.where).toMatchObject({ reviewCount: { gt: 0 } })
  expect(call('assignmentSubmission')?.args?.where).toMatchObject({ attempts: { gt: 0 } })
})
