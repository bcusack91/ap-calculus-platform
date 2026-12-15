/**
 * Assignment deadlines saved before the Dec 2026 fix hold the teacher's clock
 * reading as if it were UTC: "11:59 PM" was stored as 11:59 PM UTC, which is
 * 6:59 PM Eastern. This re-reads that clock time in ZONE and stores the real
 * instant, for active assignments that are still due in the future.
 *
 * Run it once the fixed form is live (a save from the old form writes a wrong
 * deadline again). LOG remembers what was written, so a second run skips it.
 *
 *   PROD=1 npx tsx scripts/fix-assignment-deadline-zone.ts            # dry run
 *   PROD=1 APPLY=1 npx tsx scripts/fix-assignment-deadline-zone.ts
 *   TIME=23:59 keeps the picked day but sets that time (the old picker filled in
 *     the minute the form was opened when the teacher only chose a day)
 *   BEFORE=<ISO time the fix went live> skips assignments saved by the new form
 */
import { config } from 'dotenv'
config({ path: process.env.PROD ? '.env' : '.env.local', override: true })
import { existsSync, readFileSync, writeFileSync } from 'fs'
import { join } from 'path'
import { PrismaClient } from '@prisma/client'

const ZONE = process.env.ZONE ?? 'America/New_York'
const TIME = process.env.TIME
if (TIME && !/^([01]\d|2[0-3]):[0-5]\d$/.test(TIME)) throw new Error('TIME must be HH:MM')
const LOG = join(__dirname, '_assignment-deadline-zone.json')

/** The instant at which a clock in ZONE reads what `utc` reads in UTC. */
function reread(utc: Date): Date {
  const offset = (at: Date) => {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: ZONE, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }).formatToParts(at).map((x) => [x.type, Number(x.value)]))
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(at.getTime() / 1000) * 1000
  }
  const guess = new Date(utc.getTime() - offset(utc))
  return new Date(utc.getTime() - offset(guess))
}

async function main() {
  const prisma = new PrismaClient()
  const host = new URL(process.env.DATABASE_URL!).host
  if (!!process.env.PROD !== host.endsWith('neon.tech')) throw new Error('unexpected database host')
  const log: Record<string, string> = existsSync(LOG) ? JSON.parse(readFileSync(LOG, 'utf8')) : {}
  const rows = await prisma.assignment.findMany({
    where: { isActive: true, dueDate: { gt: new Date(Date.now() - 86_400_000) }, ...(process.env.BEFORE ? { updatedAt: { lt: new Date(process.env.BEFORE) } } : {}) },
    select: { id: true, title: true, dueDate: true, createdBy: { select: { name: true } }, classroom: { select: { name: true } } },
    orderBy: { dueDate: 'asc' },
  })
  const show = (d: Date) => d.toLocaleString('en-US', { timeZone: ZONE, dateStyle: 'medium', timeStyle: 'short' })
  for (const a of rows) {
    if (log[a.id] === a.dueDate!.toISOString()) { console.log(`already fixed   "${a.title}"`); continue }
    // The old form saved whole minutes; seconds mean the one-click review
    // buttons wrote it, and those always stored the right instant.
    if (a.dueDate!.getUTCSeconds() || a.dueDate!.getUTCMilliseconds()) { console.log(`already right   "${a.title}"`); continue }
    const picked = new Date(a.dueDate!)
    if (TIME) picked.setUTCHours(Number(TIME.slice(0, 2)), Number(TIME.slice(3)), 0, 0)
    const to = reread(picked)
    // A deadline that "passed" hours early is still worth moving; one whose real time is over is not.
    if (to.getTime() <= Date.now()) continue
    console.log(`${show(a.dueDate!)}  ->  ${show(to)}   "${a.title}"  (${a.classroom.name}, teacher ${(a.createdBy.name ?? '?').split(' ')[0]})`)
    if (process.env.APPLY === '1') {
      await prisma.assignment.update({ where: { id: a.id }, data: { dueDate: to } })
      log[a.id] = to.toISOString()
      writeFileSync(LOG, JSON.stringify(log, null, 1))
    }
  }
  console.log(`${rows.length} upcoming deadlines${process.env.APPLY === '1' ? ' (WRITTEN)' : ' (dry run, nothing written)'}`)
  await prisma.$disconnect()
}
main().catch((e) => { console.error(e); process.exit(1) })
