import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireClassroomAccess } from '@/lib/teacher-auth'
import {
  VOCAB_DECKS,
  VOCAB_DECK_KEYS,
  VOCAB_MAX_RELEASE,
  catchUpClassVocab,
  classVocabWordIds,
  isVocabDeckKey,
  loadVocabDeck,
  releaseVocabWords,
  vocabClassroomIds,
} from '@/lib/vocab-release'

/** Words suggested for one release. */
const SUGGESTED = 15

interface Ctx { params: Promise<{ id: string }> }

/**
 * Vocabulary release for a class (src/lib/vocab-release.ts). Students in a
 * class that teaches SAT or ASVAB get that exam's words only when their teacher
 * releases them: after a live session (to the students who attended) or from
 * the Assignments tab (to the whole class).
 */

/** The students a release goes to: the class, or one session's attendees who are still in it. */
async function audience(classroomId: string, sessionId: string | null) {
  const members = await prisma.classroomMember.findMany({
    where: { classroomId, isActive: true },
    select: { userId: true, nickname: true, user: { select: { name: true } } },
    orderBy: { joinedAt: 'asc' },
  })
  let attended: Set<string> | null = null
  if (sessionId) {
    const session = await prisma.liveSession.findFirst({
      where: { id: sessionId, classroomId },
      select: { attendance: { select: { userId: true } } },
    })
    if (!session) return null
    attended = new Set(session.attendance.map((a) => a.userId))
  }
  return members.map((m) => ({
    id: m.userId,
    name: m.nickname || m.user.name || 'Student',
    attended: attended ? attended.has(m.userId) : null,
  }))
}

async function heldCounts(userIds: string[], wordIds: string[]): Promise<Map<string, number>> {
  const counts = new Map<string, number>()
  if (userIds.length === 0 || wordIds.length === 0) return counts
  const rows = await prisma.flashcardProgress.findMany({
    where: { userId: { in: userIds }, flashcardId: { in: wordIds } },
    select: { userId: true, flashcardId: true },
    distinct: ['userId', 'flashcardId'],
  })
  for (const r of rows) counts.set(r.userId, (counts.get(r.userId) ?? 0) + 1)
  return counts
}

/** GET ?sessionId= : each word deck this class teaches, and how many of its words each student holds. */
export async function GET(req: NextRequest, { params }: Ctx) {
  const { id } = await params
  const access = await requireClassroomAccess(id)
  if ('error' in access) return access.error

  const sessionId = req.nextUrl.searchParams.get('sessionId')
  const students = await audience(id, sessionId)
  if (!students) return NextResponse.json({ error: 'Session not found' }, { status: 404 })
  const decks = await Promise.all(
    VOCAB_DECK_KEYS.map(async (key) => {
      if (!(await vocabClassroomIds([id], key)).has(id)) return null
      const { wordIds } = await loadVocabDeck(key)
      if (wordIds.length === 0) return null
      const ids = students.map((s) => s.id)
      const classWords = await classVocabWordIds(id, key)
      const [held, ofClass] = await Promise.all([heldCounts(ids, wordIds), heldCounts(ids, classWords)])
      return {
        key,
        label: VOCAB_DECKS[key].label,
        orderNote: VOCAB_DECKS[key].orderNote,
        totalWords: wordIds.length,
        suggested: SUGGESTED,
        max: VOCAB_MAX_RELEASE,
        students: students.map((s) => ({ ...s, held: held.get(s.id) ?? 0, behind: classWords.length - (ofClass.get(s.id) ?? 0) })),
      }
    }),
  )
  return NextResponse.json({ decks: decks.filter((d) => d !== null) })
}

/**
 * POST { deck, count, sessionId?, studentIds? }: give each student their next `count` words of that deck.
 * With sessionId, only students who attended that session get them; with
 * studentIds, only those of them the teacher picked.
 * POST { deck, catchUp: true }: give every student the class's words they are missing.
 */
export async function POST(req: NextRequest, { params }: Ctx) {
  const { id } = await params
  const access = await requireClassroomAccess(id)
  if ('error' in access) return access.error

  const body = await req.json().catch(() => ({}))
  // Pages opened before ASVAB had a deck send no `deck`.
  const deck = body?.deck ?? 'sat'
  if (!isVocabDeckKey(deck)) return NextResponse.json({ error: 'Unknown vocabulary deck.' }, { status: 400 })
  if (body?.catchUp === true) {
    const members = await prisma.classroomMember.findMany({ where: { classroomId: id, isActive: true }, select: { userId: true } })
    const given = await catchUpClassVocab(id, members.map((m) => m.userId), { only: deck })
    return NextResponse.json({ caughtUp: [...given.values()].filter((n) => n > 0).length })
  }
  const count = Number(body?.count)
  if (!Number.isInteger(count) || count < 1 || count > VOCAB_MAX_RELEASE) {
    return NextResponse.json({ error: `Choose between 1 and ${VOCAB_MAX_RELEASE} words.` }, { status: 400 })
  }
  const sessionId = typeof body?.sessionId === 'string' ? body.sessionId : null
  const students = await audience(id, sessionId)
  if (!students) return NextResponse.json({ error: 'Session not found' }, { status: 404 })
  const picked = Array.isArray(body?.studentIds) ? new Set((body.studentIds as unknown[]).filter((x): x is string => typeof x === 'string')) : null
  const targets = students.filter((s) => s.attended !== false && (!picked || picked.has(s.id)))
  if (targets.length === 0) return NextResponse.json({ error: 'Choose at least one student.' }, { status: 400 })

  const results = []
  for (const s of targets) {
    const r = await releaseVocabWords(s.id, count, deck, [`class:${id}`])
    results.push({ id: s.id, name: s.name, released: r.released, held: r.held })
  }
  const totalWords = (await loadVocabDeck(deck)).wordIds.length
  return NextResponse.json({ totalWords, results })
}
