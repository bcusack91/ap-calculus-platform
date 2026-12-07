import { prisma } from '@/lib/prisma'
import {
  parseStoredFsrsParams,
  resolveClassLock,
  schedulerPrefsFor,
  type ClassSchedulerLock,
  type SchedulerPrefs,
  type StoredFsrsParams,
} from '@/lib/flashcard-scheduler'

/** Everything the settings screen needs about one student's scheduler. */
export interface SchedulerState {
  /** What their ratings are scheduled with (class lock applied). */
  prefs: SchedulerPrefs
  /** Their own stored choice, which a lock overrides but never erases. */
  own: SchedulerPrefs
  lock: ClassSchedulerLock | null
  /** Their own fitted FSRS parameters, if they have run a fit. */
  params: StoredFsrsParams | null
}

/** The class lock a student is under (active membership of an active class), if any. */
export async function classSchedulerLockFor(userId: string): Promise<ClassSchedulerLock | null> {
  const rows = await prisma.classroomMember.findMany({
    where: { userId, isActive: true, classroom: { isActive: true, flashcardSchedulerLock: { not: null } } },
    select: { classroom: { select: { name: true, flashcardSchedulerLock: true, flashcardLockRetention: true } } },
  })
  return resolveClassLock(rows.map((r) => r.classroom))
}

export async function schedulerStateForUser(userId: string): Promise<SchedulerState> {
  const [user, lock] = await Promise.all([
    prisma.user.findUnique({
      where: { id: userId },
      select: { flashcardScheduler: true, flashcardDesiredRetention: true, flashcardFsrsParams: true },
    }),
    classSchedulerLockFor(userId),
  ])
  return {
    prefs: schedulerPrefsFor(user, lock),
    own: schedulerPrefsFor(user),
    lock,
    params: parseStoredFsrsParams(user?.flashcardFsrsParams),
  }
}

/**
 * A student's flashcard scheduler: standard, or FSRS with a target retention
 * and (after a fit) their own parameters, with any class lock applied. The
 * queue routes send it with the cards so the rating-button previews and
 * offline scheduling match what the server will do.
 */
export async function schedulerPrefsForUser(userId: string): Promise<SchedulerPrefs> {
  return (await schedulerStateForUser(userId)).prefs
}
