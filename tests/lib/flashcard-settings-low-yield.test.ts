/**
 * The low-yield opt-in rides on the existing per-user flashcard settings. It
 * is a strict boolean: anything looser ("yes", 1, null) would silently change
 * which cards a student is served.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'

const mockFindUnique = vi.fn()
const mockUpdate = vi.fn()
const mockProgressFindFirst = vi.fn()

vi.mock('@/lib/auth', () => ({ auth: async () => ({ user: { id: 'student-1' } }) }))
vi.mock('@/lib/prisma', () => ({
  prisma: {
    user: {
      findUnique: (...a: unknown[]) => mockFindUnique(...a),
      update: (...a: unknown[]) => mockUpdate(...a),
    },
    flashcardProgress: {
      findFirst: (...a: unknown[]) => mockProgressFindFirst(...a),
    },
  },
}))

const stored = {
  flashcardNewPerDay: null,
  flashcardMaxReviewsPerDay: null,
  flashcardIncludeMediumYield: true,
  flashcardIncludeLowYield: false,
  flashcardScheduler: 'standard',
  flashcardDesiredRetention: null,
}

beforeEach(() => {
  vi.clearAllMocks()
  mockFindUnique.mockResolvedValue(stored)
  mockUpdate.mockImplementation(async ({ data }: { data: Record<string, unknown> }) => ({ ...stored, ...data }))
  mockProgressFindFirst.mockResolvedValue(null)
})

async function patch(body: unknown) {
  const { PATCH } = await import('@/app/api/flashcards/settings/route')
  return PATCH(new Request('http://localhost/api/flashcards/settings', { method: 'PATCH', body: JSON.stringify(body) }))
}

describe('GET /api/flashcards/settings', () => {
  it('reports the opt-in, defaulting to false', async () => {
    const { GET } = await import('@/app/api/flashcards/settings/route')
    const res = await GET()
    expect(res.status).toBe(200)
    const json = await res.json()
    expect(json.includeLowYield).toBe(false)
    expect(json.includeMediumYield).toBe(true)
  })

  it('reports whether the student has yield-tiered (MCAT) cards, so the UI can hide the toggles', async () => {
    const { GET } = await import('@/app/api/flashcards/settings/route')
    expect((await (await GET()).json()).hasYieldCards).toBe(false)
    expect(mockProgressFindFirst).toHaveBeenLastCalledWith(
      expect.objectContaining({ where: { userId: 'student-1', flashcard: { examYield: { not: null } } } }),
    )
    mockProgressFindFirst.mockResolvedValue({ id: 'p1' })
    expect((await (await GET()).json()).hasYieldCards).toBe(true)
  })
})

describe('PATCH /api/flashcards/settings includeLowYield', () => {
  it('accepts true and false', async () => {
    for (const value of [true, false]) {
      const res = await patch({ includeLowYield: value })
      expect(res.status).toBe(200)
      expect(mockUpdate).toHaveBeenLastCalledWith(
        expect.objectContaining({ data: { flashcardIncludeLowYield: value } }),
      )
      expect((await res.json()).includeLowYield).toBe(value)
    }
  })

  it.each([['yes'], [1], [null], ['true']])('rejects %j without writing', async (value) => {
    const res = await patch({ includeLowYield: value })
    expect(res.status).toBe(400)
    expect(mockUpdate).not.toHaveBeenCalled()
  })

  it('accepts the medium-yield opt-out as a strict boolean too', async () => {
    const res = await patch({ includeMediumYield: false })
    expect(res.status).toBe(200)
    expect(mockUpdate).toHaveBeenLastCalledWith(expect.objectContaining({ data: { flashcardIncludeMediumYield: false } }))
    expect((await patch({ includeMediumYield: 'no' })).status).toBe(400)
  })

  it('leaves the opt-in alone when the field is omitted', async () => {
    const res = await patch({ newPerDay: 50 })
    expect(res.status).toBe(200)
    const data = mockUpdate.mock.calls[0][0].data
    expect(data).not.toHaveProperty('flashcardIncludeLowYield')
  })
})

describe('advanced scheduling settings', () => {
  it('reports the standard scheduler and a 90% target by default', async () => {
    const { GET } = await import('@/app/api/flashcards/settings/route')
    const json = await (await GET()).json()
    expect(json.scheduler).toBe('standard')
    expect(json.desiredRetention).toBe(0.9)
    expect(json.bounds.desiredRetention).toEqual({ min: 0.7, max: 0.97, default: 0.9 })
  })

  it('switches to FSRS and back', async () => {
    const res = await patch({ scheduler: 'fsrs' })
    expect(res.status).toBe(200)
    expect(mockUpdate).toHaveBeenLastCalledWith(expect.objectContaining({ data: { flashcardScheduler: 'fsrs' } }))
    expect((await res.json()).scheduler).toBe('fsrs')
    await patch({ scheduler: 'standard' })
    expect(mockUpdate).toHaveBeenLastCalledWith(expect.objectContaining({ data: { flashcardScheduler: 'standard' } }))
  })

  it('rejects an unknown scheduler', async () => {
    for (const scheduler of ['sm2', '', null, true]) {
      expect((await patch({ scheduler })).status).toBe(400)
    }
    expect(mockUpdate).not.toHaveBeenCalled()
  })

  it('saves a target retention inside 70–97%, and null resets it', async () => {
    expect((await patch({ desiredRetention: 0.85 })).status).toBe(200)
    expect(mockUpdate).toHaveBeenLastCalledWith(expect.objectContaining({ data: { flashcardDesiredRetention: 0.85 } }))
    expect((await patch({ desiredRetention: null })).status).toBe(200)
    expect(mockUpdate).toHaveBeenLastCalledWith(expect.objectContaining({ data: { flashcardDesiredRetention: null } }))
  })

  it('rejects a target retention outside the bounds or not a number', async () => {
    for (const desiredRetention of [0.5, 0.99, 85, '0.9', true]) {
      expect((await patch({ desiredRetention })).status).toBe(400)
    }
    expect(mockUpdate).not.toHaveBeenCalled()
  })
})
