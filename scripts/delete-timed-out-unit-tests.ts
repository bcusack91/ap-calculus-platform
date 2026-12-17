/**
 * Deletes unit-test attempts that the old countdown saved as 0 right when time
 * ran out, with the blank answers they logged (owner, 2026-12-17).
 *
 * Before 72994ff1 a timed-out test was sent with no answers and 0 seconds
 * spent, whatever the student had done. Nothing in those rows is real, and the
 * answers cannot be recovered. An attempt counts as one only if it has 0 right,
 * 0 seconds and no logged choice, so a real blank test (1 second or more) stays.
 *
 * Run once more right after 72994ff1 is deployed: until then new ones can appear.
 *
 *   PROD=1 npx tsx scripts/delete-timed-out-unit-tests.ts            # list them
 *   PROD=1 APPLY=1 npx tsx scripts/delete-timed-out-unit-tests.ts    # delete, after writing a backup
 */
import { writeFileSync } from 'fs'
import path from 'path'
import { config } from 'dotenv'
import { PrismaClient } from '@prisma/client'

const prod = process.env.PROD === '1'
config({ path: prod ? '.env' : '.env.local', override: true })
const url = process.env.DATABASE_URL ?? ''
const host = new URL(url).hostname
if (prod ? !host.endsWith('neon.tech') : !['localhost', '127.0.0.1'].includes(host)) throw new Error(`Unexpected database host ${host}`)
const prisma = new PrismaClient({ datasources: { db: { url } } })

async function main() {
  // Named columns: production may not have the newest ones yet.
  const zeros = await prisma.unitTestAttempt.findMany({
    where: { correct: 0, timeSpent: 0, NOT: { unitId: { contains: '-cycle-' } } },
    select: { id: true, userId: true, courseSlug: true, unitId: true, unitTitle: true, variant: true, correct: true, total: true, percentage: true, timeSpent: true, completedAt: true },
    orderBy: { completedAt: 'asc' },
  })
  const rows = await prisma.questionActivity.findMany({ where: { attemptId: { in: zeros.map((z) => z.id) }, attemptKind: 'unit-test' } })
  const real = new Set(rows.filter((r) => r.chosenIndex !== null || r.chosenText || r.correct > 0).map((r) => r.attemptId))
  const attempts = zeros.filter((z) => !real.has(z.id))
  const ids = new Set(attempts.map((a) => a.id))
  const answers = rows.filter((r) => ids.has(r.attemptId ?? ''))

  for (const a of attempts) {
    console.log(`${a.completedAt.toISOString()}  ${a.courseSlug}  ${a.unitTitle}  version ${a.variant}  ${answers.filter((r) => r.attemptId === a.id).length} blank answers`)
    // A 0% may also have been written to an assignment; those are not touched here.
    const near = await prisma.assignmentSubmission.findMany({
      where: { studentId: a.userId, updatedAt: { gte: new Date(a.completedAt.getTime() - 60_000), lte: new Date(a.completedAt.getTime() + 60_000) } },
      select: { id: true, status: true, score: true },
    })
    if (near.length) console.log('   CHECK BY HAND, assignment changed at the same time:', near)
  }
  console.log(`${attempts.length} attempts from ${new Set(attempts.map((a) => a.userId)).size} students, ${answers.length} blank answers, ${real.size} skipped`)
  if (process.env.APPLY !== '1' || !attempts.length) return

  const backup = path.resolve(process.env.BACKUP_DIR ?? 'scripts', `_timed-out-unit-tests-backup-${Date.now()}.json`)
  writeFileSync(backup, JSON.stringify({ attempts, answers }, null, 1))
  const [q, t] = await prisma.$transaction([
    prisma.questionActivity.deleteMany({ where: { id: { in: answers.map((r) => r.id) } } }),
    prisma.unitTestAttempt.deleteMany({ where: { id: { in: [...ids] }, correct: 0, timeSpent: 0 } }),
  ])
  console.log(`deleted ${t.count} attempts and ${q.count} answers; backup ${backup}`)
}

main().finally(() => prisma.$disconnect())
