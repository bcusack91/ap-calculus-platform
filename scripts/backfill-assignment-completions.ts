/**
 * Completes lesson and quiz assignments that students finished while the
 * automatic completion write was broken (Jul to Dec 2026; see upsertSubmission
 * in src/lib/assignment-autocomplete.ts).
 *
 * For every submission that isn't completed, it replays the student's exit
 * quizzes taken SINCE the assignment was created through the same rules the
 * live code uses: one topic = best score against the required score; several
 * topics = the share cleared, complete when all are. A perfect entrance quiz
 * taken since then counts as 100%. Teacher-graded rows are
 * never touched. Safe to run again.
 *
 *   npx tsx scripts/backfill-assignment-completions.ts              # local, dry run
 *   PROD=1 npx tsx scripts/backfill-assignment-completions.ts       # prod, dry run
 *   PROD=1 APPLY=1 npx tsx scripts/backfill-assignment-completions.ts
 *   UNTIL=<ISO time> ignores quizzes taken after it
 *   TITLE=<assignment title> limits it to that assignment
 */
import { config } from 'dotenv'
config({ path: process.env.PROD ? '.env' : '.env.local', override: true })
// src/lib/load-env.ts would put .env.local back over it otherwise.
if (process.env.PROD) (process.env as Record<string, string>).NODE_ENV = 'production'

async function main() {
  const { prisma } = await import('../src/lib/prisma')
  const { assignmentTopics, clearedTopics } = await import('../src/lib/assignment-autocomplete')
  const { isEntranceMastery } = await import('../src/lib/flashcard-unlock')
  const host = new URL(process.env.DATABASE_URL!).host
  if (!!process.env.PROD !== host.endsWith('neon.tech')) throw new Error(`unexpected database host for PROD=${process.env.PROD ?? ''}`)
  const apply = process.env.APPLY === '1'
  const until = process.env.UNTIL ? new Date(process.env.UNTIL) : null
  const rows = await prisma.assignmentSubmission.findMany({
    where: { status: { not: 'COMPLETED' }, gradedManually: false, assignment: { isActive: true, type: { in: ['INTERACTIVE_LESSON', 'QUIZ'] }, ...(process.env.TITLE ? { title: process.env.TITLE } : {}) } },
    include: { assignment: true, student: { select: { name: true } } },
    orderBy: { createdAt: 'asc' },
  })
  let done = 0, partial = 0
  for (const r of rows) {
    const a = r.assignment
    const topics = assignmentTopics(a)
    const quizzes = await prisma.exitQuizAttempt.findMany({
      where: { userId: r.studentId, topicSlug: { in: topics }, startedAt: { gte: a.createdAt, ...(until ? { lte: until } : {}) }, totalQuestions: { gt: 0 } },
      orderBy: { startedAt: 'asc' },
      select: { topicSlug: true, score: true, totalQuestions: true, startedAt: true },
    })
    // Tested out of a topic with an entrance quiz answered since the assignment was made.
    const entrances = await prisma.questionActivity.groupBy({
      by: ['topicSlug'],
      where: { userId: r.studentId, source: 'ENTRANCE', topicSlug: { in: topics }, answeredAt: { gte: a.createdAt, ...(until ? { lte: until } : {}) } },
      _max: { answeredAt: true },
    })
    const aced: { topicSlug: string; at: Date }[] = []
    for (const e of entrances) {
      const p = await prisma.topicProgress.findFirst({ where: { userId: r.studentId, topic: { slug: e.topicSlug } }, select: { masteryLevel: true, masteredParts: true } })
      if (p && isEntranceMastery({ topicSlug: e.topicSlug, ...p })) aced.push({ topicSlug: e.topicSlug, at: e._max.answeredAt! })
    }
    const times = [...quizzes.map((q) => q.startedAt), ...aced.map((e) => e.at)].sort((x, y) => x.getTime() - y.getTime())
    if (times.length === 0) continue
    let score: number, completes: boolean, at: Date
    if (topics.length > 1) {
      const cleared = await clearedTopics(r.studentId, topics, a.requiredScore ?? 0.8)
      score = cleared.size / topics.length
      completes = cleared.size === topics.length
      at = times[times.length - 1]
    } else {
      const passing = quizzes.find((q) => a.requiredScore == null || q.score / q.totalQuestions >= a.requiredScore)
      score = aced.length ? 1 : Math.max(...quizzes.map((q) => q.score / q.totalQuestions))
      completes = !!passing || aced.length > 0
      at = passing?.startedAt ?? aced[0]?.at ?? times[times.length - 1]
    }
    if (completes) done++
    else partial++
    console.log(`${completes ? 'COMPLETE' : 'score only'}  ${(r.student.name ?? '?').split(' ')[0]}  "${a.title}"  ${Math.round(score * 100)}%  ${at.toISOString()}`)
    if (apply) {
      await prisma.assignmentSubmission.updateMany({
        where: { id: r.id, status: { not: 'COMPLETED' }, gradedManually: false },
        data: {
          score: Math.max(r.score ?? 0, score),
          attempts: Math.max(r.attempts, times.length),
          startedAt: r.startedAt ?? times[0],
          ...(completes ? { status: 'COMPLETED' as const, completedAt: at } : { status: 'IN_PROGRESS' as const }),
        },
      })
    }
  }
  console.log(`${rows.length} open submissions checked: ${done} to complete, ${partial} to score${apply ? ' (WRITTEN)' : ' (dry run, nothing written)'}`)
  await prisma.$disconnect()
}
main().catch((e) => { console.error(e); process.exit(1) })
