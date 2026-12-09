/**
 * Server-side re-scoring of an MCAT diagnostic's recommended lessons with the
 * exact per-question topic tags (src/data/mcat-practice/diagnostic-topic-tags.json).
 * Kept apart from mcat-studied-split-server.ts so routes that only need the
 * split do not load the diagnostic generator and its question banks.
 */
import { prisma } from '@/lib/prisma'
import { diagnosticQuestionTopic, isSkillQuestion, studiedTopicsAt } from '@/lib/mcat-studied-split'
import { clearingHistory } from '@/lib/mcat-studied-split-server'
import { scoreMCATDiagnostic, type MCATDiagnosticQuestion } from '@/data/mcat-practice/diagnostic-generator'

/**
 * Recommended lessons for a just-finished MCAT diagnostic, scored the same way
 * the browser does (scoreMCATDiagnostic) but with each missed science
 * question voting for its EXACT topic from the tag file, instead of the
 * keyword matcher that placed only about 2 in 3 questions. Science topics
 * the student had already cleared get no votes. CARS, figure-reading and
 * feedback-loop items keep the keyword matcher unchanged: CARS is skill
 * practice, and its finer topics share the two parent CARS lessons.
 */
export async function recommendedTopicsFromTags(
  userId: string,
  questions: MCATDiagnosticQuestion[],
  answers: (number | null)[],
  at: Date,
) {
  const h = (await clearingHistory([userId])).get(userId)!
  const studied = studiedTopicsAt(h.attempts, at, h.mastered)
  const slugs = [...new Set(questions.map((q) => diagnosticQuestionTopic(q)).filter((s): s is string => !!s))]
  const titles = new Map(
    (await prisma.topic.findMany({ where: { slug: { in: slugs } }, select: { slug: true, title: true } })).map((t) => [t.slug, t.title]),
  )
  const record: Record<number, number> = {}
  answers.forEach((a, i) => {
    if (typeof a === 'number') record[i] = a
  })
  return scoreMCATDiagnostic(questions, record, {
    topicOf: (q) => {
      if (isSkillQuestion(q)) return undefined
      const slug = diagnosticQuestionTopic(q)
      return slug && !studied.has(slug) ? { slug, name: titles.get(slug) ?? slug } : null
    },
  }).recommendedTopics
}
