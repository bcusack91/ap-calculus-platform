import { prisma } from '@/lib/prisma'
import { isEntranceMastery } from '@/lib/flashcard-unlock'
import { hasExitQuiz } from '@/data/exit-quizzes'
import { TOPIC_CLEAR_PERCENT } from '@/lib/mastery'
import { UNIT_TEST_COURSES, isUnitTestCourse } from '@/lib/unit-test-courses'
import { unitTestStatusFor, type McatUnitTestStatus } from '@/lib/mcat-unit-test-server'
import { classPlanCourse } from '@/lib/class-plan-config'
import { AP_CANONICAL_TOPIC_NAMES, canonicalApTopicSlug } from '@/lib/ap-topic-canonical'
import { apTrackPlacement, isApTrackCourse, orderTopicsForTrack, type ApTrackPlacement } from '@/lib/ap-track'
import { apTrackOverrideFor } from '@/lib/ap-track-server'
import { ACT_REBUILD_LIVE } from '@/lib/act-rebuild-topics'
import { actLanes, actPlanCreditSlugs, expandActRecommendations, parseActLane, type ActLane } from '@/lib/act-plan-rebuild'

type RecommendedTopic = {
  slug: string
  name: string
  priority: 'high' | 'medium'
  domainId?: string
}

function parseRecommendedTopics(results: unknown): RecommendedTopic[] {
  if (!results || typeof results !== 'object') return []
  const recommendedRaw = (results as { recommendedTopics?: unknown }).recommendedTopics
  if (!Array.isArray(recommendedRaw)) return []
  return recommendedRaw
    .map((topic): RecommendedTopic | null => {
      if (!topic || typeof topic !== 'object') return null
      const t = topic as { slug?: unknown; name?: unknown; priority?: unknown; domainId?: unknown }
      const slug = typeof t.slug === 'string' ? t.slug : ''
      const name = typeof t.name === 'string' ? t.name : slug
      const priority: 'high' | 'medium' = t.priority === 'high' ? 'high' : 'medium'
      if (!slug) return null
      return { slug, name, priority, domainId: typeof t.domainId === 'string' ? t.domainId : undefined }
    })
    .filter((t): t is RecommendedTopic => t !== null)
}

function priorityValue(p: 'high' | 'medium'): number {
  return p === 'high' ? 0 : 1
}

export interface GenericPlanStatus {
  hasDiagnostic: boolean
  diagnosticId?: string
  diagnosticCreatedAt?: Date
  canRetakeDiagnostic: boolean
  requiredScorePercent: number
  recommendedTopics: (RecommendedTopic & { isSatisfied: boolean; [key: string]: unknown })[]
  pendingTopics: (RecommendedTopic & { isSatisfied: boolean; [key: string]: unknown })[]
  unitTest: McatUnitTestStatus | null
  summary?: { totalRecommended: number; completed: number; pending: number }
  /** AP track courses only (src/lib/ap-track.ts): the student's track, which also ordered the topics. */
  apTrack?: ApTrackPlacement
  /** Rebuilt ACT only (src/lib/act-plan-rebuild.ts): each section's track and whether a teacher set it. */
  actLanes?: { english: ActLane; math: ActLane; reading: ActLane; science: ActLane; teacherOverride: boolean }
}

/** A teacher's ACT track override (ApTrackOverride row for 'act-prep'), or null. */
async function actLaneOverride(userId: string): Promise<ActLane | null> {
  try {
    const row = await prisma.apTrackOverride.findUnique({
      where: { userId_courseSlug: { userId, courseSlug: 'act-prep' } },
      select: { track: true },
    })
    return parseActLane(row?.track)
  } catch {
    return null
  }
}

export type ActPlanStatus = GenericPlanStatus

const noDiagnostic = (): GenericPlanStatus => ({
  hasDiagnostic: false,
  canRetakeDiagnostic: true,
  requiredScorePercent: TOPIC_CLEAR_PERCENT,
  recommendedTopics: [],
  pendingTopics: [],
  unitTest: null,
})

/**
 * The student's current ACT study cycle: the latest diagnostic's recommended
 * topics with done/pending state, and the cycle's unit test once it is on.
 * Shared by /api/act-diagnostic/plan-status, the dashboard's plan-status and
 * the unit-test API, so all three show the same topics.
 */
export function buildActPlanStatus(userId: string): Promise<ActPlanStatus> {
  return buildGenericPlanStatus(userId, 'act')
}

/**
 * Any class-plan course's current study cycle (ACT and every AP course): the
 * latest diagnostic in that course (CLASS_PLAN_COURSES categoryPrefix), its
 * recommended topics canonicalized to production slugs (stored AP attempts
 * can carry legacy slugs, see ap-topic-canonical.ts; a no-op elsewhere), each
 * with done/pending state, and the cycle's unit test when the course has one.
 */
export async function buildGenericPlanStatus(userId: string, courseKey: string): Promise<GenericPlanStatus> {
  const course = classPlanCourse(courseKey)
  if (!course) return noDiagnostic()
  const latestDiagnostic = await prisma.diagnosticTest.findFirst({
    where: { userId: userId, category: { startsWith: course.categoryPrefix } },
    orderBy: { createdAt: 'desc' },
    select: { id: true, createdAt: true, results: true },
  })

  if (!latestDiagnostic) return noDiagnostic()

  const dedupedMap = new Map<string, RecommendedTopic>()
  parseRecommendedTopics(latestDiagnostic.results).forEach((raw) => {
    // Legacy AP slug -> production topic (and its title); two legacy slugs
    // landing on one topic keep the higher priority below.
    const slug = canonicalApTopicSlug(course.courseSlug, raw.slug)
    const topic = slug === raw.slug ? raw : { ...raw, slug, name: AP_CANONICAL_TOPIC_NAMES[slug] ?? raw.name }
    const existing = dedupedMap.get(topic.slug)
    if (!existing || priorityValue(topic.priority) < priorityValue(existing.priority)) {
      dedupedMap.set(topic.slug, topic)
    }
  })

  // AP track courses: the student's track (a teacher's override, else this
  // same diagnostic) orders the plan — Foundation earliest units first,
  // 5-track heaviest units first (orderTopicsForTrack). Regular, and every
  // other course, keep priority order.
  const apTrack = isApTrackCourse(course.courseSlug)
    ? apTrackPlacement(latestDiagnostic.results, await apTrackOverrideFor(userId, course.courseSlug))
    : undefined
  let recommendedTopics = orderTopicsForTrack(
    course.courseSlug,
    Array.from(dedupedMap.values()).sort((a, b) => priorityValue(a.priority) - priorityValue(b.priority)),
    apTrack?.track ?? 'regular',
  )
  // Rebuilt ACT: the diagnostic's old topics are listed as the one-hour topics
  // that replaced them, each on the student's track for its section.
  let actLaneInfo: GenericPlanStatus['actLanes']
  if (course.key === 'act' && ACT_REBUILD_LIVE) {
    const override = await actLaneOverride(userId)
    const lanes = actLanes(latestDiagnostic.results, override)
    actLaneInfo = { ...lanes, teacherOverride: override !== null }
    recommendedTopics = expandActRecommendations(recommendedTopics, lanes)
  }
  const creditOf = (slug: string) => (course.key === 'act' && ACT_REBUILD_LIVE ? actPlanCreditSlugs(slug) : [slug])

  if (recommendedTopics.length === 0) {
    return {
      hasDiagnostic: true,
      diagnosticId: latestDiagnostic.id,
      diagnosticCreatedAt: latestDiagnostic.createdAt,
      canRetakeDiagnostic: true,
      requiredScorePercent: TOPIC_CLEAR_PERCENT,
      recommendedTopics: [],
      pendingTopics: [],
      unitTest: null,
      ...(apTrack ? { apTrack } : {}),
      ...(actLaneInfo ? { actLanes: actLaneInfo } : {}),
    }
  }

  const topicSlugs = recommendedTopics.map((t) => t.slug)
  const creditSlugs = [...new Set(topicSlugs.flatMap(creditOf))]
  const topics = await prisma.topic.findMany({
    where: { slug: { in: creditSlugs } },
    select: { id: true, slug: true },
  })

  const topicIdToSlug = new Map(topics.map((t) => [t.id, t.slug]))
  const slugToTopicId = new Map(topics.map((t) => [t.slug, t.id]))

  const [progressRows, exitAttempts] = await Promise.all([
    prisma.topicProgress.findMany({
      where: { userId: userId, topicId: { in: topics.map((t) => t.id) } },
      select: { topicId: true, masteryLevel: true, masteredParts: true },
    }),
    prisma.exitQuizAttempt.findMany({
      where: { userId: userId, topicSlug: { in: creditSlugs } },
      orderBy: { completedAt: 'desc' },
      select: { topicSlug: true, score: true, totalQuestions: true, completedAt: true },
    }),
  ])

  const progressBySlug = new Map<string, { masteryLevel: number; masteredParts: unknown }>()
  progressRows.forEach((row) => {
    const slug = topicIdToSlug.get(row.topicId)
    if (slug) progressBySlug.set(slug, { masteryLevel: row.masteryLevel, masteredParts: row.masteredParts })
  })

  const bestExitBySlug = new Map<string, { scorePercent: number; score: number; totalQuestions: number; completedAt: Date }>()
  exitAttempts.forEach((a) => {
    if (!a.totalQuestions || a.totalQuestions <= 0) return
    const pct = Math.round((a.score / a.totalQuestions) * 100)
    const existing = bestExitBySlug.get(a.topicSlug)
    if (!existing || pct > existing.scorePercent) {
      bestExitBySlug.set(a.topicSlug, { scorePercent: pct, score: a.score, totalQuestions: a.totalQuestions, completedAt: a.completedAt })
    }
  })

  const requiredScorePercent = TOPIC_CLEAR_PERCENT

  const recommendedWithStatus = recommendedTopics.map((topic) => {
    const progress = progressBySlug.get(topic.slug)
    const masteryLevel = progress?.masteryLevel ?? 0
    // Best pass on the topic or on any slug that counts for it (rebuilt ACT).
    const bestExit = creditOf(topic.slug)
      .map((s) => bestExitBySlug.get(s))
      .filter((x): x is NonNullable<typeof x> => !!x)
      .sort((a, b) => b.scorePercent - a.scorePercent)[0]
    // An entrance-quiz test-out clears a topic without its exit quiz;
    // finishing the lesson does NOT (it also reaches masteryLevel 1, which
    // is the hole that let students skip the quiz entirely). Test-outs carry
    // over from the same slugs as exit-quiz passes.
    const entranceSatisfied = creditOf(topic.slug).some((slug) => {
      const p = progressBySlug.get(slug)
      return !!p && isEntranceMastery({ topicSlug: slug, masteryLevel: p.masteryLevel, masteredParts: p.masteredParts })
    })
    const exitSatisfied = (bestExit?.scorePercent ?? 0) >= requiredScorePercent
    // Topics with no exit quiz mapped can never produce an attempt, so the
    // lesson alone has to clear them or the plan can never be completed.
    const lessonSatisfiedWithoutQuiz = !hasExitQuiz(topic.slug) && masteryLevel >= 1
    const isSatisfied = entranceSatisfied || exitSatisfied || lessonSatisfiedWithoutQuiz
    return {
      ...topic,
      topicPath: `/topics/${topic.slug}`,
      topicFound: slugToTopicId.has(topic.slug),
      masteryLevel,
      entranceSatisfied,
      bestExitScorePercent: bestExit?.scorePercent ?? null,
      bestExitScore: bestExit ? `${bestExit.score}/${bestExit.totalQuestions}` : null,
      bestExitCompletedAt: bestExit?.completedAt ?? null,
      exitSatisfied,
      isSatisfied,
    }
  })

  const pendingTopics = recommendedWithStatus.filter((t) => !t.isSatisfied)
  // The cycle's recommended last step (does not lock the diagnostic); only
  // for courses with an enabled unit test (unit-test-courses.ts).
  const unitTest = isUnitTestCourse(course.key) && UNIT_TEST_COURSES[course.key].enabled
    ? await unitTestStatusFor(userId, latestDiagnostic.id, pendingTopics.length === 0, course.key)
    : null

  return {
    hasDiagnostic: true,
    diagnosticId: latestDiagnostic.id,
    diagnosticCreatedAt: latestDiagnostic.createdAt,
    canRetakeDiagnostic: pendingTopics.length === 0,
    requiredScorePercent,
    recommendedTopics: recommendedWithStatus,
    pendingTopics,
    unitTest,
    summary: {
      totalRecommended: recommendedWithStatus.length,
      completed: recommendedWithStatus.length - pendingTopics.length,
      pending: pendingTopics.length,
    },
    ...(apTrack ? { apTrack } : {}),
    ...(actLaneInfo ? { actLanes: actLaneInfo } : {}),
  }
}
