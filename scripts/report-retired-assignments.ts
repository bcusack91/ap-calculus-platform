/**
 * How many active lesson and quiz assignments name a RETIRED topic (one whose
 * page redirects: the ACT, SAT and MCAT splits, and merged AP topics).
 *
 * READ ONLY: it never writes. Prints counts by topic, with the topics that
 * stand in for it. No student, teacher or class names.
 *
 * The site already judges these by their live topics (src/lib/topic-credit.ts)
 * and completes the ones already cleared when the student or teacher opens
 * their list, so this is a size check, not a to-do list.
 *
 *   npx tsx scripts/report-retired-assignments.ts          # local
 *   PROD=1 npx tsx scripts/report-retired-assignments.ts   # production
 */
import { config } from 'dotenv'
config({ path: process.env.PROD ? '.env' : '.env.local', override: true })
// src/lib/load-env.ts would put .env.local back over it otherwise.
if (process.env.PROD) (process.env as Record<string, string>).NODE_ENV = 'production'

async function main() {
  const { prisma } = await import('../src/lib/prisma')
  const { assignmentTopics } = await import('../src/lib/assignment-autocomplete')
  const { retiredTopicSuccessors } = await import('../src/lib/topic-credit')
  const host = new URL(process.env.DATABASE_URL!).host
  if (!!process.env.PROD !== host.endsWith('neon.tech')) throw new Error(`unexpected database host for PROD=${process.env.PROD ?? ''}`)

  const assignments = await prisma.assignment.findMany({
    where: { isActive: true, type: { in: ['INTERACTIVE_LESSON', 'QUIZ'] }, classroom: { isActive: true, isDemo: false } },
    select: { topicSlug: true, topicSlugs: true, submissions: { select: { status: true } } },
  })
  const byTopic = new Map<string, { assignments: number; open: number; completed: number }>()
  let affected = 0
  for (const a of assignments) {
    const retired = assignmentTopics(a).filter((s) => retiredTopicSuccessors(s).length > 0)
    if (retired.length === 0) continue
    affected++
    const completed = a.submissions.filter((s) => s.status === 'COMPLETED').length
    for (const slug of retired) {
      const row = byTopic.get(slug) ?? { assignments: 0, open: 0, completed: 0 }
      row.assignments++
      row.completed += completed
      row.open += a.submissions.length - completed
      byTopic.set(slug, row)
    }
  }
  console.log(`${affected} of ${assignments.length} active lesson and quiz assignments name a retired topic`)
  for (const [slug, r] of [...byTopic].sort((x, y) => y[1].open - x[1].open)) {
    console.log(`${slug}: ${r.assignments} assignment(s), ${r.open} submissions open, ${r.completed} completed -> ${retiredTopicSuccessors(slug).join(', ')}`)
  }
  await prisma.$disconnect()
}
main().catch((e) => { console.error(e); process.exit(1) })
