/**
 * The two placeholder accounts that sit in the opponent slot of ghost and
 * AI Rival matches (plan E10). A match row needs a real User in player2; the
 * runner's own account must never be used (the match would show up in their
 * history and stats). Both are @studyai.com bots (isBot + hideFromRankings),
 * so every ranking, league and stat already leaves them out. The visible
 * identity comes from gameData (aiName / aiAvatar / opponent), like the
 * practice bot's.
 */
import type { Prisma, PrismaClient } from '@prisma/client'

type Db = PrismaClient | Prisma.TransactionClient

export const SCRIPTED_BOT_ACCOUNTS = {
  ghost: { email: 'ghost-replay@studyai.com', name: 'Recorded run' },
  rival: { email: 'ai-rival@studyai.com', name: 'AI Rival' },
} as const

export async function scriptedBotUserId(db: Db, kind: keyof typeof SCRIPTED_BOT_ACCOUNTS): Promise<string> {
  const account = SCRIPTED_BOT_ACCOUNTS[kind]
  const existing = await db.user.findUnique({ where: { email: account.email }, select: { id: true, isBot: true, hideFromRankings: true } })
  if (existing) {
    if (!existing.isBot || !existing.hideFromRankings) {
      await db.user.update({ where: { id: existing.id }, data: { isBot: true, hideFromRankings: true } })
    }
    return existing.id
  }
  const created = await db.user.upsert({
    where: { email: account.email },
    update: {},
    create: {
      email: account.email,
      name: account.name,
      role: 'FREE',
      isBot: true,
      hideFromRankings: true,
      competitiveProfile: { create: { competitiveModeUnlocked: true, overallMMR: 1000 } },
    },
    select: { id: true },
  })
  return created.id
}
