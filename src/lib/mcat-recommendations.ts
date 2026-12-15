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
import { carsCooldownSlugs, pickReviewTopic, type ReviewTopic } from '@/lib/mcat-plan-evidence'
import { matchSubtopic } from '@/data/mcat-practice/subtopic-map'

/**
 * Recommended lessons for a just-finished MCAT diagnostic, scored the same way
 * the browser does (scoreMCATDiagnostic) but with each missed science
 * question voting for its EXACT topic from the tag file, instead of the
 * keyword matcher that placed only about 2 in 3 questions. Science topics
 * the student had already cleared get no votes. CARS, figure-reading and
 * feedback-loop items keep the keyword matcher unchanged: CARS is skill
 * practice, and its finer topics share the two parent CARS lessons.
 *
 * CARS cooldown (plan rules v2, src/lib/mcat-plan-evidence.ts): a CARS lesson
 * recommended by either of the student's previous two MCAT diagnostics is not
 * recommended again; the next-best topic takes the slot. The cooldown list is
 * returned so the submit route can store it for the plan's backfill.
 *
 * Review topic (plan rules v2): the cleared topic the student did worst on in
 * this diagnostic, offered as an optional sixth item. CARS questions map to
 * their CARS lesson with the same keyword matcher the scorer uses.
 */
export async function recommendedTopicsFromTags(
  userId: string,
  questions: MCATDiagnosticQuestion[],
  answers: (number | null)[],
  at: Date,
) {
  const [h, previous] = await Promise.all([
    clearingHistory([userId]).then((m) => m.get(userId)!),
    prisma.diagnosticTest.findMany({
      where: { userId, category: { startsWith: 'mcat-full-diagnostic' }, createdAt: { lt: at } },
      orderBy: { createdAt: 'desc' },
      take: 2,
      select: { results: true },
    }),
  ])
  const carsCooldown = carsCooldownSlugs(previous.map((d) => d.results))
  const onCooldown = new Set(carsCooldown)
  const studied = studiedTopicsAt(h.attempts, at, h.mastered)
  // Each question's lesson: the tag file for science, the keyword matcher for CARS.
  const lessonOf = questions.map((q) =>
    q.domain === 'cars'
      ? matchSubtopic(q.domain, q.question, q.options, [q.explanation, q.skill, q.discipline].filter(Boolean).join(' '))?.slug ?? null
      : diagnosticQuestionTopic(q))
  const slugs = [...new Set(lessonOf.filter((s): s is string => !!s))]
  const titles = new Map(
    (await prisma.topic.findMany({ where: { slug: { in: slugs } }, select: { slug: true, title: true } })).map((t) => [t.slug, t.title]),
  )
  const record: Record<number, number> = {}
  answers.forEach((a, i) => {
    if (typeof a === 'number') record[i] = a
  })
  const { recommendedTopics } = scoreMCATDiagnostic(questions, record, {
    topicOf: (q) => {
      if (isSkillQuestion(q)) return undefined
      const slug = diagnosticQuestionTopic(q)
      return slug && !studied.has(slug) ? { slug, name: titles.get(slug) ?? slug } : null
    },
    exclude: (slug) => onCooldown.has(slug),
  })
  const picked = pickReviewTopic(
    lessonOf.map((slug, i) => ({ slug, correct: typeof answers[i] === 'number' && answers[i] === questions[i].correctAnswer })),
    studied,
    (slug) => onCooldown.has(slug),
  )
  const reviewTopic: ReviewTopic | null = picked ? { ...picked, name: titles.get(picked.slug) ?? picked.slug } : null
  return { recommendedTopics, carsCooldown, reviewTopic }
}
