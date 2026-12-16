import { prisma } from '@/lib/prisma'
import { effectiveDailyLimits } from '@/lib/flashcard-daily-limits'
import { classCourseSlugs, resolveUnlockContexts } from '@/lib/study-context'
import {
  SAT_VOCABULARY,
  SAT_VOCAB_LEGACY_TOPIC_SLUG,
  SAT_VOCAB_TOPIC_SLUG,
  vocabHeadword,
} from '@/data/flashcards/sat-vocabulary'
import { ASVAB_VOCABULARY, ASVAB_VOCAB_TOPIC_SLUG } from '@/data/flashcards/asvab-vocabulary'

/**
 * Vocabulary decks that arrive in batches (SAT: owner decision 2026-12-14;
 * ASVAB: 2026-12-16).
 *
 * Handing out a whole word deck when its topic unlocks buried students, so the
 * WORD cards arrive in batches; the topic's strategy cards still unlock with
 * the topic as usual.
 *
 *   - Studying on their own: finishing the deck's topic (SAT Words in Context,
 *     ASVAB Vocabulary in Context) releases `starter` words, and every other
 *     topic of that course unlocked releases `perTopic` more. The target is
 *     recomputed from what the student holds, so repeated unlock calls never
 *     release twice.
 *   - In a class that teaches the course (it is one of the class's courses, or
 *     the class presented one of its lessons): no automatic trickle. The
 *     teacher releases the next N words after a live session (to the students
 *     who attended) or from the class Assignments tab (to the whole class).
 *
 * Words are released in the deck's authored order (SAT: everyday words in a
 * secondary sense first; ASVAB: most common first), then any older single-word
 * SAT cards. A "held" word is one the student has in ANY deck.
 */

export const SAT_COURSE_SLUG = 'sat-prep'
export const ASVAB_COURSE_SLUG = 'asvab'
/** Upper bound for one teacher release. */
export const VOCAB_MAX_RELEASE = 100

export type VocabDeckKey = 'sat' | 'asvab'

export interface VocabDeckInfo {
  key: VocabDeckKey
  /** Shown to students and teachers: "SAT vocabulary". */
  label: string
  courseSlug: string
  /** The topic the word cards sit on, plus any retired slug they used to sit on. */
  topicSlugs: readonly string[]
  topicTitle: string
  /** How the deck is ordered, for the teacher's box. */
  orderNote: string
  starter: number
  perTopic: number
  /** Word card (trickled) or strategy card (unlocks with the topic)? */
  isWord: (card: { id: string; front: string }) => boolean
}

/**
 * A word card's front starts with one word ("**novel** (adj.)…", or an older
 * card's bare "Fervent"); a strategy card's front is a question or a sentence.
 * Right for the SAT deck only: ASVAB has a strategy card "Brief (as a verb)".
 */
export function isVocabWordFront(front: string): boolean {
  return /^[a-z][a-z'-]*$/.test(vocabHeadword(front))
}

export const VOCAB_DECKS: Record<VocabDeckKey, VocabDeckInfo> = {
  sat: {
    key: 'sat',
    label: 'SAT',
    courseSlug: SAT_COURSE_SLUG,
    topicSlugs: [SAT_VOCAB_TOPIC_SLUG, SAT_VOCAB_LEGACY_TOPIC_SLUG],
    topicTitle: 'Words in Context',
    orderNote: 'everyday words used in a second sense come first',
    starter: 30,
    perTopic: 15,
    isWord: (c) => isVocabWordFront(c.front),
  },
  asvab: {
    key: 'asvab',
    label: 'ASVAB',
    courseSlug: ASVAB_COURSE_SLUG,
    topicSlugs: [ASVAB_VOCAB_TOPIC_SLUG],
    topicTitle: 'Vocabulary in Context',
    orderNote: 'the most common words come first',
    starter: 30,
    perTopic: 10,
    isWord: (c) => c.id.startsWith('asvab-vocab-'),
  },
}
export const VOCAB_DECK_KEYS = Object.keys(VOCAB_DECKS) as VocabDeckKey[]

export function isVocabDeckKey(v: unknown): v is VocabDeckKey {
  return typeof v === 'string' && Object.hasOwn(VOCAB_DECKS, v)
}

/** The vocabulary deck a course's students get, if it has one. */
export function vocabDeckForCourse(courseSlug: string | null | undefined): VocabDeckInfo | null {
  return VOCAB_DECK_KEYS.map((k) => VOCAB_DECKS[k]).find((d) => d.courseSlug === courseSlug) ?? null
}

/** A topic's cards without the words that arrive in batches (every card, for a topic with no word deck). */
export function withoutVocabWords<T extends { id: string; front: string }>(topicSlug: string, cards: readonly T[]): T[] {
  const deck = VOCAB_DECK_KEYS.map((k) => VOCAB_DECKS[k]).find((d) => d.topicSlugs.includes(topicSlug))
  return deck ? cards.filter((c) => !deck.isWord(c)) : [...cards]
}

/** Each deck's authored order, by headword. */
const RANK: Record<VocabDeckKey, Map<string, number>> = {
  sat: new Map(SAT_VOCABULARY.map((w, i) => [w.word.toLowerCase(), i])),
  asvab: new Map(ASVAB_VOCABULARY.map((w, i) => [w.word.toLowerCase(), i])),
}

/**
 * Split a deck's cards into word cards (in release order) and strategy cards.
 * Release order: the authored list first, then older single-word cards by
 * headword, then id as a final tiebreak.
 */
export function splitVocabDeck(cards: readonly { id: string; front: string }[], key: VocabDeckKey = 'sat'): { wordIds: string[]; strategyIds: string[] } {
  const words: { id: string; hw: string; rank: number }[] = []
  const strategyIds: string[] = []
  for (const c of cards) {
    if (!VOCAB_DECKS[key].isWord(c)) {
      strategyIds.push(c.id)
      continue
    }
    const hw = vocabHeadword(c.front)
    words.push({ id: c.id, hw, rank: RANK[key].get(hw) ?? Number.MAX_SAFE_INTEGER })
  }
  words.sort((a, b) => a.rank - b.rank || a.hw.localeCompare(b.hw) || a.id.localeCompare(b.id))
  return { wordIds: words.map((w) => w.id), strategyIds }
}

/** How many words a self-studying student should hold. */
export function selfStudyVocabTarget(opts: { finishedVocabTopic: boolean; otherTopics: number }, key: VocabDeckKey = 'sat'): number {
  const { starter, perTopic } = VOCAB_DECKS[key]
  return (opts.finishedVocabTopic ? starter : 0) + perTopic * Math.max(0, opts.otherTopics)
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

interface LoadedVocabDeck {
  /** Word cards in release order. */
  wordIds: string[]
  strategyIds: string[]
  /** Word card id to its word. */
  headwords: ReadonlyMap<string, string>
}
const deckCache = new Map<VocabDeckKey, { at: number; deck: LoadedVocabDeck }>()
const DECK_TTL_MS = 10 * 60 * 1000

/** The live deck, split and ordered (cached for 10 minutes; ~300 rows). */
export async function loadVocabDeck(key: VocabDeckKey): Promise<LoadedVocabDeck> {
  const hit = deckCache.get(key)
  if (hit && Date.now() - hit.at < DECK_TTL_MS) return hit.deck
  const cards = await prisma.flashcard.findMany({
    where: { topic: { slug: { in: [...VOCAB_DECKS[key].topicSlugs] } }, videoDeck: null },
    select: { id: true, front: true },
  })
  const split = splitVocabDeck(cards, key)
  const words = new Set(split.wordIds)
  const deck = { ...split, headwords: new Map(cards.filter((c) => words.has(c.id)).map((c) => [c.id, vocabHeadword(c.front)])) }
  deckCache.set(key, { at: Date.now(), deck })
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

/** Of these classrooms, the ones that teach the deck's course: it is one of their courses, or they presented one of its lessons. */
export async function vocabClassroomIds(classroomIds: readonly string[], key: VocabDeckKey): Promise<Set<string>> {
  const { courseSlug } = VOCAB_DECKS[key]
  if (classroomIds.length === 0) return new Set()
  const classes = await prisma.classroom.findMany({
    where: { id: { in: [...classroomIds] } },
    select: {
      id: true,
      subject: true,
      courses: { select: { courseSlug: true } },
      liveSessions: { select: { decks: { select: { topicSlug: true } } } },
    },
  })
  const out = new Set<string>()
  const presentedBy = new Map<string, Set<string>>()
  for (const c of classes) {
    if (classCourseSlugs(c).includes(courseSlug)) {
      out.add(c.id)
      continue
    }
    const slugs = new Set(c.liveSessions.flatMap((s) => s.decks.map((d) => d.topicSlug)))
    if (slugs.size > 0) presentedBy.set(c.id, slugs)
  }
  if (presentedBy.size > 0) {
    const allSlugs = [...new Set([...presentedBy.values()].flatMap((s) => [...s]))]
    const topics = await prisma.topic.findMany({
      where: { slug: { in: allSlugs }, category: { course: { slug: courseSlug } } },
      select: { slug: true },
    })
    const taught = new Set(topics.map((t) => t.slug))
    for (const [id, slugs] of presentedBy) if ([...slugs].some((s) => taught.has(s))) out.add(id)
  }
  return out
}

/** Is the student in an active class that teaches the deck's course? Then their teacher releases vocabulary. */
export async function studentHasVocabClass(userId: string, key: VocabDeckKey): Promise<boolean> {
  const memberships = await prisma.classroomMember.findMany({
    where: { userId, isActive: true, classroom: { isActive: true } },
    select: { classroomId: true },
  })
  return (await vocabClassroomIds(memberships.map((m) => m.classroomId), key)).size > 0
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
 * belongs in (personal, the course deck, its class decks) plus `extraContexts`
 * (the releasing teacher's class deck). New words drip at the student's
 * new-cards-per-day rate, like any unlock.
 */
export async function releaseVocabWords(userId: string, count: number, key: VocabDeckKey, extraContexts: readonly string[] = []): Promise<VocabReleaseResult> {
  const { wordIds } = await loadVocabDeck(key)
  const held = await heldAmong(userId, wordIds)
  const batch = nextVocabBatch(wordIds, held, Math.min(count, VOCAB_MAX_RELEASE))
  await giveWords(userId, batch, key, extraContexts)
  return { released: batch.length, held: held.size + batch.length, total: wordIds.length }
}

/** File these words in the student's decks, the first day's worth due now and the rest in daily waves. */
async function giveWords(userId: string, batch: readonly string[], key: VocabDeckKey, extraContexts: readonly string[]): Promise<void> {
  if (batch.length === 0) return
  const [{ contexts }, user] = await Promise.all([
    resolveUnlockContexts(userId, VOCAB_DECKS[key].courseSlug, VOCAB_DECKS[key].topicSlugs),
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
}

// ── The class's words ───────────────────────────────────────────────────────

/**
 * The words a class has been given, in release order. `heldBy` is each active
 * student's words in THIS class's deck: a teacher's release or catch-up files
 * them there, while words a student earned alone before joining are only in
 * their own decks and never count. A word counts once it reached two students
 * (one, if only one has any) and at least a quarter of the class, so extra
 * words given to one student stay theirs, and a batch for the few who came to
 * a lesson still counts.
 */
export function wordsClassWasGiven(wordIds: readonly string[], heldBy: ReadonlyMap<string, ReadonlySet<string>>): string[] {
  const holders = [...heldBy.values()].filter((s) => s.size > 0)
  if (holders.length === 0) return []
  const need = Math.max(Math.min(2, holders.length), Math.ceil(heldBy.size / 4))
  return wordIds.filter((id) => holders.filter((s) => s.has(id)).length >= need)
}

/** Which of a deck's words each of these students holds, in any deck or in one. */
async function holdingsOf(userIds: readonly string[], wordIds: readonly string[], context?: string): Promise<Map<string, Set<string>>> {
  const out = new Map<string, Set<string>>(userIds.map((id) => [id, new Set()]))
  if (userIds.length === 0 || wordIds.length === 0) return out
  const rows = await prisma.flashcardProgress.findMany({
    where: { userId: { in: [...userIds] }, flashcardId: { in: [...wordIds] }, ...(context ? { context } : {}) },
    select: { userId: true, flashcardId: true },
    distinct: ['userId', 'flashcardId'],
  })
  for (const r of rows) out.get(r.userId)?.add(r.flashcardId)
  return out
}

/** The class's words for one deck, judged by its active students (leaving out `except`, the ones just arriving). */
export async function classVocabWordIds(classroomId: string, key: VocabDeckKey, except: readonly string[] = []): Promise<string[]> {
  const { wordIds } = await loadVocabDeck(key)
  const members = await prisma.classroomMember.findMany({
    where: { classroomId, isActive: true, userId: { notIn: [...except] } },
    select: { userId: true },
  })
  return wordsClassWasGiven(wordIds, await holdingsOf(members.map((m) => m.userId), wordIds, `class:${classroomId}`))
}

/**
 * Bring students level with their class (owner, 2026-12-16: "students who join
 * late have their deck updated to match the rest of the class"): each gets the
 * class's words they don't have. Run when they join, or from the teacher's
 * vocabulary box. Returns how many words each student received.
 */
export async function catchUpClassVocab(classroomId: string, userIds: readonly string[], opts: { arriving?: boolean; only?: VocabDeckKey } = {}): Promise<Map<string, number>> {
  const given = new Map<string, number>(userIds.map((id) => [id, 0]))
  for (const key of opts.only ? [opts.only] : VOCAB_DECK_KEYS) {
    if (!(await vocabClassroomIds([classroomId], key)).has(classroomId)) continue
    const classWords = await classVocabWordIds(classroomId, key, opts.arriving ? userIds : [])
    if (classWords.length === 0) continue
    const held = await holdingsOf(userIds, classWords)
    for (const userId of userIds) {
      const missing = classWords.filter((id) => !held.get(userId)!.has(id))
      await giveWords(userId, missing, key, [`class:${classroomId}`])
      given.set(userId, given.get(userId)! + missing.length)
    }
  }
  return given
}

/**
 * Finished the deck's topic: holds one of its strategy cards (the topic unlock
 * hands them out), or took its exit quiz under any of its slugs (SAT students
 * who finished before the strategy cards existed hold none).
 */
async function hasFinishedVocabTopic(userId: string, strategyIds: readonly string[], key: VocabDeckKey): Promise<boolean> {
  const [card, quiz] = await Promise.all([
    strategyIds.length > 0
      ? prisma.flashcardProgress.findFirst({ where: { userId, flashcardId: { in: [...strategyIds] } }, select: { id: true } })
      : null,
    prisma.exitQuizAttempt.findFirst({ where: { userId, topicSlug: { in: [...VOCAB_DECKS[key].topicSlugs] } }, select: { id: true } }),
  ])
  return card !== null || quiz !== null
}

export interface VocabProgress {
  key: VocabDeckKey
  label: string
  topicTitle: string
  topicSlug: string
  starter: number
  perTopic: number
  /** Words the student holds, in any deck. */
  held: number
  total: number
  /** True when a teacher releases the student's words (a class that teaches the course). */
  teacherReleases: boolean
}

/**
 * What the student sees about their vocabulary on the flashcard review page:
 * one entry per deck whose course they study (they hold one of its cards, or
 * are in a class that teaches it).
 */
export async function vocabProgressFor(userId: string): Promise<VocabProgress[]> {
  const all = await Promise.all(
    VOCAB_DECK_KEYS.map(async (key): Promise<VocabProgress | null> => {
      const { label, topicTitle, topicSlugs, starter, perTopic, courseSlug } = VOCAB_DECKS[key]
      const { wordIds } = await loadVocabDeck(key)
      const [held, teacherReleases, courseCard] = await Promise.all([
        heldAmong(userId, wordIds),
        studentHasVocabClass(userId, key),
        prisma.flashcardProgress.findFirst({
          where: { userId, flashcard: { topic: { category: { course: { slug: courseSlug } } } } },
          select: { id: true },
        }),
      ])
      if (wordIds.length === 0 || (!courseCard && !teacherReleases)) return null
      return { key, label, topicTitle, topicSlug: topicSlugs[0], starter, perTopic, held: held.size, total: wordIds.length, teacherReleases }
    }),
  )
  return all.filter((p): p is VocabProgress => p !== null)
}

/**
 * Self-study trickle: top the student up to the words they have earned. Runs
 * after any unlock of a topic in the deck's course; a no-op for students in a
 * class that teaches it (their teacher releases words). Returns how many words
 * were released.
 */
export async function trickleVocabForSelfStudy(userId: string, key: VocabDeckKey): Promise<number> {
  if (await studentHasVocabClass(userId, key)) return 0
  const { courseSlug, topicSlugs } = VOCAB_DECKS[key]
  const { wordIds, strategyIds } = await loadVocabDeck(key)
  const [finishedVocabTopic, otherTopics, held] = await Promise.all([
    hasFinishedVocabTopic(userId, strategyIds, key),
    prisma.topic.count({
      where: {
        slug: { notIn: [...topicSlugs] },
        category: { course: { slug: courseSlug } },
        flashcards: { some: { progress: { some: { userId } } } },
      },
    }),
    heldAmong(userId, wordIds),
  ])
  const owed = selfStudyVocabTarget({ finishedVocabTopic, otherTopics }, key) - held.size
  if (owed <= 0) return 0
  return (await releaseVocabWords(userId, owed, key)).released
}
