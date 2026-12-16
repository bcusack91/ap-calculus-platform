/**
 * Assignments on retired topics can be finished, and assignments whose topics
 * were cleared before they existed resolve (Fable review C3, A6, A7).
 */
import { beforeEach, describe, expect, it, vi } from 'vitest'

interface Sub { assignmentId: string; studentId: string; status: string; score: number | null; gradedManually: boolean; completedAt: Date | null; attempts: number; startedAt: Date | null }
interface Asg { id: string; classroomId: string; type: string; topicSlug: string | null; topicSlugs: string[] | null; requiredScore: number | null; groupId: string | null; isActive: boolean; createdAt: Date; maxAttempts: number; title: string }
const db = vi.hoisted(() => ({
  assignments: [] as Asg[], subs: [] as Sub[], exits: [] as Record<string, unknown>[], progress: [] as Record<string, unknown>[],
  groupMembers: [] as { groupId: string; memberId: string }[], created: [] as Record<string, unknown>[],
  upserts: [] as { assignmentId: string; score: number; completes: boolean }[], fail: false,
}))
const capture = vi.hoisted(() => vi.fn(async () => undefined))
vi.mock('@/lib/observability', () => ({ captureServerError: capture }))
vi.mock('@/lib/auth', () => ({ auth: async () => ({ user: { id: 'u' } }) }))
vi.mock('@/lib/teacher-auth', () => ({ requireClassroomAccess: async () => ({ user: { id: 't' } }) }))
vi.mock('@/lib/prisma', () => {
  const has = (w: { in: string[] } | undefined, v: unknown) => !w || w.in.includes(v as string)
  return {
    prisma: {
      classroomMember: { count: async () => 1, findMany: async () => {
        if (db.fail) throw new Error('db down')
        return [{ id: 'm-u', userId: 'u', classroomId: 'c', classroom: { id: 'c', name: 'C', teacher: null } }]
      } },
      classroomGroupMember: { findMany: async () => db.groupMembers.map((g) => ({ ...g, group: { name: 'G' }, member: { userId: 'u' } })) },
      assignment: {
        findMany: async ({ where }: { where: { type?: { in: string[] }; id?: { in: string[] } } }) =>
          db.assignments.filter((a) => a.isActive && has(where.type, a.type) && has(where.id, a.id)).map((a) => ({
            ...a, classroom: { id: 'c', name: 'C', teacher: null }, group: null,
            submissions: db.subs.filter((s) => s.assignmentId === a.id).map((s) => ({ ...s, id: 's', student: { id: s.studentId } })),
          })),
        create: async ({ data }: { data: Record<string, unknown> }) => {
          db.created.push(data)
          const row = { id: 'new', isActive: true, createdAt: new Date('2026-12-01'), ...data } as unknown as Asg
          db.assignments.push(row)
          return row
        },
      },
      assignmentSubmission: {
        findMany: async ({ where }: { where: { assignmentId: { in: string[] } } }) => db.subs.filter((s) => has(where.assignmentId, s.assignmentId)),
        updateMany: async ({ where, data }: { where: { assignmentId: string; studentId: string }; data: Partial<Sub> }) => {
          const hit = db.subs.filter((s) => s.assignmentId === where.assignmentId && s.studentId === where.studentId && s.status !== 'COMPLETED' && !s.gradedManually)
          hit.forEach((s) => Object.assign(s, data))
          return { count: hit.length }
        },
        createMany: async ({ data }: { data: Partial<Sub>[] }) => {
          for (const d of data) db.subs.push({ score: null, gradedManually: false, completedAt: null, attempts: 0, startedAt: null, ...d } as Sub)
          return { count: data.length }
        },
      },
      topic: { findMany: async ({ where }: { where: { slug: { in: string[] } } }) => where.slug.in.map((slug) => ({ id: `id-${slug}`, slug, title: `T ${slug}` })) },
      topicProgress: { findMany: async ({ where }: { where: { topicId: { in: string[] } } }) => db.progress.filter((p) => has(where.topicId, p.topicId)) },
      exitQuizAttempt: { findMany: async ({ where }: { where: { topicSlug: { in: string[] } } }) => db.exits.filter((e) => has(where.topicSlug, e.topicSlug)) },
      scheduledCompetition: { findMany: async () => [] },
      $executeRaw: async (_sql: TemplateStringsArray, ...v: unknown[]) => {
        db.upserts.push({ assignmentId: v[1] as string, score: v[4] as number, completes: v[3] === 'COMPLETED' })
        return 1
      },
    },
  }
})

import { recordAssignmentCompletion, recordAssignmentStarted, recordCompetitiveAssignment, recordCourseWorkCompletion, settleClearedAssignments } from '@/lib/assignment-autocomplete'
import { liveTopicSlugs, retiredTopicSuccessors, topicUnits } from '@/lib/topic-credit'
import { ACT_SPLIT_TOPICS } from '@/lib/act-topic-split'
import { SAT_SPLIT_TOPICS } from '@/lib/sat-topic-split'
import { MCAT_SPLIT_TOPICS } from '@/lib/mcat-topic-split'
import { isLegacyTopicSlug } from '@/lib/legacy-topic-redirects'

const CREATED = new Date('2026-12-01T00:00:00Z')
const asg = (over: Partial<Asg>): Asg => ({ id: 'a', classroomId: 'c', type: 'INTERACTIVE_LESSON', topicSlug: null, topicSlugs: null, requiredScore: 0.8, groupId: null, isActive: true, createdAt: CREATED, maxAttempts: 9999, title: 'A', ...over })
const sub = (over: Partial<Sub> = {}): Sub => ({ assignmentId: 'a', studentId: 'u', status: 'NOT_STARTED', score: null, gradedManually: false, completedAt: null, attempts: 0, startedAt: null, ...over })
const pass = (topicSlug: string, at = '2026-11-01T00:00:00Z', score = 9) => ({ userId: 'u', topicSlug, score, totalQuestions: 10, completedAt: new Date(at) })
const submitQuiz = async (topicSlug: string, score = 0.9) => {
  await recordAssignmentCompletion({ userId: 'u', topicSlug, types: ['QUIZ', 'INTERACTIVE_LESSON'], score })
  if (score >= 0.8) db.exits.push(pass(topicSlug, '2026-12-05T00:00:00Z', score * 10))
  return db.upserts.at(-1)
}
const settle = () => settleClearedAssignments({ classroomIds: ['c'] })

beforeEach(() => {
  Object.assign(db, { assignments: [], subs: [], exits: [], progress: [], groupMembers: [], created: [], upserts: [], fail: false })
  capture.mockClear()
})

describe('which topics stand in for a retired one', () => {
  it('always live ones, and never for a topic that is live', () => {
    for (const old of [...Object.keys(ACT_SPLIT_TOPICS), ...Object.keys(SAT_SPLIT_TOPICS), ...Object.keys(MCAT_SPLIT_TOPICS), 'power-rule']) {
      const live = retiredTopicSuccessors(old)
      expect(live.length, old).toBeGreaterThan(0)
      expect(live.filter(isLegacyTopicSlug), old).toEqual([])
      expect(liveTopicSlugs(live)).toEqual(live)
    }
    expect(liveTopicSlugs(['act-functions-act', 'sat-circles-coordinate-geometry'])).toEqual(['act-functions-act', 'sat-circles-coordinate-geometry'])
  })

  it('follows each course’s plan: all successors for ACT and SAT, the first for MCAT', () => {
    const slugs = (s: string) => topicUnits([s]).map((u) => u.slug)
    expect(slugs('act-algebra-equations-act')).toEqual(ACT_SPLIT_TOPICS['act-algebra-equations-act'])
    expect(slugs('sat-quadratic-equations')).toEqual(SAT_SPLIT_TOPICS['sat-quadratic-equations'])
    const mcat = 'mcat-physics-electricity-circuits-mcat'
    expect(slugs(mcat)).toEqual([MCAT_SPLIT_TOPICS[mcat][0]])
  })
})

describe('passing a successor credits an assignment on the retired topic', () => {
  it('ACT: partial credit, then complete once every successor is passed', async () => {
    db.assignments = [asg({ topicSlug: 'act-algebra-equations-act' })]
    expect(await submitQuiz('act-linear-equations-inequalities-act')).toEqual({ assignmentId: 'a', score: 0.5, completes: false })
    // The 30+ version counts for the regular topic.
    expect(await submitQuiz('act-systems-word-problems-thirty-plus-act')).toEqual({ assignmentId: 'a', score: 1, completes: true })
  })

  it('SAT and MCAT, and merged AP rows', async () => {
    db.assignments = [asg({ topicSlug: 'sat-systems-linear-equations' })]
    expect((await submitQuiz('sat-systems-of-equations'))?.completes).toBe(true)
    db.assignments = [asg({ topicSlug: 'mcat-physics-electricity-circuits-mcat' })]
    expect((await submitQuiz('mcat-physics-electricity-dc-circuits-mcat'))?.completes).toBe(true)
    db.assignments = [asg({ topicSlug: 'power-rule' })]
    expect((await submitQuiz('basic-differentiation-rules-calcab'))?.completes).toBe(true)
  })

  it('a failed quiz, a Foundations pass and an unrelated topic do not complete it', async () => {
    db.assignments = [asg({ topicSlug: 'act-conflicting-viewpoints' })]
    expect((await submitQuiz('act-science-conflicting-viewpoints-act', 0.5))?.completes).toBe(false)
    db.upserts = []
    await submitQuiz('act-science-conflicting-viewpoints-foundations-act')
    await submitQuiz('act-functions-act')
    expect(db.upserts).toEqual([])
  })
})

describe('topics cleared before the assignment', () => {
  it('completes it, dated no earlier than the assignment, with no attempt counted', async () => {
    db.assignments = [asg({ topicSlug: 'sat-agreement', topicSlugs: ['sat-agreement', 'sat-transitions'] })]
    db.subs = [sub()]
    db.exits = [pass('sat-agreement'), pass('sat-transitions')]
    expect(await settle()).toEqual([{ assignmentId: 'a', studentId: 'u' }])
    expect(db.subs[0]).toMatchObject({ status: 'COMPLETED', score: 1, completedAt: CREATED, attempts: 0, startedAt: null })
    expect(await settle()).toEqual([])
  })

  it('dates it when the last topic was first cleared, if that was later', async () => {
    db.assignments = [asg({ topicSlug: 'act-algebra-equations-act' })]
    db.subs = [sub({ status: 'IN_PROGRESS' })]
    db.exits = [pass('act-linear-equations-inequalities-act'), pass('act-systems-word-problems-act', '2026-12-04T00:00:00Z'), pass('act-systems-word-problems-act', '2026-12-09T00:00:00Z')]
    await settle()
    expect(db.subs[0].completedAt).toEqual(new Date('2026-12-04T00:00:00Z'))
  })

  it('leaves unfinished work, a bar not met, and teacher-graded or completed rows alone', async () => {
    db.assignments = [
      asg({ id: 'partial', topicSlugs: ['sat-agreement', 'sat-transitions'] }),
      asg({ id: 'bar', topicSlug: 'sat-agreement', requiredScore: 0.95 }),
      asg({ id: 'graded', topicSlug: 'sat-agreement' }),
      asg({ id: 'done', topicSlug: 'sat-agreement' }),
    ]
    const when = new Date('2026-12-02T00:00:00Z')
    db.subs = [
      sub({ assignmentId: 'partial' }), sub({ assignmentId: 'bar' }),
      sub({ assignmentId: 'graded', status: 'IN_PROGRESS', score: 0.4, gradedManually: true }),
      sub({ assignmentId: 'done', status: 'COMPLETED', score: 0.8, completedAt: when }),
    ]
    db.exits = [pass('sat-agreement')]
    const before = structuredClone(db.subs)
    expect(await settle()).toEqual([])
    expect(db.subs).toEqual(before)
  })

  it('skips a group the student is not in', async () => {
    db.assignments = [asg({ topicSlug: 'sat-agreement', groupId: 'g' })]
    db.exits = [pass('sat-agreement', '2026-12-05T00:00:00Z')]
    expect(await settle()).toEqual([])
    db.groupMembers = [{ groupId: 'g', memberId: 'm-u' }]
    expect(await settle()).toHaveLength(1)
  })
})

describe('the student list and the teacher list agree', () => {
  const student = async () => {
    const { GET } = await import('@/app/api/student/assignments/route')
    return (await (await GET()).json()).assignments[0]
  }
  const teacher = async () => {
    const { GET } = await import('@/app/api/teacher/classrooms/[id]/assignments/route')
    return (await (await GET({} as never, { params: Promise.resolve({ id: 'c' }) })).json()).assignments[0]
  }

  it.each([['student first', true], ['teacher first', false]])('done in both places (%s)', async (_, studentFirst) => {
    db.assignments = [asg({ topicSlugs: ['sat-agreement', 'sat-transitions'] })]
    db.subs = [sub()]
    db.exits = [pass('sat-agreement'), pass('sat-transitions')]
    const s = studentFirst ? await student() : null
    expect((await teacher()).submissions[0].status).toBe('COMPLETED')
    const mine = s ?? (await student())
    expect(mine.topics.every((t: { done: boolean }) => t.done)).toBe(true)
    expect(mine.submission.status).toBe('COMPLETED')
  })

  it('lists a retired topic as its lessons, ticked at the assignment’s own bar', async () => {
    db.assignments = [asg({ topicSlug: 'act-algebra-equations-act', requiredScore: 0.9 })]
    db.subs = [sub()]
    db.exits = [pass('act-linear-equations-inequalities-act'), pass('act-systems-word-problems-act', undefined, 8)]
    const a = await student()
    expect(a.topics.map((t: { slug: string; done: boolean }) => [t.slug, t.done])).toEqual([
      ['act-linear-equations-inequalities-act', true],
      ['act-systems-word-problems-act', false],
    ])
    expect(a.topicSlug).toBe('act-linear-equations-inequalities-act')
    expect(a.submission.status).toBe('NOT_STARTED')
  })
})

describe('creating an assignment', () => {
  const create = async (body: Record<string, unknown>) => {
    const { POST } = await import('@/app/api/teacher/classrooms/[id]/assignments/route')
    const res = await POST({ json: async () => ({ title: 'X', type: 'INTERACTIVE_LESSON', requiredScore: 0.8, ...body }) } as never, { params: Promise.resolve({ id: 'c' }) })
    expect(res.status).toBe(201)
    return db.created[0]
  }

  it('assigns the live topics in place of a retired one', async () => {
    expect(await create({ topicSlug: 'act-algebra-equations-act' })).toMatchObject({
      topicSlug: 'act-linear-equations-inequalities-act',
      topicSlugs: ACT_SPLIT_TOPICS['act-algebra-equations-act'],
    })
  })

  it('leaves live topics and competitive practice as sent', async () => {
    expect(await create({ topicSlug: 'sat-agreement' })).toMatchObject({ topicSlug: 'sat-agreement', topicSlugs: null })
    db.created = []
    expect(await create({ type: 'COMPETITIVE_PRACTICE', topicSlug: 'sat-quadratic-equations' })).toMatchObject({ topicSlug: 'sat-quadratic-equations' })
  })

  it('several topics: complete from the start for a student who already cleared them all', async () => {
    db.exits = [pass('sat-agreement'), pass('sat-transitions')]
    await create({ topicSlugs: ['sat-agreement', 'sat-transitions'] })
    expect(db.subs).toHaveLength(1)
    expect(db.subs[0]).toMatchObject({ assignmentId: 'new', status: 'COMPLETED', score: 1 })
  })

  it('one topic assigned again means do it again: an older pass does not finish it, a new one does', async () => {
    db.exits = [pass('sat-agreement')]
    await create({ topicSlug: 'sat-agreement' })
    expect(db.subs[0]).toMatchObject({ status: 'NOT_STARTED' })
    db.exits.push(pass('sat-agreement', '2026-12-05T00:00:00Z'))
    expect(await settle()).toHaveLength(1)
  })
})

it('every swallowed failure is reported', async () => {
  db.fail = true
  await recordAssignmentCompletion({ userId: 'u', topicSlug: 'sat-agreement', types: ['QUIZ'], score: 1 })
  await recordAssignmentStarted({ userId: 'u', topicSlug: 'sat-agreement', types: ['QUIZ'] })
  await recordCourseWorkCompletion({ userId: 'u', type: 'UNIT_TEST', courseSlug: 'act-prep', score: 1 })
  await recordCompetitiveAssignment('m') // no competitiveMatch in this fake: throws
  await settle()
  expect(capture).toHaveBeenCalledTimes(5)
})
