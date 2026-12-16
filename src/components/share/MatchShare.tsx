'use client'

import ShareResult from '@/components/ShareResult'
import { rankTierForMMR } from '@/lib/competitive-ranks'

/**
 * Share button for a finished live match (plan E2). A rated match that moved
 * the player into a new rank shares the rank-up card instead.
 */
export default function MatchShare({
  matchId,
  courseSlug,
  mmrBefore,
  mmrAfter,
  className = '',
}: {
  /** The server reads the score, outcome and subject from this match. */
  matchId: string
  courseSlug?: string | null
  mmrBefore?: number | null
  mmrAfter?: number | null
  className?: string
}) {
  const before = typeof mmrBefore === 'number' ? rankTierForMMR(mmrBefore) : null
  const after = typeof mmrAfter === 'number' ? rankTierForMMR(mmrAfter) : null
  const rankedUp = !!before && !!after && after.name !== before.name && (mmrAfter ?? 0) > (mmrBefore ?? 0)

  if (rankedUp && after) {
    return (
      <ShareResult
        kind="rank-up"
        matchId={matchId}
        courseSlug={courseSlug ?? undefined}
        label={`Share: you reached ${after.name}`}
        className={className}
      />
    )
  }
  return (
    <ShareResult
      kind="match"
      matchId={matchId}
      courseSlug={courseSlug ?? undefined}
      className={className}
    />
  )
}
