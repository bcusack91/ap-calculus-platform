/**
 * Season jobs (plan E6): reward grants at a season's end, and the soft rating
 * reset hook for a season's start. Server only.
 */
import { Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { getCosmetic, sanitizeCosmeticsState } from '@/lib/cosmetics-catalog'
import { recordInApp } from '@/lib/social-notify/server'
import { SEASON_REWARD_MIN_MATCHES } from './config'
import {
  activeSeasons,
  nextSeason,
  daysLeft,
  qualifiesForReward,
  seasonById,
  seasonsEndedBetween,
  seasonsStartedBetween,
  softResetRating,
  type SeasonInstance,
} from './core'

function ladderFilter(inst: SeasonInstance): Prisma.LadderResultWhereInput {
  return inst.def.ladders === 'all' ? {} : { ladder: { in: inst.def.ladders } }
}

/**
 * Matches per user on the season's ladders during the season. The ledger has
 * one row per OPPONENT, so a 2v2 writes two: rows are grouped by match (or
 * async challenge) and each counts once.
 */
async function seasonMatchCounts(inst: SeasonInstance, userId?: string): Promise<Map<string, number>> {
  const rows = await prisma.ladderResult.groupBy({
    by: ['userId', 'matchId', 'asyncChallengeId'],
    where: {
      ...ladderFilter(inst),
      createdAt: { gte: inst.start, lt: inst.end },
      ...(userId ? { userId } : {}),
    },
    _count: { _all: true },
  })
  const counts = new Map<string, number>()
  for (const r of rows) {
    const n = r.matchId || r.asyncChallengeId ? 1 : r._count._all
    counts.set(r.userId, (counts.get(r.userId) ?? 0) + n)
  }
  return counts
}

/** Add an earned cosmetic to a player's account (idempotent). */
async function giveCosmetic(userId: string, cosmeticId: string): Promise<void> {
  if (!getCosmetic(cosmeticId)) return
  await prisma.$transaction(async (tx) => {
    const profile = await tx.competitiveProfile.findUnique({ where: { userId }, select: { id: true, cosmetics: true } })
    const state = sanitizeCosmeticsState(profile?.cosmetics ?? null)
    if (state.owned.includes(cosmeticId)) return
    const next = { ...state, owned: [...state.owned, cosmeticId], initialized: true }
    if (profile) {
      await tx.competitiveProfile.update({ where: { id: profile.id }, data: { cosmetics: next as unknown as Prisma.InputJsonValue } })
    } else {
      await tx.competitiveProfile.create({ data: { userId, cosmetics: next as unknown as Prisma.InputJsonValue } })
    }
  })
}

/**
 * Grant a finished season's reward to every qualifying player. Idempotent:
 * SeasonReward is unique per (user, season) and SeasonRun records the run.
 */
export async function grantSeasonRewards(seasonId: string, now: Date = new Date()): Promise<{ granted: number; skipped: boolean }> {
  const inst = seasonById(seasonId)
  if (!inst || inst.end.getTime() > now.getTime()) return { granted: 0, skipped: true }
  const run = await prisma.seasonRun.findUnique({ where: { seasonId } })
  if (run?.rewardsGrantedAt) return { granted: 0, skipped: true }

  const counts = await seasonMatchCounts(inst)
  const qualifying = [...counts.entries()].filter(([, n]) => qualifiesForReward(n))
  const users = await prisma.user.findMany({
    where: { id: { in: qualifying.map(([id]) => id) }, isBot: false, isDemo: false },
    select: { id: true },
  })
  const eligible = new Set(users.map((u) => u.id))
  const reward = getCosmetic(inst.def.rewardCosmeticId)

  let granted = 0
  for (const [userId, matches] of qualifying) {
    if (!eligible.has(userId)) continue
    try {
      await prisma.seasonReward.create({ data: { userId, seasonId, cosmeticId: inst.def.rewardCosmeticId, matches } })
    } catch (err) {
      if (!(err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002')) throw err
      // Recorded by an earlier run that may have stopped before the reward
      // was delivered: make sure they have it (no second notification).
      await giveCosmetic(userId, inst.def.rewardCosmeticId)
      continue
    }
    await giveCosmetic(userId, inst.def.rewardCosmeticId)
    await recordInApp(userId, 'season-reward', seasonId, {
      seasonName: inst.def.name,
      rewardName: reward?.name ?? 'season',
      cosmeticId: inst.def.rewardCosmeticId,
      matches,
    })
    granted++
  }
  await prisma.seasonRun.upsert({
    where: { seasonId },
    create: { seasonId, rewardsGrantedAt: now, rewardsCount: granted },
    update: { rewardsGrantedAt: now, rewardsCount: granted },
  })
  return { granted, skipped: false }
}

/**
 * SOFT RATING RESET HOOK (for W2's ladder ratings). Pulls every LadderRating
 * on the season's ladders halfway back to the start rating
 * (softResetRating). Runs once per season (SeasonRun.softResetAt) unless
 * `force`. Returns the number of ratings changed.
 *
 * It only rewrites LadderRating.rating. The caller (W2's rating service)
 * should recompute any derived headline (CompetitiveProfile.overallMMR)
 * afterwards. `dryRun` counts without writing.
 */
export async function applySeasonSoftReset(
  seasonId: string,
  opts: { now?: Date; dryRun?: boolean; force?: boolean; keep?: number } = {},
): Promise<{ changed: number; skipped: boolean }> {
  const now = opts.now ?? new Date()
  const inst = seasonById(seasonId)
  if (!inst || inst.start.getTime() > now.getTime()) return { changed: 0, skipped: true }
  const run = await prisma.seasonRun.findUnique({ where: { seasonId } })
  if (run?.softResetAt && !opts.force) return { changed: 0, skipped: true }

  const where: Prisma.LadderRatingWhereInput = inst.def.ladders === 'all' ? {} : { ladder: { in: inst.def.ladders } }
  const ratings = await prisma.ladderRating.findMany({ where, select: { id: true, rating: true } })
  const updates = ratings
    .map((r) => ({ id: r.id, from: r.rating, to: softResetRating(r.rating, opts.keep) }))
    .filter((u) => u.to !== u.from)
  if (opts.dryRun) return { changed: updates.length, skipped: false }

  for (let i = 0; i < updates.length; i += 200) {
    const chunk = updates.slice(i, i + 200)
    await prisma.$transaction(chunk.map((u) => prisma.ladderRating.update({ where: { id: u.id }, data: { rating: u.to } })))
  }
  await prisma.seasonRun.upsert({
    where: { seasonId },
    create: { seasonId, softResetAt: now, softResetCount: updates.length },
    update: { softResetAt: now, softResetCount: updates.length },
  })
  return { changed: updates.length, skipped: false }
}

/**
 * Daily cron: grant rewards for seasons that ended in the last 14 days, and,
 * only when SEASON_SOFT_RESET=1 (owner switch, default off), soft-reset the
 * ladders of seasons that started in the last 14 days.
 */
export async function runSeasonsCron(now: Date = new Date()) {
  const from = new Date(now.getTime() - 14 * 86400000)
  const rewards: Array<{ seasonId: string; granted: number; skipped: boolean }> = []
  for (const inst of seasonsEndedBetween(from, now)) rewards.push({ seasonId: inst.id, ...(await grantSeasonRewards(inst.id, now)) })
  const resets: Array<{ seasonId: string; changed: number; skipped: boolean }> = []
  if (process.env.SEASON_SOFT_RESET === '1') {
    for (const inst of seasonsStartedBetween(from, now)) resets.push({ seasonId: inst.id, ...(await applySeasonSoftReset(inst.id, { now })) })
  }
  return { rewards, resets, softResetEnabled: process.env.SEASON_SOFT_RESET === '1' }
}

export interface SeasonStatus {
  id: string
  name: string
  tagline: string
  icon: string
  endsAt: string
  daysLeft: number
  ladders: string[] | 'all'
  reward: { id: string; name: string; icon: string; nameplateClass: string } | null
  minMatches: number
  /** Signed in only. */
  matches?: number
  owned?: boolean
  equipped?: boolean
}

/** What the SeasonBanner shows: live seasons (with the user's progress) and the next one. */
export async function seasonStatusForUser(userId: string | null, now: Date = new Date()) {
  const live = activeSeasons(now)
  let owned: string[] = []
  let equipped: string | undefined
  if (userId) {
    const profile = await prisma.competitiveProfile.findUnique({ where: { userId }, select: { cosmetics: true } })
    const state = sanitizeCosmeticsState(profile?.cosmetics ?? null)
    owned = state.owned
    equipped = state.equipped.nameplate
  }
  const active: SeasonStatus[] = []
  for (const inst of live) {
    const reward = getCosmetic(inst.def.rewardCosmeticId)
    const s: SeasonStatus = {
      id: inst.id,
      name: inst.def.name,
      tagline: inst.def.tagline,
      icon: inst.def.icon,
      endsAt: inst.end.toISOString(),
      daysLeft: daysLeft(inst, now),
      ladders: inst.def.ladders,
      reward: reward ? { id: reward.id, name: reward.name, icon: reward.icon, nameplateClass: reward.nameplateClass } : null,
      minMatches: SEASON_REWARD_MIN_MATCHES,
    }
    if (userId) {
      s.matches = (await seasonMatchCounts(inst, userId)).get(userId) ?? 0
      s.owned = !!reward && owned.includes(reward.id)
      s.equipped = !!reward && equipped === reward.id
    }
    active.push(s)
  }
  const next = nextSeason(now)
  return {
    active,
    next: next ? { id: next.id, name: next.def.name, icon: next.def.icon, startsAt: next.start.toISOString() } : null,
    // Earned rewards the player owns but has not equipped (from past seasons).
    ownedRewards: owned
      .map((id) => getCosmetic(id))
      .filter((c): c is NonNullable<typeof c> => !!c && !!c.rewardOnly)
      .map((c) => ({ id: c.id, name: c.name, icon: c.icon, equipped: equipped === c.id })),
  }
}
