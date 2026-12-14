/**
 * W2 (plan E12, "moving to the new system"): rebuild course-ladder ratings by
 * REPLAYING recorded match history under the new rules (src/lib/rating/core.ts,
 * the same computeRatedOutcome the live service uses).
 *
 * Replayed, oldest first:
 *   - completed human-vs-human CompetitiveMatch rows (1v1 and 2v2), skipping
 *     practice-bot matches and CHAOS (never ranked);
 *   - completed AsyncChallenge rows.
 * Everyone starts each ladder at 1000 (a clean rebuild; the old single rating
 * came from these same matches). Pass --seed-current to start each ladder at
 * the player's current headline instead (capped at the tier ceiling).
 *
 * Writes (only with --apply): replaces every LadderRating and LadderResult row,
 * then sets each player's CompetitiveProfile.overallMMR (headline), rank and
 * averageAccuracy / accuracyMatches. Win/loss totals and MMRHistory are left
 * as they are. Weekly leagues are not backfilled (they start fresh).
 *
 * DRY RUN by default: prints a before/after comparison of headline ratings.
 *   npx tsx scripts/overhaul/backfill-ladders.ts                 # local, dry run
 *   npx tsx scripts/overhaul/backfill-ladders.ts --apply         # local, write
 *   npx tsx scripts/overhaul/backfill-ladders.ts --prod          # PRODUCTION, dry run
 *   npx tsx scripts/overhaul/backfill-ladders.ts --prod --apply  # PRODUCTION, write
 *
 * Run AFTER migration 20261214100000_w2_ratings_ladders_leagues, and after
 * reset-bot-profiles.ts / hide-owner-accounts.ts.
 */
import { APPLY, guardDatabase } from './w2-db-guard'
import { PrismaClient } from '@prisma/client'
import { getRankFromMMR } from '../../src/lib/competitive-utils'
import { isAIOpponent } from '../../src/lib/ai-opponent'
import { LADDERS, type LadderDef } from '../../src/lib/ladders'
import { resolveLadder } from '../../src/lib/rating/ladder-resolve-server'
import {
  START_RATING,
  computeHeadline,
  computeRatedOutcome,
  highestEstablishedTier,
  isPracticePlayFor,
  nextAverageAccuracy,
  ratedTodayAsOf,
  startingLadderRating,
  utcDayKey,
  type LadderStanding,
  type PairResult,
  type PlayerOutcome,
  type PlayerRatingState,
} from '../../src/lib/rating/core'

const SEED_CURRENT = process.argv.includes('--seed-current')

interface LadderState {
  rating: number
  matches: number
  wins: number
  losses: number
  lastPlayedAt: Date | null
  ratedToday: number
  ratedDay: string | null
}

interface Ledger {
  userId: string
  opponentId: string
  ladder: string
  source: string
  matchId: string | null
  asyncChallengeId: string | null
  won: boolean | null
  rated: boolean
  weight: number
  unratedReason: string | null
  ratingBefore: number
  ratingAfter: number
  createdAt: Date
}

type GameData = {
  isPracticeMatch?: boolean
  isTeamBattle?: boolean
  paceCourseKey?: string
  team1?: { players?: string[] }
  team2?: { players?: string[] }
  player1Answers?: Array<{ correct: boolean }>
  player2Answers?: Array<{ correct: boolean }>
}

async function main() {
  guardDatabase()
  const prisma = new PrismaClient()
  try {
    // Who is a bot (never rated) and everyone's current headline.
    const botRows = await prisma.user.findMany({
      where: { OR: [{ isBot: true }, { email: { endsWith: '@studyai.com', mode: 'insensitive' } }, { id: 'ai-bot' }] },
      select: { id: true, email: true, isBot: true },
    })
    const bots = new Set(botRows.filter((b) => isAIOpponent(b.id, b.email, b.isBot)).map((b) => b.id))
    const profiles = await prisma.competitiveProfile.findMany({ select: { userId: true, overallMMR: true } })
    const currentHeadline = new Map(profiles.map((p) => [p.userId, p.overallMMR]))

    const ladders = new Map<string, Map<string, LadderState>>() // user → ladder → state
    const pairs = new Map<string, PairResult[]>() // "a|b" from a's side
    const ledger: Ledger[] = []
    const accuracy = new Map<string, { avg: number; n: number }>()
    const ladderCache = new Map<string, LadderDef>()
    const counts = { matches: 0, team: 0, async: 0, skipped: 0, unrated: 0 }

    const ladderOf = async (slug: string, pace?: string | null): Promise<LadderDef> => {
      const key = `${slug}|${pace ?? ''}`
      let l = ladderCache.get(key)
      if (!l) {
        l = await resolveLadder(slug, pace ?? null)
        ladderCache.set(key, l)
      }
      return l
    }
    const stateOf = (userId: string, ladder: LadderDef): LadderState => {
      let m = ladders.get(userId)
      if (!m) ladders.set(userId, (m = new Map()))
      let s = m.get(ladder.id)
      if (!s) {
        const seed = SEED_CURRENT ? currentHeadline.get(userId) ?? START_RATING : START_RATING
        s = { rating: startingLadderRating(seed, ladder.tier), matches: 0, wins: 0, losses: 0, lastPlayedAt: null, ratedToday: 0, ratedDay: null }
        m.set(ladder.id, s)
      }
      return s
    }
    const standingsOf = (userId: string): LadderStanding[] =>
      [...(ladders.get(userId)?.entries() ?? [])].map(([id, s]) => ({ ladder: id, tier: (LADDERS[id] ?? LADDERS.general).tier, rating: s.rating, matches: s.matches }))
    const ratingState = (userId: string, ladder: LadderDef, at: Date): PlayerRatingState => {
      const s = stateOf(userId, ladder)
      return {
        userId,
        rating: s.rating,
        ladderMatches: s.matches,
        ratedToday: ratedTodayAsOf(s.ratedToday, s.ratedDay, at),
        highestEstablishedTier: highestEstablishedTier(standingsOf(userId)),
      }
    }
    const pairKey = (a: string, b: string) => `${a}|${b}`
    const historyOf = (a: string, opps: string[], at: Date, selfKey: string): PairResult[] => {
      const since = at.getTime() - 7 * 24 * 3600_000
      const seen = new Set<number>()
      const out: PairResult[] = []
      for (const o of opps) {
        for (const r of pairs.get(pairKey(a, o)) ?? []) {
          if (r.at.getTime() <= since || seen.has(r.at.getTime())) continue
          seen.add(r.at.getTime())
          out.push({ ...r, winnerId: r.winnerId === null ? null : r.winnerId === a ? selfKey : opps.length === 1 ? opps[0] : 'team' })
        }
      }
      return out
    }
    const apply = (
      userId: string,
      ladder: LadderDef,
      out: PlayerOutcome,
      opponents: string[],
      at: Date,
      source: string,
      ids: { matchId?: string; asyncChallengeId?: string },
      acc: number | null,
    ) => {
      const s = stateOf(userId, ladder)
      if (out.rated) {
        s.matches++
        if (out.won === true) s.wins++
        if (out.won === false) s.losses++
        s.ratedToday = ratedTodayAsOf(s.ratedToday, s.ratedDay, at) + 1
        s.ratedDay = utcDayKey(at)
        if (acc !== null) {
          const a = accuracy.get(userId) ?? { avg: 0, n: 0 }
          accuracy.set(userId, { avg: nextAverageAccuracy(a.avg, a.n, acc), n: a.n + 1 })
        }
      } else counts.unrated++
      s.rating = out.after
      s.lastPlayedAt = at
      for (const o of opponents) {
        const list = pairs.get(pairKey(userId, o)) ?? []
        list.push({ at, winnerId: out.won === null ? null : out.won ? userId : o, rated: out.rated && out.weight > 0 })
        pairs.set(pairKey(userId, o), list)
        ledger.push({
          userId,
          opponentId: o,
          ladder: ladder.id,
          source,
          matchId: ids.matchId ?? null,
          asyncChallengeId: ids.asyncChallengeId ?? null,
          won: out.won,
          rated: out.rated,
          weight: out.weight,
          unratedReason: out.reason,
          ratingBefore: out.before,
          ratingAfter: out.after,
          createdAt: at,
        })
      }
    }

    // ── Load history (both sources), merge by completion time ──
    type Event =
      | { kind: 'match'; at: Date; id: string; p1: string; p2: string; winnerId: string | null; topicSlug: string; gameMode: string; poolId: string | null; gd: GameData }
      | { kind: 'async'; at: Date; id: string; p1: string; p2: string; winnerId: string | null; topicSlug: string; acc1: number | null; acc2: number | null }
    const events: Event[] = []
    let cursor: string | undefined
    for (;;) {
      const batch = await prisma.competitiveMatch.findMany({
        where: { status: 'COMPLETED', gameMode: { not: 'CHAOS' } },
        orderBy: { id: 'asc' },
        take: 500,
        ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
        select: { id: true, player1Id: true, player2Id: true, winnerId: true, topicSlug: true, gameMode: true, poolId: true, completedAt: true, startedAt: true, gameData: true },
      })
      if (batch.length === 0) break
      cursor = batch[batch.length - 1].id
      for (const m of batch) {
        const gd = (m.gameData ?? {}) as GameData
        if (gd.isPracticeMatch) continue
        events.push({ kind: 'match', at: m.completedAt ?? m.startedAt, id: m.id, p1: m.player1Id, p2: m.player2Id, winnerId: m.winnerId, topicSlug: m.topicSlug, gameMode: m.gameMode, poolId: m.poolId, gd: { isTeamBattle: gd.isTeamBattle, paceCourseKey: gd.paceCourseKey, team1: gd.team1, team2: gd.team2, player1Answers: gd.player1Answers, player2Answers: gd.player2Answers } })
      }
    }
    const asyncs = await prisma.asyncChallenge.findMany({
      where: { status: 'COMPLETED', recipientId: { not: null } },
      select: { id: true, challengerId: true, recipientId: true, winnerId: true, topicSlug: true, completedAt: true, createdAt: true, challengerScore: true, recipientScore: true, questionCount: true },
    })
    for (const c of asyncs) {
      const q = c.questionCount > 0 ? c.questionCount : null
      events.push({ kind: 'async', at: c.completedAt ?? c.createdAt, id: c.id, p1: c.challengerId, p2: c.recipientId as string, winnerId: c.winnerId, topicSlug: c.topicSlug, acc1: q ? c.challengerScore / q : null, acc2: q && c.recipientScore !== null ? c.recipientScore / q : null })
    }
    events.sort((a, b) => a.at.getTime() - b.at.getTime() || a.id.localeCompare(b.id))
    console.log(`Replaying ${events.length} results (${asyncs.length} async)…`)

    const accOf = (answers?: Array<{ correct: boolean }>) => (answers && answers.length > 0 ? answers.filter((x) => x.correct).length / answers.length : null)

    for (const e of events) {
      if (e.kind === 'match' && e.gd.isTeamBattle && e.gd.team1?.players && e.gd.team2?.players) {
        const t1 = e.gd.team1.players
        const t2 = e.gd.team2.players
        const all = [...t1, ...t2]
        if (all.some((id) => bots.has(id))) { counts.skipped++; continue }
        const ladder = await ladderOf(e.topicSlug, e.gd.paceCourseKey)
        const winningTeam = e.winnerId === e.p1 ? 1 : e.winnerId === e.p2 ? 2 : null
        if (!winningTeam) { counts.skipped++; continue }
        const anyPractice = all.some((id) => isPracticePlayFor(ratingState(id, ladder, e.at).highestEstablishedTier, ladder.tier))
        const avg = (ids: string[]) => Math.round(ids.reduce((s, id) => s + stateOf(id, ladder).rating, 0) / ids.length)
        const avgs = { 1: avg(t1), 2: avg(t2) }
        const outs = all.map((id) => {
          const onT1 = t1.includes(id)
          const opps = onT1 ? t2 : t1
          const won = (onT1 ? 1 : 2) === winningTeam
          const res = computeRatedOutcome({
            ladder,
            a: ratingState(id, ladder, e.at),
            b: { userId: 'team', rating: avgs[onT1 ? 2 : 1], ladderMatches: 0, ratedToday: 0, highestEstablishedTier: 0 },
            winnerId: won ? id : 'team',
            pairHistory: historyOf(id, opps, e.at, id),
            now: e.at,
            forceUnrated: anyPractice ? 'practice-play' : null,
          })
          return { id, opps, out: res.a }
        })
        for (const o of outs) apply(o.id, ladder, o.out, o.opps, e.at, 'team', { matchId: e.id }, null)
        counts.team++
        continue
      }
      if (bots.has(e.p1) || bots.has(e.p2) || e.p1 === e.p2) { counts.skipped++; continue }
      const ladder = e.kind === 'match' ? await ladderOf(e.topicSlug, e.gd.paceCourseKey) : await ladderOf(e.topicSlug)
      const res = computeRatedOutcome({
        ladder,
        a: ratingState(e.p1, ladder, e.at),
        b: ratingState(e.p2, ladder, e.at),
        winnerId: e.winnerId,
        pairHistory: historyOf(e.p1, [e.p2], e.at, e.p1),
        now: e.at,
      })
      const source = e.kind === 'async' ? 'async' : e.poolId ? 'class' : 'live'
      const ids = e.kind === 'async' ? { asyncChallengeId: e.id } : { matchId: e.id }
      const acc1 = e.kind === 'async' ? e.acc1 : accOf(e.gd.player1Answers)
      const acc2 = e.kind === 'async' ? e.acc2 : accOf(e.gd.player2Answers)
      apply(e.p1, ladder, res.a, [e.p2], e.at, source, ids, acc1)
      apply(e.p2, ladder, res.b, [e.p1], e.at, source, ids, acc2)
      if (e.kind === 'async') counts.async++
      else counts.matches++
    }

    // ── Compare ──
    const rows = [...ladders.keys()].map((userId) => {
      const before = currentHeadline.get(userId) ?? 1000
      const after = computeHeadline(standingsOf(userId), before)
      return { userId, before, after, diff: after - before, ladders: standingsOf(userId) }
    })
    rows.sort((a, b) => Math.abs(b.diff) - Math.abs(a.diff))
    console.log(`Replayed: ${counts.matches} live/class, ${counts.team} team, ${counts.async} async; skipped ${counts.skipped}; unrated player-results ${counts.unrated}.`)
    console.log(`Players with ladders: ${rows.length}. Ladder rows: ${rows.reduce((s, r) => s + r.ladders.length, 0)}. Ledger rows: ${ledger.length}.`)
    console.log('\nBiggest headline changes (before → after):')
    for (const r of rows.slice(0, 40)) {
      const detail = r.ladders.map((l) => `${l.ladder}:${l.rating}/${l.matches}`).join(' ')
      console.log(`  ${r.userId}  ${r.before} → ${r.after} (${r.diff >= 0 ? '+' : ''}${r.diff})  ${detail}`)
    }

    if (!APPLY) {
      console.log('\nDry run: nothing written. Re-run with --apply to write.')
      return
    }

    // ── Write ──
    await prisma.ladderResult.deleteMany({})
    await prisma.ladderRating.deleteMany({})
    const ratingRows = [...ladders.entries()].flatMap(([userId, m]) =>
      [...m.entries()].map(([ladder, s]) => ({ userId, ladder, rating: s.rating, matches: s.matches, wins: s.wins, losses: s.losses, lastPlayedAt: s.lastPlayedAt, ratedToday: s.ratedToday, ratedDay: s.ratedDay })),
    )
    for (let i = 0; i < ratingRows.length; i += 1000) await prisma.ladderRating.createMany({ data: ratingRows.slice(i, i + 1000) })
    for (let i = 0; i < ledger.length; i += 1000) await prisma.ladderResult.createMany({ data: ledger.slice(i, i + 1000) })
    let updated = 0
    for (const r of rows) {
      if (!currentHeadline.has(r.userId)) continue
      const acc = accuracy.get(r.userId)
      await prisma.competitiveProfile.update({
        where: { userId: r.userId },
        data: {
          overallMMR: r.after,
          rank: getRankFromMMR(r.after),
          ...(acc ? { averageAccuracy: acc.avg, accuracyMatches: acc.n } : {}),
        },
      })
      updated++
    }
    console.log(`\nWrote ${ratingRows.length} ladder ratings, ${ledger.length} ledger rows, updated ${updated} profiles.`)
  } finally {
    await prisma.$disconnect()
  }
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
