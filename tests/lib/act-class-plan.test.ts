/**
 * The teacher's ACT class plan and the student's own plan are the same plan,
 * and credit follows the student across tracks and from the old topics.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest'

type Row = Record<string, unknown>
const db = vi.hoisted(() => ({ diag: [] as Row[], topics: [] as { id: string; slug: string; title: string }[], progress: [] as Row[], exits: [] as Row[], override: null as string | null }))
vi.mock('@/lib/prisma', () => ({
  prisma: {
    diagnosticTest: {
      findFirst: async ({ where }: { where: { userId: string } }) => db.diag.find((d) => d.userId === where.userId) ?? null,
      findMany: async () => db.diag,
    },
    apTrackOverride: {
      findUnique: async () => (db.override ? { track: db.override } : null),
      findMany: async () => (db.override ? db.diag.map((d) => ({ userId: d.userId, track: db.override })) : []),
    },
    topic: { findMany: async ({ where }: { where: { slug: { in: string[] } } }) => db.topics.filter((t) => where.slug.in.includes(t.slug)) },
    topicProgress: { findMany: async ({ where }: { where: { userId: unknown; topicId: { in: string[] } } }) => db.progress.filter((p) => where.topicId.in.includes(p.topicId as string) && (typeof where.userId !== 'string' || where.userId === p.userId)) },
    exitQuizAttempt: { findMany: async ({ where }: { where: { userId: unknown; topicSlug: { in: string[] } } }) => db.exits.filter((e) => where.topicSlug.in.includes(e.topicSlug as string) && (typeof where.userId !== 'string' || where.userId === e.userId)) },
    classroomMember: { findMany: async () => [{ userId: 'u', nickname: null, user: { name: 'Ann' } }, { userId: 'v', nickname: null, user: { name: 'Bo' } }] },
  },
}))
vi.mock('@/lib/mcat-unit-test-server', () => ({ unitTestStatusFor: async () => null, passedUnitTestCycles: async () => new Set() }))
vi.mock('@/lib/teacher-auth', () => ({ requireClassroomAccess: async () => ({ user: { id: 't' } }) }))
vi.mock('@/lib/auth', () => ({ auth: async () => null }))

import { GET } from '@/app/api/teacher/classrooms/[id]/class-plan/route'
import { getInteractiveTopicConfig } from '@/data/interactive-lessons/registry'
import { buildActPlanStatus } from '@/lib/act-plan'
import { actPlanCreditSlugs, actPlanTopicsFor } from '@/lib/act-plan-rebuild'
import { ACT_REBUILD_TOPICS, ACT_TWIN_SLUGS } from '@/lib/act-rebuild-topics'
import { ACT_SPLIT_TOPICS, isSplitActTopic } from '@/lib/act-topic-split'

const REC = [
  { slug: 'act-english-punctuation-act', name: 'Punct', priority: 'medium' },
  { slug: 'act-algebra-equations-act', name: 'Algebra', priority: 'high' },
]
const diag = (userId: string, score: number) => ({
  id: `d-${userId}`, userId, createdAt: new Date(),
  results: { recommendedTopics: REC, mathScore: score, englishScore: score, readingScore: score, scienceScore: score },
})
const pass = (topicSlug: string, userId = 'u') => ({ userId, topicSlug, score: 9, totalQuestions: 10, completedAt: new Date() })
const classPlan = async () => {
  const res = await GET({ nextUrl: new URL('http://x/?course=act') } as never, { params: Promise.resolve({ id: 'c' }) })
  return res.json()
}
const done = async () => (await buildActPlanStatus('u')).summary!.completed

beforeEach(() => {
  db.topics = [...Object.keys(ACT_SPLIT_TOPICS), ...ACT_REBUILD_TOPICS.map((t) => t.slug), ...ACT_TWIN_SLUGS].map((slug) => ({ id: `id-${slug}`, slug, title: `T ${slug}` }))
  db.diag = [diag('u', 22)]
  db.progress = []
  db.exits = []
  db.override = null
})

describe('class plan vs the student’s own plan', () => {
  it('counts the same topics and the same passes', async () => {
    const before = await buildActPlanStatus('u')
    db.exits = before.recommendedTopics.map((t) => pass(t.slug))
    const own = await buildActPlanStatus('u')
    expect(own.summary).toEqual({ totalRecommended: 4, completed: 4, pending: 0 })
    const row = (await classPlan()).students.find((s: Row) => s.userId === 'u')
    expect(row).toMatchObject({ recommendedCount: 4, pendingCount: 0, canRetake: true })
  })

  it('teaches live base topics, with each track’s version grouped under them', async () => {
    db.diag = [diag('u', 30), diag('v', 22)]
    const { classTopics } = await classPlan()
    expect(classTopics).toHaveLength(4)
    for (const t of classTopics) {
      expect(isSplitActTopic(t.slug)).toBe(false)
      expect(ACT_TWIN_SLUGS.has(t.slug)).toBe(false)
      expect(t.studentCount).toBe(2)
      expect(t.lessonPath).toBe(`/topics/${t.slug}/interactive`)
      expect(t.name).toBe(`T ${t.slug}`)
    }
  })
})

describe('credit between tracks', () => {
  it('30+ passes clear the regular and the Foundations versions', async () => {
    db.diag = [diag('u', 30)]
    db.exits = (await buildActPlanStatus('u')).recommendedTopics.map((t) => pass(t.slug))
    expect(db.exits.every((e) => String(e.topicSlug).includes('thirty-plus'))).toBe(true)
    db.diag = [diag('u', 27)]
    expect(await done()).toBe(4)
    db.override = 'foundations'
    expect(await done()).toBe(4)
  })

  it('Foundations passes never count upward', async () => {
    db.diag = [diag('u', 12)]
    db.exits = (await buildActPlanStatus('u')).recommendedTopics.map((t) => pass(t.slug))
    expect(await done()).toBe(4)
    for (const score of [22, 30]) {
      db.diag = [diag('u', score)]
      expect(await done()).toBe(0)
    }
    for (const t of ACT_REBUILD_TOPICS) {
      expect(actPlanCreditSlugs(t.slug).some((s) => s.includes('-foundations-'))).toBe(false)
    }
  })
})

it('testing out of an old topic carries over to every topic that replaced it', async () => {
  const old = 'act-english-punctuation-act'
  const parts = getInteractiveTopicConfig(old)!.parts.map((_, i) => i + 1)
  db.progress = [{ userId: 'u', topicId: `id-${old}`, masteryLevel: 1, masteredParts: parts }]
  const cleared = (await buildActPlanStatus('u')).recommendedTopics.filter((t) => t.isSatisfied).map((t) => t.slug)
  expect(cleared).toEqual(ACT_SPLIT_TOPICS[old])
  // Reading the old lesson to the end is still not a test-out.
  db.progress = [{ userId: 'u', topicId: `id-${old}`, masteryLevel: 1, masteredParts: null }]
  expect(await done()).toBe(0)
})

it('the results screen’s own list is the plan’s list: topics, names, order', async () => {
  for (const score of [12, 22, 30]) {
    db.diag = [diag('u', score)]
    const pick = (t: { slug: string; name: string; priority: string }) => [t.slug, t.name, t.priority]
    expect(actPlanTopicsFor(db.diag[0].results).map(pick)).toEqual((await buildActPlanStatus('u')).recommendedTopics.map(pick))
  }
})
