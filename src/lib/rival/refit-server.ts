/**
 * Nightly refit of the AI Rival (plan E10) and the weekly self-check.
 *
 * Data: every recorded human match answer (GhostRun: the match gameData's
 * answers with ladder rating at the time, server-timed gaps, question key,
 * label and expected seconds), plus any answer-log rows (QuestionActivity,
 * source COMPETITIVE) on the same question keys, rated at the student's
 * current ladder rating (accuracy only: their timing is measured
 * differently).
 *
 * Each refit writes a NEW RivalModel version per ladder and makes it active
 * (older versions stay for rollback: flip `active` back), and upserts the
 * learned ItemDifficulty rows. The fit always starts from the bot-pacing
 * prior, never from the previous fit, so nothing drifts on its own.
 * A 10% held-out slice of runs (by id) checks the fit before it is used.
 */
import type { Prisma, PrismaClient } from '@prisma/client'
import { thinkSecondsFromGap, type RunAnswer } from '@/lib/ghosts/run'
import {
  fitRivalModel,
  priorParams,
  tierOf,
  type AccuracyObs,
  type Tier,
  type TimeObs,
} from '@/lib/rival/model'
import { selfCheckLadder, type LadderSelfCheck } from '@/lib/rival/self-check'
import { loadRivalParams } from '@/lib/rival/server'
import { parseRecent } from '@/lib/rival/identity'

type Db = PrismaClient

export const REFIT_WINDOW_DAYS = 180
export const MAX_RUNS_PER_LADDER = 20_000
const DAY_MS = 24 * 60 * 60 * 1000

export interface Observations {
  accuracy: AccuracyObs[]
  time: TimeObs[]
  heldOut: { accuracy: AccuracyObs[]; time: TimeObs[] }
}

function heldOutRun(id: string): boolean {
  let h = 0
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0
  return h % 10 === 0
}

/** Runs on a ladder since `since` → accuracy and time observations. */
export async function gatherObservations(db: Db, ladder: string, since: Date, opts: { holdOut: boolean } = { holdOut: true }): Promise<Observations> {
  const runs = await db.ghostRun.findMany({
    where: { ladder, createdAt: { gte: since } },
    orderBy: { createdAt: 'desc' },
    take: MAX_RUNS_PER_LADDER,
    select: { id: true, ladderRatingAtRun: true, questionKeys: true, answers: true },
  })
  const out: Observations = { accuracy: [], time: [], heldOut: { accuracy: [], time: [] } }
  const tierByKey = new Map<string, Tier>()
  for (const run of runs) {
    const answers = (Array.isArray(run.answers) ? run.answers : []) as unknown as RunAnswer[]
    const target = opts.holdOut && heldOutRun(run.id) ? out.heldOut : out
    answers.forEach((a, i) => {
      const key = run.questionKeys[i]
      if (!key || !a || typeof a.c !== 'boolean') return
      const tier = tierOf(a.t)
      tierByKey.set(key, tier)
      target.accuracy.push({ rating: run.ladderRatingAtRun, key, tier, correct: a.c })
      if (typeof a.ms === 'number' && typeof a.e === 'number' && a.e > 0) {
        target.time.push({ rating: run.ladderRatingAtRun, tier, correct: a.c, logRatio: Math.log(thinkSecondsFromGap(a.ms) / a.e) })
      }
    })
  }

  // Answer-log rows on the same items (accuracy only).
  const keys = [...tierByKey.keys()]
  for (let i = 0; i < keys.length; i += 1000) {
    const chunk = keys.slice(i, i + 1000)
    const rows = await db.questionActivity.findMany({
      where: { source: 'COMPETITIVE', answered: 1, questionKey: { in: chunk }, answeredAt: { gte: since } },
      select: { userId: true, questionKey: true, correct: true },
      take: 50_000,
    })
    if (rows.length === 0) continue
    const ratings = await db.ladderRating.findMany({
      where: { ladder, userId: { in: [...new Set(rows.map((r) => r.userId))] } },
      select: { userId: true, rating: true },
    })
    const byUser = new Map(ratings.map((r) => [r.userId, r.rating]))
    for (const r of rows) {
      const rating = byUser.get(r.userId)
      if (rating === undefined) continue
      out.accuracy.push({ rating, key: r.questionKey, tier: tierByKey.get(r.questionKey) ?? 'medium', correct: r.correct > 0 })
    }
  }
  return out
}

async function rivalStatesFor(db: Db, ladder: string, since: Date) {
  const rows = await db.rivalState.findMany({ where: { ladder, lastPlayedAt: { gte: since } }, select: { recent: true } })
  return rows.map((r) => ({ recent: parseRecent(r.recent) }))
}

export interface LadderRefitResult {
  ladder: string
  version: number | null
  n: number
  items: number
  heldOut: LadderSelfCheck | null
}

export async function refitLadder(db: Db, ladder: string, now: Date = new Date()): Promise<LadderRefitResult> {
  const since = new Date(now.getTime() - REFIT_WINDOW_DAYS * DAY_MS)
  const obs = await gatherObservations(db, ladder, since)
  const total = obs.accuracy.length + obs.heldOut.accuracy.length
  if (total === 0) return { ladder, version: null, n: 0, items: 0, heldOut: null }

  const latest = await db.rivalModel.findFirst({ where: { ladder }, orderBy: { version: 'desc' }, select: { version: true } })
  const version = (latest?.version ?? 0) + 1
  const prior = priorParams(ladder)

  // Held-out check: fit without the slice, score the slice.
  let heldOut: LadderSelfCheck | null = null
  if (obs.heldOut.accuracy.length > 0) {
    const train = fitRivalModel({ ladder, version, accuracy: obs.accuracy, time: obs.time, prior })
    heldOut = selfCheckLadder({
      ladder,
      params: train.params,
      learned: new Map(train.items.map((it) => [it.key, it.difficulty])),
      accuracy: obs.heldOut.accuracy,
      time: obs.heldOut.time,
      rivalStates: [],
    })
  }

  // The model used for play: fit on everything.
  const all = fitRivalModel({
    ladder,
    version,
    accuracy: [...obs.accuracy, ...obs.heldOut.accuracy],
    time: [...obs.time, ...obs.heldOut.time],
    prior,
  })
  const weekAgo = new Date(now.getTime() - 7 * DAY_MS)
  const weekly = selfCheckLadder({
    ladder,
    params: all.params,
    learned: new Map(all.items.map((it) => [it.key, it.difficulty])),
    accuracy: [],
    time: [],
    rivalStates: await rivalStatesFor(db, ladder, weekAgo),
  })

  await db.$transaction(async (tx) => {
    await tx.rivalModel.updateMany({ where: { ladder, active: true }, data: { active: false } })
    await tx.rivalModel.create({
      data: {
        ladder,
        version,
        params: all.params as unknown as Prisma.InputJsonValue,
        n: total,
        active: true,
        report: { heldOut, rival: weekly.rival } as unknown as Prisma.InputJsonValue,
        fittedAt: now,
      },
    })
  })

  for (let i = 0; i < all.items.length; i += 100) {
    await Promise.all(
      all.items.slice(i, i + 100).map((it) =>
        db.itemDifficulty.upsert({
          where: { questionKey: it.key },
          create: { questionKey: it.key, ladder, difficulty: it.difficulty, label: it.tier, attempts: it.n, correct: it.correct, modelVersion: version },
          update: { ladder, difficulty: it.difficulty, label: it.tier, attempts: it.n, correct: it.correct, modelVersion: version },
        }),
      ),
    )
  }
  return { ladder, version, n: total, items: all.items.length, heldOut }
}

/** Every ladder with recorded runs in the window. */
export async function refitAllLadders(db: Db, now: Date = new Date()): Promise<LadderRefitResult[]> {
  const since = new Date(now.getTime() - REFIT_WINDOW_DAYS * DAY_MS)
  const ladders = await db.ghostRun.groupBy({ by: ['ladder'], where: { createdAt: { gte: since } } })
  const out: LadderRefitResult[] = []
  for (const { ladder } of ladders) {
    try {
      out.push(await refitLadder(db, ladder, now))
    } catch (error) {
      console.error(`[rival-refit] ${ladder} failed:`, error)
    }
  }
  return out
}

/**
 * The weekly self-check: last week's real answers against each ladder's
 * ACTIVE model, plus the Rival win-rate distribution. Admin-readable.
 */
export async function weeklySelfCheck(db: Db, now: Date = new Date()): Promise<{ generatedAt: string; ladders: LadderSelfCheck[]; flags: string[] }> {
  const weekAgo = new Date(now.getTime() - 7 * DAY_MS)
  const [runLadders, rivalLadders] = await Promise.all([
    db.ghostRun.groupBy({ by: ['ladder'], where: { createdAt: { gte: weekAgo } } }),
    db.rivalState.groupBy({ by: ['ladder'], where: { lastPlayedAt: { gte: weekAgo } } }),
  ])
  const ladderIds = [...new Set([...runLadders.map((l) => l.ladder), ...rivalLadders.map((l) => l.ladder)])].sort()
  const ladders: LadderSelfCheck[] = []
  for (const ladder of ladderIds) {
    const [params, obs, states] = await Promise.all([
      loadRivalParams(db, ladder),
      gatherObservations(db, ladder, weekAgo, { holdOut: false }),
      rivalStatesFor(db, ladder, weekAgo),
    ])
    const keys = [...new Set(obs.accuracy.map((o) => o.key))]
    const learned = new Map<string, number>()
    for (let i = 0; i < keys.length; i += 1000) {
      const rows = await db.itemDifficulty.findMany({ where: { questionKey: { in: keys.slice(i, i + 1000) } }, select: { questionKey: true, difficulty: true } })
      for (const r of rows) learned.set(r.questionKey, r.difficulty)
    }
    ladders.push(selfCheckLadder({ ladder, params, learned, accuracy: obs.accuracy, time: obs.time, rivalStates: states }))
  }
  return { generatedAt: now.toISOString(), ladders, flags: ladders.flatMap((l) => l.flags) }
}
