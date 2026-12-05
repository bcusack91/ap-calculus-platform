import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { getActiveStudyContext } from '@/lib/study-context'
import { getDailyQueueState } from '@/lib/flashcard-daily-queue'
import { servedFlashcardWhere, servedProgressWhere } from '@/lib/flashcard-yield'
import { yieldPrefsFor } from '@/lib/flashcard-yield-prefs'
import { interleaveCards } from '@/lib/user-flashcard-ids'
import { earlierDue, loadOwnQueue, ownCardAsSessionCard } from '@/lib/user-flashcards'
import { schedulerPrefsForUser } from '@/lib/flashcard-scheduler-server'

/**
 * GET /api/flashcards/session?topicSlug=xxx&limit=20
 * Returns a batch of due/new flashcards for a study session
 */
export async function GET(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const topicSlug = req.nextUrl.searchParams.get('topicSlug')
    const limit = Math.min(Number(req.nextUrl.searchParams.get('limit')) || 20, 50)

    const now = new Date()
    const userId = session.user.id
    // Sessions are scoped to the active study mode: a card mastered in the
    // personal deck is NEW again inside a fresh class/course mode.
    const context = await getActiveStudyContext(userId)
    // Low-yield cards are hidden unless the student opted in. A topic drill may
    // also ask for them explicitly (?includeLowYield=1) without changing the
    // daily-limit numbers, which this branch never composes anyway.
    const drillEverything = !!topicSlug && req.nextUrl.searchParams.get('includeLowYield') === '1'
    const prefs = drillEverything ? { includeMedium: true, includeLow: true } : await yieldPrefsFor(userId)
    const yieldWhere = servedProgressWhere(prefs)
    // Sent with the cards so the rating-button previews use the student's scheduler.
    const scheduler = await schedulerPrefsForUser(userId)

    // UNSCOPED (the dashboard widget): serve only the user's own deck — cards
    // already unlocked into the active study context. The old query served
    // `progress: { none: ... }` cards from the ENTIRE platform (any course,
    // never unlocked), which both bypassed the flashcard-unlock rule and
    // polluted the deck with unrelated courses' cards. Newly unlocked cards
    // carry progress rows with reviewCount 0, so "new" cards still appear.
    if (!topicSlug) {
      // Student's timezone offset (JS getTimezoneOffset convention) for
      // computing "cards returning later today" in their local day.
      const tzOffsetParam = Number(req.nextUrl.searchParams.get('tzOffset'))
      const tzOffsetMs = Number.isFinite(tzOffsetParam) ? tzOffsetParam * 60000 : 0
      const localNow = new Date(now.getTime() - tzOffsetMs)
      const localDayEnd = new Date(localNow)
      localDayEnd.setUTCHours(23, 59, 59, 999)
      const endOfStudentDay = new Date(localDayEnd.getTime() + tzOffsetMs)

      // Anki-style daily limits (same composition as GET /api/flashcards/
      // review — see src/lib/flashcard-daily-queue.ts): due REVIEW cards
      // first (capped at the remaining max-reviews/day allowance), then NEW
      // cards — including drip-backlog cards with future nextReview dates,
      // pulled forward up to the remaining new-cards/day allowance.
      const dailyState = await getDailyQueueState(userId, context, now)

      const cardInclude = {
        flashcard: { include: { topic: { select: { slug: true, title: true } } } },
      }
      const [reviewRows, dueLaterToday, nextUpcoming] = await Promise.all([
        dailyState.reviewsToday > 0
          ? prisma.flashcardProgress.findMany({
              where: { userId, context, reviewCount: { gt: 0 }, nextReview: { lte: now }, ...yieldWhere },
              include: cardInclude,
              orderBy: { nextReview: 'asc' },
              take: Math.min(limit, dailyState.reviewsToday),
            })
          : Promise.resolve([]),
        // Learning-step returns later today (reviewCount > 0 only — new-card
        // drip dates don't gate availability anymore, the allowance does).
        prisma.flashcardProgress.count({
          where: { userId, context, reviewCount: { gt: 0 }, nextReview: { gt: now, lte: endOfStudentDay }, ...yieldWhere },
        }),
        prisma.flashcardProgress.findFirst({
          where: { userId, context, reviewCount: { gt: 0 }, nextReview: { gt: now }, ...yieldWhere },
          orderBy: { nextReview: 'asc' },
          select: { nextReview: true },
        }),
      ])

      const newTake = Math.min(limit - reviewRows.length, dailyState.newToday)
      const newRows = newTake > 0
        ? await prisma.flashcardProgress.findMany({
            where: { userId, context, reviewCount: 0, ...yieldWhere },
            include: cardInclude,
            orderBy: { nextReview: 'asc' },
            take: newTake,
          })
        : []
      const rows = [...reviewRows, ...newRows]

      const siteCards = rows.map((r) => ({
          id: r.flashcard.id,
          front: r.flashcard.front,
          back: r.flashcard.back,
          topicSlug: r.flashcard.topic?.slug,
          topicTitle: r.flashcard.topic?.title,
          // Never-reviewed unlocks present as "new" (null progress shows the
          // New badge; the SRS preview defaults match a fresh row anyway).
          progress: r.reviewCount === 0
            ? null
            : { flashcardId: r.flashcardId, nextReview: r.nextReview, repetitions: r.repetitions, easeFactor: r.easeFactor, interval: r.interval, isMinuteInterval: r.isMinuteInterval, fsrsStability: r.fsrsStability, fsrsDifficulty: r.fsrsDifficulty, lastReviewed: r.lastReviewed },
      }))

      // Student-made cards: `own=1` interleaves due own cards (they keep their
      // own SRS columns and never count against the daily limits), `own=0`
      // reports counts only, absent = legacy response.
      const ownParam = req.nextUrl.searchParams.get('own')
      const includeOwn = ownParam === '1'
      const own = ownParam === null
        ? null
        : await loadOwnQueue(userId, { now, endOfStudentDay, take: includeOwn ? Math.min(10, limit) : 0 })
      const cards = includeOwn && own
        ? interleaveCards<unknown>(siteCards, own.cards.map(ownCardAsSessionCard))
        : siteCards

      return NextResponse.json({
        cards,
        scheduler,
        stats: {
          // Today's remaining workload under the daily limits.
          dueCount: dailyState.dueToday,
          newCount: dailyState.newToday,
          totalInDeck: dailyState.dueToday,
          sessionSize: cards.length,
          reviewsBeyondLimit: dailyState.reviewsBeyondLimit,
          newBeyondLimit: dailyState.newBeyondLimit,
          limits: dailyState.limits,
          dueLaterToday: dueLaterToday + (includeOwn && own ? own.dueLaterToday : 0),
          nextDueAt: includeOwn && own ? earlierDue(nextUpcoming?.nextReview, own.nextDueAt) : nextUpcoming?.nextReview ?? null,
          ...(own ? { ownTotal: own.total, ownDue: own.due, ownIncluded: includeOwn } : {}),
        },
      })
    }

    // TOPIC-SCOPED: deliberate practice of one topic — due cards first, then
    // cards never seen in this context (browse-style access to that topic).
    const topicFilter = { topic: { slug: topicSlug }, ...servedFlashcardWhere(prefs) }

    // Query due cards and new cards directly from DB instead of fetching all and filtering in JS
    const [dueCards, newCards] = await Promise.all([
      // Cards with existing progress that are due for review
      prisma.flashcard.findMany({
        where: {
          ...topicFilter,
          progress: {
            some: { userId, context, nextReview: { lte: now } },
          },
        },
        include: {
          topic: { select: { slug: true, title: true } },
          progress: {
            where: { userId, context },
            select: { flashcardId: true, nextReview: true, repetitions: true, easeFactor: true, interval: true, isMinuteInterval: true, fsrsStability: true, fsrsDifficulty: true, lastReviewed: true },
            take: 1,
          },
        },
        take: limit,
      }),
      // Cards with no progress record for this user (never seen)
      prisma.flashcard.findMany({
        where: {
          ...topicFilter,
          progress: {
            none: { userId, context },
          },
        },
        include: {
          topic: { select: { slug: true, title: true } },
        },
        take: limit,
      }),
    ])

    // Build progress map from due cards' included progress
    const progressMap = new Map(
      dueCards
        .filter((fc) => fc.progress[0])
        .map((fc) => [fc.progress[0].flashcardId, fc.progress[0]])
    )

    const sessionCards = [...dueCards, ...newCards].slice(0, limit)

    return NextResponse.json({
      cards: sessionCards.map((fc) => ({
        id: fc.id,
        front: fc.front,
        back: fc.back,
        topicSlug: fc.topic?.slug,
        topicTitle: fc.topic?.title,
        progress: progressMap.get(fc.id) ?? null,
      })),
      scheduler,
      stats: {
        dueCount: dueCards.length,
        newCount: newCards.length,
        totalInDeck: dueCards.length + newCards.length,
        sessionSize: sessionCards.length,
      },
    })
  } catch (error) {
    console.error('[GET /api/flashcards/session]', error)
    return NextResponse.json({ error: 'Failed to load session' }, { status: 500 })
  }
}
