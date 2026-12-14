/**
 * Open-queue matchmaking guards (plan E12), as Prisma `where` fragments.
 * Pure: the queue routes spread these into their candidate search.
 *
 * - Same ladder only: the public queue already pairs on the exact topic slug,
 *   and one slug maps to one ladder, so a pairing is always same-ladder.
 * - Age gap: in the OPEN queue (not class pools, not lobbies) two players
 *   whose birth years are more than 3 apart are never paired. Unknown birth
 *   year on either side = allowed.
 */
import { MAX_OPEN_QUEUE_AGE_GAP } from '@/lib/rating/core'

/** MatchmakingQueue `where` fragment restricting candidates by age gap. */
export function openQueueAgeWhere(birthYear: number | null | undefined) {
  if (typeof birthYear !== 'number' || !Number.isFinite(birthYear)) return {}
  return {
    user: {
      OR: [
        { birthYear: null },
        { birthYear: { gte: birthYear - MAX_OPEN_QUEUE_AGE_GAP, lte: birthYear + MAX_OPEN_QUEUE_AGE_GAP } },
      ],
    },
  }
}

/** What the queue tells the client before a match starts (shown up front). */
export function ratingPreview(ladder: { id: string; label: string; tier: number }, practicePlay: boolean) {
  return {
    ladder: ladder.id,
    ladderLabel: ladder.label,
    tier: ladder.tier,
    practicePlay,
    ...(practicePlay
      ? { note: 'Practice play: this course is well below your level, so this match will not change ratings.' }
      : {}),
  }
}
