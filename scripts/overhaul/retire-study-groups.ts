/**
 * W4: retire the old Study Groups. They were stored as Classroom rows whose
 * "teacher" was the student who made the group, which gave that student
 * teacher rights over everyone who joined. Squads (src/lib/squads) replace them.
 *
 * Finds classrooms whose teacher is NOT a TEACHER or ADMIN (FREE / PREMIUM
 * students). Demo classes are skipped.
 *
 * DRY RUN by default: prints every such classroom with its member and
 * assignment counts.
 *   npx tsx scripts/overhaul/retire-study-groups.ts                 # local, dry run
 *   npx tsx scripts/overhaul/retire-study-groups.ts --apply         # local, delete
 *   npx tsx scripts/overhaul/retire-study-groups.ts --prod          # PRODUCTION, dry run
 *   npx tsx scripts/overhaul/retire-study-groups.ts --prod --apply  # PRODUCTION, delete
 *
 * --apply deletes only classrooms with NO assignments (members cascade). Any
 * with assignments are listed and left for the owner to decide.
 *
 * Guard: without --prod it loads .env.local and refuses any non-localhost
 * database. With --prod it loads .env and refuses localhost.
 */
import { config } from 'dotenv'

const PROD = process.argv.includes('--prod')
const APPLY = process.argv.includes('--apply')
config({ path: PROD ? '.env' : '.env.local', override: true })

import { PrismaClient } from '@prisma/client'

function dbHost(): string {
  try {
    return new URL(process.env.DATABASE_URL ?? '').hostname
  } catch {
    return ''
  }
}

async function main() {
  const host = dbHost()
  const isLocal = host === 'localhost' || host === '127.0.0.1'
  if (!PROD && !isLocal) {
    console.error(`Refusing: DATABASE_URL host is "${host}", not localhost. Use --prod for production.`)
    process.exit(1)
  }
  if (PROD && isLocal) {
    console.error('Refusing: --prod was passed but DATABASE_URL points at localhost.')
    process.exit(1)
  }

  const prisma = new PrismaClient()
  try {
    const rows = await prisma.classroom.findMany({
      where: { isDemo: false, teacher: { role: { in: ['FREE', 'PREMIUM'] } } },
      select: {
        id: true,
        name: true,
        joinCode: true,
        createdAt: true,
        teacher: { select: { id: true, role: true } },
        _count: { select: { members: true, assignments: true } },
      },
      orderBy: { createdAt: 'asc' },
    })

    console.log(`${PROD ? 'PRODUCTION' : 'local'} (${host}): ${rows.length} student-owned classroom(s)`)
    for (const r of rows) {
      console.log(
        `  ${r.id}  "${r.name}"  code=${r.joinCode}  owner=${r.teacher.id} (${r.teacher.role})  ` +
          `members=${r._count.members}  assignments=${r._count.assignments}  created=${r.createdAt.toISOString().slice(0, 10)}`,
      )
    }

    const deletable = rows.filter((r) => r._count.assignments === 0)
    const kept = rows.length - deletable.length
    if (!APPLY) {
      console.log(`\nDry run. --apply would delete ${deletable.length}; ${kept} with assignments would be kept.`)
      return
    }
    if (deletable.length > 0) {
      const res = await prisma.classroom.deleteMany({ where: { id: { in: deletable.map((r) => r.id) } } })
      console.log(`\nDeleted ${res.count} classroom(s). Kept ${kept} with assignments.`)
    } else {
      console.log('\nNothing to delete.')
    }
  } finally {
    await prisma.$disconnect()
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
