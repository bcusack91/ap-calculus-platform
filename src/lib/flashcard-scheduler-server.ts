import { prisma } from '@/lib/prisma'
import { schedulerPrefsFor, type SchedulerPrefs } from '@/lib/flashcard-scheduler'

/**
 * A student's flashcard scheduler (standard, or FSRS with a target
 * retention). The queue routes send it with the cards so the rating-button
 * previews and offline scheduling match what the server will do.
 */
export async function schedulerPrefsForUser(userId: string): Promise<SchedulerPrefs> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { flashcardScheduler: true, flashcardDesiredRetention: true },
  })
  return schedulerPrefsFor(user)
}
