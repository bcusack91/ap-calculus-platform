import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireClassroomAccess } from '@/lib/teacher-auth'
import { DEFAULT_DESIRED_RETENTION, DESIRED_RETENTION_MAX, DESIRED_RETENTION_MIN, normalizeRetention } from '@/lib/fsrs'

interface Ctx { params: Promise<{ id: string }> }

const NO_STORE = { headers: { 'Cache-Control': 'private, no-store' } }

/**
 * The class's flashcard scheduler lock (teacher + co-teacher). By default
 * each student chooses between the standard schedule and FSRS under
 * Flashcards › Advanced; a teacher can set one for the whole class.
 *
 * GET   — { lock: null | 'standard' | 'fsrs', desiredRetention, bounds }
 * PATCH — { lock: null | 'standard' | 'fsrs', desiredRetention?: number }
 *         desiredRetention (0.70-0.97) is the class's FSRS target; it is
 *         kept when the lock is not 'fsrs', so switching back restores it.
 *
 * The lock decides how the students' FUTURE ratings are scheduled. Their own
 * choice is kept and returns when the lock is lifted.
 */
async function snapshot(classroomId: string) {
  const c = await prisma.classroom.findUnique({
    where: { id: classroomId },
    select: { flashcardSchedulerLock: true, flashcardLockRetention: true },
  })
  const lock = c?.flashcardSchedulerLock === 'standard' || c?.flashcardSchedulerLock === 'fsrs' ? c.flashcardSchedulerLock : null
  return {
    lock,
    desiredRetention: normalizeRetention(c?.flashcardLockRetention),
    bounds: { min: DESIRED_RETENTION_MIN, max: DESIRED_RETENTION_MAX, default: DEFAULT_DESIRED_RETENTION },
  }
}

export async function GET(_req: NextRequest, { params }: Ctx) {
  const { id } = await params
  const access = await requireClassroomAccess(id)
  if ('error' in access) return access.error
  return NextResponse.json(await snapshot(id), NO_STORE)
}

export async function PATCH(req: NextRequest, { params }: Ctx) {
  const { id } = await params
  const access = await requireClassroomAccess(id)
  if ('error' in access) return access.error
  const body = (await req.json().catch(() => null)) as { lock?: unknown; desiredRetention?: unknown } | null
  if (!body || !('lock' in body) || (body.lock !== null && body.lock !== 'standard' && body.lock !== 'fsrs')) {
    return NextResponse.json({ error: 'lock must be "standard", "fsrs", or null to let students choose' }, { status: 400 })
  }
  const data: { flashcardSchedulerLock: string | null; flashcardLockRetention?: number } = { flashcardSchedulerLock: body.lock }
  if ('desiredRetention' in body && body.desiredRetention !== undefined) {
    const r = body.desiredRetention
    if (typeof r !== 'number' || !Number.isFinite(r) || r < DESIRED_RETENTION_MIN || r > DESIRED_RETENTION_MAX) {
      return NextResponse.json(
        { error: `Target retention must be between ${Math.round(DESIRED_RETENTION_MIN * 100)}% and ${Math.round(DESIRED_RETENTION_MAX * 100)}%` },
        { status: 400 },
      )
    }
    data.flashcardLockRetention = Math.round(r * 100) / 100
  }
  await prisma.classroom.update({ where: { id }, data })
  return NextResponse.json(await snapshot(id), NO_STORE)
}
