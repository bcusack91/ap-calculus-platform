/**
 * Class battles: proposing, editing, accepting, declining and cancelling.
 *
 * Cross-school battles live inside a TeacherThread and need directory access
 * (invite-only). Own-class battles (both sides the same teacher, Plan E11.9
 * "House League") need only the TEACHER role and are agreed at once.
 * A proposal becomes a battle when both sides picked a class and agreed to the
 * current terms, and, if any student in either class is under 13, both
 * teachers ticked the consent box. The question set is built then, once.
 */
import { Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { buildQuestionPool, getCourseEntry, getCourseTopics } from '@/lib/teacher-lobby-courses'
import { BATTLE_MAX_QUESTIONS } from './constants'
import { requireDirectoryAccess, requireTeacherUser, isBlockedBetween, otherTeacherId, teacherIsReachable, threadForParticipant, type TeacherUser } from './access'
import { agreementState, battleWindow, checkSideLabel, parseBattleTerms, termsChanged, type BattleTerms } from './logic'
import { announceBattle } from './notify'
import { anyUnder13, BATTLE_WITH_SIDES, courseName, teacherClassOptions, type BattleWithSides } from './server'
import { berror } from './http'
import type { NextResponse } from 'next/server'

export type ActionResult<T> = { ok: true; value: T } | { ok: false; response: NextResponse }

const fail = (status: number, error: string, code?: string): { ok: false; response: NextResponse } => ({
  ok: false,
  response: berror(status, error, code),
})

/** Course and topics exist in the question registry, with enough questions. */
export async function checkCourseAndTopics(terms: BattleTerms): Promise<string | null> {
  if (!getCourseEntry(terms.courseSlug)) return 'That course is not available for battles.'
  const topics = await getCourseTopics(terms.courseSlug)
  const bySlug = new Map(topics.map((t) => [t.slug, t.count]))
  const unknown = terms.topicSlugs.filter((t) => !bySlug.has(t))
  if (unknown.length) return 'One of the topics is not available for this course.'
  if (terms.topicSlugs.length > 0) {
    const available = terms.topicSlugs.reduce((n, t) => n + (bySlug.get(t) ?? 0), 0)
    if (available < terms.questionCount) {
      return `Those topics have only ${available} questions. Add topics or ask for fewer questions.`
    }
  }
  return null
}

/** A classroom the teacher owns, active and not a demo class. */
async function ownClassroom(teacherId: string, classroomId: unknown) {
  if (typeof classroomId !== 'string' || !classroomId) return null
  const options = await teacherClassOptions(teacherId)
  return options.find((c) => c.id === classroomId) ?? null
}

function defaultLabel(c: { name: string; section: string | null }, school: string | null | undefined): string {
  const cls = c.section ? `${c.name} · ${c.section}` : c.name
  return (school ? `${school} · ${cls}` : cls).slice(0, 40)
}

function termsOf(b: BattleWithSides): BattleTerms {
  return {
    courseSlug: b.courseSlug,
    topicSlugs: b.topicSlugs,
    questionCount: b.questionCount,
    format: b.format,
    windowDays: b.windowDays,
    startsAt: b.startsAt,
    liveMinutes: b.liveMinutes,
  }
}

async function loadBattle(id: string) {
  return prisma.classBattle.findUnique({ where: { id }, include: BATTLE_WITH_SIDES })
}

/**
 * Turn an agreed proposal into a battle: check under-13 consent, build the
 * fixed question set, fix the window and tell both classes. Idempotent: only
 * a PROPOSED battle is updated (status guard), so a double click cannot
 * build two sets.
 */
export async function maybeStartBattle(battleId: string, now: Date = new Date()): Promise<BattleWithSides | null> {
  const battle = await loadBattle(battleId)
  if (!battle || battle.status !== 'PROPOSED') return battle
  const classIds = battle.sides.map((s) => s.classroomId).filter((c): c is string => !!c)
  const under13Present = await anyUnder13(classIds, now)
  const state = agreementState(battle.sides, under13Present)
  if (!state.ready) {
    if (under13Present !== battle.under13Present) {
      await prisma.classBattle.update({ where: { id: battle.id }, data: { under13Present } })
    }
    return loadBattle(battleId)
  }
  const pool = await buildQuestionPool(battle.courseSlug, battle.topicSlugs, Math.min(battle.questionCount, BATTLE_MAX_QUESTIONS))
  if (pool.length === 0) return battle
  const questions = pool.map((q) => ({
    id: q.id,
    question: q.question,
    options: q.options,
    correctAnswer: q.correctAnswer,
    ...(q.explanation ? { explanation: q.explanation } : {}),
    ...(q.difficulty ? { difficulty: q.difficulty } : {}),
    ...(q.topicSlug ? { topicSlug: q.topicSlug } : {}),
    ...((q as { figureRef?: string }).figureRef ? { figureRef: (q as { figureRef?: string }).figureRef } : {}),
  }))
  const { opensAt, closesAt } = battleWindow(termsOf(battle), now)
  const updated = await prisma.classBattle.updateMany({
    where: { id: battle.id, status: 'PROPOSED' },
    data: {
      status: 'ACCEPTED',
      acceptedAt: now,
      opensAt,
      closesAt,
      under13Present,
      questionCount: questions.length,
      questions: questions as unknown as Prisma.InputJsonValue,
    },
  })
  if (updated.count === 1) {
    const listings = await prisma.teacherDirectoryListing.findMany({
      where: { teacherId: { in: battle.sides.map((s) => s.teacherId) } },
      select: { teacherId: true, timeZone: true },
    })
    await announceBattle({
      id: battle.id,
      format: battle.format,
      questionCount: questions.length,
      opensAt,
      closesAt,
      courseName: courseName(battle.courseSlug),
      sides: battle.sides.map((s) => ({ teacherId: s.teacherId, classroomId: s.classroomId, label: s.label })),
      timeZones: Object.fromEntries(listings.map((l) => [l.teacherId, l.timeZone])),
    })
  }
  return loadBattle(battleId)
}

/**
 * POST /api/battles. Body: terms, classroomId, label, under13Consent, and
 * either threadId (cross-school) or opponentClassroomId (own classes).
 */
export async function proposeBattle(userId: string | null, body: Record<string, unknown>, now: Date = new Date()): Promise<ActionResult<BattleWithSides>> {
  const crossSchool = typeof body.threadId === 'string' && body.threadId.length > 0
  const access = crossSchool ? await requireDirectoryAccess(userId) : await requireTeacherUser(userId)
  if (!access.ok) return access
  const me: TeacherUser = access.user

  const terms = parseBattleTerms(body, now)
  if (!terms.ok) return fail(400, terms.reason, 'BAD_TERMS')
  const courseProblem = await checkCourseAndTopics(terms.value)
  if (courseProblem) return fail(400, courseProblem, 'BAD_TERMS')

  const myClass = await ownClassroom(me.id, body.classroomId)
  if (!myClass) return fail(400, 'Pick one of your classes.', 'BAD_CLASS')
  const myListing = await prisma.teacherDirectoryListing.findUnique({ where: { teacherId: me.id }, select: { schoolName: true } })
  const myLabel = checkSideLabel(body.label ?? defaultLabel(myClass, myListing?.schoolName))
  if (!myLabel.ok) return fail(400, myLabel.reason, 'BAD_LABEL')
  const consent = body.under13Consent === true

  const base = {
    createdById: me.id,
    lastEditedById: me.id,
    courseSlug: terms.value.courseSlug,
    topicSlugs: terms.value.topicSlugs,
    questionCount: terms.value.questionCount,
    format: terms.value.format,
    windowDays: terms.value.windowDays,
    startsAt: terms.value.startsAt,
    liveMinutes: terms.value.liveMinutes,
  }

  if (crossSchool) {
    const thread = await threadForParticipant(String(body.threadId), me.id)
    if (!thread) return fail(404, 'Conversation not found.')
    const otherId = otherTeacherId(thread, me.id)
    if (await isBlockedBetween(me.id, otherId)) return fail(403, 'You cannot propose a battle in this conversation.', 'BLOCKED')
    if (!(await teacherIsReachable(otherId))) return fail(403, 'This teacher is no longer in the directory.', 'UNREACHABLE')
    const otherListing = await prisma.teacherDirectoryListing.findUnique({ where: { teacherId: otherId }, select: { schoolName: true, displayName: true } })
    const otherLabel = checkSideLabel(otherListing?.schoolName || `${otherListing?.displayName ?? 'Other'}'s class`)
    const battle = await prisma.classBattle.create({
      data: {
        ...base,
        threadId: thread.id,
        sides: {
          create: [
            { position: 0, teacherId: me.id, classroomId: myClass.id, label: myLabel.value, agreedAt: now, under13Consent: consent },
            { position: 1, teacherId: otherId, classroomId: null, label: otherLabel.ok ? otherLabel.value : 'Other class' },
          ],
        },
      },
      include: BATTLE_WITH_SIDES,
    })
    await prisma.teacherThread.update({ where: { id: thread.id }, data: { lastMessageAt: now } })
    return { ok: true, value: battle }
  }

  const theirClass = await ownClassroom(me.id, body.opponentClassroomId)
  if (!theirClass) return fail(400, 'Pick the class to battle against.', 'BAD_CLASS')
  if (theirClass.id === myClass.id) return fail(400, 'Pick two different classes.', 'BAD_CLASS')
  const theirLabel = checkSideLabel(body.opponentLabel ?? defaultLabel(theirClass, null))
  if (!theirLabel.ok) return fail(400, theirLabel.reason, 'BAD_LABEL')
  const created = await prisma.classBattle.create({
    data: {
      ...base,
      sides: {
        create: [
          { position: 0, teacherId: me.id, classroomId: myClass.id, label: myLabel.value, agreedAt: now, under13Consent: consent },
          { position: 1, teacherId: me.id, classroomId: theirClass.id, label: theirLabel.value, agreedAt: now, under13Consent: consent },
        ],
      },
    },
    include: BATTLE_WITH_SIDES,
  })
  const started = await maybeStartBattle(created.id, now)
  return { ok: true, value: started ?? created }
}

/**
 * PATCH /api/battles/[id] { action: 'accept' | 'edit' | 'decline' | 'cancel', ... }.
 * Only a side's teacher. Cross-school battles also need directory access.
 */
export async function updateBattle(
  userId: string | null,
  battleId: string,
  body: Record<string, unknown>,
  now: Date = new Date(),
): Promise<ActionResult<BattleWithSides>> {
  const base = await requireTeacherUser(userId)
  if (!base.ok) return base
  const me = base.user
  const battle = await loadBattle(battleId)
  if (!battle) return fail(404, 'Battle not found.')
  const mine = battle.sides.filter((s) => s.teacherId === me.id)
  if (mine.length === 0) return fail(404, 'Battle not found.')
  const ownClasses = mine.length === battle.sides.length
  if (!ownClasses) {
    const access = await requireDirectoryAccess(me.id)
    if (!access.ok) return access
  }
  const action = body.action

  if (action === 'decline' || action === 'cancel') {
    const allowed = action === 'decline' ? battle.status === 'PROPOSED' : battle.status === 'ACCEPTED' || battle.status === 'PROPOSED'
    if (!allowed) return fail(409, action === 'decline' ? 'This proposal is no longer open.' : 'This battle can no longer be cancelled.')
    if (action === 'cancel' && battle.closesAt && battle.closesAt <= now) return fail(409, 'This battle is already over.')
    await prisma.classBattle.update({
      where: { id: battle.id },
      data: { status: action === 'decline' ? 'DECLINED' : 'CANCELLED', lastEditedById: me.id },
    })
    return { ok: true, value: (await loadBattle(battle.id))! }
  }

  if (action !== 'accept' && action !== 'edit') return fail(400, 'Unknown action.')
  if (battle.status !== 'PROPOSED') return fail(409, 'This proposal is no longer open.')
  if (!ownClasses) {
    const otherId = battle.sides.find((s) => s.teacherId !== me.id)!.teacherId
    if (await isBlockedBetween(me.id, otherId)) return fail(403, 'You cannot change this battle.', 'BLOCKED')
  }

  // My side (the first of mine; own-class battles edit both together).
  const side = mine[0]
  let classroomId = side.classroomId
  if (body.classroomId !== undefined) {
    const c = await ownClassroom(me.id, body.classroomId)
    if (!c) return fail(400, 'Pick one of your classes.', 'BAD_CLASS')
    classroomId = c.id
  }
  if (!classroomId) return fail(400, 'Pick which of your classes will play.', 'BAD_CLASS')
  if (battle.sides.some((s) => s.id !== side.id && s.classroomId === classroomId)) {
    return fail(400, 'Pick two different classes.', 'BAD_CLASS')
  }
  let label = side.label
  if (body.label !== undefined) {
    const l = checkSideLabel(body.label)
    if (!l.ok) return fail(400, l.reason, 'BAD_LABEL')
    label = l.value
  }
  const consent = body.under13Consent === undefined ? side.under13Consent : body.under13Consent === true

  let termsData: Partial<BattleTerms> = {}
  let resetOther = false
  if (action === 'edit') {
    const t = parseBattleTerms({ ...termsOf(battle), ...body, startsAt: body.startsAt === undefined ? battle.startsAt?.toISOString() : body.startsAt }, now)
    if (!t.ok) return fail(400, t.reason, 'BAD_TERMS')
    const problem = await checkCourseAndTopics(t.value)
    if (problem) return fail(400, problem, 'BAD_TERMS')
    if (termsChanged(termsOf(battle), t.value)) {
      termsData = t.value
      resetOther = true
    }
    // A changed class or label is a new offer too.
    if (classroomId !== side.classroomId || label !== side.label) resetOther = true
  }

  await prisma.$transaction([
    prisma.classBattle.update({
      where: { id: battle.id },
      data: { ...termsData, lastEditedById: me.id },
    }),
    prisma.classBattleSide.update({
      where: { id: side.id },
      data: { classroomId, label, agreedAt: now, under13Consent: consent },
    }),
    ...(ownClasses
      ? battle.sides.filter((s) => s.id !== side.id).map((s) =>
          prisma.classBattleSide.update({ where: { id: s.id }, data: { agreedAt: now, under13Consent: consent } }),
        )
      : resetOther
        ? battle.sides.filter((s) => s.teacherId !== me.id).map((s) =>
            prisma.classBattleSide.update({ where: { id: s.id }, data: { agreedAt: null } }),
          )
        : []),
  ])
  const after = await maybeStartBattle(battle.id, now)
  return { ok: true, value: after ?? (await loadBattle(battle.id))! }
}
