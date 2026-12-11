import { prisma } from '@/lib/prisma'
import { choosePartPassage, passageIdOfAttempt, passagesForTopic, type PartPassageChoice } from '@/lib/part-passage'

/** A student's finished sittings of this topic's passages, with the option picked per question. */
export async function partPassageAttempts(userId: string, topicSlug: string) {
  const rows = await prisma.questionActivity.findMany({
    where: { userId, topicSlug, attemptKind: 'part-passage' },
    select: { attemptId: true, itemIndex: true, chosenIndex: true, answeredAt: true },
    orderBy: { answeredAt: 'asc' },
  })
  const byAttempt = new Map<string, { passageId: string; attemptId: string; at: Date; answers: (number | null)[] }>()
  for (const r of rows) {
    if (!r.attemptId || r.itemIndex == null) continue
    let a = byAttempt.get(r.attemptId)
    if (!a) byAttempt.set(r.attemptId, (a = { passageId: passageIdOfAttempt(r.attemptId), attemptId: r.attemptId, at: r.answeredAt, answers: [] }))
    a.answers[r.itemIndex] = r.chosenIndex
  }
  return [...byAttempt.values()]
}

/** Which passage this student gets for the topic right now, plus their past sittings. */
export async function loadPartPassage(userId: string, topicSlug: string): Promise<{ choice: PartPassageChoice; attempts: Awaited<ReturnType<typeof partPassageAttempts>> }> {
  const passages = passagesForTopic(topicSlug)
  if (!passages.length) return { choice: { state: 'none' }, attempts: [] }
  const [passes, attempts] = await Promise.all([
    prisma.exitQuizAttempt.findMany({ where: { userId, topicSlug, passed: true }, select: { completedAt: true } }),
    partPassageAttempts(userId, topicSlug),
  ])
  return { choice: choosePartPassage(passages, passes.map((p) => p.completedAt), attempts), attempts }
}
