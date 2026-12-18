/**
 * Passage mode, database side: which passages these players have already
 * played, so a match hands out one that is new to both when it can.
 */
import { prisma } from '@/lib/prisma'
import type { MatchQuestionsMeta } from '@/lib/competitive-utils'
import { isMcatPassageSlug, passageIdOf } from '@/lib/mcat-passage-slug'

/** Passage ids from the players' past matches on this slug, most recent first. */
export async function seenPassageIds(userIds: readonly string[], topicSlug: string | null | undefined): Promise<string[]> {
  if (!topicSlug || !isMcatPassageSlug(topicSlug) || userIds.length === 0) return []
  const ids = [...userIds]
  const matches = await prisma.competitiveMatch.findMany({
    where: { topicSlug, OR: [{ player1Id: { in: ids } }, { player2Id: { in: ids } }] },
    orderBy: { startedAt: 'desc' },
    take: 60,
    select: { gameData: true },
  })
  const seen: string[] = []
  for (const m of matches) {
    const questions = (m.gameData as { questions?: { passageId?: unknown }[] } | null)?.questions
    const id = passageIdOf(questions)
    if (id && !seen.includes(id)) seen.push(id)
  }
  return seen
}

/** The `meta` to hand generateMatchQuestions for these players (undefined for discrete play). */
export async function passageMetaFor(userIds: readonly string[], topicSlug: string | null | undefined): Promise<MatchQuestionsMeta | undefined> {
  if (!isMcatPassageSlug(topicSlug)) return undefined
  return { avoidPassageIds: await seenPassageIds(userIds, topicSlug) }
}
