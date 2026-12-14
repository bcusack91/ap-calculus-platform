/**
 * Weekly leagues, DB side (plan E3). Rules live in leagues.ts.
 *
 * Membership is created lazily the first time an eligible player earns points
 * on a ladder in a week; the Monday cron (api/cron/weekly-leagues) closes the
 * previous week's groups and records each member's outcome, which decides
 * their division the next time they play that ladder.
 */
import type { Prisma, PrismaClient } from '@prisma/client'
import type { LadderDef } from '@/lib/ladders'
import {
  chooseGroup,
  closeGroup,
  leaguePoints,
  nextWeekDivision,
  weekStartUTC,
  type Division,
  type Outcome,
} from '@/lib/rating/leagues'

type Tx = Prisma.TransactionClient

export interface AwardInput {
  userId: string
  ladder: LadderDef
  /** Ladder rating after the match (first-week placement). */
  rating: number
  won: boolean | null
  weight: number
  now: Date
}

/**
 * Add a rated result's points to the player's league for this week, joining
 * (placing) them first if needed. The caller has already checked the player is
 * publicly rankable (not a bot, hidden, demo or under-13).
 */
export async function awardLeaguePoints(tx: Tx, input: AwardInput): Promise<void> {
  const points = leaguePoints(input.won, true, input.weight)
  const weekStart = weekStartUTC(input.now)
  const ladder = input.ladder.id

  let member = await tx.weeklyLeagueMember.findUnique({
    where: { userId_ladder_weekStart: { userId: input.userId, ladder, weekStart } },
    select: { id: true },
  })

  if (!member) {
    const last = await tx.weeklyLeagueMember.findFirst({
      where: { userId: input.userId, ladder, weekStart: { lt: weekStart } },
      orderBy: { weekStart: 'desc' },
      select: { outcome: true, league: { select: { division: true } } },
    })
    const division = nextWeekDivision(
      last ? { division: last.league.division as Division, outcome: (last.outcome as Outcome | null) ?? null } : null,
      input.rating,
      input.ladder.tier,
    )
    // Serialise group assignment for this ladder/week/division so two joiners
    // can't both overfill the last group.
    const lockKey = `league:${ladder}:${weekStart.toISOString()}:${division}`
    await tx.$queryRaw`SELECT 1 AS ok FROM (SELECT pg_advisory_xact_lock(hashtext(${lockKey}))) AS l`
    const groups = await tx.weeklyLeague.findMany({
      where: { ladder, weekStart, division },
      select: { id: true, groupNumber: true, _count: { select: { members: true } } },
    })
    const groupNumber = chooseGroup(groups.map((g) => ({ groupNumber: g.groupNumber, members: g._count.members })))
    const league =
      groups.find((g) => g.groupNumber === groupNumber) ??
      (await tx.weeklyLeague.create({ data: { ladder, weekStart, division, groupNumber }, select: { id: true } }))
    member = await tx.weeklyLeagueMember.create({
      data: { leagueId: league.id, userId: input.userId, ladder, weekStart },
      select: { id: true },
    })
  }

  await tx.weeklyLeagueMember.update({
    where: { id: member.id },
    data: {
      points: { increment: points },
      matches: { increment: 1 },
      ...(input.won === true ? { wins: { increment: 1 } } : {}),
    },
  })
}

/**
 * Close every still-open league group from weeks before `now`'s week: final
 * ranks and promote/stay/relegate outcomes. Idempotent (closed groups are
 * skipped). Returns how many groups were closed.
 */
export async function closeFinishedWeeks(db: PrismaClient, now: Date = new Date()): Promise<{ groups: number; members: number }> {
  const thisWeek = weekStartUTC(now)
  const open = await db.weeklyLeague.findMany({
    where: { weekStart: { lt: thisWeek }, closedAt: null },
    select: { id: true, division: true },
    take: 2000,
  })
  let members = 0
  for (const league of open) {
    await db.$transaction(async (tx) => {
      const rows = await tx.weeklyLeagueMember.findMany({
        where: { leagueId: league.id },
        select: { id: true, userId: true, points: true, wins: true, joinedAt: true },
      })
      const closed = closeGroup(rows, league.division as Division)
      for (const r of closed) {
        await tx.weeklyLeagueMember.update({ where: { id: r.id }, data: { finalRank: r.finalRank, outcome: r.outcome } })
      }
      await tx.weeklyLeague.update({ where: { id: league.id }, data: { closedAt: now } })
      members += closed.length
    }, { timeout: 30000 })
  }
  return { groups: open.length, members }
}
