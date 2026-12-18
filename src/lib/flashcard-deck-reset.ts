import { prisma } from '@/lib/prisma'
import { coursesContaining, courseTopicWhere } from '@/lib/course-includes'
import { courseSlugOfContext } from '@/lib/study-context'
import { ALL_SUBJECTS, type DeckResetMode } from '@/lib/flashcard-deck-reset-shared'

export { ALL_SUBJECTS, DECK_RESET_CONFIRM_WORD, DECK_RESET_MODES, isDeckResetConfirmed, type DeckResetMode } from '@/lib/flashcard-deck-reset-shared'

/**
 * "Reset deck" (owner, 2026-12-18). A student resets one subject's cards, or
 * every subject's, in all of their decks at once (Personal, the subject deck
 * and class decks hold copies of the same card, and a review in one is copied
 * to the others, so resetting one deck alone would be undone by the next
 * review or deck sync). Review history (FlashcardReviewLog) is kept, so study
 * time, streaks and class reports stay true.
 *
 * Two kinds, and the student picks one explicitly:
 *  - 'empty': the cards leave the decks. A topic's cards come back only
 *    through work done after the reset: taking its exit quiz again (which also
 *    returns the cards of videos already finished), or finishing a video not
 *    finished before. Old quizzes, lessons and videos no longer count, which
 *    is why the reset is recorded (FlashcardDeckReset) and maybeUnlockFlashcards
 *    asks lastEmptyResetAt.
 *  - 'fresh': every card stays but is new again, as if never studied. New
 *    cards are introduced up to the student's daily new-card limit.
 */


/**
 * Does a reset of `resetCourseSlug` cover a topic of `topicCourseSlug`? A
 * reset of every subject covers all; a course's reset covers its own topics
 * and the topics of courses it includes (AP Calculus BC holds the AB topics),
 * the same set courseTopicWhere selects.
 */
export function resetCoversCourse(resetCourseSlug: string, topicCourseSlug: string | null | undefined): boolean {
  if (resetCourseSlug === ALL_SUBJECTS) return true
  if (!topicCourseSlug) return false
  return coursesContaining(topicCourseSlug).includes(resetCourseSlug)
}

/** When the student last emptied cards that include this course's topics (null if never). */
export async function lastEmptyResetAt(userId: string, topicCourseSlug: string | null | undefined): Promise<Date | null> {
  const resets = await prisma.flashcardDeckReset.findMany({
    where: { userId, mode: 'empty' },
    orderBy: { resetAt: 'desc' },
    select: { courseSlug: true, resetAt: true },
    take: 50,
  })
  return resets.find((r) => resetCoversCourse(r.courseSlug, topicCourseSlug))?.resetAt ?? null
}

export interface DeckResetSubject {
  courseSlug: string
  name: string
  /** Distinct cards the student holds in this subject (across decks). */
  cards: number
}

/** The subjects the student holds cards in, largest first, plus which one their current deck is. */
export async function deckResetSubjects(userId: string): Promise<DeckResetSubject[]> {
  const rows = await prisma.flashcardProgress.findMany({
    where: { userId },
    distinct: ['flashcardId'],
    select: { flashcard: { select: { topic: { select: { category: { select: { course: { select: { slug: true, name: true } } } } } } } } },
  })
  const bySlug = new Map<string, DeckResetSubject>()
  for (const r of rows) {
    const course = r.flashcard.topic.category?.course
    if (!course) continue
    const cur = bySlug.get(course.slug) ?? { courseSlug: course.slug, name: course.name, cards: 0 }
    cur.cards++
    bySlug.set(course.slug, cur)
  }
  return [...bySlug.values()].sort((a, b) => b.cards - a.cards || a.name.localeCompare(b.name))
}

/** The subject a deck is about, if it is a subject deck (Personal and class decks are not). */
export function defaultResetSubject(activeContext: string, subjects: readonly DeckResetSubject[]): string | null {
  const slug = courseSlugOfContext(activeContext)
  return slug && subjects.some((s) => s.courseSlug === slug) ? slug : null
}

/** A card's progress as if it had never been studied. */
export function freshProgressFields(now: Date) {
  return {
    easeFactor: 2.5,
    interval: 0,
    isMinuteInterval: false,
    repetitions: 0,
    reviewCount: 0,
    nextReview: now,
    lastReviewed: now,
    fsrsStability: null,
    fsrsDifficulty: null,
  }
}

export interface DeckResetResult {
  mode: DeckResetMode
  courseSlug: string
  /** Distinct cards reset. */
  cards: number
}

/**
 * Reset the student's cards of one subject (`courseSlug`) or of every subject
 * (ALL_SUBJECTS), in every deck they hold them in. Their own written cards
 * (UserFlashcard) are a separate deck and are not touched.
 */
export async function resetFlashcardDeck(userId: string, courseSlug: string, mode: DeckResetMode): Promise<DeckResetResult> {
  const scope = courseSlug === ALL_SUBJECTS ? { userId } : { userId, flashcard: { topic: courseTopicWhere(courseSlug) } }
  const held = await prisma.flashcardProgress.findMany({ where: scope, distinct: ['flashcardId'], select: { flashcardId: true } })
  const ids = held.map((h) => h.flashcardId)
  const now = new Date()
  await prisma.$transaction(async (tx) => {
    for (let i = 0; i < ids.length; i += 1000) {
      const where = { userId, flashcardId: { in: ids.slice(i, i + 1000) } }
      if (mode === 'empty') await tx.flashcardProgress.deleteMany({ where })
      else await tx.flashcardProgress.updateMany({ where, data: freshProgressFields(now) })
    }
    await tx.flashcardDeckReset.create({ data: { userId, courseSlug, mode, cards: ids.length, resetAt: now } })
  })
  return { mode, courseSlug, cards: ids.length }
}
