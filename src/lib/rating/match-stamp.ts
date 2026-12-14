/**
 * What a finished match records about its rating in gameData, so the result
 * screen (and the class roster) can say WHY a match didn't move ratings.
 * Pure; shared by the finalize routes.
 */
import type { LadderDef } from '@/lib/ladders'
import type { UnratedReason } from '@/lib/rating/core'

export interface RatingStampInput {
  ladder: LadderDef | null
  unratedReason: UnratedReason | null
  p1Reason: UnratedReason | null
  p2Reason: UnratedReason | null
}

export function ratingStamp(s: RatingStampInput): Record<string, unknown> {
  if (!s.ladder) return {}
  return {
    rating: {
      ladder: s.ladder.id,
      ladderLabel: s.ladder.label,
      tier: s.ladder.tier,
      unratedReason: s.unratedReason,
      player1Reason: s.p1Reason,
      player2Reason: s.p2Reason,
    },
  }
}
