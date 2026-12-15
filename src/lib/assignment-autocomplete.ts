import { randomUUID } from 'crypto'
import { prisma } from '@/lib/prisma'
import type { AssignmentType } from '@prisma/client'
import { SAT_BANK_SLUGS, satBankSlugsForCourseTopic, canonicalSatBankSlug, skillPlayCoversCourseTopic, skillSlugsForCourseTopic, satChallengeCurriculumSlug } from '@/lib/sat-topic-map'
import { isMultiSlug, parseMultiSlug } from '@/lib/competitive-utils'
import { isMcatTopicSlug, bankPlayCoversCurriculumTopic } from '@/lib/mcat-topic-map'
import { isEntranceMastery } from '@/lib/flashcard-unlock'
import { hasExitQuiz } from '@/data/exit-quizzes'

/**
 * Server-side assignment auto-completion.
 *
 * Teachers assign work of 4 types, but students complete the underlying
 * activity on the normal study surfaces (lesson pages, exit quizzes,
 * competitive matches) — not through a "submit assignment" button. These
 * helpers are called from the SERVER routes that record those completions,
 * so the gradebook fills in from real study activity:
 *   - exit-quiz submit  → QUIZ + INTERACTIVE_LESSON (score recomputed from the
 *     attempt's answer records — client-asserted booleans, the same trust level
 *     the platform already uses for MASTERED status and competitive unlocks)
 *   - perfect entrance quiz → QUIZ + INTERACTIVE_LESSON at 100% (owner, Dec
 *     2026): testing out clears the topic everywhere else on the site, so it
 *     finishes the assignment too (src/lib/lesson-progress.ts)
 *   - competitive final → COMPETITIVE_PRACTICE (accuracy over the match's full
 *     question set from server-written answer history; practice-vs-AI matches
 *     are EXCLUDED — their payloads ship answer keys to drive the bot)
 *   - progress save     → marks matching assignments IN_PROGRESS (no score)
 * FLASHCARD_REVIEW keeps its explicit student submit (completion-semantics).
 *
 * Semantics: best-score-wins, idempotent, never *rejects* a real completion —
 * maxAttempts only caps the attempts counter, it does not block recording
 * (a student who legitimately did the work should never 409 out of a grade).
 * All failures are swallowed after logging: grading bookkeeping must never
 * break the student-facing flow that triggered it.
 */

function slugMatches(assignment: { topicSlug: string | null; topicSlugs: unknown }, topicSlug: string): boolean {
  if (assignment.topicSlug === topicSlug) return true
  const many = assignment.topicSlugs
  if (Array.isArray(many) && many.includes(topicSlug)) return true

  // Multi-topic match (`multi:a,b,c`): the match was played across a SET of
  // topics, so it completes an assignment that covers that set. Require the
  // assignment's topics to be a subset of what was actually played — otherwise
  // a 2-topic match would complete a 10-topic assignment the student only
  // partially practiced.
  if (isMultiSlug(topicSlug)) {
    const played = new Set(parseMultiSlug(topicSlug))
    const assigned = [assignment.topicSlug, ...(Array.isArray(many) ? (many as unknown[]) : [])]
      .filter((s): s is string => typeof s === 'string' && s.length > 0)
    // An assignment stored as the same composite slug matches exactly.
    if (assigned.some((s) => s === topicSlug)) return true
    if (assigned.length > 0 && assigned.every((s) => played.has(s))) return true
  }
  // MCAT competitive matches are played on BANK subtopic slugs (55 pools sized
  // to fill a match), while assignments name CURRICULUM topic slugs (101 lesson
  // topics). The two vocabularies deliberately differ — see mcat-topic-map.ts.
  // Translate so assigning "Reproductive System" is satisfied by playing the
  // bank subtopic whose question pool covers it.
  if (isMcatTopicSlug(topicSlug) || isMultiSlug(topicSlug)) {
    const played = isMultiSlug(topicSlug) ? parseMultiSlug(topicSlug) : [topicSlug]
    const playedMcat = new Set(played.filter(isMcatTopicSlug))
    if (playedMcat.size > 0) {
      const assigned = [assignment.topicSlug, ...(Array.isArray(many) ? (many as unknown[]) : [])]
        .filter((s): s is string => typeof s === 'string' && s.length > 0)
      // Every assigned topic must be covered — a single-topic match must not
      // complete a 6-topic assignment the student only partially practiced.
      if (assigned.length > 0 && assigned.every((s) => bankPlayCoversCurriculumTopic(s, playedMcat))) return true
    }
  }

  // SAT skill/challenge tier: matches played on 'sat-skill-<key>' pool slugs or
  // 'sat-topic-<key>' lesson-aligned challenge slugs (individually or combined
  // via `multi:`) complete assignments naming the curriculum topics they cover.
  // A challenge is NAMED after a curriculum topic, so it expands to that topic's
  // covering skills — playing "Quadratic Equations" completes an assignment on
  // 'sat-quadratic-equations' (and any other topic those skills cover). Falls
  // through to the coarser bank matching below when no skill mapping applies.
  {
    const played = isMultiSlug(topicSlug) ? parseMultiSlug(topicSlug) : [topicSlug]
    const playedSkills = new Set(played.filter(s => s.startsWith('sat-skill-')))
    for (const s of played) {
      const curriculum = satChallengeCurriculumSlug(s)
      if (curriculum) for (const k of skillSlugsForCourseTopic(curriculum)) playedSkills.add(k)
    }
    if (playedSkills.size > 0) {
      const assigned = [assignment.topicSlug, ...(Array.isArray(many) ? (many as unknown[]) : [])]
        .filter((s): s is string => typeof s === 'string' && s.length > 0)
      // Every assigned topic must be covered, so a single-skill match cannot
      // complete a multi-topic assignment the student only partly practiced.
      if (assigned.length > 0 && assigned.every(s => skillPlayCoversCourseTopic(s, playedSkills))) return true
    }
  }

  // SAT competitive matches are played on bank pseudo-slugs ('sat-math',
  // 'sat-reading', the 2 punctuation banks) OR the finer area/domain slugs
  // ('sat-math-algebra', 'sat-rw-conventions', …), while sat-prep
  // COMPETITIVE_PRACTICE assignments name curriculum topic slugs (e.g.
  // 'sat-quadratic-equations'). Collapse the granular slug to its canonical bank,
  // then complete any assignment whose topics belong to that bank's section.
  const satBank = canonicalSatBankSlug(topicSlug)
  if ((SAT_BANK_SLUGS as readonly string[]).includes(satBank)) {
    const assigned = [assignment.topicSlug, ...(Array.isArray(many) ? many : [])]
      .filter((t): t is string => typeof t === 'string')
    return assigned.some(t => ((satBankSlugsForCourseTopic(t) ?? []) as string[]).includes(satBank))
  }
  return false
}

/**
 * GROUP TARGETING: drop assignments whose groupId names a group this student's
 * classroom membership isn't in. Without this filter the upserts below would
 * CREATE submission rows for classmates outside the target group the moment
 * they happened to study the same topic — polluting the teacher's stats and
 * the gradebook. groupId: null means classroom-wide (all pre-groups history).
 */
async function coveredByTarget<T extends { groupId: string | null }>(
  membershipIds: string[],
  assignments: T[],
): Promise<T[]> {
  const gids = [...new Set(assignments.map((a) => a.groupId).filter((g): g is string => !!g))]
  if (gids.length === 0) return assignments
  const rows = await prisma.classroomGroupMember.findMany({
    where: { groupId: { in: gids }, memberId: { in: membershipIds } },
    select: { groupId: true },
  })
  const mine = new Set(rows.map((r) => r.groupId))
  return assignments.filter((a) => !a.groupId || mine.has(a.groupId))
}

/** Find active assignments of the given types matching this topic in the student's active classrooms. */
async function matchingAssignments(userId: string, topicSlug: string, types: AssignmentType[]) {
  const memberships = await prisma.classroomMember.findMany({
    where: { userId, isActive: true },
    select: { id: true, classroomId: true },
  })
  if (memberships.length === 0) return []
  const assignments = await prisma.assignment.findMany({
    where: {
      classroomId: { in: memberships.map((m) => m.classroomId) },
      isActive: true,
      type: { in: types },
    },
    select: { id: true, topicSlug: true, topicSlugs: true, maxAttempts: true, requiredScore: true, groupId: true },
  })
  const covered = await coveredByTarget(memberships.map((m) => m.id), assignments)
  return covered.filter((a) => slugMatches(a, topicSlug))
}

/** Every topic an assignment covers (single + multi), deduped. */
export function assignmentTopics(a: { topicSlug: string | null; topicSlugs: unknown }): string[] {
  const many = Array.isArray(a.topicSlugs) ? (a.topicSlugs as unknown[]) : []
  const all = [a.topicSlug, ...many].filter((x): x is string => typeof x === 'string' && x.length > 0)
  return [...new Set(all)]
}

const DEFAULT_CLEAR_FRACTION = 0.8

/**
 * Which of these topics the student has already cleared, by the same rule the
 * class plan and retake gates use: an entrance-quiz test-out, or a best
 * exit-quiz score at or above the bar. Reading to the end of a lesson also
 * stores masteryLevel 1, so mastery alone counts only where there is no exit
 * quiz to take.
 */
export async function clearedTopics(
  userId: string,
  slugs: string[],
  requiredFraction: number,
): Promise<Set<string>> {
  if (slugs.length === 0) return new Set()
  const [topics, exits] = await Promise.all([
    prisma.topic.findMany({ where: { slug: { in: slugs } }, select: { id: true, slug: true } }),
    prisma.exitQuizAttempt.findMany({
      where: { userId, topicSlug: { in: slugs } },
      select: { topicSlug: true, score: true, totalQuestions: true },
    }),
  ])
  const slugById = new Map(topics.map((t) => [t.id, t.slug]))
  const progress = topics.length === 0 ? [] : await prisma.topicProgress.findMany({
    where: { userId, topicId: { in: topics.map((t) => t.id) } },
    select: { topicId: true, masteryLevel: true, masteredParts: true },
  })
  const cleared = new Set<string>()
  for (const p of progress) {
    const slug = slugById.get(p.topicId)
    if (!slug) continue
    const testedOut = isEntranceMastery({ topicSlug: slug, masteryLevel: p.masteryLevel, masteredParts: p.masteredParts })
    if (testedOut || (p.masteryLevel >= 1 && !hasExitQuiz(slug))) cleared.add(slug)
  }
  for (const e of exits) {
    if (e.totalQuestions > 0 && e.score / e.totalQuestions >= requiredFraction) cleared.add(e.topicSlug)
  }
  return cleared
}

/**
 * Atomic submission upsert shared by every completion path.
 *
 * GREATEST keeps best-score-wins under concurrent submits, attempts counts TRUE
 * retakes (not clamped — teachers should see volume), COMPLETED is never
 * downgraded, and rows a teacher has manually graded are left untouched.
 *
 * Completion is decided by the CALLER and passed in, never recomputed from the
 * score here. (Raw SQL skips Prisma's @updatedAt, and that column has no
 * database default: leaving it out made every one of these writes fail, so no
 * assignment completed on its own from Jul to Dec 2026. Guard:
 * tests/lib/raw-insert-columns.test.ts.) Recomputing was wrong twice over for multi-topic assignments:
 * with no requiredScore set it completed on the first topic, and once the score
 * became coverage a 4-of-5 student (0.8) would satisfy a 0.8 bar and be marked
 * done.
 */
async function upsertSubmission(
  assignmentId: string,
  userId: string,
  recordedScore: number,
  completesNow: boolean,
): Promise<void> {
  const id = randomUUID()
  await prisma.$executeRaw`
    INSERT INTO "AssignmentSubmission"
      ("id", "assignmentId", "studentId", "status", "score", "attempts", "timeSpent", "startedAt", "completedAt", "updatedAt")
    VALUES
      (${id}, ${assignmentId}, ${userId},
       ${completesNow ? 'COMPLETED' : 'IN_PROGRESS'}::"AssignmentStatus",
       ${recordedScore}, 1, 0, now(), ${completesNow ? new Date() : null}, now())
    ON CONFLICT ("assignmentId", "studentId") DO UPDATE SET
      "score" = GREATEST(COALESCE("AssignmentSubmission"."score", 0), EXCLUDED."score"),
      "attempts" = "AssignmentSubmission"."attempts" + 1,
      "startedAt" = COALESCE("AssignmentSubmission"."startedAt", now()),
      "status" = CASE
        WHEN "AssignmentSubmission"."status" = 'COMPLETED'::"AssignmentStatus" THEN 'COMPLETED'::"AssignmentStatus"
        WHEN ${completesNow} THEN 'COMPLETED'::"AssignmentStatus"
        ELSE 'IN_PROGRESS'::"AssignmentStatus"
      END,
      "completedAt" = CASE
        WHEN "AssignmentSubmission"."completedAt" IS NOT NULL THEN "AssignmentSubmission"."completedAt"
        WHEN ${completesNow} THEN now()
        ELSE NULL
      END,
      "updatedAt" = now()
    WHERE "AssignmentSubmission"."gradedManually" = false
  `
}

/**
 * Complete UNIT_TEST and FRQ_PRACTICE assignments.
 *
 * These two are scoped to a COURSE rather than a topic slug, so they cannot go
 * through slugMatches — that function carries a lot of hard-won SAT/MCAT bank
 * and skill-tier matching that has nothing to say about a course-level target.
 * A UNIT_TEST assignment with no unitId means "any unit in this course".
 */
export async function recordCourseWorkCompletion(params: {
  userId: string
  type: 'UNIT_TEST' | 'FRQ_PRACTICE'
  courseSlug: string
  unitId?: string | null
  score: number // 0–1, server-computed by the caller
}): Promise<void> {
  const { userId, type, courseSlug, unitId } = params
  const score = Math.min(1, Math.max(0, params.score))
  if (!courseSlug) return
  try {
    const memberships = await prisma.classroomMember.findMany({
      where: { userId, isActive: true },
      select: { id: true, classroomId: true },
    })
    if (memberships.length === 0) return

    const allAssignments = await prisma.assignment.findMany({
      where: {
        classroomId: { in: memberships.map((m) => m.classroomId) },
        isActive: true,
        type,
        courseSlug,
        // A unit-scoped assignment only matches its own unit; one with no unit
        // set accepts any unit in the course.
        ...(type === 'UNIT_TEST' && unitId ? { OR: [{ unitId }, { unitId: null }] } : {}),
      },
      select: { id: true, requiredScore: true, groupId: true },
    })
    const assignments = await coveredByTarget(memberships.map((m) => m.id), allAssignments)

    for (const a of assignments) {
      const required = typeof a.requiredScore === 'number' ? a.requiredScore : null
      await upsertSubmission(a.id, userId, score, required === null || score >= required)
    }
  } catch (error) {
    console.error('[assignment-autocomplete] course-work completion failed:', error)
  }
}

/**
 * Record a COMPLETED submission (score 0–1, server-computed by the caller)
 * for every matching assignment. Best score wins; attempts increment up to
 * maxAttempts; a COMPLETED status is never downgraded.
 */
export async function recordAssignmentCompletion(params: {
  userId: string
  topicSlug: string
  types: AssignmentType[]
  score: number // 0–1; provenance documented at each call site
}): Promise<void> {
  const { userId, topicSlug, types } = params
  const score = Math.min(1, Math.max(0, params.score))
  try {
    const assignments = await matchingAssignments(userId, topicSlug, types)
    for (const a of assignments) {
      const required = typeof a.requiredScore === 'number' ? a.requiredScore : null
      let completesNow = required === null || score >= required
      // What actually lands in the gradebook. For a single-topic assignment
      // that is the quiz score; for a multi-topic one it becomes COVERAGE.
      let recordedScore = score

      // MULTI-TOPIC assignments only complete when EVERY assigned topic is
      // cleared. Previously finishing any one of them flipped the whole
      // assignment to COMPLETED, so a student assigned five subtopics did one
      // and was told they were done.
      //
      // PARTIAL CREDIT (owner request): the recorded score is the fraction of
      // assigned topics cleared, so a teacher scanning the gradebook sees 60
      // percent and knows the student is 3 of 5 through the set rather than
      // seeing a single topic's quiz score that says nothing about coverage.
      // Coverage only ever rises, so the GREATEST() upsert below stays correct.
      const topics = assignmentTopics(a)
      if (topics.length > 1) {
        const bar = required ?? DEFAULT_CLEAR_FRACTION
        const cleared = await clearedTopics(userId, topics, bar)
        // The topic that triggered this call counts even if its progress row
        // has not settled yet.
        if (score >= bar) cleared.add(topicSlug)
        const clearedCount = topics.filter((t) => cleared.has(t)).length
        recordedScore = clearedCount / topics.length
        completesNow = clearedCount === topics.length
      }
      await upsertSubmission(a.id, userId, recordedScore, completesNow)
    }
  } catch (error) {
    console.error('[assignment-autocomplete] completion recording failed:', error)
  }
}

/**
 * Mark matching assignments IN_PROGRESS (from NOT_STARTED) when a student
 * starts working the topic — gives teachers "started" visibility without
 * trusting any client-reported score. Never touches COMPLETED rows.
 */
export async function recordAssignmentStarted(params: {
  userId: string
  topicSlug: string
  types: AssignmentType[]
}): Promise<void> {
  const { userId, topicSlug, types } = params
  try {
    const assignments = await matchingAssignments(userId, topicSlug, types)
    if (assignments.length === 0) return
    const now = new Date()
    for (const a of assignments) {
      // Seeded NOT_STARTED rows exist for members at assignment creation;
      // upsert covers students who joined the class afterwards.
      const existing = await prisma.assignmentSubmission.findUnique({
        where: { assignmentId_studentId: { assignmentId: a.id, studentId: userId } },
        select: { status: true },
      })
      if (!existing) {
        await prisma.assignmentSubmission.create({
          data: { assignmentId: a.id, studentId: userId, status: 'IN_PROGRESS', startedAt: now },
        })
      } else if (existing.status === 'NOT_STARTED') {
        await prisma.assignmentSubmission.update({
          where: { assignmentId_studentId: { assignmentId: a.id, studentId: userId } },
          data: { status: 'IN_PROGRESS', startedAt: now },
        })
      }
    }
  } catch (error) {
    console.error('[assignment-autocomplete] start recording failed:', error)
  }
}

/**
 * Record COMPETITIVE_PRACTICE submissions for both players of a completed
 * match. Score = per-player accuracy over the server-written answer history
 * in gameData (never client-supplied). Players without matching classroom
 * assignments (including AI bots) are no-ops.
 */
export async function recordCompetitiveAssignment(matchId: string): Promise<void> {
  try {
    const match = await prisma.competitiveMatch.findUnique({
      where: { id: matchId },
      select: { status: true, topicSlug: true, player1Id: true, player2Id: true, gameData: true, gameMode: true },
    })
    if (!match || match.status !== 'COMPLETED' || !match.topicSlug) return
    // Chaos Mode matches include answer-help power-ups (50/50, double points),
    // so they must never complete graded COMPETITIVE_PRACTICE assignments.
    if (match.gameMode === 'CHAOS') return
    const gd = (match.gameData && typeof match.gameData === 'object' ? match.gameData : {}) as {
      questions?: unknown[]
      player1Answers?: Array<{ correct: boolean }>
      player2Answers?: Array<{ correct: boolean }>
      isPracticeMatch?: boolean
    }
    // Practice-vs-AI matches ship answer keys to the client (to drive the bot),
    // so they are trivially gameable — mirror the MMR guard and never grade them.
    if (gd.isPracticeMatch) return
    // Grade over the match's FULL question set, not just questions answered —
    // otherwise answering one question and idling out the clock scores 100%.
    const totalQuestions = Array.isArray(gd.questions) ? gd.questions.length : 0
    const accuracy = (answers?: Array<{ correct: boolean }>) => {
      if (!answers || answers.length === 0) return null
      const denom = Math.max(totalQuestions, answers.length, 1)
      return Math.min(1, answers.filter((a) => a.correct === true).length / denom)
    }
    const p1 = accuracy(gd.player1Answers)
    const p2 = accuracy(gd.player2Answers)
    if (p1 !== null) {
      await recordAssignmentCompletion({ userId: match.player1Id, topicSlug: match.topicSlug, types: ['COMPETITIVE_PRACTICE'], score: p1 })
    }
    if (p2 !== null) {
      await recordAssignmentCompletion({ userId: match.player2Id, topicSlug: match.topicSlug, types: ['COMPETITIVE_PRACTICE'], score: p2 })
    }
  } catch (error) {
    console.error('[assignment-autocomplete] competitive recording failed:', error)
  }
}
