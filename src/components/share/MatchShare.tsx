'use client'

import ShareResult from '@/components/ShareResult'
import { rankTierForMMR } from '@/lib/competitive-ranks'
import type { ShareOutcome } from '@/lib/share/core'
import { humanizeTopicSlug } from '@/lib/guest-challenge/topic-label'

/**
 * Share button for a finished live match (plan E2). A rated match that moved
 * the player into a new rank shares the rank-up card instead.
 */
export default function MatchShare({
  subject: subjectProp,
  topicSlug,
  courseSlug,
  myScore,
  theirScore,
  outcome,
  mmrBefore,
  mmrAfter,
  className = '',
}: {
  /** Course name when known; else the topic slug is humanized. */
  subject?: string | null
  topicSlug?: string | null
  courseSlug?: string | null
  myScore: number
  theirScore: number
  outcome: ShareOutcome
  mmrBefore?: number | null
  mmrAfter?: number | null
  className?: string
}) {
  const subject = subjectProp || (topicSlug ? humanizeTopicSlug(topicSlug) : 'Competitive')
  const before = typeof mmrBefore === 'number' ? rankTierForMMR(mmrBefore) : null
  const after = typeof mmrAfter === 'number' ? rankTierForMMR(mmrAfter) : null
  const rankedUp = !!before && !!after && after.name !== before.name && (mmrAfter ?? 0) > (mmrBefore ?? 0)

  if (rankedUp && after) {
    return (
      <ShareResult
        kind="rank-up"
        subject={subject}
        extra={after.name}
        courseSlug={courseSlug ?? undefined}
        path="/competitive"
        label={`Share: you reached ${after.name}`}
        className={className}
      />
    )
  }
  return (
    <ShareResult
      kind="match"
      subject={subject}
      score={myScore}
      other={theirScore}
      outcome={outcome}
      courseSlug={courseSlug ?? undefined}
      path="/competitive"
      className={className}
    />
  )
}
