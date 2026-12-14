/**
 * W10b: backfill GhostRun rows from PAST completed human-vs-human matches, so
 * ghosts (and the AI Rival's fit) have data on launch instead of waiting for
 * new matches. Conversion is W10's own (ghostRunRowsFor in
 * src/lib/ghosts/record-server.ts); the rules are in
 * scripts/overhaul/lib/ghost-backfill.ts.
 *
 * Timing is never invented. Only answers stamped with a server `at` time (the
 * answer route started stamping them in W10) replay as ghosts. Matches played
 * before that have no per-answer timing, so by default their sides are
 * skipped as "untimed". INCLUDE_UNTIMED=1 writes them anyway as
 * replayable: false runs (ms: null): never shown as ghosts, but the AI Rival
 * refit reads their correctness per question.
 *
 * Ladder: the match's rating stamp, else W2's LadderResult row, else W2's
 * resolver (resolveLadder). Rating at the time: LadderResult.ratingBefore
 * (W2's replayed ladder rating) when present, else the match's stored
 * playerNMMRBefore. The summary says how many came from each.
 *
 * Idempotent: a side is skipped when a GhostRun already exists for that match
 * and slot or that match and runner; inserts also use skipDuplicates on the
 * (matchId, slot) unique key.
 *
 *   npx tsx scripts/overhaul/backfill-ghost-runs.ts                       # local, dry run
 *   APPLY=1 npx tsx scripts/overhaul/backfill-ghost-runs.ts               # local, write
 *   PROD=1 npx tsx scripts/overhaul/backfill-ghost-runs.ts                # PRODUCTION, dry run
 *   PROD=1 APPLY=1 npx tsx scripts/overhaul/backfill-ghost-runs.ts        # PRODUCTION, write
 *   add INCLUDE_UNTIMED=1 to also write untimed runs (Rival data only)
 *
 * Needs migration 20261214800000_w10_ghosts_rival (GhostRun) applied first,
 * and ideally W2's backfill-ladders.ts (LadderResult) for ratings at the time.
 */
import { config } from 'dotenv'

const PROD = process.env.PROD === '1'
const APPLY = process.env.APPLY === '1'
const INCLUDE_UNTIMED = process.env.INCLUDE_UNTIMED === '1'

config({ path: PROD ? '.env' : '.env.local', override: true })
// src/lib/load-env (imported by the Prisma client module) re-applies
// .env.local outside production; PROD=1 must keep .env.
if (PROD) (process.env as Record<string, string>).NODE_ENV = 'production'

function checkHost(stage: string): string {
  let host = ''
  try {
    host = new URL(process.env.DATABASE_URL ?? '').hostname
  } catch {
    host = ''
  }
  const isLocal = host === 'localhost' || host === '127.0.0.1'
  if (!PROD && !isLocal) {
    console.error(`Refusing (${stage}): DATABASE_URL host is "${host}", not localhost. Set PROD=1 for production.`)
    process.exit(1)
  }
  if (PROD && isLocal) {
    console.error(`Refusing (${stage}): PROD=1 but DATABASE_URL points at localhost.`)
    process.exit(1)
  }
  return host
}

type Slot = 'player1' | 'player2'

function bump(map: Map<string, number>, key: string, by = 1) {
  map.set(key, (map.get(key) ?? 0) + by)
}

async function main() {
  checkHost('before load')
  const { prisma } = await import('../../src/lib/prisma')
  const { resolveLadder } = await import('../../src/lib/rating/ladder-resolve-server')
  const { gameDataOf, knownLadder, matchSkipReason, planMatch } = await import('./lib/ghost-backfill')
  type Plan = import('./lib/ghost-backfill').PlannedRun
  type BackfillMatch = import('./lib/ghost-backfill').BackfillMatch
  type LadderResultFact = import('./lib/ghost-backfill').LadderResultFact
  const host = checkHost('after load')
  console.log(
    `Database host: ${host}  mode: ${APPLY ? 'APPLY' : 'dry run'}${PROD ? '  (PRODUCTION)' : ''}${INCLUDE_UNTIMED ? '  +untimed' : ''}`,
  )

  const userSel = { id: true, email: true, isBot: true, isDemo: true, birthYear: true, hideFromRankings: true } as const
  const matchSkips = new Map<string, number>()
  const slotSkips = new Map<string, number>()
  const perLadder = new Map<string, { runs: number; replayable: number; untimed: number; speed: number; accuracy: number }>()
  const ratingSources = new Map<string, number>()
  const toWrite: Plan['row'][] = []
  let scanned = 0
  let ladderResultsAvailable = true

  let cursor: string | undefined
  for (;;) {
    const batch = (await prisma.competitiveMatch.findMany({
      where: { status: 'COMPLETED', gameMode: { in: ['SPEED_RACE', 'ACCURACY_CHALLENGE'] } },
      orderBy: { id: 'asc' },
      take: 200,
      ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
      select: {
        id: true,
        status: true,
        gameMode: true,
        topicSlug: true,
        startedAt: true,
        completedAt: true,
        poolId: true,
        player1MMRBefore: true,
        player2MMRBefore: true,
        gameData: true,
        player1: { select: userSel },
        player2: { select: userSel },
      },
    })) as BackfillMatch[]
    if (batch.length === 0) break
    cursor = batch[batch.length - 1].id
    scanned += batch.length
    const ids = batch.map((m) => m.id)

    const existing = await prisma.ghostRun.findMany({ where: { matchId: { in: ids } }, select: { matchId: true, slot: true, userId: true } })
    const existingKeys = new Set(existing.flatMap((r) => [`${r.matchId}:slot:${r.slot}`, `${r.matchId}:user:${r.userId}`]))

    const results = new Map<string, LadderResultFact>()
    if (ladderResultsAvailable) {
      try {
        const rows = await prisma.ladderResult.findMany({
          where: { matchId: { in: ids } },
          select: { matchId: true, userId: true, ladder: true, ratingBefore: true },
        })
        for (const r of rows) if (r.matchId) results.set(`${r.matchId}:${r.userId}`, { ladder: r.ladder, ratingBefore: r.ratingBefore })
      } catch (error) {
        ladderResultsAvailable = false
        console.warn('LadderResult unreadable (W2 migration not applied?): ratings fall back to match MMR.', (error as Error).message)
      }
    }

    for (const match of batch) {
      const skip = matchSkipReason(match)
      if (skip) {
        bump(matchSkips, skip)
        continue
      }
      const lr: Partial<Record<Slot, LadderResultFact>> = {}
      const existingSlots = new Set<Slot>()
      for (const slot of ['player1', 'player2'] as const) {
        const user = slot === 'player1' ? match.player1 : match.player2
        const fact = user ? results.get(`${match.id}:${user.id}`) : undefined
        if (fact) lr[slot] = fact
        if (existingKeys.has(`${match.id}:slot:${slot}`) || (user && existingKeys.has(`${match.id}:user:${user.id}`))) existingSlots.add(slot)
      }
      const gd = gameDataOf(match)
      const ladder = knownLadder(gd, [lr.player1, lr.player2]) ?? (await resolveLadder(match.topicSlug, gd.paceCourseKey ?? null)).id
      const plan = planMatch({ match, ladder, ladderResults: lr, existingSlots, includeUntimed: INCLUDE_UNTIMED })
      for (const s of plan.slotSkips) bump(slotSkips, s.reason)
      for (const run of plan.runs) {
        const l = perLadder.get(run.row.ladder) ?? { runs: 0, replayable: 0, untimed: 0, speed: 0, accuracy: 0 }
        l.runs++
        if (run.row.replayable) l.replayable++
        else l.untimed++
        if (run.row.gameMode === 'SPEED_RACE') l.speed++
        else l.accuracy++
        perLadder.set(run.row.ladder, l)
        bump(ratingSources, run.ratingSource)
        toWrite.push(run.row)
      }
    }
  }

  console.log(`\nScanned ${scanned} completed Speed Race / Accuracy Challenge matches.`)
  console.log('\nMatches skipped (whole match):')
  if (matchSkips.size === 0) console.log('  none')
  for (const [k, v] of [...matchSkips].sort((a, b) => b[1] - a[1])) console.log(`  ${k.padEnd(20)} ${v}`)
  console.log('\nSides skipped (one runner in a match):')
  if (slotSkips.size === 0) console.log('  none')
  for (const [k, v] of [...slotSkips].sort((a, b) => b[1] - a[1])) console.log(`  ${k.padEnd(20)} ${v}`)
  console.log('\nRuns to write, per ladder:')
  if (perLadder.size === 0) console.log('  none')
  for (const [ladder, l] of [...perLadder].sort((a, b) => b[1].runs - a[1].runs)) {
    console.log(`  ${ladder.padEnd(24)} ${String(l.runs).padStart(4)} runs  (${l.replayable} replayable, ${l.untimed} untimed; ${l.speed} speed, ${l.accuracy} accuracy)`)
  }
  console.log('\nRating at the time from:')
  console.log(`  LadderResult.ratingBefore  ${ratingSources.get('ladder-result') ?? 0}`)
  console.log(`  match playerNMMRBefore     ${ratingSources.get('match-mmr') ?? 0}`)
  console.log(`\nTotal: ${toWrite.length} runs (${toWrite.filter((r) => r.replayable).length} replayable as ghosts).`)

  if (!APPLY) {
    console.log('\nDry run: nothing written. Set APPLY=1 to write.')
  } else {
    let inserted = 0
    for (let i = 0; i < toWrite.length; i += 500) {
      const res = await prisma.ghostRun.createMany({ data: toWrite.slice(i, i + 500), skipDuplicates: true })
      inserted += res.count
    }
    console.log(`\nInserted ${inserted} GhostRun rows.`)
  }
  await prisma.$disconnect()
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
