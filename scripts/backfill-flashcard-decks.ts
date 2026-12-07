/**
 * Put every card each student already holds into every deck it belongs in:
 * Personal, the card's subject deck, and each class deck that teaches or
 * presented its topic (src/lib/flashcard-deck-sync.ts). Only adds rows.
 * A dry run unless APPLY=1.
 *
 *   npx tsx scripts/backfill-flashcard-decks.ts [email]            # local, dry run
 *   PROD=1 APPLY=1 npx tsx scripts/backfill-flashcard-decks.ts     # every student, prod
 *   PROD=1 CLASS_MEMBERS=1 APPLY=1 npx tsx scripts/backfill-flashcard-decks.ts   # only students in a class
 */
import { config } from 'dotenv'
config({ path: process.env.PROD ? '.env' : '.env.local', override: true })
// src/lib/prisma re-reads .env.local unless NODE_ENV is production (src/lib/load-env.ts).
if (process.env.PROD) (process.env as Record<string, string>).NODE_ENV = 'production'

async function main() {
  const { prisma } = await import('../src/lib/prisma')
  const { syncStudentDecks } = await import('../src/lib/flashcard-deck-sync')
  const email = process.argv[2]
  const users = await prisma.user.findMany({
    // CLASS_MEMBERS=1: only students who are in a class (everyone else is caught up when they next switch deck or unlock a topic).
    where: email ? { email } : { flashcardProgress: { some: {} }, ...(process.env.CLASS_MEMBERS ? { classroomMemberships: { some: { isActive: true } } } : {}) },
    select: { id: true, email: true },
  })
  const dryRun = process.env.APPLY !== '1'
  console.log(`${process.env.PROD ? 'PRODUCTION' : 'local'} database: ${new URL(process.env.DATABASE_URL ?? 'postgres://unknown').hostname}`)
  let total = 0
  for (const u of users) {
    const added = await syncStudentDecks(u.id, { dryRun })
    const n = Object.values(added).reduce((a, b) => a + b, 0)
    total += n
    if (n > 0) console.log(`${email ? u.email : u.id}: ${Object.entries(added).map(([k, v]) => `${k} +${v}`).join(', ')}`)
  }
  console.log(`${users.length} students, ${total} deck entries ${dryRun ? 'to add (dry run)' : 'added'}`)
  await prisma.$disconnect()
}
main().catch((e) => { console.error(e); process.exit(1) })
