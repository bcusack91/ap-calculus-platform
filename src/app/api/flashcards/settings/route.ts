import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import {
  DEFAULT_MAX_REVIEWS_PER_DAY,
  DEFAULT_NEW_PER_DAY,
  MAX_REVIEWS_PER_DAY_MAX,
  MAX_REVIEWS_PER_DAY_MIN,
  NEW_PER_DAY_MAX,
  NEW_PER_DAY_MIN,
  effectiveDailyLimits,
} from '@/lib/flashcard-daily-limits'
import { classSchedulerLockFor, schedulerStateForUser, type SchedulerState } from '@/lib/flashcard-scheduler-server'
import { FSRS_OPTIMIZE_MIN_REVIEWS } from '@/lib/fsrs-optimizer'
import { DEFAULT_DESIRED_RETENTION, DESIRED_RETENTION_MAX, DESIRED_RETENTION_MIN } from '@/lib/fsrs'

/**
 * Flashcard daily-limit settings.
 *
 * GET  /api/flashcards/settings — the user's stored prefs (null = unset),
 *      the effective values, the defaults/bounds for the UI, and
 *      `hasYieldCards` (does the student have any card with an exam-yield
 *      tier — MCAT and five AP decks — so the UI knows whether to offer the
 *      medium/low-yield toggles).
 * PATCH /api/flashcards/settings — update either or both limits. A field set
 *      to null resets it to the code default; an omitted field is unchanged.
 *      Bounds: newPerDay 1-500, maxReviewsPerDay 10-1000.
 *      Advanced: `scheduler` ('standard' | 'fsrs') and `desiredRetention`
 *      (0.70-0.97, null = 0.90), the FSRS target retention. Refused (409)
 *      while the student's class has set the scheduler for them.
 *
 * The payload's `scheduler` / `desiredRetention` are what the student's cards
 * are scheduled with; `classLock` says when a class decided them, and
 * `fsrsParams` describes the student's own fitted parameters
 * (POST /api/flashcards/settings/optimize).
 */

const SETTINGS_SELECT = {
  flashcardNewPerDay: true,
  flashcardMaxReviewsPerDay: true,
  flashcardIncludeMediumYield: true,
  flashcardIncludeLowYield: true,
} as const

function settingsPayload(user: {
  flashcardNewPerDay: number | null
  flashcardMaxReviewsPerDay: number | null
  flashcardIncludeMediumYield: boolean
  flashcardIncludeLowYield: boolean
}, state: SchedulerState) {
  const scheduler = state.prefs
  return {
    newPerDay: user.flashcardNewPerDay,
    maxReviewsPerDay: user.flashcardMaxReviewsPerDay,
    // Exam-yield tiers: ultra-high and high always; medium (default on) and low (default off) opt-in.
    includeMediumYield: user.flashcardIncludeMediumYield,
    includeLowYield: user.flashcardIncludeLowYield,
    // Advanced: 'standard' (the site's schedule) or 'fsrs' with a target retention.
    scheduler: scheduler.mode,
    desiredRetention: scheduler.desiredRetention,
    // Set when the student's class decided the two values above.
    classLock: state.lock,
    // The student's own choice (what returns when a lock is lifted).
    ownScheduler: state.own.mode,
    ownDesiredRetention: state.own.desiredRetention,
    // Their own fitted FSRS parameters (null = the default parameters).
    fsrsParams: state.params ? { fittedAt: state.params.at, reviews: state.params.reviews } : null,
    fsrsFitMinReviews: FSRS_OPTIMIZE_MIN_REVIEWS,
    effective: effectiveDailyLimits(user),
    defaults: { newPerDay: DEFAULT_NEW_PER_DAY, maxReviewsPerDay: DEFAULT_MAX_REVIEWS_PER_DAY },
    bounds: {
      newPerDay: { min: NEW_PER_DAY_MIN, max: NEW_PER_DAY_MAX },
      maxReviewsPerDay: { min: MAX_REVIEWS_PER_DAY_MIN, max: MAX_REVIEWS_PER_DAY_MAX },
      desiredRetention: { min: DESIRED_RETENTION_MIN, max: DESIRED_RETENTION_MAX, default: DEFAULT_DESIRED_RETENTION },
    },
  }
}

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: SETTINGS_SELECT,
  })
  if (!user) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }
  // Any studied card carrying a yield tier (NULL = unlabeled: every card outside the yield courses).
  const yieldCard = await prisma.flashcardProgress
    .findFirst({
      where: { userId: session.user.id, flashcard: { examYield: { not: null } } },
      select: { id: true },
    })
    .catch(() => null)
  const state = await schedulerStateForUser(session.user.id)
  return NextResponse.json({ ...settingsPayload(user, state), hasYieldCards: yieldCard !== null })
}

/** null → reset to default; integer → clamp-checked; anything else → error. */
function parseLimit(value: unknown, min: number, max: number, label: string):
  | { ok: true; value: number | null }
  | { ok: false; error: string } {
  if (value === null) return { ok: true, value: null }
  const num = Number(value)
  if (!Number.isFinite(num) || !Number.isInteger(num)) {
    return { ok: false, error: `${label} must be a whole number` }
  }
  if (num < min || num > max) {
    return { ok: false, error: `${label} must be between ${min} and ${max}` }
  }
  return { ok: true, value: num }
}

export async function PATCH(request: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const data: {
    flashcardNewPerDay?: number | null
    flashcardMaxReviewsPerDay?: number | null
    flashcardIncludeMediumYield?: boolean
    flashcardIncludeLowYield?: boolean
    flashcardScheduler?: 'standard' | 'fsrs'
    flashcardDesiredRetention?: number | null
  } = {}

  if ('newPerDay' in body) {
    const parsed = parseLimit(body.newPerDay, NEW_PER_DAY_MIN, NEW_PER_DAY_MAX, 'New cards per day')
    if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 })
    data.flashcardNewPerDay = parsed.value
  }
  if ('maxReviewsPerDay' in body) {
    const parsed = parseLimit(
      body.maxReviewsPerDay,
      MAX_REVIEWS_PER_DAY_MIN,
      MAX_REVIEWS_PER_DAY_MAX,
      'Max reviews per day',
    )
    if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 })
    data.flashcardMaxReviewsPerDay = parsed.value
  }

  if ('includeMediumYield' in body) {
    if (typeof body.includeMediumYield !== 'boolean') {
      return NextResponse.json({ error: 'includeMediumYield must be true or false' }, { status: 400 })
    }
    data.flashcardIncludeMediumYield = body.includeMediumYield
  }
  if ('includeLowYield' in body) {
    // Strict boolean: "yes", 1 or null would otherwise silently flip a queue.
    if (typeof body.includeLowYield !== 'boolean') {
      return NextResponse.json({ error: 'includeLowYield must be true or false' }, { status: 400 })
    }
    data.flashcardIncludeLowYield = body.includeLowYield
  }
  if ('scheduler' in body) {
    if (body.scheduler !== 'standard' && body.scheduler !== 'fsrs') {
      return NextResponse.json({ error: 'scheduler must be "standard" or "fsrs"' }, { status: 400 })
    }
    data.flashcardScheduler = body.scheduler
  }
  if ('desiredRetention' in body) {
    if (body.desiredRetention === null) {
      data.flashcardDesiredRetention = null
    } else {
      const r = body.desiredRetention
      if (typeof r !== 'number' || !Number.isFinite(r) || r < DESIRED_RETENTION_MIN || r > DESIRED_RETENTION_MAX) {
        return NextResponse.json(
          { error: `Target retention must be between ${Math.round(DESIRED_RETENTION_MIN * 100)}% and ${Math.round(DESIRED_RETENTION_MAX * 100)}%` },
          { status: 400 },
        )
      }
      data.flashcardDesiredRetention = Math.round(r * 100) / 100
    }
  }
  if (Object.keys(data).length === 0) {
    return NextResponse.json({ error: 'Nothing to update' }, { status: 400 })
  }
  if ('flashcardScheduler' in data || 'flashcardDesiredRetention' in data) {
    const lock = await classSchedulerLockFor(session.user.id)
    if (lock) {
      return NextResponse.json(
        { error: `Your teacher set the flashcard schedule for ${lock.className}. You can change it when they turn that off.` },
        { status: 409 },
      )
    }
  }

  const user = await prisma.user.update({
    where: { id: session.user.id },
    data,
    select: SETTINGS_SELECT,
  })
  return NextResponse.json(settingsPayload(user, await schedulerStateForUser(session.user.id)))
}
