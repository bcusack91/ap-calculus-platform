/**
 * The low-yield opt-in rides on the existing per-user flashcard settings. It
 * is a strict boolean: anything looser ("yes", 1, null) would silently change
 * which cards a student is served.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { Prisma } from '@prisma/client'
import { FSRS_WEIGHTS } from '@/lib/fsrs'

const mockFindUnique = vi.fn()
const mockUpdate = vi.fn()
const mockProgressFindFirst = vi.fn()
const mockMemberFindMany = vi.fn()
const mockLogFindMany = vi.fn()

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
    // The student's classes, for the scheduler lock (flashcard-scheduler-server.ts).
    classroomMember: { findMany: (...a: unknown[]) => mockMemberFindMany(...a) },
    flashcardReviewLog: { findMany: (...a: unknown[]) => mockLogFindMany(...a) },
  },
}))

const stored = {
  flashcardNewPerDay: null,
  flashcardMaxReviewsPerDay: null,
  flashcardIncludeMediumYield: true,
  flashcardIncludeLowYield: false,
  flashcardScheduler: 'standard',
  flashcardDesiredRetention: null,
  flashcardFsrsParams: null as unknown,
}
/** The student's row as the fake database holds it: updates stick. */
let row: Record<string, unknown> = { ...stored }

beforeEach(() => {
  vi.clearAllMocks()
  row = { ...stored }
  mockFindUnique.mockImplementation(async () => row)
  mockUpdate.mockImplementation(async ({ data }: { data: Record<string, unknown> }) => {
    // Prisma.DbNull clears a JSON column.
    for (const [k, v] of Object.entries(data)) row[k] = v === Prisma.DbNull ? null : v
    return row
  })
  mockProgressFindFirst.mockResolvedValue(null)
  mockMemberFindMany.mockResolvedValue([])
  mockLogFindMany.mockResolvedValue([])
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

const inClass = (lock: string | null, retention: number | null = null, name = 'Period 3') => ({
  classroom: { name, flashcardSchedulerLock: lock, flashcardLockRetention: retention },
})

describe('a class that sets the flashcard schedule', () => {
  it('no lock: the student’s own choice applies and classLock is null', async () => {
    const { GET } = await import('@/app/api/flashcards/settings/route')
    const json = await (await GET()).json()
    expect(json.classLock).toBeNull()
    // Only locked, active classes are asked for.
    expect(mockMemberFindMany).toHaveBeenLastCalledWith(
      expect.objectContaining({ where: { userId: 'student-1', isActive: true, classroom: { isActive: true, flashcardSchedulerLock: { not: null } } } }),
    )
  })

  it('an FSRS lock overrides a student on Standard, and their own choice is still reported', async () => {
    mockMemberFindMany.mockResolvedValue([inClass('fsrs', 0.95)])
    const { GET } = await import('@/app/api/flashcards/settings/route')
    const json = await (await GET()).json()
    expect(json.scheduler).toBe('fsrs')
    expect(json.desiredRetention).toBe(0.95)
    expect(json.classLock).toEqual({ mode: 'fsrs', desiredRetention: 0.95, className: 'Period 3' })
    expect(json.ownScheduler).toBe('standard')
  })

  it('a Standard lock overrides a student on FSRS', async () => {
    row.flashcardScheduler = 'fsrs'
    row.flashcardDesiredRetention = 0.8
    mockMemberFindMany.mockResolvedValue([inClass('standard')])
    const { GET } = await import('@/app/api/flashcards/settings/route')
    const json = await (await GET()).json()
    expect(json.scheduler).toBe('standard')
    expect(json.ownScheduler).toBe('fsrs')
    expect(json.ownDesiredRetention).toBe(0.8)
  })

  it('two locked classes: Standard wins; between FSRS classes the higher target wins', async () => {
    const { GET } = await import('@/app/api/flashcards/settings/route')
    mockMemberFindMany.mockResolvedValue([inClass('fsrs', 0.85, 'A'), inClass('standard', null, 'B'), inClass('fsrs', 0.95, 'C')])
    expect((await (await GET()).json()).classLock).toMatchObject({ mode: 'standard', className: 'B' })
    mockMemberFindMany.mockResolvedValue([inClass('fsrs', 0.85, 'A'), inClass('fsrs', 0.95, 'C')])
    expect((await (await GET()).json()).classLock).toEqual({ mode: 'fsrs', desiredRetention: 0.95, className: 'C' })
  })

  it('a locked student cannot change the scheduler or the target, but can still change limits', async () => {
    mockMemberFindMany.mockResolvedValue([inClass('standard')])
    const refused = await patch({ scheduler: 'fsrs' })
    expect(refused.status).toBe(409)
    expect((await refused.json()).error).toMatch(/Your teacher set the flashcard schedule for Period 3/)
    expect((await patch({ desiredRetention: 0.8 })).status).toBe(409)
    expect(mockUpdate).not.toHaveBeenCalled()
    expect((await patch({ newPerDay: 15 })).status).toBe(200)
  })
})

describe('a student’s own FSRS parameters', () => {
  const DAY = 86_400_000
  const T0 = Date.parse('2026-06-01T15:00:00Z')

  async function fit() {
    const { POST } = await import('@/app/api/flashcards/settings/optimize/route')
    return POST(new Request('http://localhost/api/flashcards/settings/optimize', { method: 'POST', body: JSON.stringify({ tzOffset: 300 }) }))
  }

  /** `cards` cards, each rated on the given days; a card is forgotten on every `againEvery`-th day-scale review. */
  function history(cards: number, days: number[], againEvery: number) {
    const logs: Record<string, unknown>[] = []
    let k = 0
    for (let c = 0; c < cards; c++) {
      days.forEach((day, i) => {
        const forgot = i > 0 && ++k % againEvery === 0
        logs.push({
          flashcardId: `card-${c}`,
          context: 'personal',
          rating: forgot ? 'AGAIN' : 'GOOD',
          reviewedAt: new Date(T0 + day * DAY),
          wasNew: i === 0,
          intervalBefore: i === 0 ? 0 : day - days[i - 1],
        })
      })
    }
    return logs
  }

  it('reports no fit by default and the minimum a fit needs', async () => {
    const { GET } = await import('@/app/api/flashcards/settings/route')
    const json = await (await GET()).json()
    expect(json.fsrsParams).toBeNull()
    expect(json.fsrsFitMinReviews).toBe(400)
  })

  it('too little history: says how many reviews are needed and stores nothing', async () => {
    mockLogFindMany.mockResolvedValue(history(10, [0, 1, 3, 8], 9))
    const json = await (await fit()).json()
    expect(json).toEqual({ status: 'too_few', reviews: 30, needed: 400 })
    expect(mockUpdate).not.toHaveBeenCalled()
    // Only this student's log is read.
    expect(mockLogFindMany).toHaveBeenLastCalledWith(expect.objectContaining({ where: { userId: 'student-1' } }))
  })

  it('a student who forgets far more than the defaults predict gets their own parameters, and the settings report them', async () => {
    // Forgets one review in three, even at gaps of a day or two.
    mockLogFindMany.mockResolvedValue(history(120, [0, 1, 3, 6, 10, 15], 3))
    const json = await (await fit()).json()
    expect(json.status).toBe('fitted')
    expect(json.reviews).toBe(600)
    const saved = row.flashcardFsrsParams as { w: number[]; reviews: number; lossBefore: number; lossAfter: number }
    expect(saved.w).toHaveLength(21)
    expect(saved.w).not.toEqual([...FSRS_WEIGHTS])
    expect(saved.lossAfter).toBeLessThan(saved.lossBefore)

    const { GET } = await import('@/app/api/flashcards/settings/route')
    const settings = await (await GET()).json()
    expect(settings.fsrsParams).toEqual({ fittedAt: json.fittedAt, reviews: 600 })
  }, 60_000)

  it('DELETE goes back to the default parameters', async () => {
    row.flashcardFsrsParams = { w: [...FSRS_WEIGHTS], at: '2026-12-01T00:00:00.000Z', reviews: 500, lossBefore: 0.4, lossAfter: 0.3 }
    const { DELETE } = await import('@/app/api/flashcards/settings/optimize/route')
    expect((await (await DELETE()).json()).status).toBe('default')
    expect(row.flashcardFsrsParams).toBeNull()
  })

  it('a malformed stored record is ignored (default parameters)', async () => {
    row.flashcardFsrsParams = { w: [1, 2, 3] }
    const { GET } = await import('@/app/api/flashcards/settings/route')
    expect((await (await GET()).json()).fsrsParams).toBeNull()
  })
})
