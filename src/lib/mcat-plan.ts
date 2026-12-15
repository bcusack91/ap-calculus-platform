import { prisma } from '@/lib/prisma'
import { hasInteractiveLesson } from '@/data/interactive-lessons/registry'
import { hasExitQuiz } from '@/data/exit-quizzes'
import { isEntranceMastery } from '@/lib/flashcard-unlock'
import { TOPIC_CLEAR_PERCENT } from '@/lib/mastery'
import { MCAT_SPLIT_TITLES, MCAT_SPLIT_TOPICS, isSplitMcatTopic, mcatCreditSlugs, mcatSuccessorSlug } from '@/lib/mcat-topic-split'
import { topicFlashcardReviewHref } from '@/lib/flashcard-links'
import { unitTestStatusFor, type McatUnitTestStatus } from '@/lib/mcat-unit-test-server'
import {
  planCandidateUniverse,
  selectPlanTopics,
  type PlanDomainResult,
} from '@/data/mcat-practice/diagnostic-generator'
import {
  isShownCompetent,
  storedCooldownSlugs,
  storedReviewTopic,
  topicRecords,
  usesPlanRulesV2,
  weakTopicSlugs,
  type ReviewTopic,
  type TopicRecord,
} from '@/lib/mcat-plan-evidence'

type RecommendedTopic = {
  slug: string
  name: string
  priority: 'high' | 'medium' | 'low'
}

/**
 * Domain results as persisted by the diagnostic submit. They are the seed for
 * the replacement-candidate pool when a cycle's recommendations were already
 * cleared in an earlier cycle (see selectPlanTopics).
 */
function parseDomainResults(results: unknown): PlanDomainResult[] {
  if (!results || typeof results !== 'object') return []
  const raw = (results as { domains?: unknown }).domains
  if (!Array.isArray(raw)) return []
  return raw
    .map((domain): PlanDomainResult | null => {
      if (!domain || typeof domain !== 'object') return null
      const typed = domain as { domainId?: unknown; domainName?: unknown; level?: unknown }
      if (typeof typed.domainId !== 'string' || !typed.domainId) return null
      const level = typed.level
      if (level !== 'weak' && level !== 'moderate' && level !== 'strong') return null
      return {
        domainId: typed.domainId,
        domainName: typeof typed.domainName === 'string' ? typed.domainName : typed.domainId,
        level,
      }
    })
    .filter((domain): domain is PlanDomainResult => domain !== null)
}

function parseRecommendedTopics(results: unknown): RecommendedTopic[] {
  if (!results || typeof results !== 'object') return []

  const recommendedRaw = (results as { recommendedTopics?: unknown }).recommendedTopics
  if (!Array.isArray(recommendedRaw)) return []

  return recommendedRaw
    .map((topic): RecommendedTopic | null => {
      if (!topic || typeof topic !== 'object') return null
      const typedTopic = topic as {
        slug?: unknown
        name?: unknown
        priority?: unknown
      }
      const storedSlug = typeof typedTopic.slug === 'string' ? typedTopic.slug : ''
      // A recommendation of a since-split topic points at its first lesson.
      const slug = mcatSuccessorSlug(storedSlug)
      const name = slug !== storedSlug
        ? MCAT_SPLIT_TITLES[slug] ?? slug
        : typeof typedTopic.name === 'string' ? typedTopic.name : slug
      const priority: 'high' | 'medium' | 'low' = typedTopic.priority === 'high' || typedTopic.priority === 'low'
        ? typedTopic.priority
        : 'medium'

      if (!slug) return null

      return {
        slug,
        name,
        priority,
      }
    })
    .filter((topic): topic is RecommendedTopic => topic !== null)
}

function priorityValue(priority: RecommendedTopic['priority']): number {
  if (priority === 'high') return 0
  if (priority === 'medium') return 1
  return 2
}

export interface McatPlanStatus {
  hasDiagnostic: boolean
  diagnosticId?: string
  diagnosticCreatedAt?: Date
  canRetakeDiagnostic: boolean
  gateWaived?: boolean
  requiredScorePercent: number
  recommendedTopics: (RecommendedTopic & { isSatisfied: boolean; [key: string]: unknown })[]
  pendingTopics: (RecommendedTopic & { isSatisfied: boolean; [key: string]: unknown })[]
  unitTest: McatUnitTestStatus | null
  summary?: { totalRecommended: number; completed: number; pending: number }
  /**
   * Plan rules v2: an optional sixth item, a topic cleared before this
   * diagnostic that the student did poorly on again. Never in
   * recommendedTopics/pendingTopics/summary, so it never blocks the unit
   * test or the next diagnostic. Done once its exit quiz is passed again
   * after the diagnostic.
   */
  reviewTopic?: McatReviewTopicStatus | null
}

export type McatReviewTopicStatus = ReviewTopic & {
  optional: true
  topicPath: string
  lessonPath: string | null
  flashcardCount: number
  flashcardsPath: string
  exitQuizPath: string | null
  /** Best exit-quiz score since this diagnostic, if any. */
  bestExitSincePercent: number | null
  isSatisfied: boolean
}

/**
 * The student's current MCAT study cycle: the latest diagnostic's plan (with
 * pre-cleared topics swapped for real work), each topic's done/pending state,
 * the cycle's unit test, and whether the next diagnostic is open.
 *
 * Shared by /api/mcat-diagnostic/plan-status and the unit-test API, so the
 * unit test is always built from exactly the topics the student was shown.
 */
export async function buildMcatPlanStatus(userId: string): Promise<McatPlanStatus> {
  const [latestDiagnostic, userRow] = await Promise.all([
    prisma.diagnosticTest.findFirst({
      where: {
        userId: userId,
        category: 'mcat-full-diagnostic',
      },
      orderBy: {
        createdAt: 'desc',
      },
      select: {
        id: true,
        createdAt: true,
        results: true,
      },
    }),
    prisma.user.findUnique({
      where: { id: userId },
      select: { diagnosticGateWaivedAt: true },
    }),
  ])

  if (!latestDiagnostic) {
    return {
      hasDiagnostic: false,
      canRetakeDiagnostic: true,
      requiredScorePercent: TOPIC_CLEAR_PERCENT,
      recommendedTopics: [],
      pendingTopics: [],
      unitTest: null,
    }
  }

  const dedupedRecommendedMap = new Map<string, RecommendedTopic>()
  parseRecommendedTopics(latestDiagnostic.results).forEach((topic) => {
    const existing = dedupedRecommendedMap.get(topic.slug)
    if (!existing || priorityValue(topic.priority) < priorityValue(existing.priority)) {
      dedupedRecommendedMap.set(topic.slug, topic)
    }
  })

  const storedRecommendations = Array.from(dedupedRecommendedMap.values()).sort(
    (a, b) => priorityValue(a.priority) - priorityValue(b.priority)
  )

  if (storedRecommendations.length === 0) {
    return {
      hasDiagnostic: true,
      diagnosticId: latestDiagnostic.id,
      diagnosticCreatedAt: latestDiagnostic.createdAt,
      canRetakeDiagnostic: true,
      requiredScorePercent: TOPIC_CLEAR_PERCENT,
      recommendedTopics: [],
      pendingTopics: [],
      unitTest: null,
    }
  }

  // Candidate universe: this cycle's stored recommendations PLUS replacement
  // topics for any of them the student already cleared in an earlier cycle.
  const domainResults = parseDomainResults(latestDiagnostic.results)

  // Plan rules v2 (src/lib/mcat-plan-evidence.ts): only for diagnostics saved
  // with planRules 2, so plans from earlier diagnostics stay exactly as shown.
  // Swapped-out slots go first to topics the student keeps missing on their
  // diagnostics; topics they always got right and CARS lessons on cooldown are
  // never used as substitutes.
  let records = new Map<string, TopicRecord>()
  let weakSlugs: string[] = []
  let cooldown = new Set<string>()
  let review: ReviewTopic | null = null
  if (usesPlanRulesV2(latestDiagnostic.results)) {
    review = storedReviewTopic(latestDiagnostic.results)
    const history = await prisma.diagnosticTest.findMany({
      where: { userId, category: { startsWith: 'mcat-full-diagnostic' }, createdAt: { lte: latestDiagnostic.createdAt } },
      select: { createdAt: true, results: true },
    })
    records = topicRecords(history)
    weakSlugs = weakTopicSlugs(records)
    cooldown = new Set(storedCooldownSlugs(latestDiagnostic.results))
  }

  // Must cover every slug selectPlanTopics could return, so a substituted
  // topic is looked up properly instead of tripping the missing-Topic valve.
  const candidateSlugs = [
    ...planCandidateUniverse({
      recommended: storedRecommendations,
      domains: domainResults,
      weak: weakSlugs,
    }),
    ...(review ? [review.slug] : []),
  ]

  const topics = await prisma.topic.findMany({
    where: {
      slug: { in: candidateSlugs },
    },
    select: {
      id: true,
      slug: true,
      title: true,
      _count: { select: { flashcards: true } },
    },
  })

  const topicIdToSlug = new Map(topics.map((topic) => [topic.id, topic.slug]))
  const slugToTopicId = new Map(topics.map((topic) => [topic.slug, topic.id]))
  const flashcardCountBySlug = new Map(topics.map((topic) => [topic.slug, topic._count.flashcards]))

  const [progressRows, exitAttempts] = await Promise.all([
    prisma.topicProgress.findMany({
      where: {
        userId: userId,
        topicId: { in: topics.map((topic) => topic.id) },
      },
      select: {
        topicId: true,
        masteryLevel: true,
        masteredParts: true,
        completedAt: true,
      },
    }),
    prisma.exitQuizAttempt.findMany({
      where: {
        userId: userId,
        topicSlug: { in: candidateSlugs.flatMap(mcatCreditSlugs) },
      },
      orderBy: { completedAt: 'desc' },
      select: {
        topicSlug: true,
        score: true,
        totalQuestions: true,
        completedAt: true,
      },
    }),
  ])

  const progressBySlug = new Map<string, (typeof progressRows)[number]>()
  progressRows.forEach((row) => {
    const slug = topicIdToSlug.get(row.topicId)
    if (!slug) return
    progressBySlug.set(slug, row)
  })

  const bestExitBySlug = new Map<string, { scorePercent: number; score: number; totalQuestions: number; completedAt: Date }>()
  // First time the topic was PASSED, for "was this already cleared before
  // this diagnostic?" — passing attempts are immutable, so this timestamp is
  // stable across requests (TopicProgress.completedAt is re-stamped on every
  // save and can only ever drift later, which errs toward keeping a topic in
  // the plan rather than swapping it out).
  const firstPassAtBySlug = new Map<string, Date>()
  // Review topic: best exit-quiz score taken AFTER this diagnostic.
  const bestSinceDiagnosticBySlug = new Map<string, number>()
  const requiredScorePercent = TOPIC_CLEAR_PERCENT
  exitAttempts.forEach((attempt) => {
    if (!attempt.totalQuestions || attempt.totalQuestions <= 0) return
    const scorePercent = Math.round((attempt.score / attempt.totalQuestions) * 100)
    // An attempt on a retired, since-split slug counts for each successor.
    const creditedSlugs = isSplitMcatTopic(attempt.topicSlug)
      ? MCAT_SPLIT_TOPICS[attempt.topicSlug]
      : [attempt.topicSlug]
    for (const slug of creditedSlugs) {
      const existing = bestExitBySlug.get(slug)
      if (!existing || scorePercent > existing.scorePercent) {
        bestExitBySlug.set(slug, {
          scorePercent,
          score: attempt.score,
          totalQuestions: attempt.totalQuestions,
          completedAt: attempt.completedAt,
        })
      }
      if (attempt.completedAt.getTime() > latestDiagnostic.createdAt.getTime()) {
        bestSinceDiagnosticBySlug.set(slug, Math.max(bestSinceDiagnosticBySlug.get(slug) ?? 0, scorePercent))
      }
      if (scorePercent >= requiredScorePercent) {
        const firstPass = firstPassAtBySlug.get(slug)
        if (!firstPass || attempt.completedAt.getTime() < firstPass.getTime()) {
          firstPassAtBySlug.set(slug, attempt.completedAt)
        }
      }
    }
  })

  // Entrance-quiz test-out (NOT plain lesson completion — see
  // isEntranceMastery): the one way to clear a topic without its exit quiz.
  const entranceMasteredSlug = (slug: string) => {
    const progress = progressBySlug.get(slug)
    if (!progress) return false
    return isEntranceMastery({
      topicSlug: slug,
      masteryLevel: progress.masteryLevel,
      masteredParts: progress.masteredParts,
    })
  }
  // Topics with no exit quiz mapped at all can never produce an attempt, so
  // finishing their lesson has to clear them or the retake gate deadlocks
  // (same exemption as the flashcard unlock rule).
  const quizlessLessonDone = (slug: string) =>
    !hasExitQuiz(slug) && (progressBySlug.get(slug)?.masteryLevel ?? 0) >= 1

  const diagnosticTakenAt = latestDiagnostic.createdAt.getTime()
  const clearedBeforeThisDiagnostic = (slug: string) => {
    const firstPass = firstPassAtBySlug.get(slug)
    if (firstPass && firstPass.getTime() <= diagnosticTakenAt) return true
    const completedAt = progressBySlug.get(slug)?.completedAt
    if (!completedAt || completedAt.getTime() > diagnosticTakenAt) return false
    return entranceMasteredSlug(slug) || quizlessLessonDone(slug)
  }

  // Swap out recommendations the student had already cleared going into this
  // diagnostic; backfill with real, uncleared work so the cycle can't be
  // satisfied on arrival.
  const recommendedTopics = selectPlanTopics({
    recommended: storedRecommendations,
    domains: domainResults,
    isStale: clearedBeforeThisDiagnostic,
    // Keep the cycle's plan the size the scorer chose (it caps at 5) — swap
    // pre-cleared slots for real work rather than padding a small plan out.
    limit: Math.min(5, storedRecommendations.length),
    // v2 only (both empty otherwise). Weak topics without a Topic row are
    // skipped so a substitute can never trip the missing-Topic valve.
    weak: weakSlugs.flatMap((slug) => {
      const topic = topics.find((t) => t.slug === slug)
      const r = records.get(slug)!
      return topic ? [{ slug, name: topic.title, priority: r.missed - r.correct >= 2 ? 'high' as const : 'medium' as const }] : []
    }),
    avoid: (slug) => cooldown.has(slug) || isShownCompetent(records.get(slug)),
  }) as RecommendedTopic[]

  const recommendedWithStatus = recommendedTopics.map((topic) => {
    const masteryLevel = progressBySlug.get(topic.slug)?.masteryLevel ?? 0
    const bestExit = bestExitBySlug.get(topic.slug)
    // Historically "entranceSatisfied" meant masteryLevel >= 1, which any
    // finished lesson reaches — that was the hole that let a student clear
    // the gate with the exit quiz still unsubmitted.
    const entranceSatisfied = entranceMasteredSlug(topic.slug)
    const exitSatisfied = (bestExit?.scorePercent ?? 0) >= requiredScorePercent
    const lessonSatisfiedWithoutQuiz = quizlessLessonDone(topic.slug)
    const topicFound = slugToTopicId.has(topic.slug)

    // Safety valve: if a recommended slug no longer resolves to a Topic row
    // (subtopic-map drift, renamed slug, …), the student has NO page to study
    // and NO progress row to earn — the requirement could never be cleared
    // and the retake gate would deadlock forever. Treat it as satisfied and
    // log so the drift gets fixed.
    if (!topicFound) {
      console.warn(
        `[mcat plan-status] recommended topic slug "${topic.slug}" has no Topic row — ` +
        'treating its remediation requirement as satisfied so the retake gate cannot deadlock. ' +
        'Check src/data/mcat-practice/subtopic-map.ts against the Topic table.'
      )
    }
    const isSatisfied =
      entranceSatisfied || exitSatisfied || lessonSatisfiedWithoutQuiz || !topicFound

    // What actually exists for this topic, so the client can offer direct,
    // real actions instead of a bare topic link (most MCAT subtopic pages
    // have no written lesson — the interactive lesson / flashcards / exit
    // quiz are the study surfaces that exist).
    const hasLesson = hasInteractiveLesson(topic.slug)
    const topicHasExitQuiz = hasExitQuiz(topic.slug)

    return {
      ...topic,
      topicPath: `/topics/${topic.slug}`,
      topicFound,
      hasLesson,
      lessonPath: hasLesson ? `/topics/${topic.slug}/interactive` : null,
      flashcardCount: flashcardCountBySlug.get(topic.slug) ?? 0,
      flashcardsPath: topicFlashcardReviewHref(topic.slug),
      hasExitQuiz: topicHasExitQuiz,
      exitQuizPath: topicHasExitQuiz ? `/topics/${topic.slug}/interactive?exitQuiz=1` : null,
      // The exit quiz is the requirement unless the student tested out of the
      // whole lesson on the entrance quiz. Finishing the lesson does NOT
      // clear it — clients should say so.
      exitQuizRequired: topicHasExitQuiz && !entranceSatisfied,
      masteryLevel,
      entranceSatisfied,
      bestExitScorePercent: bestExit?.scorePercent ?? null,
      bestExitScore: bestExit ? `${bestExit.score}/${bestExit.totalQuestions}` : null,
      bestExitCompletedAt: bestExit?.completedAt ?? null,
      exitSatisfied,
      isSatisfied,
    }
  })

  const pendingTopics = recommendedWithStatus.filter((topic) => !topic.isSatisfied)

  // Teacher retake-gate override ("Allow retake now"), ONE-SHOT: the waiver
  // opens the gate only while User.diagnosticGateWaivedAt is NEWER than the
  // most recent diagnostic attempt. Taking the retake consumes it naturally —
  // the new attempt's createdAt is then newer than the waiver, so the gate
  // is governed by pending topics again with no cleanup needed.
  const gateWaived =
    userRow?.diagnosticGateWaivedAt != null &&
    userRow.diagnosticGateWaivedAt.getTime() > latestDiagnostic.createdAt.getTime()

  // The cycle ends with the customized unit test (mcat-unit-test.ts): every
  // plan topic cleared AND the unit test passed opens the next diagnostic.
  const topicsCleared = pendingTopics.length === 0
  const unitTest = await unitTestStatusFor(userId, latestDiagnostic.id, topicsCleared)

  // Optional review item (v2). Skipped when its Topic row is missing or it is
  // somehow also a plan topic; it never feeds the gate.
  let reviewTopic: McatReviewTopicStatus | null = null
  if (review && slugToTopicId.has(review.slug) && !recommendedTopics.some((t) => t.slug === review.slug)) {
    const hasLesson = hasInteractiveLesson(review.slug)
    const bestSince = bestSinceDiagnosticBySlug.get(review.slug) ?? null
    reviewTopic = {
      ...review,
      optional: true,
      topicPath: `/topics/${review.slug}`,
      lessonPath: hasLesson ? `/topics/${review.slug}/interactive` : null,
      flashcardCount: flashcardCountBySlug.get(review.slug) ?? 0,
      flashcardsPath: topicFlashcardReviewHref(review.slug),
      exitQuizPath: hasExitQuiz(review.slug) ? `/topics/${review.slug}/interactive?exitQuiz=1` : null,
      bestExitSincePercent: bestSince,
      isSatisfied: (bestSince ?? 0) >= requiredScorePercent,
    }
  }

  return {
    hasDiagnostic: true,
    diagnosticId: latestDiagnostic.id,
    diagnosticCreatedAt: latestDiagnostic.createdAt,
    reviewTopic,
    canRetakeDiagnostic: (topicsCleared && unitTest.passed) || gateWaived,
    gateWaived,
    requiredScorePercent,
    recommendedTopics: recommendedWithStatus,
    pendingTopics,
    unitTest,
    summary: {
      totalRecommended: recommendedWithStatus.length,
      completed: recommendedWithStatus.length - pendingTopics.length,
      pending: pendingTopics.length,
    },
  }
}
