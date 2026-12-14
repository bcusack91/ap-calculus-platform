/**
 * Squad challenges, server side (plan E5, W19). Rules live in core.ts.
 *
 * Question generation and pacing reuse the async-challenge pipeline
 * (generateMatchQuestions + paceAsyncChallenge); scoring and time clamping
 * reuse src/lib/guest-challenge/core.ts. Results are UNRATED: nothing here
 * calls src/lib/rating. Answers are recorded as QuestionActivity, so a play
 * counts toward the squad's weekly goal the same way W4 counts all practice
 * (minutes come from the site-wide active-time tracker).
 */
import { Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { generateMatchQuestions, isMultiSlug } from '@/lib/competitive-utils'
import { paceAsyncChallenge } from '@/lib/bot-pacing-server'
import { COMPETITIVE_COURSES } from '@/lib/competitive-catalog'
import { challengeSubjectLabel } from '@/lib/guest-challenge/topic-label-server'
import { clampGuestTime, scoreAnswers, type ScoredAnswer } from '@/lib/guest-challenge/core'
import { recordQuestions } from '@/lib/study-tracking'
import { recordInApp, sendSocialEmail } from '@/lib/social-notify/server'
import { SQUAD_NAME_SELECT, squadMemberName } from '@/lib/squads/names'
import {
  SQUAD_CHALLENGE_LIST_DAYS,
  SQUAD_CHALLENGE_QUESTIONS,
  activityRows,
  buildBoard,
  canPostChallenge,
  canStartPlay,
  canSubmitPlay,
  challengeBar,
  challengePhase,
  openExpiry,
  pendingExpiry,
  playStatus,
  remainingSeconds,
  squadChallengePostedCopy,
  type BoardPlayInput,
} from './core'
import type { ReviewItem, SquadChallengeSummary, SquadChallengeView, SquadOpenChallenges } from './types'

const DAY_MS = 86_400_000

export type Fail = { ok: false; status: number; code: string; error: string }
const fail = (status: number, code: string, error: string): Fail => ({ ok: false, status, code, error })
const NOT_FOUND = fail(404, 'NOT_FOUND', 'Challenge not found.')

const TOPIC_RE = /^[A-Za-z0-9:,_.-]{1,200}$/

const PLAY_SELECT = {
  userId: true,
  startedAt: true,
  finishedAt: true,
  score: true,
  timeMs: true,
  user: { select: SQUAD_NAME_SELECT },
} as const

type PlayRow = BoardPlayInput

interface ChallengeRow {
  id: string
  squadId: string
  posterId: string
  topicSlug: string
  courseSlug: string
  subject: string
  questionCount: number
  timeLimit: number
  createdAt: Date
  openedAt: Date | null
  expiresAt: Date
  poster: PlayRow['user']
  plays: PlayRow[]
}

// ── Create ──────────────────────────────────────────────────────────────────

export async function createSquadChallenge(
  squadId: string,
  userId: string,
  body: Record<string, unknown>,
  now: Date = new Date(),
): Promise<{ ok: true; id: string } | Fail> {
  const member = await prisma.squadMember.findUnique({
    where: { squadId_userId: { squadId, userId } },
    select: { squad: { select: { archived: true } } },
  })
  const isMember = !!member && !member.squad.archived

  const topicSlug = typeof body.topicSlug === 'string' ? body.topicSlug.trim() : ''
  if (isMember && !TOPIC_RE.test(topicSlug)) return fail(400, 'BAD_TOPIC', 'Pick a topic.')
  const course = COMPETITIVE_COURSES.find((c) => c.slug === body.courseSlug) ?? null

  const [liveInSquad, posterLiveInSquad, postsLastDay] = isMember
    ? await Promise.all([
        prisma.squadChallenge.count({ where: { squadId, expiresAt: { gt: now } } }),
        prisma.squadChallenge.count({ where: { squadId, posterId: userId, expiresAt: { gt: now } } }),
        prisma.squadChallenge.count({ where: { posterId: userId, createdAt: { gte: new Date(now.getTime() - DAY_MS) } } }),
      ])
    : [0, 0, 0]
  const allowed = canPostChallenge({ isMember, liveInSquad, posterLiveInSquad, postsLastDay })
  if (!allowed.ok) return fail(allowed.code === 'NOT_FOUND' ? 404 : 409, allowed.code, allowed.reason)

  const drawn = await generateMatchQuestions(SQUAD_CHALLENGE_QUESTIONS, topicSlug, [])
  if (drawn.length < 5) return fail(400, 'NO_QUESTIONS', 'There are not enough questions for that topic yet. Pick another one.')
  const { questions, defaultTimeLimit } = await paceAsyncChallenge(drawn, topicSlug)
  const subject = isMultiSlug(topicSlug)
    ? `${course?.name ?? 'Mixed topics'} mix`
    : await challengeSubjectLabel(topicSlug)

  const created = await prisma.squadChallenge.create({
    data: {
      squadId,
      posterId: userId,
      topicSlug,
      courseSlug: course?.slug ?? '',
      subject: subject.slice(0, 120),
      questionCount: questions.length,
      timeLimit: defaultTimeLimit,
      questions: JSON.parse(JSON.stringify(questions)) as Prisma.InputJsonValue,
      createdAt: now,
      expiresAt: pendingExpiry(now),
    },
    select: { id: true },
  })
  return { ok: true, id: created.id }
}

// ── Read ────────────────────────────────────────────────────────────────────

function summarize(c: ChallengeRow, viewerId: string, memberIds: ReadonlySet<string>, now: Date): SquadChallengeSummary {
  const mine = c.plays.find((p) => p.userId === viewerId) ?? null
  const played = c.plays.filter((p) => p.finishedAt && memberIds.has(p.userId)).length
  return {
    id: c.id,
    subject: c.subject || 'Mixed topics',
    questionCount: c.questionCount,
    phase: challengePhase(c, now),
    posterName: c.posterId === viewerId ? 'You' : memberIds.has(c.posterId) ? posterName(c) : 'A former member',
    isPoster: c.posterId === viewerId,
    bar: challengeBar(c.posterId, c.plays, viewerId),
    played,
    yourStatus: mine ? playStatus(mine, c.timeLimit, now) : null,
    yourScore: mine?.finishedAt ? mine.score : null,
    expiresAt: c.expiresAt.toISOString(),
    createdAt: c.createdAt.toISOString(),
  }
}

function posterName(c: ChallengeRow): string {
  return squadMemberName(c.poster)
}

/** Live and recent challenges for the squad page. Caller checks membership. */
export async function listSquadChallenges(squadId: string, viewerId: string, now: Date = new Date()): Promise<SquadChallengeSummary[]> {
  const [rows, members] = await Promise.all([
    prisma.squadChallenge.findMany({
      where: { squadId, expiresAt: { gt: new Date(now.getTime() - SQUAD_CHALLENGE_LIST_DAYS * DAY_MS) } },
      orderBy: { createdAt: 'desc' },
      take: 12,
      select: {
        id: true, squadId: true, posterId: true, topicSlug: true, courseSlug: true, subject: true,
        questionCount: true, timeLimit: true, createdAt: true, openedAt: true, expiresAt: true,
        poster: { select: SQUAD_NAME_SELECT },
        plays: { select: PLAY_SELECT },
      },
    }),
    prisma.squadMember.findMany({ where: { squadId }, select: { userId: true } }),
  ])
  const memberIds = new Set(members.map((m) => m.userId))
  return (
    rows
      // A post the poster never finished is only theirs to see (and lapses after 2 h).
      .filter((c) => c.openedAt || (c.posterId === viewerId && challengePhase(c, now) === 'pending'))
      .map((c) => summarize(c, viewerId, memberIds, now))
  )
}

async function loadChallenge(squadId: string, challengeId: string) {
  return prisma.squadChallenge.findFirst({
    where: { id: challengeId, squadId },
    select: {
      id: true, squadId: true, posterId: true, topicSlug: true, courseSlug: true, subject: true,
      questionCount: true, timeLimit: true, createdAt: true, openedAt: true, expiresAt: true, questions: true,
      poster: { select: SQUAD_NAME_SELECT },
      plays: { select: { ...PLAY_SELECT, id: true, answers: true } },
      squad: { select: { name: true, archived: true, members: { select: { userId: true } } } },
    },
  })
}

type LoadedChallenge = NonNullable<Awaited<ReturnType<typeof loadChallenge>>>

/** Members of a live squad, or null (archived squad, or the viewer is not a member). */
function membersIfAllowed(c: LoadedChallenge | null, userId: string): Set<string> | null {
  if (!c || c.squad.archived) return null
  const ids = new Set(c.squad.members.map((m) => m.userId))
  return ids.has(userId) ? ids : null
}

interface StoredQuestion {
  question?: string
  prompt?: string
  options?: string[]
  answerIndex?: number
  correctAnswer?: number
  explanation?: string
  figureRef?: string
}

function reviewFor(questions: unknown, answers: unknown): ReviewItem[] {
  const qs = Array.isArray(questions) ? (questions as StoredQuestion[]) : []
  const as = Array.isArray(answers) ? (answers as ScoredAnswer[]) : []
  return qs.map((q, i) => {
    const a = as.find((x) => x.questionIndex === i)
    const correctIndex = q.answerIndex ?? q.correctAnswer ?? -1
    return {
      question: q.question || q.prompt || `Question ${i + 1}`,
      options: Array.isArray(q.options) ? q.options : [],
      correctIndex,
      yourIndex: a ? a.answerIndex : null,
      correct: !!a?.correct,
      ...(q.explanation ? { explanation: q.explanation } : {}),
      ...(q.figureRef ? { figureRef: q.figureRef } : {}),
    }
  })
}

/** The challenge page, or null for non-members / unknown ids / another squad's id. */
export async function loadSquadChallengeView(
  squadId: string,
  challengeId: string,
  viewerId: string,
  now: Date = new Date(),
): Promise<SquadChallengeView | null> {
  const c = await loadChallenge(squadId, challengeId)
  const memberIds = membersIfAllowed(c, viewerId)
  if (!c || !memberIds) return null
  // An unfinished post is the poster's alone.
  if (!c.openedAt && c.posterId !== viewerId) return null

  const mine = c.plays.find((p) => p.userId === viewerId) ?? null
  const decision = canStartPlay({ isMember: true, userId: viewerId, challenge: c, timeLimitSec: c.timeLimit, existing: mine, now })
  const finishedMine = mine?.finishedAt ? mine : null
  return {
    ...summarize(c, viewerId, memberIds, now),
    squadId: c.squadId,
    squadName: c.squad.name,
    timeLimit: c.timeLimit,
    memberCount: memberIds.size,
    board: buildBoard({ plays: c.plays, posterId: c.posterId, viewerId, memberIds, timeLimitSec: c.timeLimit, now }),
    canPlay: decision.ok,
    cantPlayReason: decision.ok ? null : decision.reason,
    review: finishedMine ? reviewFor(c.questions, finishedMine.answers) : null,
  }
}

// ── Play ────────────────────────────────────────────────────────────────────

export async function startSquadChallengePlay(
  squadId: string,
  challengeId: string,
  userId: string,
  now: Date = new Date(),
): Promise<{ ok: true; questions: unknown; timeLimit: number; remaining: number; resumed: boolean } | Fail> {
  const c = await loadChallenge(squadId, challengeId)
  const memberIds = membersIfAllowed(c, userId)
  if (!c || !memberIds) return NOT_FOUND
  const existing = c.plays.find((p) => p.userId === userId) ?? null
  const decision = canStartPlay({ isMember: true, userId, challenge: c, timeLimitSec: c.timeLimit, existing, now })
  if (!decision.ok) return fail(decision.code === 'NOT_FOUND' ? 404 : 409, decision.code, decision.reason)

  let startedAt = existing?.startedAt ?? now
  if (!existing) {
    try {
      await prisma.squadChallengePlay.create({ data: { challengeId, userId, startedAt: now } })
    } catch (err) {
      // Two tabs pressed Play at once: the one play already exists, so resume it.
      if (!(err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002')) throw err
      const row = await prisma.squadChallengePlay.findUnique({
        where: { challengeId_userId: { challengeId, userId } },
        select: { startedAt: true, finishedAt: true },
      })
      if (!row || playStatus(row, c.timeLimit, now) !== 'playing') {
        return fail(409, 'ALREADY_PLAYED', "You've already played this challenge.")
      }
      startedAt = row.startedAt
    }
  }
  return {
    ok: true,
    questions: c.questions,
    timeLimit: c.timeLimit,
    remaining: remainingSeconds({ startedAt }, c.timeLimit, now),
    resumed: !!existing,
  }
}

export interface SubmitResult {
  ok: true
  score: number
  total: number
  timeMs: number
  isPoster: boolean
  /** The poster just finished: the challenge is now open to the squad. */
  opened: boolean
}

export async function submitSquadChallengePlay(
  squadId: string,
  challengeId: string,
  userId: string,
  body: Record<string, unknown>,
  now: Date = new Date(),
): Promise<SubmitResult | Fail> {
  const c = await loadChallenge(squadId, challengeId)
  const memberIds = membersIfAllowed(c, userId)
  if (!c || !memberIds) return NOT_FOUND
  const play = c.plays.find((p) => p.userId === userId) ?? null
  const allowed = canSubmitPlay({ isMember: true, play, timeLimitSec: c.timeLimit, now })
  if (!allowed.ok) return fail(allowed.code === 'NOT_FOUND' ? 404 : 409, allowed.code, allowed.reason)
  if (!play) return fail(409, 'NOT_STARTED', 'Start the challenge first.')

  const questions = Array.isArray(c.questions) ? (c.questions as StoredQuestion[]) : []
  const { score, scored } = scoreAnswers(questions, body.answers)
  const timeMs = clampGuestTime(body.totalTime, play.startedAt, now, c.timeLimit)

  // One play per member: only an unfinished row can be finished.
  const updated = await prisma.squadChallengePlay.updateMany({
    where: { id: play.id, finishedAt: null },
    data: { finishedAt: now, score, timeMs, answers: JSON.parse(JSON.stringify(scored)) as Prisma.InputJsonValue },
  })
  if (updated.count === 0) return fail(409, 'ALREADY_PLAYED', "You've already played this challenge.")

  const isPoster = c.posterId === userId
  let opened = false
  if (isPoster && !c.openedAt) {
    const r = await prisma.squadChallenge.updateMany({
      where: { id: c.id, openedAt: null },
      data: { openedAt: now, expiresAt: openExpiry(now) },
    })
    opened = r.count > 0
  }

  // Counts toward the squad's weekly QUESTIONS goal (W4 sums QuestionActivity). Never throws.
  await recordQuestions(userId, activityRows(questions as Array<{ topicSlug?: unknown }>, scored, c.topicSlug, c.courseSlug))

  return { ok: true, score, total: questions.length, timeMs, isPoster, opened }
}

// ── Dashboard card ──────────────────────────────────────────────────────────

/** squadId -> open challenges for the viewer's active squads. */
export async function openChallengesByUser(userId: string, now: Date = new Date()): Promise<Record<string, SquadOpenChallenges>> {
  const rows = await prisma.squadChallenge.findMany({
    where: {
      openedAt: { not: null },
      expiresAt: { gt: now },
      squad: { archived: false, members: { some: { userId } } },
    },
    orderBy: { openedAt: 'desc' },
    take: 50,
    select: { id: true, squadId: true, subject: true, plays: { where: { userId }, select: { userId: true } } },
  })
  const out: Record<string, SquadOpenChallenges> = {}
  for (const r of rows) {
    const entry = (out[r.squadId] ??= { open: 0, toPlay: 0, nextId: null, nextSubject: null })
    entry.open++
    if (r.plays.length === 0) {
      entry.toPlay++
      if (!entry.nextId) {
        entry.nextId = r.id
        entry.nextSubject = r.subject || 'Mixed topics'
      }
    }
  }
  return out
}

// ── Notifications (never throw) ─────────────────────────────────────────────

/** The poster finished: tell every other member (bell always; email when allowed). */
export async function notifySquadChallengePosted(challengeId: string): Promise<void> {
  try {
    const c = await prisma.squadChallenge.findUnique({
      where: { id: challengeId },
      select: {
        id: true, squadId: true, posterId: true, subject: true, questionCount: true,
        poster: { select: SQUAD_NAME_SELECT },
        plays: { where: { finishedAt: { not: null } }, select: { userId: true, score: true } },
        squad: { select: { name: true, archived: true, members: { select: { userId: true } } } },
      },
    })
    if (!c || c.squad.archived) return
    const fromName = squadMemberName(c.poster)
    const score = c.plays.find((p) => p.userId === c.posterId)?.score ?? 0
    const at = new Date().toISOString()
    const copy = squadChallengePostedCopy({
      fromName, squadName: c.squad.name, subject: c.subject || 'Mixed topics',
      squadId: c.squadId, challengeId: c.id, score, total: c.questionCount,
    })
    for (const m of c.squad.members) {
      if (m.userId === c.posterId) continue
      await recordInApp(m.userId, 'squad-challenge', c.id, {
        squadId: c.squadId, squadName: c.squad.name, fromName, subject: c.subject, score, total: c.questionCount, at,
      })
      await sendSocialEmail(m.userId, 'squad-challenge', c.id, copy)
    }
  } catch (err) {
    console.error('[squad-challenges] posted notify failed (ignored):', err)
  }
}

/** A member finished: update the poster's bell row for this challenge (in-app only). */
export async function notifySquadChallengeResult(challengeId: string, playerId: string): Promise<void> {
  try {
    const c = await prisma.squadChallenge.findUnique({
      where: { id: challengeId },
      select: {
        id: true, squadId: true, posterId: true, subject: true, questionCount: true,
        plays: { where: { finishedAt: { not: null } }, select: { userId: true, score: true, timeMs: true, finishedAt: true, startedAt: true, user: { select: SQUAD_NAME_SELECT } } },
        squad: { select: { name: true, archived: true, members: { select: { userId: true } } } },
      },
    })
    if (!c || c.squad.archived || playerId === c.posterId) return
    const memberIds = new Set(c.squad.members.map((m) => m.userId))
    if (!memberIds.has(c.posterId)) return
    const player = c.plays.find((p) => p.userId === playerId)
    if (!player) return
    const board = buildBoard({
      plays: c.plays, posterId: c.posterId, viewerId: c.posterId, memberIds, timeLimitSec: 0, now: new Date(),
    })
    const beat = board.filter((r) => r.beatBar).length
    await recordInApp(c.posterId, 'squad-challenge-result', c.id, {
      squadId: c.squadId,
      squadName: c.squad.name,
      subject: c.subject,
      playerName: squadMemberName(player.user),
      score: player.score ?? 0,
      total: c.questionCount,
      plays: board.filter((r) => r.status === 'finished' && !r.isPoster).length,
      beat,
      at: new Date().toISOString(),
    })
  } catch (err) {
    console.error('[squad-challenges] result notify failed (ignored):', err)
  }
}
