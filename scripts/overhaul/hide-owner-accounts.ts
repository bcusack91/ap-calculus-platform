/**
 * W2 (plan A2, owner decision 1): keep the owner's own accounts off public
 * rankings, leaderboards, leagues and site stats by setting
 * User.hideFromRankings = true for:
 *   - every ADMIN account;
 *   - every account whose email ends @cusackprep.com;
 *   - every practice bot (@studyai.com, id 'ai-bot'), also isBot = true;
 *   - any extra emails given on the command line (personal test accounts,
 *     and the owner's TEACHER account if it uses another domain).
 * Nothing is ever un-hidden here.
 *
 *   npx tsx scripts/overhaul/hide-owner-accounts.ts [emails...]                 # local, dry run
 *   npx tsx scripts/overhaul/hide-owner-accounts.ts [emails...] --apply         # local, write
 *   npx tsx scripts/overhaul/hide-owner-accounts.ts [emails...] --prod          # PRODUCTION, dry run
 *   npx tsx scripts/overhaul/hide-owner-accounts.ts [emails...] --prod --apply  # PRODUCTION, write
 *
 * Run AFTER migration 20261214100000_w2_ratings_ladders_leagues.
 */
import { APPLY, guardDatabase, positionalArgs } from './w2-db-guard'
import { PrismaClient } from '@prisma/client'

async function main() {
  guardDatabase()
  const extra = positionalArgs().map((e) => e.trim().toLowerCase()).filter((e) => e.includes('@'))
  const prisma = new PrismaClient()
  try {
    const owners = await prisma.user.findMany({
      where: {
        OR: [
          { role: 'ADMIN' },
          { email: { endsWith: '@cusackprep.com', mode: 'insensitive' } },
          ...(extra.length ? [{ email: { in: extra, mode: 'insensitive' as const } }] : []),
        ],
      },
      select: { id: true, email: true, role: true, hideFromRankings: true },
    })
    const bots = await prisma.user.findMany({
      where: { OR: [{ email: { endsWith: '@studyai.com', mode: 'insensitive' } }, { id: 'ai-bot' }] },
      select: { id: true, email: true, isBot: true, hideFromRankings: true },
    })

    const missing = extra.filter((e) => !owners.some((o) => o.email?.toLowerCase() === e))
    if (missing.length) console.warn(`No account found for: ${missing.join(', ')}`)

    const ownerTodo = owners.filter((o) => !o.hideFromRankings)
    const botTodo = bots.filter((b) => !b.isBot || !b.hideFromRankings)
    console.log(`Owner/test accounts matched: ${owners.length} (to hide: ${ownerTodo.length})`)
    for (const o of owners) console.log(`  ${o.hideFromRankings ? 'already hidden' : 'HIDE'}  ${o.role.padEnd(7)} ${o.email}`)
    console.log(`Practice bots matched: ${bots.length} (to flag: ${botTodo.length})`)
    for (const b of bots) console.log(`  ${b.isBot && b.hideFromRankings ? 'already flagged' : 'FLAG'}  ${b.email ?? b.id}`)

    if (!APPLY) {
      console.log('\nDry run: nothing written. Re-run with --apply to write.')
      return
    }
    const a = await prisma.user.updateMany({ where: { id: { in: ownerTodo.map((o) => o.id) } }, data: { hideFromRankings: true } })
    const b = await prisma.user.updateMany({ where: { id: { in: botTodo.map((x) => x.id) } }, data: { isBot: true, hideFromRankings: true } })
    console.log(`\nHidden ${a.count} owner/test accounts; flagged ${b.count} bots.`)
  } finally {
    await prisma.$disconnect()
  }
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
