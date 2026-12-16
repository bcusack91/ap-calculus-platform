import { beforeEach, describe, expect, it, vi } from 'vitest'

/**
 * Owner, Dec 2026: a perfect entrance quiz finishes the assignment, the same
 * as passing the exit quiz. Reading a lesson to the end does not.
 */
const { recordAssignmentCompletion, recordAssignmentStarted, prisma } = vi.hoisted(() => ({
  recordAssignmentCompletion: vi.fn(async () => undefined),
  recordAssignmentStarted: vi.fn(async () => undefined),
  prisma: {
    $transaction: vi.fn(),
    $queryRaw: vi.fn(async () => []),
    topic: { findMany: vi.fn(), findUnique: vi.fn(async () => null) },
    exitQuizAttempt: { findMany: vi.fn(async () => [] as unknown[]) },
    topicProgress: {
      findUnique: vi.fn(async () => null),
      findMany: vi.fn(),
      upsert: vi.fn(async ({ create }: { create: object }) => create),
    },
  },
}))
vi.mock('@/lib/prisma', () => ({ prisma }))
vi.mock('@/lib/redis', () => ({ invalidateCache: vi.fn(), dashboardCacheKey: (id: string) => id }))
vi.mock('@/lib/streak', () => ({ touchDailyStreak: vi.fn() }))
vi.mock('@/lib/assignment-autocomplete', async (original) => ({
  ...(await original<typeof import('@/lib/assignment-autocomplete')>()),
  recordAssignmentCompletion,
  recordAssignmentStarted,
}))

import { applyLessonProgress } from '@/lib/lesson-progress'
import { clearedTopics } from '@/lib/assignment-autocomplete'
import { getInteractiveTopicConfig } from '@/data/interactive-lessons/registry'

const SLUG = 'sat-linear-equations-solving'
const PARTS = getInteractiveTopicConfig(SLUG)!.parts.map((_, i) => i + 1)
const topic = { id: 't1', slug: SLUG }

beforeEach(() => {
  prisma.$transaction.mockImplementation(async (fn: (tx: unknown) => unknown) => fn(prisma))
  recordAssignmentCompletion.mockClear()
  recordAssignmentStarted.mockClear()
})

describe('saving lesson progress', () => {
  it('a perfect entrance quiz completes the assignment at 100%', async () => {
    expect(PARTS.length).toBeGreaterThan(1)
    await applyLessonProgress({ userId: 'u', topic, masteryLevel: 1, status: 'MASTERED', isPartCompletion: true, masteredParts: PARTS })
    expect(recordAssignmentCompletion).toHaveBeenCalledWith({ userId: 'u', topicSlug: SLUG, types: ['INTERACTIVE_LESSON', 'QUIZ'], score: 1 })
    expect(recordAssignmentStarted).not.toHaveBeenCalled()
  })

  it.each([
    ['reading the lesson to the end', { masteryLevel: 1, status: 'MASTERED' as const }],
    ['testing out of only some parts', { masteryLevel: 0.5, status: 'IN_PROGRESS' as const, masteredParts: PARTS.slice(0, -1) }],
    ['claiming full mastery with a part missing', { masteryLevel: 1, status: 'MASTERED' as const, masteredParts: PARTS.slice(0, -1) }],
  ])('%s only marks it in progress', async (_, save) => {
    await applyLessonProgress({ userId: 'u', topic, ...save })
    expect(recordAssignmentCompletion).not.toHaveBeenCalled()
    expect(recordAssignmentStarted).toHaveBeenCalledOnce()
  })
})

describe('topics cleared within a several-topic assignment', () => {
  const cleared = async (progress: object, exits: object[] = []) => {
    prisma.topic.findMany.mockResolvedValueOnce([topic])
    prisma.topicProgress.findMany.mockResolvedValueOnce([{ userId: 'u', topicId: 't1', masteredParts: null, ...progress }])
    prisma.exitQuizAttempt.findMany.mockResolvedValueOnce(exits)
    return (await clearedTopics('u', [SLUG], 0.8)).has(SLUG)
  }
  it('counts a perfect entrance quiz', async () => expect(await cleared({ masteryLevel: 1, masteredParts: PARTS })).toBe(true))
  it('counts a passed exit quiz', async () => expect(await cleared({ masteryLevel: 1 }, [{ userId: 'u', topicSlug: SLUG, score: 8, totalQuestions: 10 }])).toBe(true))
  it('does not count a lesson read without its exit quiz', async () => expect(await cleared({ masteryLevel: 1 })).toBe(false))
})
