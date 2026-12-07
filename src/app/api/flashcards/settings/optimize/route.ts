import { NextResponse } from 'next/server'
import { Prisma, type FlashcardRating } from '@prisma/client'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import type { StoredFsrsParams } from '@/lib/flashcard-scheduler'
import { buildTrainingSet, optimizeFsrsAsync, type ReviewEvent } from '@/lib/fsrs-optimizer'
import type { FsrsGrade } from '@/lib/fsrs'

/**
 * A student's own FSRS parameters (Anki's "Optimize").
 *
 * POST   /api/flashcards/settings/optimize  { tzOffset?: number }
 *        Fits the parameters to the student's review log and stores them.
 *        → { status: 'fitted', reviews, fittedAt }
 *          { status: 'no_gain', reviews }   the defaults already fit; any old fit is cleared
 *          { status: 'too_few', reviews, needed }
 * DELETE /api/flashcards/settings/optimize
 *        Back to the default parameters.
 *
 * The fit changes how FUTURE ratings are scheduled; due dates already set
 * stay as they are.
 */

// A fit takes a second or two; the budget below is the ceiling.
export const maxDuration = 60
const FIT_BUDGET_MS = 25_000
/** Most recent ratings read for a fit (far more than any student has today). */
const MAX_LOG_ROWS = 60_000

const GRADE: Record<FlashcardRating, FsrsGrade> = { AGAIN: 1, HARD: 2, GOOD: 3, EASY: 4 }
const NO_STORE = { headers: { 'Cache-Control': 'private, no-store' } }

export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const userId = session.user.id
  const body = (await request.json().catch(() => null)) as { tzOffset?: unknown } | null
  const tzOffset = typeof body?.tzOffset === 'number' && Number.isFinite(body.tzOffset) ? body.tzOffset : 0

  const logs = await prisma.flashcardReviewLog.findMany({
    where: { userId },
    orderBy: { reviewedAt: 'desc' },
    take: MAX_LOG_ROWS,
    select: { flashcardId: true, context: true, rating: true, reviewedAt: true, wasNew: true, intervalBefore: true },
  })
  const events: ReviewEvent[] = logs.map((l) => ({
    // Each study mode's deck schedules a card separately.
    card: `${l.context}|${l.flashcardId}`,
    grade: GRADE[l.rating],
    at: l.reviewedAt.getTime(),
    wasNew: l.wasNew,
    intervalBefore: l.intervalBefore,
  }))
  const result = await optimizeFsrsAsync(buildTrainingSet(events, tzOffset), { budgetMs: FIT_BUDGET_MS })

  if (result.status === 'too_few') return NextResponse.json(result, NO_STORE)
  if (result.status === 'no_gain') {
    await prisma.user.update({ where: { id: userId }, data: { flashcardFsrsParams: Prisma.DbNull } })
    return NextResponse.json({ status: 'no_gain', reviews: result.reviews }, NO_STORE)
  }
  const stored: StoredFsrsParams = {
    w: result.weights,
    at: new Date().toISOString(),
    reviews: result.reviews,
    lossBefore: result.lossBefore,
    lossAfter: result.lossAfter,
  }
  await prisma.user.update({ where: { id: userId }, data: { flashcardFsrsParams: stored as unknown as object } })
  return NextResponse.json({ status: 'fitted', reviews: result.reviews, fittedAt: stored.at }, NO_STORE)
}

export async function DELETE() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  await prisma.user.update({ where: { id: session.user.id }, data: { flashcardFsrsParams: Prisma.DbNull } })
  return NextResponse.json({ status: 'default' }, NO_STORE)
}
