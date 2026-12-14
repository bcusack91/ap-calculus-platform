import { prisma } from '@/lib/prisma'
import { effectiveDailyLimits } from '@/lib/flashcard-daily-limits'
import { resolveUnlockContexts } from '@/lib/study-context'
import {
  SAT_VOCABULARY,
  SAT_VOCAB_LEGACY_TOPIC_SLUG,
  SAT_VOCAB_TOPIC_SLUG,
  vocabHeadword,
} from '@/data/flashcards/sat-vocabulary'

/**
 * SAT vocabulary trickle (owner decision 2026-12-14).
 *
 * The Words in Context deck holds ~295 word cards plus 13 strategy cards. Handing
 * all of them out when the topic unlocks buried students, so the WORD cards now
 * arrive in batches; the strategy cards still unlock with the topic as usual.
 *
 *   - Studying on their own: finishing Words in Context releases 30 words, and
 *     every other SAT topic unlocked (any track: Core Skills, regular, 700-800)
 *     releases 15 more. The target is recomputed from what the student holds,
 *     so repeated unlock calls never release twice.
 *   - In a class that teaches SAT (SAT is one of its courses, or it presented
 *     an SAT lesson): no automatic trickle. The teacher releases the next N
 *     words after a live session (to the students who attended) or from the
 *     class Assignments tab (to the whole class).
 *
 * Words are released in the deck's authored order (SAT_VOCABULARY: everyday
 * words in a secondary sense first), then any older single-word cards. A
 * "held" word is one the student has in ANY deck.
 */

export const SAT_COURSE_SLUG = 'sat-prep'
export const VOCAB_STARTER_WORDS = 30
export const VOCAB_WORDS_PER_TOPIC = 15
/** Upper bound for one teacher release. */
export const VOCAB_MAX_RELEASE = 100
export const VOCAB_TOPIC_SLUGS: readonly string[] = [SAT_VOCAB_TOPIC_SLUG, SAT_VOCAB_LEGACY_TOPIC_SLUG]

export function isVocabTopicSlug(slug: string): boolean {
  return VOCAB_TOPIC_SLUGS.includes(slug)
}

/**
 * A word card's front starts with one word ("**novel** (adj.)…", or an older
 * card's bare "Fervent"); a strategy card's front is a question or a sentence.
 */
export function isVocabWordFront(front: string): boolean {
  return /^[a-z][a-z'-]*$/.test(vocabHeadword(front))
}

const AUTHORED_RANK = new Map(SAT_VOCABULARY.map((w, i) => [w.word.toLowerCase(), i]))

/**
 * Split the deck's cards into word cards (in release order) and strategy cards.
 * Release order: the authored list first, then older single-word cards by
 * headword, then id as a final tiebreak.
 */
export function splitVocabDeck(cards: readonly { id: string; front: string }[]): { wordIds: string[]; strategyIds: string[] } {
  const words: { id: string; hw: string; rank: number }[] = []
  const strategyIds: string[] = []
  for (const c of cards) {
    if (!isVocabWordFront(c.front)) {
      strategyIds.push(c.id)
      continue
    }
    const hw = vocabHeadword(c.front)
    words.push({ id: c.id, hw, rank: AUTHORED_RANK.get(hw) ?? Number.MAX_SAFE_INTEGER })
  }
  words.sort((a, b) => a.rank - b.rank || a.hw.localeCompare(b.hw) || a.id.localeCompare(b.id))
  return { wordIds: words.map((w) => w.id), strategyIds }
}

/** How many words a self-studying student should hold. */
export function selfStudyVocabTarget(opts: { finishedWordsInContext: boolean; otherSatTopics: number }): number {
  return (opts.finishedWordsInContext ? VOCAB_STARTER_WORDS : 0) + VOCAB_WORDS_PER_TOPIC * Math.max(0, opts.otherSatTopics)
}

/** The next `count` words, in release order, that the student does not hold yet. */
export function nextVocabBatch(wordIds: readonly string[], held: ReadonlySet<string>, count: number): string[] {
  if (count <= 0) return []
  const out: string[] = []
  for (const id of wordIds) {
    if (held.has(id)) continue
    out.push(id)
    if (out.length >= count) break
  }
  return out
}

// ── Database ────────────────────────────────────────────────────────────────

let deckCache: { at: number; deck: { wordIds: string[]; strategyIds: string[] } } | null = null
const DECK_TTL_MS = 10 * 60 * 1000

/** The live deck, split and ordered (cached for 10 minutes; ~300 rows). */
export async function loadVocabDeck(): Promise<{ wordIds: string[]; strategyIds: string[] }> {
  if (deckCache && Date.now() - deckCache.at < DECK_TTL_MS) return deckCache.deck
  const cards = await prisma.flashcard.findMany({
    where: { topic: { slug: { in: [...VOCAB_TOPIC_SLUGS] } }, videoDeck: null },
    select: { id: true, front: true },
  })
  const deck = splitVocabDeck(cards)
  deckCache = { at: Date.now(), deck }
  return deck
}

/** Which of `ids` the student holds in any deck. */
async function heldAmong(userId: string, ids: readonly string[]): Promise<Set<string>> {
  if (ids.length === 0) return new Set()
  const rows = await prisma.flashcardProgress.findMany({
    where: { userId, flashcardId: { in: [...ids] } },
    select: { flashcardId: true },
    distinct: ['flashcardId'],
  })
  return new Set(rows.map((r) => r.flashcardId))
}

/** Of these classrooms, the ones that teach SAT: SAT is one of their courses, or they presented an SAT lesson. */
export async function satClassroomIds(classroomIds: readonly string[]): Promise<Set<string>> {
  if (classroomIds.length === 0) return new Set()
  const classes = await prisma.classroom.findMany({
    where: { id: { in: [...classroomIds] } },
    select: {
      id: true,
      courses: { select: { courseSlug: true } },
      liveSessions: { select: { decks: { select: { topicSlug: true } } } },
    },
  })
  const out = new Set<string>()
  const presentedBy = new Map<string, Set<string>>()
  for (const c of classes) {
    if (c.courses.some((x) => x.courseSlug === SAT_COURSE_SLUG)) {
      out.add(c.id)
      continue
    }
    const slugs = new Set(c.liveSessions.flatMap((s) => s.decks.map((d) => d.topicSlug)))
    if (slugs.size > 0) presentedBy.set(c.id, slugs)
  }
  if (presentedBy.size > 0) {
    const allSlugs = [...new Set([...presentedBy.values()].flatMap((s) => [...s]))]
    const satTopics = await prisma.topic.findMany({
      where: { slug: { in: allSlugs }, category: { course: { slug: SAT_COURSE_SLUG } } },
      select: { slug: true },
    })
    const sat = new Set(satTopics.map((t) => t.slug))
    for (const [id, slugs] of presentedBy) if ([...slugs].some((s) => sat.has(s))) out.add(id)
  }
  return out
}

/** Is the student in an active class that teaches SAT? Then their teacher releases vocabulary. */
export async function studentHasSatClass(userId: string): Promise<boolean> {
  const memberships = await prisma.classroomMember.findMany({
    where: { userId, isActive: true, classroom: { isActive: true } },
    select: { classroomId: true },
  })
  return (await satClassroomIds(memberships.map((m) => m.classroomId))).size > 0
}

export interface VocabReleaseResult {
  /** Words newly given to the student. */
  released: number
  /** Words the student holds after the release. */
  held: number
  /** Word cards in the deck. */
  total: number
}

/**
 * Give the student their next `count` words, in every deck the vocabulary
 * belongs in (personal, the SAT deck, SAT class decks) plus `extraContexts`
 * (the releasing teacher's class deck). New words drip at the student's
 * new-cards-per-day rate, like any unlock.
 */
export async function releaseVocabWords(userId: string, count: number, extraContexts: readonly string[] = []): Promise<VocabReleaseResult> {
  const { wordIds } = await loadVocabDeck()
  const held = await heldAmong(userId, wordIds)
  const batch = nextVocabBatch(wordIds, held, Math.min(count, VOCAB_MAX_RELEASE))
  if (batch.length === 0) return { released: 0, held: held.size, total: wordIds.length }

  const [{ contexts }, user] = await Promise.all([
    resolveUnlockContexts(userId, SAT_COURSE_SLUG, VOCAB_TOPIC_SLUGS),
    prisma.user.findUnique({ where: { id: userId }, select: { flashcardNewPerDay: true } }),
  ])
  const { newPerDay } = effectiveDailyLimits(user)
  const DAY_MS = 24 * 60 * 60 * 1000
  const now = new Date()
  for (const context of new Set([...contexts, ...extraContexts])) {
    await prisma.flashcardProgress.createMany({
      data: batch.map((flashcardId, i) => ({
        userId,
        flashcardId,
        context,
        easeFactor: 2.5,
        interval: 0,
        repetitions: 0,
        nextReview: new Date(now.getTime() + Math.floor(i / newPerDay) * DAY_MS),
        lastReviewed: now,
        reviewCount: 0,
      })),
      skipDuplicates: true,
    })
  }
  return { released: batch.length, held: held.size + batch.length, total: wordIds.length }
}

/**
 * Finished Words in Context: holds one of its strategy cards (the topic unlock
 * hands them out), or took its exit quiz under either slug (students who
 * finished before the strategy cards existed hold none).
 */
async function hasFinishedWordsInContext(userId: string, strategyIds: readonly string[]): Promise<boolean> {
  const [card, quiz] = await Promise.all([
    strategyIds.length > 0
      ? prisma.flashcardProgress.findFirst({ where: { userId, flashcardId: { in: [...strategyIds] } }, select: { id: true } })
      : null,
    prisma.exitQuizAttempt.findFirst({ where: { userId, topicSlug: { in: [...VOCAB_TOPIC_SLUGS] } }, select: { id: true } }),
  ])
  return card !== null || quiz !== null
}

export interface VocabProgress {
  /** Words the student holds, in any deck. */
  held: number
  total: number
  /** True when a teacher releases the student's words (a class that teaches SAT). */
  teacherReleases: boolean
  /** The student has unlocked at least one SAT card, so the line is worth showing. */
  studiesSat: boolean
}

/** What the student sees about their vocabulary on the flashcard review page. */
export async function vocabProgressFor(userId: string): Promise<VocabProgress> {
  const { wordIds } = await loadVocabDeck()
  const [held, teacherReleases, satCard] = await Promise.all([
    heldAmong(userId, wordIds),
    studentHasSatClass(userId),
    prisma.flashcardProgress.findFirst({
      where: { userId, flashcard: { topic: { category: { course: { slug: SAT_COURSE_SLUG } } } } },
      select: { id: true },
    }),
  ])
  return { held: held.size, total: wordIds.length, teacherReleases, studiesSat: satCard !== null || teacherReleases }
}

/**
 * Self-study trickle: top the student up to the words they have earned. Runs
 * after any SAT topic unlock; a no-op for students in a class that teaches SAT
 * (their teacher releases words). Returns how many words were released.
 */
export async function trickleVocabForSelfStudy(userId: string): Promise<number> {
  if (await studentHasSatClass(userId)) return 0
  const { wordIds, strategyIds } = await loadVocabDeck()
  const [finishedWordsInContext, otherSatTopics, held] = await Promise.all([
    hasFinishedWordsInContext(userId, strategyIds),
    prisma.topic.count({
      where: {
        slug: { notIn: [...VOCAB_TOPIC_SLUGS] },
        category: { course: { slug: SAT_COURSE_SLUG } },
        flashcards: { some: { progress: { some: { userId } } } },
      },
    }),
    heldAmong(userId, wordIds),
  ])
  const owed = selfStudyVocabTarget({ finishedWordsInContext, otherSatTopics }) - held.size
  if (owed <= 0) return 0
  return (await releaseVocabWords(userId, owed)).released
}
