/**
 * Server side of the AI Rival (plan E10): the active model per ladder, the
 * learned item difficulties, the student's persistent RivalState, and the
 * result bookkeeping. Rival matches are UNRATED: nothing here touches
 * LadderRating, LadderResult, MMRHistory or league points, so a Rival can
 * never move a leaderboard.
 */
import type { Prisma, PrismaClient } from '@prisma/client'
import { initialControl, nextRivalControl, parseParams, priorParams, type RivalParams, type RivalResult } from '@/lib/rival/model'
import { parseRecent, recordAfter, rivalCharacterFor, weekRecord } from '@/lib/rival/identity'
import type { DiceBearAvatarData } from '@/types/avatar'

type Db = PrismaClient | Prisma.TransactionClient

/** The active fitted model for a ladder, or the bot-pacing prior when none exists yet. */
export async function loadRivalParams(db: Db, ladder: string): Promise<RivalParams> {
  const row = await db.rivalModel.findFirst({
    where: { ladder, active: true },
    orderBy: { version: 'desc' },
    select: { params: true, version: true },
  })
  if (!row) return priorParams(ladder)
  const p = parseParams(row.params, ladder)
  return { ...p, version: row.version }
}

/** Learned difficulties for these question keys (missing keys fall back to the label mean). */
export async function loadItemDifficulties(db: Db, keys: string[]): Promise<Map<string, number>> {
  const unique = [...new Set(keys.filter(Boolean))]
  if (unique.length === 0) return new Map()
  const rows = await db.itemDifficulty.findMany({ where: { questionKey: { in: unique } }, select: { questionKey: true, difficulty: true } })
  return new Map(rows.map((r) => [r.questionKey, r.difficulty]))
}

export interface RivalStateRow {
  id: string
  userId: string
  ladder: string
  name: string
  personality: string
  avatarSeed: string
  offset: number
  matches: number
  wins: number
  losses: number
  ties: number
  recent: RivalResult[]
  weekStart: Date | null
  weekWins: number
  weekLosses: number
}

function toRow(r: {
  id: string
  userId: string
  ladder: string
  name: string
  personality: string
  avatarSeed: string
  offset: number
  matches: number
  wins: number
  losses: number
  ties: number
  recent: unknown
  weekStart: Date | null
  weekWins: number
  weekLosses: number
}): RivalStateRow {
  return { ...r, recent: parseRecent(r.recent) }
}

/** The student's Rival on this ladder, created on first meeting. */
export async function getOrCreateRivalState(db: Db, userId: string, ladder: string): Promise<RivalStateRow> {
  const existing = await db.rivalState.findUnique({ where: { userId_ladder: { userId, ladder } } })
  if (existing) return toRow(existing)
  const c = rivalCharacterFor(userId, ladder)
  const created = await db.rivalState.upsert({
    where: { userId_ladder: { userId, ladder } },
    update: {},
    create: { userId, ladder, name: c.name, personality: c.personality, avatarSeed: c.avatarSeed, offset: initialControl().offset },
  })
  return toRow(created)
}

/** Record a finished Rival match (student's side) and move the controller. */
export async function applyRivalResult(db: Db, state: RivalStateRow, result: RivalResult, now: Date): Promise<RivalStateRow> {
  const control = nextRivalControl({ offset: state.offset, matches: state.matches, recent: state.recent }, result)
  const rec = recordAfter(state, result, now)
  const updated = await db.rivalState.update({
    where: { id: state.id },
    data: {
      offset: control.offset,
      matches: rec.matches,
      wins: rec.wins,
      losses: rec.losses,
      ties: rec.ties,
      recent: rec.recent,
      weekStart: rec.weekStart,
      weekWins: rec.weekWins,
      weekLosses: rec.weekLosses,
      lastPlayedAt: now,
    },
  })
  return toRow(updated)
}

/** Client-safe summary for the hub and the match screen. */
export function rivalSummary(state: RivalStateRow, now: Date) {
  const week = weekRecord(state, now)
  return {
    name: state.name,
    personality: state.personality,
    week,
    total: { wins: state.wins, losses: state.losses, ties: state.ties },
    matches: state.matches,
  }
}

/** The Rival's fixed robot avatar (server-only: dynamic import of DiceBear). */
export async function rivalAvatar(seed: string): Promise<DiceBearAvatarData> {
  const { generateAvatarSvg, styleSupportsEmotion } = await import('@/lib/avatar-styles')
  const base = { style: 'bottts' as const, seed }
  return {
    v: 2,
    style: 'bottts',
    seed,
    svg: generateAvatarSvg(base),
    ...(styleSupportsEmotion('bottts')
      ? { svgHappy: generateAvatarSvg({ ...base, emotion: 'happy' }), svgSad: generateAvatarSvg({ ...base, emotion: 'sad' }) }
      : {}),
  }
}
