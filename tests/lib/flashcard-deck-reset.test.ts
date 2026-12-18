/**
 * "Reset deck" (owner, 2026-12-18): a subject or every subject, emptied or
 * made new again, confirmed by typing "reset". After an empty reset only work
 * done since the reset earns a topic's cards back.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'
import {
  ALL_SUBJECTS,
  deckResetDoneMessage,
  deckResetModeCopy,
  isDeckResetConfirmed,
} from '@/lib/flashcard-deck-reset-shared'

const mockResets = vi.fn()
const mockQuiz = vi.fn()
const mockProgress = vi.fn()
const mockCreateMany = vi.fn()
const mockHeld = vi.fn()
const mockDelete = vi.fn()
const mockUpdate = vi.fn()
const mockResetCreate = vi.fn()

vi.mock('@/lib/prisma', () => {
  const tx = {
    flashcardProgress: { deleteMany: (...a: unknown[]) => mockDelete(...a), updateMany: (...a: unknown[]) => mockUpdate(...a) },
    flashcardDeckReset: { create: (...a: unknown[]) => mockResetCreate(...a) },
  }
  return {
    prisma: {
      flashcardDeckReset: { findMany: (...a: unknown[]) => mockResets(...a) },
      topic: {
        findUnique: vi.fn().mockResolvedValue({
          id: 'topic-1', title: 'Fluids Part 1', textContent: '', exampleProblems: [],
          flashcards: [{ id: 'c1', examYield: null, createdAt: new Date('2026-01-01') }],
          category: { course: { slug: 'mcat-prep' } },
        }),
      },
      topicProgress: { findUnique: (...a: unknown[]) => mockProgress(...a) },
      exitQuizAttempt: { findFirst: (...a: unknown[]) => mockQuiz(...a) },
      slideDeck: { findFirst: vi.fn().mockResolvedValue(null) },
      user: { findUnique: vi.fn().mockResolvedValue({ flashcardNewPerDay: 100, lessonIncludeLowYield: false }) },
      videoLesson: { findMany: vi.fn().mockResolvedValue([]) },
      videoLessonProgress: { findMany: vi.fn().mockResolvedValue([]) },
      flashcard: { createMany: vi.fn(), findMany: vi.fn().mockResolvedValue([]) },
      flashcardProgress: {
        createMany: (...a: unknown[]) => mockCreateMany(...a),
        count: vi.fn().mockResolvedValue(1),
        findMany: (...a: unknown[]) => mockHeld(...a),
      },
      $transaction: (fn: (t: typeof tx) => Promise<unknown>) => fn(tx),
    },
  }
})
vi.mock('@/lib/study-context', () => ({
  PERSONAL_CONTEXT: 'personal',
  courseSlugOfContext: (k: string) => (k.startsWith('course:') ? k.slice(7) : null),
  resolveUnlockContexts: vi.fn().mockResolvedValue({ contexts: ['personal'], activeContext: 'personal' }),
}))
vi.mock('@/data/exit-quizzes', () => ({ hasExitQuiz: () => true }))

const RESET_AT = new Date('2026-12-18T12:00:00Z')

beforeEach(() => {
  vi.clearAllMocks()
  mockCreateMany.mockResolvedValue({ count: 1 })
  mockProgress.mockResolvedValue({ status: 'COMPLETED', masteryLevel: 1, masteredParts: null, lastAccessed: new Date('2026-11-01') })
  mockQuiz.mockResolvedValue({ id: 'q1' })
  mockResets.mockResolvedValue([])
})

describe('typed confirmation', () => {
  it('accepts "reset" in any case with spaces around it, and nothing else', () => {
    expect(isDeckResetConfirmed('reset')).toBe(true)
    expect(isDeckResetConfirmed('  RESET ')).toBe(true)
    expect(isDeckResetConfirmed('rese')).toBe(false)
    expect(isDeckResetConfirmed('reset deck')).toBe(false)
    expect(isDeckResetConfirmed('')).toBe(false)
    expect(isDeckResetConfirmed(null)).toBe(false)
  })
})

describe('the two kinds of reset say plainly what they do', () => {
  it('names the subject, the card count and how cards return', () => {
    const empty = deckResetModeCopy('empty', 'MCAT Prep', 98)
    expect(empty.title).toBe('Empty the deck')
    expect(empty.detail).toContain('Removes your 98 cards in MCAT Prep')
    expect(empty.detail).toContain('exit quiz again')
    expect(empty.button).toBe('Empty my MCAT Prep cards')
    const fresh = deckResetModeCopy('fresh', 'MCAT Prep', 1)
    expect(fresh.detail).toContain('Keeps your 1 card in MCAT Prep')
    expect(fresh.detail).toContain('new again')
    expect(fresh.button).toBe('Start my MCAT Prep cards over')
    expect(deckResetModeCopy('empty', 'all subjects', 1940, true).button).toBe('Empty all my cards')
    expect(deckResetDoneMessage('fresh', 'SAT Prep', 12)).toBe('Done. 12 cards in SAT Prep are new again.')
  })
  it('has no em dashes (student-facing copy)', () => {
    for (const m of ['empty', 'fresh'] as const) expect(JSON.stringify(deckResetModeCopy(m, 'X', 2))).not.toContain('—')
  })
})

describe('which topics a reset covers', () => {
  it('all subjects covers everything; a course covers its own and included topics only', async () => {
    const { resetCoversCourse } = await import('@/lib/flashcard-deck-reset')
    expect(resetCoversCourse(ALL_SUBJECTS, 'sat-prep')).toBe(true)
    expect(resetCoversCourse('mcat-prep', 'mcat-prep')).toBe(true)
    expect(resetCoversCourse('mcat-prep', 'sat-prep')).toBe(false)
    // AP Calculus BC holds the AB topics, so a BC reset clears AB cards too, but not the reverse.
    expect(resetCoversCourse('ap-calculus-bc', 'ap-calculus-ab')).toBe(true)
    expect(resetCoversCourse('ap-calculus-ab', 'ap-calculus-bc')).toBe(false)
  })
  it('the default subject is the subject deck the student is on, if they hold cards in it', async () => {
    const { defaultResetSubject } = await import('@/lib/flashcard-deck-reset')
    const subjects = [{ courseSlug: 'mcat-prep', name: 'MCAT', cards: 3 }]
    expect(defaultResetSubject('course:mcat-prep', subjects)).toBe('mcat-prep')
    expect(defaultResetSubject('personal', subjects)).toBeNull()
    expect(defaultResetSubject('course:sat-prep', subjects)).toBeNull()
  })
})

describe('resetFlashcardDeck', () => {
  it('empty: removes the subject\'s cards from every deck and records the reset', async () => {
    mockHeld.mockResolvedValue([{ flashcardId: 'a' }, { flashcardId: 'b' }])
    const { resetFlashcardDeck } = await import('@/lib/flashcard-deck-reset')
    const r = await resetFlashcardDeck('u1', 'mcat-prep', 'empty')
    expect(r.cards).toBe(2)
    expect(mockDelete).toHaveBeenCalledWith({ where: { userId: 'u1', flashcardId: { in: ['a', 'b'] } } })
    expect(mockUpdate).not.toHaveBeenCalled()
    expect(mockResetCreate.mock.calls[0][0].data).toMatchObject({ userId: 'u1', courseSlug: 'mcat-prep', mode: 'empty', cards: 2 })
    // Only that subject's cards were looked up.
    expect(mockHeld.mock.calls[0][0].where.flashcard).toBeDefined()
  })
  it('fresh: keeps the cards and makes them new; all subjects looks at every card', async () => {
    mockHeld.mockResolvedValue([{ flashcardId: 'a' }])
    const { resetFlashcardDeck } = await import('@/lib/flashcard-deck-reset')
    await resetFlashcardDeck('u1', ALL_SUBJECTS, 'fresh')
    expect(mockDelete).not.toHaveBeenCalled()
    const data = mockUpdate.mock.calls[0][0].data
    expect(data).toMatchObject({ interval: 0, repetitions: 0, reviewCount: 0, isMinuteInterval: false, fsrsStability: null, fsrsDifficulty: null })
    expect(mockHeld.mock.calls[0][0].where).toEqual({ userId: 'u1' })
  })
})

describe('earning cards back after an empty reset', () => {
  it('with no reset, an old exit quiz still unlocks (unchanged rule)', async () => {
    const { maybeUnlockFlashcards } = await import('@/lib/flashcard-unlock')
    const r = await maybeUnlockFlashcards('u1', 'mcat-physics-mechanics-fluids-mcat')
    expect(r.unlocked).toBe(true)
    expect(mockQuiz.mock.calls[0][0].where.completedAt).toBeUndefined()
  })
  it('after a reset, only an exit quiz taken since the reset counts', async () => {
    mockResets.mockResolvedValue([{ courseSlug: 'mcat-prep', resetAt: RESET_AT }])
    mockQuiz.mockResolvedValue(null) // no attempt after the reset
    const { maybeUnlockFlashcards } = await import('@/lib/flashcard-unlock')
    const r = await maybeUnlockFlashcards('u1', 'mcat-physics-mechanics-fluids-mcat')
    expect(r.unlocked).toBe(false)
    expect(mockQuiz.mock.calls[0][0].where.completedAt).toEqual({ gt: RESET_AT })
    expect(mockCreateMany).not.toHaveBeenCalled()
  })
  it('a reset of another subject does not matter', async () => {
    mockResets.mockResolvedValue([{ courseSlug: 'sat-prep', resetAt: RESET_AT }])
    const { maybeUnlockFlashcards } = await import('@/lib/flashcard-unlock')
    const r = await maybeUnlockFlashcards('u1', 'mcat-physics-mechanics-fluids-mcat')
    expect(r.unlocked).toBe(true)
    expect(mockQuiz.mock.calls[0][0].where.completedAt).toBeUndefined()
  })
  it('a retaken quiz after the reset earns the cards back', async () => {
    mockResets.mockResolvedValue([{ courseSlug: ALL_SUBJECTS, resetAt: RESET_AT }])
    const { maybeUnlockFlashcards } = await import('@/lib/flashcard-unlock')
    const r = await maybeUnlockFlashcards('u1', 'mcat-physics-mechanics-fluids-mcat')
    expect(r.unlocked).toBe(true)
    expect(mockCreateMany).toHaveBeenCalled()
  })
})
