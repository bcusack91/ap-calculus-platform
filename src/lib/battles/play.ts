/**
 * Class battles: a student's attempt (start or resume, answer, finish).
 * Answers are checked on the server one question at a time, so the set's
 * correct answers never reach the browser before the student answers.
 */
import { prisma } from '@/lib/prisma'
import { requirePlayableName } from '@/lib/name-gate-server'
import { BATTLE_ATTEMPT_GRACE_SECONDS, BATTLE_SECONDS_PER_QUESTION } from './constants'
import { attemptDeadline, battlePhase } from './logic'
import { berror } from './http'
import {
  BATTLE_WITH_SIDES,
  battleViewer,
  inProgressAttempt,
  parseStoredAnswers,
  parseStoredQuestions,
  questionsForStudent,
  studentPlayGate,
  type StoredAnswer,
  type StudentQuestion,
} from './server'
import type { ActionResult } from './actions'

export interface AttemptState {
  attemptId: string
  questions: StudentQuestion[]
  answers: StoredAnswer[]
  score: number
  deadline: string
  completed: boolean
}

const fail = (status: number, error: string, code?: string): { ok: false; response: ReturnType<typeof berror> } => ({
  ok: false,
  response: berror(status, error, code),
})

async function studentBattle(battleId: string, userId: string | null) {
  if (!userId) return { error: fail(401, 'Please sign in to play.') } as const
  const battle = await prisma.classBattle.findUnique({ where: { id: battleId }, include: BATTLE_WITH_SIDES })
  if (!battle) return { error: fail(404, 'Battle not found.') } as const
  const viewer = await battleViewer(battle, userId)
  if (viewer.kind !== 'student') return { error: fail(403, 'Only students in these classes can play this battle.', 'NOT_IN_BATTLE') } as const
  return { battle, viewer } as const
}

function deadlineOf(startedAt: Date, questionCount: number, closesAt: Date | null): Date {
  return attemptDeadline(startedAt, questionCount, closesAt, BATTLE_SECONDS_PER_QUESTION)
}

/** Start a new attempt, or resume the one still running. */
export async function startAttempt(battleId: string, userId: string | null, now: Date = new Date()): Promise<ActionResult<AttemptState>> {
  const ctx = await studentBattle(battleId, userId)
  if ('error' in ctx) return ctx.error!
  const { battle, viewer } = ctx
  if (battlePhase(battle, now) !== 'open') return fail(409, 'This battle is not open right now.', 'NOT_OPEN')
  const questions = parseStoredQuestions(battle.questions)
  if (questions.length === 0) return fail(409, 'This battle has no questions yet.', 'NOT_OPEN')

  const nameGate = await requirePlayableName(viewer.userId)
  if (nameGate) return { ok: false, response: nameGate }

  const mine = await prisma.classBattleAttempt.findMany({
    where: { battleId, userId: viewer.userId },
    orderBy: { startedAt: 'desc' },
  })
  const running = inProgressAttempt(mine, battle.questionCount, battle.closesAt, now)
  let attempt = running
  if (!attempt) {
    const gate = await studentPlayGate(battle, viewer.userId, mine.length, now)
    if (gate) return fail(403, gate, 'CANNOT_PLAY')
    attempt = await prisma.classBattleAttempt.create({
      data: { battleId, sideId: viewer.sideId, userId: viewer.userId, startedAt: now },
    })
  }
  return {
    ok: true,
    value: {
      attemptId: attempt.id,
      questions: questionsForStudent(questions),
      answers: parseStoredAnswers(attempt.answers),
      score: attempt.score,
      deadline: deadlineOf(attempt.startedAt, battle.questionCount, battle.closesAt).toISOString(),
      completed: !!attempt.completedAt,
    },
  }
}

export interface AnswerResult {
  correct: boolean
  correctAnswer: number
  explanation: string | null
  score: number
  answered: number
  completed: boolean
}

/** Record one answer (first answer per question only) and reveal whether it was right. */
export async function answerQuestion(
  battleId: string,
  userId: string | null,
  body: Record<string, unknown>,
  now: Date = new Date(),
): Promise<ActionResult<AnswerResult>> {
  const ctx = await studentBattle(battleId, userId)
  if ('error' in ctx) return ctx.error!
  const { battle, viewer } = ctx
  const attemptId = typeof body.attemptId === 'string' ? body.attemptId : ''
  const qi = Number(body.questionIndex)
  const ai = Number(body.answerIndex)
  const attempt = attemptId ? await prisma.classBattleAttempt.findUnique({ where: { id: attemptId } }) : null
  if (!attempt || attempt.userId !== viewer.userId || attempt.battleId !== battleId) return fail(404, 'Attempt not found.')
  if (attempt.completedAt) return fail(409, 'This attempt is finished.', 'FINISHED')
  const deadline = deadlineOf(attempt.startedAt, battle.questionCount, battle.closesAt)
  if (now.getTime() > deadline.getTime() + BATTLE_ATTEMPT_GRACE_SECONDS * 1000) return fail(409, 'Time is up for this attempt.', 'TIME_UP')
  const questions = parseStoredQuestions(battle.questions)
  if (!Number.isInteger(qi) || qi < 0 || qi >= questions.length) return fail(400, 'Unknown question.')
  const q = questions[qi]
  if (!Number.isInteger(ai) || ai < -1 || ai >= q.options.length) return fail(400, 'Unknown answer.')

  const answers = parseStoredAnswers(attempt.answers)
  const already = answers.find((a) => a.q === qi)
  const reveal = { correctAnswer: q.correctAnswer, explanation: q.explanation ?? null }
  if (already) {
    return { ok: true, value: { correct: already.c, ...reveal, score: attempt.score, answered: attempt.answered, completed: false } }
  }
  const correct = ai === q.correctAnswer
  const next = [...answers, { q: qi, a: ai, c: correct }]
  const score = attempt.score + (correct ? 1 : 0)
  const completed = next.length >= questions.length
  // Optimistic guard: only applies if nobody recorded an answer in between.
  const res = await prisma.classBattleAttempt.updateMany({
    where: { id: attempt.id, answered: attempt.answered, completedAt: null },
    data: { answers: next as unknown as object, score, answered: next.length, ...(completed ? { completedAt: now } : {}) },
  })
  if (res.count !== 1) return fail(409, 'That answer was already recorded. Reload to continue.', 'CONFLICT')
  return { ok: true, value: { correct, ...reveal, score, answered: next.length, completed } }
}

/** Finish the attempt (time up, or the student stops early). */
export async function finishAttempt(
  battleId: string,
  userId: string | null,
  body: Record<string, unknown>,
  now: Date = new Date(),
): Promise<ActionResult<{ score: number; answered: number }>> {
  const ctx = await studentBattle(battleId, userId)
  if ('error' in ctx) return ctx.error!
  const attemptId = typeof body.attemptId === 'string' ? body.attemptId : ''
  const attempt = attemptId ? await prisma.classBattleAttempt.findUnique({ where: { id: attemptId } }) : null
  if (!attempt || attempt.userId !== ctx.viewer.userId || attempt.battleId !== battleId) return fail(404, 'Attempt not found.')
  if (!attempt.completedAt) {
    await prisma.classBattleAttempt.updateMany({ where: { id: attempt.id, completedAt: null }, data: { completedAt: now } })
  }
  return { ok: true, value: { score: attempt.score, answered: attempt.answered } }
}
