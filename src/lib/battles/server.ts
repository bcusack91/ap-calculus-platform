/**
 * Class battles: data loading, scoreboards and the per-viewer view.
 *
 * Privacy (Plan E11.7, owner rule 9):
 *  - Only aggregate scores cross classes. The other class's students appear
 *    only as "<side label> · Student N" (the MVP), never by name.
 *  - Students see their own class's MVP by public name (alias, else first
 *    name; "Student" for under-13), via studentPublicName.
 *  - A side's teacher sees their own students' real names (own-class-names.ts).
 *  - Questions with answers never reach a student before they answer.
 * Bots (isBot), demo students (isDemo) and staff accounts never count.
 */
import type { Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { PUBLIC_NAME_SELECT, studentPublicName } from '@/lib/display-name'
import { getCourseEntry } from '@/lib/teacher-lobby-courses'
import { BATTLE_ATTEMPT_GRACE_SECONDS, BATTLE_MAX_ATTEMPTS, BATTLE_SECONDS_PER_QUESTION } from './constants'
import { agreementState, attemptDeadline, battlePhase, type BattlePhase } from './logic'
import { anonymousStudentLabel, bestScores, mvpOf, sideScore, studentNumbers, winningSide, type BestScore } from './scoring'
import { ownClassFullNames } from './own-class-names'

export const BATTLE_WITH_SIDES = { sides: { orderBy: { position: 'asc' as const } } } satisfies Prisma.ClassBattleInclude
export type BattleWithSides = Prisma.ClassBattleGetPayload<{ include: typeof BATTLE_WITH_SIDES }>
export type BattleSideRow = BattleWithSides['sides'][number]

export interface StoredQuestion {
  id: string | number
  question: string
  options: string[]
  correctAnswer: number
  explanation?: string
  difficulty?: string
  topicSlug?: string
  figureRef?: string
}

export interface StudentQuestion {
  index: number
  question: string
  options: string[]
  difficulty?: string
  figureRef?: string
}

export interface StoredAnswer {
  q: number
  a: number
  c: boolean
}

export function parseStoredQuestions(json: unknown): StoredQuestion[] {
  if (!Array.isArray(json)) return []
  return json.filter(
    (q): q is StoredQuestion =>
      !!q && typeof q === 'object' && typeof (q as StoredQuestion).question === 'string' &&
      Array.isArray((q as StoredQuestion).options) && typeof (q as StoredQuestion).correctAnswer === 'number',
  )
}

/** The set as a student sees it: no correct answers, no explanations. */
export function questionsForStudent(qs: StoredQuestion[]): StudentQuestion[] {
  return qs.map((q, index) => ({
    index,
    question: q.question,
    options: q.options,
    ...(q.difficulty ? { difficulty: q.difficulty } : {}),
    ...(q.figureRef ? { figureRef: q.figureRef } : {}),
  }))
}

export function parseStoredAnswers(json: unknown): StoredAnswer[] {
  if (!Array.isArray(json)) return []
  return json.filter(
    (a): a is StoredAnswer => !!a && typeof a === 'object' && typeof (a as StoredAnswer).q === 'number' && typeof (a as StoredAnswer).a === 'number',
  )
}

export function courseName(slug: string): string {
  return getCourseEntry(slug)?.name ?? slug
}

// ── Rosters ─────────────────────────────────────────────────────────────────

/** Students who count for a class: active members, not bots, demo students or staff. */
export const ELIGIBLE_MEMBER_WHERE = {
  isActive: true,
  user: { isBot: false, isDemo: false, role: { in: ['FREE', 'PREMIUM'] } },
} satisfies Prisma.ClassroomMemberWhereInput

export async function eligibleRosterIds(classroomId: string): Promise<string[]> {
  const rows = await prisma.classroomMember.findMany({
    where: { classroomId, ...ELIGIBLE_MEMBER_WHERE },
    select: { userId: true },
  })
  return rows.map((r) => r.userId)
}

/** Whether any active member of these classes is under 13 (self-reported birth year). */
export async function anyUnder13(classroomIds: string[], now: Date = new Date()): Promise<boolean> {
  const ids = classroomIds.filter(Boolean)
  if (ids.length === 0) return false
  const n = await prisma.classroomMember.count({
    where: { classroomId: { in: ids }, isActive: true, user: { birthYear: { gt: now.getFullYear() - 13 } } },
  })
  return n > 0
}

export interface TeacherClassOption {
  id: string
  name: string
  section: string | null
  students: number
  hasUnder13: boolean
}

/** A teacher's own active, non-demo classes, for the battle builder. */
export async function teacherClassOptions(teacherId: string, now: Date = new Date()): Promise<TeacherClassOption[]> {
  const rows = await prisma.classroom.findMany({
    where: { teacherId, isActive: true, isDemo: false },
    select: {
      id: true,
      name: true,
      section: true,
      members: { where: ELIGIBLE_MEMBER_WHERE, select: { user: { select: { birthYear: true } } } },
    },
    orderBy: { createdAt: 'asc' },
  })
  const cutoff = now.getFullYear() - 13
  return rows.map((c) => ({
    id: c.id,
    name: c.name,
    section: c.section,
    students: c.members.length,
    hasUnder13: c.members.some((m) => m.user.birthYear != null && m.user.birthYear > cutoff),
  }))
}

// ── Viewer ──────────────────────────────────────────────────────────────────

export type BattleViewer =
  | { kind: 'teacher'; userId: string; positions: number[] }
  | { kind: 'student'; userId: string; position: number; sideId: string }
  | { kind: 'admin'; userId: string }
  | { kind: 'none'; userId: string | null }

/**
 * How the signed-in user relates to a battle. A side's teacher (both sides
 * for an own-class battle); else a student who is an eligible member of a
 * side's class (the first side if they are in both); else an admin; else none.
 */
export async function battleViewer(battle: BattleWithSides, userId: string | null): Promise<BattleViewer> {
  if (!userId) return { kind: 'none', userId: null }
  const positions = battle.sides.filter((s) => s.teacherId === userId).map((s) => s.position)
  if (positions.length > 0) return { kind: 'teacher', userId, positions }
  const classIds = battle.sides.map((s) => s.classroomId).filter((c): c is string => !!c)
  if (battle.status === 'ACCEPTED' && classIds.length > 0) {
    const memberships = await prisma.classroomMember.findMany({
      where: { userId, classroomId: { in: classIds }, ...ELIGIBLE_MEMBER_WHERE },
      select: { classroomId: true },
    })
    const mine = new Set(memberships.map((m) => m.classroomId))
    const side = battle.sides.find((s) => s.classroomId && mine.has(s.classroomId))
    if (side) return { kind: 'student', userId, position: side.position, sideId: side.id }
  }
  const u = await prisma.user.findUnique({ where: { id: userId }, select: { role: true } })
  if (u?.role === 'ADMIN') return { kind: 'admin', userId }
  return { kind: 'none', userId }
}

// ── Scoreboard ──────────────────────────────────────────────────────────────

export interface AttemptRow {
  id: string
  sideId: string
  userId: string
  score: number
  answered: number
  answers: unknown
  startedAt: Date
  completedAt: Date | null
}

export interface SideBoard {
  side: BattleSideRow
  rosterIds: string[]
  roster: number
  participants: number
  participation: number
  meanPercent: number
  classScore: number
  best: BestScore[]
  numbers: Map<string, number>
  mvp: BestScore | null
  attempts: AttemptRow[]
}

export interface Scoreboard {
  sides: SideBoard[]
  winner: number | null
}

/**
 * Pure: per-side scores from rosters and attempts. Only attempts by a
 * student on that side's eligible roster count.
 */
export function buildScoreboard(
  battle: Pick<BattleWithSides, 'sides' | 'questionCount'>,
  rosters: Map<string, string[]>,
  attempts: AttemptRow[],
): Scoreboard {
  const sides = battle.sides.map((side) => {
    const rosterIds = rosters.get(side.id) ?? []
    const rosterSet = new Set(rosterIds)
    const own = attempts.filter((a) => a.sideId === side.id && rosterSet.has(a.userId))
    const best = bestScores(own)
    const s = sideScore(best, rosterIds.length, battle.questionCount)
    return { side, rosterIds, ...s, best, numbers: studentNumbers(best), mvp: mvpOf(best), attempts: own }
  })
  return { sides, winner: winningSide(sides.map((s) => s.classScore)) }
}

/** A frozen side's headline numbers come from the values stored at close. */
export function applyFrozen(board: Scoreboard): Scoreboard {
  const sides = board.sides.map((s) => {
    if (s.side.finalScore == null || s.side.finalRoster == null) return s
    const roster = s.side.finalRoster
    const participants = s.side.finalParticipants ?? s.participants
    const participation = roster > 0 ? Math.min(1, participants / roster) : 0
    const classScore = s.side.finalScore
    return {
      ...s,
      roster,
      participants,
      participation: Math.round(participation * 1000) / 1000,
      classScore,
      meanPercent: participation > 0 ? Math.round((classScore / participation) * 10) / 10 : 0,
    }
  })
  return { sides, winner: winningSide(sides.map((s) => s.classScore)) }
}

/**
 * Load rosters and attempts and score the battle. After the window closes the
 * headline result is frozen once (roster size, participants, class score,
 * finalizedAt) so later roster changes never rewrite a finished battle.
 */
export async function loadScoreboard(battle: BattleWithSides, now: Date = new Date()): Promise<Scoreboard> {
  const attempts: AttemptRow[] = await prisma.classBattleAttempt.findMany({
    where: { battleId: battle.id },
    select: { id: true, sideId: true, userId: true, score: true, answered: true, answers: true, startedAt: true, completedAt: true },
    orderBy: { startedAt: 'asc' },
  })
  const rosters = new Map<string, string[]>()
  if (battle.finalizedAt) {
    // Frozen: individual rows come from whoever played; the headline is stored.
    for (const side of battle.sides) rosters.set(side.id, [...new Set(attempts.filter((a) => a.sideId === side.id).map((a) => a.userId))])
    return applyFrozen(buildScoreboard(battle, rosters, attempts))
  }
  for (const side of battle.sides) rosters.set(side.id, side.classroomId ? await eligibleRosterIds(side.classroomId) : [])
  const board = buildScoreboard(battle, rosters, attempts)
  if (battlePhase(battle, now) === 'closed') {
    try {
      await prisma.$transaction([
        ...board.sides.map((s) =>
          prisma.classBattleSide.update({
            where: { id: s.side.id },
            data: { finalRoster: s.roster, finalParticipants: s.participants, finalScore: s.classScore },
          }),
        ),
        prisma.classBattle.update({ where: { id: battle.id }, data: { finalizedAt: now } }),
      ])
    } catch (err) {
      console.error('[battles] finalize failed (will retry on next view):', err)
    }
  }
  return board
}

// ── Views ───────────────────────────────────────────────────────────────────

export interface SideView {
  position: number
  label: string
  isMine: boolean
  roster: number
  participants: number
  participation: number
  meanPercent: number
  classScore: number
  mvp: { name: string; score: number } | null
}

function attemptOpenUntil(a: { startedAt: Date }, questionCount: number, closesAt: Date | null): Date {
  return attemptDeadline(a.startedAt, questionCount, closesAt, BATTLE_SECONDS_PER_QUESTION)
}

/** The attempt the student can still continue, if any. */
export function inProgressAttempt<T extends { startedAt: Date; completedAt: Date | null }>(
  attempts: T[],
  questionCount: number,
  closesAt: Date | null,
  now: Date = new Date(),
): T | null {
  for (const a of attempts) {
    if (a.completedAt) continue
    const until = attemptOpenUntil(a, questionCount, closesAt)
    if (now.getTime() <= until.getTime() + BATTLE_ATTEMPT_GRACE_SECONDS * 1000) return a
  }
  return null
}

async function publicNames(userIds: string[]): Promise<Map<string, string>> {
  if (userIds.length === 0) return new Map()
  const rows = await prisma.user.findMany({ where: { id: { in: userIds } }, select: { id: true, ...PUBLIC_NAME_SELECT } })
  return new Map(rows.map((u) => [u.id, studentPublicName(u)]))
}

/**
 * The MVP label for one side as `viewer` may see it:
 *  - the side's teacher: the student's real name;
 *  - a student on that side: the public name (alias or first name);
 *  - anyone else: "<label> · Student N".
 */
export function mvpLabel(
  board: SideBoard,
  viewer: BattleViewer,
  names: { full: Map<string, string>; public: Map<string, string> },
): { name: string; score: number } | null {
  const mvp = board.mvp
  if (!mvp) return null
  const n = board.numbers.get(mvp.userId) ?? 1
  const anon = anonymousStudentLabel(board.side.label, n)
  let name = anon
  if (viewer.kind === 'teacher' && viewer.positions.includes(board.side.position)) name = names.full.get(mvp.userId) ?? anon
  else if (viewer.kind === 'student' && viewer.position === board.side.position) name = names.public.get(mvp.userId) ?? anon
  return { name, score: mvp.score }
}

export interface BattleViewPayload {
  id: string
  phase: BattlePhase
  status: string
  format: string
  courseSlug: string
  courseName: string
  topicSlugs: string[]
  questionCount: number
  windowDays: number
  liveMinutes: number
  startsAt: string | null
  opensAt: string | null
  closesAt: string | null
  ownClasses: boolean
  viewer: BattleViewer['kind']
  sides: SideView[]
  winner: number | null
  /** Student only. */
  me?: {
    position: number
    bestScore: number | null
    attemptsUsed: number
    maxAttempts: number
    inProgress: boolean
    canPlay: boolean
    blockedReason: string | null
  }
  /** Teacher only: their own side(s). */
  teacher?: {
    positions: number[]
    agreement: { waitingOn: number[]; consentMissing: number[]; under13Present: boolean }
    canAccept: boolean
    canEdit: boolean
    canDecline: boolean
    canCancel: boolean
    lastEditedByMe: boolean
    mySides: {
      position: number
      classroomId: string | null
      label: string
      agreed: boolean
      under13Consent: boolean
      students: { userId: string; name: string; bestScore: number | null; attempts: number; completed: boolean }[]
      questionStats: { index: number; correctRate: number | null; answered: number }[]
    }[]
    otherSide: { position: number; label: string; classChosen: boolean; agreed: boolean; under13Consent: boolean } | null
    /** Only after the window closes, so neither class can preview the set. */
    questions?: { index: number; question: string; options: string[]; correctAnswer: number; explanation?: string }[]
  }
}

function iso(d: Date | null | undefined): string | null {
  return d ? d.toISOString() : null
}

/** Item-level correct rates on a side's best attempts. */
function questionStats(board: SideBoard, questionCount: number) {
  const bestAttemptIds = new Set<string>()
  for (const b of board.best) {
    // The attempt that produced the best score (first reaching it).
    const cand = board.attempts
      .filter((a) => a.userId === b.userId && a.score === b.score && a.answered > 0)
      .sort((x, y) => (x.completedAt ?? x.startedAt).getTime() - (y.completedAt ?? y.startedAt).getTime())[0]
    if (cand) bestAttemptIds.add(cand.id)
  }
  const answered = new Array(questionCount).fill(0)
  const correct = new Array(questionCount).fill(0)
  for (const a of board.attempts) {
    if (!bestAttemptIds.has(a.id)) continue
    for (const ans of parseStoredAnswers(a.answers)) {
      if (ans.q < 0 || ans.q >= questionCount) continue
      answered[ans.q] += 1
      if (ans.c) correct[ans.q] += 1
    }
  }
  return answered.map((n, index) => ({ index, answered: n, correctRate: n > 0 ? Math.round((correct[index] / n) * 100) : null }))
}

export async function buildBattleView(
  battle: BattleWithSides,
  viewer: BattleViewer,
  now: Date = new Date(),
): Promise<BattleViewPayload> {
  const phase = battlePhase(battle, now)
  const board = battle.status === 'ACCEPTED' ? await loadScoreboard(battle, now) : null
  const ownClasses = battle.sides.length === 2 && battle.sides[0].teacherId === battle.sides[1].teacherId

  // Names: real names only for the viewer's own side(s) as their teacher;
  // public names only for the student's own side.
  const full = new Map<string, string>()
  const pub = new Map<string, string>()
  if (board) {
    if (viewer.kind === 'teacher') {
      const ids = board.sides
        .filter((s) => viewer.positions.includes(s.side.position))
        .flatMap((s) => [...new Set([...s.rosterIds, ...s.best.map((b) => b.userId)])])
      for (const [k, v] of await ownClassFullNames(ids)) full.set(k, v)
    } else if (viewer.kind === 'student') {
      const mine = board.sides.find((s) => s.side.position === viewer.position)
      if (mine?.mvp) for (const [k, v] of await publicNames([mine.mvp.userId])) pub.set(k, v)
    }
  }

  const sides: SideView[] = battle.sides.map((side) => {
    const b = board?.sides.find((s) => s.side.id === side.id)
    const isMine =
      (viewer.kind === 'teacher' && viewer.positions.includes(side.position)) ||
      (viewer.kind === 'student' && viewer.position === side.position)
    return {
      position: side.position,
      label: side.label,
      isMine,
      roster: b?.roster ?? 0,
      participants: b?.participants ?? 0,
      participation: b?.participation ?? 0,
      meanPercent: b?.meanPercent ?? 0,
      classScore: b?.classScore ?? 0,
      mvp: b ? mvpLabel(b, viewer, { full, public: pub }) : null,
    }
  })

  const payload: BattleViewPayload = {
    id: battle.id,
    phase,
    status: battle.status,
    format: battle.format,
    courseSlug: battle.courseSlug,
    courseName: courseName(battle.courseSlug),
    topicSlugs: battle.topicSlugs,
    questionCount: battle.questionCount,
    windowDays: battle.windowDays,
    liveMinutes: battle.liveMinutes,
    startsAt: iso(battle.startsAt),
    opensAt: iso(battle.opensAt),
    closesAt: iso(battle.closesAt),
    ownClasses,
    viewer: viewer.kind,
    sides,
    winner: phase === 'closed' && board ? board.winner : null,
  }

  if (viewer.kind === 'student' && board) {
    const mine = board.sides.find((s) => s.side.position === viewer.position)!
    const myAttempts = await prisma.classBattleAttempt.findMany({
      where: { battleId: battle.id, userId: viewer.userId },
      select: { startedAt: true, completedAt: true, score: true, answered: true },
    })
    const myBest = mine.best.find((b) => b.userId === viewer.userId)
    const progress = inProgressAttempt(myAttempts, battle.questionCount, battle.closesAt, now)
    const gate = await studentPlayGate(battle, viewer.userId, myAttempts.length, now)
    payload.me = {
      position: viewer.position,
      bestScore: myBest?.score ?? (myAttempts.length ? Math.max(...myAttempts.map((a) => a.score)) : null),
      attemptsUsed: myAttempts.length,
      maxAttempts: BATTLE_MAX_ATTEMPTS,
      inProgress: !!progress && phase === 'open',
      canPlay: phase === 'open' && (!!progress || gate === null),
      blockedReason: progress ? null : gate,
    }
  }

  if (viewer.kind === 'teacher') {
    const under13Present =
      battle.status === 'ACCEPTED'
        ? battle.under13Present
        : await anyUnder13(battle.sides.map((s) => s.classroomId).filter((c): c is string => !!c), now)
    const agreement = agreementState(battle.sides, under13Present)
    const proposed = battle.status === 'PROPOSED'
    const myAgreed = battle.sides.filter((s) => viewer.positions.includes(s.position)).every((s) => !!s.agreedAt && !!s.classroomId)
    const myConsent = battle.sides.filter((s) => viewer.positions.includes(s.position)).every((s) => s.under13Consent)
    const other = ownClasses ? null : battle.sides.find((s) => !viewer.positions.includes(s.position)) ?? null
    payload.teacher = {
      positions: viewer.positions,
      agreement: { waitingOn: agreement.waitingOn, consentMissing: agreement.consentMissing, under13Present },
      canAccept: proposed && (!myAgreed || (under13Present && !myConsent)),
      canEdit: proposed,
      canDecline: proposed,
      canCancel: battle.status === 'ACCEPTED' && phase !== 'closed',
      lastEditedByMe: battle.lastEditedById === viewer.userId,
      mySides: battle.sides
        .filter((s) => viewer.positions.includes(s.position))
        .map((s) => {
          const b = board?.sides.find((x) => x.side.id === s.id)
          const bestBy = new Map((b?.best ?? []).map((x) => [x.userId, x]))
          const ids = b ? [...new Set([...b.rosterIds, ...b.best.map((x) => x.userId)])] : []
          return {
            position: s.position,
            classroomId: s.classroomId,
            label: s.label,
            agreed: !!s.agreedAt,
            under13Consent: s.under13Consent,
            students: ids
              .map((id) => ({
                userId: id,
                name: full.get(id) ?? 'Student',
                bestScore: bestBy.get(id)?.score ?? null,
                attempts: b?.attempts.filter((a) => a.userId === id).length ?? 0,
                completed: !!b?.attempts.some((a) => a.userId === id && a.completedAt),
              }))
              .sort((x, y) => (y.bestScore ?? -1) - (x.bestScore ?? -1) || x.name.localeCompare(y.name)),
            questionStats: b ? questionStats(b, battle.questionCount) : [],
          }
        }),
      otherSide: other
        ? { position: other.position, label: other.label, classChosen: !!other.classroomId, agreed: !!other.agreedAt, under13Consent: other.under13Consent }
        : null,
    }
    if (phase === 'closed') {
      payload.teacher.questions = parseStoredQuestions(battle.questions).map((q, index) => ({
        index,
        question: q.question,
        options: q.options,
        correctAnswer: q.correctAnswer,
        ...(q.explanation ? { explanation: q.explanation } : {}),
      }))
    }
  }

  return payload
}

/**
 * Why a student may not start a new attempt, or null when they may.
 * Checked again at start (play.ts); here it only drives the button.
 */
export async function studentPlayGate(
  battle: BattleWithSides,
  userId: string,
  attemptsUsed: number,
  now: Date = new Date(),
): Promise<string | null> {
  const phase = battlePhase(battle, now)
  if (phase === 'scheduled') return 'This battle has not started yet.'
  if (phase !== 'open') return 'This battle is over.'
  if (attemptsUsed >= BATTLE_MAX_ATTEMPTS) return `You have used all ${BATTLE_MAX_ATTEMPTS} attempts. Your best score counts.`
  const consented = battle.sides.length === 2 && battle.sides.every((s) => s.under13Consent)
  if (!consented) {
    const u = await prisma.user.findUnique({ where: { id: userId }, select: { birthYear: true } })
    if (u?.birthYear != null && now.getFullYear() - u.birthYear < 13) {
      return 'Your teacher needs to approve this battle for your class before you can play.'
    }
  }
  return null
}

/** Public, signed-out view: only a finished battle's aggregate result. */
export function publicView(view: BattleViewPayload): BattleViewPayload {
  return {
    ...view,
    viewer: 'none',
    sides: view.phase === 'closed'
      ? view.sides.map((s) => ({ ...s, isMine: false, mvp: null }))
      : view.sides.map((s) => ({ ...s, isMine: false, mvp: null, roster: 0, participants: 0, participation: 0, meanPercent: 0, classScore: 0 })),
    me: undefined,
    teacher: undefined,
  }
}
