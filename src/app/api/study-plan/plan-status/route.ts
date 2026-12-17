import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { isEntranceMastery } from '@/lib/flashcard-unlock'
import { hasExitQuiz } from '@/data/exit-quizzes'
import { CLASS_PLAN_COURSES, diagnosticRouteForKey } from '@/lib/class-plan-config'
import { buildSatPlan } from '@/lib/sat-plan'
import { buildMcatPlanStatus } from '@/lib/mcat-plan'
import { buildActPlanStatus } from '@/lib/act-plan'
import { unitTestStatusFor, type McatUnitTestStatus } from '@/lib/mcat-unit-test-server'
import { UNIT_TEST_COURSES, isApUnitTestCourse } from '@/lib/unit-test-courses'
import { fullLengthReadiness } from '@/lib/full-length-progress-server'
import { FULL_LENGTH_COURSES, isApFullLengthCourse, type FullLengthCourse } from '@/lib/full-length-progress'
import { TOPIC_CLEAR_PERCENT } from '@/lib/mastery'
import { canonicalizeRecommendedTopics } from '@/lib/ap-topic-canonical'
import { apTrackPlacement, isApTrackCourse, orderTopicsForTrack, type ApTrackPlacement } from '@/lib/ap-track'
import { apTrackOverridesForUser } from '@/lib/ap-track-server'
import { daysUntilApExam } from '@/lib/ap-exam-dates'
import { apScoreRange } from '@/lib/ap-scoring'
import { topicsWithVideoLessons } from '@/lib/video-lessons-server'
import { isPlanHidden, type HiddenPlanRow } from '@/lib/hidden-plans'

/**
 * Video lessons (src/lib/video-lessons-server.ts): every plan topic with a
 * published instructor video lesson gets `hasVideoLesson: true`, plus
 * `videoPreferred: true` when the student prefers video
 * (User.preferredLessonFormat), so studyPlanTopicHref can route it to
 * /topics/<slug>/video with no change at its call sites. The top-level
 * `preferredFormat` and `videoTopics` say the same thing for whole-payload
 * readers. A failed lookup leaves every link on the text lesson.
 */
async function withVideoLessons<P extends { courseKey: string; takenAt: string; topics: { slug: string }[] }>(userId: string, plans: P[]) {
  // Plans the student took off their dashboard are flagged, not dropped: the
  // course page and the lessons still follow them. A failed lookup hides nothing.
  let hiddenRows: HiddenPlanRow[] = []
  try {
    hiddenRows = await prisma.hiddenStudyPlan.findMany({ where: { userId }, select: { courseKey: true, hiddenAt: true } })
  } catch (err) {
    console.error('[plan-status] hidden plans lookup failed (ignored):', err)
  }
  const slugs = Array.from(new Set(plans.flatMap((p) => p.topics.map((t) => t.slug))))
  let video = new Set<string>()
  let preferVideo = false
  try {
    const [set, user] = await Promise.all([
      topicsWithVideoLessons(slugs),
      prisma.user.findUnique({ where: { id: userId }, select: { preferredLessonFormat: true } }),
    ])
    video = set
    preferVideo = user?.preferredLessonFormat === 'VIDEO'
  } catch (err) {
    console.error('[plan-status] video lesson lookup failed (ignored):', err)
  }
  return {
    plans: plans.map((p) => ({
      ...p,
      hidden: isPlanHidden(p, hiddenRows),
      topics: p.topics.map((t) => (video.has(t.slug) ? { ...t, hasVideoLesson: true, ...(preferVideo ? { videoPreferred: true } : {}) } : t)),
    })),
    preferredFormat: preferVideo ? ('VIDEO' as const) : ('TEXT' as const),
    videoTopics: Array.from(video),
  }
}

/**
 * Every course's diagnostic study plan, with per-topic done/pending state.
 *
 * This is the self-directed student's path. A student with no teacher gets no
 * assignments — permanently — so their only structure is what a diagnostic
 * recommends. That existed for five courses, each hand-wired into the dashboard
 * with its own fetch and its own copy of the same markup; the other 28 courses
 * had no tracked plan at all.
 *
 * Four queries total regardless of how many courses the student has touched:
 * one for their diagnostics, then one each for topics, lesson progress and exit
 * quizzes across the union of recommended slugs. Doing it per course would mean
 * 33 round trips for a page that renders in one.
 */

/** A topic counts as done at lesson mastery, or an exit quiz at/above this. */
const REQUIRED_SCORE_PERCENT = TOPIC_CLEAR_PERCENT

type RecommendedTopic = { slug: string; name: string; priority: 'high' | 'medium' | 'low' }

function parseRecommended(results: unknown): RecommendedTopic[] {
  if (!results || typeof results !== 'object') return []
  const raw = (results as { recommendedTopics?: unknown }).recommendedTopics
  if (!Array.isArray(raw)) return []
  const out: RecommendedTopic[] = []
  for (const t of raw) {
    if (!t || typeof t !== 'object') continue
    const { slug, name, priority } = t as { slug?: unknown; name?: unknown; priority?: unknown }
    if (typeof slug !== 'string' || !slug) continue
    out.push({
      slug,
      name: typeof name === 'string' && name ? name : slug,
      priority: priority === 'high' || priority === 'low' ? priority : 'medium',
    })
  }
  return out
}

/**
 * The exam-aware next step's inputs (src/lib/ap-next-step.ts), read from the
 * latest sitting's stored results rather than a new query: its estimated AP
 * score, its 1–5 band (v2 stores one; v1 gets apScoreRange from its counts,
 * exactly as the results screen does), and days to the course's exam.
 * Nulls for a course without a date or a sitting without a score.
 */
function apExamFields(courseSlug: string | undefined, results: unknown, now: Date) {
  const r = results && typeof results === 'object' && !Array.isArray(results) ? (results as Record<string, unknown>) : {}
  const estimatedScore = typeof r.estimatedAPScore === 'number' && Number.isFinite(r.estimatedAPScore) ? r.estimatedAPScore : null
  const stored = r.scoreRange as { low?: unknown; high?: unknown } | undefined
  let scoreRange: { low: number; high: number } | null =
    stored && typeof stored.low === 'number' && typeof stored.high === 'number' ? { low: stored.low, high: stored.high } : null
  if (!scoreRange && estimatedScore !== null && typeof r.totalCorrect === 'number' && typeof r.totalQuestions === 'number' && r.totalQuestions > 0) {
    const band = apScoreRange(r.totalCorrect, r.totalQuestions)
    scoreRange = { low: band.low, high: band.high }
  }
  return { estimatedScore, scoreRange, examDaysLeft: courseSlug ? daysUntilApExam(courseSlug, now) : null }
}

/** The dashboard's next-step input: is the student at level 10 for this course? */
type FullLengthSummary = { ready: boolean; level: number; href: string; label: string; externalLabel: string; coursePage: string }
async function fullLengthSummary(
  userId: string,
  course: FullLengthCourse,
  currentPlan: { diagnosticId: string; topicsTotal: number; topicsCleared: number },
): Promise<FullLengthSummary | null> {
  try {
    const r = await fullLengthReadiness(userId, course, { currentPlan })
    const cfg = FULL_LENGTH_COURSES[course]
    return { ready: r.ready, level: r.level, href: cfg.fullLengthHref, label: cfg.fullLengthLabel, externalLabel: cfg.externalLabel, coursePage: cfg.coursePage }
  } catch (err) {
    // Readiness is a nudge; never let it take the study plan down with it.
    console.error('[plan-status] full-length readiness failed (ignored):', err)
    return null
  }
}

export async function GET() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    const userId = session.user.id

    // Newest first, so the first row matching a prefix IS that course's latest.
    const attempts = await prisma.diagnosticTest.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      select: { id: true, category: true, results: true, createdAt: true },
      take: 200,
    })
    if (attempts.length === 0) return NextResponse.json({ plans: [] })

    // The SAT plan has its own builder: track routing (Core Skills / 700-800),
    // hard and Core Skills modules as plan sources, and swapping out topics
    // cleared in an earlier cycle. Computing it generically here showed the
    // dashboard a different plan from the SAT page.
    const satCourse = CLASS_PLAN_COURSES.find((c) => c.key === 'sat')
    const hasSatAttempt = attempts.some(
      (a) => a.category === 'sat-full-diagnostic' || a.category.startsWith('sat-hard-module') || a.category.startsWith('sat-core-module'),
    )
    const satPlan = satCourse && hasSatAttempt ? await buildSatPlan(userId) : null

    // AP track courses: the teacher's pinned tracks, if any (one query).
    const apOverrides = await apTrackOverridesForUser(userId)

    // Latest attempt per course, plus the topics it recommended.
    const perCourse = new Map<string, { diagnosticId: string; takenAt: Date; topics: RecommendedTopic[]; apTrack?: ApTrackPlacement; results: unknown }>()
    for (const course of CLASS_PLAN_COURSES) {
      if (course.key === 'sat') continue
      const latest = attempts.find((a) => a.category.startsWith(course.categoryPrefix))
      if (!latest) continue
      // Attempts stored before the Oct 2026 fix can carry legacy AP slugs with
      // no Topic row (ap-bio-*, *-calcab lesson keys); map them to real topics.
      const recommended = canonicalizeRecommendedTopics(course.courseSlug, parseRecommended(latest.results))
      if (recommended.length === 0) continue
      // AP track courses (src/lib/ap-track.ts): the student's track (teacher
      // override first, else this diagnostic) orders the plan, as
      // buildGenericPlanStatus does.
      const apTrack = isApTrackCourse(course.courseSlug) ? apTrackPlacement(latest.results, apOverrides.get(course.courseSlug) ?? null) : undefined
      const topics = apTrack ? orderTopicsForTrack(course.courseSlug, recommended, apTrack.track) : recommended
      perCourse.set(course.key, { diagnosticId: latest.id, takenAt: latest.createdAt, topics, apTrack, results: latest.results })
    }
    const satEntry =
      satCourse && satPlan?.hasDiagnostic && satPlan.recommendedTopics.length > 0
        ? {
            courseKey: satCourse.key,
            label: satCourse.label,
            courseSlug: satCourse.courseSlug ?? null,
            diagnosticRoute: diagnosticRouteForKey(satCourse.key),
            gated: satCourse.gated === true,
            requiredScorePercent: satPlan.requiredScorePercent,
            takenAt: satPlan.diagnosticCreatedAt.toISOString(),
            topics: satPlan.recommendedTopics.map((t) => ({
              slug: t.slug,
              name: t.name,
              priority: t.priority,
              topicPath: t.topicPath,
              topicFound: t.topicFound,
              bestExitScorePercent: t.bestExitScorePercent,
              isSatisfied: t.isSatisfied,
            })),
            summary: {
              total: satPlan.summary.totalRecommended,
              completed: satPlan.summary.completed,
              pending: satPlan.summary.pending,
            },
            canRetakeDiagnostic: satCourse.gated === true ? satPlan.canRetakeDiagnostic : true,
            unitTest: null as Awaited<ReturnType<typeof unitTestStatusFor>> | null,
            fullLength: null as FullLengthSummary | null,
          }
        : null
    if (satEntry && satPlan?.hasDiagnostic) {
      satEntry.unitTest = await unitTestStatusFor(userId, satPlan.diagnosticId, satPlan.pendingTopics.length === 0, 'sat')
      satEntry.fullLength = await fullLengthSummary(userId, 'sat', {
        diagnosticId: satPlan.diagnosticId,
        topicsTotal: satPlan.recommendedTopics.length,
        topicsCleared: satPlan.recommendedTopics.length - satPlan.pendingTopics.length,
      })
    }

    // The MCAT plan comes from the MCAT page's own builder too: it swaps out
    // topics cleared in an earlier cycle and ends the cycle with the unit
    // test, both of which a generic recomputation here would miss.
    const mcatCourse = CLASS_PLAN_COURSES.find((c) => c.key === 'mcat')
    let mcatEntry = null
    if (mcatCourse && perCourse.has('mcat')) {
      perCourse.delete('mcat')
      const mcat = await buildMcatPlanStatus(userId)
      if (mcat.hasDiagnostic && mcat.recommendedTopics.length > 0) {
        const pending = mcat.pendingTopics.length
        mcatEntry = {
          courseKey: mcatCourse.key,
          label: mcatCourse.label,
          courseSlug: mcatCourse.courseSlug ?? null,
          diagnosticRoute: diagnosticRouteForKey(mcatCourse.key),
          gated: mcatCourse.gated === true,
          requiredScorePercent: mcat.requiredScorePercent,
          takenAt: (mcat.diagnosticCreatedAt ?? new Date()).toISOString(),
          topics: mcat.recommendedTopics,
          summary: { total: mcat.recommendedTopics.length, completed: mcat.recommendedTopics.length - pending, pending },
          canRetakeDiagnostic: mcat.canRetakeDiagnostic,
          unitTest: mcat.unitTest,
          fullLength: await fullLengthSummary(userId, 'mcat', {
            diagnosticId: mcat.diagnosticId ?? '',
            topicsTotal: mcat.recommendedTopics.length,
            topicsCleared: mcat.recommendedTopics.length - pending,
          }),
        }
      }
    }
    // ACT: its own builder too (the cycle's unit test lives there).
    const actCourse = CLASS_PLAN_COURSES.find((c) => c.key === 'act')
    let actEntry = null
    if (actCourse && perCourse.has('act')) {
      perCourse.delete('act')
      const act = await buildActPlanStatus(userId)
      if (act.hasDiagnostic && act.recommendedTopics.length > 0) {
        const pending = act.pendingTopics.length
        actEntry = {
          courseKey: actCourse.key,
          label: actCourse.label,
          courseSlug: actCourse.courseSlug ?? null,
          diagnosticRoute: diagnosticRouteForKey(actCourse.key),
          gated: actCourse.gated === true,
          requiredScorePercent: act.requiredScorePercent,
          takenAt: (act.diagnosticCreatedAt ?? new Date()).toISOString(),
          topics: act.recommendedTopics,
          summary: { total: act.recommendedTopics.length, completed: act.recommendedTopics.length - pending, pending },
          canRetakeDiagnostic: true,
          unitTest: act.unitTest,
        }
      }
    }
    const extraEntries = [mcatEntry, actEntry, satEntry].filter((e): e is NonNullable<typeof e> => e !== null)

    if (perCourse.size === 0) {
      return NextResponse.json(await withVideoLessons(userId, extraEntries))
    }

    const allSlugs = Array.from(
      new Set(Array.from(perCourse.values()).flatMap((p) => p.topics.map((t) => t.slug))),
    )

    const [topicRows, progressRows, exitRows] = await Promise.all([
      prisma.topic.findMany({ where: { slug: { in: allSlugs } }, select: { id: true, slug: true } }),
      prisma.topicProgress.findMany({
        where: { userId, topic: { slug: { in: allSlugs } } },
        select: { masteryLevel: true, masteredParts: true, topic: { select: { slug: true } } },
      }),
      prisma.exitQuizAttempt.findMany({
        where: { userId, topicSlug: { in: allSlugs } },
        select: { topicSlug: true, score: true, totalQuestions: true },
      }),
    ])

    const known = new Set(topicRows.map((t) => t.slug))
    const progressBySlug = new Map(progressRows.map((p) => [p.topic.slug, p]))
    const bestExit = new Map<string, number>()
    for (const a of exitRows) {
      if (!a.totalQuestions) continue
      const pct = Math.round((a.score / a.totalQuestions) * 100)
      if (pct > (bestExit.get(a.topicSlug) ?? -1)) bestExit.set(a.topicSlug, pct)
    }

    const now = new Date()
    const plans = CLASS_PLAN_COURSES.flatMap((course) => {
      const plan = perCourse.get(course.key)
      if (!plan) return []
      const topics = plan.topics.map((t) => {
        // Cleared by an entrance-quiz TEST-OUT (a finished lesson also reaches
        // masteryLevel 1, and must not skip the exit quiz), by scoring on the
        // exit quiz, or — for topics with no quiz mapped — by the lesson.
        const progress = progressBySlug.get(t.slug)
        const masteryLevel = progress?.masteryLevel ?? 0
        const satisfied =
          isEntranceMastery({ topicSlug: t.slug, masteryLevel, masteredParts: progress?.masteredParts }) ||
          (bestExit.get(t.slug) ?? 0) >= REQUIRED_SCORE_PERCENT ||
          (!hasExitQuiz(t.slug) && masteryLevel >= 1)
        return {
          ...t,
          topicPath: `/topics/${t.slug}`,
          topicFound: known.has(t.slug),
          // Whether a gating exit quiz exists: a finished lesson clears the
          // topic only when it has none (StudyPlanNextUp leads with the quiz
          // otherwise).
          hasExitQuiz: hasExitQuiz(t.slug),
          bestExitScorePercent: bestExit.get(t.slug) ?? null,
          isSatisfied: satisfied,
        }
      })
      const pending = topics.filter((t) => !t.isSatisfied).length
      return [{
        courseKey: course.key,
        label: course.label,
        courseSlug: course.courseSlug ?? null,
        diagnosticRoute: diagnosticRouteForKey(course.key),
        // Only the MCAT locks retakes behind finishing the plan; elsewhere the
        // same numbers are information rather than a gate.
        gated: course.gated === true,
        requiredScorePercent: REQUIRED_SCORE_PERCENT,
        takenAt: plan.takenAt.toISOString(),
        topics,
        summary: { total: topics.length, completed: topics.length - pending, pending },
        canRetakeDiagnostic: course.gated === true ? pending === 0 : true,
        unitTest: null as McatUnitTestStatus | null,
        fullLength: null as FullLengthSummary | null,
        // The AP track (course hub shows it); null for courses without tracks.
        apTrack: plan.apTrack
          ? { track: plan.apTrack.track, label: plan.apTrack.label, explanation: plan.apTrack.explanation }
          : null,
        // Exam-aware next step (hub + dashboard): estimatedScore, scoreRange, examDaysLeft.
        ...apExamFields(course.courseSlug, plan.results, now),
      }]
    })

    // AP courses end the cycle with the recommended cycle test (never a lock:
    // canRetakeDiagnostic stays true). Same topics and clear rule as the
    // test's own API (buildGenericPlanStatus), from the rows loaded above.
    // They also get the full-length readiness summary (level 10 → the
    // dashboard suggests the AP practice exam), from the same counts.
    await Promise.all(plans.map(async (p) => {
      const diagnosticId = perCourse.get(p.courseKey)?.diagnosticId
      if (!diagnosticId) return
      if (isApFullLengthCourse(p.courseKey)) {
        p.fullLength = await fullLengthSummary(userId, p.courseKey, {
          diagnosticId,
          topicsTotal: p.summary.total,
          topicsCleared: p.summary.completed,
        })
      }
      if (!isApUnitTestCourse(p.courseKey) || !UNIT_TEST_COURSES[p.courseKey].enabled) return
      try {
        p.unitTest = await unitTestStatusFor(userId, diagnosticId, p.summary.pending === 0, p.courseKey)
      } catch (err) {
        // A nudge, not the plan: never let it take the study plan down.
        console.error('[plan-status] cycle test status failed (ignored):', err)
      }
    }))

    plans.push(...(extraEntries as typeof plans))

    // Most work outstanding first — that is the course that needs attention.
    plans.sort((a, b) => b.summary.pending - a.summary.pending)

    return NextResponse.json(await withVideoLessons(userId, plans))
  } catch (error) {
    console.error('[study-plan plan-status] failed:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
