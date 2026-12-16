/** Game practice set as homework: what a finished match is worth (2026-12-16). */
import { beforeEach, describe, expect, it, vi } from 'vitest'

const h = vi.hoisted(() => ({ match: {} as Record<string, unknown>, saved: [] as { studentId: unknown; score: unknown; status: unknown }[] }))
vi.mock('@/lib/prisma', () => ({
  prisma: {
    competitiveMatch: { findUnique: async () => h.match },
    classroomMember: { findMany: async ({ where }: { where: { userId: string } }) => [{ id: `m-${where.userId}`, classroomId: 'c' }] },
    classroomGroupMember: { findMany: async () => [] },
    assignment: { findMany: async () => [{ id: 'a', topicSlug: 'sat-agreement', topicSlugs: null, maxAttempts: 9, requiredScore: 0.8, groupId: null }] },
    $executeRaw: async (_sql: TemplateStringsArray, ...v: unknown[]) => { h.saved.push({ studentId: v[2], status: v[3], score: v[4] }); return 1 },
  },
}))
import { recordCompetitiveAssignment } from '@/lib/assignment-autocomplete'

const run = (right: number, wrong: number) => [...Array(right).fill({ correct: true }), ...Array(wrong).fill({ correct: false })]
const play = async (gameMode: string, gameData: object) => {
  h.match = { status: 'COMPLETED', topicSlug: 'sat-agreement', player1Id: 'p1', player2Id: 'p2', gameMode, gameData }
  await recordCompetitiveAssignment('m')
  return Object.fromEntries(h.saved.map((s) => [s.studentId, [Math.round(Number(s.score) * 100), s.status]]))
}
beforeEach(() => { h.saved.length = 0 })

describe('the score a match records', () => {
  it('a Speed Race won 10 for 10 is 100%, not 10 out of the 40 in the deck', async () => {
    expect(await play('SPEED_RACE', { questions: Array(40).fill({}), player1Answers: run(10, 0), player2Answers: run(6, 3) })).toEqual({ p1: [100, 'COMPLETED'], p2: [60, 'IN_PROGRESS'] })
  })
  it('one right answer and then nothing is 10%', async () => {
    expect((await play('SPEED_RACE', { questions: Array(40).fill({}), player1Answers: run(1, 0) })).p1[0]).toBe(10)
  })
  it('an Accuracy Challenge is out of all its questions', async () => {
    expect((await play('ACCURACY_CHALLENGE', { questions: Array(20).fill({}), player1Answers: run(15, 0) })).p1[0]).toBe(75)
  })
  it('a 2v2 counts for all four players who answered', async () => {
    const r = await play('TEAM_BATTLE', { questions: Array(40).fill({}), team1: { answers: { p1: run(9, 1), kim: run(8, 2) } }, team2: { answers: { p2: run(5, 5), leo: [] } } })
    expect(r).toEqual({ p1: [90, 'COMPLETED'], kim: [80, 'COMPLETED'], p2: [50, 'IN_PROGRESS'] })
  })
})
