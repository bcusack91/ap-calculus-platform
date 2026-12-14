import { describe, expect, it } from 'vitest'
import {
  DEMO_ASSIGNMENTS,
  DEMO_INACTIVE_DAYS,
  DEMO_ROSTER,
  DEMO_TOPICS,
  DEMO_WEAK_TOPICS,
  buildDemoClassPlan,
  seededRandom,
} from './plan'
import { DEMO_EMAIL_DOMAIN, demoStudentEmail, isDemoEmail } from './constants'
import {
  INACTIVITY_REASON,
  NEVER_SIGNED_IN_REASON,
  membershipAttention,
  scoredBelowTarget,
} from '@/lib/attention-dismissals'
import { summarizeActivity } from '@/lib/student-activity'

const NOW = new Date('2026-12-14T16:00:00Z')
const plan = buildDemoClassPlan({ now: NOW })
const byName = (name: string) => plan.students.find((s) => s.name === name)!

describe('demo class plan', () => {
  it('has twelve sample students with first names only (no last names)', () => {
    expect(plan.students).toHaveLength(12)
    for (const s of plan.students) expect(s.name).toMatch(/^[A-Z][a-z]+$/)
    expect(new Set(plan.students.map((s) => s.name)).size).toBe(12)
  })

  it('is deterministic for a given now and seed', () => {
    expect(JSON.stringify(buildDemoClassPlan({ now: NOW }))).toBe(JSON.stringify(plan))
    expect(JSON.stringify(buildDemoClassPlan({ now: NOW, seed: 7 }))).not.toBe(JSON.stringify(plan))
  })

  it('never puts activity in the future', () => {
    for (const s of plan.students) {
      for (const q of s.exitQuizzes) expect(q.completedAt.getTime()).toBeLessThanOrEqual(NOW.getTime())
      for (const p of s.topicProgress) expect(p.lastAccessed.getTime()).toBeLessThanOrEqual(NOW.getTime())
      for (const sub of s.submissions) {
        if (sub.completedAt) expect(sub.completedAt.getTime()).toBeLessThanOrEqual(NOW.getTime())
        if (sub.startedAt) expect(sub.startedAt.getTime()).toBeLessThanOrEqual(NOW.getTime())
      }
      if (s.lastActiveAt) expect(s.lastActiveAt.getTime()).toBeLessThanOrEqual(NOW.getTime())
    }
  })

  it('gives every student one submission row per assignment', () => {
    for (const s of plan.students) {
      expect(s.submissions.map((x) => x.assignmentKey)).toEqual(DEMO_ASSIGNMENTS.map((a) => a.key))
    }
  })

  it('has past-due and upcoming assignments', () => {
    const now = NOW.getTime()
    expect(plan.assignments.some((a) => a.dueDate.getTime() < now)).toBe(true)
    expect(plan.assignments.some((a) => a.dueDate.getTime() > now)).toBe(true)
    expect(plan.competitions[0].scheduledAt.getTime()).toBeGreaterThan(now)
  })

  it('only uses known topic slugs', () => {
    const slugs = new Set(DEMO_TOPICS.map((t) => t.slug))
    for (const a of plan.assignments) for (const t of a.topicSlugs) expect(slugs.has(t)).toBe(true)
    for (const s of plan.students) for (const q of s.exitQuizzes) expect(slugs.has(q.topicSlug)).toBe(true)
  })

  it('exit quiz pass flags follow the 80% rule', () => {
    for (const s of plan.students) {
      for (const q of s.exitQuizzes) {
        expect(q.passed).toBe(q.score / q.totalQuestions >= 0.8)
        expect(q.mustRedoUnit).toBe(q.score < 5)
      }
    }
  })

  it('strong students are ahead and active today or yesterday', () => {
    for (const s of plan.students.filter((x) => x.archetype === 'strong')) {
      const age = NOW.getTime() - s.lastActiveAt!.getTime()
      expect(age).toBeLessThan(2 * 86_400_000)
      expect(s.submissions.find((x) => x.assignmentKey === 'a5')!.status).toBe('COMPLETED')
      expect(s.streak!.current).toBeGreaterThanOrEqual(9)
    }
  })

  it('struggling students score below target on the quiz and fail the weak topics', () => {
    for (const name of ['Liam', 'Zoe']) {
      const s = byName(name)
      const quiz = s.submissions.find((x) => x.assignmentKey === 'a4')!
      expect(quiz.status).toBe('COMPLETED')
      expect(scoredBelowTarget(quiz.score, 0.8)).toBe(true)
      for (const t of DEMO_WEAK_TOPICS) {
        const q = s.exitQuizzes.find((x) => x.topicSlug === t)!
        expect(q.passed).toBe(false)
      }
    }
  })

  it('the skipper has not submitted the overdue quiz', () => {
    const s = byName('Sofia')
    expect(s.submissions.find((x) => x.assignmentKey === 'a4')!.status).toBe('NOT_STARTED')
  })

  it('the never-signed-in student has no activity at all', () => {
    const s = byName('Hannah')
    expect(s.lastActiveAt).toBeNull()
    expect(s.topicProgress).toHaveLength(0)
    expect(s.exitQuizzes).toHaveLength(0)
    expect(s.flashcardDays).toHaveLength(0)
    expect(s.streak).toBeNull()
    expect(s.submissions.every((x) => x.status === 'NOT_STARTED')).toBe(true)
  })

  it('feeds the real Needs Attention rules', () => {
    const ids = plan.students.map((s) => `u${s.index}`)
    const activity = summarizeActivity(ids, {
      withPassword: [],
      withAccount: [],
      activity: plan.students.flatMap((s) => [
        ...s.topicProgress.map((p): [string, Date] => [`u${s.index}`, p.lastAccessed]),
        ...s.exitQuizzes.map((q): [string, Date] => [`u${s.index}`, q.completedAt]),
        ...s.flashcardDays.map((f): [string, Date] => [`u${s.index}`, f.day]),
      ]),
    })
    const members = plan.students.map((s) => ({ userId: `u${s.index}`, classroomId: 'c', joinedAt: s.joinedAt }))
    const rows = membershipAttention(members, activity, NOW)
    const reasonFor = (name: string) => rows.find((r) => r.userId === `u${byName(name).index}`)?.reason
    expect(reasonFor('Hannah')).toBe(NEVER_SIGNED_IN_REASON)
    expect(reasonFor('Marcus')).toBe(INACTIVITY_REASON)
    expect(reasonFor('Maya')).toBeUndefined()
    // The inactive student stopped DEMO_INACTIVE_DAYS ago.
    const marcus = byName('Marcus')
    expect(Math.round((NOW.getTime() - marcus.lastActiveAt!.getTime()) / 86_400_000)).toBe(DEMO_INACTIVE_DAYS)
  })

  it('keeps the roster archetypes it promises', () => {
    const counts = DEMO_ROSTER.reduce<Record<string, number>>((m, r) => ({ ...m, [r.archetype]: (m[r.archetype] ?? 0) + 1 }), {})
    expect(counts).toEqual({ strong: 3, steady: 4, skipper: 1, struggling: 2, inactive: 1, 'never-signed-in': 1 })
  })

  it('has unique (day, surface) active-time rows per student', () => {
    for (const s of plan.students) {
      const keys = s.activeTime.map((t) => `${t.day.toISOString()}|${t.surface}`)
      expect(new Set(keys).size).toBe(keys.length)
    }
  })
})

describe('demo emails', () => {
  it('are reserved and recognisable', () => {
    const e = demoStudentEmail('ckXyZ_123', 0)
    expect(e).toBe(`sample-ckxyz123-1@${DEMO_EMAIL_DOMAIN}`)
    expect(e.endsWith('.invalid')).toBe(true)
    expect(isDemoEmail(e)).toBe(true)
    expect(isDemoEmail('student@school.org')).toBe(false)
    expect(isDemoEmail(null)).toBe(false)
  })
})

describe('seededRandom', () => {
  it('is in [0, 1) and repeatable', () => {
    const a = seededRandom(1)
    const b = seededRandom(1)
    for (let i = 0; i < 50; i++) {
      const x = a()
      expect(x).toBe(b())
      expect(x).toBeGreaterThanOrEqual(0)
      expect(x).toBeLessThan(1)
    }
  })
})
