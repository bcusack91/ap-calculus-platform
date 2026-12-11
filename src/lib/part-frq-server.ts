import { prisma } from '@/lib/prisma'
import { choosePartPassage, passageIdOfAttempt, type PartItemChoice } from '@/lib/part-passage'
import { frqsForTopic } from '@/lib/part-frq'
import type { PartFrq } from '@/data/ap-physics-2-frq/part-frqs'

/** A student's scored free-response sittings for this topic: one earned flag per rubric line. */
export async function partFrqAttempts(userId: string, topicSlug: string) {
  const rows = await prisma.questionActivity.findMany({
    where: { userId, topicSlug, attemptKind: 'part-frq' },
    select: { attemptId: true, itemIndex: true, correct: true, answeredAt: true },
    orderBy: { answeredAt: 'asc' },
  })
  const byAttempt = new Map<string, { passageId: string; attemptId: string; at: Date; earned: boolean[] }>()
  for (const r of rows) {
    if (!r.attemptId || r.itemIndex == null) continue
    let a = byAttempt.get(r.attemptId)
    if (!a) byAttempt.set(r.attemptId, (a = { passageId: passageIdOfAttempt(r.attemptId), attemptId: r.attemptId, at: r.answeredAt, earned: [] }))
    a.earned[r.itemIndex] = r.correct > 0
  }
  return [...byAttempt.values()]
}

/** Which free-response question this student gets for the topic right now, plus their past sittings. */
export async function loadPartFrq(userId: string, topicSlug: string): Promise<{ choice: PartItemChoice<PartFrq>; attempts: Awaited<ReturnType<typeof partFrqAttempts>> }> {
  const frqs = frqsForTopic(topicSlug)
  if (!frqs.length) return { choice: { state: 'none' }, attempts: [] }
  const [passes, attempts] = await Promise.all([
    prisma.exitQuizAttempt.findMany({ where: { userId, topicSlug, passed: true }, select: { completedAt: true } }),
    partFrqAttempts(userId, topicSlug),
  ])
  return { choice: choosePartPassage(frqs, passes.map((p) => p.completedAt), attempts), attempts }
}
