/**
 * W3: flag existing students whose PUBLIC name (approved alias, else first
 * name) fails the name filter (src/lib/name-moderation.ts). A flagged student
 * must choose a new display name before playing competitive modes
 * (src/lib/name-gate-server.ts), and other students see "Student" meanwhile.
 *
 *   - Bad first name (no good alias)  -> nameFlagged = true
 *   - Bad approved alias               -> aliasStatus = FLAGGED
 * Teachers, admins and practice bots are skipped (the rule covers students).
 * Already-flagged rows are left as they are. Nothing is ever unflagged here.
 *
 * DRY RUN by default: prints every user that would be flagged and why.
 *   npx tsx scripts/overhaul/flag-bad-names.ts                 # local, dry run
 *   npx tsx scripts/overhaul/flag-bad-names.ts --apply         # local, write
 *   npx tsx scripts/overhaul/flag-bad-names.ts --prod          # PRODUCTION, dry run
 *   npx tsx scripts/overhaul/flag-bad-names.ts --prod --apply  # PRODUCTION, write
 *
 * Guard: without --prod it loads .env.local and refuses any non-localhost
 * database. With --prod it loads .env and refuses localhost (so a typo can't
 * silently "succeed" against the wrong database). Run the migration
 * 20261214200000_w3_name_privacy first.
 */
import { config } from 'dotenv'

const PROD = process.argv.includes('--prod')
const APPLY = process.argv.includes('--apply')
config({ path: PROD ? '.env' : '.env.local', override: true })

import { PrismaClient } from '@prisma/client'
import { checkName } from '../../src/lib/name-moderation'
import { firstNameOf, isStaffRole } from '../../src/lib/display-name'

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
  console.log(`Database host: ${host}  mode: ${APPLY ? 'APPLY' : 'dry run'}${PROD ? '  (PRODUCTION)' : ''}`)

  const prisma = new PrismaClient()
  try {
    const BATCH = 1000
    let cursor: string | undefined
    let scanned = 0
    const flagName: { id: string; shown: string; reason: string }[] = []
    const flagAlias: { id: string; shown: string; reason: string }[] = []

    for (;;) {
      const users = await prisma.user.findMany({
        take: BATCH,
        ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
        orderBy: { id: 'asc' },
        select: {
          id: true, name: true, email: true, role: true, isBot: true,
          alias: true, aliasStatus: true, nameFlagged: true,
        },
      })
      if (users.length === 0) break
      cursor = users[users.length - 1].id
      scanned += users.length

      for (const u of users) {
        if (isStaffRole(u.role) || u.isBot || u.email?.toLowerCase().endsWith('@studyai.com')) continue
        const alias = u.alias?.trim()
        let aliasOk = false
        if (u.aliasStatus === 'APPROVED' && alias) {
          const c = checkName(alias)
          if (c.ok) aliasOk = true
          else flagAlias.push({ id: u.id, shown: alias, reason: c.reason })
        }
        if (aliasOk || u.nameFlagged) continue
        const first = firstNameOf(u.name)
        if (!first) continue
        const c = checkName(first, { kind: 'firstName' })
        // Only the FIRST name is printed: the last name never leaves the DB.
        if (!c.ok) flagName.push({ id: u.id, shown: first, reason: c.reason })
      }
    }

    console.log(`Scanned ${scanned} users.`)
    console.log(`First names to flag: ${flagName.length}`)
    for (const f of flagName) console.log(`  name   ${f.id}  "${f.shown}"  ${f.reason}`)
    console.log(`Aliases to flag: ${flagAlias.length}`)
    for (const f of flagAlias) console.log(`  alias  ${f.id}  "${f.shown}"  ${f.reason}`)

    if (!APPLY) {
      console.log('\nDry run: nothing written. Re-run with --apply to flag these users.')
      return
    }
    if (flagName.length) {
      const r = await prisma.user.updateMany({
        where: { id: { in: flagName.map((f) => f.id) } },
        data: { nameFlagged: true },
      })
      console.log(`Flagged ${r.count} first names.`)
    }
    if (flagAlias.length) {
      const r = await prisma.user.updateMany({
        where: { id: { in: flagAlias.map((f) => f.id) }, aliasStatus: 'APPROVED' },
        data: { aliasStatus: 'FLAGGED' },
      })
      console.log(`Flagged ${r.count} aliases.`)
    }
  } finally {
    await prisma.$disconnect()
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
