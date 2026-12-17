/**
 * Open-queue matchmaking notes (plan E12).
 *
 * The public queue pairs on the exact topic slug, and one slug maps to one
 * ladder, so a pairing is always same-ladder. Players are paired by rating
 * only: age is not a factor (owner, Dec 2026: skill does not follow age).
 */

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
