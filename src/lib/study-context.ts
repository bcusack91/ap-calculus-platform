import { prisma } from '@/lib/prisma'
import { coursesContaining } from '@/lib/course-includes'

/**
 * Study contexts — independent flashcard decks per "study mode".
 *
 * A context key is one of:
 *   'personal'            — the default deck (all pre-existing progress lives here)
 *   'class:<classroomId>' — a classroom the student belongs to (or teaches)
 *   'course:<courseSlug>' — a self-created course study mode (e.g. MCAT mode)
 *
 * The ACTIVE context lives on User.studyContext and is resolved SERVER-side by
 * every flashcard read/write (never trusted from the client), so switching
 * modes instantly re-scopes the review queue, due counts, topic sessions, and
 * lesson-completion unlocks. FlashcardProgress rows are keyed
 * (userId, flashcardId, context): the same card can be "new" in a fresh MCAT
 * class even if mastered long ago in the personal deck — which is the point.
 */

export const PERSONAL_CONTEXT = 'personal'

export function isClassContext(key: string): boolean {
  return key.startsWith('class:')
}
export function isCourseContext(key: string): boolean {
  return key.startsWith('course:')
}

/**
 * The user's effective active context. Falls back to 'personal' when the
 * stored context no longer validates (kicked from the class, deleted course)
 * — without writing back, so rejoining the class restores that deck.
 */
export async function getActiveStudyContext(userId: string): Promise<string> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { studyContext: true },
  })
  const key = user?.studyContext || PERSONAL_CONTEXT
  return (await validateContext(userId, key)) ? key : PERSONAL_CONTEXT
}

/** True when `key` is a context this user may study in right now. */
export async function validateContext(userId: string, key: string): Promise<boolean> {
  if (key === PERSONAL_CONTEXT) return true
  if (isClassContext(key)) {
    const classroomId = key.slice('class:'.length)
    if (!classroomId) return false
    const [member, classroom, coTeacher] = await Promise.all([
      prisma.classroomMember.findUnique({
        where: { classroomId_userId: { classroomId, userId } },
        select: { isActive: true },
      }),
      prisma.classroom.findUnique({ where: { id: classroomId }, select: { teacherId: true, isActive: true } }),
      prisma.classroomCoTeacher.findUnique({
        where: { classroomId_userId: { classroomId, userId } },
        select: { id: true },
      }),
    ])
    if (!classroom?.isActive) return false
    return !!member?.isActive || classroom.teacherId === userId || !!coTeacher
  }
  if (isCourseContext(key)) {
    const slug = key.slice('course:'.length)
    if (!slug) return false
    const course = await prisma.course.findUnique({ where: { slug }, select: { id: true } })
    return !!course
  }
  return false
}

/** The course slug behind a `course:<slug>` key (null for other kinds). */
export function courseSlugOfContext(key: string): string | null {
  return isCourseContext(key) ? key.slice('course:'.length) || null : null
}

/**
 * Which decks a topic's cards belong in.
 *
 * Owner, 2026-12-07 (students who take several classes with one teacher):
 * a card earned anywhere is filed in THREE places, so a student can review
 * one class, one subject, or everything:
 *   - `personal` ALWAYS — the "everything" deck.
 *   - the topic's OWN `course:<slug>` deck ALWAYS (the subject deck, e.g.
 *     "SAT Prep"). Never another course's deck: studying SAT while "MCAT
 *     Prep" was active used to file SAT cards into the MCAT deck.
 *   - every CLASS deck the topic belongs to (`classContexts`, see
 *     classDecksForTopic): a class that presented the topic to the student or
 *     that teaches the topic's course, plus the active deck when it is a
 *     class deck (a classroom may span courses).
 *   - the deck of a course that INCLUDES the topic's course
 *     (src/lib/course-includes.ts: AP Calculus BC for an AB topic), when the
 *     student has that deck or it is active.
 * `hasTopicCourseMode` is kept for callers and no longer changes the result.
 */
export function unlockTargetContexts(opts: {
  activeContext: string
  topicCourseSlug?: string | null
  hasTopicCourseMode?: boolean
  containingCourseModes?: string[]
  classContexts?: string[]
}): string[] {
  const { activeContext, topicCourseSlug, containingCourseModes = [], classContexts = [] } = opts
  const targets = new Set<string>([PERSONAL_CONTEXT])
  if (topicCourseSlug) {
    targets.add(`course:${topicCourseSlug}`)
    for (const container of coursesContaining(topicCourseSlug).slice(1)) {
      const key = `course:${container}`
      if (containingCourseModes.includes(container) || activeContext === key) targets.add(key)
    }
  }
  for (const key of classContexts) if (isClassContext(key)) targets.add(key)
  if (isClassContext(activeContext)) targets.add(activeContext)
  return [...targets]
}

/** What decides whether a class deck holds a topic's cards (one row per active class of the student). */
export interface StudentClassDeck {
  classroomId: string
  /** Course slugs assigned to the class. */
  courses: ReadonlySet<string>
  /** Topic slugs whose slide deck the class presented in a session this student attended. */
  presented: ReadonlySet<string>
}

/**
 * The courses a class teaches: the ones ticked in its settings, plus ASVAB for
 * a class whose Subject is "ASVAB" (teachers fill in the subject and stop there).
 */
export function classCourseSlugs(c: { subject?: string | null; courses: readonly { courseSlug: string }[] }): string[] {
  const slugs = c.courses.map((x) => x.courseSlug)
  if (c.subject?.trim().toUpperCase() === 'ASVAB' && !slugs.includes('asvab')) slugs.push('asvab')
  return slugs
}

/** The student's active classes, with what each one teaches and has presented to them. */
export async function studentClassDecks(userId: string): Promise<StudentClassDeck[]> {
  const memberships = await prisma.classroomMember.findMany({
    where: { userId, isActive: true, classroom: { isActive: true } },
    select: { classroomId: true, classroom: { select: { subject: true, courses: { select: { courseSlug: true } } } } },
  })
  if (memberships.length === 0) return []
  const decks = await prisma.slideDeck.findMany({
    where: { session: { classroomId: { in: memberships.map((m) => m.classroomId) }, attendance: { some: { userId } } } },
    select: { topicSlug: true, session: { select: { classroomId: true } } },
  })
  return memberships.map((m) => ({
    classroomId: m.classroomId,
    courses: new Set(classCourseSlugs(m.classroom)),
    presented: new Set(decks.filter((d) => d.session.classroomId === m.classroomId).map((d) => d.topicSlug)),
  }))
}

/**
 * The class decks a topic's cards belong in: a class that teaches the topic's
 * course, or that presented the topic (under this slug or a retired slug it
 * replaced, `topicSlugs`) in a session the student attended.
 */
export function classDecksForTopic(classes: readonly StudentClassDeck[], topicCourseSlug: string | null | undefined, topicSlugs: readonly string[]): string[] {
  return classes
    .filter((c) => (topicCourseSlug && c.courses.has(topicCourseSlug)) || topicSlugs.some((s) => c.presented.has(s)))
    .map((c) => `class:${c.classroomId}`)
}

/**
 * `unlockTargetContexts` with the lookups it needs: the student's active
 * deck, the containing-course decks they have, and their classes. Pass the
 * topic's slug(s) (`topicSlugs`: the slug and any retired slug it replaced)
 * so a class that presented the topic gets its cards.
 */
export async function resolveUnlockContexts(
  userId: string,
  topicCourseSlug: string | null | undefined,
  topicSlugs: readonly string[] = [],
): Promise<{ contexts: string[]; activeContext: string }> {
  const [activeContext, user, classes] = await Promise.all([
    getActiveStudyContext(userId),
    prisma.user.findUnique({ where: { id: userId }, select: { studyContext: true } }),
    studentClassDecks(userId),
  ])
  const hasMode = async (course: string) => {
    const key = `course:${course}`
    return (
      user?.studyContext === key ||
      (await prisma.flashcardProgress.findFirst({ where: { userId, context: key }, select: { id: true } })) !== null
    )
  }
  const containingCourseModes: string[] = []
  if (topicCourseSlug) {
    for (const container of coursesContaining(topicCourseSlug).slice(1)) {
      if (await hasMode(container)) containingCourseModes.push(container)
    }
  }
  return {
    contexts: unlockTargetContexts({
      activeContext,
      topicCourseSlug,
      containingCourseModes,
      classContexts: classDecksForTopic(classes, topicCourseSlug, topicSlugs),
    }),
    activeContext,
  }
}

export interface StudyContextOption {
  key: string
  label: string
  kind: 'personal' | 'class' | 'course'
  cardCount?: number
}

/**
 * Every context available to this user: personal, their active classes, and
 * course modes they've already started (distinct course: keys in progress) —
 * PLUS the currently ACTIVE course mode even when it has no progress rows yet.
 * Without that last rule a freshly created course mode (zero cards studied)
 * was missing from this list, so the switcher's <select> couldn't display the
 * active value and silently showed "Personal" while the deck was actually
 * scoped to the new mode.
 */
export async function listStudyContexts(userId: string): Promise<StudyContextOption[]> {
  const [memberships, teaching, coTeaching, usedContexts, user] = await Promise.all([
    prisma.classroomMember.findMany({
      where: { userId, isActive: true, classroom: { isActive: true } },
      select: { classroom: { select: { id: true, name: true } } },
    }),
    prisma.classroom.findMany({
      where: { teacherId: userId, isActive: true },
      select: { id: true, name: true },
    }),
    prisma.classroomCoTeacher.findMany({
      where: { userId, classroom: { isActive: true } },
      select: { classroom: { select: { id: true, name: true } } },
    }),
    prisma.flashcardProgress.groupBy({
      by: ['context'],
      where: { userId },
      _count: { _all: true },
    }),
    prisma.user.findUnique({ where: { id: userId }, select: { studyContext: true } }),
  ])

  const countByKey = new Map(usedContexts.map(u => [u.context, u._count._all]))
  const options: StudyContextOption[] = [
    { key: PERSONAL_CONTEXT, label: 'Personal (everything)', kind: 'personal', cardCount: countByKey.get(PERSONAL_CONTEXT) ?? 0 },
  ]

  const classrooms = new Map<string, string>()
  for (const m of memberships) classrooms.set(m.classroom.id, m.classroom.name)
  for (const c of teaching) classrooms.set(c.id, c.name)
  for (const c of coTeaching) classrooms.set(c.classroom.id, c.classroom.name)
  for (const [id, name] of classrooms) {
    options.push({ key: `class:${id}`, label: name, kind: 'class', cardCount: countByKey.get(`class:${id}`) ?? 0 })
  }

  // Course modes already in use (started via the switcher at some point),
  // plus the active one even if it's brand new with no progress rows.
  const courseSlugSet = new Set(
    [...countByKey.keys()].filter(isCourseContext).map(k => k.slice('course:'.length)),
  )
  const activeKey = user?.studyContext ?? ''
  if (isCourseContext(activeKey)) courseSlugSet.add(activeKey.slice('course:'.length))
  const courseSlugs = [...courseSlugSet]
  if (courseSlugs.length > 0) {
    const courses = await prisma.course.findMany({
      where: { slug: { in: courseSlugs } },
      select: { slug: true, name: true },
    })
    const nameBySlug = new Map(courses.map(c => [c.slug, c.name]))
    for (const slug of courseSlugs) {
      options.push({
        key: `course:${slug}`,
        label: `${nameBySlug.get(slug) ?? slug} (study mode)`,
        kind: 'course',
        cardCount: countByKey.get(`course:${slug}`) ?? 0,
      })
    }
  }

  return options
}
