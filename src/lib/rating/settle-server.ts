/**
 * The rating service: the ONE place a finished human-vs-human result changes
 * ratings (plan E12). Live 1v1 (match/[id]/answer and /complete), class-pool
 * matches, 2v2 team battles and async challenges all call it inside their
 * finalize transaction.
 *
 * It moves only the LADDER rating for the match's course, records a
 * LadderResult ledger row per player (rated or not), updates the
 * CompetitiveProfile totals and accuracy for rated results, recomputes the
 * headline (overallMMR = tier-weighted mean, src/lib/rating/core.ts), writes
 * MMRHistory, and awards weekly-league points. Practice-bot matches never get
 * here (callers skip them).
 */
import type { CompetitiveMode, Prisma } from '@prisma/client'
import { getRankFromMMR } from '@/lib/competitive-utils'
import { isAIOpponent, isPubliclyRankable } from '@/lib/ai-opponent'
import { LADDERS, type LadderDef } from '@/lib/ladders'
import {
  computeHeadline,
  computeRatedOutcome,
  highestEstablishedTier,
  isPracticePlayFor,
  nextAverageAccuracy,
  ratedTodayAsOf,
  startingLadderRating,
  utcDayKey,
  WIN_TRADE_WINDOW_MS,
  type LadderStanding,
  type PairResult,
  type PlayerOutcome,
  type PlayerRatingState,
  type UnratedReason,
} from '@/lib/rating/core'
import { awardLeaguePoints } from '@/lib/rating/leagues-server'

type Tx = Prisma.TransactionClient

export type ResultSource = 'live' | 'class' | 'team' | 'async' | 'ghost'

interface LoadedPlayer {
  userId: string
  state: PlayerRatingState
  standings: LadderStanding[]
  ladderRow: { ratedToday: number; ratedDay: string | null } | null
  profile: {
    overallMMR: number
    winStreak: number
    bestWinStreak: number
    averageAccuracy: number
    accuracyMatches: number
  } | null
  rankable: boolean
  isBot: boolean
}

function standingOf(row: { ladder: string; rating: number; matches: number }): LadderStanding {
  const def = LADDERS[row.ladder] ?? LADDERS.general
  return { ladder: row.ladder, tier: def.tier, rating: row.rating, matches: row.matches }
}

/**
 * One settlement at a time per player. persist() writes ratings worked out
 * from values it read first, so two matches finishing together for the same
 * player (a popular challenge link) would keep only one of the two changes.
 * Held until the transaction ends. Always in id order, so two settlements
 * that share players cannot deadlock. Take it BEFORE loadPlayer.
 */
export async function lockPlayersForRating(tx: Tx, userIds: string[]): Promise<void> {
  for (const id of [...new Set(userIds)].sort()) {
    const key = `rating:${id}`
    await tx.$queryRaw`SELECT 1 AS ok FROM (SELECT pg_advisory_xact_lock(hashtext(${key}))) AS l`
  }
}

/** A player's ladder state for one ladder (a missing ladder starts at the headline, capped at the ceiling). */
export async function loadPlayer(tx: Tx, userId: string, ladder: LadderDef, now: Date): Promise<LoadedPlayer> {
  const [user, rows] = await Promise.all([
    tx.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        isBot: true,
        hideFromRankings: true,
        isDemo: true,
        birthYear: true,
        competitiveProfile: {
          select: { overallMMR: true, winStreak: true, bestWinStreak: true, averageAccuracy: true, accuracyMatches: true },
        },
      },
    }),
    tx.ladderRating.findMany({ where: { userId }, select: { ladder: true, rating: true, matches: true, ratedToday: true, ratedDay: true } }),
  ])
  const profile = user?.competitiveProfile ?? null
  const standings = rows.map(standingOf)
  const row = rows.find((r) => r.ladder === ladder.id) ?? null
  const rating = row ? row.rating : startingLadderRating(profile?.overallMMR, ladder.tier)
  return {
    userId,
    state: {
      userId,
      rating,
      ladderMatches: row?.matches ?? 0,
      ratedToday: row ? ratedTodayAsOf(row.ratedToday, row.ratedDay, now) : 0,
      highestEstablishedTier: highestEstablishedTier(standings),
    },
    standings,
    ladderRow: row ? { ratedToday: row.ratedToday, ratedDay: row.ratedDay } : null,
    profile,
    rankable: user ? isPubliclyRankable(user, now) : false,
    isBot: user ? isAIOpponent(user.id, user.email, user.isBot) : false,
  }
}

/** Ledger rows between a and b (either direction stored from a's side) in the last 7 days. */
async function pairHistory(tx: Tx, a: string, opponents: string[], now: Date, selfAsWinnerKey?: string): Promise<PairResult[]> {
  const rows = await tx.ladderResult.findMany({
    where: { userId: a, opponentId: { in: opponents }, createdAt: { gt: new Date(now.getTime() - WIN_TRADE_WINDOW_MS) } },
    select: { createdAt: true, won: true, rated: true, opponentId: true, matchId: true, asyncChallengeId: true },
    orderBy: { createdAt: 'asc' },
  })
  // A team match writes one row per opponent: collapse to one result per match.
  const seen = new Set<string>()
  const out: PairResult[] = []
  for (const r of rows) {
    const key = r.matchId ?? r.asyncChallengeId ?? `${r.createdAt.getTime()}:${r.opponentId}`
    if (seen.has(key)) continue
    seen.add(key)
    out.push({
      at: r.createdAt,
      winnerId: r.won === null ? null : r.won ? (selfAsWinnerKey ?? a) : (opponents.length === 1 ? opponents[0] : 'team'),
      rated: r.rated,
    })
  }
  return out
}

interface PersistInput {
  player: LoadedPlayer
  outcome: PlayerOutcome
  ladder: LadderDef
  opponentIds: string[]
  source: ResultSource
  matchId?: string | null
  asyncChallengeId?: string | null
  topicSlug: string
  gameMode: CompetitiveMode
  accuracy?: number | null
  performance?: Record<string, unknown>
  now: Date
}

async function persist(tx: Tx, p: PersistInput): Promise<number> {
  const { player, outcome, ladder, now } = p
  const today = utcDayKey(now)
  const rated = outcome.rated

  // 1. Ladder rating (created on first play even when unrated, so the ladder shows up).
  const ratedTodayNext = (player.ladderRow ? ratedTodayAsOf(player.ladderRow.ratedToday, player.ladderRow.ratedDay, now) : 0) + (rated ? 1 : 0)
  await tx.ladderRating.upsert({
    where: { userId_ladder: { userId: player.userId, ladder: ladder.id } },
    create: {
      userId: player.userId,
      ladder: ladder.id,
      rating: outcome.after,
      matches: rated ? 1 : 0,
      wins: rated && outcome.won === true ? 1 : 0,
      losses: rated && outcome.won === false ? 1 : 0,
      lastPlayedAt: now,
      ratedToday: ratedTodayNext,
      ratedDay: today,
    },
    update: {
      rating: outcome.after,
      ...(rated
        ? {
            matches: { increment: 1 },
            ...(outcome.won === true ? { wins: { increment: 1 } } : {}),
            ...(outcome.won === false ? { losses: { increment: 1 } } : {}),
          }
        : {}),
      lastPlayedAt: now,
      ratedToday: ratedTodayNext,
      ratedDay: today,
    },
  })

  // 2. Ledger: one row per opponent.
  await tx.ladderResult.createMany({
    data: p.opponentIds.map((opponentId) => ({
      userId: player.userId,
      opponentId,
      ladder: ladder.id,
      source: p.source,
      matchId: p.matchId ?? null,
      asyncChallengeId: p.asyncChallengeId ?? null,
      won: outcome.won,
      rated,
      weight: outcome.weight,
      unratedReason: outcome.reason,
      ratingBefore: outcome.before,
      ratingAfter: outcome.after,
      createdAt: now,
    })),
  })

  // 3. Headline over every ladder, with this ladder's new standing.
  const others = player.standings.filter((s) => s.ladder !== ladder.id)
  const mine = player.standings.find((s) => s.ladder === ladder.id)
  const standings: LadderStanding[] = [
    ...others,
    { ladder: ladder.id, tier: ladder.tier, rating: outcome.after, matches: (mine?.matches ?? 0) + (rated ? 1 : 0) },
  ]
  const prevHeadline = player.profile?.overallMMR ?? 1000
  const headline = computeHeadline(standings, prevHeadline)

  // 4. Profile: totals, streaks and accuracy move only on a rated result.
  if (player.profile) {
    const won = outcome.won === true
    const lost = outcome.won === false
    const acc = typeof p.accuracy === 'number' && Number.isFinite(p.accuracy) ? p.accuracy : null
    await tx.competitiveProfile.update({
      where: { userId: player.userId },
      data: {
        overallMMR: headline,
        rank: getRankFromMMR(headline),
        lastMatchAt: now,
        ...(rated
          ? {
              totalMatches: { increment: 1 },
              ...(won ? { wins: { increment: 1 } } : {}),
              ...(lost ? { losses: { increment: 1 } } : {}),
              ...(won
                ? { winStreak: { increment: 1 }, bestWinStreak: Math.max(player.profile.winStreak + 1, player.profile.bestWinStreak) }
                : lost
                  ? { winStreak: 0 }
                  : {}),
              ...(acc !== null
                ? {
                    averageAccuracy: nextAverageAccuracy(player.profile.averageAccuracy, player.profile.accuracyMatches, acc),
                    accuracyMatches: { increment: 1 },
                  }
                : {}),
            }
          : {}),
      },
    })
  }

  // 5. History (ladder values; headline in performance) for rated results.
  if (rated) {
    await tx.mMRHistory.create({
      data: {
        userId: player.userId,
        matchId: p.matchId ?? null,
        topicSlug: p.topicSlug,
        mmrBefore: outcome.before,
        mmrAfter: outcome.after,
        mmrChange: outcome.delta,
        gameMode: p.gameMode,
        performance: JSON.stringify({
          ...(p.performance ?? {}),
          ladder: ladder.id,
          weight: outcome.weight,
          ...(outcome.reason ? { reason: outcome.reason } : {}),
          headlineBefore: prevHeadline,
          headlineAfter: headline,
          ...(p.asyncChallengeId ? { async: true } : {}),
        }),
      },
    })
  }

  // 6. Weekly league points (public players only; under-13 never placed).
  if (rated && player.rankable) {
    await awardLeaguePoints(tx, {
      userId: player.userId,
      ladder,
      rating: outcome.after,
      won: outcome.won,
      weight: outcome.weight,
      now,
    })
  }
  return headline
}

export interface SettleSide {
  userId: string
  /** Fraction 0..1 for the accuracy running mean (omit when unknown). */
  accuracy?: number | null
  performance?: Record<string, unknown>
}

export interface SettleOneVsOneInput {
  source: ResultSource
  ladder: LadderDef
  topicSlug: string
  gameMode: CompetitiveMode
  p1: SettleSide
  p2: SettleSide
  winnerId: string | null
  matchId?: string | null
  asyncChallengeId?: string | null
  forceUnrated?: UnratedReason | null
  now?: Date
}

export interface SettleResult {
  ladder: LadderDef
  p1: PlayerOutcome & { headline: number }
  p2: PlayerOutcome & { headline: number }
  matchReason: UnratedReason | null
}

/** Settle a finished 1v1 (live, class pool or async). Call inside the finalize transaction. */
export async function settleOneVsOne(tx: Tx, input: SettleOneVsOneInput): Promise<SettleResult> {
  const now = input.now ?? new Date()
  const { ladder } = input
  await lockPlayersForRating(tx, [input.p1.userId, input.p2.userId])
  const [a, b] = await Promise.all([
    loadPlayer(tx, input.p1.userId, ladder, now),
    loadPlayer(tx, input.p2.userId, ladder, now),
  ])
  const history = await pairHistory(tx, a.userId, [b.userId], now)
  const forced = input.forceUnrated ?? (a.isBot || b.isBot ? 'unranked-mode' : null)
  const outcome = computeRatedOutcome({
    ladder,
    a: a.state,
    b: b.state,
    winnerId: input.winnerId,
    pairHistory: history,
    now,
    forceUnrated: forced,
  })
  const common = { ladder, source: input.source, matchId: input.matchId, asyncChallengeId: input.asyncChallengeId, topicSlug: input.topicSlug, gameMode: input.gameMode, now }
  const h1 = await persist(tx, { ...common, player: a, outcome: outcome.a, opponentIds: [b.userId], accuracy: input.p1.accuracy, performance: input.p1.performance })
  const h2 = await persist(tx, { ...common, player: b, outcome: outcome.b, opponentIds: [a.userId], accuracy: input.p2.accuracy, performance: input.p2.performance })
  return { ladder, p1: { ...outcome.a, headline: h1 }, p2: { ...outcome.b, headline: h2 }, matchReason: outcome.matchReason }
}

export interface SettleVsGhostInput {
  ladder: LadderDef
  topicSlug: string
  gameMode: CompetitiveMode
  matchId: string
  /** The student who played the ghost. */
  userId: string
  /** The runner (ledger opponent, so the repeat-opponent guard sees them). */
  runnerId: string
  /** The runner's ladder rating when the run was recorded: the opponent rating. */
  ghostRating: number
  /** null = tie */
  won: boolean | null
  accuracy?: number | null
  performance?: Record<string, unknown>
  now?: Date
}

/**
 * W10 ghost match: rate the student against a recorded run, with the run's
 * rating at the time as the opponent rating. Same guards as a live match
 * (practice play, repeat opponent, win-trading, daily cap, ceiling) for the
 * student; the ghost's side is never written (the runner is unaffected).
 */
export async function settleVsGhost(tx: Tx, input: SettleVsGhostInput): Promise<PlayerOutcome & { headline: number }> {
  const now = input.now ?? new Date()
  const { ladder } = input
  await lockPlayersForRating(tx, [input.userId])
  const me = await loadPlayer(tx, input.userId, ladder, now)
  const history = await pairHistory(tx, me.userId, [input.runnerId], now)
  const ghost: PlayerRatingState = {
    userId: input.runnerId,
    rating: input.ghostRating,
    ladderMatches: 0,
    ratedToday: 0,
    highestEstablishedTier: 0,
  }
  const outcome = computeRatedOutcome({
    ladder,
    a: me.state,
    b: ghost,
    winnerId: input.won === null ? null : input.won ? me.userId : input.runnerId,
    pairHistory: history,
    now,
    forceUnrated: me.isBot ? 'unranked-mode' : null,
  })
  const headline = await persist(tx, {
    player: me,
    outcome: outcome.a,
    ladder,
    opponentIds: [input.runnerId],
    source: 'ghost',
    matchId: input.matchId,
    topicSlug: input.topicSlug,
    gameMode: input.gameMode,
    accuracy: input.accuracy,
    performance: { ...(input.performance ?? {}), ghost: true, ghostRating: input.ghostRating },
    now,
  })
  return { ...outcome.a, headline }
}

export interface SettleTeamInput {
  ladder: LadderDef
  topicSlug: string
  matchId: string
  team1: string[]
  team2: string[]
  winningTeam: 1 | 2
  /** Answers given by each player. Someone who gave none gains nothing from a win. */
  answered?: Record<string, number>
  now?: Date
}

/**
 * Settle a 2v2: each player is rated against the opposing team's average
 * ladder rating. Practice play for anyone makes the whole match unrated; the
 * repeat-opponent and win-trading guards look at the player's history against
 * either opponent.
 */
export async function settleTeamMatch(tx: Tx, input: SettleTeamInput): Promise<Map<string, PlayerOutcome & { headline: number }>> {
  const now = input.now ?? new Date()
  const { ladder } = input
  const all = [...input.team1, ...input.team2]
  await lockPlayersForRating(tx, all)
  const loaded = new Map<string, LoadedPlayer>()
  for (const id of all) loaded.set(id, await loadPlayer(tx, id, ladder, now))
  const avg = (ids: string[]) => Math.round(ids.reduce((s, id) => s + (loaded.get(id)?.state.rating ?? 1000), 0) / Math.max(1, ids.length))
  const anyPractice = all.some((id) => isPracticePlayFor(loaded.get(id)!.state.highestEstablishedTier, ladder.tier))
  const anyBot = all.some((id) => loaded.get(id)!.isBot)

  const out = new Map<string, PlayerOutcome & { headline: number }>()
  for (const id of all) {
    const me = loaded.get(id)!
    const onTeam1 = input.team1.includes(id)
    const opponents = onTeam1 ? input.team2 : input.team1
    const won = (onTeam1 ? 1 : 2) === input.winningTeam
    const history = await pairHistory(tx, id, opponents, now, id)
    const res = computeRatedOutcome({
      ladder,
      a: me.state,
      b: { userId: 'team', rating: avg(opponents), ladderMatches: 0, ratedToday: 0, highestEstablishedTier: 0 },
      winnerId: won ? id : 'team',
      pairHistory: history,
      now,
      forceUnrated: anyBot ? 'unranked-mode' : anyPractice ? 'practice-play' : won && input.answered?.[id] === 0 ? 'no-answers' : null,
    })
    const headline = await persist(tx, {
      player: me,
      outcome: res.a,
      ladder,
      opponentIds: opponents,
      source: 'team',
      matchId: input.matchId,
      topicSlug: input.topicSlug,
      gameMode: 'TEAM_BATTLE',
      performance: { team: won ? 'winning' : 'losing' },
      now,
    })
    out.set(id, { ...res.a, headline })
  }
  return out
}

/**
 * Practice-play check BEFORE a match is created (shown up front): true when
 * either player's highest established tier is 2+ above the ladder's tier.
 */
export async function practicePlayFor(
  db: Pick<Tx, 'ladderRating'>,
  userIds: string[],
  ladder: LadderDef,
): Promise<boolean> {
  const rows = await db.ladderRating.findMany({ where: { userId: { in: userIds } }, select: { userId: true, ladder: true, rating: true, matches: true } })
  for (const id of userIds) {
    const tier = highestEstablishedTier(rows.filter((r) => r.userId === id).map(standingOf))
    if (isPracticePlayFor(tier, ladder.tier)) return true
  }
  return false
}

/** The player's current rating on a ladder (for queue entries), seeded from the headline when new. */
export async function currentLadderRating(
  db: Pick<Tx, 'ladderRating' | 'competitiveProfile'>,
  userId: string,
  ladder: LadderDef,
): Promise<number> {
  const row = await db.ladderRating.findUnique({ where: { userId_ladder: { userId, ladder: ladder.id } }, select: { rating: true } })
  if (row) return row.rating
  const profile = await db.competitiveProfile.findUnique({ where: { userId }, select: { overallMMR: true } })
  return startingLadderRating(profile?.overallMMR, ladder.tier)
}

/** Student-facing line for an unrated result (no em dashes). */
export function unratedReasonText(reason: UnratedReason | null | undefined): string | null {
  switch (reason) {
    case 'practice-play':
      return 'Practice play: this course is well below your level, so this match does not change ratings.'
    case 'repeat-opponent':
      return 'You have played this opponent a lot today, so this result does not change ratings.'
    case 'win-trading':
      return 'Results between you two are paused from ratings for a few days.'
    case 'daily-cap':
      return 'You reached today\'s 25 rated matches on this course. Keep playing for practice.'
    case 'ceiling':
      return 'You are at the top rating for this course. Try a harder course to climb further.'
    case 'no-answers':
      return 'You did not answer any questions, so this win does not change your rating.'
    case 'open-link':
      return 'Challenge links are for fun: anyone can try the questions first, so they do not change ratings.'
    default:
      return null
  }
}

export interface LiveMatchLike {
  id: string
  player1Id: string
  player2Id: string
  topicSlug: string
  gameMode: CompetitiveMode
  poolId?: string | null
  player1MMRBefore: number
  player2MMRBefore: number
}

export interface LiveSettlement {
  player1MMRBefore: number
  player1MMRAfter: number
  player2MMRBefore: number
  player2MMRAfter: number
  /** Why the match did not move ratings for everyone (null = fully rated). */
  unratedReason: UnratedReason | null
  p1Reason: UnratedReason | null
  p2Reason: UnratedReason | null
  ladder: LadderDef | null
}

/**
 * Finalize ratings for a live / class-pool 1v1. Practice-bot and CHAOS
 * matches are unranked and write nothing (the match row keeps before = after).
 * Returns the ladder before/after values to store on the match row, which is
 * what the result screen shows.
 */
export async function settleLiveMatch(
  tx: Tx,
  match: LiveMatchLike,
  gameData: { isPracticeMatch?: boolean; paceCourseKey?: unknown },
  winnerId: string | null,
  sides: { p1Accuracy?: number | null; p2Accuracy?: number | null; p1Performance?: Record<string, unknown>; p2Performance?: Record<string, unknown> },
): Promise<LiveSettlement> {
  // W10: ghost matches (rated vs the run's rating via settleVsGhost below)
  // and AI Rival matches (never rated) settle in src/lib/ghosts.
  if ((gameData as { scripted?: unknown }).scripted) {
    const { settleScriptedMatch } = await import('@/lib/ghosts/settle-scripted-server')
    return settleScriptedMatch(tx, match, gameData as Record<string, unknown>, winnerId, sides)
  }
  if (gameData.isPracticeMatch || match.gameMode === 'CHAOS') {
    return {
      player1MMRBefore: match.player1MMRBefore,
      player1MMRAfter: match.player1MMRBefore,
      player2MMRBefore: match.player2MMRBefore,
      player2MMRAfter: match.player2MMRBefore,
      unratedReason: 'unranked-mode',
      p1Reason: 'unranked-mode',
      p2Reason: 'unranked-mode',
      ladder: null,
    }
  }
  const { resolveLadder } = await import('@/lib/rating/ladder-resolve-server')
  const ladder = await resolveLadder(match.topicSlug, typeof gameData.paceCourseKey === 'string' ? gameData.paceCourseKey : null)
  const settled = await settleOneVsOne(tx, {
    source: match.poolId ? 'class' : 'live',
    ladder,
    topicSlug: match.topicSlug,
    gameMode: match.gameMode,
    matchId: match.id,
    winnerId,
    p1: { userId: match.player1Id, accuracy: sides.p1Accuracy, performance: sides.p1Performance },
    p2: { userId: match.player2Id, accuracy: sides.p2Accuracy, performance: sides.p2Performance },
  })
  return {
    player1MMRBefore: settled.p1.before,
    player1MMRAfter: settled.p1.after,
    player2MMRBefore: settled.p2.before,
    player2MMRAfter: settled.p2.after,
    unratedReason: settled.matchReason,
    p1Reason: settled.p1.reason,
    p2Reason: settled.p2.reason,
    ladder,
  }
}
