/**
 * Idempotent migration: ScheduledSession + ScheduledSessionInvite (sessions
 * with calendar invites, /teacher/sessions).
 *
 * Deploys do NOT migrate the production database, so this applies
 * prisma/migrations/20261215100000_scheduled_sessions by hand. Safe to rerun.
 * Run it BEFORE deploying the code.
 *
 *   PROD=1 npx tsx scripts/apply-scheduled-sessions-migration.ts
 */
import { config } from 'dotenv'
config({ path: process.env.PROD ? '.env' : '.env.local', override: true })
import { readFileSync } from 'fs'
import { join } from 'path'
import { PrismaClient } from '@prisma/client'

async function main() {
  const prisma = new PrismaClient()
  const sql = readFileSync(join(__dirname, '../prisma/migrations/20261215100000_scheduled_sessions/migration.sql'), 'utf8')
  for (const stmt of sql.split(/\n\s*\n/).map((s) => s.replace(/^--.*$/gm, '').trim()).filter(Boolean)) {
    await prisma.$executeRawUnsafe(stmt)
  }
  const tables = await prisma.$queryRawUnsafe<{ table_name: string }[]>(
    `SELECT table_name FROM information_schema.tables WHERE table_name IN ('ScheduledSession','ScheduledSessionInvite')`,
  )
  const keys = await prisma.$queryRawUnsafe<{ n: bigint }[]>(
    `SELECT count(*) AS n FROM pg_constraint WHERE conname LIKE 'ScheduledSession%_fkey'`,
  )
  console.log(`scheduled sessions: ${tables.length}/2 tables, ${Number(keys[0]?.n ?? 0)}/4 foreign keys (${process.env.PROD ? 'PROD' : 'local'})`)
  await prisma.$disconnect()
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
