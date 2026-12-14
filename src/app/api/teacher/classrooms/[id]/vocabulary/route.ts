import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireClassroomAccess } from '@/lib/teacher-auth'
import {
  VOCAB_MAX_RELEASE,
  VOCAB_WORDS_PER_TOPIC,
  loadVocabDeck,
  releaseVocabWords,
  satClassroomIds,
} from '@/lib/sat-vocab-release'

interface Ctx { params: Promise<{ id: string }> }

/**
 * SAT vocabulary release for a class (src/lib/sat-vocab-release.ts). Students
 * in a class that teaches SAT get vocabulary words only when their teacher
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

/** GET ?sessionId= — does this class teach SAT, and how many words each student holds. */
export async function GET(req: NextRequest, { params }: Ctx) {
  const { id } = await params
  const access = await requireClassroomAccess(id)
  if ('error' in access) return access.error

  const sessionId = req.nextUrl.searchParams.get('sessionId')
  const [teaches, students, deck] = await Promise.all([satClassroomIds([id]), audience(id, sessionId), loadVocabDeck()])
  if (!students) return NextResponse.json({ error: 'Session not found' }, { status: 404 })
  const held = await heldCounts(students.map((s) => s.id), deck.wordIds)
  return NextResponse.json({
    teachesSat: teaches.has(id),
    totalWords: deck.wordIds.length,
    suggested: VOCAB_WORDS_PER_TOPIC,
    max: VOCAB_MAX_RELEASE,
    students: students.map((s) => ({ ...s, held: held.get(s.id) ?? 0 })),
  })
}

/**
 * POST { count, sessionId?, studentIds? } — give each student their next `count` words.
 * With sessionId, only students who attended that session get them; with
 * studentIds, only those of them the teacher picked.
 */
export async function POST(req: NextRequest, { params }: Ctx) {
  const { id } = await params
  const access = await requireClassroomAccess(id)
  if ('error' in access) return access.error

  const body = await req.json().catch(() => ({}))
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
    const r = await releaseVocabWords(s.id, count, [`class:${id}`])
    results.push({ id: s.id, name: s.name, released: r.released, held: r.held })
  }
  const totalWords = (await loadVocabDeck()).wordIds.length
  return NextResponse.json({ totalWords, results })
}
