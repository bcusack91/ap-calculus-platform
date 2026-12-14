/**
 * Leaderboard queries (plan A2 / E3 / E12). Every public list filters with
 * publicRankedUserWhere: no practice bots, hidden (owner/test/opt-out) or demo
 * accounts, and no under-13 students. Names go through W3's
 * studentPublicName (alias or first name only), never a last name.
 */
import { prisma } from '@/lib/prisma'
import { isPubliclyRankable, isUnder13, publicRankedProfileWhere, publicRankedUserWhere } from '@/lib/ai-opponent'
import { PUBLIC_NAME_SELECT, studentPublicName } from '@/lib/display-name'
import { getLadder, LADDERS, laddersForPicker } from '@/lib/ladders'
import { accuracyPercent, ESTABLISHED_MATCHES } from '@/lib/rating/core'
import {
  DIVISION_LABELS,
  MIN_GROUP_FOR_RELEGATION,
  PROMOTE_SHARE,
  RELEGATE_SHARE,
  leaguePoints,
  sortStandings,
  weekStartUTC,
  type Division,
} from '@/lib/rating/leagues'

export interface AllTimeEntry {
  position: number
  name: string
  mmr: number
  rank: string
  totalMatches: number
  wins: number
  losses: number
  winRate: number
  winStreak: number
  bestWinStreak: number
  /** Whole percentage (averageAccuracy is stored as a fraction). */
  averageAccuracy: number
}

/** All-time headline leaderboard (overallMMR = tier-weighted ladder mean). */
export async function allTimeLeaderboard(take = 100): Promise<AllTimeEntry[]> {
  const profiles = await prisma.competitiveProfile.findMany({
    where: { totalMatches: { gte: 1 }, ...publicRankedProfileWhere() },
    orderBy: { overallMMR: 'desc' },
    take,
    select: {
      overallMMR: true,
      totalMatches: true,
      wins: true,
      losses: true,
      winStreak: true,
      bestWinStreak: true,
      averageAccuracy: true,
      rank: true,
      user: { select: PUBLIC_NAME_SELECT },
    },
  })
  return profiles.map((p, i) => ({
    position: i + 1,
    name: studentPublicName(p.user, 'Player'),
    mmr: p.overallMMR,
    rank: p.rank,
    totalMatches: p.totalMatches,
    wins: p.wins,
    losses: p.losses,
    winRate: p.totalMatches > 0 ? Math.round((p.wins / p.totalMatches) * 100) : 0,
    winStreak: p.winStreak,
    bestWinStreak: p.bestWinStreak,
    averageAccuracy: accuracyPercent(p.averageAccuracy),
  }))
}

export interface LadderEntry {
  position: number
  name: string
  rating: number
  matches: number
  wins: number
  losses: number
  established: boolean
}

/** One course ladder's leaderboard. */
export async function ladderLeaderboard(ladderId: string, take = 100): Promise<{ ladder: { id: string; label: string; tier: number }; entries: LadderEntry[] }> {
  const ladder = getLadder(ladderId)
  const rows = await prisma.ladderRating.findMany({
    where: { ladder: ladder.id, matches: { gte: 1 }, user: publicRankedUserWhere() },
    orderBy: [{ rating: 'desc' }, { matches: 'desc' }],
    take,
    select: { rating: true, matches: true, wins: true, losses: true, user: { select: PUBLIC_NAME_SELECT } },
  })
  return {
    ladder: { id: ladder.id, label: ladder.label, tier: ladder.tier },
    entries: rows.map((r, i) => ({
      position: i + 1,
      name: studentPublicName(r.user, 'Player'),
      rating: r.rating,
      matches: r.matches,
      wins: r.wins,
      losses: r.losses,
      established: r.matches >= ESTABLISHED_MATCHES,
    })),
  }
}

/** Ladders that have at least one public player (for the picker), hardest first. */
export async function laddersWithPlayers(): Promise<Array<{ id: string; label: string; tier: number; players: number }>> {
  const counts = await prisma.ladderRating.groupBy({
    by: ['ladder'],
    where: { matches: { gte: 1 }, user: publicRankedUserWhere() },
    _count: { _all: true },
  })
  const byId = new Map(counts.map((c) => [c.ladder, c._count._all]))
  return laddersForPicker()
    .filter((l) => byId.has(l.id))
    .map((l) => ({ id: l.id, label: l.label, tier: l.tier, players: byId.get(l.id) ?? 0 }))
}

export interface WeekGroupView {
  ladder: string
  ladderLabel: string
  division: Division
  divisionLabel: string
  groupNumber: number
  standings: Array<{ position: number; name: string; points: number; wins: number; matches: number; isYou: boolean }>
  promoteCount: number
  relegateCount: number
}

export type WeekView =
  | { signedIn: false }
  | { signedIn: true; private: false; weekStart: string; groups: WeekGroupView[] }
  | {
      signedIn: true
      private: true
      reason: 'under-13' | 'hidden'
      weekStart: string
      progress: Array<{ ladder: string; ladderLabel: string; rating: number; matches: number; weekPoints: number; weekMatches: number }>
    }

/**
 * "This week" for the viewer: their league group on each ladder they've
 * played this week. Under-13 and hidden accounts never enter public leagues;
 * they get a private personal-progress view (their own ladders and this
 * week's points, no other students).
 */
export async function weekViewFor(userId: string | null | undefined, now: Date = new Date()): Promise<WeekView> {
  if (!userId) return { signedIn: false }
  const weekStart = weekStartUTC(now)
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, email: true, isBot: true, hideFromRankings: true, isDemo: true, birthYear: true },
  })
  if (!user) return { signedIn: false }

  if (!isPubliclyRankable(user, now)) {
    const [ratings, results] = await Promise.all([
      prisma.ladderRating.findMany({ where: { userId }, select: { ladder: true, rating: true, matches: true }, orderBy: { lastPlayedAt: 'desc' } }),
      prisma.ladderResult.findMany({
        where: { userId, createdAt: { gte: weekStart } },
        select: { id: true, ladder: true, won: true, rated: true, weight: true, matchId: true, asyncChallengeId: true },
      }),
    ])
    const seen = new Set<string>()
    const week = new Map<string, { points: number; matches: number }>()
    for (const r of results) {
      const key = r.matchId ?? r.asyncChallengeId ?? r.id
      if (seen.has(key)) continue
      seen.add(key)
      const w = week.get(r.ladder) ?? { points: 0, matches: 0 }
      w.points += leaguePoints(r.won, r.rated, r.weight)
      w.matches += 1
      week.set(r.ladder, w)
    }
    return {
      signedIn: true,
      private: true,
      reason: isUnder13(user.birthYear, now) ? 'under-13' : 'hidden',
      weekStart: weekStart.toISOString(),
      progress: ratings.map((r) => ({
        ladder: r.ladder,
        ladderLabel: getLadder(r.ladder).label,
        rating: r.rating,
        matches: r.matches,
        weekPoints: week.get(r.ladder)?.points ?? 0,
        weekMatches: week.get(r.ladder)?.matches ?? 0,
      })),
    }
  }

  const memberships = await prisma.weeklyLeagueMember.findMany({
    where: { userId, weekStart },
    select: { leagueId: true },
  })
  const groups: WeekGroupView[] = []
  for (const m of memberships) {
    const league = await prisma.weeklyLeague.findUnique({
      where: { id: m.leagueId },
      select: {
        ladder: true,
        division: true,
        groupNumber: true,
        members: {
          // Defence in depth: a member who has since become hidden/under-13 drops off the public table.
          where: { OR: [{ userId }, { user: publicRankedUserWhere(now) }] },
          select: { userId: true, points: true, wins: true, matches: true, joinedAt: true, user: { select: PUBLIC_NAME_SELECT } },
        },
      },
    })
    if (!league) continue
    const sorted = sortStandings(league.members)
    const n = sorted.length
    const division = league.division as Division
    groups.push({
      ladder: league.ladder,
      ladderLabel: (LADDERS[league.ladder] ?? getLadder(null)).label,
      division,
      divisionLabel: DIVISION_LABELS[division],
      groupNumber: league.groupNumber,
      promoteCount: division === 'DIAMOND' ? 0 : Math.max(n > 0 ? 1 : 0, Math.floor(n * PROMOTE_SHARE)),
      relegateCount: division === 'BRONZE' || n < MIN_GROUP_FOR_RELEGATION ? 0 : Math.floor(n * RELEGATE_SHARE),
      standings: sorted.map((s, i) => ({
        position: i + 1,
        name: s.userId === userId ? 'You' : studentPublicName(s.user, 'Player'),
        points: s.points,
        wins: s.wins,
        matches: s.matches,
        isYou: s.userId === userId,
      })),
    })
  }
  return { signedIn: true, private: false, weekStart: weekStart.toISOString(), groups }
}
